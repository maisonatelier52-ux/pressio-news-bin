export type Article = {
  slug: string;
  title: string;
  category: string;
  author: string;
  authorSlug: string;
  date: string;
  excerpt: string;
  image: string;
  content: string[];
};

export const articles: Article[] = [
  // =====================================================
  // BUSINESS
  // =====================================================

  {
    slug: "business-lorem-ipsum",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Business",
    author: "PRESSIO NEWS",
    authorSlug: "pressio-news",
    date: "January 16, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae libero vel ipsum consequat tincidunt.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Praesent commodo, ipsum at tincidunt malesuada, libero erat consequat lorem.",
    ],
  },

  {
    slug: "business-market-lorem-ipsum",
    title:
      "Integer at neque sed libero malesuada tincidunt.",
    category: "Business",
    author: "PRESSIO NEWS",
    authorSlug: "pressio-news",
    date: "January 15, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer at neque sed libero malesuada tincidunt.",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
    ],
  },

  // =====================================================
  // POLITICS
  // =====================================================

  {
    slug: "politics-lorem-ipsum",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Politics",
    author: "PRESSIO NEWS",
    authorSlug: "pressio-news",
    date: "January 14, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae libero vel ipsum consequat tincidunt.",
    image:
      "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Mauris vitae libero vel augue consequat tincidunt.",
    ],
  },

  {
    slug: "politics-latest-update",
    title:
      "Donec vitae libero vel ipsum consequat tincidunt.",
    category: "Politics",
    author: "PRESSIO NEWS",
    authorSlug: "pressio-news",
    date: "January 13, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image:
      "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
    ],
  },

  // =====================================================
  // FASHION
  // =====================================================

  {
    slug: "fashion-lorem-ipsum",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Fashion",
    author: "PRESSIO STYLE",
    authorSlug: "pressio-style",
    date: "January 12, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae libero vel ipsum consequat tincidunt.",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Vestibulum ante ipsum primis in faucibus orci luctus.",
    ],
  },

  {
    slug: "fashion-latest-trends",
    title:
      "Integer at neque sed libero malesuada tincidunt.",
    category: "Fashion",
    author: "PRESSIO STYLE",
    authorSlug: "pressio-style",
    date: "January 11, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
    ],
  },

  // =====================================================
  // TECH
  // =====================================================

  {
    slug: "competitive-edge-high-performance-vr-gaming-gear",
    title:
      "Get the Competitive Edge with High-Performance VR Gaming Gear",
    category: "Tech",
    author: "GADGET GURU",
    authorSlug: "gadget-guru",
    date: "January 16, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Take your virtual reality gaming experience to the next level.",
    image:
      "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Virtual reality gaming continues to evolve rapidly.",
      "Modern VR hardware provides better tracking, sharper displays and increasingly immersive gameplay.",
      "Choosing the right accessories can give competitive players a noticeable advantage.",
    ],
  },

  {
    slug: "gaming-audio-cutting-edge-headset-technology",
    title:
      "Level Up Your Gaming Audio with Cutting-Edge Headset Technology",
    category: "Tech",
    author: "GADGET GURU",
    authorSlug: "gadget-guru",
    date: "January 16, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Discover the latest gaming audio technology.",
    image:
      "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Audio is one of the most important parts of an immersive gaming experience.",
      "Modern gaming headsets combine positional audio, powerful drivers and comfortable designs.",
      "The right headset can help players hear subtle details that would otherwise be missed.",
    ],
  },

  {
    slug: "tech-lorem-ipsum",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Tech",
    author: "GADGET GURU",
    authorSlug: "gadget-guru",
    date: "January 15, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
    ],
  },

  // =====================================================
  // SCIENCE
  // =====================================================

  {
    slug: "science-lorem-ipsum",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Science",
    author: "PRESSIO SCIENCE",
    authorSlug: "pressio-science",
    date: "January 10, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae libero vel ipsum consequat tincidunt.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Suspendisse potenti. Curabitur malesuada libero vitae.",
    ],
  },

  {
    slug: "science-latest-discovery",
    title:
      "Donec vitae libero vel ipsum consequat tincidunt.",
    category: "Science",
    author: "PRESSIO SCIENCE",
    authorSlug: "pressio-science",
    date: "January 9, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image:
      "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
    ],
  },

  // =====================================================
  // BLOG
  // =====================================================

  {
    slug: "blog-lorem-ipsum",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Blog",
    author: "PRESSIO EDITORIAL",
    authorSlug: "pressio-editorial",
    date: "January 8, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae libero vel ipsum consequat tincidunt.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Praesent commodo ipsum at tincidunt malesuada.",
    ],
  },

  {
    slug: "blog-latest-story",
    title:
      "Integer at neque sed libero malesuada tincidunt.",
    category: "Blog",
    author: "PRESSIO EDITORIAL",
    authorSlug: "pressio-editorial",
    date: "January 7, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
    ],
  },

  // =====================================================
  // REVIEW
  // =====================================================

  {
    slug: "lorem-ipsum-dolor-sit-amet",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae libero vel ipsum consequat tincidunt. Integer at neque sed libero malesuada tincidunt.",
    category: "Review",
    author: "GADGET GURU",
    authorSlug: "gadget-guru",
    date: "January 16, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae libero vel ipsum consequat tincidunt.",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1400&q=90",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Gaming accessories can dramatically change the way you experience your favorite games.",
      "From high-performance headsets and controllers to immersive virtual reality equipment, the right accessories can make your setup more comfortable and enjoyable.",
    ],
  },

  {
    slug: "unleash-gaming-potential-high-performance-gear",
    title:
      "Unleash Your Gaming Potential with High-Performance Gear",
    category: "Review",
    author: "GADGET GURU",
    authorSlug: "gadget-guru",
    date: "January 16, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Build a gaming setup that delivers performance and comfort.",
    image:
      "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "A good gaming setup is about more than raw performance.",
      "Peripherals, displays and accessories all play an important role in creating a comfortable environment.",
      "Investing in quality equipment can improve both everyday gaming and competitive performance.",
    ],
  },

  {
    slug: "must-have-playstation-gaming-gear",
    title:
      "Level Up Your Gameplay with Must-Have PlayStation Gaming Gear",
    category: "Review",
    author: "GADGET GURU",
    authorSlug: "gadget-guru",
    date: "January 16, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Explore accessories that can transform your PlayStation setup.",
    image:
      "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "PlayStation gamers have a growing selection of accessories to choose from.",
      "From charging solutions to premium controllers, these additions can improve the overall experience.",
      "A carefully selected collection of accessories can make your gaming setup feel complete.",
    ],
  },

  // =====================================================
  // SMART SOLUTIONS
  // =====================================================

  {
    slug: "premium-virtual-reality-gaming-accessories",
    title:
      "Unleash the Full Potential of Virtual Reality Gaming with Premium Accessories",
    category: "Smart Solutions",
    author: "GADGET GURU",
    authorSlug: "gadget-guru",
    date: "January 16, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Get more from virtual reality gaming with premium accessories.",
    image:
      "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Virtual reality accessories can significantly improve immersion.",
      "Comfortable head straps, improved controllers and better audio can make longer VR sessions more enjoyable.",
      "The accessory ecosystem is becoming an increasingly important part of the VR experience.",
    ],
  },
    // =====================================================
  // MORE LATEST STORIES
  // =====================================================

  {
    slug: "latest-business-story-01",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Business",
    author: "PRESSIO NEWS",
    authorSlug: "pressio-news",
    date: "January 6, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae libero vel ipsum consequat tincidunt.",
    image:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
    ],
  },

  {
    slug: "latest-business-story-02",
    title:
      "Donec vitae libero vel ipsum consequat tincidunt.",
    category: "Business",
    author: "PRESSIO NEWS",
    authorSlug: "pressio-news",
    date: "January 5, 2024",
    excerpt:
      "Integer at neque sed libero malesuada tincidunt. Lorem ipsum dolor sit amet.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
    ],
  },

  {
    slug: "latest-politics-story-01",
    title:
      "Integer at neque sed libero malesuada tincidunt.",
    category: "Politics",
    author: "PRESSIO NEWS",
    authorSlug: "pressio-news",
    date: "January 5, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae libero vel ipsum.",
    image:
      "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
    ],
  },

  {
    slug: "latest-politics-story-02",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Politics",
    author: "PRESSIO NEWS",
    authorSlug: "pressio-news",
    date: "January 4, 2024",
    excerpt:
      "Donec vitae libero vel ipsum consequat tincidunt. Integer at neque.",
    image:
      "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
    ],
  },

  {
    slug: "latest-fashion-story-01",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Fashion",
    author: "PRESSIO STYLE",
    authorSlug: "pressio-style",
    date: "January 4, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
    ],
  },

  {
    slug: "latest-fashion-story-02",
    title:
      "Discover the latest trends shaping modern fashion.",
    category: "Fashion",
    author: "PRESSIO STYLE",
    authorSlug: "pressio-style",
    date: "January 3, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer at neque sed libero.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
    ],
  },

  {
    slug: "latest-tech-story-01",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Tech",
    author: "PRESSIO TECH",
    authorSlug: "pressio-tech",
    date: "January 3, 2024",
    excerpt:
      "Donec vitae libero vel ipsum consequat tincidunt. Integer at neque sed libero.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
    ],
  },

  {
    slug: "latest-tech-story-02",
    title:
      "Technology continues to transform the modern digital world.",
    category: "Tech",
    author: "PRESSIO TECH",
    authorSlug: "pressio-tech",
    date: "January 2, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
    ],
  },

  {
    slug: "latest-tech-story-03",
    title:
      "New digital innovations are changing everyday experiences.",
    category: "Tech",
    author: "PRESSIO TECH",
    authorSlug: "pressio-tech",
    date: "January 1, 2024",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image:
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
    ],
  },

  {
    slug: "latest-science-story-01",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Science",
    author: "PRESSIO SCIENCE",
    authorSlug: "pressio-science",
    date: "December 31, 2023",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
    ],
  },

  {
    slug: "latest-science-story-02",
    title:
      "New discoveries continue to reshape our understanding of science.",
    category: "Science",
    author: "PRESSIO SCIENCE",
    authorSlug: "pressio-science",
    date: "December 30, 2023",
    excerpt:
      "Donec vitae libero vel ipsum consequat tincidunt.",
    image:
      "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
    ],
  },

  {
    slug: "latest-science-story-03",
    title:
      "Integer at neque sed libero malesuada tincidunt.",
    category: "Science",
    author: "PRESSIO SCIENCE",
    authorSlug: "pressio-science",
    date: "December 29, 2023",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image:
      "https://images.unsplash.com/photo-1614935151651-0bea6508db6b?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
    ],
  },

  {
    slug: "latest-blog-story-01",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Blog",
    author: "PRESSIO EDITORIAL",
    authorSlug: "pressio-editorial",
    date: "December 28, 2023",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
    ],
  },

  {
    slug: "latest-blog-story-02",
    title:
      "Donec vitae libero vel ipsum consequat tincidunt.",
    category: "Blog",
    author: "PRESSIO EDITORIAL",
    authorSlug: "pressio-editorial",
    date: "December 27, 2023",
    excerpt:
      "Integer at neque sed libero malesuada tincidunt.",
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
    ],
  },

  {
    slug: "latest-blog-story-03",
    title:
      "Integer at neque sed libero malesuada tincidunt.",
    category: "Blog",
    author: "PRESSIO EDITORIAL",
    authorSlug: "pressio-editorial",
    date: "December 26, 2023",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
    ],
  },

  {
    slug: "latest-business-story-03",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Business",
    author: "PRESSIO NEWS",
    authorSlug: "pressio-news",
    date: "December 25, 2023",
    excerpt:
      "Integer at neque sed libero malesuada tincidunt.",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
    ],
  },

  {
    slug: "latest-politics-story-03",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Politics",
    author: "PRESSIO NEWS",
    authorSlug: "pressio-news",
    date: "December 24, 2023",
    excerpt:
      "Donec vitae libero vel ipsum consequat tincidunt.",
    image:
      "https://images.unsplash.com/photo-1520175480921-4edfa2983e0f?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
    ],
  },

  {
    slug: "latest-fashion-story-03",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Fashion",
    author: "PRESSIO STYLE",
    authorSlug: "pressio-style",
    date: "December 23, 2023",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    image:
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
    ],
  },
    // =====================================================
  // BUSINESS - 2 MORE
  // =====================================================

  {
    slug: "business-new-market-development",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Business",
    author: "PRESSIO NEWS",
    authorSlug: "pressio-news",
    date: "December 22, 2023",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae libero vel ipsum consequat tincidunt.",
    image:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Praesent commodo ipsum at tincidunt malesuada.",
    ],
  },

  {
    slug: "business-digital-growth-update",
    title:
      "Integer at neque sed libero malesuada tincidunt.",
    category: "Business",
    author: "PRESSIO NEWS",
    authorSlug: "pressio-news",
    date: "December 21, 2023",
    excerpt:
      "Donec vitae libero vel ipsum consequat tincidunt. Integer at neque sed libero malesuada tincidunt.",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
    ],
  },


  // =====================================================
  // POLITICS - 2 MORE
  // =====================================================

  {
    slug: "politics-national-development",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Politics",
    author: "PRESSIO NEWS",
    authorSlug: "pressio-news",
    date: "December 20, 2023",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae libero vel ipsum consequat tincidunt.",
    image:
      "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
    ],
  },

  {
    slug: "politics-latest-national-update",
    title:
      "Donec vitae libero vel ipsum consequat tincidunt.",
    category: "Politics",
    author: "PRESSIO NEWS",
    authorSlug: "pressio-news",
    date: "December 19, 2023",
    excerpt:
      "Integer at neque sed libero malesuada tincidunt. Lorem ipsum dolor sit amet.",
    image:
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
    ],
  },


  // =====================================================
  // FASHION - 2 MORE
  // =====================================================

  {
    slug: "fashion-modern-style-trends",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Fashion",
    author: "PRESSIO STYLE",
    authorSlug: "pressio-style",
    date: "December 18, 2023",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Discover the latest style trends.",
    image:
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
    ],
  },

  {
    slug: "fashion-seasonal-collection",
    title:
      "Integer at neque sed libero malesuada tincidunt.",
    category: "Fashion",
    author: "PRESSIO STYLE",
    authorSlug: "pressio-style",
    date: "December 17, 2023",
    excerpt:
      "Donec vitae libero vel ipsum consequat tincidunt. Integer at neque sed libero malesuada tincidunt.",
    image:
      "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
    ],
  },


  // =====================================================
  // TECH - 2 MORE
  // =====================================================

  {
    slug: "tech-next-generation-innovation",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Tech",
    author: "PRESSIO TECH",
    authorSlug: "pressio-tech",
    date: "December 16, 2023",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. New technology continues to shape the digital world.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Technology continues to influence the way people work and communicate.",
    ],
  },

  {
    slug: "tech-digital-world-update",
    title:
      "Technology continues to transform the modern digital world.",
    category: "Tech",
    author: "PRESSIO TECH",
    authorSlug: "pressio-tech",
    date: "December 15, 2023",
    excerpt:
      "Integer at neque sed libero malesuada tincidunt. Donec vitae libero vel ipsum consequat tincidunt.",
    image:
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
    ],
  },


  // =====================================================
  // SCIENCE - 2 MORE
  // =====================================================

  {
    slug: "science-new-discovery",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Science",
    author: "PRESSIO SCIENCE",
    authorSlug: "pressio-science",
    date: "December 14, 2023",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. New discoveries continue to expand our understanding.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
    ],
  },

  {
    slug: "science-technology-research",
    title:
      "Integer at neque sed libero malesuada tincidunt.",
    category: "Science",
    author: "PRESSIO SCIENCE",
    authorSlug: "pressio-science",
    date: "December 13, 2023",
    excerpt:
      "Donec vitae libero vel ipsum consequat tincidunt. Lorem ipsum dolor sit amet.",
    image:
      "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
    ],
  },


  // =====================================================
  // BLOG - 2 MORE
  // =====================================================

  {
    slug: "blog-latest-editorial",
    title:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    category: "Blog",
    author: "PRESSIO EDITORIAL",
    authorSlug: "pressio-editorial",
    date: "December 12, 2023",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae libero vel ipsum consequat tincidunt.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
      "Integer at neque sed libero malesuada tincidunt.",
    ],
  },

  {
    slug: "blog-daily-news-story",
    title:
      "Donec vitae libero vel ipsum consequat tincidunt.",
    category: "Blog",
    author: "PRESSIO EDITORIAL",
    authorSlug: "pressio-editorial",
    date: "December 11, 2023",
    excerpt:
      "Integer at neque sed libero malesuada tincidunt. Lorem ipsum dolor sit amet.",
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Integer at neque sed libero malesuada tincidunt.",
      "Donec vitae libero vel ipsum consequat tincidunt.",
    ],
  },
];


