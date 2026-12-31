export const projects = [
  {
    "name": "NexusCoreERP",
    "description": "Reúne catálogo, estoque, clientes, pedidos e faturamento em um só painel. Cada pedido baixa o estoque e registra a movimentação no mesmo instante, sem saldo divergente. A fatura pode ser emitida de novo sem duplicar cobrança. É parte de um ecossistema: o Green Signal acompanha sua saúde e suas métricas, e os cenários de banco que ele gera alimentam os testes de restauração do Backup Restore Checker.",
    "result": "1 fatura por pedido · até 16 conexões ao vivo",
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
    "description": "Mostra se um backup realmente volta. Restaura a cópia em um ambiente separado, sem tocar no banco em uso, e aponta registros ausentes. O painel exibe cada etapa e seu tempo, para a equipe confiar na cópia antes de precisar dela.",
    "result": "3 etapas cronometradas, sem tocar no banco real",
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
    "description": "Avisa quando um site ou API cai, antes que o cliente perceba. Exige duas falhas seguidas para abrir um incidente e evitar alarme falso. O alerta chega por e-mail ou Telegram quando o serviço cai e quando volta ao ar.",
    "result": "Incidente só depois de 2 falhas seguidas",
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
    "description": "Portal de turismo do Rio Grande do Norte que reúne notícias, agenda, destinos, gastronomia e experiências. O visitante planeja a viagem, consulta o clima de cinco cidades e salva o que gostou. A redação publica e modera conteúdo pelo próprio painel.",
    "result": "Clima de 5 cidades em um só portal",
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
    "description": "Organiza o dia a dia de uma oficina mecânica: clientes, veículos, orçamentos e ordens de serviço. O orçamento aprovado reserva as peças, e a conclusão do serviço dá baixa no estoque. Assim a oficina não promete peça que não tem.",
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
    "description": "Reúne pacientes, consultas e relatórios de uma clínica odontológica em um só sistema. Cada usuário acessa só o que lhe cabe, e a equipe vê no painel os pacientes, as consultas do dia e os cadastros recentes.",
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
    "description": "Controla os empréstimos de uma biblioteca em uma tela só: cadastro, busca, renovação e filtros por status. Exporta e importa listas e mantém cópias de segurança rotacionadas, para o acervo nunca se perder. Os fluxos principais são cobertos por testes automatizados.",
    "result": "22 testes automatizados",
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
    "description": "Agiliza os pedidos da cantina escolar. O aluno faz o pedido pelo celular e a cozinha recebe na hora, sem fila nem papel. O pedido avança em tempo real e os avisos atendem leitores de tela; a equipe acompanha cada pedido até ficar pronto.",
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
    "description": "Controla equipamentos, compras, estoque e manutenção de airsoft em um só lugar. Cada operador vê e altera só o que é seu, e as compras e baixas de estoque não deixam saldo errado. Funciona na nuvem ou no desktop, com banco local.",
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
