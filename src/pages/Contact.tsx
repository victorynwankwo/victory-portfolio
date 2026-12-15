import { ContactForm } from "../components/contact/ContactForm";
import { ContactInfoCard } from "../components/contact/ContactInfoCard";
import { SectionHeading } from "../components/SectionHeading";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-section-gap">
      <SectionHeading title="Get In Touch" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <ContactInfoCard />
        <ContactForm />
      </div>
    </section>
  );
}
