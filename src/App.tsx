import type { ReactNode } from "react";
import photo from "./assets/media/emanuel.webp";
import { CONTACT_EMAIL, CV_URL } from "./contact";
import { FEATURED, MAIN, MORE, type Project } from "./projects";
import "./styles.css";

const LINKEDIN = "https://linkedin.com/in/emanuel-victor-brebal";
const GITHUB = "https://github.com/emanuelbrebal";

function Out({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a className={className} href={href} rel="noopener noreferrer" target="_blank">
      {children}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  );
}

function Links({ project: x }: { project: Project }) {
  return (
    <p className="links">
      {x.demo && <Out className="btn btn-ink" href={x.demo}>Abrir demonstração<span className="sr-only"> do {x.name}</span></Out>}
      {x.repo && <Out className="btn" href={x.repo}>Ver código<span className="sr-only"> do {x.name}</span></Out>}
      {!x.repo && <span className="private">Código privado</span>}
    </p>
  );
}

function Topics({ project: x }: { project: Project }) {
  return (
    <dl className="topics" aria-label="Conceitos estudados">
      {x.topics.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Head({ project: x }: { project: Project }) {
  return (
    <header className="case-head">
      <p className="case-name"><strong>{x.name}</strong> {x.short}</p>
      <h2>{x.problem}</h2>
    </header>
  );
}

const PATH = [
  { when: "mar–jun 2026", what: "Desenvolvedor web júnior, THEP", text: "Frequência, notas e boletim do THEP EDU, e mais de 800 questões em 44 simulados." },
  { when: "2024–2026", what: "Estágio em desenvolvimento web, SEPLAG-AL", text: "Sistemas internos com Laravel e PostgreSQL, em equipe de 6 a 8 devs." },
  { when: "2023–2027", what: "Sistemas de Informação, CESMAC", text: "" },
  { when: "2018–2022", what: "Técnico em Informática para Internet, IFAL", text: "" },
];

const TECH = [
  { k: "Uso nos projetos", v: "PHP, Laravel, TypeScript, React, React Native, NestJS, Vue 3, Inertia, PostgreSQL, Prisma, Tailwind, Pest, Docker, GitHub Actions" },
  { k: "Também conheço", v: "Python, MySQL, Redis, Figma" },
  { k: "Estudando", v: "Java" },
  { k: "Como uso IA", v: "Especifico antes e reviso o que o Claude Code e o Cursor geram" },
];

export function App() {
  return (
    <>
      <a className="skip" href="#projetos">Ir para o conteúdo</a>
      <header className="nav">
        <a className="nav-logo" href="#topo" aria-label="Emanuel Brebal, início"><img src={photo} width={44} height={44} alt="" /></a>
        <nav aria-label="Principal">
          <a href="#projetos">Projetos</a>
          <a href="#trajetoria">Trajetória</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <main id="topo">
        <section className="hero" aria-labelledby="nome">
          <div className="hero-main">
            <h1 id="nome">Emanuel Brebal</h1>
            <p className="hero-role">Desenvolvedor full-stack com Laravel, React e TypeScript.</p>
            <p className="hero-meta">18 meses de estágio na SEPLAG-AL. Inglês B2.</p>
            <p className="links">
              {CONTACT_EMAIL && <a className="btn btn-main" href={`mailto:${CONTACT_EMAIL}`}>Enviar e-mail</a>}
              <a className="btn" href={CV_URL} download>Baixar currículo</a>
            </p>
            <p className="hero-avail">Disponível para vaga remota, de estágio ou júnior.</p>
          </div>

          <nav className="index" aria-label="Projetos em destaque">
            <ul>
              {[MAIN, ...FEATURED].map((x) => (
                <li key={x.id}>
                  <a href={`#${x.id}`}>
                    <strong>{x.name}</strong>
                    <span>{x.short}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        <div id="projetos">
          <article id={MAIN.id} className="case case-main">
            <Head project={MAIN} />
            <div className="case-main-grid">
              <div className="case-text">
                <p>{MAIN.text}</p>
                <Topics project={MAIN} />
                <p className="stack">{MAIN.stack}</p>
                <Links project={MAIN} />
              </div>
              {MAIN.proof}
              {MAIN.media}
            </div>
          </article>

          {FEATURED.map((x) => (
            <article key={x.id} id={x.id} className="case">
              <Head project={x} />
              <div className="case-grid">
                <div className="case-text">
                  <p>{x.text}</p>
                  <Topics project={x} />
                  <p className="stack">{x.stack}</p>
                  <Links project={x} />
                </div>
                {x.proof}
                {x.media}
              </div>
            </article>
          ))}

          <section className="more" aria-labelledby="mais-t">
            <h2 id="mais-t">Em andamento</h2>
            <ul>
              {MORE.map((x) => (
                <li key={x.name}>
                  <h3>{x.name}</h3>
                  <p>{x.text}</p>
                  {x.repo ? <Out href={x.repo}>Ver código<span className="sr-only"> do {x.name}</span></Out> : <span>{x.status}</span>}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section id="trajetoria" className="path" aria-labelledby="trajetoria-t">
          <h2 id="trajetoria-t">Trajetória</h2>
          <div className="path-grid">
            <ol>
              {PATH.map((x) => (
                <li key={x.what}>
                  <time>{x.when}</time>
                  <div>
                    <h3>{x.what}</h3>
                    {x.text && <p>{x.text}</p>}
                  </div>
                </li>
              ))}
            </ol>
            <dl>
              {TECH.map((x) => (
                <div key={x.k}>
                  <dt>{x.k}</dt>
                  <dd>{x.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer id="contato" className="contact">
        <h2>Contato</h2>
        {CONTACT_EMAIL && <a className="contact-mail" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>}
        <p>
          <Out href={LINKEDIN}>LinkedIn</Out>
          <Out href={GITHUB}>GitHub</Out>
          <a href={CV_URL} download>Currículo (PDF)</a>
        </p>
        <p className="contact-place">Marechal Deodoro, AL (UTC−3)</p>
      </footer>
    </>
  );
}
