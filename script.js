const navbar = document.querySelector('.navbar');
const revealElements = document.querySelectorAll('.reveal');
const languageButtons = document.querySelectorAll('[data-lang]');
const metaDescription = document.querySelector('meta[name="description"]');
const languageStatus = document.getElementById('language-status');
const navToggle = document.querySelector('.nav-toggle');
const navToggleIcon = navToggle ? navToggle.querySelector('i') : null;
const navMenu = document.getElementById('nav-menu');

const storage = {
    get(key) {
        try {
            return window.localStorage.getItem(key);
        } catch {
            return null;
        }
    },
    set(key, value) {
        try {
            window.localStorage.setItem(key, value);
        } catch {
            /* Storage unavailable (private mode, blocked cookies). */
        }
    }
};

const translations = {
    pt: {
        impactAlso: "Atuação também em previsão de demanda, detecção de anomalias, segmentação de clientes e otimização de processos comerciais.",
        themeDark: "Tema escuro",
        themeLight: "Tema claro",
        themeAria: "Selecionar tema",
        heroCopy: "Analista de Dados Sênior e Cientista de Dados, construindo modelos, pipelines e automações para problemas reais de negócio com Python, SQL, Power BI e MLOps.",
        btnContact: "Fale comigo - WhatsApp",
        impactLabel: "Impacto no negócio",
        impactTime: "<strong>de redução no tempo operacional</strong> com automação de processos",
        impactProfit: "<strong>de ganho em lucratividade</strong> com análises competitivas e de margem",
        impactYearshead: "4+ Anos",
        impactYears: "<strong>em Dados e Analytics</strong>, 12+ de experiência profissional",
        credTop6: "<strong>Top 6 em um Bootcamp de Análise de Dados com Python</strong> com mais de 23.000 participantes",
        credTop17: "<strong>Top 17 em um Bootcamp de Data Science com Python</strong> com 17.000 participantes",
        cookieText: "Os cookies de análise ajudam a entender de onde vêm as visitas e os cliques, para este portfólio melhorar. Podemos contar a sua?",
        cookieAccept: 'Aceitar',
        cookieReject: 'Recusar',
        cookieSettings: 'Preferências de cookies',
        cookieAria: 'Consentimento de cookies',
        pageTitle: 'Nilton Pegas | Analista de Dados Senior & Cientista de Dados | Python · ML · MLOps',
        metaDescription: 'Nilton Pegas, Senior Data Analyst e Data Scientist com projetos em Machine Learning, MLOps, Python, SQL, Power BI, previsão de demanda, detecção de anomalias e MLflow.',
        skipLink: 'Pular para o conteúdo',
        navToggle: 'Menu',
        languageChanged: 'Idioma alterado para português.',
        navAria: 'Navegação principal',
        languageAria: 'Selecionar idioma',
        profilePhotoAlt: 'Foto de perfil de Nilton Pegas',
        googleBadgeAlt: 'Emblema Google Advanced Data Analytics',
        heroPanelAria: 'Resumo profissional',
        navAbout: 'Sobre',
        navSkills: 'Competências',
        navProjects: 'Projetos',
        navContact: 'Contato',
        heroEyebrow: 'Analista de Dados Senior · Cientista de Dados · MLOps · Machine Learning',
        heroTitle: "Transformando dados em modelos, automações e decisões com impacto mensurável.",
        btnGithub: 'GitHub',
        btnLinkedin: 'LinkedIn',
        btnKaggle: 'Kaggle',
        aboutEyebrow: "Sobre",
        aboutTitle: 'Perfil senior em analytics, machine learning e automação aplicada.',
        aboutPresentationTitle: 'Apresentação',
        aboutPresentationCopy: "<p>Conectando negócio e dados: problemas complexos transformados em decisões claras, das equipes operacionais e comerciais à alta liderança.</p><p>A Engenharia Mecânica (UFF) construiu a base analítica, e a pós-graduação em BI &amp; Data Analytics a levou para o mundo dos dados. Na prática, isso significa soluções de ponta a ponta: previsão de demanda, detecção de anomalias, segmentação de clientes e automação de processos.</p><p>Comunicação clara, visão de negócio e aprendizado contínuo, com aprofundamento atual em MLOps e IA Generativa (RAG e LLMs) em projetos práticos.</p>",
        educationTitle: 'Formação',
        educationMechanicalCopy: '<strong>Engenharia Mecânica</strong> - Universidade Federal Fluminense',
        educationMBACopy: '<strong>Pós‑graduação em Business Intelligence & Data Analytics</strong> - Conquer Business School',
        credentialsTitle: 'Credenciais',
        credentialsCopy: "<strong>Google Advanced Data Analytics pela Coursera</strong>",
        credZoom: "<strong>ML Zoomcamp e MLOps Zoomcamp</strong> pela DataTalks.Club",
        credExcel: "<strong>Excel Avançado</strong> pela Universidade de Brasília: fórmulas avançadas, VBA e Tabelas Dinâmicas",
        skillsEyebrow: 'Competências',
        skillsTitle: 'Stack orientada a análise, modelagem, automação e entrega.',
        skillBiTitle: 'Dados & BI',
        skillBiCopy: 'Power BI · Tableau · Excel · Análise Exploratória · Indicadores · Storytelling com Dados',
        skillPythonTitle: 'Python & SQL',
        skillPythonCopy: 'Pandas · NumPy · Scikit-learn · MySQL · Oracle · ETL · Automação de Rotinas',
        skillMlTitle: 'Machine Learning',
        skillMlCopy: 'Regressão · Classificação · Clusterização · Detecção de Anomalias · Previsão de Demanda · XGBoost · Tuning · Validação Cruzada',
        skillStatsTitle: 'Estatística',
        skillStatsCopy: 'Modelagem Estatística · Testes de Hipótese · Teste A/B · Regressão · Correlação · Inferência',
        skillMlEngTitle: 'Engenharia de ML & MLOps',
        skillMlEngCopy: 'MLflow · Docker · FastAPI · Deploy · Serialização de Modelos · Experiment Tracking · Versionamento',
        skillGenAiTitle: 'GenAI & Automação',
        skillGenAiCopy: 'N8N · Ollama · RAG · ChatGPT/Gemini API · Automação com LLMs · Integração de Agentes',
        projectsEyebrow: 'Projetos selecionados',
        projectsTitle: 'Portfólio com foco em código, documentação, deploy e aplicação prática.',
        projectsCopy: 'Projetos selecionados para demonstrar análise aplicada, engenharia de atributos, modelagem, MLOps, visualização e comunicação de impacto de negócio.',
        projectChurnType: 'Classificação · RH Analytics',
        projectChurnTitle: 'Google Advanced Analytics: Churn de Funcionários',
        projectChurnCopy: 'Modelo supervisionado para prever risco de desligamento na Salifort Motors, conectando satisfação, desempenho, tempo de casa, carga de projetos e horas mensais a decisões de retenção. O projeto compara regressão logística, árvores, Random Forest e XGBoost em pipeline modularizado com leitura orientada a impacto de negócio.',
        projectTaxiType: 'Regressão · Mobilidade Urbana',
        projectTaxiTitle: 'Google Advanced Analytics: Previsão de Tarifa de Táxi',
        tagRegression: 'Regressão',
        projectTaxiCopy: 'Projeto de regressão para estimar o valor de corridas Yellow Taxi em Nova York a partir de distância, duração, horário, rota e características operacionais. Inclui engenharia de atributos temporais, tratamento de outliers, comparação de modelos e avaliação com métricas alinhadas à tomada de decisão.',
        projectScrapingType: 'Web Scraping · Dados Públicos',
        projectScrapingTitle: 'Gastos Públicos: Web Scraping e Power BI',
        projectScrapingCopy: 'Projeto aplicado de coleta automatizada de dados públicos de Volta Redonda com Python, preparação tabular com pandas e dashboard em Power BI para analisar despesas com viagens e diárias, reforçando transparência e monitoramento de recursos públicos.',
        projectRagType: 'RAG · Agentic AI',
        projectRagTitle: 'Agentic RAG with LangGraph & Ollama',
        projectRagCopy: 'Pipeline RAG prático construído com LangChain, LangGraph, LangSmith e Langflow - inferência totalmente local via Ollama, sem custos de API. Abrange quatro fases: cadeia básica, grafo agente com lógica de retry, rastreamento de observabilidade e interface visual de pipeline.',
        projectMlType: 'ML Engineering · DataTalksClub',
        projectMlTitle: 'Zoomcamp: Machine Learning Course',
        projectMlCopy: 'Projeto de aprendizado aplicado em engenharia de machine learning, cobrindo regressão, classificação, métricas, árvores, XGBoost, deep learning e entrega de modelos. Inclui práticas com Docker, FastAPI, deploy, APIs e organização de código para produção.',
        projectDioType: 'Bootcamps · Python e Banco de Dados',
        projectDioTitle: 'DIO Challenges: Ciência de Dados e Bancos de Dados',
        projectDioCopy: 'Coleção de desafios práticos envolvendo Python, SQL, ETL, modelagem de dados, machine learning e fundamentos de bancos de dados. Demonstra consistência de estudo, resolução de problemas e organização de entregas em trilhas intensivas.',
        moreProjectsEyebrow: 'Mais projetos',
        moreProjectsTitle: 'Explore outros estudos, notebooks e repositórios públicos.',
        moreProjectsButton: 'Ver todos os repositórios',
        contactEyebrow: 'Contato',
        contactTitle: 'Vamos conversar sobre dados, machine learning e modelos aplicados a negócio?',
        contactCopy: "Conheça os perfis abaixo para ver projetos, notebooks e trajetória profissional.",
        copyright: '© 2026 Nilton Pegas. Analista de Dados Senior & Cientista de Dados | Python · ML · MLOps · BI'
    },
    en: {
        impactAlso: "Also delivering demand forecasting, anomaly detection, customer segmentation and commercial process optimization.",
        themeDark: "Dark theme",
        themeLight: "Light theme",
        themeAria: "Select theme",
        heroCopy: "Senior Data Analyst and Data Scientist building models, pipelines and automations for real business problems with Python, SQL, Power BI and MLOps.",
        btnContact: "Get in touch - WhatsApp",
        impactLabel: "Business impact",
        impactTime: "<strong>less operational time</strong> through workflow automation",
        impactProfit: "<strong>profitability growth</strong> with competitive and margin analytics",
        impactYearshead: "4+ Years",
        impactYears: "<strong>in Data & Analytics</strong>, 12+ of professional experience",
        credTop6: "<strong>Top 6 in a Python Data Analytics Bootcamp</strong> with more than 23,000 participants",
        credTop17: "<strong>Top 17 in a Data Science with Python Bootcamp</strong> with 17,000 participants",
        cookieText: "Analytics cookies help show where visits and clicks come from, so this portfolio can keep improving. May we count yours?",
        cookieAccept: 'Accept',
        cookieReject: 'Decline',
        cookieSettings: 'Cookie preferences',
        cookieAria: 'Cookie consent',
        pageTitle: 'Nilton Pegas | Senior Data Analyst & Data Scientist | Python · ML · MLOps',
        metaDescription: 'Nilton Pegas, Senior Data Analyst and Data Scientist with projects in Machine Learning, MLOps, Python, SQL, Power BI, demand forecasting, anomaly detection and MLflow.',
        skipLink: 'Skip to content',
        navToggle: 'Menu',
        languageChanged: 'Language changed to English.',
        navAria: 'Main navigation',
        languageAria: 'Select language',
        profilePhotoAlt: 'Profile photo of Nilton Pegas',
        googleBadgeAlt: 'Google Advanced Data Analytics badge',
        heroPanelAria: 'Professional summary',
        navAbout: 'About',
        navSkills: 'Skills',
        navProjects: 'Projects',
        navContact: 'Contact',
        heroEyebrow: 'Senior Data Analyst · Data Scientist · MLOps · Machine Learning',
        heroTitle: "Turning data into models, automations and decisions with measurable impact.",
        btnGithub: 'GitHub',
        btnLinkedin: 'LinkedIn',
        btnKaggle: 'Kaggle',
        aboutEyebrow: "About",
        aboutTitle: 'Senior profile in analytics, machine learning and applied automation.',
        aboutPresentationTitle: 'Overview',
        aboutPresentationCopy: "<p>Connecting business and data: turning complex problems into clear decisions, from operational and commercial teams to C-level leadership.</p><p>Mechanical Engineering (UFF) built the analytical base, and a postgraduate specialization in BI &amp; Data Analytics brought it to the data world. In practice, that means end-to-end solutions: demand forecasting, anomaly detection, customer segmentation and process automation.</p><p>Known for clear communication, business sense and continuous learning, currently deepening MLOps and Generative AI (RAG and LLMs) through hands-on projects.</p>",
        educationTitle: 'Education',
        educationMechanicalCopy: '<strong>Mechanical Engineering</strong> - Universidade Federal Fluminense',
        educationMBACopy: '<strong>Post-graduate in Business Intelligence & Data Analytics</strong> - Conquer Business School',
        credentialsTitle: 'Credentials',
        credentialsCopy: "<strong>Google Advanced Data Analytics from Coursera</strong>",
        credZoom: "<strong>ML Zoomcamp and MLOps Zoomcamp</strong> from DataTalks.Club",
        credExcel: "<strong>Advanced Excel</strong> from Universidade de Brasília: advanced formulas, VBA and Pivot Tables",
        skillsEyebrow: 'Skills',
        skillsTitle: 'Stack focused on analysis, modeling, automation and delivery.',
        skillBiTitle: 'Data & BI',
        skillBiCopy: 'Power BI · Tableau · Excel · Exploratory Analysis · KPIs · Data Storytelling',
        skillPythonTitle: 'Python & SQL',
        skillPythonCopy: 'Pandas · NumPy · Scikit-learn · MySQL · Oracle · ETL · Routine Automation',
        skillMlTitle: 'Machine Learning',
        skillMlCopy: 'Regression · Classification · Clustering · Anomaly Detection · Demand Forecasting · XGBoost · Tuning · Cross-Validation',
        skillStatsTitle: 'Statistics',
        skillStatsCopy: 'Statistical Modeling · Hypothesis Testing · A/B Testing · Regression · Correlation · Inference',
        skillMlEngTitle: 'ML Engineering & MLOps',
        skillMlEngCopy: 'MLflow · Docker · FastAPI · Deploy · Model Serialization · Experiment Tracking · Versioning',
        skillGenAiTitle: 'GenAI & Automation',
        skillGenAiCopy: 'N8N · Ollama · RAG · ChatGPT/Gemini API · LLM Automation · Agent Integration',
        projectsEyebrow: 'Selected projects',
        projectsTitle: 'Portfolio focused on code, documentation, deployment and practical application.',
        projectsCopy: 'Selected projects demonstrating applied analysis, feature engineering, modeling, MLOps, visualization and business impact communication.',
        projectChurnType: 'Classification · HR Analytics',
        projectChurnTitle: 'Google Advanced Analytics: Employee Churn',
        projectChurnCopy: 'Supervised model to predict employee attrition risk at Salifort Motors, connecting satisfaction, performance, tenure, project load and monthly hours to retention decisions. The project compares logistic regression, trees, Random Forest and XGBoost in a modular pipeline with a business impact perspective.',
        projectTaxiType: 'Regression · Urban Mobility',
        projectTaxiTitle: 'Google Advanced Analytics: Taxi Fare Prediction',
        tagRegression: 'Regression',
        projectTaxiCopy: 'Regression project to estimate New York Yellow Taxi fares using distance, duration, time, route and operational characteristics. Includes temporal feature engineering, outlier handling, model comparison and evaluation with metrics aligned to decision-making.',
        projectScrapingType: 'Web Scraping · Public Data',
        projectScrapingTitle: 'Public Expenses: Web Scraping and Power BI',
        projectScrapingCopy: 'Applied project for automated collection of public data from Volta Redonda using Python, tabular preparation with pandas and a Power BI dashboard to analyze travel and per diem expenses, supporting transparency and public resource monitoring.',
        projectRagType: 'RAG · Agentic AI',
        projectRagTitle: 'Agentic RAG with LangGraph & Ollama',
        projectRagCopy: 'Hands-on RAG pipeline built with LangChain, LangGraph, LangSmith and Langflow - fully local inference via Ollama, no API costs. Covers four phases: basic chain, agentic graph with retry logic, observability tracing, and visual pipeline interface.',
        projectMlType: 'ML Engineering · DataTalksClub',
        projectMlTitle: 'Zoomcamp: Machine Learning Course',
        projectMlCopy: 'Applied machine learning engineering project covering regression, classification, metrics, trees, XGBoost, deep learning and model delivery. Includes practices with Docker, FastAPI, deployment, APIs and production-oriented code organization.',
        projectDioType: 'Bootcamps · Python and Databases',
        projectDioTitle: 'DIO Challenges: Data Science and Databases',
        projectDioCopy: 'Collection of practical challenges involving Python, SQL, ETL, data modeling, machine learning and database fundamentals. Demonstrates consistent study, problem solving and organized deliveries in intensive tracks.',
        moreProjectsEyebrow: 'More projects',
        moreProjectsTitle: 'Explore other studies, notebooks and public repositories.',
        moreProjectsButton: 'View all repositories',
        contactEyebrow: 'Contact',
        contactTitle: 'Let’s talk about data, machine learning and business-applied models?',
        contactCopy: "Explore the profiles below to review projects, notebooks and professional background.",
        copyright: '© 2026 Nilton Pegas. Senior Data Analyst & Data Scientist | Python · ML · MLOps · BI'
    }
};

