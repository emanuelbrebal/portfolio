"""Gera public/curriculo.pdf. Rodar da raiz: python3 cv/make_cv.py (precisa de reportlab e da fonte Carlito)."""
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import HRFlowable, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

F = "/usr/share/fonts/truetype/crosextra/"
for n, f in (("C", "Regular"), ("C-B", "Bold"), ("C-I", "Italic")):
    pdfmetrics.registerFont(TTFont(n, f"{F}Carlito-{f}.ttf"))
pdfmetrics.registerFontFamily("C", normal="C", bold="C-B", italic="C-I", boldItalic="C-B")

INK, MUTED, LINE = HexColor("#0D1F19"), HexColor("#4A5A52"), HexColor("#0B4A38")
EMAIL = "manu.brebal" + "@" + "gmail.com"

body = ParagraphStyle("b", fontName="C", fontSize=9.7, leading=11.9, textColor=INK)
name = ParagraphStyle("n", parent=body, fontName="C-B", fontSize=22, leading=25)
role = ParagraphStyle("r", parent=body, fontSize=11.5, leading=15, textColor=MUTED)
contact = ParagraphStyle("c", parent=body, fontSize=9.5, leading=12.5, textColor=MUTED)
h = ParagraphStyle("h", parent=body, fontName="C-B", fontSize=11.5, leading=14, spaceBefore=7, spaceAfter=1)
row = ParagraphStyle("row", parent=body, spaceBefore=3.5)
right = ParagraphStyle("rr", parent=row, alignment=2)
meta = ParagraphStyle("m", parent=body, fontSize=9.5, leading=12, textColor=MUTED, fontName="C-I")
bul = ParagraphStyle("bul", parent=body, leftIndent=10, bulletIndent=0, spaceBefore=1.2)
tec = ParagraphStyle("t", parent=body, spaceBefore=1.2)

S = []
P = lambda t, st=body: S.append(Paragraph(t, st))
H = lambda t: P(t, h)
B = lambda t: S.append(Paragraph(t, bul, bulletText="•"))
link = lambda href, t: f'<a href="{href}" color="#4A5A52">{t}</a>'
code = lambda repo: link(f"https://github.com/emanuelbrebal/{repo}", "código")


def R(left, when):
    t = Table([[Paragraph(left, row), Paragraph(when, right)]], colWidths=[None, 52 * mm])
    t.setStyle(TableStyle([(k, (0, 0), (-1, -1), 0) for k in ("LEFTPADDING", "RIGHTPADDING", "TOPPADDING", "BOTTOMPADDING")] + [("VALIGN", (0, 0), (-1, -1), "TOP")]))
    S.append(t)


P("Emanuel Victor de Melo Brebal", name)
P("Desenvolvedor full-stack", role)
P(" &nbsp;|&nbsp; ".join(["Alagoas, Brasil. Remoto", link("mailto:" + EMAIL, EMAIL), link("https://linkedin.com/in/emanuel-victor-brebal", "linkedin.com/in/emanuel-victor-brebal"), link("https://github.com/emanuelbrebal", "github.com/emanuelbrebal")]), contact)
S += [Spacer(1, 4), HRFlowable(width="100%", thickness=1.4, color=LINE, spaceBefore=2, spaceAfter=0)]

H("Resumo")
P("Desenvolvedor full-stack com quase dois anos de experiência prática em PHP/Laravel, React, TypeScript e PostgreSQL. Trabalhei em sistemas web internos de um órgão público estadual, em equipe de 6 a 8 desenvolvedores, e entreguei módulos de um SaaS de gestão educacional em pipeline assistido por IA. Em projetos próprios, uso especificação antes do código e reviso todo código gerado por IA. Inglês B2 certificado.")

