// Objeto para armazenar as pontuações de cada curso
const scores = {
    'Administração': 0,
    'Comércio Exterior': 0,
    'Desenvolvimento de Sistemas': 0,
    'Enfermagem': 0,
    'Informática para Internet': 0,
    'Logística': 0,
    'Marketing': 0,
    'Recursos Humanos': 0,
    'Segurança do Trabalho': 0,
    'Serviços Jurídicos': 0
};

// Array de perguntas com os pesos de cada opção (30 perguntas no total)
const questions = [
    {
        question: "Você prefere trabalhar com...",
        options: [
            { text: "Pessoas, ajudando e se comunicando", weights: { 'Enfermagem': 3, 'Recursos Humanos': 2, 'Marketing': 1 } },
            { text: "Números e finanças, organizando orçamentos", weights: { 'Administração': 3, 'Comércio Exterior': 2, 'Logística': 1 } },
            { text: "Computadores e tecnologia, criando coisas novas", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 3, 'Marketing': 1 } },
            { text: "Organização e processos, garantindo que tudo funcione bem", weights: { 'Logística': 3, 'Segurança do Trabalho': 3, 'Serviços Jurídicos': 2 } }
        ]
    },
    {
        question: "Em um projeto, sua maior contribuição seria...",
        options: [
            { text: "Liderar a equipe e motivar todos", weights: { 'Recursos Humanos': 3, 'Administração': 2, 'Marketing': 2 } },
            { text: "Analisar dados e encontrar a melhor solução", weights: { 'Comércio Exterior': 3, 'Serviços Jurídicos': 2, 'Desenvolvimento de Sistemas': 1 } },
            { text: "Fazer o planejamento e o cronograma do trabalho", weights: { 'Logística': 3, 'Segurança do Trabalho': 2, 'Administração': 2 } },
            { text: "Cuidar dos detalhes e garantir a qualidade final", weights: { 'Enfermagem': 2, 'Informática para Internet': 2, 'Segurança do Trabalho': 2 } }
        ]
    },
    {
        question: "Você se sentiria à vontade para...",
        options: [
            { text: "Negociar contratos e acordos", weights: { 'Comércio Exterior': 3, 'Serviços Jurídicos': 3, 'Administração': 2 } },
            { text: "Ensinar algo novo para alguém", weights: { 'Recursos Humanos': 3, 'Enfermagem': 2, 'Marketing': 1 } },
            { text: "Passar horas resolvendo um problema de lógica", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 2, 'Logística': 1 } },
            { text: "Fazer a inspeção de um local para ver se é seguro", weights: { 'Segurança do Trabalho': 3, 'Logística': 2, 'Administração': 1 } }
        ]
    },
    {
        question: "Seu maior interesse seria...",
        options: [
            { text: "Ajudar a solucionar problemas de outras pessoas", weights: { 'Serviços Jurídicos': 3, 'Recursos Humanos': 2, 'Enfermagem': 2 } },
            { text: "Criar um conteúdo viral para as redes sociais", weights: { 'Marketing': 3, 'Informática para Internet': 2, 'Desenvolvimento de Sistemas': 1 } },
            { text: "Montar um plano para otimizar um processo de produção", weights: { 'Logística': 3, 'Administração': 2, 'Segurança do Trabalho': 1 } },
            { text: "Compreender as regras de comércio global", weights: { 'Comércio Exterior': 3, 'Administração': 2 } }
        ]
    },
    {
        question: "Você se considera uma pessoa...",
        options: [
            { text: "Analítica e lógica", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 2, 'Serviços Jurídicos': 1 } },
            { text: "Prática e organizada", weights: { 'Logística': 3, 'Segurança do Trabalho': 2, 'Administração': 1 } },
            { text: "Criativa e comunicativa", weights: { 'Marketing': 3, 'Recursos Humanos': 2, 'Comércio Exterior': 1 } },
            { text: "Empática e cuidadosa", weights: { 'Enfermagem': 3, 'Recursos Humanos': 2 } }
        ]
    },
    {
        question: "Qual ambiente de trabalho te atrai mais?",
        options: [
            { text: "Um escritório moderno e tecnológico", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 3, 'Marketing': 2 } },
            { text: "Um local que lide diretamente com pessoas", weights: { 'Recursos Humanos': 3, 'Enfermagem': 2, 'Serviços Jurídicos': 1 } },
            { text: "Um espaço dinâmico com muitas mudanças", weights: { 'Comércio Exterior': 3, 'Logística': 2, 'Administração': 2 } },
            { text: "Um ambiente estruturado com regras claras", weights: { 'Segurança do Trabalho': 3, 'Serviços Jurídicos': 2, 'Logística': 1 } }
        ]
    },
    {
        question: "Você se vê planejando...",
        options: [
            { text: "A carreira e desenvolvimento de outras pessoas", weights: { 'Recursos Humanos': 3, 'Administração': 2, 'Marketing': 1 } },
            { text: "As etapas de um projeto de software", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 2 } },
            { text: "A melhor rota de entrega para um produto", weights: { 'Logística': 3, 'Comércio Exterior': 2, 'Administração': 1 } },
            { text: "As ações de prevenção de riscos em uma empresa", weights: { 'Segurança do Trabalho': 3, 'Serviços Jurídicos': 2, 'Logística': 1 } }
        ]
    },
    {
        question: "Quando tem um problema, você...",
        options: [
            { text: "Busca a raiz do erro e a melhor forma de consertá-lo", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 2, 'Segurança do Trabalho': 1 } },
            { text: "Pede a opinião de outras pessoas para chegar a uma solução", weights: { 'Recursos Humanos': 3, 'Enfermagem': 2, 'Administração': 1 } },
            { text: "Analisa os dados disponíveis para tomar uma decisão", weights: { 'Administração': 3, 'Logística': 2, 'Comércio Exterior': 2 } },
            { text: "Consulta regras e leis para agir de forma correta", weights: { 'Serviços Jurídicos': 3, 'Segurança do Trabalho': 2, 'Recursos Humanos': 1 } }
        ]
    },
    {
        question: "Sua habilidade mais forte é...",
        options: [
            { text: "A comunicação verbal e escrita", weights: { 'Marketing': 3, 'Serviços Jurídicos': 2, 'Comércio Exterior': 1 } },
            { text: "O raciocínio lógico e a resolução de puzzles", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 3 } },
            { text: "A organização e a atenção aos detalhes", weights: { 'Logística': 3, 'Segurança do Trabalho': 2, 'Administração': 1 } },
            { text: "A empatia e a capacidade de cuidar", weights: { 'Enfermagem': 3, 'Recursos Humanos': 2 } }
        ]
    },
    {
        question: "Em uma palestra, você prefere ouvir sobre...",
        options: [
            { text: "Novas estratégias de publicidade", weights: { 'Marketing': 3, 'Informática para Internet': 2 } },
            { text: "As últimas mudanças em leis e regulamentos", weights: { 'Serviços Jurídicos': 3, 'Comércio Exterior': 2 } },
            { text: "Inovações em tecnologia para empresas", weights: { 'Desenvolvimento de Sistemas': 3, 'Administração': 2 } },
            { text: "Técnicas para liderar e motivar equipes", weights: { 'Recursos Humanos': 3, 'Logística': 2 } }
        ]
    },
    {
        question: "Seu hobby favorito envolve...",
        options: [
            { text: "Ajudar ou orientar outras pessoas", weights: { 'Enfermagem': 3, 'Recursos Humanos': 2 } },
            { text: "Organizar eventos ou viagens", weights: { 'Logística': 3, 'Administração': 2, 'Comércio Exterior': 1 } },
            { text: "Aprender uma nova linguagem de programação ou software", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 3 } },
            { text: "Analisar as propagandas que você vê na TV ou internet", weights: { 'Marketing': 3, 'Comércio Exterior': 2 } }
        ]
    },
    {
        question: "Você se imagina trabalhando em um ambiente que...",
        options: [
            { text: "Lide com a saúde e o bem-estar de outras pessoas", weights: { 'Enfermagem': 3, 'Segurança do Trabalho': 2, 'Recursos Humanos': 1 } },
            { text: "Tenha contato com diferentes culturas e países", weights: { 'Comércio Exterior': 3, 'Marketing': 2 } },
            { text: "Trabalhe com a parte burocrática e de contratos", weights: { 'Serviços Jurídicos': 3, 'Administração': 2, 'Logística': 1 } },
            { text: "Envolva criação de conteúdo e presença online", weights: { 'Informática para Internet': 3, 'Marketing': 3, 'Desenvolvimento de Sistemas': 2 } }
        ]
    },
    {
        question: "Qual dessas atividades te dá mais satisfação?",
        options: [
            { text: "Resolver um problema de código", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 3 } },
            { text: "Organizar um arquivo ou base de dados", weights: { 'Administração': 3, 'Logística': 2 } },
            { text: "Ajudar um amigo a se sentir melhor", weights: { 'Enfermagem': 3, 'Recursos Humanos': 2 } },
            { text: "Garantir que um evento ocorra sem imprevistos", weights: { 'Logística': 3, 'Segurança do Trabalho': 2 } }
        ]
    },
    {
        question: "Você prefere ler livros sobre...",
        options: [
            { text: "Economia e mercados internacionais", weights: { 'Comércio Exterior': 3, 'Administração': 2, 'Marketing': 1 } },
            { text: "Saúde e bem-estar", weights: { 'Enfermagem': 3, 'Segurança do Trabalho': 2, 'Recursos Humanos': 1 } },
            { text: "Tecnologia e o futuro digital", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 3, 'Marketing': 1 } },
            { text: "Direito e justiça", weights: { 'Serviços Jurídicos': 3, 'Recursos Humanos': 2, 'Segurança do Trabalho': 1 } }
        ]
    },
    {
        question: "Qual desses papéis você assumiria em um trabalho em grupo?",
        options: [
            { text: "O mediador que resolve os desentendimentos", weights: { 'Recursos Humanos': 3, 'Serviços Jurídicos': 2, 'Enfermagem': 1 } },
            { text: "O analista que busca a melhor estratégia", weights: { 'Administração': 3, 'Comércio Exterior': 2, 'Logística': 1 } },
            { text: "O técnico que faz a parte prática e digital", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 3 } },
            { text: "O que garante que tudo seja feito com segurança", weights: { 'Segurança do Trabalho': 3, 'Logística': 2 } }
        ]
    },
    {
        question: "Você gosta de aprender sobre...",
        options: [
            { text: "Como influenciar as pessoas", weights: { 'Marketing': 3, 'Recursos Humanos': 2, 'Comércio Exterior': 1 } },
            { text: "Regras e normas que regem a sociedade", weights: { 'Serviços Jurídicos': 3, 'Segurança do Trabalho': 2, 'Administração': 1 } },
            { text: "Como as coisas são construídas e funcionam", weights: { 'Desenvolvimento de Sistemas': 3, 'Logística': 2 } },
            { text: "As melhores práticas para o bem-estar de idosos", weights: { 'Enfermagem': 3, 'Recursos Humanos': 2 } }
        ]
    },
    {
        question: "Seu principal objetivo em uma tarefa é...",
        options: [
            { text: "Fazer com que ela seja visualmente atrativa", weights: { 'Marketing': 3, 'Informática para Internet': 3 } },
            { text: "Concluir no prazo e de forma eficiente", weights: { 'Logística': 3, 'Administração': 2 } },
            { text: "Garantir que a segurança de todos seja prioridade", weights: { 'Segurança do Trabalho': 3, 'Enfermagem': 2 } },
            { text: "Ter certeza de que as regras foram seguidas", weights: { 'Serviços Jurídicos': 3, 'Comércio Exterior': 2 } }
        ]
    },
    {
        question: "Você se interessaria por um trabalho que envolvesse...",
        options: [
            { text: "Gerenciar recursos e pessoas", weights: { 'Administração': 3, 'Recursos Humanos': 3, 'Logística': 2 } },
            { text: "Explorar novos mercados e culturas", weights: { 'Comércio Exterior': 3, 'Marketing': 2 } },
            { text: "Desenvolver soluções para problemas complexos", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 3 } },
            { text: "Promover a saúde e a segurança de ambientes", weights: { 'Segurança do Trabalho': 3, 'Enfermagem': 2 } }
        ]
    },
    {
        question: "Qual dessas áreas você tem mais curiosidade?",
        options: [
            { text: "O funcionamento interno de uma empresa", weights: { 'Administração': 3, 'Logística': 2 } },
            { text: "As leis que regem os negócios e a sociedade", weights: { 'Serviços Jurídicos': 3, 'Comércio Exterior': 2 } },
            { text: "Como a tecnologia muda a forma de vivermos", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 3 } },
            { text: "Como as pessoas interagem em um ambiente de trabalho", weights: { 'Recursos Humanos': 3, 'Marketing': 2 } }
        ]
    },
    {
        question: "Você é mais um...",
        options: [
            { text: "Estrategista", weights: { 'Administração': 3, 'Logística': 2, 'Marketing': 2 } },
            { text: "Analista", weights: { 'Comércio Exterior': 3, 'Serviços Jurídicos': 2, 'Desenvolvimento de Sistemas': 1 } },
            { text: "Construtor", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 3 } },
            { text: "Cuidador", weights: { 'Enfermagem': 3, 'Recursos Humanos': 2 } }
        ]
    },
    {
        question: "Sua maior preocupação em uma tarefa seria...",
        options: [
            { text: "Atingir o objetivo de forma correta e legal", weights: { 'Serviços Jurídicos': 3, 'Segurança do Trabalho': 2, 'Comércio Exterior': 1 } },
            { text: "Garantir que todos os envolvidos estejam satisfeitos", weights: { 'Recursos Humanos': 3, 'Enfermagem': 2 } },
            { text: "Fazer com que a entrega seja rápida e eficiente", weights: { 'Logística': 3, 'Administração': 2 } },
            { text: "Entregar um produto digital sem falhas", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 3 } }
        ]
    },
    {
        question: "Você prefere resolver problemas que envolvam...",
        options: [
            { text: "A interação entre pessoas", weights: { 'Recursos Humanos': 3, 'Enfermagem': 2 } },
            { text: "Cálculos e números", weights: { 'Administração': 3, 'Comércio Exterior': 2, 'Logística': 1 } },
            { text: "Erros de um sistema ou programa", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 3 } },
            { text: "A aplicação de normas e regulamentos", weights: { 'Serviços Jurídicos': 3, 'Segurança do Trabalho': 2 } }
        ]
    },
    {
        question: "Sua motivação vem de...",
        options: [
            { text: "Ver os resultados do seu trabalho na vida das pessoas", weights: { 'Enfermagem': 3, 'Recursos Humanos': 2 } },
            { text: "Criar algo do zero e ver a sua ideia se tornar realidade", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 3 } },
            { text: "O desafio de um novo mercado ou negociação", weights: { 'Comércio Exterior': 3, 'Marketing': 2 } },
            { text: "A organização perfeita de um processo complexo", weights: { 'Logística': 3, 'Segurança do Trabalho': 2, 'Administração': 1 } }
        ]
    },
    {
        question: "Qual dessas tarefas te parece mais interessante?",
        options: [
            { text: "Criar um site ou loja online para uma empresa", weights: { 'Informática para Internet': 3, 'Marketing': 2, 'Comércio Exterior': 1 } },
            { text: "Montar um plano de carreira para um funcionário", weights: { 'Recursos Humanos': 3, 'Administração': 2 } },
            { text: "Acompanhar a chegada de produtos importados", weights: { 'Comércio Exterior': 3, 'Logística': 2 } },
            { text: "Elaborar um relatório de segurança para uma fábrica", weights: { 'Segurança do Trabalho': 3, 'Administração': 2 } }
        ]
    },
    {
        question: "Você prefere trabalhar com...",
        options: [
            { text: "Dados e estatísticas", weights: { 'Administração': 3, 'Logística': 2, 'Marketing': 1 } },
            { text: "Normas e leis", weights: { 'Serviços Jurídicos': 3, 'Segurança do Trabalho': 2 } },
            { text: "Ideias criativas e campanhas", weights: { 'Marketing': 3, 'Informática para Internet': 2 } },
            { text: "A resolução de problemas técnicos", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 3 } }
        ]
    },
    {
        question: "Você se imagina como...",
        options: [
            { text: "O gerente de um time", weights: { 'Administração': 3, 'Recursos Humanos': 2, 'Logística': 1 } },
            { text: "O desenvolvedor de um app", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 3 } },
            { text: "O especialista em segurança", weights: { 'Segurança do Trabalho': 3, 'Serviços Jurídicos': 2 } },
            { text: "O consultor de uma empresa", weights: { 'Comércio Exterior': 3, 'Marketing': 2 } }
        ]
    },
    {
        question: "Qual desses desafios é mais atraente?",
        options: [
            { text: "Tornar um ambiente mais inclusivo", weights: { 'Recursos Humanos': 3, 'Enfermagem': 2 } },
            { text: "Conectar um produto a consumidores", weights: { 'Marketing': 3, 'Comércio Exterior': 2 } },
            { text: "Otimizar uma linha de produção", weights: { 'Logística': 3, 'Administração': 2, 'Segurança do Trabalho': 1 } },
            { text: "Escrever um código que melhore a vida das pessoas", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 3 } }
        ]
    },
    {
        question: "Você gosta de resolver problemas que...",
        options: [
            { text: "Garantam que um produto chegue ao destino certo", weights: { 'Logística': 3, 'Comércio Exterior': 2 } },
            { text: "Melhorem a relação entre chefe e funcionário", weights: { 'Recursos Humanos': 3, 'Administração': 2 } },
            { text: "Ajude uma pessoa a se sentir mais segura ou saudável", weights: { 'Enfermagem': 3, 'Segurança do Trabalho': 2 } },
            { text: "Criem uma nova experiência para o usuário", weights: { 'Informática para Internet': 3, 'Marketing': 2 } }
        ]
    },
    {
        question: "Você se sente mais confortável com...",
        options: [
            { text: "Negociações e acordos", weights: { 'Comércio Exterior': 3, 'Serviços Jurídicos': 2, 'Administração': 1 } },
            { text: "Análise de riscos e prevenção", weights: { 'Segurança do Trabalho': 3, 'Logística': 2, 'Serviços Jurídicos': 1 } },
            { text: "O desenvolvimento de um novo sistema", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 3 } },
            { text: "O planejamento de uma campanha publicitária", weights: { 'Marketing': 3, 'Recursos Humanos': 2 } }
        ]
    },
    {
        question: "Qual dessas áreas de atuação te chama mais a atenção?",
        options: [
            { text: "O lado humano e social de um negócio", weights: { 'Recursos Humanos': 3, 'Enfermagem': 2 } },
            { text: "O lado técnico e de programação", weights: { 'Desenvolvimento de Sistemas': 3, 'Informática para Internet': 3 } },
            { text: "O lado financeiro e de gestão", weights: { 'Administração': 3, 'Comércio Exterior': 2 } },
            { text: "O lado de processos e otimização", weights: { 'Logística': 3, 'Segurança do Trabalho': 2 } }
        ]
    }
];