function applyLanguage(language, options = {}) {
    const dictionary = translations[language] || translations.en;

    document.documentElement.lang = language === 'en' ? 'en' : 'pt-BR';
    document.title = dictionary.pageTitle;

    if (metaDescription) {
        metaDescription.setAttribute('content', dictionary.metaDescription);
    }

    document.querySelectorAll('[data-i18n]').forEach((element) => {
        const key = element.dataset.i18n;

        if (dictionary[key]) {
            element[element.hasAttribute('data-i18n-html') ? 'innerHTML' : 'textContent'] = dictionary[key];
        }
    });

    document.querySelectorAll('[data-i18n-attr]').forEach((element) => {
        element.dataset.i18nAttr.split(',').forEach((item) => {
            const [attribute, key] = item.split(':').map((value) => value.trim());

            if (attribute && dictionary[key]) {
                element.setAttribute(attribute, dictionary[key]);
            }
        });
    });

    languageButtons.forEach((button) => {
        const isActive = button.dataset.lang === language;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });

    if (options.announce) {
        storage.set('portfolioLanguage', language);

        if (languageStatus) {
            languageStatus.textContent = dictionary.languageChanged;
        }
    }
}

const preferredLanguage = storage.get('portfolioLanguage') || 'en';

applyLanguage(preferredLanguage);

