import HeroDrift from "@/components/sections/hero/HeroDrift";
import StatementStarPassage from "@/components/sections/statement/StatementStarPassage";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import AboutParticleShape from "@/components/sections/about/AboutParticleShape";
import ProcessFillSteps from "@/components/sections/features/ProcessFillSteps";
import PricingGlassTiers from "@/components/sections/pricing/PricingGlassTiers";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage
        variant="drift"
      />

      <LoaderParticleCount
        brand="Delta Studio"
        label="Initializing experience"
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          title="YOUR BUSINESS. DESERVES A BETTER WEBSITE."
          description="We build stunning, high-performing websites that turn first impressions into real business opportunities."
          tags={[
            "Custom Web Design",
            "Mobile-First Layouts",
            "High Conversion"
          ]}
          primaryButton={{
            text: "GET YOUR FREE WEBSITE PREVIEW ↗",
            href: "#contact"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="stars" data-webild-section="StatementStarPassage" data-webild-section-id="StatementStarPassage-1" data-section="stars">
        <StatementStarPassage
          label="OUR PHILOSOPHY"
          title="Your website is often the first impression. Make it count."
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="SERVICES"
          title="What we build"
          items={[
            {
              title: "Custom Website Design",
              description: "Tailored interfaces designed to turn visitors into booked jobs.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NY1vuGYoDrCqaUb6et3ZMoeJ2A/site/7c26575c-675b-4d80-8120-9966ef1608ac.webp",
              imageAlt: "Development",
              href: "#contact",
              linkText: "Learn more"
            },
            {
              title: "High-Converting Landing Pages",
              description: "Single-purpose pages optimized for maximum lead acquisition.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NY1vuGYoDrCqaUb6et3ZMoeJ2A/site/fe9e156e-6b20-4f56-bc67-2b2d3b854204.webp",
              imageAlt: "Launch",
              href: "#contact",
              linkText: "Learn more"
            },
            {
              title: "Website Redesign",
              description: "Modernize your digital presence to outpace your competition.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NY1vuGYoDrCqaUb6et3ZMoeJ2A/site/4eeb8879-129b-43ac-a2b8-a53b02a94202.webp",
              imageAlt: "Design",
              href: "#contact",
              linkText: "Learn more"
            },
            {
              title: "Mobile Optimization",
              description: "Every pixel optimized for mobile, fast loading, seamless calls.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NY1vuGYoDrCqaUb6et3ZMoeJ2A/site/ab158498-a949-4784-a897-15d9044fdce2.webp",
              imageAlt: "Strategy",
              href: "#contact",
              linkText: "Learn more"
            }
          ]}
          linkText="Learn more"
        />
      </div>

      <div id="model" data-webild-section="AboutParticleShape" data-webild-section-id="AboutParticleShape-1" data-section="model">
        <AboutParticleShape
          title="Good design speaks for itself."
          description="Explore conceptual demos of our modern web design standards."
          note="Conceptual builds, not real clients."
          hint="Rotate 3D model"
          touchHint="Drag to rotate"
          primaryButton={{
            text: "Get Free Preview",
            href: "#contact"
          }}
        />
      </div>

      <div id="process" data-webild-section="ProcessFillSteps" data-webild-section-id="ProcessFillSteps-1" data-section="process">
        <ProcessFillSteps
          tag="PROCESS"
          title="How it works"
          items={[
            {
              title: "01 Discover",
              description: "We learn your business needs."
            },
            {
              title: "02 Design",
              description: "Crafting your premium site."
            },
            {
              title: "03 Refine",
              description: "Polishing for perfection."
            },
            {
              title: "04 Launch",
              description: "Going live instantly."
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingGlassTiers" data-webild-section-id="PricingGlassTiers-1" data-section="pricing">
        <PricingGlassTiers
          tag="PRICING"
          title="One simple rate"
          items={[
            {
              title: "Custom Website",
              price: "$799",
              period: "one-time payment",
              description: "Complete website build engineered for high conversions and mobile performance.",
              features: [
                "Custom design",
                "Responsive layout",
                "Conversion-focused structure",
                "Mobile optimization",
                "Contact forms",
                "Basic SEO"
              ],
              button: {
                text: "START YOUR PROJECT",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Get your preview"
          namePlaceholder="Your name"
          emailPlaceholder="Your email"
          buttonText="Get Free Preview"
          successText="Thanks! We will send your free preview shortly."
          errorText="Please enter a valid email address to continue."
          sendingText="Sending..."
          sendErrorText="Not sent. Please try again."
        />
      </div>
    </>
  );
}
