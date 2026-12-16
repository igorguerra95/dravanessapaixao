import type {
  MetricItem,
  QualificationItem,
  ServiceCategory,
  ServiceItem,
  TestimonialItem,
} from '../types';

export const CLINIC_CONTACT = {
  doctorName: 'Dra. Vanessa Paixão',
  specialtyLine:
    'Odontologia Cirúrgica, Reabilitação Oral, Harmonização Orofacial e Otoplastia',
  croBadge: 'CRO Ativo · Implantodontia, Próteses, HOF e Otoplastia',
  address: 'SEU ENDEREÇO AQUI',
  phoneDisplay: '(00) 00000-0000',
  phoneHref: 'tel:+5500000000000',
  whatsappHref:
    'https://wa.me/5500000000000?text=Ol%C3%A1%2C%20gostaria%20de%20entrar%20em%20contato%20para%20agendar%20uma%20avalia%C3%A7%C3%A3o%20com%20a%20Dra.%20Vanessa%20Paix%C3%A3o.',
  hours: 'Não informado',
};

export const HERO_METRICS: MetricItem[] = [
  {
    value: 12,
    prefix: '+',
    label: 'Anos de Prática Clínica',
    context: 'Atuação contínua em reabilitação e cirurgia oral',
  },
  {
    value: 3800,
    prefix: '+',
    label: 'Procedimentos Realizados',
    context: 'Implantes, próteses e intervenções orofaciais',
  },
  {
    value: 99.2,
    decimals: 1,
    suffix: '%',
    label: 'Índice de Osseointegração',
    context: 'Protocolos guiados com biomateriais certificados',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Planejamento Digital 3D',
    context: 'Previsibilidade anatômica antes da intervenção',
  },
];

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'todas', label: 'Todas as Especialidades' },
  { id: 'implantes-cirurgias', label: 'Implantes e Cirurgias' },
  { id: 'proteses-estetica', label: 'Próteses e Estética' },
  { id: 'harmonizacao-prevencao', label: 'Harmonização e Prevenção' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'implantes-dentarios',
    number: '01',
    title: 'Implantes Dentários Guiados',
    category: 'implantes-cirurgias',
    categoryLabel: 'Implantodontia',
    summary:
      'Reposição unitária, parcial ou total de elementos dentários com cirurgia computadorizada minimamente invasiva e alta previsibilidade.',
    clinicalDetail:
      'Planejamento tomográfico 3D com guias cirúrgicos personalizados, possibilitando carga imediata em casos selecionados e recuperação acelerada.',
    indication: 'Perdas dentárias · Reabilitação de arcada · Estabilidade mastigatória',
    featured: true,
    iconName: 'scan',
  },
  {
    id: 'proteses-dentarias',
    number: '02',
    title: 'Próteses Dentárias de Alta Estética',
    category: 'proteses-estetica',
    categoryLabel: 'Reabilitação Protética',
    summary:
      'Coroas em cerâmica pura, protocolos sobre implantes e reabilitações oclusais desenhadas para reproduzir textura, translucidez e função natural.',
    clinicalDetail:
      'Escaneamento intraoral de precisão micrométrica para adaptação marginal rigorosa e conforto fonético e mastigatório.',
    indication: 'Coroas cerâmicas · Protocolos fixos · Reconstrução oclusal',
    featured: true,
    iconName: 'layers',
  },
  {
    id: 'harmonizacao-orofacial',
    number: '03',
    title: 'Harmonização Orofacial',
    category: 'harmonizacao-prevencao',
    categoryLabel: 'Equilíbrio Facial',
    summary:
      'Intervenções sutis que integram o sorriso às proporções faciais, preservando a mímica e a naturalidade anatômica do paciente.',
    clinicalDetail:
      'Aplicação criteriosa de toxina botulínica terapêutica e estética, bioestimuladores de colágeno e preenchimentos estruturais com ácido hialurônico.',
    indication: 'Bruxismo e tensão muscular · Contorno facial · Sorriso gengival',
    iconName: 'sparkles',
  },
  {
    id: 'cirurgias-complexidade',
    number: '04',
    title: 'Cirurgias de Alta e Baixa Complexidade',
    category: 'implantes-cirurgias',
    categoryLabel: 'Cirurgia Oral',
    summary:
      'Condução cirúrgica segura desde extrações simples até remoção de terceiros molares inclusos, enxertos ósseos e cirurgias periodontais.',
    clinicalDetail:
      'Protocolo rigoroso de biossegurança, controle anestésico avançado e acompanhamento pós-operatório estruturado.',
    indication: 'Sisos inclusos · Enxertia óssea · Cirurgias pré-protéticas',
    iconName: 'shield',
  },
  {
    id: 'ortodontia-invisivel',
    number: '05',
    title: 'Ortodontia Invisível',
    category: 'harmonizacao-prevencao',
    categoryLabel: 'Alinhadores Digitais',
    summary:
      'Alinhamento dentário discreto e confortável com placas transparentes removíveis, desenvolvido a partir de simulação digital do movimento dentário.',
    clinicalDetail:
      'Previsão de etapas clínicas antes do início do tratamento, facilitando a higienização diária e reduzindo intercorrências.',
    indication: 'Apinhamentos · Diastemas · Correção oclusal discreta',
    iconName: 'align',
  },
  {
    id: 'clareamento-limpeza',
    number: '06',
    title: 'Clareamento Dental e Profilaxia Clínica',
    category: 'proteses-estetica',
    categoryLabel: 'Estética e Manutenção',
    summary:
      'Protocolos clareadores supervisionados com agentes dessensibilizantes e profilaxia ultrassônica para preservação contínua da saúde periodontal.',
    clinicalDetail:
      'Remoção criteriosa de biofilme e cálculo subgengival associada à manutenção da tonalidade natural do esmalte sem agressão dentinária.',
    indication: 'Manutenção semestral · Clareamento supervisionado · Saúde gengival',
    iconName: 'sun',
  },
  {
    id: 'otoplastia',
    number: '07',
    title: 'Otoplastia Estética e Funcional',
    category: 'implantes-cirurgias',
    categoryLabel: 'Estética Facial e Cirurgia',
    summary:
      'Procedimento corretivo de precisão para reposicionamento, simetria e remodelagem das orelhas, promovendo equilíbrio harmônico ao contorno facial.',
    clinicalDetail:
      'Realizada com técnica ambulatorial minimamente invasiva sob anestesia local, suturas internas discretas e acompanhamento pós-operatório individualizado.',
    indication: 'Orelhas proeminentes · Assimetrias auriculares · Contorno facial harmônico',
    iconName: 'ear',
  },
];

