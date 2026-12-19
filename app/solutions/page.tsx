import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Solutions | Robominds",
  description:
    "From concept to working prototype: smart systems, automation & robotics, and electronics development.",
};

export default function SolutionsPage() {
  return (
    <section className="section light" id="solutions">
      <div className="wrap split">
        <div>
          <div className="eyebrow">Engineering solutions</div>
          <h2>
            From concept to
            <br />
            working prototype.
          </h2>
          <p>
            Our proposed engineering focus connects electronics, software and automation to address
            practical challenges in education, industry and everyday life.
          </p>
          <div className="feature-list">
            <div className="feature">
              <b>01</b>
              <div>
                <strong>Smart systems &amp; IoT</strong>
                <p>Remote sensing, connected devices and monitoring applications.</p>
              </div>
            </div>
            <div className="feature">
              <b>02</b>
              <div>
                <strong>Automation &amp; robotics</strong>
                <p>Motion control, intelligent prototypes and process automation concepts.</p>
              </div>
            </div>
            <div className="feature">
              <b>03</b>
              <div>
                <strong>Electronics development</strong>
                <p>Embedded hardware, board design and testing workflows.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="eyebrow">Development workflow</div>
          <div className="step">
            <strong>01</strong>
            <div>
              <h3>Discover</h3>
              <p>Understand the problem and define requirements.</p>
            </div>
          </div>
          <div className="step">
            <strong>02</strong>
            <div>
              <h3>Design</h3>
              <p>Plan architecture, circuits and system logic.</p>
            </div>
          </div>
          <div className="step">
            <strong>03</strong>
            <div>
              <h3>Prototype</h3>
              <p>Integrate hardware and software components.</p>
            </div>
          </div>
          <div className="step">
            <strong>04</strong>
            <div>
              <h3>Validate</h3>
              <p>Test, refine and document the system.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