// Descrições dos cursos da ETEC Darcy Pereira de Moraes
const courseDescriptions = {
    'Administração': "Gerencie empresas, planeje finanças e coordene equipes para alcançar metas e garantir o sucesso de um negócio.",
    'Comércio Exterior': "Trabalhe com importação e exportação, negocie com parceiros internacionais e entenda as leis do mercado global.",
    'Desenvolvimento de Sistemas': "Crie e programe softwares, aplicativos e sistemas, transformando ideias em soluções digitais inovadoras.",
    'Enfermagem': "Preste assistência a pacientes, promova a saúde e atue com ética e cuidado em hospitais, clínicas ou consultórios.",
    'Informática para Internet': "Construa sites e plataformas online, otimize a presença digital de empresas e crie experiências de usuário incríveis.",
    'Logística': "Planeje e coordene o transporte, armazenamento e distribuição de produtos, garantindo que tudo chegue ao destino certo e no tempo certo.",
    'Marketing': "Desenvolva estratégias de comunicação, promova marcas e produtos e estude o comportamento do consumidor para atingir o público certo.",
    'Recursos Humanos': "Gerencie talentos, selecione novos colaboradores, cuide do bem-estar e do desenvolvimento dos funcionários de uma empresa.",
    'Segurança do Trabalho': "Crie ambientes de trabalho seguros, previna acidentes e zele pela saúde e integridade física dos colaboradores.",
    'Serviços Jurídicos': "Auxilie em escritórios de advocacia, prepare documentos e entenda a legislação para dar suporte a processos judiciais."
};