export const QUALIFICATIONS: QualificationItem[] = [
  {
    title: 'Formação Acadêmica Sólida',
    detail:
      'Graduação em Odontologia com aperfeiçoamento contínuo em reabilitação oral complexa, implantodontia guiada e cirurgia bucomaxilofacial ambulatorial.',
  },
  {
    title: 'Especialização em Implantodontia e Prótese',
    detail:
      'Domínio integrado entre fase cirúrgica e confecção protética, garantindo alinhamento funcional entre implantes, gengiva e estética dental.',
  },
  {
    title: 'Capacitação em Harmonização Orofacial',
    detail:
      'Abordagem anatômica conservadora voltada à saúde muscular, alívio de disfunções e equilíbrio estético do terço inferior da face.',
  },
  {
    title: 'Biossegurança e Diagnóstico Digital',
    detail:
      'Planejamento apoiado em tomografia computadorizada, escaneamento digital e esterilização hospitalar em todas as etapas clínicas.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'dep-1',
    patientName: 'Maria Clara Albuquerque',
    procedure: 'Implante Dentário Guiado e Coroa Cerâmica',
    outcome: 'Reabilitação unitária sem dor pós-operatória',
    quote:
      'Recebi explicações detalhadas sobre cada etapa da tomografia ao implante final. A cirurgia foi serena e o dente definitivo ficou idêntico aos meus dentes naturais.',
  },
  {
    id: 'dep-2',
    patientName: 'Roberto Henrique Vasconcelos',
    procedure: 'Prótese Protocolo sobre Implantes',
    outcome: 'Restabelecimento da função mastigatória completa',
    quote:
      'Após anos utilizando prótese removível instável, recuperei a segurança ao falar e me alimentar. O cuidado técnico da Dra. Vanessa fez toda a diferença.',
  },
  {
    id: 'dep-3',
    patientName: 'Fernanda Mendes Tavares',
    procedure: 'Harmonização Orofacial e Clareamento',
    outcome: 'Alívio do apertamento e suavização natural',
    quote:
      'Buscava controle para o bruxismo sem perder a naturalidade das expressões. O planejamento foi extremamente criterioso, ético e com acompanhamento próximo.',
  },
];
