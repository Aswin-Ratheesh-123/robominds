"use client";

import { useRef, useState, type FormEvent } from "react";

interface DomainInfo {
  title: string;
  description: string;
  topics: string[];
}

const DOMAINS: DomainInfo[] = [
  {
    title: "Internet of Things (IoT)",
    description:
      "Build connected prototypes that collect, transmit and visualize real-world sensor data.",
    topics: [
      "ESP32 / Arduino",
      "Sensor interfacing",
      "MQTT & HTTP",
      "Cloud dashboards",
      "Device integration",
      "Smart monitoring",
    ],
  },
  {
    title: "Robotics & Automation",
    description:
      "Explore the design and control of robots and automated electromechanical systems.",
    topics: [
      "Robot kinematics basics",
      "Motor & actuator control",
      "Arduino-based robotics",
      "PLC fundamentals",
      "Sensor-based automation",
      "Prototype integration",
    ],
  },
  {
    title: "Communication & Networking",
    description:
      "Understand how devices exchange data over wired and wireless networks.",
    topics: [
      "TCP/IP fundamentals",
      "Wi-Fi & Bluetooth",
      "Serial communication",
      "UART, SPI & I2C",
      "CAN / Modbus basics",
      "Network troubleshooting",
    ],
  },
  {
    title: "PCB Technology",
    description:
      "Translate electronic circuit ideas into manufacturable board layouts and testable prototypes.",
    topics: [
      "Schematic capture",
      "KiCad / EasyEDA",
      "Component selection",
      "PCB layout & routing",
      "Design rule checks",
      "Assembly & testing",
    ],
  },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState(0);
  const [interest, setInterest] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const detailsRef = useRef<HTMLDivElement>(null);

  const activeDomain = DOMAINS[selectedDomain];

  function handleDomainSelect(index: number) {
    setSelectedDomain(index);
    if (typeof window !== "undefined" && window.innerWidth < 721) {
      detailsRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  function handleEnquirySubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const content = [
      "ROBOMINDS ENQUIRY",
      "Name: " + String(formData.get("name") ?? ""),
      "Email: " + String(formData.get("email") ?? ""),
      "Interest: " + String(formData.get("interest") ?? ""),
      "Message: " + String(formData.get("message") ?? ""),
    ].join("\n");

    const url = URL.createObjectURL(new Blob([content], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "robominds-enquiry.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatusMessage("Enquiry prepared as a local text file. It has not been sent.");
  }

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <div className="top">
        <div className="wrap">
          <span>ENGINEERING • INNOVATION • TECHNOLOGY</span>
          <a href="#contact">Business &amp; academic enquiries ↗</a>
        </div>
      </div>

      <header>
        <nav className="wrap">
          <a className="brand" href="#main" aria-label="Robominds home">
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <path d="M8 5h19l8 8v14l-8 8H8l-3-3V8z" fill="#0879df" />
              <path
                d="M13 11h11l6 6-6 6h-5l9 8h-8l-8-8V11zm6 6v3h5l2-2-2-1z"
                fill="white"
              />
            </svg>
            <span>
              robo<em>minds</em>
            </span>
          </a>

          <button
            className="menu"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="navlinks"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            Menu ☰
          </button>

          <div className={`links${menuOpen ? " open" : ""}`} id="navlinks">
            <a href="#main" onClick={() => setMenuOpen(false)}>
              Home
            </a>
            <a href="#technology" onClick={() => setMenuOpen(false)}>
              Technologies
            </a>
            <a href="#solutions" onClick={() => setMenuOpen(false)}>
              Solutions
            </a>
            <a href="#academy" onClick={() => setMenuOpen(false)}>
              Internships
            </a>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              About Us
            </a>
            <a className="btn" href="#contact" onClick={() => setMenuOpen(false)}>
              Contact Us ↗
            </a>
          </div>
        </nav>
      </header>

      <main id="main">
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
                <a className="btn" href="#technology">
                  Explore Technologies →
                </a>
                <a className="btn outline" href="#academy">
                  Internship Programs
                </a>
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
            <a href="#technology">
              <span>01</span>Internet of Things
            </a>
            <a href="#technology">
              <span>02</span>Robotics &amp; Automation
            </a>
            <a href="#technology">
              <span>03</span>Communication &amp; Networking
            </a>
            <a href="#technology">
              <span>04</span>PCB Technology
            </a>
          </div>
        </section>

        <section className="section" id="technology">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">Our technology domains</div>
                <h2>
                  Four disciplines.
                  <br />
                  One connected future.
                </h2>
              </div>
              <p>
                Explore core electronics and robotics technologies, from connected sensors and
                embedded systems to intelligent machines and circuit board design.
              </p>
            </div>

            <div className="cards">
              <article className="domain">
                <div className="visual">
                  <svg viewBox="0 0 260 174" aria-hidden="true">
                    <g fill="none" stroke="#9bbbd0">
                      <path
                        d="M130 87 48 36m82 51 82-51m-82 51-82 51m82-51 82 51"
                        strokeDasharray="4 4"
                      />
                      <circle cx="130" cy="87" r="64" />
                    </g>
                    <g fill="#fff" stroke="#457b9f" strokeWidth="2">
                      <rect x="104" y="61" width="52" height="52" rx="7" />
                      <rect x="30" y="18" width="36" height="36" rx="5" />
                      <rect x="194" y="18" width="36" height="36" rx="5" />
                      <rect x="30" y="120" width="36" height="36" rx="5" />
                      <rect x="194" y="120" width="36" height="36" rx="5" />
                    </g>
                    <g fill="none" stroke="#0074d9" strokeWidth="3">
                      <path d="M114 82q16-16 32 0m-26 7q10-10 20 0m-14 7q4-4 8 0" />
                      <path d="M38 36h20m-10-10v20M202 40l7-11 8 14 6-7M39 143l6-10 5 7 7-11M203 132h18v12h-18z" />
                    </g>
                  </svg>
                </div>
                <div className="domain-body">
                  <div className="num">01 / CONNECTIVITY</div>
                  <h3>Internet of Things (IoT)</h3>
                  <p>
                    Connected devices, smart sensors, embedded controllers and cloud-based
                    monitoring.
                  </p>
                  <button
                    className="textlink"
                    type="button"
                    aria-pressed={selectedDomain === 0}
                    onClick={() => handleDomainSelect(0)}
                  >
                    Explore domain →
                  </button>
                </div>
              </article>

              <article className="domain">
                <div className="visual">
                  <svg viewBox="0 0 260 174" aria-hidden="true">
                    <g fill="none" stroke="#b0cbdc">
                      <circle cx="129" cy="78" r="64" strokeDasharray="3 6" />
                      <path d="M20 150h220M45 14v142m170-142v142" />
                    </g>
                    <g strokeLinecap="round" strokeLinejoin="round">
                      <path
                        d="M76 145h76M112 135l-24-64 72-37 42 35"
                        stroke="#365d77"
                        strokeWidth="27"
                      />
                      <path
                        d="M112 135l-24-64 72-37 42 35"
                        stroke="#e1edf5"
                        strokeWidth="19"
                      />
                      <g fill="#0074d9" stroke="#abcbdc" strokeWidth="4">
                        <circle cx="112" cy="135" r="16" />
                        <circle cx="88" cy="71" r="15" />
                        <circle cx="160" cy="34" r="13" />
                      </g>
                      <path
                        d="M202 69v19h-10v12m10-12h10v12"
                        stroke="#365d77"
                        strokeWidth="6"
                      />
                    </g>
                  </svg>
                </div>
                <div className="domain-body">
                  <div className="num">02 / INTELLIGENCE</div>
                  <h3>Robotics &amp; Automation</h3>
                  <p>
                    Robot control, industrial automation concepts, actuators and intelligent
                    systems.
                  </p>
                  <button
                    className="textlink"
                    type="button"
                    aria-pressed={selectedDomain === 1}
                    onClick={() => handleDomainSelect(1)}
                  >
                    Explore domain →
                  </button>
                </div>
              </article>

              <article className="domain">
                <div className="visual">
                  <svg viewBox="0 0 260 174" aria-hidden="true">
                    <g fill="none" stroke="#8fb1c7" strokeWidth="2">
                      <path d="M44 43 130 87 216 43M44 132l86-45 86 45M44 43v89m172-89v89" />
                      <circle cx="130" cy="87" r="56" strokeDasharray="4 6" />
                    </g>
                    <g fill="#fff" stroke="#527b98" strokeWidth="2">
                      <rect x="24" y="26" width="40" height="30" rx="3" />
                      <rect x="196" y="26" width="40" height="30" rx="3" />
                      <rect x="24" y="117" width="40" height="30" rx="3" />
                      <rect x="196" y="117" width="40" height="30" rx="3" />
                      <rect x="99" y="72" width="62" height="30" rx="3" />
                    </g>
                    <g fill="#0074d9">
                      <circle cx="111" cy="87" r="3" />
                      <circle cx="121" cy="87" r="3" />
                      <circle cx="131" cy="87" r="3" />
                      <circle cx="141" cy="87" r="3" />
                      <circle cx="151" cy="87" r="3" />
                    </g>
                    <path
                      d="M130 72V50m-14 10q14-14 28 0m-35-8q21-21 42 0"
                      fill="none"
                      stroke="#0074d9"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <div className="domain-body">
                  <div className="num">03 / NETWORKS</div>
                  <h3>Communication &amp; Networking</h3>
                  <p>
                    Wireless communication, industrial protocols, networking and data exchange.
                  </p>
                  <button
                    className="textlink"
                    type="button"
                    aria-pressed={selectedDomain === 2}
                    onClick={() => handleDomainSelect(2)}
                  >
                    Explore domain →
                  </button>
                </div>
              </article>

              <article className="domain">
                <div className="visual">
                  <svg viewBox="0 0 260 174" aria-hidden="true">
                    <rect
                      x="34"
                      y="20"
                      width="192"
                      height="134"
                      rx="8"
                      fill="#225b70"
                      stroke="#193c51"
                      strokeWidth="2"
                    />
                    <g fill="none" stroke="#7cd9dc" strokeWidth="2">
                      <path d="M50 40h35v30h24m-59 60h30V99h29m45-29h25V40h30m-55 59h25v31h30M50 86h59m45 0h55M120 20v36m18 61v37" />
                      <path d="M66 20v25l20 20m104 89v-30l-20-20" />
                    </g>
                    <rect
                      x="104"
                      y="59"
                      width="53"
                      height="54"
                      rx="3"
                      fill="#0b2033"
                      stroke="#c7e2eb"
                    />
                    <g stroke="#e6e9b6" strokeWidth="3">
                      <path d="M100 66h-9m9 10h-9m9 10h-9m9 10h-9m9 10h-9m70-40h9m-9 10h9m-9 10h9m-9 10h9m-9 10h9" />
                    </g>
                    <g fill="#cde5e7">
                      <circle cx="49" cy="34" r="4" />
                      <circle cx="211" cy="34" r="4" />
                      <circle cx="49" cy="140" r="4" />
                      <circle cx="211" cy="140" r="4" />
                    </g>
                    <text
                      x="130"
                      y="89"
                      fill="#8ae4e7"
                      textAnchor="middle"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      RM
                    </text>
                  </svg>
                </div>
                <div className="domain-body">
                  <div className="num">04 / ELECTRONICS</div>
                  <h3>PCB Technology</h3>
                  <p>
                    Circuit design, schematic capture, board layout, prototyping and testing.
                  </p>
                  <button
                    className="textlink"
                    type="button"
                    aria-pressed={selectedDomain === 3}
                    onClick={() => handleDomainSelect(3)}
                  >
                    Explore domain →
                  </button>
                </div>
              </article>
            </div>

            <div className="details" id="domain-details" ref={detailsRef} aria-live="polite">
              <div>
                <h3 id="detail-title">{activeDomain.title}</h3>
                <p id="detail-desc">{activeDomain.description}</p>
              </div>
              <ul id="detail-list">
                {activeDomain.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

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
                Explore proposed practical internships for Diploma, Polytechnic and B.Tech students
                in Electronics &amp; Communication, Robotics, Electrical and allied engineering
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
                <a
                  className="btn"
                  href="#contact"
                  onClick={() => setInterest("Student internship")}
                >
                  Enquire for Internship →
                </a>
                <a
                  href="#contact"
                  className="textlink"
                  style={{ alignSelf: "center", margin: 0 }}
                  onClick={() => setInterest("College partnership")}
                >
                  Partner with us ↗
                </a>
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
                systems. Our aim is to bring engineering concepts closer to practical applications
                and create opportunities for students to explore emerging technologies.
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

            <form id="enquiry" onSubmit={handleEnquirySubmit}>
              <div className="fields">
                <label>
                  Full name
                  <input name="name" autoComplete="name" required placeholder="Your name" />
                </label>
                <label>
                  Email address
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@example.com"
                  />
                </label>
              </div>
              <label>
                I&apos;m interested in
                <select
                  name="interest"
                  id="interest"
                  required
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                >
                  <option value="">Select an enquiry type</option>
                  <option>Student internship</option>
                  <option>College partnership</option>
                  <option>Engineering project</option>
                  <option>Workshop or training</option>
                  <option>Other enquiry</option>
                </select>
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  required
                  placeholder="Tell us what you would like to explore"
                />
              </label>
              <button className="btn" type="submit">
                Prepare Enquiry ↓
              </button>
              <p className="form-note">
                Demo only: prepares a local text file. No information is transmitted or stored by a
                server.
              </p>
              <p className="status" id="status" role="status">
                {statusMessage}
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <a className="brand" href="#main">
                robo<em>minds</em>
              </a>
              <p>Engineering intelligence. Connecting ideas with technology.</p>
            </div>
            <div>
              <h4>Explore</h4>
              <a href="#technology">Technologies</a>
              <a href="#solutions">Solutions</a>
              <a href="#projects">Project concepts</a>
            </div>
            <div>
              <h4>Company</h4>
              <a href="#about">About us</a>
              <a href="#academy">Internships</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
          <div className="copyright">
            <span>© 2026 Robominds. Website concept.</span>
            <span>Robotics • Electronics • Innovation</span>
          </div>
        </div>
      </footer>
    </>
  );
}
