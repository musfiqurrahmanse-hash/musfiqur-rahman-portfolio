import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Database, FileText, Download, GraduationCap, Award, BriefcaseBusiness, Mail, Phone, MapPin } from "lucide-react";
import {
  profile, socials, interests, skills, projects, projectCategories, research,
  datasets, education, certifications, achievements, experience, ongoingResearch, type ProjectCategory,
} from "@/content/portfolio";
import { Header } from "@/components/portfolio/Header";
import { ContactForm } from "@/components/portfolio/Contact";
import { Section, Card, Tag, ExtLink, Badge, Reveal } from "@/components/portfolio/ui";

function CertificatePreview({src,title}: {src:string; title:string}) {
  return <figure className="mt-5 overflow-hidden rounded-xl border bg-card">
    <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size certificate: ${title}`}>
      <img src={src} alt={`Certificate preview: ${title}`} className="max-h-72 w-full bg-white object-contain" loading="lazy" decoding="async" />
      <figcaption className="p-3 text-sm text-primary">View full-size certificate ↗ · {title.includes('Public copy') ? 'Privacy-safe public copy' : 'Full certificate'}</figcaption>
    </a>
  </figure>;
}
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Md. Musfiqur Rahman | AI/ML Research & Software Engineering | AIUB" },
      { name: "description", content: "Portfolio of Md. Musfiqur Rahman, CSE undergraduate at AIUB. Research in machine learning, XAI, NLP and computer vision; projects in software development." },
      { property: "og:title", content: "Md. Musfiqur Rahman — Portfolio" },
      { property: "og:description", content: "Academic profile, research, datasets, software projects and achievements." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://musfiqurrahmanse-hash.github.io/musfiqur-rahman-portfolio/" },
      { property: "og:image", content: "https://musfiqurrahmanse-hash.github.io/musfiqur-rahman-portfolio/images/profile-photo.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "index,follow" },
    ],
    links: [{ rel: "canonical", href: profile.portfolio }],
  }),
  component: Index,
});

function Index() {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");
  const shown = projects.filter((p) => filter === "all" || p.category === filter);

  return (
    <>
      <Header />
      <main id="main">
        <section id="home" className="relative overflow-hidden">
          <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 md:grid-cols-[1.35fr_0.85fr] md:pt-24">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal">{profile.tagline}</p>
              <h1 className="mt-5 text-5xl font-medium leading-[1.05] md:text-7xl">
                Md. Musfiqur<br /><em className="font-normal text-primary">Rahman</em>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground">{profile.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90">
                  Explore Projects <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
                <a href={`${import.meta.env.BASE_URL}${profile.cv}`} className="inline-flex items-center gap-2 rounded-lg border bg-card px-5 py-3 text-sm font-medium transition hover:border-primary/40" target="_blank" rel="noopener noreferrer"><Download className="h-4 w-4" aria-hidden /> View CV</a>
                <a href="#contact" className="rounded-lg border bg-card px-5 py-3 text-sm font-medium transition hover:border-primary/40">Contact Me</a>
              </div>
              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" />{profile.location}</span>
                <a className="inline-flex items-center gap-2 hover:text-primary" href={`mailto:${profile.email}`}><Mail className="h-4 w-4" />{profile.email}</a>
                <a className="inline-flex items-center gap-2 hover:text-primary" href={`tel:${profile.phone.replace(/[^+0-9]/g, "")}`}><Phone className="h-4 w-4" />{profile.phone}</a>
              </div>
              <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2" aria-label="Profiles">
                {socials.map((s) => <li key={s.label}><ExtLink href={s.href}>{s.label}</ExtLink></li>)}
              </ul>
            </Reveal>
            <Reveal className="flex justify-center">
              <div className="relative w-full max-w-[320px]">
                <div className="absolute -inset-3 rounded-[2rem] border border-dashed border-teal/50" />
                <img
                  src={`${import.meta.env.BASE_URL}${profile.photo}`}
                  alt="Portrait of Md. Musfiqur Rahman"
                  className="relative aspect-[4/5] w-full rounded-[1.6rem] border bg-card object-cover object-top shadow-card"
                  fetchPriority="high"
                />
                <div className="absolute -bottom-5 -left-5 rounded-xl border bg-card px-4 py-3 shadow-card">
                  <p className="text-xs text-muted-foreground">AIUB · CSE</p>
                  <p className="text-lg font-semibold">CGPA 3.93 / 4.00</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <Section id="about" eyebrow="01 — About" title="A bit about me" muted>
          <div className="grid gap-10 md:grid-cols-2">
            <Reveal className="space-y-4 text-lg leading-relaxed">
              {profile.about.map((p, i) => <p key={i}>{p}</p>)}
            </Reveal>
            <Reveal>
              <h3 className="text-xl font-medium">Areas of interest</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {interests.map((item) => <li key={item} className="rounded-full border bg-card px-4 py-2 text-sm">{item}</li>)}
              </ul>
            </Reveal>
          </div>
        </Section>

        <Section id="skills" eyebrow="02 — Skills" title="Technical skills">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <Reveal key={group.title}>
                <Card className="h-full">
                  <h3 className="text-lg font-medium">{group.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((skill) => <Tag key={skill}>{skill}</Tag>)}
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="projects" eyebrow="03 — Projects" title="Selected work" intro="Research implementations, software applications, team projects, and coursework repositories." muted>
          <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
            {projectCategories.map((category) => (
              <button key={category.id} onClick={() => setFilter(category.id)} aria-pressed={filter === category.id}
                className={`rounded-full border px-4 py-1.5 text-sm transition ${filter === category.id ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary/40"}`}>
                {category.label}
              </button>
            ))}
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((project) => (
              <Card key={project.title} className="flex flex-col overflow-hidden">
                {project.image && <img src={`${import.meta.env.BASE_URL}${project.image}`} alt={`Screenshot for ${project.title}`} loading="lazy" className="mb-4 aspect-video w-full rounded-lg border object-cover" />}
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="teal">{projectCategories.find((category) => category.id === project.category)?.label}</Badge>
                  {project.note && <span className="text-xs text-muted-foreground">{project.note}</span>}
                </div>
                <h3 className="mt-4 text-xl font-medium leading-snug">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{project.description}</p>
                {project.tags && <div className="mt-4 flex flex-wrap gap-1.5">{project.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>}
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                  {project.repo && <ExtLink href={project.repo}>View repository</ExtLink>}
                  {project.liveDemo && <ExtLink href={project.liveDemo}>Live demo</ExtLink>}
                </div>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="research" eyebrow="04 — Research" title="Research & publications" intro="Three accepted and presented conference papers. Proceedings publication is not claimed until independently verified.">
          <div className="grid gap-5 md:grid-cols-2">
            {research.map((item) => (
              <Card key={item.title}>
                <div className="flex flex-wrap items-center gap-2">
                  <FileText className="h-4 w-4 text-teal" aria-hidden />
                  <Badge tone="teal">{item.kind}</Badge>
                  <Badge>{item.status}</Badge>
                  {item.year && <Badge>{item.year}</Badge>}
                </div>
                <h3 className="mt-4 text-xl font-medium leading-snug">{item.title}</h3>
                {item.authorship && <p className="mt-2 text-sm font-medium text-primary">{item.authorship}</p>}
                {item.venue && <p className="mt-2 text-sm text-muted-foreground">{item.venue}</p>}
                <p className="mt-3 text-sm text-muted-foreground">{item.abstract}</p>
                {item.certificate && <CertificatePreview src={item.certificate} title={item.title} />}
                {(item.code || item.paperLink) && <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">{item.paperLink && <ExtLink href={item.paperLink}>AIUB research record</ExtLink>}{item.code && <ExtLink href={item.code}>View research code</ExtLink>}</div>}
              </Card>
            ))}
          </div>
          <h3 className="mt-16 text-2xl font-medium">Ongoing Research</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {ongoingResearch.map((item) => (
              <Card key={item.title}><h4 className="text-xl font-medium">{item.title}</h4><p className="mt-2 text-sm text-muted-foreground">{item.status}</p></Card>
            ))}
          </div>
          <h3 className="mt-16 flex items-center gap-2 text-2xl font-medium"><Database className="h-5 w-5 text-teal" aria-hidden /> Research dataset</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {datasets.map((dataset) => (
              <Card key={dataset.title}>
                <h4 className="font-display text-xl font-medium">{dataset.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{dataset.description}</p>
                {dataset.link && <div className="mt-5"><ExtLink href={dataset.link}>DOI: 10.17632/yp5y4thtfm.1</ExtLink></div>}
              </Card>
            ))}
          </div>
        </Section>

        <Section id="experience" eyebrow="05 — Experience" title="Teaching & mentoring" muted>
          <div className="grid gap-5 md:grid-cols-2">
            {experience.map((item) => (
              <Card key={item.role}>
                <div className="flex items-center gap-2 text-primary"><BriefcaseBusiness className="h-5 w-5" /><span className="text-sm font-medium">{item.organization}</span></div>
                <h3 className="mt-3 text-xl font-medium">{item.role}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.period}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                  {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="education" eyebrow="06 — Education" title="Education & achievements">
          <div className="space-y-4">
            {education.map((item) => (
              <Card key={item.institution} className="flex gap-4">
                <GraduationCap className="mt-1 h-6 w-6 shrink-0 text-primary" aria-hidden />
                <div>
                  <h3 className="text-xl font-medium">{item.institution}</h3>
                  <p className="mt-1">{item.degree}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{item.period} · {item.details}</p>
                  {item.certificates?.map(c => <CertificatePreview key={c.src} src={c.src} title={c.title} />)}
                </div>
              </Card>
            ))}
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {achievements.map((item) => (
              <Card key={item.title}>
                <div className="flex items-center gap-2"><Award className="h-5 w-5 text-teal" aria-hidden /><h3 className="font-medium">{item.title}</h3></div>
                {item.issuer && <p className="mt-2 text-sm text-muted-foreground">{item.issuer}</p>}
                {item.year && <p className="mt-1 text-sm text-muted-foreground">{item.year}</p>}
                {item.details && <p className="mt-2 text-sm text-muted-foreground">{item.details}</p>}
                {item.certificate && <CertificatePreview src={item.certificate} title={item.title} />}
                {item.link && <div className="mt-3"><ExtLink href={item.link}>Official event record</ExtLink></div>}
              </Card>
            ))}
          </div>
          {certifications.length > 0 && <div className="mt-10"><h3 className="text-xl font-medium">Certifications</h3>{certifications.map((item) => <p key={item.title}>{item.title}</p>)}</div>}
        </Section>

        <Section id="contact" eyebrow="07 — Contact" title="Let's connect">
          <div className="mb-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <a className="inline-flex items-center gap-2 hover:text-primary" href={`mailto:${profile.email}`}><Mail className="h-4 w-4" />{profile.email}</a>
            <a className="inline-flex items-center gap-2 hover:text-primary" href={`tel:${profile.phone.replace(/[^+0-9]/g, "")}`}><Phone className="h-4 w-4" />{profile.phone}</a>
          </div>
          <ContactForm />
        </Section>
      </main>
      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <ul className="flex flex-wrap gap-5">{socials.map((social) => <li key={social.label}><ExtLink href={social.href}>{social.label}</ExtLink></li>)}</ul>
        </div>
      </footer>
    </>
  );
}