let currentQuestionIndex = 0;
const totalQuestions = questions.length;

// Elementos da interface
const startSection = document.getElementById('start-section');
const startButton = document.getElementById('start-button');
const creditsButton = document.getElementById('credits-button');
const creditsSection = document.getElementById('credits-section');
const backToStartButton = document.getElementById('back-to-start-button');
const tutorialSection = document.getElementById('tutorial-section');
const startQuizButton = document.getElementById('start-quiz-button');
const quizSection = document.getElementById('question-section');
const gameSection = document.getElementById('game-section');
const resultsSection = document.getElementById('results-section');
const progressBar = document.getElementById('progress-fill');
const questionTextElement = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const resultsContainer = document.getElementById('results-container');
const restartButton = document.getElementById('restart-button');

// Adiciona os eventos de clique para os novos botões
startButton.addEventListener('click', showTutorial);
creditsButton.addEventListener('click', showCredits);
backToStartButton.addEventListener('click', showStartScreen);
startQuizButton.addEventListener('click', startQuiz);
restartButton.addEventListener('click', restartQuiz);

// Funções para gerenciar a exibição das seções
function showStartScreen() {
    startSection.classList.add('active-section');
    startSection.classList.remove('hidden-section');
    creditsSection.classList.add('hidden-section');
    creditsSection.classList.remove('active-section');
    tutorialSection.classList.add('hidden-section');
    tutorialSection.classList.remove('active-section');
    quizSection.classList.add('hidden-section');
    quizSection.classList.remove('active-section');
    resultsSection.classList.add('hidden-section');
    resultsSection.classList.remove('active-section');
}

