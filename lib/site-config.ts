/**
 * Central feature/content visibility and contact configuration.
 * Keep `showVerifiedCustomerData` set to `false` until real customer logos,
 * field statistics, case-study metrics, and leadership bios have been
 * verified and approved for public release.
 *
 * Populate `contact.address`, `contact.phone`, `contact.whatsappNumber`, and
 * `contact.mapEmbedUrl` once confirmed; `null` hides unconfigured widgets
 * cleanly so no placeholder text or dummy links appear publicly.
 */
export const SITE_CONFIG: {
  showVerifiedCustomerData: boolean;
  contact: {
    salesEmail: string;
    careersEmail: string;
    linkedinUrl: string;
    githubUrl: string;
    address: string | null;
    phone: string | null;
    whatsappNumber: string | null;
    mapEmbedUrl: string | null;
  };
} = {
  showVerifiedCustomerData: false,
  contact: {
    salesEmail: "sales@mexautomation.in",
    careersEmail: "careers@mexautomation.in",
    linkedinUrl: "https://www.linkedin.com/company/mexai",
    githubUrl: "https://github.com/MEX-AI-Kochi",
    address: null,
    phone: null,
    whatsappNumber: null,
    mapEmbedUrl: null,
  },
};

