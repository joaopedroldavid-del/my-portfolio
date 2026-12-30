import { Translated } from './content.model';
import { UiIcon } from './ui-icon';

export interface SearchResult {
  icon: UiIcon;
  title: Translated;
  text: Translated;
  tag: string;
}

export interface SearchScenario {
  id: string;
  question: Translated;
  found: Translated;
  results: readonly SearchResult[];
}

export const SEARCH_SCENARIOS: readonly SearchScenario[] = [
  {
    id: 'ecommerce',
    question: { pt: 'Você já fez um e-commerce?', en: 'Have you built an e-commerce?' },
    found: {
      pt: 'Encontrei 3 destaques da loja que construí',
      en: 'Found 3 highlights from the store I built',
    },
    results: [
      {
        icon: 'window',
        title: { pt: 'Loja em produção', en: 'Store in production' },
        text: {
          pt: 'Ita Calçados, da arquitetura ao lançamento',
          en: 'Ita Calçados, from architecture to launch',
        },
        tag: 'FastAPI',
      },
      {
        icon: 'shield-check',
        title: { pt: 'Checkout sem cobrança dupla', en: 'Checkout without double charges' },
        text: {
          pt: 'Pix, cartão parcelado e antifraude',
          en: 'Pix, card installments and antifraud',
        },
        tag: 'AppMax',
      },
      {
        icon: 'browser-check',
        title: { pt: 'Backend testado', en: 'Tested backend' },
        text: { pt: 'Cerca de 95% de cobertura', en: 'About 95% coverage' },
        tag: 'Pytest',
      },
    ],
  },
  {
    id: 'ai',
    question: { pt: 'Onde você usa IA?', en: 'Where do you use AI?' },
    found: { pt: 'Encontrei 3 usos de IA no meu trabalho', en: 'Found 3 places where I use AI' },
    results: [
      {
        icon: 'cloud-sun',
        title: { pt: 'Estimativa de clima', en: 'Weather estimates' },
        text: { pt: 'O código calcula, a IA redige', en: 'Code calculates, AI writes' },
        tag: 'LangChain',
      },
      {
        icon: 'file',
        title: { pt: 'Planejamento e revisão', en: 'Planning and review' },
        text: { pt: 'Desenvolvimento guiado por especificação', en: 'Spec-driven development' },
        tag: 'Claude Code',
      },
      {
        icon: 'chat',
        title: { pt: 'Avaliação de conversas', en: 'Conversation testing' },
        text: { pt: 'Personas e cenários predefinidos', en: 'Predefined personas and scenarios' },
        tag: 'QA',
      },
    ],
  },
  {
    id: 'path',
    question: { pt: 'Como você chegou ao código?', en: 'How did you get into code?' },
    found: {
      pt: 'Encontrei 3 etapas, da operação ao código',
      en: 'Found 3 steps, from operations to code',
    },
    results: [
      {
        icon: 'route',
        title: { pt: 'Estágio em transportes', en: 'Transport internship' },
        text: { pt: 'A operação vista por dentro', en: 'Operations seen from the inside' },
        tag: '2022',
      },
      {
        icon: 'chart',
        title: { pt: 'Análise de dados', en: 'Data analysis' },
        text: { pt: 'Automações em Python e SQL', en: 'Automations in Python and SQL' },
        tag: '2023',
      },
      {
        icon: 'code',
        title: { pt: 'Desenvolvimento full-stack', en: 'Full-stack development' },
        text: { pt: 'Java, Angular e integrações', en: 'Java, Angular and integrations' },
        tag: '2025',
      },
    ],
  },
];
