export type Testimonial = {
  name: string;
  avatarUrl: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Aisha K.",
    avatarUrl: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=256&q=80",
    quote: "Clean experience, transparent numbers, and the monthly income view is addictive.",
  },
  {
    name: "Omar S.",
    avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=256&q=80",
    quote: "I like how easy it is to compare yield vs appreciation before investing.",
  },
  {
    name: "Sarah M.",
    avatarUrl: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=256&q=80",
    quote: "Feels like a premium app, but in a website. Fast, smooth, and trustworthy.",
  },
];
