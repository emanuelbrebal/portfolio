import { useEffect, useState, type ReactNode } from "react";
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

function Head({ project: x }: { project: Project }) {
  return (
    <header className="case-head">
      <p className="case-name"><strong>{x.name}</strong> {x.kind}</p>
      <h2>{x.title}</h2>
      <p className="about">{x.about}</p>
      <ul className="tags" aria-label="Conceitos estudados">
        {x.tags.map((t) => <li key={t}>{t}</li>)}
      </ul>
      <p className="stack">{x.stack}</p>
      <Links project={x} />
    </header>
  );
}

/** Índice de projetos no formato da saída do Pest. */
function Tests() {
  const all = [MAIN, ...FEATURED];
  return (
    <nav className="tests" aria-label="Projetos em destaque">
      <p className="tests-cmd" aria-hidden="true">pest --filter=Emanuel</p>
      <p className="tests-head"><mark>PASS</mark> Projetos</p>
      <ul>
        {all.map((x) => (
          <li key={x.id}>
            <a href={`#${x.id}`}><strong>{x.name}</strong> <span>{x.short}</span></a>
          </li>
        ))}
      </ul>
      <p className="tests-head"><mark className="is-todo">TODO</mark> Java, em estudo</p>
      <p className="tests-sum" aria-hidden="true">Tests: {all.length} passed, 1 todo</p>
    </nav>
  );
}

function Story({ project: x }: { project: Project }) {
  return (
    <dl className="story">
      <div><dt>Desafio técnico</dt><dd>{x.before}</dd></div>
      <div><dt>Solução</dt><dd>{x.solution}</dd></div>
      <div><dt>Resultado</dt><dd>{x.result}</dd></div>
    </dl>
  );
}

/** Seção visível agora, para marcar no menu. */
function useSection(ids: string[]) {
  const [now, setNow] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (all) => all.forEach((e) => setNow((old) => (e.isIntersecting ? e.target.id : old === e.target.id ? "" : old))),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return now;
}

const SECTIONS = [["projetos", "Projetos"], ["trajetoria", "Trajetória"], ["contato", "Contato"]];
const SECTION_IDS = SECTIONS.map(([id]) => id);

const PATH = [
  { when: "mar–jun 2026", what: "Desenvolvedor web júnior, THEP", text: "Frequência, notas e boletim do THEP EDU, e mais de 800 questões em 44 simulados." },
  { when: "2024–2026", what: "Estágio em desenvolvimento web, SEPLAG-AL", text: "Sistemas internos com Laravel e PostgreSQL, em equipe de 6 a 8 devs." },
  { when: "2023–2027", what: "Sistemas de Informação, CESMAC", text: "" },
  { when: "2018–2022", what: "Técnico em Informática para Internet, IFAL", text: "" },
];

/** Só o que existe no código. RAG fica fora até haver um projeto com RAG. */
const AI = [
  { what: "Guardrails", how: "Resposta com dose de remédio ou promessa de cura é barrada antes de chegar ao paciente.", where: "OncoMente" },
  { what: "Prompt injection", how: "O contexto de saúde é montado no servidor. O que o app envia nesse campo é ignorado.", where: "OncoMente" },
  { what: "Few-shot prompting", how: "Exemplos de resposta no prompt definem o tom e o tamanho.", where: "OncoMente" },
  { what: "Saída estruturada", how: "O modelo responde em JSON validado. Se errar, recebe o erro e tenta mais uma vez.", where: "Radar Mensal" },
  { what: "Tool use", how: "O modelo pesquisa na web e informa a fonte de cada dado.", where: "Radar Mensal" },
  { what: "MCP, skills e subagentes", how: "Uso no Claude Code, com skills e agentes que montei para planejar e revisar.", where: "Meu dia a dia" },
];

const TECH = [
  { k: "Uso nos projetos", v: "PHP, Laravel, TypeScript, React, React Native, NestJS, Vue 3, Inertia, PostgreSQL, Prisma, Tailwind, Pest, Docker, GitHub Actions" },
  { k: "Também conheço", v: "Python, MySQL, Redis, Figma" },
  { k: "Estudando", v: "Java" },
  { k: "Como uso IA", v: "Especifico antes e reviso o que o Claude Code e o Cursor geram" },
];

