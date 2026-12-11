import type { Metadata } from "next";
import { Coffee, Scissors, Wrench, HeartHandshake, Lightbulb, ShieldCheck, Workflow } from "lucide-react";
import Reveal from "@/components/Reveal";
import { ContactLink } from "@/components/ContactLink";

export const metadata: Metadata = {
  title: "About Calder Automation",
  description: "Practical AI automation for independent shops, cafés, salons and local service businesses across the UK.",
};

const examples = [
  {
    icon: Coffee,
    title: "A café",
    body: "A customer asks about Sunday opening or the menu. The assistant checks the information the owner supplied and sends a clear reply.",
  },
  {
    icon: Scissors,
    title: "A salon or barber",
    body: "A customer asks for a Friday appointment. The system collects the service and preferred time, then sends the request to the team to confirm.",
  },
  {
    icon: Wrench,
    title: "A trades business",
    body: "A homeowner describes a repair. The system collects the job details and postcode, then passes the enquiry to the right person.",
  },
];

const principles = [
  { icon: HeartHandshake, title: "Keep it human", body: "Customers should still feel they are dealing with a real business. A person can take over whenever a conversation needs judgement or care." },
  { icon: Lightbulb, title: "Start with one task", body: "We look for the repeated job that causes the most friction, then build only what is useful for that job." },
  { icon: ShieldCheck, title: "Don't let it guess", body: "The assistant works from information you approve. When details are missing or a question is sensitive, it should pass the conversation on." },
  { icon: Workflow, title: "Fit around your tools", body: "The aim is to connect the tools you already use where possible, not make the team learn a complicated new system." },
];

export default function AboutPage() {
  return (
    <>
      <section className="subpage-hero about-hero">
        <div className="subpage-hero-grid" />
        <div className="section-shell subpage-hero-inner">
          <Reveal>
            <div className="section-kicker">CALDER AUTOMATION / ABOUT</div>
            <h1>Less admin.<br /><span className="text-muted">More human time.</span></h1>
            <p>We focus on the small jobs that pull owners and staff away from customers: repeated questions, booking requests and details that need copying from one place to another.</p>
            <div className="subpage-hero-meta"><span>FOR INDEPENDENT BUSINESSES</span><span>PRACTICAL BY DESIGN</span></div>
          </Reveal>
        </div>
      </section>

      <section className="about-story section-pad">
        <div className="section-shell about-story-grid">
          <Reveal>
            <div className="section-kicker">THE IDEA IS SIMPLE</div>
            <div className="about-stamp">
              <span>OUR PRINCIPLE</span>
              <b>Technology should make the human part of business easier.</b>
              <i>PEOPLE FIRST · PRACTICAL BY DESIGN</i>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div>
              <h2>Start with the task.<br /><span className="text-muted">Not the technology.</span></h2>
              <p>A local business does not need another complicated dashboard just because it wants to use AI. It needs a straightforward way to deal with the jobs that repeat every day.</p>
              <p>That might mean answering common WhatsApp questions, collecting the details for an appointment or making sure a new enquiry does not disappear in a busy inbox.</p>
              <p>We plan each workflow around the way the business already operates. The business decides what information can be used, what the system is allowed to do and when a person needs to take over.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="about-examples-section section-pad">
        <div className="section-shell">
          <Reveal>
            <div className="section-kicker">A FEW EVERYDAY EXAMPLES</div>
            <h2>Small jobs that<br /><span className="text-muted">can be handled better.</span></h2>
          </Reveal>
          <div className="about-example-grid">
            {examples.map(({ icon: Icon, title, body }, index) => (
              <Reveal key={title} delay={index * 0.07}>
                <article className="about-example-card">
                  <span className="about-example-icon"><Icon size={20} strokeWidth={1.6} /></span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="about-examples-note">These are examples of possible workflows, not claims about existing client projects. The exact setup depends on the tools and process each business uses.</p>
        </div>
      </section>

      <section className="principles-section section-pad">
        <div className="section-shell">
          <Reveal><div className="section-kicker">HOW WE APPROACH THE WORK</div><h2>Clear rules.<br /><span className="text-muted">Useful systems.</span></h2></Reveal>
          <div className="principles-grid">
            {principles.map(({ icon: Icon, title, body }, index) => (
              <Reveal key={title} delay={index * 0.07}>
                <div className="principle-card"><span><Icon size={21} /></span><h3>{title}</h3><p>{body}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="section-shell about-cta-inner">
          <div><div className="section-kicker">START WITH ONE EVERYDAY PROBLEM</div><h2>Make the routine<br /><span className="text-lime">work more smoothly.</span></h2></div>
          <ContactLink className="button-primary" label="Email Calder Automation" />
        </div>
      </section>
    </>
  );
}
