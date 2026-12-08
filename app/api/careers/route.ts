import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import * as Sentry from "@sentry/nextjs";
import { CareersFormSchema } from "@/lib/schemas/careers";
import { env } from "@/lib/env";
import { db } from "@/db";
import { leads } from "@/db/schema";
import { CareerNotificationEmail } from "@/emails/CareerNotificationEmail";
import { CareerAutoReplyEmail } from "@/emails/CareerAutoReplyEmail";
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
    const rateLimitStatus = await checkRateLimit(ip, "careers");
    if (rateLimitStatus === "unavailable") {
      return NextResponse.json(
        {
          error:
            "We could not process your application right now. Please try again in a few moments.",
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
    const parsed = CareersFormSchema.safeParse(body);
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
    const sanitizedCandidate = {
      name: cleanText(parsed.data.name),
      role: cleanText(parsed.data.role),
      email: cleanText(parsed.data.email).toLowerCase(),
      phone: parsed.data.phone ? cleanText(parsed.data.phone) : null,
      resumeUrl: cleanText(parsed.data.resumeUrl),
      note: cleanText(parsed.data.note),
      consent: Boolean(parsed.data.consent),
    };

    // 6. Store application in Neon Postgres `leads` table with productInterest: "careers"
    let dbSuccess = false;
    try {
      await db.insert(leads).values({
        name: sanitizedCandidate.name,
        company: `Applicant (${sanitizedCandidate.role})`,
        email: sanitizedCandidate.email,
        phone: sanitizedCandidate.phone,
        productInterest: "careers",
        message: `Role: ${sanitizedCandidate.role}\nResume/Profile: ${sanitizedCandidate.resumeUrl}\n\nNote:\n${sanitizedCandidate.note}`,
        consent: sanitizedCandidate.consent,
      });
      dbSuccess = true;
    } catch (dbErr) {
      Sentry.captureException(dbErr);
    }

    // 7. Send notification email to CAREERS_EMAIL + auto-reply to candidate via Resend
    let careersEmailSuccess = false;
    const resend = new Resend(env.RESEND_API_KEY);

    try {
      const careersResult = await resend.emails.send({
        from: env.EMAIL_FROM,
        to: [env.CAREERS_EMAIL],
        replyTo: sanitizedCandidate.email,
        subject: `[MEX Careers] Application: ${sanitizedCandidate.name} — ${sanitizedCandidate.role}`,
        react: CareerNotificationEmail({
          name: sanitizedCandidate.name,
          email: sanitizedCandidate.email,
          phone: sanitizedCandidate.phone ?? undefined,
          role: sanitizedCandidate.role,
          resumeUrl: sanitizedCandidate.resumeUrl,
          note: sanitizedCandidate.note,
        }),
      });

      if (careersResult.error) {
        Sentry.captureException(new Error(careersResult.error.message));
      } else {
        careersEmailSuccess = true;
      }
    } catch (emailErr) {
      Sentry.captureException(emailErr);
    }

    try {
      const autoReplyResult = await resend.emails.send({
        from: env.EMAIL_FROM,
        to: [sanitizedCandidate.email],
        subject: "We received your application — MEX Automation Careers",
        react: CareerAutoReplyEmail({
          name: sanitizedCandidate.name,
          role: sanitizedCandidate.role,
        }),
      });

      if (autoReplyResult.error) {
        Sentry.captureException(new Error(autoReplyResult.error.message));
      }
    } catch (autoReplyErr) {
      Sentry.captureException(autoReplyErr);
    }

    // If both the database insert and the careers notification email fail, return an error
    if (!dbSuccess && !careersEmailSuccess) {
      return NextResponse.json(
        {
          error:
            "We could not process your application right now. Please try again later.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    Sentry.captureException(err);
    // Generic error message — never leak internal stack traces or DB details
    return NextResponse.json(
      {
        error:
          "We could not process your application right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}

