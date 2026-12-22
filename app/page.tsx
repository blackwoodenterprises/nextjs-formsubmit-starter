import ContactForm from "./contact-form";
import { SITE } from "@/config";

const services = [
  { title: "Websites", body: "Fast, accessible marketing sites built with Next.js." },
  { title: "Branding", body: "Logos, colour systems and type that feel like you." },
  { title: "Care plans", body: "Updates, monitoring and small changes every month." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>{SITE.tagline}</h1>
          <p>A statically exported Next.js site with a working contact form. No API route, no Server Action, no API keys.</p>
          <a className="btn" href="#contact">
            Get in touch
          </a>
        </div>
      </section>

      <section id="services">
        <div className="container">
          <h2>Services</h2>
          <p className="lead">Replace this section with your own content.</p>
          <div className="grid">
            {services.map((s) => (
              <div className="card" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="container">
          <div>
            <h2>Contact us</h2>
            <p className="lead">Tell us about your project and we&apos;ll reply within one working day.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