function showTutorial() {
    startSection.classList.remove('active-section');
    startSection.classList.add('hidden-section');
    tutorialSection.classList.add('active-section');
    tutorialSection.classList.remove('hidden-section');
}

function showCredits() {
    startSection.classList.remove('active-section');
    startSection.classList.add('hidden-section');
    creditsSection.classList.add('active-section');
    creditsSection.classList.remove('hidden-section');
}

function startQuiz() {
    tutorialSection.classList.remove('active-section');
    tutorialSection.classList.add('hidden-section');
    quizSection.classList.add('active-section');
    quizSection.classList.remove('hidden-section');
    showNextStep();
}

function restartQuiz() {
    window.location.reload();
}

function showNextStep() {
    const progress = (currentQuestionIndex / totalQuestions) * 100;
    progressBar.style.width = progress + '%';

    if (currentQuestionIndex < totalQuestions) {
        if (currentQuestionIndex > 0 && currentQuestionIndex % 5 === 0) {
            showGame();
        } else {
            showQuestion();
        }
    } else {
        showResults();
    }
}

function showQuestion() {
    gameSection.classList.remove('active-section');
    gameSection.classList.add('hidden-section');
    quizSection.classList.add('active-section');
    quizSection.classList.remove('hidden-section');

    const currentQuestion = questions[currentQuestionIndex];
    questionTextElement.textContent = currentQuestion.question;
    optionsContainer.innerHTML = '';

    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option.text;
        button.classList.add('option-button');
        button.addEventListener('click', () => {
            applyScores(option.weights);
            currentQuestionIndex++;
            showNextStep();
        });
        optionsContainer.appendChild(button);
    });
}

