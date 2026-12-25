import { SectionHead } from "@/components/options/SectionHead";
import { LeadForm, type LeadFormProps } from "./LeadForm";

export function ContactBlock({ n, title, lead, text, form }: { n: string; title: string; lead: string; text: string; form: LeadFormProps }) {
  return (
    <section className="section" id="contact">
      <div className="container opt-contact">
        <div className="opt-contact-intro">
          <SectionHead n={n} title={title} lead={lead} />
          <p className="lead">{text}</p>
          <ul className="opt-promises">
            <li>No obligation</li>
            <li>Confidential</li>
            <li>Personalised</li>
          </ul>
        </div>
        <LeadForm {...form} />
      </div>
    </section>
  );
}
