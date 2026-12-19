import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Robominds",
  description:
    "Robominds is a technology initiative focused on robotics, electronics and connected systems.",
};

export default function AboutPage() {
  return (
    <section className="section about" id="about">
      <div className="wrap split">
        <div>
          <div className="eyebrow">About Robominds</div>
          <h2>
            Curiosity meets
            <br />
            engineering.
          </h2>
        </div>
        <div>
          <p>
            Robominds is a technology initiative focused on robotics, electronics and connected
            systems. Our aim is to bring engineering concepts closer to practical applications and
            create opportunities for students to explore emerging technologies.
          </p>
          <p>
            <strong>Our vision:</strong> To help shape a future where intelligent technology solves
            meaningful real-world problems.
          </p>
          <p>
            <strong>Our mission:</strong> To encourage practical engineering, experimentation and
            continuous learning.
          </p>
        </div>
      </div>
    </section>
  );
}