function applyScores(weights) {
    for (const course in weights) {
        if (scores.hasOwnProperty(course)) {
            scores[course] += weights[course];
        }
    }
}

// Funções dos jogos
function showGame() {
    quizSection.classList.remove('active-section');
    quizSection.classList.add('hidden-section');
    gameSection.classList.add('active-section');
    gameSection.classList.remove('hidden-section');

    const games = ['jogoDaMemoria', 'jogoDoLabirinto', 'jogoDaForca'];
    const randomGame = games[Math.floor(Math.random() * games.length)];
    
    if (randomGame === 'jogoDaMemoria') {
        startMemoryGame();
    } else if (randomGame === 'jogoDoLabirinto') {
        startMazeGame();
    } else {
        startHangmanGame();
    }
}

function continueQuiz() {
    currentQuestionIndex++;
    showNextStep();
}

// Jogo 1: Jogo da Memória
function startMemoryGame() {
    document.getElementById('game-title').textContent = "JOGO DA MEMÓRIA";
    const gameContent = document.getElementById('game-content');
    gameContent.innerHTML = `<p>Encontre os pares de ícones iguais!</p><div class="memory-grid"></div>`;
    
    const memoryGrid = gameContent.querySelector('.memory-grid');
    const icons = ['💻', '🧠', '💰', '🗣️', '🛡️', '📦', '🏢', '⚖️'];
    const cards = [...icons, ...icons];
    
    cards.sort(() => Math.random() - 0.5);

    let flippedCards = [];
    let matchedPairs = 0;

    cards.forEach(icon => {
        const card = document.createElement('div');
        card.classList.add('memory-card');
        card.dataset.icon = icon;

        const cardInner = document.createElement('div');
        cardInner.classList.add('memory-card-inner');

        const cardFace = document.createElement('div');
        cardFace.classList.add('card-face');
        cardFace.innerHTML = `<span class="card-icon">${icon}</span>`;

        const cardBack = document.createElement('div');
        cardBack.classList.add('card-back');

        cardInner.appendChild(cardFace);
        cardInner.appendChild(cardBack);
        card.appendChild(cardInner);
        
        card.addEventListener('click', () => {
            if (flippedCards.length < 2 && !card.classList.contains('flipped')) {
                card.classList.add('flipped');
                flippedCards.push(card);

                if (flippedCards.length === 2) {
                    setTimeout(checkMatch, 1000);
                }
            }
        });
        memoryGrid.appendChild(card);
    });

    function checkMatch() {
        const [card1, card2] = flippedCards;
        if (card1.dataset.icon === card2.dataset.icon) {
            matchedPairs++;
            card1.classList.add('matched');
            card2.classList.add('matched');
            card1.style.pointerEvents = 'none';
            card2.style.pointerEvents = 'none';

            if (matchedPairs === icons.length) {
                setTimeout(() => {
                    alert('Parabéns, você completou o jogo!');
                    continueQuiz();
                }, 500);
            }
        } else {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
        }
        flippedCards = [];
    }
}

