import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Container, Magnetic, Reveal } from "../ui/primitives";
import { profile } from "../../data/content";

function LocalTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: "Asia/Kolkata",
        }).format(new Date()),
      );
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return <span className="tabular-nums">{time || "—"} IST</span>;
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="relative z-10 pb-20 pt-24 sm:pt-32 lg:pt-40">
      <Container>
        <div className="grid gap-14 border-t border-cream/12 pt-12 lg:grid-cols-12 lg:gap-10 lg:pt-16">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="mono-label text-warm">06</span>
                <span className="h-px w-8 bg-cream/25" />
                <span className="mono-label text-cream/55">Contact</span>
              </div>
            </Reveal>

            <Reveal y={32} delay={0.06}>
              <h2 className="mt-7 text-[clamp(2.5rem,6.4vw,5.1rem)] font-light leading-[0.95] tracking-[-0.05em] text-cream">
                Let&rsquo;s build something
                <br />
                worth <span className="serif-italic text-warm">shipping</span>.
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-7 max-w-[46ch] text-[0.98rem] leading-relaxed text-cream/82">
                Open to Software Engineering internships, full-stack collaborations, and open-source
                engineering problems worth careful craftsmanship.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10">
                <p className="mono-label text-[0.5rem] text-cream/65">Email</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
                  <a
                    href={`mailto:${profile.email}`}
                    data-cursor="EMAIL"
                    className="group break-all font-display text-[clamp(1.25rem,3.2vw,2.1rem)] leading-none tracking-tight text-cream transition-colors duration-300 hover:text-warm"
                  >
                    {profile.email}
                  </a>
                  <button
                    onClick={copyEmail}
                    data-cursor="COPY"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cream/15 text-cream/55 transition-colors hover:border-warm/50 hover:text-cream"
                    aria-label={copied ? "Email copied" : "Copy email address"}
                  >
                    {copied ? (
                      <Check size={13} className="text-warm" />
                    ) : (
                      <Copy size={13} strokeWidth={1.6} />
                    )}
                  </button>
                  <span aria-live="polite" className="mono-label text-[0.46rem] text-warm/85">
                    {copied ? "Copied to clipboard" : ""}
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Magnetic strength={5}>
                  <a href={`mailto:${profile.email}`} data-cursor="EMAIL" className="btn-primary">
                    Start a conversation
                    <ArrowUpRight size={15} strokeWidth={2} />
                  </a>
                </Magnetic>
                <a
                  href="/resume.html"
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="OPEN"
                  className="btn-ghost"
                >
                  Download Resume
                </a>
              </div>
            </Reveal>
          </div>

          {/* aside */}
          <div className="lg:col-span-5 lg:pl-6">
            <Reveal delay={0.1}>
              <div className="panel p-6">
                <div className="flex items-center justify-between">
                  <p className="mono-label text-[0.48rem] text-cream/40">Availability</p>
                  <span className="flex items-center gap-1.5">
                    <span className="dot-pulse" />
                    <span className="mono-label text-[0.46rem] text-cream/55">Open</span>
                  </span>
                </div>
                <p className="mt-3 text-[0.88rem] leading-snug text-cream/85">
                  {profile.availability}
                </p>

                <dl className="mt-6 space-y-3 border-t border-cream/12 pt-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="mono-label text-[0.48rem] text-cream/60">Based in</dt>
                    <dd className="text-[0.84rem] text-cream/88">{profile.location}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="mono-label text-[0.48rem] text-cream/60">Local time</dt>
                    <dd className="text-[0.84rem] text-cream/88">
                      <LocalTime />
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="mono-label text-[0.48rem] text-cream/60">Education</dt>
                    <dd className="text-right text-[0.84rem] text-cream/88">
                      IIT Patna · 9.0 CPI
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-6 panel p-6">
                <p className="mono-label text-[0.5rem] text-warm">Profiles</p>
                <ul className="mt-2">
                  {profile.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target={social.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer noopener"
                        data-cursor="OPEN"
                        className="group flex items-center justify-between gap-4 border-b border-cream/10 py-3.5 transition-colors last:border-b-0 hover:border-warm/40"
                      >
                        <span className="text-[0.88rem] text-cream/90 transition-colors group-hover:text-cream">
                          {social.label}
                        </span>
                        <span className="flex items-center gap-3">
                          <span className="mono-label max-w-[24ch] truncate text-[0.46rem] text-cream/65">
                            {social.handle}
                          </span>
                          <ArrowUpRight
                            size={12}
                            className="text-cream/55 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-warm"
                          />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
