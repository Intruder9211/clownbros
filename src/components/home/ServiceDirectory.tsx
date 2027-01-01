"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AI_SERVICES, aiServiceHref } from "@/lib/aiServices";
import s from "./ServiceDirectory.module.css";

/* ---------------- Data ---------------- */

type GroupId = "web" | "mobile" | "ai" | "growth";

interface Service {
  name: string;
  href: string;
  summary: string;
  stack: string[];
}

interface CapabilityGroup {
  id: GroupId;
  index: string;
  title: string;
  tagline: string;
  services: Service[];
}

const GROUPS: CapabilityGroup[] = [
  {
    id: "web",
    index: "01",
    title: "Websites & Web Apps",
    tagline:
      "Your website should bring in customers, not just sit there looking nice.",
    services: [
      {
        name: "Websites that sell",
        href: "/services/web-development",
        summary:
          "Slow, outdated, or a pain to update? We build fast sites you can edit yourself. Hosting, domain and launch included.",
        stack: ["Next.js", "WordPress", "Shopify", "MERN"],
      },
      {
        name: "Custom web apps & SaaS",
        href: "/services/web-development",
        summary:
          "Got an idea for a product, a client portal or an internal tool? We take it from rough sketch to live, paying users.",
        stack: ["React", "Node.js", "PostgreSQL", "Stripe"],
      },
      {
        name: "Design that makes sense",
        href: "/services/ui-ux-design",
        summary:
          "If people can’t figure out your site in five seconds, they leave. We design screens that feel obvious.",
        stack: ["Figma", "Prototypes", "Design Systems"],
      },
    ],
  },
  {
    id: "mobile",
    index: "02",
    title: "Mobile Apps",
    tagline: "Your customers are on their phones. Your business should be too.",
    services: [
      {
        name: "iOS & Android apps",
        href: "/services/mobile-apps",
        summary:
          "One app that works on both iPhone and Android, so you pay once instead of twice.",
        stack: ["React Native", "Expo", "Push Notifications"],
      },
    ],
  },
  {
    id: "ai",
    index: "03",
    title: "AI & Automation",
    tagline: "Stop doing the same boring task every single day.",
    services: [
      {
        name: "AI assistants & automations",
        href: "/services/ai-solutions",
        summary:
          "Chatbots that answer your customers, and workflows that sort leads, write reports and handle data entry while you sleep.",
        stack: ["OpenAI / Claude", "Chatbots", "Workflow Automation"],
      },
      ...AI_SERVICES.map((svc) => ({
        name: svc.title,
        href: aiServiceHref(svc.slug),
        summary: `${svc.short}.`,
        stack: svc.stack.slice(0, 3),
      })),
    ],
  },
  {
    id: "growth",
    index: "04",
    title: "Growth",
    tagline: "A great website no one finds is just an expensive secret.",
    services: [
      {
        name: "SEO & lead generation",
        href: "/services/seo-growth",
        summary:
          "Get found on Google and turn visitors into enquiries that land in your inbox.",
        stack: ["SEO", "Google Search", "Analytics", "Landing Pages"],
      },
      {
        name: "Data & reporting",
        href: "/contact",
        summary:
          "Messy Excel sheets turned into clear dashboards you can actually make decisions with.",
        stack: ["Excel", "Google Sheets", "Dashboards"],
      },
    ],
  },
];

const ORANGE = "#F15A3B";
const COBALT = "#3154D9";

/* ---------------- Icons (line, currentColor) ---------------- */

const ICONS: Record<GroupId, ReactNode> = {
  web: (
    <>
      <rect x="2.5" y="4" width="19" height="15" rx="2" className={s.draw} />
      <path d="M2.5 8.5h19M6 12h6M6 15h9" className={s.draw} />
    </>
  ),
  mobile: (
    <>
      <rect
        x="6.5"
        y="2.5"
        width="11"
        height="19"
        rx="2.5"
        className={s.draw}
      />
      <path d="M10.5 18.5h3" className={s.draw} />
    </>
  ),
  ai: (
    <>
      <circle cx="5" cy="6" r="2.2" />
      <circle cx="19" cy="6" r="2.2" />
      <circle cx="12" cy="18" r="2.2" />
      <path d="M7 7l4 9M17 7l-4 9M7.2 6h9.6" className={s.draw} />
    </>
  ),
  growth: (
    <>
      <path d="M3 20h18" />
      <path d="M4 16l5-5 4 3 7-8" className={s.draw} />
      <path d="M15 6h5v5" className={s.draw} />
    </>
  ),
};

