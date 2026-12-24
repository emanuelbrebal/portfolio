import oncoVideo from "./assets/media/oncomente.mp4";
import oncoPoster from "./assets/media/oncomente-poster.jpg";
import radarVideo from "./assets/media/radar-mensal.mp4";
import radarPoster from "./assets/media/radar-mensal-poster.jpg";
import cravei1366 from "./assets/media/cravei-1366.webp";
import cravei760 from "./assets/media/cravei-760.webp";
import comunidade1366 from "./assets/media/comunidade-1366.webp";
import comunidade760 from "./assets/media/comunidade-760.webp";
import type { ReactNode } from "react";
import { MessageFlow, RaceProof, SourceRule } from "./proofs";
import { Shot, Video } from "./media";

export interface Project {
  id: string;
  name: string;
  /** O que é, em uma linha: aparece no índice e ao lado do nome. */
  short: string;
  /** Título da seção: o problema, não o nome. */
  problem: string;
  text: string;
  /** Conceitos estudados: [tema, como foi resolvido]. Só o que existe no código do projeto. */
  topics: [string, string][];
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
  problem: "Paciente em crise não pode depender de IA",
  text: "Fiz o levantamento com os clientes, a arquitetura, o app, o painel web e a API, com mais de 70 endpoints.",
  topics: [
    ["Prompt injection", "contexto de saúde montado só no servidor"],
    ["Controle de acesso", "por papel e por consentimento"],
  ],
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
    problem: "Dois cliques no mesmo número ao mesmo tempo",
    text: "Meu primeiro projeto full-stack vendia o número duas vezes. Reescrevi a compra.",
    topics: [
      ["Race condition", "lock de linha dentro da transação"],
      ["Deadlock", "locks sempre na mesma ordem"],
    ],
    stack: "Laravel 12, Inertia, React 19, PostgreSQL",
    repo: gh("acao-entre-amigos-laravel", "docs/readme-cravei"),
    proof: <RaceProof />,
    media: <Shot small={cravei760} large={cravei1366} alt="Grade de números de uma rifa no Cravei!, com números livres, vendidos e escolhidos" />,
  },
  {
    id: "radar",
    name: "Radar Mensal",
    short: "Calendário de concursos de TI",
    problem: "Cada site dá uma data para a mesma prova",
    text: "Reúne as fontes e guarda a origem de cada dado. São mais de 250 testes.",
    topics: [
      ["Deduplicação", "hash do conteúdo de cada anúncio"],
      ["Tolerância a falhas", "se uma fonte cai, as outras seguem"],
      ["Saída de LLM", "validada contra um schema"],
    ],
    stack: "Laravel 13, Inertia, React 19, PostgreSQL",
    repo: gh("monthly-radar"),
    proof: <SourceRule />,
    media: <Video src={radarVideo} poster={radarPoster} label="uso do Radar Mensal" caption="Concursos fictícios." kind="browser" w={1280} h={800} />,
  },
  {
    id: "comunidade",
    name: "ComunidadeAlerta",
    short: "Avisos de condomínio",
    problem: "Esconder o nome só na tela não é anonimato",
    text: "Em aviso anônimo, o servidor só envia o nome do autor ao síndico. Um teste verifica isso.",
    topics: [
      ["Autorização", "policies por papel e comunidade"],
      ["Minimização de dados", "cadastro pede só o necessário"],
    ],
    stack: "Laravel 12, Inertia, Vue 3, PostgreSQL",
    repo: gh("community-safety-tool", "fix/redirect-perfil-morador"),
    media: <Shot small={comunidade760} large={comunidade1366} alt="Painel do síndico no ComunidadeAlerta, com avisos abertos e fila de moderação" />,
  },
];

export const MORE = [
  { name: "NutriFlow", status: "Em desenvolvimento", text: "Avaliação física e dieta para nutricionistas e pacientes.", repo: gh("nutriflow-app", "docs/readme-screenshots") },
  { name: "AgentShield IA", status: "Iniciação científica", text: "Pesquisa sobre ataques e defesas em modelos de linguagem.", repo: undefined },
];
