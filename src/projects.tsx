import oncoVideo from "./assets/media/oncomente.mp4";
import oncoPoster from "./assets/media/oncomente-poster.jpg";
import radarVideo from "./assets/media/radar-mensal.mp4";
import radarPoster from "./assets/media/radar-mensal-poster.jpg";
import radarPhone from "./assets/media/radar-mensal-celular.mp4";
import radarPhonePoster from "./assets/media/radar-mensal-celular-poster.jpg";
import craveiVideo from "./assets/media/cravei.mp4";
import craveiPoster from "./assets/media/cravei-poster.jpg";
import avisaVideo from "./assets/media/avisa-ai.mp4";
import avisaPoster from "./assets/media/avisa-ai-poster.jpg";
import type { ReactNode } from "react";
import { LockCode, RaceResult, SourceRule } from "./proofs";
import { t } from "./lang";
import { Video } from "./media";

export interface Project {
  id: string;
  name: string;
  /** O que é, em poucas palavras: linha do índice. */
  short: string;
  /** Contexto do projeto, ao lado do nome. */
  kind: string;
  /** Desenho do bloco: trio (três colunas), band (faixa de destaque), wide (tela larga) ou side (celular ao lado). */
  layout: "trio" | "band" | "wide" | "side";
  /** O que é e para quem. Tem de bastar em cinco segundos. */
  title: string;
  /** O que dá para fazer no app. */
  about: string;
  /** Desafio técnico, solução e resultado. Só o que existe no código do projeto. */
  before: string;
  solution: string;
  result: string;
  /** Conceitos estudados. */
  tags: string[];
  stack: string;
  /** Ainda em desenvolvimento. */
  wip?: boolean;
  repo?: string;
  /** Endereço do app no ar. Preenchido, aparece "Abrir demonstração". */
  demo?: string;
  /** Número que resume a prova, logo abaixo do cabeçalho. */
  score?: ReactNode;
  proof?: ReactNode;
  media: ReactNode;
}

/** `branch`: enquanto a main do repositório estiver desatualizada. Depois do merge, apague o segundo argumento. */
const gh = (repo: string, branch?: string) => `https://github.com/emanuelbrebal/${repo}${branch ? `/tree/${branch}` : ""}`;

export const MAIN: Project = {
  id: "oncomente",
  layout: "trio",
  wip: true,
  name: "OncoMente",
  short: t("Guia de bolso do paciente oncológico", "Pocket guide for cancer patients"),
  kind: t("TCC para um cliente real, desenvolvido sozinho", "Capstone for a real client, sole developer"),
  title: t("Guia de bolso para o paciente oncológico", "A pocket guide for cancer patients"),
  about: t("Autocuidado, direitos, agenda do tratamento, diário e um mascote de IA para conversar.", "Self-care, patient rights, treatment calendar, journal and an AI chat mascot."),
  before: t("O paciente pode estar em crise quando escreve para a IA.", "A patient may be in crisis when they message the AI."),
  solution: t("Um filtro procura palavras de alerta antes da IA e mostra os contatos do CVV e do SAMU.", "A filter looks for warning words before the AI runs and shows crisis and ambulance numbers."),
  result: t("App, painel web e API com mais de 70 endpoints, do levantamento com o cliente ao código.", "Mobile app, web dashboard and an API with 70+ endpoints, from client interviews to code."),
  tags: [t("filtro de emergência", "emergency filter"), t("validação de resposta", "output validation"), t("consentimento", "consent")],
  stack: "React Native, NestJS, React, Prisma, PostgreSQL",
  repo: gh("cancer-health-care-app"),
  media: <Video src={oncoVideo} poster={oncoPoster} label={t("uso do OncoMente", "using OncoMente")} caption={t("Demonstração da interface, com a API desligada.", "Interface demo, API not connected.")} kind="phone" w={390} h={844} />,
};

