import type {
  ArticleItem,
  MetricItem,
  QualificationItem,
  ServiceCategory,
  ServiceItem,
  TestimonialItem,
} from '../types';

export const CLINIC_CONTACT = {
  doctorName: 'Dra. Vanessa Paixão',
  specialtyLine:
    'Odontologia Cirúrgica, Reabilitação Oral, Harmonização Orofacial e Otomodelação',
  croBadge: 'CRO Ativo · Implantodontia, Próteses, HOF e Otomodelação',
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
    id: 'otomodelacao',
    number: '07',
    title: 'Otomodelação Estética',
    category: 'implantes-cirurgias',
    categoryLabel: 'Estética Facial e Remodelagem',
    summary:
      'Técnica minimamente invasiva para reposicionamento, simetria e remodelagem das orelhas sem cortes cirúrgicos extensos, promovendo equilíbrio harmônico à face.',
    clinicalDetail:
      'Realizada em consultório sob anestesia local com pontos internos de sustentação discretos, retorno breve às atividades e acompanhamento individualizado.',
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

export const DEFAULT_ARTICLES: ArticleItem[] = [
  {
    id: 'art-proteses-ceramicas-oclusao',
    title: 'Próteses em Cerâmica Pura e Estabilidade Oclusal a Longo Prazo',
    category: 'Prótese Dentária',
    summary:
      'A escolha adequada entre dissilicato de lítio e zircônia garante resistência mastigatória, adaptação gengival saudável e mimetismo óptico do esmalte.',
    content:
      'Uma reabilitação protética bem-sucedida exige muito mais do que cor agradável: demanda equilíbrio oclusal, vedamento marginal preciso e compatibilidade biológica com os tecidos periodontais ou peri-implantares.\n\nAs cerâmicas livres de metal — como o dissilicato de lítio e a zircônia multicamadas — oferecem propriedades ópticas que reproduzem a fluorescência e a opalescência do dente natural, aliadas a elevada resistência à fratura.\n\nCom o auxílio do fluxo digital por escaneamento intraoral, alcançamos coroas e protocolos fixos com ajuste confortável, preservando a longevidade das articulações temporomandibulares.',
    readTime: '4 min de leitura',
    publishedAt: '2026-12-06T09:15:00.000Z',
    updatedAt: '2026-12-06T09:15:00.000Z',
    author: 'Dra. Vanessa Paixão',
  },
  {
    id: 'art-harmonizacao-orofacial-anatomia',
    title: 'Harmonização Orofacial Conservadora: Equilíbrio sem Exageros',
    category: 'Harmonização Orofacial',
    summary:
      'Entenda por que o respeito às proporções anatômicas individuais é fundamental para alcançar rejuvenescimento facial natural e conforto funcional.',
    content:
      'A harmonização orofacial nasceu da compreensão de que o sorriso não existe isolado do restante da face. Lábios, musculatura mastigatória, suporte malar e contorno mandibular atuam em conjunto na expressão e na função oral.\n\nProtocolos atuais priorizam intervenções graduais e reversíveis, utilizando bioestimuladores de colágeno, ácido hialurônico de reologia específica e toxina botulínica tanto para fins estéticos quanto terapêuticos — como no controle do bruxismo e da hipertrofia massetérica.\n\nO critério clínico mais importante continua sendo a moderação: preservar a identidade facial do paciente, evitando volumes artificiais e garantindo naturalidade em repouso e em movimento.',
    readTime: '5 min de leitura',
    publishedAt: '2026-11-28T14:30:00.000Z',
    updatedAt: '2026-11-28T14:30:00.000Z',
    author: 'Dra. Vanessa Paixão',
  },
  {
    id: 'art-implante-guiado-3d',
    title: 'Cirurgia Guiada por Computador: O Novo Padrão em Implantodontia',
    category: 'Implantodontia',
    summary:
      'Como o planejamento tomográfico 3D elimina incisões extensas, aumenta a precisão do posicionamento do implante e favorece uma recuperação mais serena.',
    content:
      'A evolução da implantodontia contemporânea permitiu substituir abordagens cirúrgicas exploratórias por protocolos digitais altamente previsíveis. Antes mesmo de o paciente entrar em sala operatória, exames de tomografia computadorizada de feixe cônico e escaneamento intraoral são sobrepostos em ambiente tridimensional.\n\nA partir dessa fusão digital, desenha-se um guia cirúrgico personalizado que transfere com precisão milimétrica a angulação, a profundidade e a posição ideal de cada implante, respeitando estruturas anatômicas nobres e o volume ósseo disponível.\n\nNa prática clínica, o benefício direto traduz-se em cirurgias menos invasivas, menor edema pós-operatório e possibilidade de reabilitação protética com carga imediata em casos criteriosamente selecionados.',
    readTime: '4 min de leitura',
    publishedAt: '2026-11-18T10:00:00.000Z',
    updatedAt: '2026-11-18T10:00:00.000Z',
    author: 'Dra. Vanessa Paixão',
  },
];

