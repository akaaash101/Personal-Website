import CopyEmail from "@/components/CopyEmail";
import Section from "@/components/Section";
import { certifications, education, experience, projects, site, skills } from "@/content";

export default function Home() {
  return (
    <>
      <div className="py-24 text-center md:py-36">
        <h1 className="text-5xl font-medium leading-tight md:text-7xl">Hi, I&apos;m {site.name.split(" ")[0]}.</h1>
        <p className="mt-4 text-xl">{site.headline}</p>
        <p className="mt-2 text-muted">{site.intro}</p>
        <p className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#contact" className="rounded-full bg-accent px-6 py-2.5 text-on-accent">Get in touch</a>
          <a href={site.linkedin} className="rounded-full border border-field px-6 py-2.5">LinkedIn</a>
          <a href={site.github} className="rounded-full border border-field px-6 py-2.5">GitHub</a>
        </p>
      </div>

      <Section id="about" title="About">
        <div className="space-y-4">
          {site.about.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <ul className="space-y-6">
          {experience.map((e) => (
            <li key={`${e.org}-${e.role}`} className="grid gap-1 md:grid-cols-[10rem_1fr] md:gap-4">
              <p className="text-sm text-muted">{e.dates}</p>
              <div>
                <h3 className="font-medium">{e.role}</h3>
                <p className="text-sm text-muted">{e.org}</p>
                <p className="mt-1">{e.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="projects" title="Projects">
        <ul className="grid gap-5 sm:grid-cols-2">
          {projects.map((p) => (
            <li key={p.name} className="flex flex-col rounded-xl border border-line bg-card p-6 transition hover:border-accent motion-safe:hover:-translate-y-1">
              <h3 className="text-lg font-medium">{p.name}</h3>
              <p className="mt-2">{p.summary}</p>
              <p className="mt-3 text-sm text-muted">{p.stack.join(" · ")}</p>
              <p className="mt-auto flex gap-4 pt-4">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} className="link" aria-label={`${p.name}: ${l.label}`}>
                    {l.label}
                  </a>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="skills" title="Skills and certifications">
        <dl className="space-y-4">
          {skills.map((s) => (
            <div key={s.group}>
              <dt className="mb-2 text-sm text-muted">{s.group}</dt>
              <dd className="flex flex-wrap gap-2">
                {s.items.split(", ").map((item) => (
                  <span key={item} className="rounded-full border border-line bg-card px-3 py-1 text-sm transition-colors hover:border-accent">{item}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <ul className="mt-6 space-y-2">
          {certifications.map((c) => (
            <li key={c.name}>
              {c.name}
              {c.verify && (
                <>
                  {" "}
                  <a href={c.verify} className="link" aria-label={`Verify ${c.name}`}>Verify</a>
                </>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="education" title="Education">
        <ul className="space-y-4">
          {education.map((e) => (
            <li key={e.school}>
              <h3 className="font-medium">{e.school}</h3>
              <p>{e.program}</p>
              <p className="text-sm text-muted">
                {e.dates}
                {"gpa" in e && ` · GPA ${e.gpa}`}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="contact" title="Contact">
        <CopyEmail email={site.email} />
        <p className="mt-4 flex gap-4">
          <a href={site.linkedin} className="link">LinkedIn</a>
          <a href={site.github} className="link">GitHub</a>
        </p>
      </Section>
    </>
  );
}
