import { useEffect, useState, type ReactNode } from "react";
import { CONTACT_EMAIL, CV_NAME, CV_URL } from "./contact";
import { EN, t } from "./lang";
import { FEATURED, MAIN, MORE, type Project } from "./projects";
import "./styles.css";

const LINKEDIN = "https://linkedin.com/in/emanuel-victor-brebal";
const GITHUB = "https://github.com/emanuelbrebal";

function Out({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a className={className} href={href} rel="noopener noreferrer" target="_blank">
      {children}
      <span className="sr-only"> {t("(abre em nova aba)", "(opens in a new tab)")}</span>
    </a>
  );
}

function Links({ project: x }: { project: Project }) {
  return (
    <p className="links">
      {x.demo && <Out className="btn btn-ink" href={x.demo}>{t("Abrir demonstração", "Live demo")}<span className="sr-only">: {x.name}</span></Out>}
      {x.repo && <Out className="btn" href={x.repo}>{t("Ver código", "View code")}<span className="sr-only">: {x.name}</span></Out>}
      {!x.repo && <span className="private">{t("Código privado", "Private code")}</span>}
      {x.demo && <span className="wake">{t("A demo pode levar até 1 min para abrir.", "The demo may take up to 1 min to load.")}</span>}
    </p>
  );
}

function Head({ project: x }: { project: Project }) {
  return (
    <header className="case-head">
      <p className="case-name"><strong>{x.name}</strong> {x.kind}</p>
      <h2>{x.title}</h2>
      <p className="about">{x.about}</p>
      <ul className="tags" aria-label={t("Conceitos", "Concepts")}>
        {x.tags.map((tag) => <li key={tag}>{tag}</li>)}
      </ul>
      <p className="stack">{x.stack}</p>
      <Links project={x} />
    </header>
  );
}