languageButtons.forEach((button) => {
    button.addEventListener('click', () => applyLanguage(button.dataset.lang, { announce: true }));
});

if (navToggle && navMenu) {
    const closeMenu = () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');

        if (navToggleIcon) {
            navToggleIcon.classList.add('fa-bars');
            navToggleIcon.classList.remove('fa-xmark');
        }
    };

    navToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(isOpen));

        if (navToggleIcon) {
            navToggleIcon.classList.toggle('fa-bars', !isOpen);
            navToggleIcon.classList.toggle('fa-xmark', isOpen);
        }
    });

    navMenu.querySelectorAll('.nav-links a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
        if (!navMenu.classList.contains('open')) return;
        if (navMenu.contains(event.target) || navToggle.contains(event.target)) return;

        closeMenu();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape' || !navMenu.classList.contains('open')) return;

        closeMenu();
        navToggle.focus();
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 820) closeMenu();
    });
}

window.addEventListener('scroll', () => {
    if (!navbar) return;

    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}, { passive: true });

if ('IntersectionObserver' in window) {
    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach((element) => revealOnScroll.observe(element));
} else {
    revealElements.forEach((element) => element.classList.add('active'));
}

window.addEventListener('load', () => {
    document.querySelectorAll('#hero .reveal').forEach((element) => {
        element.classList.add('active');
    });
});

