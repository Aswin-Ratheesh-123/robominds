import Link from "next/link";
import { Suspense } from "react";
import { ContactForm } from "./components/ContactForm";
import { TechnologyExplorer } from "./components/TechnologyExplorer";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow">Intelligent engineering for tomorrow</div>
            <h1>
              Engineering
              <br />
              the <span>intelligent</span>
              <br />
              future.
            </h1>
            <p>
              Explore the intersection of robotics, connected devices, communication systems and
              electronic design. Build ideas into working technology with Robominds.
            </p>
            <div className="actions">
              <Link className="btn" href="/technologies">
                Explore Technologies →
              </Link>
              <Link className="btn outline" href="/internships">
                Internship Programs
              </Link>
            </div>
          </div>

          <svg
            className="hero-art"
            viewBox="0 0 620 510"
            role="img"
            aria-label="Technical illustration of an industrial robotic arm and connected sensor system"
          >
            <defs>
              <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#f3f9ff" />
                <stop offset=".45" stopColor="#a9c2d5" />
                <stop offset="1" stopColor="#45627c" />
              </linearGradient>
              <linearGradient id="dark" x2="1" y2="1">
                <stop stopColor="#294f68" />
                <stop offset="1" stopColor="#0a182a" />
              </linearGradient>
              <radialGradient id="joint">
                <stop stopColor="#5ce2e9" />
                <stop offset=".3" stopColor="#159ebd" />
                <stop offset=".35" stopColor="#0c3049" />
                <stop offset=".75" stopColor="#547c94" />
                <stop offset="1" stopColor="#10273d" />
              </radialGradient>
              <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M24 0H0V24" fill="none" stroke="#6bd5ed" strokeOpacity=".16" />
              </pattern>
            </defs>
            <ellipse cx="320" cy="433" rx="250" ry="46" fill="#030e19" opacity=".65" />
            <path
              d="M50 417 310 340 574 417 320 485Z"
              fill="url(#grid)"
              stroke="#6bd5ed"
              strokeOpacity=".25"
            />
            <g fill="none" stroke="#60ddeb" strokeOpacity=".55">
              <circle cx="335" cy="233" r="200" strokeDasharray="4 12" />
              <circle cx="335" cy="233" r="178" strokeOpacity=".16" />
              <path
                d="M25 130h120l49 40M490 78h70v90M485 315h83v72M43 350h76l44-36"
                strokeDasharray="4 5"
              />
            </g>
            <g fill="#83e8f0" fontFamily="monospace" fontSize="11" letterSpacing="1.1">
              <text x="25" y="118">
                MOTION CONTROL
              </text>
              <text x="450" y="65">
                SENSOR ARRAY
              </text>
              <text x="445" y="402">
                CONNECTED SYSTEM
              </text>
              <text x="25" y="370">
                RM / 01
              </text>
            </g>
            <g>
              <path
                d="M162 407v32l35 17h131l31-17v-32z"
                fill="url(#dark)"
                stroke="#527a95"
              />
              <ellipse cx="260" cy="407" rx="99" ry="27" fill="url(#metal)" stroke="#88a9bd" />
              <path
                d="M215 402v-45q0-20 20-25h51q21 6 21 25v45z"
                fill="url(#dark)"
                stroke="#7c9bad"
              />
              <ellipse cx="261" cy="399" rx="48" ry="14" fill="#57768b" />
              <path
                d="M230 359 173 220q-12-31 20-46l22-8q26-7 42 23l53 149z"
                fill="url(#metal)"
                stroke="#c5d9e6"
                strokeWidth="2"
              />
              <path
                d="M229 315 190 218"
                stroke="#5d8096"
                strokeWidth="9"
                strokeLinecap="round"
              />
              <path
                d="M203 167 351 101q22-9 40 12l17 23-16 35-155 56z"
                fill="url(#metal)"
                stroke="#bed5e5"
                strokeWidth="2"
              />
              <path
                d="M247 184 354 137"
                stroke="#55768d"
                strokeWidth="9"
                strokeLinecap="round"
              />
              <path
                d="M367 110 462 154l-8 50-96-33z"
                fill="url(#dark)"
                stroke="#9ab5c6"
                strokeWidth="2"
              />
              <path d="M397 141 450 167" stroke="#65d9e8" strokeWidth="4" />
              <circle
                cx="263"
                cy="350"
                r="46"
                fill="url(#joint)"
                stroke="#bdd2de"
                strokeWidth="3"
              />
              <circle
                cx="214"
                cy="196"
                r="43"
                fill="url(#joint)"
                stroke="#bdd2de"
                strokeWidth="3"
              />
              <circle
                cx="371"
                cy="142"
                r="34"
                fill="url(#joint)"
                stroke="#bdd2de"
                strokeWidth="3"
              />
              <circle
                cx="460"
                cy="181"
                r="24"
                fill="url(#joint)"
                stroke="#bdd2de"
                strokeWidth="2"
              />
              <path
                d="M457 200v26h-22v25l15 14v-24h20v24l15-14v-25h-17v-26"
                fill="url(#metal)"
                stroke="#90b0c4"
                strokeWidth="2"
              />
              <path
                d="M450 267 412 333h96l-38-66"
                fill="#3fe5f0"
                opacity=".09"
                stroke="#62dce7"
                strokeDasharray="5 5"
              />
              <path
                d="M427 334 463 321l40 13-40 14zM427 334v31l36 14v-31m40-14v31l-40 14"
                fill="#1a4d62"
                stroke="#5ce2e9"
                strokeWidth="1.5"
              />
            </g>
            <g fill="#73e2e9">
              <circle cx="145" cy="130" r="3" />
              <circle cx="560" cy="168" r="3" />
              <circle cx="568" cy="387" r="3" />
              <circle cx="119" cy="350" r="3" />
            </g>
            <g stroke="#57d7e8" fill="none">
              <rect x="30" y="35" width="83" height="44" rx="2" opacity=".5" />
              <path d="M38 63h11l7-15 9 21 8-12h31" strokeWidth="1.5" />
            </g>
          </svg>
        </div>

        <div className="wrap hero-foot">
          <Link href="/technologies">
            <span>01</span>Internet of Things
          </Link>
          <Link href="/technologies">
            <span>02</span>Robotics &amp; Automation
          </Link>
          <Link href="/technologies">
            <span>03</span>Communication &amp; Networking
          </Link>
          <Link href="/technologies">
            <span>04</span>PCB Technology
          </Link>
        </div>
      </section>

      <TechnologyExplorer />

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
              Our proposed engineering focus connects electronics, software and automation to
              address practical challenges in education, industry and everyday life.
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

      <section className="section light" id="projects">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">Project concepts</div>
              <h2>Ideas in action.</h2>
            </div>
            <p>
              Illustrative projects for training and prototype development — not a portfolio of
              completed client work.
            </p>
          </div>
          <div className="project-grid">
            <article className="project">
              <div className="tag">IoT / Embedded</div>
              <h3>Smart environmental monitoring</h3>
              <p>
                Connect sensors to a microcontroller and visualize environmental readings on a
                dashboard.
              </p>
            </article>
            <article className="project">
              <div className="tag">Robotics / Automation</div>
              <h3>Automated object sorting</h3>
              <p>
                Explore sensor-based detection and actuator control through a small-scale sorting
                prototype.
              </p>
            </article>
            <article className="project">
              <div className="tag">PCB / Electronics</div>
              <h3>Custom sensor interface board</h3>
              <p>
                Design a schematic and board layout, then plan prototype assembly and testing.
              </p>
            </article>
          </div>
        </div>
      </section>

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
              <strong>Our vision:</strong> To help shape a future where intelligent technology
              solves meaningful real-world problems.
            </p>
            <p>
              <strong>Our mission:</strong> To encourage practical engineering, experimentation and
              continuous learning.
            </p>
          </div>
        </div>
      </section>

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
    </>
  );
}
