export const projects = [
  {
    "name": "NexusCoreERP",
    "description": "ERP web em TypeScript estrito para catálogo, estoque, clientes, pedidos e faturamento em reais. O pedido baixa os saldos e registra as movimentações na mesma transação, e a emissão da fatura pode ser repetida sem duplicar.",
    "links": [
      {
        "href": "/projeto/nexus-core-erp/",
        "label": "Estudo de caso"
      },
      {
        "href": "https://github.com/vinexfg/NexusCoreERP",
        "label": "↗ ver repo"
      }
    ],
    "tags": [
      "TypeScript",
      "Node.js",
      "React",
      "PostgreSQL",
      "SSE",
      "Prometheus"
    ],
    "featured": true,
    "images": [
      {
        "src": "/assets/projetos/nexus-core-erp/nexus-core-erp-painel.webp",
        "alt": "Abertura do NexusCoreERP: partículas formam o nome NexusCore antes do cartão de entrada.",
        "width": 1440,
        "height": 900,
        "caption": "Abertura, login e painel",
        "video": "/assets/projetos/nexus-core-erp/nexus-core-erp-abertura.mp4"
      }
    ]
  },
  {
    "name": "Backup Restore Checker",
    "description": "Restaura backups em um ambiente PostgreSQL isolado e verifica se há registros ausentes. O painel mostra a execução e a duração de cada etapa.",
    "links": [
      {
        "href": "/projeto/backup-restore-checker/",
        "label": "Estudo de caso"
      }
    ],
    "tags": [
      "PostgreSQL",
      "Node.js",
      "PowerShell",
      "React",
      "TypeScript",
      "GitHub Actions"
    ],
    "images": [
      {
        "src": "/assets/projetos/backup-restore-checker/backup-restore-checker-painel.webp",
        "alt": "Backup Restore Checker: código de acesso em vidro líquido e painel com a última execução, taxa de sucesso, execuções por dia e execuções recentes.",
        "width": 1440,
        "height": 900,
        "caption": "Acesso e painel",
        "video": "/assets/projetos/backup-restore-checker/backup-restore-checker-abertura.mp4"
      }
    ]
  },
  {
    "name": "Green Signal",
    "description": "Monitor de disponibilidade e latência de sites e APIs. Um worker em processo separado verifica cada endereço, valida a resposta JSON, abre um incidente após duas falhas seguidas e avisa por e-mail ou Telegram quando o monitor cai e quando volta.",
    "links": [
      {
        "href": "/projeto/green-signal/",
        "label": "Estudo de caso"
      },
      {
        "href": "https://github.com/vinexfg/GreenSigna",
        "label": "↗ ver repo"
      }
    ],
    "tags": [
      "Python",
      "Django",
      "PostgreSQL",
      "Worker",
      "E-mail",
      "Telegram"
    ],
    "images": [
      {
        "src": "/assets/projetos/green-signal/green-signal-painel.webp",
        "alt": "Green Signal: código de acesso por PIN e painel com disponibilidade das últimas checagens, latência, incidentes abertos e monitores.",
        "width": 1440,
        "height": 900,
        "caption": "Acesso e painel",
        "video": "/assets/projetos/green-signal/green-signal-abertura.mp4"
      }
    ]
  },
  {
    "name": "Turiste pelo RN",
    "description": "Projeto freela (sob demanda): portal de turismo do Rio Grande do Norte. Reúne notícias, agenda, destinos, gastronomia e experiências, com busca animada em todo o site, clima de cinco cidades, gostei e comentários moderados, painel de redação e API própria em PHP.",
    "links": [
      {
        "href": "https://turistepelorn.com.br",
        "label": "↗ ver site"
      }
    ],
    "tags": [
      "Freela",
      "React",
      "Vite",
      "TypeScript",
      "PHP",
      "MySQL",
      "PWA"
    ],
    "images": [
      {
        "src": "/assets/projetos/turiste-pelo-rn/turiste-pelo-rn-inicio.webp",
        "alt": "Página inicial do Turiste pelo RN com o título O extraordinário mora aqui, cartão de clima de Pipa e foto aérea de uma praia.",
        "width": 1440,
        "height": 900,
        "caption": "Página inicial",
        "video": "/assets/projetos/turiste-pelo-rn/turiste-pelo-rn-abertura.mp4"
      }
    ]
  },
  {
    "name": "Oficina Aurora",
    "description": "ERP web para a Oficina Aurora, oficina mecânica fictícia. Organiza clientes, veículos, orçamentos e ordens de serviço, com reserva de peças na aprovação e baixa no estoque ao concluir o serviço.",
    "links": [
      {
        "href": "/projeto/erp-oficina/",
        "label": "Estudo de caso"
      }
    ],
    "tags": ["Python", "Django", "SQLite", "Django Templates"],
    "images": [
      {
        "src": "/assets/projetos/erp-oficina/erp-oficina-orcamento.webp",
        "alt": "Orçamento aguardando aprovação com cliente, veículo, itens e resumo financeiro em reais.",
        "width": 1440,
        "height": 900,
        "caption": "Aprovação do orçamento"
      },
      {
        "src": "/assets/projetos/erp-oficina/erp-oficina-estoque.webp",
        "alt": "Estoque de peças com custo, preço e saldos físico, reservado, disponível e mínimo.",
        "width": 1440,
        "height": 900,
        "caption": "Saldos de estoque"
      }
    ]
  },
  {
    "name": "DenteFácil",
    "description": "Sistema full stack de gestão para clínica odontológica com autenticação JWT, controle de usuários, geração de relatórios e deploy no Railway.",
    "links": [
      {
        "href": "/projeto/dentefacil/",
        "label": "Estudo de caso"
      },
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
        "src": "/assets/projetos/dentefacil/dentefacil-gestao.webp",
        "alt": "Painel de gestão do DenteFácil com indicadores de pacientes, consultas do dia e cadastros recentes.",
        "width": 1440,
        "height": 1120,
        "caption": "Painel de gestão"
      }
    ]
  },
  {
    "name": "Biblioteca Floca",
    "description": "Aplicativo desktop em Python/Tkinter para empréstimos de biblioteca: cadastro com máscaras, busca e filtros por status, renovação, importação/exportação de CSV e backups rotacionados. Coberto por 22 testes automatizados.",
    "links": [
      {
        "href": "/projeto/biblioteca-floca/",
        "label": "Estudo de caso"
      },
      {
        "href": "https://github.com/vinexfg/BIBLIOTECA_FLOCA",
        "label": "↗ ver repo"
      }
    ],
    "tags": [
      "Python",
      "Tkinter",
      "CSV",
      "pytest"
    ],
    "images": [
      {
        "src": "/assets/projetos/biblioteca-floca/biblioteca-floca-emprestimos.webp",
        "alt": "Tela da Biblioteca Floca com formulário, busca, filtros e tabela de empréstimos com registros de exemplo.",
        "width": 1180,
        "height": 810,
        "caption": "Empréstimos"
      }
    ]
  },
  {
    "name": "CantinaGO",
    "description": "Sistema full stack de pedidos para cantina escolar desenvolvido em equipe. Clean Architecture com 175 testes unitários, CI/CD via GitHub Actions, notificações em tempo real com SSE e deploy automático no Render + Vercel.",
    "links": [
      {
        "href": "/projeto/cantinago/",
        "label": "Estudo de caso"
      },
      {
        "href": "https://github.com/Rodrygo88/cantina_go",
        "label": "↗ ver no GitHub"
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
    "contribution": "Melhorei a acessibilidade com leitura em voz alta, navegação por teclado e avisos para leitores de tela.",
    "images": [
      {
        "src": "/assets/projetos/cantinago/cantinago-cardapio.webp",
        "alt": "Cardápio do CantinaGO com seleção de cantina, produtos e preços.",
        "width": 760,
        "height": 560,
        "caption": "Cardápio"
      }
    ]
  },
  {
    "name": "Airsoft Ops",
    "description": "Painel full-stack para gestão de equipamentos, compras, estoque e manutenção de airsoft. A versão nuvem usa Supabase com autenticação por e-mail e senha, RLS por operador e transações para compras e baixas; o piloto desktop roda com Electron e PostgreSQL embarcado.",
    "links": [
      {
        "href": "/projeto/airsoft-ops/",
        "label": "Estudo de caso"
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
        "src": "/assets/projetos/airsoft-ops/machine-airsoft-estoque.webp",
        "alt": "Tela de peças e estoque com saldos, quantidades mínimas e indicação de estoque baixo.",
        "width": 1280,
        "height": 850,
        "caption": "Estoque"
      },
      {
        "src": "/assets/projetos/airsoft-ops/machine-airsoft-manutencoes.webp",
        "alt": "Tela de ordens de manutenção com responsáveis, status e custos das peças.",
        "width": 1280,
        "height": 850,
        "caption": "Ordens de manutenção"
      }
    ]
  }
];
