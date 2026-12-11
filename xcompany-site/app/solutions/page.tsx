"use client";

import type { Metadata } from "next";
import { useState } from "react";
import { ArrowDown, ArrowUpRight, MessageCircle, Headphones, CalendarCheck, Zap, Network, Sparkles, Check, UserRound, ChevronDown } from "lucide-react";
import Reveal from "@/components/Reveal";
import { ContactLink } from "@/components/ContactLink";
import { services } from "@/lib/site";

const icons = [MessageCircle, Headphones, CalendarCheck, Zap, Network, Sparkles];

const detail = [
  {
    bestFor: "Cafés, salons, trades and other businesses that receive regular WhatsApp questions.",
    steps: ["A customer sends a message at any time.", "The assistant checks the approved business information you supplied.", "It answers straightforward questions and records useful details such as the customer's name or request.", "If the question is unclear or needs a decision, it passes the conversation to your team."],
    human: "Your team controls the information and takes over complaints, unusual requests, quotes or anything the assistant cannot confidently answer."
  },
  {
    bestFor: "Businesses that answer the same service, availability, delivery or policy questions throughout the day.",
    steps: ["A customer asks a question through the connected channel.", "The assistant finds the relevant answer in your approved FAQs and business information.", "It replies in clear, consistent language.", "If the request is sensitive, unusual or outside its information, it flags it for a person."],
    human: "Your staff handle judgement calls, complaints and exceptions. The assistant is not meant to make decisions that need human judgement."
  },
  {
    bestFor: "Salons, barbers, clinics, classes and service businesses that arrange appointments.",
    steps: ["The customer asks for a service or appointment.", "The workflow collects the service, preferred date/time and contact details.", "It checks or forwards the request to the booking system you use, depending on the agreed setup.", "The customer receives the next step or confirmation, with reminders sent if included in the setup."],
    human: "Your team confirms requests when availability needs checking and handles rescheduling or special requirements."
  },
  {
    bestFor: "Businesses that receive quote requests, website forms or enquiries that can get buried in a busy inbox.",
    steps: ["A new enquiry arrives from a connected form, message or channel.", "The workflow saves the contact details and what the customer needs.", "It alerts the right person and can create a follow-up reminder.", "If configured, it sends a polite follow-up when an enquiry has not received a response."],
    human: "Your team decides what to quote, whether to accept the work and what to say in a personal follow-up."
  },
  {
    bestFor: "Teams that copy information between forms, spreadsheets, inboxes, calendars or customer systems.",
    steps: ["A chosen event happens, such as a new form submission or booking request.", "The workflow takes the relevant fields from that event.", "It passes the information to the connected tool, such as a customer list or team notification.", "It can record the outcome so the next person knows what has happened."],
    human: "Staff stay responsible for checking important records and handling steps that require approval. Only the tools agreed during setup are connected."
  },
  {
    bestFor: "Businesses with a specific internal process or repeat question that does not fit a standard automation.",
    steps: ["We define the assistant's job and the information it is allowed to use.", "We organise your supplied documents, FAQs or process notes into a useful knowledge source.", "A staff member or customer asks a question in the agreed interface.", "The assistant gives a relevant answer and routes gaps or uncertain requests to a person."],
    human: "Your team owns the source information and reviews important answers. The assistant should say when it does not know rather than invent an answer."
  }
];

export default function SolutionsPage() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <>
      <section className="subpage-hero">
        <div className="subpage-hero-grid" />
        <div className="section-shell subpage-hero-inner">
          <Reveal>
            <div className="section-kicker">XCOMPANY / SOLUTIONS</div>
            <h1>Automation<br /><span className="text-muted">with a job to do.</span></h1>
            <p>Not technology for the sake of it. Practical automation for the conversations, admin and follow-ups that keep your business moving.</p>
            <div className="subpage-hero-meta"><span>01 — 06 / SYSTEMS</span><span>SELECT ANY SYSTEM TO SEE HOW IT WORKS</span></div>
          </Reveal>
        </div>
      </section>
      <section className="solutions-detail section-pad">
        <div className="section-shell">
          {services.map((service, index) => {
            const Icon = icons[index];
            const isOpen = expanded === index;
            return (
              <Reveal key={service.number}>
                <article className={isOpen ? "solution-detail-card expanded" : "solution-detail-card"}>
                  <button
                    type="button"
                    className="solution-detail-toggle"
                    aria-expanded={isOpen}
                    aria-controls={`solution-detail-${service.number}`}
                    onClick={() => setExpanded(isOpen ? null : index)}
                  >
                    <span className="solution-detail-index">{service.number}<span> / 06</span></span>
                    <span className="solution-detail-icon"><Icon size={23} /></span>
                    <span className="solution-detail-main">
                      <span className="solution-detail-title">{service.title}</span>
                      <span className="solution-short">{service.short}</span>
                      <span className="solution-summary">{service.description}</span>
                      <span className="solution-tags">{service.outcomes.map(tag => <span key={tag}>{tag}</span>)}</span>
                      <span className="solution-open-hint">{isOpen ? "CLOSE DETAILS" : "CLICK TO SEE HOW IT WORKS"} <ChevronDown size={14} /></span>
                    </span>
                    <span className="solution-enquire-icon" aria-hidden="true"><ArrowDown size={18} /></span>
                  </button>
                  {isOpen && (
                    <div className="solution-expanded" id={`solution-detail-${service.number}`}>
                      <div className="solution-expanded-intro">
                        <span className="solution-expanded-label">WHAT THIS DOES IN PRACTICE</span>
                        <p>{service.plain}</p>
                        <div className="solution-example"><span>REAL-WORLD EXAMPLE</span><p>{service.example}</p></div>
                      </div>
                      <div className="solution-expanded-steps">
                        <span className="solution-expanded-label">HOW IT WORKS</span>
                        <ol>{detail[index].steps.map((step, stepIndex) => <li key={stepIndex}><span>{String(stepIndex + 1).padStart(2, "0")}</span>{step}</li>)}</ol>
                      </div>
                      <div className="solution-expanded-footer">
                        <div><span className="solution-expanded-label">A GOOD FIT FOR</span><p>{detail[index].bestFor}</p></div>
                        <div><span className="solution-expanded-label"><UserRound size={13} /> WHERE YOUR TEAM STAYS INVOLVED</span><p>{detail[index].human}</p></div>
                        <ContactLink className="button-primary solution-expanded-cta" label="Ask about this automation" />
                      </div>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
      <section className="solution-note-section">
        <div className="section-shell solution-note">
          <div><div className="section-kicker">NO ONE-SIZE-FITS-ALL SETUPS</div><h2>Your process first.<br /><span className="text-lime">The technology second.</span></h2></div>
          <p>We begin with the part of the day that feels unnecessarily repetitive. Then we shape a system around it — with clear limits, sensible handovers and your team still in control.</p>
        </div>
      </section>
      <section className="subpage-end section-pad">
        <div className="section-shell subpage-end-inner">
          <div><span className="section-kicker">START WITH ONE USEFUL CHANGE</span><h2>What could you<br /><span className="text-muted">hand over?</span></h2></div>
          <ContactLink className="button-primary" label="Email XCompany" />
        </div>
      </section>
    </>
  );
}