// NOVO: Jogo do Labirinto
function startMazeGame() {
    document.getElementById('game-title').textContent = "JOGO DO LABIRINTO";
    const gameContent = document.getElementById('game-content');

    const maze = [
        [1, 1, 1, 1, 1, 1, 1, 1],
        [1, 0, 0, 0, 0, 0, 0, 1],
        [1, 1, 1, 0, 1, 1, 0, 1],
        [1, 0, 1, 0, 1, 0, 0, 1],
        [1, 0, 1, 0, 1, 0, 1, 1],
        [1, 0, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 1, 1, 1, 0, 1],
        [1, 1, 1, 1, 1, 1, 1, 1]
    ];
    
    let playerPos = { row: 1, col: 1 };
    let endPos = { row: 5, col: 6 };
    let gridSize = maze[0].length;
    let timer;

    gameContent.innerHTML = `
        <p>Use as setas do teclado para guiar o ponto amarelo até o ícone de saída.</p>
        <div id="maze-container">
            <div id="maze"></div>
        </div>
        <p id="maze-timer">Tempo: 30s</p>
    `;
    
    const mazeElement = document.getElementById('maze');
    mazeElement.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;
    const timerElement = document.getElementById('maze-timer');

    function drawMaze() {
        mazeElement.innerHTML = '';
        for (let row = 0; row < gridSize; row++) {
            for (let col = 0; col < gridSize; col++) {
                const cell = document.createElement('div');
                cell.classList.add('maze-cell');

                if (maze[row][col] === 1) {
                    cell.classList.add('wall');
                }

                if (row === playerPos.row && col === playerPos.col) {
                    cell.classList.add('player');
                }
                
                if (row === endPos.row && col === endPos.col) {
                    cell.classList.add('end');
                    cell.innerHTML = '🏁';
                }

                mazeElement.appendChild(cell);
            }
        }
    }

    function movePlayer(event) {
        let newPos = { ...playerPos };
        
        switch (event.key) {
            case 'ArrowUp':
                newPos.row--;
                break;
            case 'ArrowDown':
                newPos.row++;
                break;
            case 'ArrowLeft':
                newPos.col--;
                break;
            case 'ArrowRight':
                newPos.col++;
                break;
        }

        if (maze[newPos.row][newPos.col] === 0) {
            playerPos = newPos;
            drawMaze();
            checkWin();
        }
    }

    function checkWin() {
        if (playerPos.row === endPos.row && playerPos.col === endPos.col) {
            clearInterval(timer);
            document.removeEventListener('keydown', movePlayer);
            alert('Parabéns, você completou o labirinto!');
            continueQuiz();
        }
    }

    function startTimer() {
        let timeLeft = 30;
        timerElement.textContent = `Tempo: ${timeLeft}s`;
        timer = setInterval(() => {
            timeLeft--;
            timerElement.textContent = `Tempo: ${timeLeft}s`;
            if (timeLeft <= 0) {
                clearInterval(timer);
                document.removeEventListener('keydown', movePlayer);
                alert('Tempo esgotado! Você não conseguiu completar o labirinto. Tente novamente.');
                restartQuiz();
            }
        }, 1000);
    }
    
    drawMaze();
    startTimer();
    document.addEventListener('keydown', movePlayer);
}

