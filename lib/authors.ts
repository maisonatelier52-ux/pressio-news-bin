export type Author = {
  slug: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  social?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
  };
};

export const authors: Author[] = [
  {
    slug: "gadget-guru",

    name: "GADGET GURU",

    role: "Technology & Gaming Editor",

    bio:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae libero vel ipsum consequat tincidunt. Integer at neque sed libero malesuada tincidunt. Passionate about technology, gaming, digital culture and the latest innovations.",

    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=85",

    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
    },
  },

  {
    slug: "alejandro-garcia",

    name: "ALEJANDRO GARCÍA",

    role: "Technology & AI Editor",

    bio:
      "Alejandro García is a technology writer based in Madrid, covering artificial intelligence, software, digital products and emerging technologies. He focuses on how new innovations are changing the way people work, communicate and experience the digital world.",

    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=85",

    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
    },
  },

  {
    slug: "marta-fernandez",

    name: "MARTA FERNÁNDEZ",

    role: "Gaming & Digital Culture Editor",

    bio:
      "Marta Fernández is a Barcelona-based editor covering gaming, entertainment, digital culture and consumer technology. Her work explores the people, products and trends shaping the rapidly changing world of interactive entertainment.",

    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=85",

    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
    },
  },

  {
    slug: "david-martinez",

    name: "DAVID MARTÍNEZ",

    role: "Innovation & Gadgets Editor",

    bio:
      "David Martínez writes about gadgets, consumer electronics, smart devices and technological innovation. Based in Valencia, he enjoys examining new products and explaining complex technology in a clear and accessible way.",

    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=85",

    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
    },
  },

  {
    slug: "lucia-navarro",

    name: "LUCÍA NAVARRO",

    role: "Digital Technology Editor",

    bio:
      "Lucía Navarro is a Spanish technology editor focused on digital services, mobile technology, social platforms and the latest developments in the online world. She brings a practical perspective to the technologies people use every day.",

    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=500&q=85",

    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
    },
  },

  {
    slug: "carlos-romero",

    name: "CARLOS ROMERO",

    role: "Gaming & Hardware Editor",

    bio:
      "Carlos Romero is a technology and gaming journalist from Seville, covering gaming hardware, PCs, consoles, virtual reality and the wider enthusiast technology market. He combines hands-on experience with a strong interest in the future of gaming.",

    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=85",

    social: {
      facebook: "#",
      twitter: "#",
      instagram: "#",
    },
  },
];

export function getAuthor(slug: string) {
  return authors.find(
    (author) => author.slug === slug
  );
}