interface ProjectSections {
    overview: string;
    solutions: string;
    results: string;
}

export interface ProjectItem {
    slug: string;
    title: string;
    context: string;
    year: string;
    role: string;
    status: string;
    stack: string[];
    highlights: string[];
    summary: string;
    imageSrc?: string;
    mobileImageSrc?: string;
    aspectRatio: string;
    githubUrl?: string;
    liveUrl?: string;
    sections: ProjectSections;
}

export const PROJECTS: ProjectItem[] = [
    {
        slug: "conectai",
        title: "Conectaí",
        context: "SaaS de Gestão Operacional",
        year: "2026",
        role: "Arquitetura, Produto e Full-Stack",
        status: "Em desenvolvimento ativo",
        stack: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Supabase Realtime", "Zod", "Vitest", "pgTAP"],
        highlights: [
            "Isolamento multi-tenant no PostgreSQL via Row Level Security (RLS) e RPCs transacionais atômicas.",
            "Sincronização em tempo real entre PDV, salão e tela da cozinha (KDS) com Supabase Realtime.",
            "Operação para dispositivos compartilhados com troca rápida de operadores por PIN e impressão térmica (58mm/80mm).",
            "Cobertura de testes automatizados com Vitest (unitários e Server Actions) e pgTAP diretamente no banco.",
        ],
        summary:
            "Plataforma SaaS multi-tenant para gestão operacional de lanchonetes, cafés e restaurantes, reunindo frente de caixa (PDV), tela da cozinha em tempo real (KDS), mesas, estoque e relatórios financeiros.",
        imageSrc: "/projects/conectai.png",
        mobileImageSrc: "/projects/conectai-mobile.png",
        aspectRatio: "aspect-[16/10]",
        liveUrl: "https://conectai-five.vercel.app/",
        sections: {
            overview:
                "A rotina de lanchonetes, cafés e restaurantes frequentemente depende de ferramentas desconectadas entre o balcão, o salão e a cozinha, gerando gargalos no atendimento, erros de comunicação no preparo e pouca visibilidade financeira no fechamento do dia. O Conectaí unifica toda essa operação em uma plataforma SaaS multi-tenant clara, rápida e confiável.",
            solutions:
                "Construído com Next.js 16 (App Router e Server Actions), React 19, TypeScript e PostgreSQL no Supabase, o sistema adota isolamento multi-tenant rigoroso via RLS, Stored Procedures com transações atômicas e sincronização em tempo real entre PDV, mesas e KDS. Inclui controle de caixa por turno, fichas técnicas de estoque, matriz de planos com módulos opcionais e painel administrativo protegido por MFA.",
            results:
                "Com foco em velocidade operacional e baixa fricção no uso diário, o projeto conta com arquitetura pronta para produção, validação de dados com Zod, migrations versionadas em PostgreSQL e testes automatizados cobrindo tanto a camada de aplicação quanto a integridade das políticas de segurança no banco.",
        },
    },
    {
        slug: "nossa-jornada",
        title: "A Nossa Jornada",
        context: "Aplicação Web Interativa",
        year: "2026",
        role: "Design e Full-Stack",
        status: "Concluído",
        stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "GSAP", "Lenis", "Supabase"],
        highlights: [
            "Contador em tempo real animado exibindo anos, meses e dias desde o início do relacionamento.",
            "Linha do tempo editorial com layout masonry escalonado no desktop, marcos em destaque e parallax suave.",
            "Seções dedicadas para receitas afetivas (Cozinha), metas compartilhadas (Planos) e galeria de fotos com lightbox.",
            "Painel administrativo completo protegido via Supabase Auth com chave compartilhada e upload múltiplo no Storage.",
        ],
        summary:
            "Aplicação web criada para casais acompanharem sua história e reunirem momentos especiais, memórias, receitas, galeria de fotos e planos futuros em um espaço íntimo e seguro.",
        imageSrc: "/projects/nossa-jornada.png",
        mobileImageSrc: "/projects/nossa-jornada-mobile.png",
        aspectRatio: "aspect-[16/10]",
        githubUrl: "https://github.com/Jhnvida/nossa-jornada",
        liveUrl: "https://nossa-jornada-iota.vercel.app",
        sections: {
            overview:
                "Registros de datas marcantes e momentos especiais de um relacionamento costumam ficar dispersos em conversas de chat, rolos de câmera ou redes sociais. O A Nossa Jornada foi criado para reunir essas lembranças em uma narrativa visual minimalista e acolhedora, permitindo acompanhar a história do casal em uma linha do tempo cronológica.",
            solutions:
                "Construído com Next.js 16 (App Router), React 19, TypeScript e Tailwind CSS v4, o projeto combina tipografia editorial, rolagem suave inercial com Lenis e animações na GPU com GSAP ScrollTrigger. A interface reúne contador em tempo real, linha do tempo em masonry com marcos em destaque, caderno de receitas (Cozinha), lista de Planos e galeria de fotos com upload múltiplo, tudo gerenciado por um painel administrativo protegido com Supabase Auth e Storage.",
            results:
                "A aplicação entrega uma navegação fluida, responsiva e editorial tanto na visualização pública quanto no painel administrativo, com CRUD completo para momentos, receitas, planos, galeria e configurações. O projeto está concluído, publicado na Vercel e disponível no GitHub.",
        },
    },
    {
        slug: "portfolio",
        title: "Portfólio Pessoal",
        context: "Site Editorial",
        year: "2026",
        role: "Design e Desenvolvimento",
        status: "Em produção",
        stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "GSAP", "Lenis"],
        highlights: [
            "Galeria de projetos com art direction responsiva entre desktop (16:9) e mobile (9:16).",
            "Transição de elemento compartilhado entre a galeria da home e a página de detalhe de cada projeto.",
            "Rotas dinâmicas pré-renderizadas no Next.js 16 com carregamento instantâneo.",
            "Suporte completo a prefers-reduced-motion e navegação acessível por teclado.",
        ],
        summary:
            "Site autoral desenvolvido com estética editorial minimalista, tipografia cuidadosa e microinterações fluidas, priorizando o protagonismo do trabalho e o rigor técnico em acessibilidade.",
        imageSrc: "/projects/portfolio.png",
        mobileImageSrc: "/projects/portfolio-mobile.png",
        aspectRatio: "aspect-[16/10]",
        githubUrl: "https://github.com/Jhnvida/portfolio",
        liveUrl: "https://jhnvida.dev",
        sections: {
            overview:
                "Criado com a intenção de romper com modelos pré-moldados e a estética padronizada de interfaces genéricas, este portfólio aposta em um design editorial contido, proporções equilibradas e tipografia legível. O objetivo foi construir uma presença digital direta que comunique minha atuação técnica e coloque os projetos reais em primeiro plano.",
            solutions:
                "Unimos a rolagem suave do Lenis com transições orquestradas em GSAP e uma transição de elemento compartilhado entre os cards da home e as páginas de case. Toda a estrutura foi montada com rotas dinâmicas pré-renderizadas no Next.js 16, cursor contextual no desktop e imagens dedicadas para telas verticais e paisagem.",
            results:
                "Uma plataforma rápida, acessível e coesa, com suporte integral a preferências de redução de movimento sem comprometer a identidade visual. O código-fonte é aberto no GitHub e estruturado de forma modular para receber novos projetos sem retrabalho.",
        },
    },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
    return PROJECTS.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): ProjectItem | undefined {
    const currentIndex = PROJECTS.findIndex((project) => project.slug === slug);
    if (currentIndex === -1 || PROJECTS.length < 2) return undefined;
    return PROJECTS[(currentIndex + 1) % PROJECTS.length];
}
