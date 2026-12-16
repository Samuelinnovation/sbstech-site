import { Service, Offer, Step, Project } from "./types";

// Regra da casa: só entra aqui o que existe e pode ser demonstrado.
// Nada de cliente, número, certificação ou recurso que não dê para provar.

export const SERVICES: Service[] = [
  {
    id: "sites",
    title: "Sites e landing pages",
    description: "Página própria para apresentar o negócio, aparecer na busca e levar o cliente direto para o seu WhatsApp.",
    iconName: "Layout",
    features: ["Pensado primeiro para o celular", "Botão de WhatsApp com mensagem pronta", "Configuração básica para o Google", "Seu domínio, no seu nome"],
  },
  {
    id: "cardapio",
    title: "Cardápio digital",
    description: "O cliente escolhe os itens, vê o total e o pedido chega escrito no seu WhatsApp. A SBS Tech não cobra comissão por pedido.",
    iconName: "UtensilsCrossed",
    features: ["Categorias, fotos e preços", "Pedido montado pelo cliente", "Entrega ou retirada", "Um link para bio, status e QR Code"],
  },
  {
    id: "sistemas",
    title: "Sistemas de caixa e gestão",
    description: "Controle de vendas, caixa e produtos para pequenos comércios, com operação pelo teclado e impressão de cupom.",
    iconName: "Cpu",
    features: ["Registro de vendas e fechamento de caixa", "Cadastro e pesquisa de produtos", "Impressora térmica ESC/POS", "Painel com o resumo das vendas"],
  },
  {
    id: "automacoes",
    title: "Automações e painéis",
    description: "Tarefas repetitivas e planilhas soltas viram um processo organizado, com os números em um lugar só.",
    iconName: "Shuffle",
    features: ["Integração entre ferramentas", "Relatórios automáticos", "Painéis a partir de planilhas", "Escopo definido depois do diagnóstico"],
  },
  {
    id: "suporte",
    title: "Suporte e manutenção",
    description: "Alguém para atualizar textos, fotos e preços e resolver problemas depois que o projeto está no ar.",
    iconName: "ShieldCheck",
    features: ["Alterações de conteúdo", "Correções e atualizações", "Cópia de segurança", "Contato direto com quem desenvolveu"],
  },
];

export const OFFERS: Offer[] = [
  {
    id: "cardapio",
    title: "Cardápio digital",
    audience: "Para salgados, doces, marmitas e delivery",
    startingAt: "R$ 390",
    includes: ["Cardápio com categorias, fotos e preços", "Pedido enviado pronto para o WhatsApp", "Arte de QR Code para balcão e embalagem"],
    demoUrl: "/demo/cardapio/",
  },
  {
    id: "landing",
    title: "Landing page",
    audience: "Para divulgar um serviço ou campanha",
    startingAt: "R$ 490",
    includes: ["Uma página com foco em um objetivo", "Botão de WhatsApp com mensagem pronta", "Configuração básica para o Google"],
  },
  {
    id: "sites",
    title: "Site institucional",
    audience: "Para apresentar a empresa completa",
    startingAt: "R$ 790",
    includes: ["Seções de serviços, sobre e contato", "Mapa, horários e redes sociais", "Configuração básica para o Google"],
  },
];

export const STEPS: Step[] = [
  { id: "conversa", title: "Conversa curta", description: "Você conta como atende hoje e o que precisa resolver. Sem compromisso.", iconName: "MessagesSquare" },
  { id: "proposta", title: "Proposta por escrito", description: "O que está incluído, o que não está, o preço e o prazo. Tudo antes de começar.", iconName: "FileText" },
  { id: "criacao", title: "Criação com prévia", description: "Você acompanha por um link de teste e pede os ajustes combinados.", iconName: "MonitorSmartphone" },
  { id: "entrega", title: "Publicação", description: "Com a sua aprovação, vai ao ar. Você recebe os acessos e as orientações de uso.", iconName: "Rocket" },
];

export const PROJECTS: Project[] = [
  {
    id: "cardapio-demo",
    kind: "Demonstração",
    title: "Cardápio digital com pedido no WhatsApp",
    description: "Monte um pedido de teste e veja como ele chega para a loja. O negócio mostrado é fictício.",
    image: "/projetos/cardapio-demo.jpg",
    imageAlt: "Tela de demonstração do cardápio digital com itens, preços e resumo do pedido",
    tags: ["Cardápio", "Pedido no WhatsApp", "Celular"],
    link: { href: "/demo/cardapio/", label: "Testar a demonstração" },
  },
  {
    id: "sistema-hortifruti",
    kind: "Sistema próprio",
    title: "Caixa para hortifruti",
    description: "Venda por peso ou unidade, operação pelo teclado, histórico, cupom e painel de vendas para o dono.",
    image: "/projetos/hortifruti-gestao.jpg",
    imageAlt: "Painel de gestão do sistema para hortifruti",
    tags: ["Python", "SQLite", "Impressão térmica"],
  },
  {
    id: "sistema-padaria",
    kind: "Sistema próprio",
    title: "Caixa para padaria",
    description: "Registro de vendas, controle e fechamento de caixa, histórico, impressão de cupom e abertura de gaveta.",
    image: "/projetos/padaria-venda.jpg",
    imageAlt: "Tela de venda do sistema para padaria",
    tags: ["Python", "SQLite", "Impressão térmica"],
  },
];

export const COMPANY_CONTACT = {
  name: "SBS Tech",
  whatsapp: "5524998410840",
  whatsappFormatted: "(24) 99841-0840",
  instagram: "sbstech__",
  email: "suporte@sbstech.tech",
  website: "www.sbstech.tech",
};
