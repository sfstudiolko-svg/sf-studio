import { ServiceItem, PackageItem, TestimonialItem } from '../types';

export const servicesList: ServiceItem[] = [
  {
    id: 'wedding',
    title: 'Wedding',
    tagline: 'Complete wedding photography and cinematic films.',
    description: 'Immerse in timeless nostalgia. We capture the sacred pheras, emotional bidaai, and grand varmala rituals with multi-camera 4K cinematography and soulful candid framing.',
    icon: 'fa-solid fa-gem',
    features: ['Traditional & Candid Photography', '4K Cinematic Wedding Film', 'Drone Aerial Footage', 'Luxury Silk Heirloom Albums']
  },
  {
    id: 'engagement',
    title: 'Engagement',
    tagline: 'Beautiful couple portraits and ring ceremony coverage.',
    description: 'Celebrate the beginning of your lifelong journey. We frame intimate looks, the sparkle of the ring exchange, and family joy in enchanting lighting.',
    icon: 'fa-solid fa-ring',
    features: ['Ring Exchange Focus', 'Romantic Couple Portraits', 'Guest & Family Candids', 'Teaser Reel for Instagram']
  },
  {
    id: 'reception',
    title: 'Reception',
    tagline: 'Grand stage moments, family portraits and candid memories.',
    description: 'Glamorous stage entries, evening ambiance, VIP guest greetings, and dance-floor ecstasy immortalized in crisp, rich color palettes.',
    icon: 'fa-solid fa-champagne-glasses',
    features: ['Stage & Backdrop Lighting Mastery', 'High-Energy Dance Floor Video', 'VIP & Family Formals', 'Highlight Teaser']
  },
  {
    id: 'haldi',
    title: 'Haldi',
    tagline: 'Colorful rituals captured naturally.',
    description: 'Vibrant marigold splashes, turmeric paste showers, splashing water bowls, and uncontrollable laughter captured candidly without forced poses.',
    icon: 'fa-solid fa-sun',
    features: ['Vibrant Color Grading', 'High-Speed Action Candids', 'Family Ritual Coverage', 'Fun Short-Form Video Reels']
  },
  {
    id: 'mehndi',
    title: 'Mehndi',
    tagline: 'Mehndi designs, bride squad and candid celebrations.',
    description: 'Macro-detail captures of delicate bridal henna, energetic bride squad dance routines, song nights, and joyous daytime aesthetics.',
    icon: 'fa-solid fa-hands-holding',
    features: ['Intricate Henna Macro Shots', 'Bride & Bridesmaids Portraits', 'Sangeet & Dance Coverage', 'Story-Driven Mini Film']
  },
  {
    id: 'birthday',
    title: 'Birthday Party',
    tagline: 'Kids, adults and family celebrations.',
    description: 'From 1st milestone birthdays to grand 50th jubilees. We preserve spontaneous joy, cake-cutting excitement, balloons, and family bonds.',
    icon: 'fa-solid fa-cake-candles',
    features: ['Cake Cutting Highlights', 'Kids & Family Candid Frames', 'Party Decor & Ambiance', 'Fast Turnaround Delivery']
  },
  {
    id: 'pre-wedding',
    title: 'Pre-Wedding',
    tagline: 'Cinematic couple portraits and romantic location shoots.',
    description: 'A dedicated editorial shoot curated around your unique love story at heritage monuments, lush scenic landscapes, or royal architectural backdrops.',
    icon: 'fa-solid fa-heart',
    features: ['Concept & Moodboard Styling', 'Drone Cinematography', 'Outfit Changes & Multi-Location', 'Cinematic Love Story Trailer']
  },
  {
    id: 'other-events',
    title: 'Other Events',
    tagline: 'Professional photography and cinematography for special events.',
    description: 'Anniversaries, baby showers, corporate galas, housewarming poojas, and cultural gatherings documented with utmost professionalism.',
    icon: 'fa-solid fa-camera-retro',
    features: ['Customized Coverage Hours', 'Prompt High-Res Deliverables', 'Event Highlight Videos', 'On-Demand Photo Prints']
  }
];

export const processSteps = [
  {
    number: '01',
    title: 'CONNECT',
    subtitle: 'Consultation & Vision',
    description: 'We meet over coffee or call with Owner Sushil Kumar to understand your wedding timeline, stylistic preferences, and family traditions.'
  },
  {
    number: '02',
    title: 'PLAN',
    subtitle: 'Curation & Scheduling',
    description: 'We design the bespoke moodboard, light planning, shot lists, and venue recce across Lucknow to ensure seamless coverage.'
  },
  {
    number: '03',
    title: 'CAPTURE',
    subtitle: 'Cinematic Artistry',
    description: 'Our elite crew discreetly captures natural unprompted emotions, grand rituals, and cinematic 4K footage using cinema-grade gear.'
  },
  {
    number: '04',
    title: 'DELIVER',
    subtitle: 'Heirloom Masterpieces',
    description: 'Receive color-graded 4K films, high-resolution cloud galleries, teaser reels for social sharing, and handcrafted velvet/leather albums.'
  }
];

