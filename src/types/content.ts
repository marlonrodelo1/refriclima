export interface ServiceCard {
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  quote: string;
  author: string;
}

export interface Feature {
  title: string;
  description: string;
  iconName: "facebook" | "certificate" | "bookmark" | "location";
}

export interface BlogPost {
  title: string;
  date: string;
  excerpt: string;
  image: string;
  href: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}
