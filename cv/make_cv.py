"""Gera public/curriculo.pdf (português) e public/resume.pdf (inglês). Rodar da raiz: python3 cv/make_cv.py (precisa de reportlab e da fonte Carlito)."""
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


def build(out, title, en):
    t = lambda pt, eng: eng if en else pt
    S = []
    P = lambda x, st=body: S.append(Paragraph(x, st))
    H = lambda x: P(x, h)
    B = lambda x: S.append(Paragraph(x, bul, bulletText="•"))
    link = lambda href, x: f'<a href="{href}" color="#4A5A52">{x}</a>'
    code = lambda repo: link(f"https://github.com/emanuelbrebal/{repo}", t("código", "code"))
    demo = lambda url: link(f"https://{url}.onrender.com", t("demonstração", "live demo"))

    def R(left, when):
        tb = Table([[Paragraph(left, row), Paragraph(when, right)]], colWidths=[None, 46 * mm])
        tb.setStyle(TableStyle([(k, (0, 0), (-1, -1), 0) for k in ("LEFTPADDING", "RIGHTPADDING", "TOPPADDING", "BOTTOMPADDING")] + [("VALIGN", (0, 0), (-1, -1), "TOP")]))
        S.extend([Spacer(1, 4), tb])

    P("Emanuel Victor de Melo Brebal", name)
    P(t("Desenvolvedor full-stack", "Full-stack developer"), role)
    P(" &nbsp;|&nbsp; ".join([t("Alagoas, Brasil (UTC-3). Remoto", "Alagoas, Brazil (UTC-3). Remote"), link("mailto:" + EMAIL, EMAIL), link("https://emanuelbrebal.vercel.app" + t("", "/en/"), "emanuelbrebal.vercel.app"), link("https://linkedin.com/in/emanuel-victor-brebal", "linkedin.com/in/emanuel-victor-brebal"), link("https://github.com/emanuelbrebal", "github.com/emanuelbrebal")]), contact)
    S.extend([Spacer(1, 4), HRFlowable(width="100%", thickness=1.4, color=LINE, spaceBefore=2, spaceAfter=0)])

    H(t("Resumo", "Summary"))
    P(t("Desenvolvedor full-stack com Laravel, React, TypeScript e PostgreSQL. Construí sistemas para o governo de Alagoas, um deles sozinho, do início ao fim, e módulos de um SaaS de gestão escolar. Planejo a solução antes de codar e uso IA com especificação, testes e revisão. Inglês B2 certificado.",
        "Full-stack developer working with Laravel, React, TypeScript and PostgreSQL. I have built systems for the Alagoas state government, one of them on my own from start to finish, and modules of a school management SaaS. I plan before coding and use AI with specs, tests and review. Certified B2 English."))

    H(t("Experiência", "Experience"))
    R(t("<b>Desenvolvedor Web</b> (contrato temporário), THEP", "<b>Web Developer</b> (fixed-term contract), THEP"), t("Mar. 2026 a jun. 2026", "Mar 2026 – Jun 2026"))
    P("Laravel, React, PostgreSQL, Laravel Cloud, Vercel", meta)
    B(t("Entreguei os módulos de frequência, notas e boletim de um SaaS de gestão escolar usado em escolas públicas de municípios do Nordeste, com acesso por papel: direção, professores, funcionários, responsáveis e alunos.", "Delivered the attendance, grades and report card modules of a school management SaaS used in public schools across cities in Northeast Brazil, with role-based access for principals, teachers, staff, guardians and students."))
    B(t("Estruturei um banco de mais de 800 questões em 44 simulados, mantendo consistentes os dados usados pelos módulos de avaliação.", "Organized a bank of 800+ questions into 44 mock exams, keeping data consistent for the assessment modules."))
    B(t("Apliquei spec-driven development (SDD) e revisei código gerado por IA (Cursor e Claude Code): validei entregas, apontei casos de borda e conferi a prontidão para produção.", "Applied spec-driven development (SDD) and reviewed AI-generated code (Cursor and Claude Code): tested changes, flagged edge cases and checked production readiness."))
    R(t("<b>Desenvolvedor Web</b> (estágio), Secretaria de Estado do Planejamento de Alagoas (SEPLAG)", "<b>Web Developer</b> (internship), Alagoas State Department of Planning (SEPLAG)"), t("Set. 2024 a mar. 2026", "Sep 2024 – Mar 2026"))
    P("PHP, Laravel, Blade, PostgreSQL", meta)
    B(t("Construí sozinho, do início ao fim, o formulário de recenseamento dos servidores.", "Built the civil servant census form on my own, from start to finish."))
    B(t("Desenvolvi em equipe mais três sistemas: frequência digital, posse e nomeação de servidores, e publicação de artigos para a rede pública.", "Built three more systems with a team: digital attendance, appointment of new civil servants, and article publishing for the public sector."))
    B(t("Trabalhei com Scrum e Kanban em equipe de 6 a 8 desenvolvedores, integrei sistemas por APIs REST e escrevi documentação para os usuários.", "Worked with Scrum and Kanban in a team of 6 to 8 developers, integrated systems through REST APIs and wrote user documentation."))

    H(t("Projetos", "Projects"))
    R(f"<b>OncoMente</b>, {t('TCC para um cliente real, desenvolvido sozinho', 'capstone for a real client, sole developer')}, {code('cancer-health-care-app')}", t("Set. 2025, em andamento", "Sep 2025 – present"))
    P("React Native (Expo), NestJS, React, Prisma, PostgreSQL, Docker", meta)
    B(t("Guia de bolso para pacientes oncológicos: app com mascote de IA, painel web e API com mais de 70 endpoints REST.", "Pocket guide for cancer patients: mobile app with an AI mascot, web dashboard and an API with 70+ REST endpoints."))
    B(t("Um filtro de palavras de alerta mostra os contatos do CVV e do SAMU antes de a mensagem chegar ao modelo. Testes com 5 personas, incluindo prompt injection.", "A warning-word filter shows crisis and ambulance numbers before the message reaches the model. Tested with 5 personas, including prompt injection."))
    B(t("Conduzi reuniões com os clientes, levantei casos de uso, escrevi PRDs e desenhei a arquitetura.", "Ran client meetings, gathered requirements, wrote PRDs and designed the architecture."))
    R(f"<b>Cravei!</b>, {demo('cravei-demo')}, {code('cravei-laravel')}", "2026")
    P("Laravel 12, Inertia, React 19, TypeScript, PostgreSQL", meta)
    B(t("App de rifas que impede vender o mesmo número duas vezes, com bloqueio de linhas no PostgreSQL e teste de concorrência com processos paralelos.", "Raffle app that prevents selling the same number twice, using PostgreSQL row locks and a concurrency test with parallel processes."))
    R(f"<b>Radar Mensal</b>, {demo('monthly-radar-demo')}", "2026")
    P("Laravel 13, Inertia, React 19, Tailwind 4, PostgreSQL, Redis", meta)
    B(t("Calendário de concursos de TI: web scraping em fila, com trava contra buscas duplicadas e limite de acessos por site (Redis), prioridade para a fonte oficial e mais de 330 testes.", "Calendar of government IT job exams: queued web scraping with a lock against duplicate runs and per-site rate limiting (Redis), priority for official sources and 330+ tests."))
    R(f"<b>Avisa Aí</b>, {demo('community-safety-tool')}, {code('community-safety-tool')}", "2026")
    P("Laravel 12, Inertia, Vue 3, PostgreSQL", meta)
    B(t("App de ocorrências para condomínios, com publicação anônima garantida no servidor e permissões por comunidade.", "Incident reporting app for condos, with anonymity enforced on the server and per-community permissions."))

    H(t("Formação", "Education"))
    R(t("<b>Bacharelado em Sistemas de Informação</b>, CESMAC, Maceió", "<b>B.S. in Information Systems</b>, CESMAC, Maceió"), t("Ago. 2023 a ago. 2027 (previsto)", "Aug 2023 – Aug 2027 (expected)"))
    P(t("Iniciação científica no AgentShield IA: ataques e defesas em modelos de linguagem.", "Undergraduate research at AgentShield IA: attacks on language models and how to defend them."))
    R(t("<b>Técnico em Informática para Internet</b>, IFAL, Maceió", "<b>Technical degree in Web Development</b>, IFAL, Maceió"), t("Mar. 2018 a mar. 2022", "Mar 2018 – Mar 2022"))

    H(t("Tecnologias", "Skills"))
    for k, v in (
        (t("Linguagens", "Languages"), t("PHP, TypeScript, JavaScript, SQL, Python. Java em estudo.", "PHP, TypeScript, JavaScript, SQL, Python. Learning Java.")),
        (t("Back-end e dados", "Back end and data"), t("Laravel, NestJS, Prisma, APIs REST, PostgreSQL, Redis, MySQL (básico).", "Laravel, NestJS, Prisma, REST APIs, PostgreSQL, Redis, MySQL (basic).")),
        (t("Front-end", "Front end"), "React, React Native, Vue.js, Inertia, Tailwind CSS."),
        (t("IA", "AI"), t("Spec-driven development, PRD, criação de skills e orquestração de agentes no Claude Code, MCP, guardrails, tool use, saída estruturada.", "Spec-driven development, PRDs, custom skills and agent orchestration in Claude Code, MCP, guardrails, tool use, structured output.")),
        (t("Práticas", "Practices"), t("Pest, GitHub Actions, Docker, Git, Linux, Scrum, Kanban, Figma.", "Pest, GitHub Actions, Docker, Git, Linux, Scrum, Kanban, Figma.")),
    ):
        P(f"<b>{k}:</b> {v}", tec)

    SimpleDocTemplate(out, pagesize=A4, leftMargin=17 * mm, rightMargin=17 * mm, topMargin=11 * mm, bottomMargin=9 * mm, title=title, author="Emanuel Victor de Melo Brebal").build(S)


build("public/curriculo.pdf", "Currículo, Emanuel Victor de Melo Brebal", False)
build("public/resume.pdf", "Résumé, Emanuel Victor de Melo Brebal", True)
