import HeroColumnGrid from "@/components/sections/hero/HeroColumnGrid";
import ServicesIndustryTiles from "@/components/sections/features/ServicesIndustryTiles";
import ProcessDottedSteps from "@/components/sections/features/ProcessDottedSteps";
import BlogHairlineGrid from "@/components/sections/blog/BlogHairlineGrid";
import FaqGlyphRows from "@/components/sections/faq/FaqGlyphRows";
import TestimonialDeepCoverflow from "@/components/sections/testimonial/TestimonialDeepCoverflow";
import PricingGlyphPlans from "@/components/sections/pricing/PricingGlyphPlans";
import ContactColumnWindow from "@/components/sections/contact/ContactColumnWindow";
import LoaderHairlineColumns from "@/components/loaders/LoaderHairlineColumns";

export default function HomePage() {
  return (
    <>
      <LoaderHairlineColumns
        brand="©CodeMedX"
      />

      <div id="hero" data-webild-section="HeroColumnGrid" data-webild-section-id="HeroColumnGrid-1" data-section="hero" data-scene>
        <HeroColumnGrid
          title="Clean claims, faster reimbursement"
          description="Precision medical coding, claims management, and compliance support for healthcare providers."
          primaryButton={{
            text: "Book a consultation",
            href: "#contact"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/3d-graph-computer-illustration_23-2151884865.jpg"
          imageAlt="monitor displaying medical data charts"
          introDelay={1.7}
        />
      </div>

      <div id="services" data-webild-section="ServicesIndustryTiles" data-webild-section-id="ServicesIndustryTiles-1" data-section="services">
        <ServicesIndustryTiles
          title="Services built for clinical cash flow"
          linkText="Learn more"
          items={[
            {
              title: "Medical coding",
              description: "Certified CPT, ICD-10, and HCPCS coding for accuracy.",
              facts: [
                "CPT, ICD-10 & HCPCS expertise",
                "Reduced claims error rates",
                "Certified specialty coders"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/doctor-working-laptop_1098-19721.jpg",
              imageAlt: "Doctor working on laptop",
              href: "#contact"
            },
            {
              title: "Claims management",
              description: "End-to-end submission and tracking for fast reimbursement.",
              facts: [
                "Electronic claim submissions",
                "Payer tracking & follow-up",
                "Accelerated cash flow"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/bone-doctor-explaining-clinical-facts-tablet-patient-orthopedic-medical-consultation-orthopedist-modern-clinic-office-african-american-woman-medical-checkup_482257-64941.jpg",
              imageAlt: "Bone doctor explaining clinical facts on tablet to patient during orthopedic medical consultation. Orthopedist in modern clinic office and african american woman at medical checkup",
              href: "#contact"
            },
            {
              title: "Coding audits",
              description: "Targeted compliance reviews to catch errors early.",
              facts: [
                "Comprehensive chart reviews",
                "HIPAA compliance checks",
                "Detailed risk assessments"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-career-guidance-items-doctors_23-2149443530.jpg",
              imageAlt: "Top view over career guidance items for doctors",
              href: "#contact"
            },
            {
              title: "Denial management",
              description: "Structured appeals and analysis to recover revenue.",
              facts: [
                "Root-cause denial analysis",
                "Timely appeal filing",
                "Revenue recovery tracking"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/indian-medic-consulting-her-patient-medical-facility-copy-space_482257-118298.jpg",
              imageAlt: "Indian medic consulting her patient in medical facility next to copy space",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessDottedSteps" data-webild-section-id="ProcessDottedSteps-1" data-section="process">
        <ProcessDottedSteps
          tag="Workflow"
          title="How we work together"
          description="A clear, secure process from initial review to continuous optimization."
          items={[
            {
              title: "Consultation",
              description: "We evaluate your current claim volume, specialty mix, and coding bottlenecks to tailor our service.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-female-doctor-sitting-her-office_329181-351.jpg",
              imageAlt: "Young female doctor sitting in her office"
            },
            {
              title: "Onboarding",
              description: "We set up secure data channels and sign standard business associate agreements for confidentiality.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-people-working-office_23-2150697589.jpg",
              imageAlt: "Front view people working in office"
            },
            {
              title: "Coding & Billing",
              description: "Certified coders process patient charts accurately and submit clean claims directly to insurance payers.",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-working-from-home_23-2148916088.jpg",
              imageAlt: "Woman working from home"
            },
            {
              title: "Reporting & Audits",
              description: "You receive clear monthly breakdowns on claim status, turnaround speed, and compliance checks.",
              imageSrc: "https://img.b2bpic.net/free-photo/payroll-still-life-with-magnifying-glass_23-2149103935.jpg",
              imageAlt: "Payroll still life with magnifying glass"
            }
          ]}
        />
      </div>

      <div id="blog" data-webild-section="BlogHairlineGrid" data-webild-section-id="BlogHairlineGrid-1" data-section="blog">
        <BlogHairlineGrid
          title="Industry Insights"
          items={[]}
        />
      </div>

      <div id="faq" data-webild-section="FaqGlyphRows" data-webild-section-id="FaqGlyphRows-1" data-section="faq">
        <FaqGlyphRows
          label="FAQ"
          title="Frequently asked billing and coding questions"
          description="Clear details on onboarding, HIPAA compliance, system integration, and revenue cycle optimization."
          button={{
            text: "Ask a question",
            href: "#contact"
          }}
          items={[
            {
              title: "How quickly can CodeMedX onboard our medical practice?",
              description: "Onboarding typically takes 7 to 14 days depending on specialty complexity and software access. We establish secure data connections, review past claims, and assign dedicated certified coders without interrupting daily clinical workflows."
            },
            {
              title: "Are your coding specialists AAPC or AHIMA certified?",
              description: "Yes, every coder on our team holds active credentialing from AAPC or AHIMA. We continuously train staff on updated ICD-10, CPT, and HCPCS codes along with payer-specific billing guidelines."
            },
            {
              title: "How does CodeMedX handle HIPAA compliance and patient data privacy?",
              description: "We execute Business Associate Agreements prior to service launch and maintain strict access controls. All data transfer occurs over encrypted channels in full alignment with HIPAA administrative and technical safeguards."
            },
            {
              title: "What EHR and practice management systems do you support?",
              description: "We work directly within your existing EHR and practice management software, avoiding complex migration processes. Our team is experienced with major clinical platforms, clearinghouses, and billing portals."
            },
            {
              title: "What engagement models do you offer for healthcare providers?",
              description: "We offer flexible pricing structures tailored to your volume, including percentage of collections, per-claim rates, and fixed monthly retainers. We evaluate your monthly claim volume to recommend the most cost-effective model."
            },
            {
              title: "How do you handle claim denials and payer appeals?",
              description: "Our denial management team investigates root causes, corrects coding errors, and resubmits appeals within 48 hours. We also provide monthly reporting to help prevent recurring claim rejections."
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialDeepCoverflow" data-webild-section-id="TestimonialDeepCoverflow-1" data-section="testimonial">
        <TestimonialDeepCoverflow
          title="Trusted by clinical leaders"
          description="How practice managers and billing heads describe working with our team."
          items={[
            {
              name: "Liam Brooks",
              role: "Practice Administrator",
              quote: "Our claims move significantly faster, and our internal staff can finally focus on patient care.",
              imageSrc: "https://img.b2bpic.net/free-photo/attractive-young-male-enterpreneur-has-serious-look-textes-message-mobile-phone-uses-free-internet-connection-does-paper-work-coffee-break-isolated-white-blank-wall_176532-6457.jpg",
              imageAlt: "Attractive young male enterpreneur has serious look, textes message on mobile phone, uses free internet connection, does paper work during coffee break, isolated over white blank  wall"
            },
            {
              name: "Molly Hayes",
              role: "Billing Director",
              quote: "The coding accuracy and audit readiness have given our executive team complete peace of mind.",
              imageSrc: "https://img.b2bpic.net/free-photo/presenting-ideas-pretty-colleague_1098-12697.jpg",
              imageAlt: "Presenting Ideas to Pretty Colleague"
            },
            {
              name: "Jordan Morales",
              role: "Clinic Operations Lead",
              quote: "Clear reporting and direct updates. They act as a seamless extension of our team.",
              imageSrc: "https://img.b2bpic.net/free-photo/doctor-analyzing-medical-notes-office_482257-85728.jpg",
              imageAlt: "Doctor analyzing medical notes in office"
            },
            {
              name: "Rachel Graham",
              role: "Revenue Cycle Manager",
              quote: "Initial claim denials dropped quickly once their certified coders reviewed our chart notes.",
              imageSrc: "https://img.b2bpic.net/free-photo/crop-medical-practitioner-using-laptop_23-2147896129.jpg",
              imageAlt: "doctor working on laptop"
            },
            {
              name: "Ethan Sullivan",
              role: "Managing Director",
              quote: "Their transparent approach to pricing and clear workflow made setup smooth and simple.",
              imageSrc: "https://img.b2bpic.net/free-photo/planning-work_1098-18059.jpg",
              imageAlt: "two businessmen writing in notebooks"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingGlyphPlans" data-webild-section-id="PricingGlyphPlans-1" data-section="pricing">
        <PricingGlyphPlans
          label="Models"
          title="Engagement models suited to scale"
          description="Flexible structures based on claim volume, collections, or custom operational scope."
          items={[
            {
              title: "Volume-Based",
              price: "Per-claim rate",
              description: "Ideal for predictable clinical claim volume.",
              features: [
                "Predictable claim volume",
                "Itemized reporting",
                "HIPAA-aligned handling"
              ],
              button: {
                text: "Request a quote",
                href: "#contact"
              }
            },
            {
              title: "Performance",
              price: "% collections",
              description: "Full revenue cycle management with aligned outcomes.",
              features: [
                "Full revenue management",
                "Denial resolution included",
                "Regular financial reviews"
              ],
              button: {
                text: "Request a quote",
                href: "#contact"
              }
            },
            {
              title: "Dedicated Team",
              price: "Retainer rate",
              description: "Dedicated certified specialists for custom operational scopes.",
              features: [
                "Dedicated coders",
                "Ongoing audit reviews",
                "Priority specialty support"
              ],
              button: {
                text: "Request a quote",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactColumnWindow" data-webild-section-id="ContactColumnWindow-1" data-section="contact">
        <ContactColumnWindow
          title="Book a Consultation"
          submitText="Request a Quote"
          successText="Thank you. We will respond within 24 business hours."
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/indian-physician-consulting-patient-medical-facility-chroma-key_482257-118388.jpg",
              imageAlt: "Indian physician consulting a patient in medical facility next to chroma key"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/doctor-agenda-desk_23-2148519740.jpg",
              imageAlt: "Doctor agenda on desk"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/computer-screen-showing-viral-flu-cells_482257-119611.jpg",
              imageAlt: "Computer screen showing viral flu cells"
            }
          ]}
          sendingText="Sending inquiry..."
          errorText="Unable to send. Please try again."
          labels={{
            name: "Full Name",
            company: "Organization Name",
            email: "Work Email",
            message: "Claim Volume & Specialty Notes"
          }}
        />
      </div>
    </>
  );
}
