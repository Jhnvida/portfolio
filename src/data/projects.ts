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
        slug: "portfolio",
        title: "Portfólio Pessoal",
        context: "Site Minimalista",
        year: "2026",
        summary:
            "Site autoral desenvolvido com estética editorial minimalista, tipografia cuidadosa e microinterações fluidas, priorizando o protagonismo do trabalho e o rigor técnico em acessibilidade.",
        imageSrc: "/projects/portfolio.png",
        mobileImageSrc: "/projects/portfolio-mobile.png",
        aspectRatio: "aspect-[16/10]",
        githubUrl: "https://github.com/Jhnvida/portfolio",
        liveUrl: "https://jhnvida.dev",
        sections: {
            overview:
                "Criado com a intenção de romper com modelos pré-moldados e a estética padronizada de interfaces geradas por IA, este portfólio aposta em um design editorial autoral, proporções equilibradas e tipografia expressiva. O objetivo foi criar uma presença digital sofisticada que comunique com clareza minha atuação técnica, filosofia de trabalho e projetos selecionados.",
            solutions:
                "Unimos o scroll físico suave da biblioteca Lenis com as micro-interações orquestradas no GSAP e uma galeria com carregamento escalonado de projetos. Desenvolvemos também um cursor magnético contextual que reage aos elementos interativos, e estruturamos o site com rotas dinâmicas pré-renderizadas no Next.js 16 para carregamento instantâneo.",
            results:
                "Uma plataforma rápida, acessível e coesa, com suporte integral a preferências de redução de movimento (prefers-reduced-motion) sem comprometer a identidade visual. O projeto reflete minha evolução técnica em TypeScript, React 19 e Tailwind CSS v4, com código-fonte público no GitHub e arquitetura modular pronta para receber novos trabalhos.",
        },
    },
    {
        slug: "our-journey",
        title: "A Nossa Jornada",
        context: "Aplicação Web Interativa",
        year: "2026",
        summary:
            "Aplicação web criada para casais acompanharem sua história e reunirem momentos especiais, memórias, receitas e planos futuros em um espaço íntimo e seguro.",
        imageSrc: "/projects/our-journey.png",
        mobileImageSrc: "/projects/our-journey-mobile.png",
        aspectRatio: "aspect-[16/10]",
        githubUrl: "https://github.com/Jhnvida/our-journey",
        liveUrl: "https://our-journey-jhnvida.vercel.app",
        sections: {
            overview:
                "Registros de datas marcantes e momentos especiais de um relacionamento costumam ficar dispersos em conversas de chat, rolos de câmera ou galerias de redes sociais. O 'A Nossa Jornada' foi criado com o propósito de reunir essas lembranças em um espaço digital acolhedor, privado e intimista, permitindo que o casal acompanhe sua trajetória em uma linha do tempo cronológica com fotos, datas e relatos afetivos.",
            solutions:
                "Construímos uma interface interativa rica que reúne um contador em tempo real calculando a duração exata do relacionamento em anos, meses e dias, um mural de 'Próximos Capítulos' para planejar e marcar metas futuras a dois, e a seção 'A Nossa Cozinha', criada para arquivar receitas culinárias compartilhadas. Toda a gestão de conteúdo é feita por um painel administrativo protegido com autenticação e banco de dados do Supabase.",
            results:
                "A aplicação alcançou uma experiência de navegação leve e fluida, combinando o novo React Compiler no React 19 para renderização otimizada, transições suaves com Motion e estilos modulares com CSS Modules. O projeto está concluído e com código-fonte aberto no GitHub, servindo como uma demonstração prática de engenharia de interface moderna e sensibilidade visual.",
        },
    },
    {
        slug: "conectai",
        title: "Conectaí",
        context: "SaaS de Gestão Operacional",
        year: "2026",
        summary:
            "Plataforma SaaS multi-tenant para gestão operacional de lanchonetes, cafés e restaurantes, reunindo frente de caixa (PDV), tela da cozinha em tempo real (KDS), mesas, estoque e relatórios financeiros.",
        imageSrc: "/projects/conectai.png",
        mobileImageSrc: "/projects/conectai-mobile.png",
        aspectRatio: "aspect-[16/10]",
        liveUrl: "https://conectai-five.vercel.app/",
        sections: {
            overview:
                "A rotina de lanchonetes, cafés e restaurantes frequentemente depende de ferramentas desconectadas entre o balcão, o salão e a cozinha, gerando gargalos no atendimento, erros de comunicação no preparo e pouca visibilidade financeira no fechamento do dia. O Conectaí está sendo desenvolvido para unificar toda essa operação em uma plataforma SaaS multi-tenant clara, rápida e confiável — cobrindo desde a venda no PDV e o controle de mesas e comandas até o acompanhamento na cozinha (KDS), gestão de estoque com fichas técnicas e análise de resultados.",
            solutions:
                "Construído com Next.js 16 (App Router e Server Actions), React 19, TypeScript e PostgreSQL no Supabase, o sistema adota isolamento multi-tenant rigoroso via Row Level Security (RLS), Stored Procedures (RPCs) com transações atômicas e sincronização em tempo real entre PDV, salão e KDS via Supabase Realtime. A plataforma inclui ainda suporte a dispositivos compartilhados com troca rápida de operadores por PIN, impressão térmica (58mm/80mm) roteada por estação de produção, controle de caixa por turno, matriz de planos (Essencial e Profissional) com módulos opcionais e um painel administrativo SaaS protegido por MFA.",
            results:
                "Com estética B2B minimalista e estilização em Tailwind CSS v4 combinada a microinterações em GSAP, o Conectaí prioriza velocidade operacional e baixa fricção no uso diário. Em desenvolvimento ativo, o projeto já conta com uma arquitetura de produção sólida, validação de dados com Zod, migrations versionadas no PostgreSQL e cobertura de testes automatizados com Vitest (unitários e Server Actions) e pgTAP (integridade transacional e políticas de segurança diretamente no banco).",
        },
    },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
    return PROJECTS.find((project) => project.slug === slug);
}
