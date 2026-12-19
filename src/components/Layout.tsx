import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarDrift
          brand="DELTA STUDIO"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "Work",
              href: "#model"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "About",
              href: "#stars"
            }
          ]}
          primaryButton={{
            text: "LET'S TALK ↗",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="DELTA STUDIO"
          note="High-converting, mobile-first websites for modern service businesses. Get your free preview today."
          columns={[
            {
              title: "Services",
              links: [
                {
                  text: "Custom Web Design",
                  href: "#services"
                },
                {
                  text: "Landing Pages",
                  href: "#services"
                },
                {
                  text: "Website Redesign",
                  href: "#services"
                },
                {
                  text: "Mobile Optimization",
                  href: "#services"
                }
              ]
            },
            {
              title: "Studio",
              links: [
                {
                  text: "Our Work",
                  href: "#model"
                },
                {
                  text: "Why Delta",
                  href: "#stars"
                },
                {
                  text: "Process",
                  href: "#process"
                },
                {
                  text: "Pricing",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "ali@deltastudio.agency",
                  href: "mailto:ali@deltastudio.agency"
                },
                {
                  text: "Get Free Preview",
                  href: "mailto:ali@deltastudio.agency"
                },
                {
                  text: "LinkedIn",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 Delta Studio. All rights reserved."
        />
      </footer>
    </div>
  );
}
