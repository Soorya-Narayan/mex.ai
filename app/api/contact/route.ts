import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import * as Sentry from "@sentry/nextjs";
import { ContactFormSchema } from "@/lib/schemas/contact";
import { env } from "@/lib/env";
import { db } from "@/db";
import { leads } from "@/db/schema";
import { LeadNotificationEmail } from "@/emails/LeadNotificationEmail";
import { LeadAutoReplyEmail } from "@/emails/LeadAutoReplyEmail";
import {
  isValidBrochureFile,
  createBrochureDownloadToken,
} from "@/lib/brochure-token";
import {
  getClientIp,
  checkRateLimit,
  verifyTurnstileToken,
  cleanText,
} from "@/lib/submission-security";

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);

    // 1. Rate limit check (5 per hashed IP per 10 minutes)
    const rateLimitStatus = await checkRateLimit(ip, "contact");
    if (rateLimitStatus === "unavailable") {
      return NextResponse.json(
        {
          error:
            "We could not process your request right now. Please try again in a few moments.",
        },
        { status: 503 }
      );
    }
    if (rateLimitStatus === "rate_limited") {
      return NextResponse.json(
        {
          error:
            "Too many submissions from your network. Please wait 10 minutes before trying again.",
        },
        { status: 429 }
      );
    }

    const body: unknown = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    // 2. Honeypot check — silently succeed so bots don't retry
    const rawWebsite = (body as Record<string, unknown>).website;
    if (typeof rawWebsite === "string" && rawWebsite.trim().length > 0) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    // 3. Server-side Zod validation
    const parsed = ContactFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            "Please check the form fields and ensure all required information is valid.",
        },
        { status: 400 }
      );
    }

    // 4. Turnstile verification
    const turnstileValid = await verifyTurnstileToken(
      parsed.data.turnstileToken,
      ip
    );
    if (!turnstileValid) {
      return NextResponse.json(
        {
          error:
            "Security verification failed. Please refresh the page and try again.",
        },
        { status: 400 }
      );
    }

    // 5. Sanitize all stored values against XSS
    const sanitizedLead = {
      name: cleanText(parsed.data.name),
      company: cleanText(parsed.data.company),
      email: cleanText(parsed.data.email).toLowerCase(),
      phone: parsed.data.phone ? cleanText(parsed.data.phone) : null,
      productInterest: cleanText(parsed.data.productInterest),
      message: cleanText(parsed.data.message),
      consent: Boolean(parsed.data.consent),
    };

    // 6. Store lead in Neon Postgres via Drizzle parameterized INSERT
    let dbSuccess = false;
    try {
      await db.insert(leads).values(sanitizedLead);
      dbSuccess = true;
    } catch (dbErr) {
      Sentry.captureException(dbErr);
    }

    // 7. Send notification email to SALES_EMAIL + auto-reply to submitter via Resend
    let salesEmailSuccess = false;
    const resend = new Resend(env.RESEND_API_KEY);

    try {
      const salesResult = await resend.emails.send({
        from: env.EMAIL_FROM,
        to: [env.SALES_EMAIL],
        replyTo: sanitizedLead.email,
        subject: `[MEX Lead] ${sanitizedLead.company} — ${sanitizedLead.productInterest}`,
        react: LeadNotificationEmail({
          name: sanitizedLead.name,
          company: sanitizedLead.company,
          email: sanitizedLead.email,
          phone: sanitizedLead.phone ?? undefined,
          productInterest: sanitizedLead.productInterest,
          message: sanitizedLead.message,
        }),
      });

      if (salesResult.error) {
        Sentry.captureException(new Error(salesResult.error.message));
      } else {
        salesEmailSuccess = true;
      }
    } catch (emailErr) {
      Sentry.captureException(emailErr);
    }

    try {
      const autoReplyResult = await resend.emails.send({
        from: env.EMAIL_FROM,
        to: [sanitizedLead.email],
        subject: "We received your inquiry — MEX Automation",
        react: LeadAutoReplyEmail({
          name: sanitizedLead.name,
          productInterest: sanitizedLead.productInterest,
        }),
      });

      if (autoReplyResult.error) {
        Sentry.captureException(new Error(autoReplyResult.error.message));
      }
    } catch (autoReplyErr) {
      Sentry.captureException(autoReplyErr);
    }

    // If both the database insert and the sales notification email fail, return an error
    if (!dbSuccess && !salesEmailSuccess) {
      return NextResponse.json(
        {
          error:
            "We could not process your request right now. Please try again later.",
        },
        { status: 500 }
      );
    }

    let downloadUrl: string | undefined;
    if (
      parsed.data.brochureFile &&
      isValidBrochureFile(parsed.data.brochureFile)
    ) {
      const token = createBrochureDownloadToken(parsed.data.brochureFile);
      downloadUrl = `/api/brochures?file=${encodeURIComponent(
        parsed.data.brochureFile
      )}&token=${encodeURIComponent(token)}`;
    }

    return NextResponse.json({ success: true, downloadUrl }, { status: 200 });
  } catch (err) {
    Sentry.captureException(err);
    // Generic error message — never leak internal stack traces or DB details
    return NextResponse.json(
      {
        error:
          "We could not process your request right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}