// =====================================================
// CATEGORIES
// =====================================================

export const categories = [
  "Business",
  "Politics",
  "Fashion",
  "Tech",
  "Science",
  "Blog",
];



// =====================================================
// GET ARTICLE
// =====================================================

export function getArticle(slug: string) {
  return articles.find(
    (article) => article.slug === slug
  );
}
// =====================================================
// AUTHORS
// =====================================================

export type Author = {
  slug: string;
  name: string;
  role: string;
  bio: string;
  image: string;
};

export const authors: Author[] = [
  {
    slug: "pressio-news",
    name: "PRESSIO NEWS",
    role: "Senior News Desk",
    bio:
      "PRESSIO NEWS brings you the latest stories, breaking developments and important updates from around the world.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=85",
  },

  {
    slug: "pressio-style",
    name: "PRESSIO STYLE",
    role: "Fashion Editor",
    bio:
      "PRESSIO STYLE covers fashion, culture, modern trends and the people shaping today's style.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=85",
  },

  {
    slug: "pressio-tech",
    name: "PRESSIO TECH",
    role: "Technology Editor",
    bio:
      "PRESSIO TECH explores technology, digital innovation, gadgets and the ideas transforming modern life.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=85",
  },

  {
    slug: "pressio-science",
    name: "PRESSIO SCIENCE",
    role: "Science Editor",
    bio:
      "PRESSIO SCIENCE brings readers closer to discoveries, research and developments across the scientific world.",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=85",
  },

  {
    slug: "pressio-editorial",
    name: "PRESSIO EDITORIAL",
    role: "Editorial Team",
    bio:
      "PRESSIO EDITORIAL shares thoughtful stories, perspectives and features from the PRESSIO newsroom.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=85",
  },

  {
    slug: "gadget-guru",
    name: "GADGET GURU",
    role: "Technology & Reviews",
    bio:
      "GADGET GURU covers gaming, gadgets, technology reviews and the latest digital experiences.",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=85",
  },
];

export function getAuthor(slug: string) {
  return authors.find((author) => author.slug === slug);
}


