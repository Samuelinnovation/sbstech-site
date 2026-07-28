import { Service, Differential, Project } from "./types";

export const SERVICES: Service[] = [
  {
    id: "sistemas",
    title: "Desenvolvimento de Sistemas",
    description: "Sistemas web sob medida robustos, escaláveis e focados em otimizar as operações do seu negócio de ponta a ponta.",
    iconName: "Cpu",
    features: ["CRMs e ERPs Personalizados", "Plataformas SaaS e Web Apps", "Painéis Administrativos Completos", "Arquiteturas na Nuvem de Alta Performance"],
  },
  {
    id: "sites",
    title: "Sites e Landing Pages",
    description: "Criação de páginas institucionais e landing pages de altíssima conversão, com design premium, velocidade incrível e otimizadas para SEO.",
    iconName: "Layout",
    features: ["Design Exclusivo e Responsivo", "Otimização de Velocidade (Core Web Vitals)", "Integração de Pixels e Analytics", "Foco Total em Conversão de Leads"],
  },
  {
    id: "automacoes",
    title: "Automações e Integrações",
    description: "Elimine tarefas manuais repetitivas interligando seus sistemas favoritos, otimizando seus processos de vendas, marketing e finanças.",
    iconName: "Shuffle",
    features: ["Integrações de APIs Complexas", "Automação de WhatsApp e E-mail", "Sincronização de Dados entre Apps", "Robôs e Web Scrapers Sob Medida"],
  },
  {
    id: "dashboards",
    title: "Dashboards e BI",
    description: "Transforme dados brutos em decisões inteligentes com painéis de Business Intelligence interativos e de fácil compreensão.",
    iconName: "BarChart3",
    features: ["Gráficos e Indicadores em Tempo Real", "Conexão com Banco de Dados e Planilhas", "Fácil Visualização de KPIs Críticos", "Filtros Avançados e Exportação"],
  },
  {
    id: "suporte",
    title: "Suporte e Manutenção",
    description: "Garantia de que sua aplicação estará sempre no ar, atualizada, segura e evoluindo junto com as necessidades da sua empresa.",
    iconName: "ShieldCheck",
    features: ["Monitoramento e Backups Automáticos", "Correção de Bugs e Updates de Segurança", "Otimização de Custos de Hospedagem", "Suporte Técnico Ágil e Dedicado"],
  },
];

export const DIFFERENTIALS: Differential[] = [
  {
    id: "solucoes-personalizadas",
    title: "Soluções Personalizadas",
    description: "Não acreditamos em soluções prontas de prateleira. Analisamos profundamente seu negócio para criar um software desenhado para as suas dores.",
    iconName: "Settings2",
  },
  {
    id: "tecnologia-moderna",
    title: "Tecnologia Moderna",
    description: "Trabalhamos com os frameworks e ferramentas mais modernos do mercado, garantindo velocidade extrema, segurança impecável e facilidade de escala.",
    iconName: "Zap",
  },
  {
    id: "atendimento-humanizado",
    title: "Atendimento Humanizado",
    description: "Comunicação clara, transparente e direta ao ponto, sem termos técnicos confusos. Você acompanha cada etapa do projeto de forma próxima.",
    iconName: "Users",
  },
  {
    id: "suporte-continuo",
    title: "Suporte Contínuo",
    description: "Nosso trabalho não termina com o código entregue. Nós evoluímos a sua plataforma conforme a sua empresa cresce, garantindo suporte sempre.",
    iconName: "LifeBuoy",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "sistema-caixa",
    title: "Sistema de Caixa (PDV)",
    category: "Desenvolvimento de Sistemas",
    description: "Um ponto de venda (PDV) de alta performance que funciona offline, com sincronização automática na nuvem, controle de estoque em lote e fechamento de caixa simplificado.",
    tags: ["React", "Node.js", "IndexedDB", "PostgreSQL"],
    features: ["Vendas em menos de 3 segundos", "Relatórios financeiros interativos", "Gestão de estoque inteligente", "Controle de permissões por operador"],
    accentColor: "blue",
  },
  {
    id: "barberpro",
    title: "BarberPro",
    category: "Sites e Landing Pages",
    description: "Um ecossistema completo para barbearias premium. Inclui landing page institucional, agendamento de consultas com profissionais em tempo real e painel de controle de comissões.",
    tags: ["Next.js", "Tailwind CSS", "TypeScript", "WhatsApp API"],
    features: ["Agendamento de horários interativo", "Lembretes automáticos via WhatsApp", "Painel financeiro do profissional", "Histórico completo dos clientes"],
    accentColor: "indigo",
  },
  {
    id: "sistema-psicologos",
    title: "Sistema para Psicólogos",
    category: "Desenvolvimento de Sistemas",
    description: "Plataforma SaaS para gestão de clínicas psicológicas, projetada com foco absoluto em segurança, prontuário criptografado, faturamento simplificado e controle de convênios.",
    tags: ["React", "Firebase Auth", "Firestore Criptografado", "Tailwind"],
    features: ["Prontuários eletrônicos seguros", "Agenda integrada com Google Calendar", "Módulo financeiro e emissão de recibos", "Sessões e anotações privadas"],
    accentColor: "emerald",
  },
];

export const COMPANY_CONTACT = {
  name: "SBS Tech",
  whatsapp: "5524998410840",
  whatsappFormatted: "(24) 99841-0840",
  instagram: "sbstech.tech",
  email: "suporte@sbstech.tech",
  website: "sbstech.tech",
};
