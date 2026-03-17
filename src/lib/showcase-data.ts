export interface LinkItem {
  name: string;
  url: string;
  keywords: string[];
}

export interface Category {
  name: string;
  icon: string;
  links: LinkItem[];
}

export const showcaseData: Category[] = [
  // 1. Gyms
  {
    name: "Gyms",
    icon: "dumbbell",
    links: [
      {
        name: "Fitpass",
        url: "https://fitpass.co.in/vadodara",
        keywords: ["Fitness", "India", "Gym Access", "Flexible Membership"]
      },
      {
        name: "World Gym",
        url: "https://www.worldgym.com/",
        keywords: ["Fitness", "Global", "Bodybuilding", "Professional"]
      },
      {
        name: "Planet Fitness",
        url: "https://www.planetfitness.com/",
        keywords: ["Fitness", "Gym", "Affordable", "Judgment Free"]
      },
      {
        name: "Equinox",
        url: "https://www.equinox.com/",
        keywords: ["Luxury Fitness", "Premium Gym", "Wellness", "Personal Training"]
      },
      {
        name: "Orangetheory",
        url: "https://www.orangetheory.com/en-in",
        keywords: ["Fitness", "HIIT", "Group Training", "Heart Rate Based"]
      },
      {
        name: "F45 Training",
        url: "https://f45training.com/",
        keywords: ["Fitness", "HIIT", "Group Training", "Functional"]
      },
      {
        name: "Crunch Fitness",
        url: "https://www.crunch.com/",
        keywords: ["Fitness", "Gym", "Affordable", "Group Classes"]
      },
      {
        name: "Gold's Gym",
        url: "https://www.goldsgym.com/",
        keywords: ["Fitness", "Bodybuilding", "Gym", "Iconic"]
      },
      {
        name: "The PAC",
        url: "https://www.jointhepac.fit/",
        keywords: ["Fitness", "Gym", "India", "Premium"]
      },
      {
        name: "Sault Fitness",
        url: "https://www.saultfitness.com/",
        keywords: ["Fitness", "Gym", "Training", "Community"]
      },
      {
        name: "Peloton",
        url: "https://www.onepeloton.com/",
        keywords: ["Connected Fitness", "Home Workout", "Cycling", "Interactive"]
      },
      {
        name: "Everybody Fights",
        url: "https://everybodyfights.com/",
        keywords: ["Fitness", "Boxing", "Training", "Group Classes"]
      }
    ]
  },

  // 2. Hotels
  {
    name: "Hotels",
    icon: "bed",
    links: [
      {
        name: "Taj Hotels",
        url: "https://www.tajhotels.com/en-in",
        keywords: ["Luxury Hotels", "Indian Heritage", "5-Star", "Iconic Properties"]
      },
      {
        name: "The Oberoi Hotels",
        url: "https://www.oberoihotels.com/",
        keywords: ["Luxury Hotels", "India", "5-Star", "World-Class Service"]
      },
      {
        name: "ITC Hotels",
        url: "https://www.itchotels.com/in/en",
        keywords: ["Luxury Hotels", "India", "Sustainable Luxury", "Fine Dining"]
      },
      {
        name: "Small Luxury Hotels",
        url: "https://slh.com/",
        keywords: ["Boutique Hotels", "Small Luxury", "Global", "Unique Stays"]
      },
      {
        name: "Design Hotels",
        url: "https://www.designhotels.com/",
        keywords: ["Designer Hotels", "Boutique", "Unique Architecture", "Creative"]
      },
      {
        name: "Ultima Collection",
        url: "https://www.ultimacollection.com/",
        keywords: ["Luxury Hotels", "Boutique", "Exclusive", "Private Villas"]
      },
      {
        name: "Aguas de Ibiza",
        url: "https://www.aguasdeibiza.com/",
        keywords: ["Boutique Hotel", "Ibiza", "Luxury", "Wellness"]
      },
      {
        name: "Silo Ridge",
        url: "https://siloridge.com/",
        keywords: ["Hotel", "Resort", "Luxury", "Country Club"]
      }
    ]
  },

  // 3. Restaurants
  {
    name: "Restaurants",
    icon: "utensils",
    links: [
      {
        name: "Condesa Restaurant",
        url: "https://condesarestaurant.com/",
        keywords: ["Restaurant", "Fine Dining", "Mexican", "Contemporary"]
      },
      {
        name: "Lula Cafe",
        url: "https://www.lulacafe.com",
        keywords: ["Restaurant", "Cafe", "Farm to Table", "Chicago"]
      },
      {
        name: "Swagath",
        url: "https://swagath.in/",
        keywords: ["Restaurant", "Indian Cuisine", "Fine Dining", "Seafood"]
      },
      {
        name: "Hashtag India",
        url: "https://www.hashtagindia.com/",
        keywords: ["Restaurant", "Indian", "Casual Dining", "Modern Indian"]
      },
      {
        name: "India Restaurant",
        url: "https://indiarestaurant.co.in/",
        keywords: ["Restaurant", "Indian Cuisine", "Traditional", "Authentic"]
      },
      {
        name: "Aahar Link",
        url: "https://aaharlink.com/",
        keywords: ["Restaurant", "Food", "Indian", "Catering"]
      },
      {
        name: "Indian Accent Mumbai",
        url: "https://www.indianaccent.com/mumbai",
        keywords: ["Fine Dining", "Indian", "Mumbai", "Award Winning"]
      },
      {
        name: "The Prizm",
        url: "https://theprizm.in/",
        keywords: ["Restaurant", "Dining", "India", "Contemporary"]
      },
      {
        name: "Nandhini",
        url: "https://nandhini.com/",
        keywords: ["Restaurant", "Indian", "South Indian", "Traditional"]
      }
    ]
  },

  // 4. Salons
  {
    name: "Salons",
    icon: "scissors",
    links: [
      {
        name: "A Bath House",
        url: "https://www.abathhouse.com/",
        keywords: ["Spa", "Wellness", "Bathhouse", "Relaxation"]
      },
      {
        name: "Bella Lago Salon",
        url: "https://www.bellalagosalon.com/",
        keywords: ["Salon", "Beauty", "Hair", "Spa Services"]
      },
      {
        name: "Luxe Concept Salon",
        url: "https://www.luxeconceptsalon.com.au/",
        keywords: ["Salon", "Luxury", "Australia", "Hair Styling"]
      },
      {
        name: "Haides Projects",
        url: "https://www.haidesprojects.com/",
        keywords: ["Salon", "Hair", "Beauty", "Creative Styling"]
      },
      {
        name: "Hair & Co BKLYN",
        url: "https://hairandcobklyn.com/",
        keywords: ["Salon", "Brooklyn", "Hair", "Color Specialist"]
      },
      {
        name: "Beauty on the Outside",
        url: "https://www.beautyontheoutside.net/",
        keywords: ["Beauty", "Salon", "Wellness", "Skincare"]
      }
    ]
  },

  // 5. Fashion
  {
    name: "Fashion",
    icon: "shirt",
    links: [
      {
        name: "Kapoor Lehenga Saree",
        url: "https://www.kapoorlehengasaree.com/",
        keywords: ["Indian Fashion", "Lehengas", "Traditional Wear", "Bridal"]
      },
      {
        name: "Aishwarya Design Studio",
        url: "https://www.aishwaryadesignstudio.com/designer-lehengas",
        keywords: ["Designer Wear", "Lehengas", "Indian Fashion", "Bridal Couture"]
      },
      {
        name: "Uniqlo",
        url: "https://www.uniqlo.com/ph/en/",
        keywords: ["Casual Fashion", "Japanese Brand", "Apparel", "Minimalist"]
      },
      {
        name: "ZALORA",
        url: "https://www.zalora.com.ph/",
        keywords: ["Online Fashion", "Southeast Asia", "Apparel", "E-Commerce"]
      },
      {
        name: "London Works",
        url: "https://londonworks.com/",
        keywords: ["Fashion", "Apparel", "Contemporary", "British"]
      },
      {
        name: "Farm Rio",
        url: "https://farmrio.com/",
        keywords: ["Brazilian Fashion", "Sustainable", "Apparel", "Colorful Prints"]
      },
      {
        name: "Paris Fashion Shops",
        url: "https://parisfashionshops.com/en",
        keywords: ["Fashion Marketplace", "Wholesale", "Paris", "B2B"]
      },
      {
        name: "Candid Clothing",
        url: "https://candidclothing.ph/",
        keywords: ["Fashion", "Philippines", "Apparel", "Contemporary"]
      }
    ]
  },

  // 6. Real Estate
  {
    name: "Real Estate",
    icon: "building",
    links: [
      {
        name: "Knipp Wolf Net Lease",
        url: "https://www.designrush.com/best-designs/websites/knipp-wolf-net-lease-group-website-design",
        keywords: ["Commercial Real Estate", "Net Lease", "Investment", "Property"]
      },
      {
        name: "The Coloradan",
        url: "https://www.thecoloradan.com/",
        keywords: ["Real Estate", "Colorado Property", "Luxury Homes", "Residential"]
      },
      {
        name: "ESM Property",
        url: "https://www.esmproperty.com/",
        keywords: ["Property Management", "Real Estate", "Investment", "Commercial"]
      },
      {
        name: "Tbilisi Gardens",
        url: "https://tbilisigardens.ge/en",
        keywords: ["Real Estate", "Georgia", "Luxury Property", "Residential"]
      },
      {
        name: "Property Club NYC",
        url: "https://propertyclub.nyc/",
        keywords: ["Real Estate", "New York", "Property Investment", "Urban"]
      },
      {
        name: "RJ Investments",
        url: "https://www.rj-investments.co.uk/",
        keywords: ["Property Investment", "UK Real Estate", "Commercial", "Development"]
      }
    ]
  },

  // 7. Furniture
  {
    name: "Furniture",
    icon: "sofa",
    links: [
      {
        name: "Montana Furniture",
        url: "https://www.montanafurniture.com/en",
        keywords: ["Modern Furniture", "Danish Design", "Home Decor", "Modular"]
      },
      {
        name: "Lundia",
        url: "https://lundia.fi/fi",
        keywords: ["Finnish Furniture", "Shelving", "Storage Solutions", "Sustainable"]
      },
      {
        name: "Blu Dot",
        url: "https://www.bludot.com/",
        keywords: ["Modern Furniture", "Home Decor", "Design", "Contemporary"]
      },
      {
        name: "Lulu and Georgia",
        url: "https://www.luluandgeorgia.com/",
        keywords: ["Home Decor", "Furniture", "Interior Design", "Rugs"]
      },
      {
        name: "Vestre",
        url: "https://vestre.com/",
        keywords: ["Outdoor Furniture", "Sustainable", "Public Spaces", "Norwegian Design"]
      }
    ]
  },

  // 8. Interior Design
  {
    name: "Interior Design",
    icon: "lamp",
    links: [
      {
        name: "Daniel Hopwood",
        url: "https://www.danielhopwood.com/",
        keywords: ["Interior Design", "UK", "Luxury Homes", "Architectural"]
      },
      {
        name: "Bespoke Interior Design",
        url: "https://www.bespokeinteriordesign.co.nz/",
        keywords: ["Interior Design", "New Zealand", "Bespoke", "Luxury"]
      },
      {
        name: "Craie",
        url: "https://craiecraie.com/",
        keywords: ["Interior Design", "Creative", "Boutique", "Artistic"]
      },
      {
        name: "Anoushka Allum",
        url: "https://www.anoushkaallum.com.au/",
        keywords: ["Interior Design", "Australia", "Luxury", "Residential"]
      },
      {
        name: "Wolfe",
        url: "https://wolfe.nz/",
        keywords: ["Interior Design", "New Zealand", "Modern", "Minimalist"]
      }
    ]
  },

  // 9. Firms
  {
    name: "Firms",
    icon: "briefcase",
    links: [
      {
        name: "Hudgell Solicitors",
        url: "https://www.hudgellsolicitors.co.uk/",
        keywords: ["Legal Services", "UK Law Firm", "Personal Injury", "Litigation"]
      },
      {
        name: "Brodies",
        url: "https://brodies.com/",
        keywords: ["Scottish Law Firm", "Legal Services", "Corporate Law", "Litigation"]
      },
      {
        name: "Lenz & Staehelin",
        url: "https://www.lenzstaehelin.com/",
        keywords: ["Swiss Law Firm", "Business Law", "International Legal", "Corporate"]
      },
      {
        name: "William Fry",
        url: "https://www.williamfry.com/",
        keywords: ["Irish Law Firm", "Legal Services", "Corporate Law", "Finance"]
      },
      {
        name: "DLA Piper",
        url: "https://www.dlapiper.com/en-gb",
        keywords: ["Global Law Firm", "International Legal", "Corporate Law", "Multinational"]
      },
      {
        name: "Harbottle & Lewis",
        url: "https://www.harbottle.com/",
        keywords: ["UK Law Firm", "Media Law", "Entertainment", "Corporate"]
      },
      {
        name: "HCR Law",
        url: "https://www.hcrlaw.com/",
        keywords: ["Legal Services", "UK Law Firm", "Corporate Law", "Commercial"]
      }
    ]
  },

  // 10. Coaching Classes
  {
    name: "Coaching Classes",
    icon: "graduationCap",
    links: [
      {
        name: "ALLEN Career Institute",
        url: "https://www.allen.ac.in/",
        keywords: ["Education", "Coaching", "IIT JEE", "Medical Entrance"]
      },
      {
        name: "Resonance",
        url: "https://www.resonance.ac.in/",
        keywords: ["Education", "Coaching", "IIT JEE", "Competitive Exams"]
      },
      {
        name: "FIITJEE Kolkata South",
        url: "https://fiitjeekolkatasouth.com/",
        keywords: ["Education", "Coaching", "Engineering", "IIT Preparation"]
      },
      {
        name: "Emax India",
        url: "https://www.emaxindia.in/no-1-education-brand-in-india/",
        keywords: ["Education", "Training", "India", "Skill Development"]
      },
      {
        name: "Thinkific",
        url: "https://www.thinkific.com/",
        keywords: ["Online Courses", "Education Platform", "E-Learning", "Course Creation"]
      }
    ]
  },

  // 11. Tattoo Studios
  {
    name: "Tattoo Studios",
    icon: "sparkles",
    links: [
      {
        name: "Golden Rule Tattoo",
        url: "https://goldenruletattoo.com/",
        keywords: ["Tattoo Studio", "Custom Art", "Phoenix", "Fine Line"]
      },
      {
        name: "Revolt Tattoos",
        url: "https://www.revolttattoos.com/",
        keywords: ["Tattoo Studio", "Custom Art", "Professional", "Creative"]
      },
      {
        name: "Bang Bang Forever",
        url: "https://www.bangbangforever.com/#new-page",
        keywords: ["Tattoo Studio", "NYC", "Fine Art", "Celebrity Artist"]
      },
      {
        name: "NYC Tattoo Shop",
        url: "https://www.nyctattooshop.com/",
        keywords: ["Tattoo Studio", "New York", "Custom Design", "Professional"]
      }
    ]
  }
];