export function App() {
  const now = useSection(SECTION_IDS);
  return (
    <>
      <a className="skip" href="#projetos">Ir para o conteúdo</a>
      <header className="nav">
        <a className="nav-logo" href="#topo" aria-label="Emanuel Brebal, início"><img src={photo} width={44} height={44} alt="" /></a>
        <nav aria-label="Principal">
          {SECTIONS.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={now === id ? "true" : undefined}>{label}</a>
          ))}
        </nav>
      </header>

      <main id="topo">
        <section className="hero" aria-labelledby="nome">
          <div className="hero-main">
            <h1 id="nome">Emanuel Brebal</h1>
            <div>
            <p className="hero-role">Sou desenvolvedor full-stack. Crio sistemas web com Laravel, React e TypeScript, do banco de dados à tela.</p>
            <p className="hero-meta">Também integro IA, com limites claros do que ela pode responder. Fiz 18 meses de estágio na SEPLAG-AL, passei pela THEP como júnior e concluo Sistemas de Informação em 2027.</p>
            <p className="links">
              {CONTACT_EMAIL && <a className="btn btn-main" href={`mailto:${CONTACT_EMAIL}`}>Enviar e-mail</a>}
              <a className="btn" href={CV_URL} download>Baixar currículo</a>
            </p>
            <p className="hero-avail">Disponível para vaga remota, de estágio ou júnior. Inglês B2.</p>
            </div>
          </div>

          <Tests />
        </section>

        <div id="projetos">
          <article id={MAIN.id} className="case case-main">
            <div className="case-top">
              <Head project={MAIN} />
              <Story project={MAIN} />
            </div>
            <div className="case-show">
              {MAIN.proof}
              {MAIN.media}
            </div>
          </article>

          <div className="cases">
            {FEATURED.map((x) => (
              <article key={x.id} id={x.id} className={`case case-card${x.proof ? "" : " case-solo"}`}>
                <div className="case-top">
                  <Head project={x} />
                  <Story project={x} />
                </div>
                <div className="case-show">
                  {x.proof}
                  {x.media}
                </div>
              </article>
            ))}
          </div>

          <section className="ai" aria-labelledby="ia-t">
            <h2 id="ia-t">IA que já usei nos projetos</h2>
            <ul>
              {AI.map((x) => (
                <li key={x.what}>
                  <h3>{x.what}</h3>
                  <p>{x.how}</p>
                  <span>{x.where}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="more" aria-labelledby="mais-t">
            <h2 id="mais-t">Em andamento</h2>
            <p className="more-all"><Out href={GITHUB}>Ver todos no GitHub</Out></p>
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
        <div className="contact-grid">
          <div>
            <h2>Tem uma vaga ou um projeto?</h2>
            <p>Estou disponível para vaga remota, de estágio ou júnior.</p>
            {CONTACT_EMAIL && <a className="btn btn-main" href={`mailto:${CONTACT_EMAIL}`}>Enviar e-mail</a>}
          </div>
          <ul className="channels">
            {CONTACT_EMAIL && <li><a href={`mailto:${CONTACT_EMAIL}`}><strong>E-mail</strong><span>{CONTACT_EMAIL}</span></a></li>}
            <li><Out href={LINKEDIN}><strong>LinkedIn</strong><span>emanuel-victor-brebal</span></Out></li>
            <li><Out href={GITHUB}><strong>GitHub</strong><span>emanuelbrebal</span></Out></li>
            <li><a href={CV_URL} download><strong>Currículo</strong><span>PDF, 1 página</span></a></li>
          </ul>
        </div>
        <div className="sign">
          <img src={photo} width={44} height={44} alt="" loading="lazy" />
          <p><strong>Emanuel Brebal</strong> Marechal Deodoro, AL (UTC−3)</p>
          <a href="#topo">Voltar ao topo</a>
        </div>
      </footer>
    </>
  );
}