export const weddingPackages: PackageItem[] = [
  {
    id: 'essential',
    name: 'ESSENTIAL COLLECTION',
    tier: 'Silver Coverage',
    tagline: 'Ideal for intimate ceremonies & single-day celebrations',
    idealFor: 'Intimate Weddings & Ring Ceremonies',
    deliverables: [
      '1 Senior Candid Photographer + 1 Traditional Photographer',
      '1 Full-HD Cinematographer',
      '300+ Color-Graded High-Resolution Photos',
      '3-5 Minute Cinematic Highlight Film',
      'Full Traditional Video Recording (Pen Drive / Cloud)',
      '1 Handcrafted Premium Photo Book (30 Sheets)'
    ]
  },
  {
    id: 'royal',
    name: 'ROYAL CINEMATIC',
    tier: 'Gold Coverage',
    popular: true,
    tagline: 'Our signature full-spectrum wedding & pre-wedding experience',
    idealFor: 'Grand 2-3 Day Heritage Weddings',
    deliverables: [
      '2 Master Candid Photographers + 2 Traditional Photographers',
      '2 Ultra 4K Cinema Camera Operators + Gimbal Specialist',
      'Cinematic 4K Drone Aerial Pilot',
      '1-Minute Instagram Teaser (Delivered in 72 Hours)',
      '5-8 Minute Cinematic Wedding Feature Film',
      'Full Event Documentary Multi-Cam Edit',
      '2 Luxury Leather-Bound Flush-Mount Albums (Parent Copies)',
      'Complimentary Sunset Pre-Wedding Portrait Session'
    ]
  },
  {
    id: 'luxury',
    name: 'LUXURY DESTINATION',
    tier: 'Platinum Coverage',
    tagline: 'Uncompromising luxury coverage for destination & royal weddings',
    idealFor: 'Destination Weddings & Multi-City Festivities',
    deliverables: [
      'Full Senior SF Studio Team Led by Sushil Kumar',
      'Comprehensive Multi-Day Coverage (Haldi, Mehndi, Sangeet, Wedding, Reception)',
      'Dual 4K Cinema Drones for Aerial Grandeur',
      'Same-Day Edit (SDE) Film Screened at Reception',
      '10-15 Minute Grand Docu-Feature Film + Reels Suite',
      'Unlimited High-Resolution Retouched Cloud Gallery',
      '3 Italian Velvet Handcrafted Heirloom Keepsake Boxes',
      'Complete Raw Footages on High-Speed SSD Drive'
    ]
  }
];

export const whyChoosePillars = [
  {
    icon: 'fa-solid fa-heart-pulse',
    title: 'AUTHENTIC MOMENTS',
    description: 'We believe real emotion beats staged poses every time. We capture the unscripted tears, belly laughs, and quiet glances that make your story uniquely yours.'
  },
  {
    icon: 'fa-solid fa-clapperboard',
    title: 'CINEMATIC STORYTELLING',
    description: 'Trained in cinematic compositions, color psychology, and immersive audio mastering so your wedding film feels like a Bollywood feature.'
  },
  {
    icon: 'fa-solid fa-crown',
    title: 'PREMIUM QUALITY',
    description: 'Equipped with top-of-the-line Sony FX-series cinema cameras, G-Master prime glass, DJI Ronin gimbals, and licensed drone technology.'
  },
  {
    icon: 'fa-solid fa-user-gear',
    title: 'PERSONALIZED EXPERIENCE',
    description: 'Every family is distinct. We tailor our shooting style, scheduling, and communication directly around your comfort and cultural traditions.'
  },
  {
    icon: 'fa-solid fa-hourglass-half',
    title: 'TIMELESS PHOTOGRAPHS',
    description: 'We prioritize natural, true-to-life skin tones and rich editorial contrast that never goes out of style fifty years from today.'
  },
  {
    icon: 'fa-solid fa-location-dot',
    title: 'LUCKNOW BASED',
    description: 'Headquartered in Gulmarg Apartment, Dainik Jagran Chauraha. We intimately know Lucknow’s finest heritage palaces, lawns, and banquet venues.'
  }
];

export const testimonialsList: TestimonialItem[] = [
  {
    id: 't1',
    couple: 'Rishabh & Ananya Srivastava',
    event: 'Wedding & Pre-Wedding',
    location: 'Taj Mahal Lucknow / Clarks Avadh',
    rating: 5,
    quote: 'Sushil Kumar ji and the SF Studio team exceeded every expectation! The pre-wedding teaser in Lucknow was magical, and our wedding cinematic film brought tears of joy to our parents. Highly recommended for anyone wanting true luxury!'
  },
  {
    id: 't2',
    couple: 'Dr. Vivek & Sneha Mishra',
    event: 'Ring Ceremony & Reception',
    location: 'Lebua Lucknow Heritage',
    rating: 5,
    quote: 'From our ring ceremony to our grand reception, the team was calm, polite, and so creative. They captured all the candid moments without making us feel awkward or tired. The photo book is like a royal artwork!'
  },
  {
    id: 't3',
    couple: 'Aman & Priyanka Verma',
    event: 'Haldi, Mehndi & 3-Day Wedding',
    location: 'Fairfield by Marriott / Gomti Nagar',
    rating: 5,
    quote: 'SF Studio is the best photography team in Lucknow! The Haldi photos are so lively and colorful. Sushil personally ensured every ritual was documented with perfection. Thank you SF Studio!'
  }
];
