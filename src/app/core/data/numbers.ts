import { Translated } from './content.model';
import { UiIcon } from './ui-icon';

export interface Metric {
  id: string;
  value: number;
  suffix?: string;
  icon: UiIcon;
  tag: Translated;
  label: Translated;
}

export const METRICS: readonly Metric[] = [
  {
    id: 'messaging',
    value: 1000,
    suffix: '+',
    icon: 'chat',
    tag: { pt: 'Mensageria', en: 'Messaging' },
    label: {
      pt: 'clientes alcançados por dia',
      en: 'customers reached per day',
    },
  },
  {
    id: 'erp',
    value: 2000,
    suffix: '+',
    icon: 'users',
    tag: { pt: 'ERP', en: 'ERP' },
    label: {
      pt: 'funcionários atendidos pelo sistema',
      en: 'employees served by the system',
    },
  },
  {
    id: 'tms',
    value: 800,
    suffix: '+',
    icon: 'route',
    tag: { pt: 'TMS', en: 'TMS' },
    label: {
      pt: 'pedidos integrados e rastreados por dia',
      en: 'orders integrated and tracked per day',
    },
  },
  {
    id: 'experience',
    value: 4,
    suffix: '+',
    icon: 'trending-up',
    tag: { pt: 'Desde 2022', en: 'Since 2022' },
    label: {
      pt: 'anos de experiência em tecnologia, sendo 2 como desenvolvedor de software',
      en: 'years of experience in technology, including 2 as a software developer',
    },
  },
];
