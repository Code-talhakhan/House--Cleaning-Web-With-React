export const data = {
  brandName: "LuminaClean Pro",
  tagline: "Spotless Spaces. Elevated Living.",
  description: "Experience a new level of clean. LuminaClean Pro offers bespoke, premium cleaning services tailored to the most demanding homes and corporate settings in the USA.",

  trustBadges: [
    "500+ Happy Clients",
    "5★ Rated Service",
    "Insured & Bonded",
    "Same Day Available"
  ],

  stats: [
    { number: 500, label: "Homes Cleaned", suffix: "+" },
    { number: 98, label: "Satisfaction Rate", suffix: "%" },
    { number: 50, label: "Team Members", suffix: "+" },
    { number: 8, label: "Years Experience", suffix: "" }
  ],

  services: [
    {
      id: "home-cleaning",
      title: "Residential Bliss",
      image: "/images/service_home_cleaning.png",
      description: "Impeccable details for your sanctuary. From deep dusting to polishing fine surfaces, we create spaces where you can truly breathe.",
      features: ["Bespoke bedroom styling", "Organic luxury cleaning agents", "Fine surface restoration", "Deep carpet and rug care"]
    },
    {
      id: "office-cleaning",
      title: "Corporate Precision",
      image: "/images/service_office_cleaning.png",
      description: "A spotless office reflects your standards. We offer executive-grade cleaning for offices, lobbies, conference rooms, and workspaces.",
      features: ["Executive desk detailing", "Sanitary kitchen & restroom care", "Glass and window polishing", "Flexible after-hours schedules"]
    },
    {
      id: "deep-cleaning",
      title: "The Lumina Deep Clean",
      image: "/images/service_deep_cleaning.png",
      description: "A comprehensive reset for your space. We detail high-touch areas, behind appliances, and scrub deep grout lines for a factory-fresh finish.",
      features: ["Inside oven & fridge detailing", "Grout steam-scrubbing", "Detail wall and baseboard washing", "Air filter and vent dusting"]
    }
  ],

  whyChooseUs: [
    {
      title: "Certified Cleaning Experts",
      desc: "Our cleaning technicians undergo rigorous background checks and receive extensive hospitality-grade training."
    },
    {
      title: "Eco-Friendly Premium Products",
      desc: "We utilize organic, toxin-free, luxury cleaning products that protect your family, pets, and delicate home finishes."
    },
    {
      title: "100% Satisfaction Guarantee",
      desc: "If any area does not meet your high standards, contact us within 24 hours, and we will reclean it at no extra charge."
    },
    {
      title: "Tailored Luxury Plans",
      desc: "Every service is custom-planned to suit your schedule, specific rooms, and delicate surface types."
    },
    {
      title: "Rigorous Security Vetting",
      desc: "All employees are fully background screened, bonded, and insured, giving you absolute peace of mind."
    }
  ],

  process: [
    {
      step: "01",
      title: "Book Online",
      desc: "Select your preferred plan, customize your cleaning options, and reserve your date in under two minutes."
    },
    {
      step: "02",
      title: "We Confirm",
      desc: "Our concierge team reviews your schedule, confirms details, and matches you with a dedicated specialist."
    },
    {
      step: "03",
      title: "We Clean",
      desc: "Our uniformed professional cleaners arrive fully equipped to execute our 50-point signature cleaning checklist."
    },
    {
      step: "04",
      title: "You Relax",
      desc: "Step back into your pristine, fresh space. Experience the serenity of an professionally clean home."
    }
  ],

  testimonials: [
    {
      name: "Alexandra Vance",
      role: "Penthouse Owner, Manhattan",
      avatar: "/images/testimonial_client1.png",
      rating: 5,
      text: "LuminaClean Pro has completely transformed my home. The cleaners are incredibly professional, the attention to detail is unmatched, and my marble floors have never sparkled like this!"
    },
    {
      name: "Dr. Robert Chen",
      role: "Managing Director, Chen Clinic",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
      rating: 5,
      text: "Clinical-grade cleanliness is vital for our clinic, and LuminaClean Pro delivers exactly that. They are reliable, thorough, and work seamlessly around our busy clinic hours."
    },
    {
      name: "Victoria Sterling",
      role: "CEO, Sterling Creative Agency",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200",
      rating: 5,
      text: "We wanted a cleaning company that reflects our premium brand. LuminaClean Pro keeps our offices pristine and welcoming. The gold-standard service is worth every penny."
    }
  ],

  pricing: [
    {
      name: "Essential Clean",
      price: "$179",
      period: "per cleaning",
      badge: "Bimonthly Focus",
      desc: "Perfect for maintaining a tidy, fresh environment on a regular schedule.",
      features: [
        "Dusting & vacuuming all rooms",
        "Kitchen counter & sink sanitation",
        "Full bathroom sanitation & shine",
        "Trash removal & liner replacement",
        "Baseboards & window sills dusted",
        "Eco-friendly luxury product usage"
      ],
      isPopular: false,
      cta: "Book Essential"
    },
    {
      name: "Signature Luxe",
      price: "$299",
      period: "per cleaning",
      badge: "Most Popular",
      desc: "Our recommended signature luxury clean with extra attention to detail.",
      features: [
        "All Essential Clean services",
        "Wet-wiping window blinds & frames",
        "Cabinet exterior deep polishing",
        "Deep scrub of tiles and grout lines",
        "Bespoke bedroom linen styling",
        "Premium signature room fragrancing"
      ],
      isPopular: true,
      cta: "Book Signature"
    },
    {
      name: "Prestige Deep Clean",
      price: "$499",
      period: "per cleaning",
      badge: "Ultimate Reset",
      desc: "A top-to-bottom meticulous restoration clean for the most demanding spaces.",
      features: [
        "All Signature Luxe services",
        "Oven & refrigerator interiors detailed",
        "Steam extraction tile grout cleaning",
        "Interior glass partition polishing",
        "Air vents & register vacuuming",
        "Wall baseboards washed by hand"
      ],
      isPopular: false,
      cta: "Book Prestige"
    }
  ],

  contactInfo: {
    phone: "+1 (800) 555-LUMI",
    email: "concierge@luminaclean.pro",
    address: "750 Fifth Avenue, Suite 1200, New York, NY 10019",
    hours: "Mon - Sat: 8:00 AM - 7:00 PM | Sun: Closed"
  }
};

export default data;