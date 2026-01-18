
import { SEOMeta } from './types';

export const SEO_DATA: Record<string, SEOMeta> = {
  home: {
    title: "Final Year Projects & IEEE Support | MSN PROJECTSSS – MansInnovion Pvt. Ltd.",
    description: "MSN PROJECTSSS provides final year project solutions in hardware, software & simulations along with IEEE paper support, plagiarism reduction, and career guidance."
  },
  about: {
    title: "About MSN PROJECTSSS | Academic & Project Guidance Experts",
    description: "Learn about MSN PROJECTSSS, a unit of MansInnovion Pvt. Ltd., offering student-focused final year projects, IEEE support, and academic guidance across India."
  },
  services: {
    title: "Final Year Project Services | Hardware, Software & Simulations – MSN PROJECTSSS",
    description: "Explore final year project solutions, mini projects, IEEE support, plagiarism reduction, and career services offered by MSN PROJECTSSS."
  },
  ieee: {
    title: "IEEE Paper Writing & Plagiarism Reduction Services | MSN PROJECTSSS",
    description: "Get ethical IEEE paper writing, plagiarism reduction, AI content humanization, and full research support from MSN PROJECTSSS."
  },
  register: {
    title: "Student Project Registration | MSN PROJECTSSS",
    description: "Register your project or IEEE service with MSN PROJECTSSS. Quick response, expert guidance, and student-friendly academic support."
  },
  contact: {
    title: "Contact MSN PROJECTSSS | Academic & IEEE Support",
    description: "Contact MSN PROJECTSSS for final year projects, IEEE paper assistance, plagiarism reduction, and career guidance. Fast and reliable support."
  },
  privacyPolicy: {
    title: "Privacy Policy | MSN PROJECTSSS – MansInnovion Pvt. Ltd.",
    description: "Privacy Policy of MANSINNOVION (OPC) PRIVATE LIMITED. Learn how we collect, use, and protect your personal data."
  }
};

/**
 * ASSET MANAGEMENT CONFIGURATION
 * Set 'USE_LOCAL_IMAGES' to true after you have downloaded the zip 
 * and added your images into the 'images/' folder.
 */
const USE_LOCAL_IMAGES = true; 

const REMOTE_FALLBACKS = {
  LOGO: "https://placehold.co/200x200?text=MSN",
  HERO_BG: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=2000",
  REGISTRATION_BANNER: "https://images.unsplash.com/photo-1522071823991-b9671f9d7f1f?auto=format&fit=crop&q=80&w=2000",
  SERVICE_HARDWARE: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
  SERVICE_SOFTWARE: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
  SERVICE_SIMULATION: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
  SERVICE_PROCESS_BG: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1000",
  ABOUT_SUCCESS: "https://images.unsplash.com/photo-1523240715181-014b9f30d740?auto=format&fit=crop&q=80&w=1200",
  ABOUT_PRICING_BG: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=2000",
  FOUNDER_PHOTO: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400",
  CEO_PHOTO: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=400",
  IEEE_HERO: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=2000",
  IEEE_DETAILS: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=800",
  IEEE_CTA_BG: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=2000"
};


export const ASSETS = {
  IMAGES: {
    LOGO: USE_LOCAL_IMAGES ? "/images/logo1.jpeg" : REMOTE_FALLBACKS.LOGO,
    HERO_BG: USE_LOCAL_IMAGES ? "/images/hero-bg.jpeg" : REMOTE_FALLBACKS.HERO_BG,
    REGISTRATION_BANNER: USE_LOCAL_IMAGES ? "/images/registration-banner.jpg" : REMOTE_FALLBACKS.REGISTRATION_BANNER,
    SERVICE_HARDWARE: USE_LOCAL_IMAGES ? "/images/service-hw.jpeg" : REMOTE_FALLBACKS.SERVICE_HARDWARE,
    SERVICE_SOFTWARE: USE_LOCAL_IMAGES ? "/images/service-sw.jpeg" : REMOTE_FALLBACKS.SERVICE_SOFTWARE,
    SERVICE_SIMULATION: USE_LOCAL_IMAGES ? "/images/service-sim.jpeg" : REMOTE_FALLBACKS.SERVICE_SIMULATION,
    SERVICE_PROCESS_BG: USE_LOCAL_IMAGES ? "/images/service-process-bg.jpg" : REMOTE_FALLBACKS.SERVICE_PROCESS_BG,
    ABOUT_SUCCESS: USE_LOCAL_IMAGES ? "/images/about-success.jpg" : REMOTE_FALLBACKS.ABOUT_SUCCESS,
    ABOUT_PRICING_BG: USE_LOCAL_IMAGES ? "/images/about-pricing-bg.jpg" : REMOTE_FALLBACKS.ABOUT_PRICING_BG,
    FOUNDER_PHOTO: USE_LOCAL_IMAGES ? "/images/founder.jpg" : REMOTE_FALLBACKS.FOUNDER_PHOTO,
    CEO_PHOTO: USE_LOCAL_IMAGES ? "/images/ceo.jpeg" : REMOTE_FALLBACKS.CEO_PHOTO,
    IEEE_HERO: USE_LOCAL_IMAGES ? "/images/ieee-hero.jpg" : REMOTE_FALLBACKS.IEEE_HERO,
    IEEE_DETAILS: USE_LOCAL_IMAGES ? "/images/ieee-details-bg.jpg" : REMOTE_FALLBACKS.IEEE_DETAILS,
    IEEE_CTA_BG: USE_LOCAL_IMAGES ? "/images/ieee-cta-bg.jpg" : REMOTE_FALLBACKS.IEEE_CTA_BG
  }
};

export const CONTACT_INFO = {
  phones: ["63011 89246", "6302105893"],
  email: "msnprojectsss@gmail.com",
  whatsapp: "https://wa.me/916301189246",
  brand: "MSN PROJECTSSS",
  company: "MansInnovion Pvt. Ltd.",
  tagline: "Where Ideas Become Impact",
  logoUrl: ASSETS.IMAGES.LOGO,
  locations: [
    {
      label: "Regd. Office (AP)",
      address: "8-9, Pravathinagar, Somala, Chittoor District, AP, 517257",
      link: "https://www.google.com/maps/search/?api=1&query=8-9,+Pravathinagar,+Somala,+Chittoor+District,+AP,+517257"
    },
    {
      label: "Hyderabad Office",
      address: "Mansinnovion Pvt. Ltd. Model Bank Rd, Durga Nagar, Hyderabad, Telangana 500060, India",
      link: "https://www.google.com/maps/search/?api=1&query=Mansinnovion+Pvt.+Ltd.+Model+Bank+Rd,+Durga+Nagar,+Hyderabad,+Telangana+500060,+India"
    },
    {
      label: "Bengaluru Office",
      address: "5Th floor, Samruddhi layout, Seegehalli, Krishnarajapuram, Bengaluru, Karnataka 560049",
      link: "https://www.google.com/maps/search/?api=1&query=5Th+floor,+Samruddhi+layout,+Seegehalli,+Krishnarajapuram,+Bengaluru,+Karnataka+560049"
    },
    {
      label: "Godavari Office",
      address: "5-64, Vella, Ramachandrapuram, East Godavari, AP, Amalapuram, Andhra Pradesh 533255, India",
      link: "https://www.google.com/maps/search/?api=1&query=5-64,+Vella,+Ramachandrapuram,+East+Godavari,+AP,+Amalapuram,+Andhra+Pradesh+533255,+India"
    }
  ]
};
