import oncoVideo from "./assets/media/oncomente.mp4";
import oncoPoster from "./assets/media/oncomente-poster.jpg";
import radarVideo from "./assets/media/radar-mensal.mp4";
import radarPoster from "./assets/media/radar-mensal-poster.jpg";
import cravei1366 from "./assets/media/cravei-1366.webp";
import cravei760 from "./assets/media/cravei-760.webp";
import avisaVideo from "./assets/media/avisa-ai.mp4";
import avisaPoster from "./assets/media/avisa-ai-poster.jpg";
import type { ReactNode } from "react";
import { MessageFlow, RaceProof, SourceRule } from "./proofs";
import { Shot, Video } from "./media";

export interface Project {
  id: string;
  name: string;
  /** O que é, em uma linha: aparece no índice e ao lado do nome. */
  short: string;
  /** Título do case: a situação, não o nome. */
  title: string;
  /** O caso em três linhas. Só o que existe no código do projeto. */
  before: string;
  solution: string;
  result: string;
  /** Conceitos estudados. */
  tags: string[];
  stack: string;
  repo?: string;
  /** Endereço do app no ar. Preenchido, aparece "Abrir demonstração". */
  demo?: string;
  proof?: ReactNode;
  media?: ReactNode;
}

/** `branch`: enquanto a main do repositório estiver desatualizada. Depois do merge, apague o segundo argumento. */
const gh = (repo: string, branch?: string) => `https://github.com/emanuelbrebal/${repo}${branch ? `/tree/${branch}` : ""}`;

export const MAIN: Project = {
  id: "oncomente",
  name: "OncoMente",
  short: "Meu TCC: app com IA para pacientes oncológicos",
  title: "Paciente em crise não pode depender de IA",
  before: "O paciente pode estar em crise quando escreve para a IA do app.",
  solution: "Um filtro em código comum roda antes do modelo. O contexto de saúde é montado só no servidor.",
  result: "API com mais de 70 endpoints, app e painel web, feitos do levantamento com os clientes ao código.",
  tags: ["prompt injection", "controle de acesso", "consentimento"],
  stack: "React Native, NestJS, React, Prisma, PostgreSQL",
  repo: gh("cancer-health-care-app"),
  proof: <MessageFlow />,
  media: <Video src={oncoVideo} poster={oncoPoster} label="uso do OncoMente" caption="Versão web, sem o servidor." kind="phone" w={390} h={844} />,
};

export const FEATURED: Project[] = [
  {
    id: "cravei",
    name: "Cravei!",
    short: "Rifa digital",
    title: "Dois cliques no mesmo número ao mesmo tempo",
    before: "Meu primeiro projeto full-stack vendia o mesmo número duas vezes.",
    solution: "Lock de linha dentro da transação, sempre na mesma ordem.",
    result: "No teste, 8 processos disputam um número: 1 compra, 7 são recusados.",
    tags: ["race condition", "deadlock", "teste de concorrência"],
    stack: "Laravel 12, Inertia, React 19, PostgreSQL",
    repo: gh("cravei-laravel"),
    proof: <RaceProof />,
    media: <Shot small={cravei760} large={cravei1366} alt="Grade de números de uma rifa no Cravei!, com números livres, vendidos e escolhidos" />,
  },
  {
    id: "radar",
    name: "Radar Mensal",
    short: "Calendário de concursos de TI",
    title: "Cada site dá uma data para a mesma prova",
    before: "Edital, site agregador e IA discordam sobre o mesmo concurso.",
    solution: "Cada fonte tem um peso, e o app guarda a origem de cada dado. Se uma cai, as outras seguem.",
    result: "Um calendário só, com mais de 250 testes.",
    tags: ["deduplicação", "tolerância a falhas", "validação de LLM"],
    stack: "Laravel 13, Inertia, React 19, PostgreSQL",
    // Repositório privado. Quando for público: repo: gh("monthly-radar")
    proof: <SourceRule />,
    media: <Video src={radarVideo} poster={radarPoster} label="uso do Radar Mensal" caption="Concursos fictícios." kind="browser" w={1280} h={800} />,
  },
  {
    id: "avisa-ai",
    name: "Avisa Aí",
    short: "Avisos de condomínio",
    title: "Esconder o nome só na tela não é anonimato",
    before: "Se o nome chega ao navegador, qualquer vizinho consegue ver.",
    solution: "O servidor só envia o autor ao síndico, e o cadastro pede só o necessário.",
    result: "Um teste confere que o nome não vai para os vizinhos.",
    tags: ["autorização", "anonimato", "minimização de dados"],
    stack: "Laravel 12, Inertia, Vue 3, PostgreSQL",
    repo: gh("community-safety-tool"),
    media: <Video src={avisaVideo} poster={avisaPoster} label="uso do Avisa Aí" caption="Morador publica sem nome; síndico aprova." kind="browser" w={1280} h={800} />,
  },
];

export const MORE = [
  { name: "NutriFlow", status: "Em desenvolvimento", text: "Avaliação física e dieta para nutricionistas e pacientes.", repo: gh("nutriflow-app", "docs/readme-screenshots") },
  { name: "AgentShield IA", status: "Iniciação científica", text: "Pesquisa sobre ataques e defesas em modelos de linguagem.", repo: undefined },
];
