// Site configuration
// Norfolk Development - Premium Construction Company Website

export interface SiteConfig {
  language: string;
  title: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface HeroConfig {
  brandLeft: string;
  brandRight: string;
  tagline: string;
  badge: string;
  since: string;
  email: string;
  heroImage: string;
  heroImageAlt: string;
  scrollText: string;
  copyrightText: string;
  navLinks: NavLink[];
  socialLinks: SocialLink[];
}

export interface GalleryImage {
  src: string;
  alt: string;
  label: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface AboutConfig {
  label: string;
  headline: string;
  description: string;
  bottomText: string;
  bottomImage?: string;
  galleryImages: GalleryImage[];
  stats: StatItem[];
}

export interface Exhibition {
  id: number;
  title: string;
  image?: string;
  video?: string;
  gallery?: string[];
  date: string;
}

export interface ExhibitionsConfig {
  label: string;
  headline: string;
  ctaText: string;
  exhibitions: Exhibition[];
}

export interface GalleryConfig {
  videos: { src: string; title: string }[];
  images: { src: string; title: string }[];
}


export interface Collection {
  id: number;
  title: string;
  year: string;
  description: string;
  image: string;
}

export interface CollectionsConfig {
  label: string;
  headline: string;
  ctaText: string;
  collections: Collection[];
}

export interface InfoCard {
  icon: string;
  title: string;
  content: string;
  isClickable?: boolean;
}

export interface VisitConfig {
  label: string;
  headline: string;
  description: string;
  ctaText: string;
  infoCards: InfoCard[];
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterConfig {
  marqueeText: string;
  brandName: string;
  brandDescription: string;
  socialLinks: SocialLink[];
  quickLinks: FooterLink[];
  quickLinksTitle: string;
  contactTitle: string;
  contactItems: string[];
  bottomLinks: FooterLink[];
}

export const siteConfig: SiteConfig = {
  language: "en",
  title: "Norfolk Development | Premium Construction & Development",
  description: "Norfolk Development - Building excellence since 1987. Premium construction services for commercial, residential, and industrial projects.",
};

export const heroConfig: HeroConfig = {
  brandLeft: "NORFOLK",
  brandRight: "DEVELOPMENT",
  tagline: "",
  badge: "Norfolk County, MA",
  since: "Since 1987",
  email: "hello@norfolk-dev.com",
  heroImage: "/images/hero-building.png",
  heroImageAlt: "Modern high-rise building under construction",
  scrollText: "Scroll to explore",
  copyrightText: "© 2024 Norfolk Development",
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Gallery", href: "/gallery" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ],
  socialLinks: [
    { label: "Instagram", href: "https://www.instagram.com/norfolk_development?igsh=MXNuNmJrOXNrbmY5Zw==" },
  ],
};

export const aboutConfig: AboutConfig = {
  label: "Established 1987",
  headline: "",
  description: "At Norfolk Development, we don't just build structures; we craft environments that stand the test of time. Our unwavering commitment to exceptional quality ensures that every joint, every finish, and every layout is executed with surgical precision. From large-scale industrial hubs to intimate luxury residences, our signature is excellence without compromise.",
  bottomText: "We believe every structure tells a story. Our commitment to sustainable building practices and cutting-edge technology ensures that each project not only meets today's needs but anticipates tomorrow's challenges. From groundbreaking to grand opening, we're with you every step of the way.",
  bottomImage: "/images/7.jpeg",
  galleryImages: [
    { src: "/images/gallery-residential.jpg", alt: "Luxury home interior office space", label: "Residential" },
    { src: "/images/gallery-3.jpg", alt: "Construction site aerial view", label: "In Progress" },
    { src: "/images/6.jpeg", alt: "South Boston Residential", label: "Small Scale" },
    { src: "/images/South Boston/WhatsApp Image 2026-04-04 at 8.11.23 PM (7).jpeg", alt: "Local Neighborhood Development", label: "Local Projects" },
  ],
  stats: [
    { value: "100+", label: "Master Craftsmen" },
    { value: "100%", label: "Uncompromised Quality" },
    { value: "100%", label: "Client Satisfaction" },
    { value: "$50M+", label: "Project Value Delivered" },
  ],
};

export const exhibitionsConfig: ExhibitionsConfig = {
  label: "Featured Work",
  headline: "Signature Projects",
  ctaText: "View Project",
  exhibitions: [
    {
      id: 9,
      title: "11 Stonegate Ln. Westwood",
      image: "/images/upcoming-project.jpeg",
      date: "Upcoming",
    },
    {
      id: 8,
      title: "Hedgerow",
      video: "/videos/hedgerow compketed.mp4",
      gallery: [
        "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.01 PM (1).jpeg",
        "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.01 PM (2).jpeg",
        "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.01 PM (3).jpeg",
        "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.01 PM.jpeg",
        "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.02 PM (1).jpeg",
        "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.02 PM (2).jpeg",
        "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.02 PM (3).jpeg",
        "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.02 PM (4).jpeg",
        "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.02 PM (5).jpeg",
        "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.02 PM.jpeg",
        "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.03 PM.jpeg",
        "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.19 PM.jpeg",
        "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.20 PM.jpeg",
      ],
      date: "Completed",
    },
    { 
      id: 1, 
      title: "Porter Estate", 
      video: "/videos/porter_estate.mp4", 
      date: "In Progress" 
    }, 
    { 
      id: 2, 
      title: "Commercial Service Addition, Norwood MA", 
      video: "/videos/Commercial Service Addition, Norwood MA.mp4", 
      date: "In Progress" 
    },
    { 
      id: 3, 
      title: "Pocahontas Addition, Walpole MA", 
      video: "/videos/Pocahontas Addition. Walpole MA.mp4", 
      date: "In Progress" 
    },
    { 
      id: 4, 
      title: "Hedgerow Progress", 
      video: "/videos/Hedgerow Progress.mp4", 
      date: "In Progress" 
    },
    { 
      id: 5, 
      title: "Kitchen Westwood", 
      video: "/videos/KItchen Westwood.mp4", 
      date: "In Progress" 
    },

    { 
      id: 6, 
      title: "South Boston Portfolio", 
      gallery: [
        "/images/South Boston/1.jpeg",
        "/images/South Boston/2.jpeg",
        "/images/South Boston/WhatsApp Image 2026-04-04 at 8.11.23 PM (1).jpeg",
        "/images/South Boston/WhatsApp Image 2026-04-04 at 8.11.23 PM (2).jpeg",
        "/images/South Boston/WhatsApp Image 2026-04-04 at 8.11.23 PM (3).jpeg",
        "/images/South Boston/WhatsApp Image 2026-04-04 at 8.11.23 PM (4).jpeg",
        "/images/South Boston/WhatsApp Image 2026-04-04 at 8.11.23 PM (5).jpeg",
        "/images/South Boston/WhatsApp Image 2026-04-04 at 8.11.23 PM (6).jpeg",
        "/images/South Boston/WhatsApp Image 2026-04-04 at 8.11.23 PM (7).jpeg",
        "/images/South Boston/WhatsApp Image 2026-04-04 at 8.11.23 PM (8).jpeg",
        "/images/South Boston/WhatsApp Image 2026-04-04 at 8.11.23 PM.jpeg",
      ],
      date: "New Development" 
    },
  ],
};

export const galleryConfig: GalleryConfig = {
  videos: [
    { src: "/videos/hedgerow compketed.mp4", title: "Hedgerow Completed" },
    { src: "/videos/Hedgerow Progress.mp4", title: "Hedgerow Progress" },
    { src: "/videos/porter_estate.mp4", title: "Porter Estate" },
    { src: "/videos/Porter Estate, Westwood MA.mp4", title: "Porter Estate, Westwood MA" },
    { src: "/videos/Commercial Service Addition, Norwood MA.mp4", title: "Commercial Service Addition, Norwood MA" },
    { src: "/videos/Pocahontas Addition. Walpole MA.mp4", title: "Pocahontas Addition, Walpole MA" },
    { src: "/videos/KItchen Westwood.mp4", title: "Kitchen Westwood" },
    { src: "/videos/Westwood Fire Training.mov", title: "Westwood Fire Training" },
  ],
  images: [
    { src: "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.01 PM (1).jpeg", title: "Hedgerow" },
    { src: "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.01 PM (2).jpeg", title: "Hedgerow" },
    { src: "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.01 PM (3).jpeg", title: "Hedgerow" },
    { src: "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.01 PM.jpeg", title: "Hedgerow" },
    { src: "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.02 PM (1).jpeg", title: "Hedgerow" },
    { src: "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.02 PM (2).jpeg", title: "Hedgerow" },
    { src: "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.02 PM (3).jpeg", title: "Hedgerow" },
    { src: "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.02 PM (4).jpeg", title: "Hedgerow" },
    { src: "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.02 PM (5).jpeg", title: "Hedgerow" },
    { src: "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.02 PM.jpeg", title: "Hedgerow" },
    { src: "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.03 PM.jpeg", title: "Hedgerow" },
    { src: "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.19 PM.jpeg", title: "Hedgerow" },
    { src: "/images/hedgerow/WhatsApp Image 2026-09-01 at 11.43.20 PM.jpeg", title: "Hedgerow" },
  ],
};

export const collectionsConfig: CollectionsConfig = {
  label: "Our Expertise",
  headline: "Construction Services",
  ctaText: "Learn More",
  collections: [
    { 
      id: 2, 
      title: "Residential Development", 
      year: "Luxury Homes & Communities", 
      description: "We create living spaces that blend comfort with elegance. Our residential portfolio includes luxury estates, multi-family complexes, and master-planned communities designed for modern living.", 
      image: "/images/1.jpeg" 
    },
    { 
      id: 4, 
      title: "Renovation & Restoration", 
      year: "Historic & Modern", 
      description: "Preserving heritage while embracing innovation. Our restoration team specializes in breathing new life into historic structures and modernizing existing buildings for contemporary use.", 
      image: "/images/5.jpeg" 
    },
    { 
      id: 5, 
      title: "Upcoming Projects", 
      year: "Future Horizons", 
      description: "A preview of our next generation of developments. We are currently breaking ground on ambitious projects that will redefine modern living and commercial spaces with cutting-edge design and sustainability.", 
      image: "/images/upcoming-project.jpeg" 
    },
  ],
};

export const visitConfig: VisitConfig = {
  label: "Get In Touch",
  headline: "Let's Build<br />Something Great",
  description: "Ready to start your next project? Contact us to discuss how Norfolk Development can bring your vision to life. Our team is ready to provide expert consultation and turn your ideas into reality.",
  ctaText: "Start Your Project",
  infoCards: [
    { 
      icon: "MapPin", 
      title: "Our Location", 
      content: "Norfolk County MA<br />Serving Westwood, Norwood, Walpole, Canton, Sharon, etc.." 
    },
    { 
      icon: "Clock", 
      title: "Business Hours", 
      content: "Monday - Friday: 8AM - 6PM<br />Saturday: 9AM - 2PM<br />Sunday: Closed" 
    },
    { 
      icon: "Calendar", 
      title: "Schedule a Meeting", 
      content: "Book a consultation with our project team to discuss your construction needs and get a detailed proposal.",
      isClickable: true
    },
    { 
      icon: "Ticket", 
      title: "Request a Quote", 
      content: "Get a comprehensive project estimate including timeline, materials, and cost breakdown for your construction project.",
      isClickable: true
    },
  ],
};

export const footerConfig: FooterConfig = {
  marqueeText: "BUILDING EXCELLENCE • SINCE 1987 • NORFOLK DEVELOPMENT • PREMIUM CONSTRUCTION • BUILDING EXCELLENCE • SINCE 1987 • NORFOLK DEVELOPMENT • PREMIUM CONSTRUCTION • ",
  brandName: "NORFOLK DEVELOPMENT",
  brandDescription: "Building tomorrow's landmarks with precision, passion, and purpose. Your vision, our expertise.",
  socialLinks: [
    { label: "Instagram", href: "https://www.instagram.com/norfolk_development?igsh=MXNuNmJrOXNrbmY5Zw==" },
  ],
  quickLinks: [
    { label: "About Us", href: "#about" },
    { label: "Our Projects", href: "#projects" },
    { label: "Services", href: "#services" },
    { label: "Careers", href: "#" },
    { label: "News", href: "#" },
  ],
  quickLinksTitle: "Quick Links",
  contactTitle: "Contact",
  contactItems: [
    "Norfolk County MA",
    "Serving Westwood, Norwood, Walpole, Canton, Sharon, etc..",
    "hello@norfolk-dev.com",
    '<a href="tel:7812232490" class="hover:text-white transition-colors">781-223-2490</a>',
  ],
  bottomLinks: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
};