H("Experiência")
R("<b>Desenvolvedor Web Júnior I</b> (contrato temporário), THEP", "Mar. 2026 a jun. 2026")
P("Laravel, React, PostgreSQL, Laravel Cloud, Vercel", meta)
B("Contribuí de ponta a ponta no THEP EDU, SaaS de gestão educacional usado em escolas públicas de municípios do Nordeste, traduzindo especificações de produto em tarefas dentro de um pipeline de desenvolvimento assistido por IA.")
B("Entreguei os módulos de frequência, notas e boletim e estruturei um banco de 800+ questões em 44 simulados, mantendo consistentes os dados usados pelos módulos de avaliação.")
B("Fiz QA de código gerado por IA (Cursor e Claude Code): validei entregas, apontei casos de borda e conferi a prontidão para produção.")
R("<b>Estagiário, Desenvolvedor Web</b>, Secretaria de Estado do Planejamento de Alagoas (SEPLAG)", "Set. 2024 a mar. 2026")
P("PHP, Laravel, Blade, PostgreSQL", meta)
B("Desenvolvi e evoluí sistemas web internos em Laravel e PostgreSQL, aplicando Clean Code e SOLID, em equipe de 6 a 8 desenvolvedores.")
B("Trabalhei em ambiente ágil (Scrum e Kanban), desenvolvendo e consumindo APIs REST para integrar sistemas, e escrevi documentação técnica para os usuários finais.")

H("Projetos")
R(f"<b>OncoMente</b>, TCC, {code('cancer-health-care-app')}", "Set. 2025, em andamento")
P("React Native (Expo), NestJS, React, Prisma, PostgreSQL, Docker", meta)
B("Guia de bolso com mascote de IA para pacientes oncológicos e cuidadores, painel web de administração e API com mais de 70 endpoints REST, com atenção à LGPD.")
B("Guardrails que desviam emergências para CVV e SAMU antes de a mensagem chegar ao modelo; avaliação com 5 personas, incluindo prompt injection.")
B("Conduzi reuniões com os clientes, levantei casos de uso e desenhei a arquitetura, com diagramas UML.")
R(f"<b>Cravei!</b> (antigo Ação Entre Amigos), {code('cravei-laravel')}", "Dez. 2024; reescrito em 2026")
P("Laravel 12, Inertia, React 19, TypeScript, PostgreSQL", meta)
B("Rifa digital que impede vender o mesmo número duas vezes, com bloqueio de linhas no PostgreSQL e teste de concorrência com processos paralelos.")
R(f"<b>Radar Mensal</b>", "2026, em uso pessoal")
P("Laravel 13, Inertia, React 19, Tailwind 4, PostgreSQL", meta)
B("Calendário de prazos de concursos de TI: web scraping em fila junta site agregador e página oficial e remove duplicatas; mais de 250 testes e integração contínua.")
R(f"<b>Avisa Aí</b> (antigo ComunidadeAlerta), {code('community-safety-tool')}", "2025; em reformulação")
P("App de ocorrências para condomínios, com publicação anônima e permissões por comunidade. Laravel 12, Inertia, Vue 3.", meta)
R("<b>AgentShield IA</b>, iniciação científica no CESMAC", "Nov. 2026, em andamento")
P("Pesquisa sobre ataques e defesas em modelos de linguagem.", meta)

H("Educação")
R("<b>Bacharelado em Sistemas de Informação</b>, CESMAC, Maceió", "Ago. 2023 a ago. 2027 (previsto)")
P("Engenharia de Software, estruturas de dados, orientação a objetos, Machine Learning. Membro fundador de uma liga acadêmica do curso.")
R("<b>Técnico em Informática para Internet</b>, IFAL, Maceió", "Mar. 2018 a mar. 2022")
P("Ênfase em Python (Django) e Java (Spring); PostgreSQL, UML e Figma.")

H("Tecnologias")
for k, v in (
    ("Linguagens", "PHP, TypeScript, JavaScript, Python, SQL. Java em estudo."),
    ("Back-end e dados", "Laravel, NestJS, Eloquent, Prisma, APIs REST, PostgreSQL, MySQL, Redis."),
    ("Front-end", "React, React Native, Vue.js, Tailwind CSS, Inertia."),
    ("Práticas e ferramentas", "Clean Code, SOLID, MVC, Scrum e Kanban, Pest, Git e GitHub Actions, Docker, Linux, Figma, Claude Code."),
):
    P(f"<b>{k}:</b> {v}", tec)

SimpleDocTemplate("public/curriculo.pdf", pagesize=A4, leftMargin=17 * mm, rightMargin=17 * mm, topMargin=11 * mm, bottomMargin=9 * mm, title="Currículo, Emanuel Victor de Melo Brebal", author="Emanuel Victor de Melo Brebal").build(S)
