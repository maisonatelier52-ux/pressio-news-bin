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
];

export function getAuthor(slug: string) {
  return authors.find(
    (author) => author.slug === slug
  );
}