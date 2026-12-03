import { Outlet } from "react-router-dom";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="default" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="CodeMedX"
          navItems={[
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Process",
              href: "#process"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "Resources",
              href: "#blog"
            }
          ]}
          primaryButton={{
            text: "Book a Consultation",
            href: "#contact"
          }}
          introDelay={1.7}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="default" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterLimeWordmark
          description="Professional medical coding, claims management, and compliance auditing for clinical practices and healthcare systems."
          primaryButton={{
            text: "Book a Consultation",
            href: "#contact"
          }}
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#hero"
                },
                {
                  text: "Services Overview",
                  href: "#services"
                },
                {
                  text: "How It Works",
                  href: "#process"
                },
                {
                  text: "Engagement Models",
                  href: "#pricing"
                },
                {
                  text: "Client Proof",
                  href: "#testimonial"
                },
                {
                  text: "FAQ",
                  href: "#faq"
                },
                {
                  text: "Contact Us",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Compliance & Connect",
              links: [
                {
                  text: "LinkedIn Profile",
                  href: "#"
                },
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "HIPAA Compliance Notice",
                  href: "#"
                }
              ]
            }
          ]}
          wordmark="CodeMedX"
          city="Boston, MA"
          timeZone="America/New_York"
          copyright="© 2026 CodeMedX. All rights reserved. Do not submit protected health information (PHI) through web forms."
        />
      </footer>
    </div>
  );
}
