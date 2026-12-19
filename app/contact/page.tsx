import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "../components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Robominds",
  description:
    "Explore technical projects, student internships, workshops or academic collaboration with Robominds.",
};

export default function ContactPage() {
  return (
    <section className="section contact" id="contact">
      <div className="wrap split">
        <div>
          <div className="eyebrow">Let&apos;s connect</div>
          <h2>
            Have an idea?
            <br />
            Let&apos;s build it.
          </h2>
          <p>
            Explore technical projects, student internships, workshops or academic collaboration
            with Robominds.
          </p>
          <p style={{ fontSize: 14, marginTop: 25 }}>
            Website prototype: official contact information and enquiry delivery will be added
            before launch.
          </p>
        </div>

        <Suspense fallback={null}>
          <ContactForm />
        </Suspense>
      </div>
    </section>
  );
}