// Cookie consent (Google Consent Mode)
const cookieBanner = document.getElementById('cookie-banner');
const cookieSettings = document.getElementById('cookie-settings');

if (cookieBanner) {
    if (!storage.get('portfolioConsent')) cookieBanner.hidden = false;

    cookieBanner.querySelectorAll('[data-consent]').forEach((button) => {
        button.addEventListener('click', () => {
            const choice = button.dataset.consent;
            storage.set('portfolioConsent', choice);
            window.gtag?.('consent', 'update', { analytics_storage: choice });
            cookieBanner.hidden = true;
        });
    });

    cookieSettings?.addEventListener('click', () => {
        cookieBanner.hidden = false;
    });
}

// Contact and project link clicks, sent to Google Tag Manager
document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="http"], a[href^="mailto:"]');
    if (!link) return;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
        event: 'portfolio_click',
        link_url: link.href,
        link_section: link.closest('header, section, footer')?.id || ''
    });
});

// On desktop, open WhatsApp Web directly; phones keep wa.me, which opens the app
if (!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
    document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
        link.href = `https://web.whatsapp.com/send?phone=${link.pathname.slice(1)}`;
    });
}

// Light / dark theme
const themeButtons = document.querySelectorAll('[data-theme-option]');

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeButtons.forEach((button) => {
        const active = button.dataset.themeOption === theme;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
    });
}

themeButtons.forEach((button) => {
    button.addEventListener('click', () => {
        storage.set('portfolioTheme', button.dataset.themeOption);
        applyTheme(button.dataset.themeOption);
        document.querySelector('[data-theme-option]:not(.active)')?.focus({ preventScroll: true });
    });
});

applyTheme(storage.get('portfolioTheme') === 'dark' ? 'dark' : 'light');
