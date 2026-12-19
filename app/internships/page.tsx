import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Internships | Robominds",
  description:
    "Practical internships for Diploma, Polytechnic and B.Tech students in Electronics, Robotics, Electrical and allied engineering disciplines.",
};

export default function InternshipsPage() {
  return (
    <section className="section" id="academy">
      <div className="wrap split">
        <div>
          <div className="eyebrow">Robominds academy</div>
          <h2>
            Build skills.
            <br />
            Build real things.
          </h2>
          <p>
            Explore proposed practical internships for Diploma, Polytechnic and B.Tech students in
            Electronics &amp; Communication, Robotics, Electrical and allied engineering
            disciplines.
          </p>
          <div className="feature-list">
            <div className="feature">
              <b>✓</b>
              <div>
                <strong>Project-based learning</strong>
                <p>Technical fundamentals, guided activities and applied projects.</p>
              </div>
            </div>
            <div className="feature">
              <b>✓</b>
              <div>
                <strong>Engineering documentation</strong>
                <p>Practice preparing project reports and technical records.</p>
              </div>
            </div>
            <div className="feature">
              <b>✓</b>
              <div>
                <strong>College collaboration</strong>
                <p>Enquire about customized internships and workshops.</p>
              </div>
            </div>
          </div>
          <div className="actions" style={{ marginTop: 26 }}>
            <Link className="btn" href="/contact?interest=Student+internship">
              Enquire for Internship →
            </Link>
            <Link
              href="/contact?interest=College+partnership"
              className="textlink"
              style={{ alignSelf: "center", margin: 0 }}
            >
              Partner with us ↗
            </Link>
          </div>
        </div>

        <div className="panel">
          <div className="eyebrow">Proposed learning pathways</div>
          <h3>Choose your technical direction</h3>
          <p>Four focused pathways for students and aspiring engineers.</p>
          <div className="step">
            <strong>01</strong>
            <div>
              <h3>IoT &amp; Embedded Systems</h3>
              <p>Microcontrollers, sensors and connected applications.</p>
            </div>
          </div>
          <div className="step">
            <strong>02</strong>
            <div>
              <h3>Robotics &amp; Automation</h3>
              <p>Robot mechanisms, controllers and automation.</p>
            </div>
          </div>
          <div className="step">
            <strong>03</strong>
            <div>
              <h3>Communication &amp; Networking</h3>
              <p>Protocols, wireless systems and network fundamentals.</p>
            </div>
          </div>
          <div className="step">
            <strong>04</strong>
            <div>
              <h3>PCB Design &amp; Technology</h3>
              <p>Schematics, layout and circuit testing.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
