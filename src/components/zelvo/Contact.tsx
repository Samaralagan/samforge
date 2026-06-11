  import "@/components/zelvo/ContactFormWidget";
  import { SectionHeader } from "./Services";
  import { Mail, Phone } from "lucide-react";

  const INFO = [
    { icon: Mail,  label: "Email",    value: "samaralagannthayaparan@gmail.com", href: "mailto:samaralagannthayaparan@gmail.com" },
    { icon: Phone, label: "Phone",    value: "+94 766414945",                    href: "tel:+94766414945" },
  ];

  const SOCIAL = [
    {
      label: "GitHub",
      href: "https://github.com/Samaralagan",
      icon: () => (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/thayaparan-samaralagan-b32532242/",
      icon: () => (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
  ];

  export function Contact() {
    return (
      <section id="contact" className="relative py-7 sm:py-10 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 70% 50%, oklch(0.5 0.07 195 / 0.18), transparent 60%)" }}
          aria-hidden
        />
        <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Contact"
            title="Let's build something great together."
            sub="Have a project in mind? I'd love to hear about it."
          />

          <div className="mt-10 grid lg:grid-cols-2 gap-8 items-center">
            <div className="flex flex-col gap-4 lg:pr-4">
              <p className="text-muted-foreground text-sm leading-relaxed">
                Have a project in mind? Fill out the form and I'll get back to you within one business day.
              </p>
              {INFO.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="group flex items-center gap-4 rounded-2xl p-4 border border-white/10 hover:-translate-y-0.5 transition-transform"
                  style={{ background: "var(--surface)", boxShadow: "var(--shadow-card)" }}
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/20 ring-1 ring-highlight/20 group-hover:ring-highlight/60 transition">
                    <item.icon className="h-5 w-5 text-highlight" />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{item.label}</div>
                    <div className="text-sm font-semibold mt-0.5">{item.value}</div>
                  </div>
                </a>
              ))}
              <div className="flex gap-3 mt-1">
                {SOCIAL.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 flex-1 rounded-2xl p-4 border border-white/10 hover:-translate-y-0.5 transition-transform"
                    style={{ background: "var(--surface)", boxShadow: "var(--shadow-card)" }}
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/20 ring-1 ring-highlight/20 group-hover:ring-highlight/60 transition text-highlight">
                      <s.icon />
                    </span>
                    <div>
                      <div className="text-xs uppercase tracking-widest text-muted-foreground">{s.label}</div>
                      <div className="text-sm font-semibold mt-0.5">/{s.label === "GitHub" ? "Samaralagan" : "thayaparan-samaralagan"}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <contact-form-widget />
          </div>
        </div>
      </section>
    );
  }
