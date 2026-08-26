"use client";

/* APXL Legal Pages — Privacy Policy, Terms & Conditions, Cookie Policy */
import SEOHead from "@/components/SEOHead";

type Section = { heading: string; body: string };

const PRIVACY_SECTIONS: Section[] = [
  { heading: "Who We Are", body: "APXL is a lead generation company registered in England and Wales. Our website is apxl.co.uk. When we refer to 'APXL', 'we', 'us' or 'our' in this policy, we mean the company operating this website." },
  { heading: "What Information We Collect", body: "We collect information you provide directly to us, including your name, business name, email address, phone number, website, industry, location and any other information you choose to include in your enquiry. We also collect standard technical data such as your IP address, browser type, and pages visited through our analytics tools." },
  { heading: "How We Use Your Information", body: "We use the information you provide to respond to your enquiry, arrange a growth call, and communicate with you about our services. We do not sell your personal data to third parties. We may use your contact details to send you relevant information about APXL's services, but you can opt out at any time." },
  { heading: "Legal Basis for Processing", body: "We process your personal data on the basis of legitimate interests (responding to your enquiry and conducting our business) and, where applicable, your consent. You have the right to withdraw consent at any time." },
  { heading: "Data Retention", body: "We retain your personal data for as long as necessary to fulfil the purposes outlined in this policy, or as required by law. Enquiry data is typically retained for up to 24 months." },
  { heading: "Your Rights", body: "Under UK GDPR, you have the right to access, correct, or delete your personal data. You also have the right to object to processing, request restriction of processing, and data portability. To exercise any of these rights, please contact us at the details below." },
  { heading: "Cookies", body: "We use cookies to improve your experience on our website. Please see our Cookie Policy for full details." },
  { heading: "Third-Party Services", body: "We may use third-party services for analytics and form processing. These services have their own privacy policies and we encourage you to review them." },
  { heading: "Contact Us", body: "If you have any questions about this Privacy Policy or how we handle your data, please contact us via the contact form on our website at apxl.co.uk/contact." },
];

const TERMS_SECTIONS: Section[] = [
  { heading: "Agreement to Terms", body: "By accessing and using the APXL website (apxl.co.uk), you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our website." },
  { heading: "Use of the Website", body: "You may use this website for lawful purposes only. You must not use the website in any way that causes, or may cause, damage to the website or impairment of the availability or accessibility of the website." },
  { heading: "Intellectual Property", body: "All content on this website, including text, graphics, logos, images and software, is the property of APXL and is protected by applicable intellectual property laws. You may not reproduce, distribute or create derivative works without our express written permission." },
  { heading: "Services and Enquiries", body: "Submitting an enquiry through our website does not constitute a contract for services. Any engagement with APXL for lead generation services will be subject to a separate written agreement." },
  { heading: "Disclaimer", body: "The information on this website is provided for general information purposes only. APXL makes no representations or warranties of any kind, express or implied, about the completeness, accuracy or reliability of the information on this website." },
  { heading: "Limitation of Liability", body: "To the fullest extent permitted by law, APXL shall not be liable for any indirect, incidental, special, consequential or punitive damages arising from your use of this website or our services." },
  { heading: "Links to Third-Party Websites", body: "Our website may contain links to third-party websites. These links are provided for your convenience only. APXL has no control over the content of those websites and accepts no responsibility for them." },
  { heading: "Governing Law", body: "These Terms and Conditions are governed by and construed in accordance with the laws of England and Wales. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts of England and Wales." },
  { heading: "Changes to These Terms", body: "We reserve the right to update these Terms and Conditions at any time. Changes will be posted on this page with an updated revision date. Your continued use of the website after any changes constitutes your acceptance of the new terms." },
];

const COOKIE_SECTIONS: Section[] = [
  { heading: "What Are Cookies", body: "Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work more efficiently and to provide information to website owners." },
  { heading: "How We Use Cookies", body: "APXL uses cookies to understand how visitors use our website, to improve the user experience, and to analyse website performance. We use both session cookies (which expire when you close your browser) and persistent cookies (which remain on your device for a set period)." },
  { heading: "Types of Cookies We Use", body: "Essential cookies: These are necessary for the website to function properly and cannot be disabled.\n\nAnalytics cookies: These help us understand how visitors interact with our website by collecting and reporting information anonymously.\n\nFunctional cookies: These allow the website to remember choices you make and provide enhanced features." },
  { heading: "Third-Party Cookies", body: "We may use third-party analytics services that set their own cookies. These services help us understand website usage and improve our services. Third-party cookies are subject to the respective privacy policies of those third parties." },
  { heading: "Managing Cookies", body: "You can control and manage cookies through your browser settings. Most browsers allow you to refuse cookies, delete existing cookies, or be notified when a cookie is set. Please note that disabling cookies may affect the functionality of our website." },
  { heading: "Your Consent", body: "By continuing to use our website, you consent to our use of cookies as described in this policy. You can withdraw your consent at any time by adjusting your browser settings or contacting us." },
  { heading: "Updates to This Policy", body: "We may update this Cookie Policy from time to time. Any changes will be posted on this page. We encourage you to review this policy periodically." },
];

const PAGES: Record<string, { title: string; subtitle: string; updated: string; sections: Section[] }> = {
  "privacy-policy": {
    title: "Privacy Policy",
    subtitle: "How APXL collects, uses and protects your personal data.",
    updated: "12 May 2025",
    sections: PRIVACY_SECTIONS,
  },
  "terms": {
    title: "Terms & Conditions",
    subtitle: "The terms governing your use of the APXL website and services.",
    updated: "12 May 2025",
    sections: TERMS_SECTIONS,
  },
  "cookie-policy": {
    title: "Cookie Policy",
    subtitle: "How APXL uses cookies and similar technologies on this website.",
    updated: "12 May 2025",
    sections: COOKIE_SECTIONS,
  },
};

export default function Legal({ pageKey }: { pageKey?: string }) {
  const content = PAGES[pageKey || "privacy-policy"];

  if (!content) return null;

  return (
    <div style={{ backgroundColor: "#0D1B2A", paddingTop: "130px" }}>
      <SEOHead
        title={`${content.title} | APXL`}
        description={content.subtitle}
        canonical={`https://apxl.co.uk/${pageKey || "privacy-policy"}`}
      />
      <section className="apxl-hero">
        <div className="container">
          <div style={{ maxWidth: "760px", margin: "0 auto" }}>
            <p className="apxl-emerald-label" style={{ marginBottom: "1rem" }}>Legal</p>
            <h1 className="apxl-heading-light" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "0.75rem" }}>
              {content.title}
            </h1>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.875rem", marginBottom: "1.5rem" }}>
              Last updated: {content.updated}
            </p>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.0625rem", lineHeight: 1.8, marginBottom: "3rem" }}>
              {content.subtitle}
            </p>

            <div className="apxl-divider" style={{ marginBottom: "3rem" }} />

            {content.sections.map((section) => (
              <div key={section.heading} style={{ marginBottom: "2.5rem" }}>
                <h2 style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: "#FFFFFF", fontSize: "1.125rem", marginBottom: "0.875rem" }}>
                  {section.heading}
                </h2>
                {section.body.split("\n\n").map((para, i) => (
                  <p key={i} style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.9375rem", lineHeight: 1.85, marginBottom: "0.75rem" }}>
                    {para}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
