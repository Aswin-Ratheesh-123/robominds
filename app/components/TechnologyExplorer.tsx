"use client";

import { useRef, useState } from "react";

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

export function TechnologyExplorer() {
  const [selectedDomain, setSelectedDomain] = useState(0);
  const detailsRef = useRef<HTMLDivElement>(null);
  const activeDomain = DOMAINS[selectedDomain];

  function handleDomainSelect(index: number) {
    setSelectedDomain(index);
    if (typeof window !== "undefined" && window.innerWidth < 721) {
      detailsRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  return (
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
            Explore core electronics and robotics technologies, from connected sensors and embedded
            systems to intelligent machines and circuit board design.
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
                Connected devices, smart sensors, embedded controllers and cloud-based monitoring.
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
                Robot control, industrial automation concepts, actuators and intelligent systems.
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
  );
}
