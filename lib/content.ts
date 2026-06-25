/**
 * ─────────────────────────────────────────────────────────────
 *  CONTEÚDO DO PRODUTO — ponto único de edição.
 *  Troque os textos abaixo para adaptar a página a outro produto.
 *  O CTA (cta.label) se repete em toda a página de propósito:
 *  um único objetivo, uma única ação.
 * ─────────────────────────────────────────────────────────────
 */

export const brand = {
  name: "Vértice",
  tagline: "Mentoria fitness online",
  // Âncora-alvo de toda conversão da página:
  ctaAnchor: "#avaliacao",
};

export const cta = {
  // O texto do botão diz exatamente o que acontece.
  label: "Agendar avaliação gratuita",
  helper: "Avaliação inicial gratuita. Sem compromisso.",
};

export const nav = [
  { label: "Método", href: "#como-funciona" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Histórias", href: "#depoimentos" },
  { label: "Planos", href: "#planos" },
  { label: "Dúvidas", href: "#faq" },
];

export const hero = {
  eyebrow: "Mentoria fitness online",
  headline: "Treino personalizado, ajustado toda semana, com alguém acompanhando.",
  sub: "Vértice é para quem já tentou treinar sozinho e cansou de recomeçar. Você ganha método, direção e constância — não mais um app genérico de treino.",
};

export const proof = {
  intro: "Acompanhamento real desde 2019",
  stats: [
    { value: "400+", label: "alunos acompanhados" },
    { value: "87%", label: "seguem treinando após 6 meses" },
    { value: "24h", label: "tempo médio de resposta" },
  ],
  quote: {
    text:
      "Em cinco meses voltei a treinar com constância pela primeira vez em anos. O ajuste semanal mudou tudo.",
    author: "Marina A.",
    context: "advogada, 34",
  },
};

export const problem = {
  eyebrow: "Onde costuma travar",
  title: "Você não precisa de mais força de vontade. Precisa de direção.",
  points: [
    {
      title: "Você começa animado e para na terceira semana.",
      body: "Sem método e sem ninguém olhando, a rotina vence — de novo.",
    },
    {
      title: "Segue treino genérico que não foi feito pra você.",
      body: "Planilha da internet ignora seu histórico, sua rotina e suas limitações.",
    },
    {
      title: "Treina sem saber se está progredindo.",
      body: "Repetir não é evoluir. Sem medir, você não sabe se está no caminho.",
    },
  ],
};

export const solution = {
  eyebrow: "Como a Vértice resolve",
  title: "Um plano que se adapta à sua vida — e segue com você.",
  benefits: [
    {
      title: "Saiba exatamente o que fazer",
      body: "Cada treino vem definido pro seu objetivo e seu nível. Você abre o app e executa.",
    },
    {
      title: "Veja progresso medido, não sensação",
      body: "Cargas, marcos e revisões registradas. A evolução fica visível em números.",
    },
    {
      title: "Ajuste quando a vida aperta",
      body: "Semana corrida, viagem ou lesão? O plano é remontado — não abandonado.",
    },
    {
      title: "Mantenha a constância",
      body: "Tem alguém acompanhando e te esperando. É mais difícil sumir quando alguém percebe.",
    },
  ],
};

export const steps = {
  eyebrow: "O caminho",
  title: "Quatro etapas, na ordem que importa.",
  // Numeradas porque aqui a ordem é real: uma etapa depende da anterior.
  items: [
    {
      altitude: "01",
      title: "Avaliação gratuita",
      body: "Conversamos sobre seu histórico, rotina e objetivo. Sem custo e sem compromisso.",
    },
    {
      altitude: "02",
      title: "Plano sob medida",
      body: "Montamos treino e metas pro seu momento — academia, casa ou viagem.",
    },
    {
      altitude: "03",
      title: "Acompanhamento semanal",
      body: "A cada semana revisamos seus dados e ajustamos o que for preciso.",
    },
    {
      altitude: "04",
      title: "Progresso medido",
      body: "Você vê a evolução em marcos claros — e sabe o próximo passo.",
    },
  ],
};

export const differentiators = {
  eyebrow: "Por que Vértice",
  title: "O que separa acompanhamento de verdade de um app qualquer.",
  items: [
    {
      title: "Ajuste semanal real",
      body: "Não é plano fixo de 12 semanas. Seu treino muda conforme você muda.",
    },
    {
      title: "Treinador humano dedicado",
      body: "Uma pessoa que conhece seu caso e responde em até 24h — não um bot.",
    },
    {
      title: "Registro de cargas e vídeos",
      body: "Plataforma com demonstração de cada exercício e histórico de progressão.",
    },
    {
      title: "Treina onde der",
      body: "Versões do treino para academia, casa ou hotel. Sua rotina não te trava.",
    },
    {
      title: "Sem fidelidade",
      body: "Você fica porque funciona, não porque assinou um contrato amarrado.",
    },
    {
      title: "Sem promessa milagrosa",
      body: "Método, esforço e tempo. Resultados que se sustentam, não atalhos.",
    },
  ],
};

export const testimonials = {
  eyebrow: "Quem já subiu",
  title: "Histórias específicas, não frases de efeito.",
  items: [
    {
      text:
        "Eu viajo muito a trabalho e sempre usava isso de desculpa. Agora meu treino vai junto, adaptado pro hotel. Não parei nem nas semanas mais corridas.",
      author: "Rafael M.",
      context: "consultor, 41",
      initials: "RM",
    },
    {
      text:
        "Comecei achando que estava velha demais pra ver resultado. Em quatro meses subi 18kg no agachamento e dormi melhor do que em anos.",
      author: "Carla P.",
      context: "professora, 29",
      initials: "CP",
    },
    {
      text:
        "O que me prendeu foi o ajuste toda semana. Quando machuquei o ombro, no mesmo dia tinha um plano alternativo. Não perdi o ritmo.",
      author: "Diego S.",
      context: "engenheiro, 38",
      initials: "DS",
    },
  ],
};

export const pricing = {
  eyebrow: "Planos",
  title: "Comece pela avaliação gratuita. Escolha o plano depois.",
  note: "Todos os planos começam com a avaliação inicial gratuita. Sem fidelidade.",
  plans: [
    {
      name: "Essencial",
      price: "R$ 197",
      cadence: "/mês",
      summary: "Para quem quer um plano sério e disciplina pra seguir.",
      features: [
        "Treino 100% personalizado",
        "Ajuste mensal do plano",
        "Plataforma com vídeos e cargas",
        "Suporte por mensagem",
      ],
      highlighted: false,
    },
    {
      name: "Acompanhamento",
      price: "R$ 347",
      cadence: "/mês",
      summary: "O mais escolhido. Ajuste semanal e treinador por perto.",
      features: [
        "Tudo do Essencial",
        "Ajuste semanal do plano",
        "Chat direto com seu treinador",
        "Revisão quinzenal de progresso",
      ],
      highlighted: true,
      badge: "Mais escolhido",
    },
    {
      name: "Performance",
      price: "R$ 597",
      cadence: "/mês",
      summary: "Para metas específicas com acompanhamento de perto.",
      features: [
        "Tudo do Acompanhamento",
        "Videochamada quinzenal",
        "Orientação nutricional integrada",
        "Prioridade no suporte",
      ],
      highlighted: false,
    },
  ],
};

export const faq = {
  eyebrow: "Antes de agendar",
  title: "As dúvidas que toda pessoa tem aqui.",
  items: [
    {
      q: "Funciona pra mim, mesmo fora de forma ou iniciante?",
      a: "Sim. A avaliação existe justamente pra começar do seu ponto real. O plano respeita seu nível, suas limitações e evolui no seu ritmo — não no de ninguém.",
    },
    {
      q: "Quanto tempo por semana preciso ter?",
      a: "A maioria dos alunos treina de 3 a 4 vezes por semana, entre 45 e 60 minutos. Na avaliação ajustamos a frequência pro tempo que você realmente tem.",
    },
    {
      q: "Preciso de academia?",
      a: "Não. Montamos versões do treino para academia, casa ou viagem. Você treina com o que tem disponível, sem virar desculpa.",
    },
    {
      q: "E o preço, cabe no meu orçamento?",
      a: "Os planos começam em R$ 197/mês, sem fidelidade. A avaliação é gratuita, então você decide depois de entender exatamente o que recebe.",
    },
    {
      q: "Tem garantia?",
      a: "Sim. Se nas duas primeiras semanas você sentir que não é pra você, devolvemos o valor integral. Sem letras miúdas.",
    },
    {
      q: "E se eu viajar ou ficar doente?",
      a: "É só avisar. O plano é remontado pra realidade da sua semana — a ideia é manter a constância possível, não a perfeição.",
    },
  ],
};

export const finalCta = {
  eyebrow: "Próximo passo",
  title: "Sua próxima tentativa pode ser a que pega.",
  sub: "Comece com uma avaliação gratuita. Saímos dela com um plano claro pro seu objetivo — sem compromisso de seguir.",
};

export const footer = {
  blurb: "Mentoria fitness online com método e acompanhamento de verdade.",
  contactEmail: "contato@vertice.fit",
  whatsapp: "+55 11 90000-0000",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "YouTube", href: "https://youtube.com" },
  ],
  disclaimer:
    "Resultados variam conforme histórico, esforço e constância. A Vértice não faz promessas de resultado garantido.",
};

export const seo = {
  title: "Vértice — Mentoria fitness online com método e acompanhamento",
  description:
    "Treino personalizado, ajustado toda semana, com um treinador acompanhando de verdade. Agende uma avaliação gratuita e saia com um plano claro.",
  url: "https://vertice.fit",
};
