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
  /** O que é, em poucas palavras: linha do índice. */
  short: string;
  /** Contexto do projeto, ao lado do nome. */
  kind: string;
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
  proof?: ReactNode;
  media?: ReactNode;
}

/** `branch`: enquanto a main do repositório estiver desatualizada. Depois do merge, apague o segundo argumento. */
const gh = (repo: string, branch?: string) => `https://github.com/emanuelbrebal/${repo}${branch ? `/tree/${branch}` : ""}`;

export const MAIN: Project = {
  id: "oncomente",
  wip: true,
  name: "OncoMente",
  short: "Guia de bolso do paciente oncológico",
  kind: "Meu TCC",
  title: "Guia de bolso para o paciente oncológico",
  about: "Reúne autocuidado, direitos do paciente, saúde mental, agenda do tratamento, diário e um mascote de IA para conversar.",
  before: "O paciente pode estar em crise quando escreve para a IA.",
  solution: "Antes da IA, um filtro procura palavras de alerta, como “falta de ar”, e mostra os contatos do CVV e do SAMU.",
  result: "Com palavra de alerta, a mensagem não chega à IA. O filtro não reconhece frases fora da lista. O projeto tem app, painel web e API com mais de 70 endpoints.",
  tags: ["filtro de emergência", "validação de resposta", "consentimento"],
  stack: "React Native, NestJS, React, Prisma, PostgreSQL",
  repo: gh("cancer-health-care-app"),
  proof: <MessageFlow />,
  media: <Video src={oncoVideo} poster={oncoPoster} label="uso do OncoMente" caption="Gravado no navegador, sem a API." kind="phone" w={390} h={844} />,
};

export const FEATURED: Project[] = [
  {
    id: "cravei",
    name: "Cravei!",
    short: "Gerenciamento de rifas",
    kind: "Meu primeiro projeto full-stack, reescrito",
    title: "App para criar, vender e acompanhar rifas",
    about: "A instituição abre a rifa e acompanha as vendas. O comprador escolhe os números numa grade.",
    before: "Duas pessoas podem comprar o mesmo número ao mesmo tempo.",
    solution: "A primeira compra trava os números no banco, sempre em ordem crescente para evitar deadlock. A segunda espera e é recusada.",
    result: "No teste, 8 compras simultâneas do mesmo número: 1 passa, 7 são recusadas.",
    tags: ["race condition", "deadlock", "teste de concorrência"],
    stack: "Laravel 12, Inertia, React 19, PostgreSQL",
    repo: gh("cravei-laravel"),
    proof: <RaceProof />,
    media: <Shot small={cravei760} large={cravei1366} alt="Grade de números de uma rifa no Cravei!, com números livres, vendidos e escolhidos" />,
  },
  {
    id: "radar",
    name: "Radar Mensal",
    short: "Editais e inscrições de concursos",
    kind: "Projeto de uso próprio",
    title: "App para acompanhar editais e inscrições de concursos",
    about: "Reúne inscrição e prova de concursos de TI num calendário. Busca por web scraping e, se ativada, com IA, que informa a fonte de cada dado.",
    before: "Cada fonte pode informar uma data diferente para a mesma prova.",
    solution: "Fonte oficial vale mais que site agregador, e cada dado guarda de onde veio. Se uma fonte cai, a busca continua.",
    result: "Site agregador não sobrescreve data oficial. São mais de 250 testes.",
    tags: ["web scraping", "prioridade de fontes", "tolerância a falhas"],
    stack: "Laravel 13, Inertia, React 19, PostgreSQL",
    // Repositório privado. Quando for público: repo: gh("monthly-radar")
    proof: <SourceRule />,
    media: <Video src={radarVideo} poster={radarPoster} label="uso do Radar Mensal" caption="Concursos fictícios." kind="browser" w={1280} h={800} />,
  },
  {
    id: "avisa-ai",
  wip: true,
    name: "Avisa Aí",
    short: "Ocorrências em condomínios",
    kind: "Projeto acadêmico, em reformulação",
    title: "App de ocorrências para condomínios e comunidades",
    about: "O morador avisa de um vazamento, barulho ou problema de segurança, com ou sem o nome. O aviso só aparece para todos depois que o síndico ou 3 vizinhos aprovam.",
    before: "Um aviso anônimo não pode revelar o autor aos vizinhos.",
    solution: "No aviso anônimo, o nome só sai do servidor para o síndico. Esconder apenas na tela não bastaria.",
    result: "Um teste confere que o nome não chega ao navegador dos vizinhos.",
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