export const FEATURED: Project[] = [
  {
    id: "cravei",
    layout: "band",
    name: "Cravei!",
    short: t("Gerenciamento de rifas", "Raffle management"),
    kind: t("Projeto próprio, 2026", "Personal project, 2026"),
    title: t("Rifas on-line que não vendem o mesmo número duas vezes", "Online raffles that never sell the same number twice"),
    about: t("A instituição abre a rifa e acompanha as vendas. O comprador escolhe os números numa grade.", "An organization opens a raffle and tracks sales. Buyers pick their numbers on a grid."),
    before: t("Duas pessoas podem comprar o mesmo número ao mesmo tempo.", "Two people can buy the same number at the same time."),
    solution: t("A primeira compra trava os números no banco, em ordem crescente para evitar deadlock. A segunda espera e é recusada.", "The first purchase locks the rows, in ascending order to avoid deadlocks. The second waits and is rejected."),
    result: t("Um teste dispara as 8 compras juntas e confere o placar a cada mudança no código.", "A test fires all 8 purchases together and checks the score on every code change."),
    tags: ["race condition", "deadlock", t("teste de concorrência", "concurrency testing")],
    stack: "Laravel 12, Inertia, React 19, PostgreSQL",
    repo: gh("cravei-laravel"),
    demo: "https://cravei-demo.onrender.com",
    score: <RaceResult />,
    proof: <LockCode />,
    media: <Video src={craveiVideo} poster={craveiPoster} label={t("uso do Cravei!", "using Cravei!")} caption={t("Achar o 777, escolher e comprar.", "Find 777, pick numbers and buy.")} kind="phone" w={624} h={1350} />,
  },
  {
    id: "radar",
    layout: "wide",
    name: "Radar Mensal",
    short: t("Editais e inscrições de concursos", "Government job exam tracker"),
    kind: t("Projeto próprio, em uso", "Personal project, in use"),
    title: t("Prazos de concursos de TI em um só lugar", "Government IT exam deadlines in one place"),
    about: t("Reúne inscrição e prova de concursos de TI num calendário, com web scraping e IA.", "In Brazil, most government jobs are filled through competitive exams. This app gathers IT exam dates into one calendar, using web scraping and AI."),
    before: t("Cada fonte pode informar uma data diferente para a mesma prova.", "Each source may report a different date for the same exam."),
    solution: t("Fonte oficial vale mais que site agregador, e cada dado guarda de onde veio. Se uma fonte cai, a busca continua.", "Official sources outrank aggregators, and every field records where it came from. If one source fails, the run continues."),
    result: t("Simulação com 40 páginas: a busca caiu de 50 s para 22 s, sem sobrecarregar o site. Mais de 330 testes.", "Simulated run with 40 pages: search time dropped from 50 s to 22 s without overloading the site. 330+ tests."),
    tags: ["web scraping", t("prioridade de fontes", "source ranking"), t("fila e limite de acessos", "queues and rate limiting")],
    stack: "Laravel 13, Inertia, React 19, PostgreSQL, Redis",
    // Repositório privado. Quando for público: repo: gh("monthly-radar")
    demo: "https://monthly-radar-demo.onrender.com",
    proof: <SourceRule />,
    media: <Video src={radarVideo} poster={radarPoster} label={t("uso do Radar Mensal", "using Radar Mensal")} caption={t("Concursos fictícios.", "Fictional data.")} kind="browser" w={1280} h={800} small={{ src: radarPhone, poster: radarPhonePoster, kind: "phone", w: 624, h: 1350 }} />,
  },
  {
    id: "avisa-ai",
    layout: "side",
    name: "Avisa Aí",
    short: t("Ocorrências em condomínios", "Neighborhood incident reports"),
    kind: t("Projeto próprio, 2026", "Personal project, 2026"),
    title: t("Avisos do condomínio, com ou sem nome", "Neighborhood reports, signed or anonymous"),
    about: t("O morador avisa de vazamento, barulho ou insegurança. O síndico ou 3 vizinhos aprovam antes de publicar.", "Residents report leaks, noise or safety issues. The manager or 3 neighbors approve each report before it goes public."),
    before: t("Um aviso anônimo não pode revelar o autor aos vizinhos.", "An anonymous report must not reveal its author to neighbors."),
    solution: t("O servidor envia o nome só para o síndico. Esconder apenas na tela não bastaria.", "The server sends the name to the manager only. Hiding it in the UI would not be enough."),
    result: t("Um teste confere que o nome não chega ao navegador dos vizinhos.", "A test checks that the name never reaches a neighbor's browser."),
    tags: [t("autorização", "authorization"), t("anonimato", "anonymity"), t("minimização de dados", "data minimization")],
    stack: "Laravel 12, Inertia, Vue 3, PostgreSQL",
    repo: gh("community-safety-tool"),
    demo: "https://community-safety-tool.onrender.com",
    media: <Video src={avisaVideo} poster={avisaPoster} label={t("uso do Avisa Aí", "using Avisa Aí")} caption={t("Morador publica sem mostrar o nome.", "A resident posts without showing their name.")} kind="phone" w={624} h={1350} />,
  },
];

export const MORE = [
  { name: "NutriFlow", status: "", text: t("Avaliação física e dieta para nutricionistas e pacientes.", "Body assessment and meal plans for nutritionists and patients."), repo: gh("nutriflow-app") },
  { name: "AgentShield IA", status: t("Iniciação científica", "Undergraduate research"), text: t("Pesquisa sobre ataques e defesas em modelos de linguagem.", "Research on attacks on language models and how to defend them."), repo: undefined },
];
