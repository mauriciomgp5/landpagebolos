export const initialData = {
  siteInfo: {
    name: "Doce Encanto",
    slogan: "Sabor que encanta",
    description: "Bolos artesanais feitos com amor e ingredientes selecionados",
    logo: "/cake.svg",
    phone: "(11) 99999-9999",
    whatsapp: "5511999999999",
    email: "contato@doceencanto.com.br",
    address: "Rua das Flores, 123 - Centro",
    city: "São Paulo - SP",
    cep: "01234-567",
    hours: {
      weekdays: "08:00 - 18:00",
      saturday: "08:00 - 14:00",
      sunday: "Fechado"
    },
    social: {
      facebook: "https://facebook.com/doceencanto",
      instagram: "https://instagram.com/doceencanto",
      whatsapp: "https://wa.me/5511999999999"
    }
  },

  hero: {
    title: "Momentos doces merecem bolos especiais",
    subtitle: "Transformamos suas celebrações em memórias inesquecíveis com bolos artesanais feitos com ingredientes premium",
    ctaText: "Ver Cardápio",
    ctaLink: "#cardapio",
    backgroundImage: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1920&q=80",
    overlayOpacity: 0.4
  },

  about: {
    title: "Nossa História",
    subtitle: "Tradição e carinho em cada fatia",
    description: "Há mais de 10 anos, nossa confeitaria transforma momentos especiais em memórias doces. Começamos em uma pequena cozinha, com receitas de família passadas de geração em geração. Hoje, mantemos a mesma dedicação e amor em cada bolo que preparamos.",
    highlights: [
      { icon: "heart", text: "Feito com amor" },
      { icon: "leaf", text: "Ingredientes frescos" },
      { icon: "award", text: "Receitas premiadas" },
      { icon: "users", text: "+5000 clientes felizes" }
    ],
    image: "https://images.unsplash.com/photo-1556217477-d325251ece38?w=800&q=80",
    chefName: "Maria Silva",
    chefTitle: "Chef Confeiteira"
  },

  products: [
    {
      id: 1,
      name: "Bolo de Chocolate Trufado",
      description: "Massa de chocolate com recheio de trufa belga",
      price: 85.00,
      priceUnit: "kg",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80",
      category: "Bolos",
      featured: true
    },
    {
      id: 2,
      name: "Bolo Red Velvet",
      description: "Tradicional americano com cream cheese",
      price: 90.00,
      priceUnit: "kg",
      image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=400&q=80",
      category: "Bolos",
      featured: true
    },
    {
      id: 3,
      name: "Naked Cake Frutas",
      description: "Bolo rústico com frutas frescas da estação",
      price: 95.00,
      priceUnit: "kg",
      image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80",
      category: "Bolos",
      featured: true
    },
    {
      id: 4,
      name: "Bolo de Cenoura",
      description: "Receita da vovó com cobertura de chocolate",
      price: 65.00,
      priceUnit: "kg",
      image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400&q=80",
      category: "Bolos",
      featured: false
    },
    {
      id: 5,
      name: "Torta de Limão",
      description: "Base crocante com creme de limão siciliano",
      price: 75.00,
      priceUnit: "kg",
      image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=400&q=80",
      category: "Tortas",
      featured: true
    },
    {
      id: 6,
      name: "Cheesecake NY",
      description: "Autêntico cheesecake estilo Nova York",
      price: 88.00,
      priceUnit: "kg",
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&q=80",
      category: "Tortas",
      featured: true
    },
    {
      id: 7,
      name: "Brownie Premium",
      description: "Super chocolate com nozes",
      price: 12.00,
      priceUnit: "un",
      image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400&q=80",
      category: "Doces",
      featured: false
    },
    {
      id: 8,
      name: "Cupcake Decorado",
      description: "Diversos sabores e decorações",
      price: 8.00,
      priceUnit: "un",
      image: "https://images.unsplash.com/photo-1587668178277-295251f900ce?w=400&q=80",
      category: "Doces",
      featured: true
    }
  ],

  categories: ["Todos", "Bolos", "Tortas", "Doces"],

  testimonials: [
    {
      id: 1,
      name: "Ana Paula",
      text: "O bolo do meu casamento foi simplesmente perfeito! Todos os convidados elogiaram muito. Obrigada por fazer parte desse momento especial!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80"
    },
    {
      id: 2,
      name: "Carlos Eduardo",
      text: "Encomendei o bolo de aniversário da minha filha e ela amou! O sabor é incrível e a decoração ficou linda. Virei cliente fiel!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80"
    },
    {
      id: 3,
      name: "Mariana Santos",
      text: "Melhor cheesecake que já comi na vida! A textura é perfeita e o sabor é equilibrado. Recomendo demais!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80"
    }
  ],

  contact: {
    title: "Entre em Contato",
    subtitle: "Faça sua encomenda ou tire suas dúvidas",
    formFields: ["name", "email", "phone", "message"]
  },

  theme: {
    primaryColor: "#ca8a04",
    secondaryColor: "#ec4899",
    accentColor: "#b8704f"
  }
};