function Icon({ id }: { id: GroupId }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={s.icon}
      aria-hidden="true"
    >
      {ICONS[id]}
    </svg>
  );
}

/* ---------------- Illustrations ---------------- */

const CARD = {
  fill: "#fff",
  stroke: "currentColor",
  strokeOpacity: 0.1,
} as const;

function WebViz() {
  const d = (t: number) => ({ animationDelay: `${t}s` });
  return (
    <svg viewBox="0 0 400 200" fill="none">
      {/* browser */}
      <rect x="20" y="10" width="360" height="180" rx="12" {...CARD} />
      <path d="M20 32h360" stroke="currentColor" strokeOpacity=".08" />
      <circle cx="34" cy="21" r="3" fill={ORANGE} />
      <circle cx="44" cy="21" r="3" fill="currentColor" fillOpacity=".15" />
      <circle cx="54" cy="21" r="3" fill="currentColor" fillOpacity=".15" />
      <rect x="130" y="15" width="140" height="12" rx="6" fill="currentColor" fillOpacity=".05" />
      <text x="200" y="23.5" textAnchor="middle" fontSize="6.5" fillOpacity=".5" fill="currentColor" className={s.mono}>
        https://yourbrand.com
      </text>

      {/* nav */}
      <g className={s.webBlock} style={d(0.1)}>
        <text x="36" y="51" fontSize="8.5" fontWeight="700" fill="currentColor">yourbrand</text>
        <text x="214" y="50.5" fontSize="6.5" fill="currentColor" fillOpacity=".55">Work</text>
        <text x="240" y="50.5" fontSize="6.5" fill="currentColor" fillOpacity=".55">Services</text>
        <text x="276" y="50.5" fontSize="6.5" fill="currentColor" fillOpacity=".55">About</text>
        <rect x="316" y="40" width="50" height="15" rx="7.5" fill={ORANGE} />
        <text x="341" y="50" textAnchor="middle" fontSize="6" fontWeight="600" fill="#fff">Contact</text>
      </g>

      {/* hero copy */}
      <g className={s.webBlock} style={d(0.3)}>
        <rect x="36" y="66" width="92" height="13" rx="6.5" fill={COBALT} fillOpacity=".1" />
        <circle cx="45" cy="72.5" r="2.2" fill={COBALT} />
        <text x="51" y="74.8" fontSize="5.8" fontWeight="600" fill={COBALT}>Open for new projects</text>
      </g>
      <g className={s.webBlock} style={d(0.45)}>
        <text x="36" y="100" fontSize="17" fontWeight="700" letterSpacing="-.5" fill="currentColor">Websites that</text>
        <text x="36" y="120" fontSize="17" fontWeight="700" letterSpacing="-.5" fill={COBALT}>bring customers.</text>
      </g>
      <g className={s.webBlock} style={d(0.6)}>
        <text x="36" y="136" fontSize="6.8" fill="currentColor" fillOpacity=".55">Fast, mobile-ready and easy to edit.</text>
      </g>
      <g className={s.webBlock} style={d(0.75)}>
        <rect x="36" y="148" width="74" height="21" rx="10.5" fill="currentColor" />
        <text x="73" y="161" textAnchor="middle" fontSize="6.5" fontWeight="600" fill="#fff">Get a free quote</text>
        <text x="120" y="161" fontSize="6.5" fontWeight="600" fill="currentColor" fillOpacity=".7">See our work →</text>
      </g>

      {/* dashboard card */}
      <g className={s.webBlock} style={d(0.9)}>
        <rect x="212" y="64" width="154" height="112" rx="12" fill={COBALT} fillOpacity=".06" />
        <text x="224" y="80" fontSize="5.8" fill="currentColor" fillOpacity=".5">PageSpeed score</text>
        <text x="224" y="102" fontSize="20" fontWeight="700" fill="currentColor">98</text>
        <text x="249" y="102" fontSize="7" fill="currentColor" fillOpacity=".4">/100</text>
        <circle cx="340" cy="88" r="14" stroke="currentColor" strokeOpacity=".08" strokeWidth="4" />
        <circle
          cx="340" cy="88" r="14" stroke={ORANGE} strokeWidth="4" strokeLinecap="round"
          pathLength={100} strokeDasharray="92 100" transform="rotate(-90 340 88)"
          className={s.ring}
        />
      </g>
      <g className={s.webBlock} style={d(1.05)}>
        <rect x="222" y="112" width="134" height="54" rx="9" fill="#fff" />
        <text x="231" y="125" fontSize="5.8" fill="currentColor" fillOpacity=".5">Enquiries this week</text>
        <text x="347" y="125" textAnchor="end" fontSize="6" fontWeight="700" fill="#2A8F6A">▲ 24%</text>
        {[10, 14, 12, 18, 16, 22, 27].map((h, i) => (
          <rect
            key={i} x={231 + i * 17} y={159 - h} width="10" height={h} rx="2.5"
            fill={i === 6 ? ORANGE : COBALT} fillOpacity={i === 6 ? 1 : 0.25}
          />
        ))}
      </g>

      {/* cursor clicks the CTA */}
      <g className={s.cursor}>
        <g transform="translate(200 120)">
          <circle className={s.clickRing} cx="0" cy="0" r="8" stroke={ORANGE} strokeWidth="1.5" />
          <path
            d="M0 0l0 13 3.5-3.2 2.6 5.6 2.2-1-2.6-5.5 4.8-.3Z"
            fill="currentColor" stroke="#fff" strokeWidth="1"
          />
        </g>
      </g>
    </svg>
  );
}