/** Índice de projetos no formato da saída do Pest, com o estado real de cada um. */
function Tests() {
  const all = [MAIN, ...FEATURED];
  const groups = [
    { tag: "PASS", label: t("Prontos", "Ready"), list: all.filter((x) => !x.wip) },
    { tag: "WIP", label: t("Em desenvolvimento", "In progress"), list: all.filter((x) => x.wip) },
  ];
  return (
    <nav className="tests" aria-label={t("Projetos em destaque", "Featured projects")}>
      <p className="tests-cmd" aria-hidden="true">pest --filter=Emanuel</p>
      {groups.map((g) => (
        <div key={g.tag} className={g.tag === "WIP" ? "is-wip" : undefined}>
          <p className="tests-head"><mark>{g.tag}</mark> {g.label}</p>
          <ul>
            {g.list.map((x) => (
              <li key={x.id}>
                <a href={`#${x.id}`}><strong>{x.name}</strong> <span>{x.short}</span></a>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="tests-sum" aria-hidden="true">Tests: {groups[0].list.length} passed, {groups[1].list.length} wip</p>
    </nav>
  );
}

function Story({ project: x }: { project: Project }) {
  return (
    <dl className="story">
      <div><dt>{t("Desafio técnico", "Challenge")}</dt><dd>{x.before}</dd></div>
      <div><dt>{t("Solução", "Solution")}</dt><dd>{x.solution}</dd></div>
      <div><dt>{t("Resultado", "Result")}</dt><dd>{x.result}</dd></div>
    </dl>
  );
}

/** Link direto (/#radar): a página é montada depois da navegação, e o navegador não acha a âncora sozinho. */
function useDirectLink() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    // Espera as fontes, que mudam a altura das seções acima do alvo.
    document.fonts.ready.then(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant" }));
  }, []);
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

const SECTIONS = [["trajetoria", t("Trajetória", "Experience")], ["projetos", t("Projetos", "Projects")], ["contato", t("Contato", "Contact")]];
const SECTION_IDS = SECTIONS.map(([id]) => id);

/** Sistemas da SEPLAG descritos pela função, sem os nomes internos. */
const PATH = [
  {
    when: t("mar–jun 2026", "Mar–Jun 2026"),
    what: "THEP",
    does: [
      t("Entreguei os módulos de frequência, notas e boletim de um SaaS de gestão escolar, com acesso por papel, da direção ao aluno.", "Delivered the attendance, grades and report card modules of a school management SaaS, with role-based access for everyone from principals to students."),
      t("Organizei mais de 800 questões em 44 simulados.", "Organized 800+ questions into 44 mock exams."),
    ],
    stack: "Laravel, React, PostgreSQL",
  },
  {
    when: t("set 2024–mar 2026", "Sep 2024–Mar 2026"),
    what: t("SEPLAG-AL, governo de Alagoas", "SEPLAG-AL, Alagoas state government"),
    does: [
      t("Construí sozinho o formulário de recenseamento dos servidores.", "Built the civil servant census form on my own."),
      t("Em equipe de 6 a 8 devs, mais três sistemas: frequência digital, posse e nomeação, e publicação de artigos para a rede pública.", "In a team of 6 to 8 developers, built three more systems: digital attendance, appointment of new civil servants, and article publishing for the public sector."),
    ],
    stack: "Laravel, Blade, PostgreSQL",
  },
];

/** Só o que existe no código. RAG fica fora até haver um projeto com RAG. */
const AI = [
  { what: "Spec-driven development", how: t("Escrevo o PRD, divido em tarefas e só então gero o código, que passa por testes e revisão.", "I write the PRD, split it into tasks and only then generate code, which goes through tests and review."), where: "OncoMente, THEP" },
  { what: t("Skills próprias", "Custom skills"), how: t("Criei a /aprimorar, que transforma um pedido solto em prompt com contexto, tarefa e critérios de aceite, e a /pressao\u2060-\u2060tecnica, que testa uma decisão com quatro revisores.", "I created /aprimorar, which turns a rough request into a prompt with context, task and acceptance criteria, and /pressao\u2060-\u2060tecnica, which challenges a decision with four reviewers."), where: "Claude Code" },
  { what: t("Orquestração de agentes", "Agent orchestration"), how: t("Um agente planeja, outros implementam, e revisores de segurança e testes conferem antes da entrega.", "One agent plans, others build, and security and QA reviewers check the work before delivery."), where: "Claude Code, MCP" },
  { what: "Guardrails", how: t("Um validador barra respostas com dose de remédio ou promessa de cura antes de chegarem ao paciente.", "A validator blocks replies with drug dosages or promises of a cure before they reach the patient."), where: "OncoMente" },
  { what: "Prompt injection", how: t("Um script com 5 personas testa o mascote. Uma tenta extrair as instruções internas.", "A script with 5 personas tests the mascot. One tries to extract its system prompt."), where: "OncoMente" },
  { what: t("Tool use e saída estruturada", "Tool use, structured output"), how: t("O modelo pesquisa na web e responde em JSON validado, com a fonte de cada dado.", "The model searches the web and returns validated JSON, with a source for each field."), where: "Radar Mensal" },
];

const TECH = [
  { k: t("Uso nos projetos", "In my projects"), v: "PHP, Laravel, TypeScript, React, React\u00a0Native, NestJS, Vue\u00a03, Inertia, PostgreSQL, Redis, Prisma, Tailwind, Pest, Docker, GitHub\u00a0Actions" },
  { k: t("Também conheço", "Also familiar with"), v: "Python, MySQL, Figma" },
  { k: t("Estudando", "Learning"), v: "Java" },
  { k: t("Idiomas", "Languages"), v: t("Português nativo, inglês B2 certificado", "Native Portuguese, certified B2 English") },
];

const EDUCATION = [
  { when: "2023–2027", what: t("Sistemas de Informação", "B.S. in Information Systems"), where: t("CESMAC, conclusão prevista para 2027", "CESMAC, expected 2027") },
  { when: "2018–2022", what: t("Técnico em Informática para Internet", "Technical degree in Web Development"), where: t("IFAL, Instituto Federal de Alagoas", "IFAL, Federal Institute of Alagoas") },
];

const AVAILABLE = t("Disponível para vagas remotas, no Brasil e no exterior.", "Open to remote roles, in Brazil and abroad.");

/** Assinatura "Ev". Decorativa: o nome está sempre ao lado ou no rótulo do link. */
function Mark() {
  return <span className="mark" aria-hidden="true">Ev</span>;
}

export function App() {
  useDirectLink();
  const now = useSection(SECTION_IDS);
  return (
    <>
      <a className="skip" href="#trajetoria">{t("Ir para o conteúdo", "Skip to content")}</a>
      <header className="nav">
        <a className="nav-logo" href="#topo" aria-label={t("Emanuel Brebal, início", "Emanuel Brebal, home")}><Mark /></a>
        <nav aria-label={t("Principal", "Main")}>
          {SECTIONS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={`to-${id}`} aria-current={now === id ? "true" : undefined}>{label}</a>
          ))}
          <a className="lang" href={EN ? "/" : "/en/"} hrefLang={EN ? "pt-BR" : "en"} lang={EN ? "pt-BR" : "en"} aria-label={EN ? "PT, ver em português" : "EN, view in English"}>{EN ? "PT" : "EN"}</a>
        </nav>
      </header>

      <main id="topo">
        <section className="hero" aria-labelledby="nome">
          <div className="hero-main">
            <h1 id="nome">Emanuel Brebal</h1>
            <div>
              <p className="hero-role">{t("Desenvolvedor full-stack. Crio sistemas web com Laravel, React e TypeScript, do banco de dados à tela.", "Full-stack developer. I build web systems with Laravel, React and TypeScript, from database to UI.")}</p>
              <p className="hero-meta">{t("Já construí sistemas para o governo de Alagoas e módulos de uma plataforma usada em escolas públicas.", "I have built systems for the Alagoas state government in Brazil and modules of a platform used in public schools.")}</p>
              <p className="links">
                {CONTACT_EMAIL && <a className="btn btn-main" href={`mailto:${CONTACT_EMAIL}`}>{t("Enviar e-mail", "Email me")}</a>}
                <a className="btn" href={CV_URL} download={CV_NAME}>{t("Baixar currículo", "Download résumé")}</a>
              </p>
              <p className="hero-avail">{AVAILABLE}</p>
            </div>
          </div>

          <Tests />
        </section>

        <section id="trajetoria" className="path" aria-labelledby="trajetoria-t">
          <div className="path-grid">
            <div>
              <h2 id="trajetoria-t">{t("Trajetória", "Experience")}</h2>
              <p className="path-lead">{t("Programo desde o técnico no IFAL, em 2018. Gosto de planejar a solução antes de codar. Nas horas livres, crio jogos em Godot.", "I have been coding since I started technical school in 2018. I like to plan the solution before writing code. In my free time, I make games in Godot.")}</p>
            </div>
            <ol>
              {PATH.map((x) => (
                <li key={x.what}>
                  <time>{x.when}</time>
                  <div>
                    <h3>{x.what}</h3>
                    <ul>
                      {x.does.map((d) => <li key={d}>{d}</li>)}
                    </ul>
                    <p className="path-stack">{x.stack}</p>
                  </div>
                </li>
              ))}
              <li><span /><a className="path-cv" href={CV_URL} download={CV_NAME}>{t("Cargos e vínculos no currículo", "See my résumé for job titles and contract types")}</a></li>
            </ol>
          </div>
        </section>

        <div id="projetos">
          <article id={MAIN.id} className="case case-main case-solo">
            <div className="case-top">
              <Head project={MAIN} />
              <Story project={MAIN} />
            </div>
            <div className="case-show">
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
            <h2 id="ia-t">{t("Como uso IA", "How I use AI")}</h2>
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
            <h2 id="mais-t">{t("Outros projetos", "Other projects")}</h2>
            <p className="more-all"><Out href={GITHUB}>{t("Ver todos no GitHub", "See all on GitHub")}</Out></p>
            <ul>
              {MORE.map((x) => (
                <li key={x.name}>
                  <h3>{x.name}</h3>
                  <p>{x.text}</p>
                  {x.repo ? <Out href={x.repo}>{t("Ver código", "View code")}<span className="sr-only">: {x.name}</span></Out> : <span>{x.status}</span>}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="path" aria-labelledby="tec-t">
          <h2 id="tec-t">{t("Tecnologias", "Skills")}</h2>
          <dl className="facts">
            {TECH.map((x) => (
              <div key={x.k}>
                <dt>{x.k}</dt>
                <dd>{x.v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="path" aria-labelledby="formacao-t">
          <h2 id="formacao-t">{t("Formação", "Education")}</h2>
          <ol className="edu">
            {EDUCATION.map((x) => (
              <li key={x.what}>
                <time>{x.when}</time>
                <h3>{x.what}</h3>
                <p>{x.where}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer id="contato" className="contact">
        <div className="contact-grid">
          <div>
            <h2>{t("Tem uma vaga ou um projeto?", "Have a role or a project?")}</h2>
            <p>{AVAILABLE}</p>
          </div>
          <ul className="channels">
            {CONTACT_EMAIL && <li><a href={`mailto:${CONTACT_EMAIL}`}><strong>{t("E-mail", "Email")}</strong><span>{CONTACT_EMAIL}</span></a></li>}
            <li><Out href={LINKEDIN}><strong>LinkedIn</strong><span>emanuel-victor-brebal</span></Out></li>
            <li><Out href={GITHUB}><strong>GitHub</strong><span>emanuelbrebal</span></Out></li>
            <li><a href={CV_URL} download={CV_NAME}><strong>{t("Currículo", "Résumé")}</strong><span>{t("PDF, 1 página", "PDF, 1 page")}</span></a></li>
          </ul>
        </div>
        <div className="sign">
          <Mark />
          <p><strong>Emanuel Brebal</strong> {t("Marechal Deodoro, AL (UTC−3)", "Alagoas, Brazil (UTC−3)")}</p>
          <a href="#topo">{t("Voltar ao topo", "Back to top")}</a>
        </div>
      </footer>
    </>
  );
}