// Jogo 2: Jogo da Forca
function startHangmanGame() {
    document.getElementById('game-title').textContent = "JOGO DA FORCA";
    const gameContent = document.getElementById('game-content');
    
    const words = [
        { word: 'LOGISTICA', hint: 'Organiza a entrega de produtos' },
        { word: 'MARKETING', hint: 'Cria propagandas e campanhas' },
        { word: 'SISTEMAS', hint: 'Desenvolve programas e aplicativos' },
        { word: 'RECURSOS', hint: 'Gerencia pessoas em uma empresa' },
    ];
    
    const selectedWord = words[Math.floor(Math.random() * words.length)];
    const wordToGuess = selectedWord.word;
    let guessedWord = Array(wordToGuess.length).fill('_');
    
    gameContent.innerHTML = `<p>Dica: ${selectedWord.hint}</p>
        <div id="hangman-container">
            <p id="hangman-word">${guessedWord.join(' ')}</p>
            <div id="hangman-keyboard"></div>
        </div>`;
    
    const hangmanWord = document.getElementById('hangman-word');
    const keyboard = document.getElementById('hangman-keyboard');

    for (let i = 65; i <= 90; i++) {
        const letter = String.fromCharCode(i);
        const button = document.createElement('button');
        button.textContent = letter;
        button.classList.add('key-button');
        button.addEventListener('click', () => {
            checkLetter(letter, button);
        });
        keyboard.appendChild(button);
    }
    
    function checkLetter(letter, button) {
        let found = false;
        for (let i = 0; i < wordToGuess.length; i++) {
            if (wordToGuess[i] === letter) {
                guessedWord[i] = letter;
                found = true;
            }
        }
        hangmanWord.textContent = guessedWord.join(' ');
        button.disabled = true;

        if (!found) {
            // Lógica para penalizar o usuário, como diminuir as vidas
            // Não implementado para manter o jogo simples
        }

        if (!guessedWord.includes('_')) {
            alert('Parabéns, você adivinhou a palavra!');
            setTimeout(continueQuiz, 500);
        }
    }
}

// Função que exibe os resultados finais
function showResults() {
    quizSection.classList.remove('active-section');
    quizSection.classList.add('hidden-section');
    gameSection.classList.remove('active-section');
    gameSection.classList.add('hidden-section');
    resultsSection.classList.add('active-section');
    resultsSection.classList.remove('hidden-section');

    const sortedScores = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const top2Courses = sortedScores.slice(0, 2);

    resultsContainer.innerHTML = '';
    top2Courses.forEach(([course, score]) => {
        const resultCard = document.createElement('div');
        resultCard.classList.add('result-card');
        resultCard.innerHTML = `
            <h3>${course}</h3>
            <p>${courseDescriptions[course]}</p>
        `;
        resultsContainer.appendChild(resultCard);
    });

    restartButton.addEventListener('click', () => {
        window.location.reload();
    });
}