function MobileViz() {
  const clip = useId();
  const W = 86;
  const status = (
    <>
      <text x="8" y="13" fontSize="5.5" fontWeight="600" fill="currentColor">9:41</text>
      <rect x="66" y="8.5" width="12" height="5" rx="1.5" stroke="currentColor" strokeOpacity=".5" strokeWidth=".8" />
    </>
  );
  return (
    <svg viewBox="0 0 400 200" fill="none">
      <defs>
        <clipPath id={clip}>
          <rect x="157" y="15" width={W} height="170" rx="14" />
        </clipPath>
      </defs>

      {/* side cards */}
      <g className={s.floatA}>
        <rect x="36" y="46" width="100" height="44" rx="11" {...CARD} />
        <rect x="46" y="56" width="24" height="24" rx="7" fill={COBALT} fillOpacity=".12" />
        <path d="M52 62h12v12H52z M56 70h4" stroke={COBALT} strokeWidth="1.4" strokeLinecap="round" />
        <text x="76" y="66" fontSize="7" fontWeight="700" fill="currentColor">iOS + Android</text>
        <text x="76" y="76" fontSize="5.6" fill="currentColor" fillOpacity=".5">One codebase</text>
      </g>
      <g className={s.floatA} style={{ animationDelay: "-2.5s" }}>
        <rect x="264" y="112" width="104" height="44" rx="11" {...CARD} />
        <rect x="274" y="122" width="24" height="24" rx="7" fill={ORANGE} fillOpacity=".12" />
        <path d="M281 136v-4a5 5 0 0 1 10 0v4l1.5 2h-13Z M284.5 140.5h3" stroke={ORANGE} strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" />
        <text x="304" y="132" fontSize="7" fontWeight="700" fill="currentColor">Push alerts</text>
        <text x="304" y="142" fontSize="5.6" fill="currentColor" fillOpacity=".5">Delivered ✓</text>
      </g>

      {/* phone */}
      <rect x="150" y="8" width="100" height="184" rx="21" fill="currentColor" />
      <g clipPath={`url(#${clip})`}>
        <g className={s.screens}>
          <g transform="translate(157 15)">
            {/* screen 1: order tracking */}
            <g>
              <rect width={W} height="170" fill="#fff" />
              {status}
              <text x="8" y="30" fontSize="5.5" fill="currentColor" fillOpacity=".5">Good morning,</text>
              <text x="8" y="41" fontSize="10" fontWeight="700" fill="currentColor">Aanya</text>
              <rect x="8" y="50" width="70" height="52" rx="9" fill={COBALT} />
              <text x="15" y="62" fontSize="5.2" fill="#fff" fillOpacity=".7">Order #2041</text>
              <text x="15" y="74" fontSize="7.5" fontWeight="700" fill="#fff">Out for</text>
              <text x="15" y="83" fontSize="7.5" fontWeight="700" fill="#fff">delivery</text>
              <rect x="15" y="90" width="56" height="3" rx="1.5" fill="#fff" fillOpacity=".25" />
              <rect x="15" y="90" width="40" height="3" rx="1.5" fill="#fff" />
              <text x="8" y="117" fontSize="6" fontWeight="600" fill="currentColor">Recent</text>
              <rect x="8" y="122" width="70" height="14" rx="5" fill="currentColor" fillOpacity=".05" />
              <text x="13" y="131" fontSize="5.2" fill="currentColor" fillOpacity=".7">Reorder groceries</text>
              <rect x="8" y="148" width="70" height="14" rx="7" fill="currentColor" />
              <text x="43" y="157.5" textAnchor="middle" fontSize="5.5" fontWeight="600" fill="#fff">Track order</text>
            </g>
            {/* screen 2: booking */}
            <g transform={`translate(${W} 0)`}>
              <rect width={W} height="170" fill="#fff" />
              {status}
              <text x="8" y="34" fontSize="10" fontWeight="700" fill="currentColor">Book a slot</text>
              <text x="8" y="44" fontSize="5.2" fill="currentColor" fillOpacity=".5">Thursday</text>
              {Array.from({ length: 14 }, (_, i) => (
                <circle
                  key={i} cx={13 + (i % 7) * 10} cy={56 + Math.floor(i / 7) * 10} r="3.2"
                  fill={i === 9 ? ORANGE : "currentColor"} fillOpacity={i === 9 ? 1 : 0.08}
                />
              ))}
              {["10:00", "11:30", "2:00"].map((t, i) => (
                <g key={t}>
                  <rect x="8" y={80 + i * 17} width="70" height="13" rx="6.5"
                    fill={i === 1 ? ORANGE : "currentColor"} fillOpacity={i === 1 ? 0.12 : 0.05}
                    stroke={i === 1 ? ORANGE : "none"} strokeWidth=".8" />
                  <text x="43" y={88.6 + i * 17} textAnchor="middle" fontSize="5.5" fontWeight="600"
                    fill={i === 1 ? ORANGE : "currentColor"}>{t}</text>
                </g>
              ))}
              <rect x="8" y="148" width="70" height="14" rx="7" fill={ORANGE} />
              <text x="43" y="157.5" textAnchor="middle" fontSize="5.5" fontWeight="600" fill="#fff">Confirm booking</text>
            </g>
            {/* screen 3: payment */}
            <g transform={`translate(${W * 2} 0)`}>
              <rect width={W} height="170" fill="#fff" />
              {status}
              <circle cx="43" cy="50" r="14" fill="#2A8F6A" fillOpacity=".12" />
              <path d="M37 50l4 4 8-8" stroke="#2A8F6A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <text x="43" y="80" textAnchor="middle" fontSize="5.5" fill="currentColor" fillOpacity=".5">Payment received</text>
              <text x="43" y="96" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor">₹1,250</text>
              <path d="M8 108h70" stroke="currentColor" strokeOpacity=".1" strokeDasharray="2 2" />
              <text x="8" y="120" fontSize="5.2" fill="currentColor" fillOpacity=".5">Method</text>
              <text x="78" y="120" textAnchor="end" fontSize="5.2" fontWeight="600" fill="currentColor">UPI</text>
              <text x="8" y="131" fontSize="5.2" fill="currentColor" fillOpacity=".5">Status</text>
              <text x="78" y="131" textAnchor="end" fontSize="5.2" fontWeight="600" fill="#2A8F6A">Paid</text>
              <rect x="8" y="148" width="70" height="14" rx="7" fill="#2A8F6A" />
              <text x="43" y="157.5" textAnchor="middle" fontSize="5.5" fontWeight="600" fill="#fff">Done</text>
            </g>
          </g>
        </g>
      </g>
      <rect x="186" y="12" width="28" height="6" rx="3" fill="#000" />
      <g className={s.notify}>
        <rect x="160" y="24" width="80" height="18" rx="9" fill="currentColor" />
        <circle cx="171" cy="33" r="3" fill={ORANGE} />
        <text x="178" y="35" fontSize="5.5" fontWeight="600" fill="#fff">New booking · now</text>
      </g>
    </svg>
  );
}

