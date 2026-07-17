export const SITE = {
  name: 'Day Clínica',
  tagline: 'The Art of Becoming',
  description: 'Estética, saúde e bem-estar.',
  phone: '(62) 99907-2310',
  phoneLink: 'https://wa.me/5562999072310?text=Ol%C3%A1%2C%20conheci%20o%20site%20da%20Day%20Cl%C3%ADnica%20e%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.',
  email: 'dayserod@yahoo.com.br',
  address: 'Av. Goiás, 5833, salas 1 e 2, Qd. 39, Lt. 21, Setor Urias Magalhães, Goiânia–GO, CEP 74565-250',
  disclaimer: 'Os procedimentos são indicados após avaliação individual. Resultados podem variar de acordo com cada paciente.',
} as const

export const NAV_ITEMS = [
  { label: 'Início', href: '#hero' },
  { label: 'Sobre', href: '#manifesto' },
  { label: 'Tratamentos', href: '#treatments' },
  { label: 'Equipe', href: '#team' },
  { label: 'Contato', href: '#contact' },
] as const

export type CategoryId = 'expressao' | 'equilibrio' | 'bem-estar' | 'regeneracao' | 'ritual' | 'intimidade'

export interface CareCategory {
  id: CategoryId
  number: string
  title: string
  description: string
  icon: string
  treatments: string
  gradient: string
  accent: string
}

export const CATEGORIES: CareCategory[] = [
  {
    id: 'expressao',
    number: '01',
    title: 'Expressão',
    description:
      'Cada traço do seu rosto carrega história. Trabalhamos com sutileza para harmonizar expressões, preservando o que faz de você quem você é.',
    icon: 'Sparkles',
    treatments: 'Toxina botulínica · Preenchimento facial',
    gradient: 'from-[#002F3C] via-[#003F50] to-[#DDAA88]',
    accent: '#DDAA88',
  },
  {
    id: 'equilibrio',
    number: '02',
    title: 'Equilíbrio',
    description:
      'O bem-estar começa com o corpo em harmonia. Protocolos personalizados que restauram, nutrem e fortalecem de dentro para fora.',
    icon: 'Droplets',
    treatments: 'Tratamentos injetáveis · Reposição de vitaminas',
    gradient: 'from-[#003F50] via-[#1a5a6a] to-[#C88F6A]',
    accent: '#C88F6A',
  },
  {
    id: 'bem-estar',
    number: '03',
    title: 'Bem-estar',
    description:
      'Cuidar da mente é tão essencial quanto cuidar do corpo. Um espaço seguro para acolher, escutar e restaurar.',
    icon: 'Heart',
    treatments: 'Psicologia · Massagens · Cuidado integrado',
    gradient: 'from-[#002F3C] via-[#003F50] to-[#E8D8CD]',
    accent: '#E8D8CD',
  },
  {
    id: 'regeneracao',
    number: '04',
    title: 'Regeneração',
    description:
      'Técnicas avançadas que acompanham o ritmo do seu corpo, promovendo recuperação, mobilidade e renovação natural.',
    icon: 'Activity',
    treatments: 'Fisioterapia regenerativa',
    gradient: 'from-[#003F50] via-[#1a5a6a] to-[#DDAA88]',
    accent: '#DDAA88',
  },
  {
    id: 'ritual',
    number: '05',
    title: 'Ritual',
    description:
      'Os detalhes fazem a diferença. Arte e precisão no cuidado que valoriza seus traços naturais com sensibilidade.',
    icon: 'PenTool',
    treatments: 'Design de sobrancelhas · Manicure',
    gradient: 'from-[#002F3C] via-[#003F50] to-[#C88F6A]',
    accent: '#C88F6A',
  },
  {
    id: 'intimidade',
    number: '06',
    title: 'Intimidade',
    description:
      'Um cuidado reservado, sigiloso e acolhedor. Porque a autoconfiança também nasce do conforto consigo mesma.',
    icon: 'Gem',
    treatments: 'Estética íntima',
    gradient: 'from-[#003F50] via-[#1a5a6a] to-[#DDAA88]',
    accent: '#DDAA88',
  },
] as const

export interface TeamMember {
  name: string
  role: string
  initial: string
  photo: string
}

export const TEAM: TeamMember[] = [
  { name: 'Dayse Rodrigues', role: 'Farmacêutica esteta', initial: 'DR', photo: '/images/day-clinica/equipe/dayse.webp' },
  { name: 'Anna Difran', role: 'Designer de sobrancelhas', initial: 'AD', photo: '/images/day-clinica/equipe/anna.webp' },
  { name: 'Karine Freitas', role: 'Psicóloga', initial: 'KF', photo: '/images/day-clinica/equipe/karine.webp' },
  { name: 'Denise Freire', role: 'Fisioterapia regenerativa', initial: 'DF', photo: '/images/day-clinica/equipe/denise.webp' },
  { name: 'Suene Maria', role: 'Estética íntima e massagista', initial: 'SM', photo: '/images/day-clinica/equipe/suene.webp' },
  { name: 'Welimar Assis', role: 'Manicure', initial: 'WA', photo: '/images/day-clinica/equipe/welimar.webp' },
]

export interface Testimonial {
  quote: string
  name: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'Ótima recepção, pessoas agradáveis e, o mais importante, tive resultado.',
    name: 'Josué Carvalho',
  },
  {
    quote: 'Profissionais maravilhosas, atendimento personalizado, deixando os clientes super à vontade. Não abandono!',
    name: 'Pollyana Pereira',
  },
  {
    quote: 'Indico de olhos fechados. Muito profissionalismo envolvido. Cuidam com amor e carinho da gente. Amo estar nesse espaço.',
    name: 'Suellen',
  },
] as const

export const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Escuta',
    description: 'Entendimento das necessidades, expectativas e objetivos.',
  },
  {
    step: '02',
    title: 'Avaliação',
    description: 'Análise individual antes da indicação de qualquer cuidado.',
  },
  {
    step: '03',
    title: 'Experiência',
    description: 'Atendimento personalizado em um ambiente acolhedor.',
  },
  {
    step: '04',
    title: 'Acompanhamento',
    description: 'Orientações e continuidade após o atendimento.',
  },
] as const

export const EXPERIENCE_PILLARS = [
  {
    title: 'Personalização',
    description: 'Cada roteiro de tratamento é único, pensado exclusivamente para você.',
  },
  {
    title: 'Tecnologia',
    description: 'Equipamentos de última geração e protocolos baseados em evidências.',
  },
  {
    title: 'Acolhimento',
    description: 'Um espaço que abraça, escuta e acolhe cada fase da sua jornada.',
  },
  {
    title: 'Integração',
    description: 'Estética e saúde trabalham juntas, em harmonia, para o seu melhor resultado.',
  },
] as const

export const IMAGE_PATHS = {
  hero: '/images/day-clinica/hero.jpg',
  manifesto: '/images/day-clinica/manifesto.jpg',
  experience: '/images/day-clinica/experience.jpg',
  doctor: '/images/day-clinica/dra-dayse.jpg',
  team: '/images/day-clinica/team.jpg',
  location: '/images/day-clinica/location.jpg',
  treatments: '/images/day-clinica/treatments.jpg',
} as const
