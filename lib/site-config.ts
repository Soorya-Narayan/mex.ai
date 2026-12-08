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
  /** Toggle to re-enable the light/dark theme switcher and light mode palette */
  enableLightMode: boolean;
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
  enableLightMode: false,
  contact: {
    salesEmail: "sales@mexautomation.in",
    careersEmail: "careers@mexautomation.in",
    linkedinUrl: "https://www.linkedin.com/company/mexai",
    githubUrl: "https://github.com/MEX-AI-Kochi",
    address: "Jayanthi Road, Opp. Nucleus Mall, Maradu, Ernakulam, Kerala - 682304",
    phone: "+91 9746 266 633",
    whatsappNumber: "+91 9746 266 633",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Jayanthi+Road,+Opp.+Nucleus+Mall,+Maradu,+Ernakulam,+Kerala+682304&output=embed",
  },
};