function AiViz() {
  const outs = [
    { y: 30, label: "Lead tagged: Website", color: COBALT },
    { y: 78, label: "Reply drafted", color: ORANGE },
    { y: 126, label: "Added to CRM", color: "#2A8F6A" },
  ];
  const paths = [
    "M124 74 C146 74 150 92 170 92",
    ...outs.map((o) => `M230 92 C252 92 248 ${o.y + 13} 270 ${o.y + 13}`),
  ];
  return (
    <svg viewBox="0 0 400 200" fill="none">
      {paths.map((d, i) => (
        <g key={d}>
          <path d={d} stroke="currentColor" strokeOpacity=".12" strokeWidth="1.5" />
          <path d={d} className={s.flow} stroke={i ? outs[i - 1].color : COBALT} strokeOpacity=".6" strokeWidth="1.5" />
          <path
            d={d} className={s.packet} pathLength={100}
            style={{ animationDelay: [0, 0.9, 1.05, 1.2][i] + "s" }}
            stroke={i ? outs[i - 1].color : COBALT} strokeWidth="5" strokeLinecap="round"
          />
        </g>
      ))}

      {/* incoming enquiry */}
      <g className={s.floatA}>
        <rect x="16" y="42" width="108" height="64" rx="11" {...CARD} />
        <rect x="26" y="52" width="14" height="10" rx="2" stroke="currentColor" strokeOpacity=".5" strokeWidth="1" />
        <path d="M26.5 53l6.5 5 6.5-5" stroke="currentColor" strokeOpacity=".5" strokeWidth="1" />
        <text x="45" y="59.5" fontSize="6" fontWeight="700" fill="currentColor">New enquiry</text>
        <text x="26" y="76" fontSize="6.5" fill="currentColor" fillOpacity=".8">“Hi, can you build a</text>
        <text x="26" y="85" fontSize="6.5" fill="currentColor" fillOpacity=".8">booking website?”</text>
        <text x="26" y="98" fontSize="5" fill="currentColor" fillOpacity=".4" className={s.mono}>website form · just now</text>
      </g>

      {/* AI core */}
      <rect x="170" y="62" width="60" height="60" rx="16" fill="currentColor" />
      <rect x="170" y="62" width="60" height="60" rx="16" stroke={COBALT} strokeOpacity=".6" className={s.glow} />
      <circle cx="200" cy="85" r="8" stroke="#fff" strokeOpacity=".15" strokeWidth="2" />
      <path d="M200 77 A8 8 0 0 1 208 85" className={s.spin} stroke={ORANGE} strokeWidth="2" strokeLinecap="round" />
      <text x="200" y="108" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#fff">AI agent</text>
      <text x="200" y="136" textAnchor="middle" fontSize="5.5" fill="currentColor" fillOpacity=".5">reads · sorts · replies</text>

      {/* outputs */}
      {outs.map((o, i) => (
        <g key={o.label} className={s.webBlock} style={{ animationDelay: `${0.4 + i * 0.2}s` }}>
          <rect x="270" y={o.y} width="114" height="26" rx="13" {...CARD} />
          <circle cx="284" cy={o.y + 13} r="5" fill={o.color} fillOpacity=".15" />
          <path
            className={s.done} d={`M281.5 ${o.y + 13}l2 2 3.5-4`}
            stroke={o.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
          />
          <text x="295" y={o.y + 15.2} fontSize="6.3" fontWeight="600" fill="currentColor">{o.label}</text>
        </g>
      ))}

      {/* status bar */}
      <rect x="16" y="166" width="368" height="22" rx="11" fill="currentColor" fillOpacity=".04" />
      <circle cx="30" cy="177" r="3" fill="#2A8F6A" className={s.blink} />
      <text x="38" y="179.2" fontSize="6" fontWeight="600" fill="currentColor">Agent online</text>
      <text x="372" y="179.2" textAnchor="end" fontSize="6" fill="currentColor" fillOpacity=".5">Works while you sleep</text>
    </svg>
  );
}

function GrowthViz() {
  const clip = useId();
  const bars = [22, 30, 27, 40, 50, 62];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const cx = (i: number) => 54 + i * 56;
  const line = bars.map((h, i) => `${i ? "L" : "M"}${cx(i)} ${174 - h - 8}`).join(" ");
  return (
    <svg viewBox="0 0 400 200" fill="none">
      <defs>
        <clipPath id={clip}>
          <rect className={s.typing} x="38" y="18" width="150" height="16" />
        </clipPath>
      </defs>
      {/* search */}
      <rect x="20" y="12" width="210" height="28" rx="14" {...CARD} />
      <circle cx="33" cy="25" r="4.5" stroke="currentColor" strokeOpacity=".5" strokeWidth="1.4" />
      <path d="M36.5 28.5l3 3" stroke="currentColor" strokeOpacity=".5" strokeWidth="1.4" strokeLinecap="round" />
      <text x="44" y="28.6" fontSize="7.5" fill="currentColor" clipPath={`url(#${clip})`}>web designer near me</text>

      {/* search result */}
      <g className={s.webBlock} style={{ animationDelay: ".9s" }}>
        <rect x="20" y="48" width="210" height="52" rx="11" {...CARD} />
        <text x="30" y="61" fontSize="5.3" fill="#2A8F6A" className={s.mono}>yourbrand.com</text>
        <text x="30" y="73" fontSize="8" fontWeight="700" fill={COBALT}>Your Business — Web Design</text>
        <text x="30" y="85" fontSize="5.6" fill="currentColor" fillOpacity=".55">Fast websites for local businesses.</text>
        <text x="30" y="93" fontSize="5.6" fill="currentColor" fillOpacity=".55">Free quote in 24 hours.</text>
        <rect x="186" y="54" width="36" height="13" rx="6.5" fill={ORANGE} />
        <text x="204" y="62.8" textAnchor="middle" fontSize="5.5" fontWeight="700" fill="#fff">Top 3</text>
      </g>

      {/* metric cards */}
      <g className={s.floatA}>
        <rect x="246" y="12" width="138" height="40" rx="11" {...CARD} />
        <text x="256" y="26" fontSize="5.6" fill="currentColor" fillOpacity=".5">Organic visitors</text>
        <text x="256" y="43" fontSize="12" fontWeight="700" fill="currentColor">4,820</text>
        <text x="374" y="43" textAnchor="end" fontSize="6.5" fontWeight="700" fill="#2A8F6A">▲ 63%</text>
      </g>
      <g className={s.floatA} style={{ animationDelay: "-2.5s" }}>
        <rect x="246" y="58" width="138" height="40" rx="11" {...CARD} />
        <text x="256" y="72" fontSize="5.6" fill="currentColor" fillOpacity=".5">New enquiries</text>
        <text x="256" y="89" fontSize="12" fontWeight="700" fill="currentColor">38</text>
        <text x="374" y="89" textAnchor="end" fontSize="6.5" fontWeight="700" fill={ORANGE}>this month</text>
      </g>

      {/* chart */}
      <path d="M20 174h364" stroke="currentColor" strokeOpacity=".12" />
      {[130, 150].map((y) => (
        <path key={y} d={`M20 ${y}h364`} stroke="currentColor" strokeOpacity=".05" strokeDasharray="3 4" />
      ))}
      {bars.map((h, i) => (
        <g key={i}>
          <rect
            className={s.bar} style={{ animationDelay: `${i * 0.08}s` }}
            x={cx(i) - 14} y={174 - h} width="28" height={h} rx="5"
            fill={i === bars.length - 1 ? COBALT : "currentColor"}
            fillOpacity={i === bars.length - 1 ? 0.85 : 0.08}
          />
          <text x={cx(i)} y="189" textAnchor="middle" fontSize="5.8" fill="currentColor" fillOpacity=".45" className={s.mono}>
            {months[i]}
          </text>
        </g>
      ))}
      <path
        className={s.growLine} pathLength={1} d={line}
        stroke={ORANGE} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
      />
      <g className={s.peak} transform={`translate(${cx(5)} ${174 - 62 - 8})`}>
        <circle r="9" fill={ORANGE} fillOpacity=".18" />
        <circle r="4" fill={ORANGE} />
      </g>
    </svg>
  );
}

const VISUALS: Record<GroupId, () => ReactNode> = {
  web: WebViz,
  mobile: MobileViz,
  ai: AiViz,
  growth: GrowthViz,
};

function Visual({ id }: { id: GroupId }) {
  const V = VISUALS[id];
  return (
    <div className={s.viz} aria-hidden="true">
      <V />
    </div>
  );
}

/* ---------------- Shared pieces ---------------- */
export default function ServiceDirectory() {
  const root = useRef<HTMLElement>(null);
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  // After a menu click, hold the clicked item until the scroll settles.
  const lockUntil = useRef(0);
  const uid = useId();
  useEffect(() => {
    const el = root.current!,
      menu = nav.current!;
    const panels = Array.from(el.querySelectorAll<HTMLElement>("[data-group]"));
    let frame = 0;
    function sync() {
      frame = 0;
      if (performance.now() < lockUntil.current) return;
      // Desktop: the sticky menu's top offset. Mobile: a reading line near mid-screen,
      // matching where the side rail sits.
      const line = window.matchMedia("(max-width: 899px)").matches
        ? window.innerHeight * 0.45
        : Math.max((parseFloat(getComputedStyle(menu).top) || 0) + 32, window.innerHeight * 0.4);
      let next = 0;
      panels.forEach((panel, i) => {
        if (panel.getBoundingClientRect().top <= line) next = i;
      });
      setActive(next);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(sync);
    }
    const sizes = new ResizeObserver(schedule);
    [menu, el, ...panels].forEach((node) => sizes.observe(node));
    const visible = new IntersectionObserver((entries) => {
      for (const entry of entries)
        entry.target.toggleAttribute("data-playing", entry.isIntersecting);
    });
    el.querySelectorAll("." + s.viz).forEach((node) => visible.observe(node));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      visible.disconnect();
      sizes.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <section className={s.root} ref={root} aria-labelledby={uid}>
      <div className="studio-container">
        <header className={s.header}>
          <div>
            <span className={s.eyebrow}>05 — What We Engineer</span>
            <h2 id={uid} className="font-display">
              Everything you need to grow online.
              <em className="font-serif-editorial">
                Built, launched and looked after.
              </em>
            </h2>
            <p className={s.intro}>
              Websites, apps, AI tools and marketing, all from one team. Pick
              what you need, or tell us the problem and we’ll suggest the
              right fix.
            </p>
          </div>
          <Link href="/services" className="btn-studio-outline">
            Full Service Directory <ArrowUpRight size={17} />
          </Link>
        </header>
        <div className={s.layout}>
          <nav ref={nav} className={s.menu} aria-label="Service categories">
            {GROUPS.map((g, i) => (
              <a
                key={g.id}
                href={"#services-" + g.id}
                aria-label={g.title}
                aria-current={active === i ? "location" : undefined}
                onClick={(e) => {
                  if (
                    e.metaKey ||
                    e.ctrlKey ||
                    e.altKey ||
                    e.shiftKey ||
                    e.button !== 0
                  )
                    return;
                  const panel = document.getElementById("services-" + g.id);
                  if (!panel) return;
                  e.preventDefault();
                  panel.focus({ preventScroll: true });
                  setActive(i);
                  lockUntil.current = performance.now() + 1200;
                  panel.scrollIntoView({
                    block: "start",
                    behavior: matchMedia("(prefers-reduced-motion: reduce)")
                      .matches
                      ? "instant"
                      : "smooth",
                  });
                }}
              >
                <small>{g.index}</small>
                <i className={s.tile}>
                  <Icon id={g.id} />
                </i>
                <span className="font-display">
                  {g.title}
                  <em>
                    {g.services.length}{" "}
                    {g.services.length === 1 ? "service" : "services"}
                  </em>
                </span>
                <b>{["Web", "Mobile", "AI", "Growth"][i]}</b>
                <ArrowUpRight size={18} />
              </a>
            ))}
          </nav>
          <div className={s.feed}>
            {GROUPS.map((g) => (
              <article
                key={g.id}
                data-group={g.id}
                id={"services-" + g.id}
                tabIndex={-1}
                className={s.panel}
              >
                <h3 className="font-display">
                  <small>{g.index} / 04</small>
                  {g.title}
                </h3>
                <p>{g.tagline}</p>
                <Visual id={g.id} />
                <ul>
                  {g.services.map((service, n) => (
                    <li key={service.name}>
                      <Link href={service.href} className={s.row}>
                        <em>{String(n + 1).padStart(2, "0")}</em>
                        <strong className="font-display">{service.name}</strong>
                        <i className={s.go}>
                          <ArrowUpRight size={17} />
                        </i>
                        <span>{service.summary}</span>
                        <small>
                          {service.stack.map((tech) => (
                            <b key={tech}>{tech}</b>
                          ))}
                        </small>
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
        <footer className={s.footer}>
          Not sure which one you need?
          <Link href="/contact" className="btn-studio-primary">
            Tell Us the Problem <ArrowUpRight size={16} />
          </Link>
        </footer>
      </div>
    </section>
  );
}
