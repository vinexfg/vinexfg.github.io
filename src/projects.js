export const projects = [
  {
    "name": "Backup Restore Checker",
    "description": "Restaura backups em um ambiente PostgreSQL isolado e verifica se há registros ausentes. O painel mostra a execução e a duração de cada etapa.",
    "links": [],
    "tags": [
      "PostgreSQL",
      "Node.js",
      "PowerShell",
      "React",
      "TypeScript",
      "GitHub Actions"
    ],
    "featured": true,
    "images": [
      {
        "src": "/assets/backup-restore-checker-painel.webp",
        "alt": "Painel de testes de restauração com dados fictícios: cartão de novo teste, taxa de aprovação e duração média por etapa.",
        "width": 1440,
        "height": 900,
        "caption": "Painel de restauração com dados fictícios"
      },
      {
        "src": "/assets/backup-restore-checker.webp",
        "alt": "Diagrama com três etapas: backup do PostgreSQL, restauração em ambiente isolado e verificação de registros ausentes.",
        "width": 1200,
        "height": 675,
        "caption": "Fluxo de restauração e verificação"
      }
    ]
  },
  {
    "name": "DenteFácil",
    "description": "Sistema full stack de gestão para clínica odontológica com autenticação JWT, controle de usuários, geração de relatórios e deploy no Railway.",
    "links": [
      {
        "href": "https://github.com/vinexfg/fabs",
        "label": "↗ ver repo"
      }
    ],
    "tags": [
      "React",
      "Node.js",
      "Express",
      "JWT",
      "Tailwind CSS",
      "Vite",
      "Railway"
    ],
    "images": [
      {
        "src": "/assets/dentefacil-gestao.webp",
        "alt": "Painel de gestão do DenteFácil com indicadores de pacientes, consultas do dia e cadastros recentes de exemplo.",
        "width": 1440,
        "height": 1120,
        "caption": "Painel de gestão com dados fictícios"
      }
    ]
  },
  {
    "name": "BIBLIOTECA_FLOCA",
    "description": "Sistema de gerenciamento de biblioteca desenvolvido em Python com cadastro, busca e controle de acervo.",
    "links": [
      {
        "href": "https://github.com/vinexfg/BIBLIOTECA_FLOCA",
        "label": "↗ ver repo"
      }
    ],
    "tags": [
      "Python",
      "CRUD",
      "Sistema"
    ],
    "images": [
      {
        "src": "/assets/biblioteca-floca-emprestimos.webp",
        "alt": "Tela da Biblioteca Floca com formulário, busca, filtros e tabela de empréstimos preenchida com quatro registros fictícios.",
        "width": 1180,
        "height": 810,
        "caption": "Empréstimos com dados fictícios"
      }
    ]
  },
  {
    "name": "CantinaGO",
    "description": "Sistema full stack de pedidos para cantina escolar desenvolvido em equipe. Clean Architecture com 175 testes unitários, CI/CD via GitHub Actions, notificações em tempo real com SSE e deploy automático no Render + Vercel.",
    "links": [
      {
        "href": "https://github.com/Rodrygo88/cantina_go",
        "label": "Ver no GitHub"
      }
    ],
    "tags": [
      "Node.js",
      "Express",
      "PostgreSQL",
      "React 19",
      "Vite",
      "JWT",
      "Vitest",
      "GitHub Actions",
      "CI/CD",
      "SSE"
    ],
    "result": "30,2% de aumento na velocidade de atendimento",
    "images": [
      {
        "src": "/assets/cantinago-cardapio.webp",
        "alt": "Cardápio do CantinaGO com seleção de cantina, produtos e preços de exemplo.",
        "width": 760,
        "height": 560,
        "caption": "Cardápio do CantinaGO com dados fictícios"
      }
    ]
  },
  {
    "name": "Airsoft Ops",
    "description": "Painel full-stack para gestão de equipamentos, compras, estoque e manutenção de airsoft. A versão nuvem usa Supabase com autenticação por e-mail e senha, RLS por operador e transações para compras e baixas; o piloto desktop roda com Electron e PostgreSQL embarcado.",
    "links": [
      {
        "href": "https://github.com/vinexfg/machineAirsoft.git",
        "label": "Ver no GitHub"
      },
      {
        "href": "https://vinexfg.github.io/machineAirsoft/",
        "label": "Ver demo"
      }
    ],
    "tags": [
      "Node.js",
      "Supabase",
      "RLS",
      "PostgreSQL",
      "Electron",
      "Vite"
    ],
    "images": [
      {
        "src": "/assets/machine-airsoft-estoque.webp",
        "alt": "Tela de peças e estoque com saldos, quantidades mínimas e indicação de estoque baixo.",
        "width": 1280,
        "height": 850,
        "caption": "Estoque"
      },
      {
        "src": "/assets/machine-airsoft-manutencoes.webp",
        "alt": "Tela de ordens de manutenção com responsáveis, status e custos das peças.",
        "width": 1280,
        "height": 850,
        "caption": "Ordens de manutenção"
      }
    ]
  }
];
