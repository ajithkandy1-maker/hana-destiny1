export interface Destination {
  id: string;
  name: string;
  province: string;
  filterGroup: 'Highlands & Tea' | 'Cultural Triangle' | 'South & Coast' | 'Wildlife';
  description: string;
  image: string;
  alt: string;
  inquiryTag: string;
  bestSeason: string;
  elevationOrCoast: string;
  curatedStays: string[];
  highlights: string[];
  editorialNote: string;
}

export interface JourneyDay {
  day: string;
  title: string;
  location: string;
  summary: string;
}

export interface Journey {
  id: string;
  title: string;
  duration: string;
  daysCount: number;
  category: string;
  pricePerGuest: number;
  summary: string;
  image: string;
  alt: string;
  routeStops: string[];
  preferredTags: string[];
  accommodationTier: string;
  inclusions: string[];
  itinerary: JourneyDay[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'pets' | 'train' | 'coffee' | 'temple' | 'beach' | 'surfing' | 'restaurant' | 'favorite';
  image: string;
  alt: string;
  bestWindow: string;
  duration: string;
  atelierDetail: string;
  highlights: string[];
  relatedTag: string;
}

export interface AtelierPillar {
  id: string;
  title: string;
  description: string;
  iconName: 'design' | 'badge' | 'car' | 'award' | 'tune' | 'concierge';
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
  journeyTaken: string;
}

export const BRAND_ASSETS = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrAlXm8sblQD-u5qVcGHldrKa_b4VXuhUJWQCDwqaF1GG9ai7fWjhvINtjxGde12bJ_WGc0P9F6GSFHPlbQE7ylXXcJG7orb76WwESnT3KXRwQdYp9DsWTI6MshIbYGcsPXN1ZRhPKpKxs4NIOQqewjd1XMPMNZPzraELe5gnS3nckPpP_3SCA9Ng05x9rHChu96twtgH0tehAAlOjOPz_Q7lskxpYPP18WYcupMrXdpow',
  heroImage:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCiJ7w9so5RcIVUe4yCVpCWLOBEbM-A7JNxSA8LWUSSoMt_MvvhCcFXHnF7sOTOVRadJYiM9DEkMDxT3LgIYi-kFJMu5U_Ok4lde_2tuII56lW-c-U6hWNwcdJZFm60b7mrqlO2jouj_cwf_HCtWG9l8YQkz57vkxgjXACz8y6SGSYF66U6JK2ZXBOWUbudJCKgyhhpKdVsJSfVZmONHyo4ehYtgJTjwCUrbbDE6cmO',
  philosophyImage:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA7zNTxlyk4HXeZ7dzJAy0O_vv1YNcY-AWWdC5y5P1wM_4-Za_E5dVtNdlwpZ1ki5UtTfAT7C12_FmUIlSZJhIjEqctLl-C820pQfNoL-QDe6wy2SWRG7tZ4-9btgA8c-NPHbO4ZhKp9mhU3BsW2EULdWkbGsjNMOBYT3pST3hxselr4OTUbarE9u-hYf-L0G5IJ_sEaQJb9OixpzPuDIBjQhlirdAsJ6UbShzVAnYQ',
};

export const DESTINATIONS: Destination[] = [
  {
    id: 'ella',
    name: 'Ella',
    province: 'Highlands',
    filterGroup: 'Highlands & Tea',
    description: 'Tea plantations, iconic Nine Arch Viaduct, and cloud-veiled hiking ridges.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC1CSURkwh8eGCW8LXqUpQ7n8sHZxIjuN5eXct7OHrBW7rG7HBjkLPdTz1NZGQ49yKeGyvInI5hKo-FJujK-TuQkuX-1ep269DtaSGZRP0dpJpIqlxL0HnJtM_QTgyIHTXDzA7UY0FEDOSNgMgsdV9-jKQG2mq407LUfJsEClgYkQrJXKVGa29BRbwb0Wm2rL0Aoc8ZSRSqcIccWVtclSMllRg9hApYhOqHvRDwmO35',
    alt: 'Nine Arch Bridge Ella Sri Lanka train crossing misty green mountain forest tropical valley cinematic morning light',
    inquiryTag: 'Highlands & Ella',
    bestSeason: 'January – May',
    elevationOrCoast: '1,041m Elevation',
    curatedStays: ['Nine Skies Demodara', 'Living Heritage Koslanda', 'Zion View Boutique Sanctuary'],
    highlights: [
      'Sunrise private ridge walk to Little Adam’s Peak with hot Ceylon estate tea',
      'First-class observation carriage arrival across the Nine Arch Bridge',
      'Private chef farm-to-table spice supper in a hillside cardamom grove',
    ],
    editorialNote:
      'Tucked among cedar groves and emerald slopes, Ella moves to the rhythm of passing mountain trains and drifting valley mist.',
  },
  {
    id: 'sigiriya',
    name: 'Sigiriya',
    province: 'Cultural Triangle',
    filterGroup: 'Cultural Triangle',
    description: 'Ancient monolithic fortress, sky gardens, and fifth-century celestial frescoes.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDgQ5BOgNMFr6B7yQh37z8prxVMsRgLdbDHt4_uut9KGUcciu_zfuLWME57tWuvXQq5-PdZOUQV85a5rRh9CSr4R_gL3dJwebxOPq-xLA5zPQ4gZ4CbNF9sLe8XkS4khw9K54_ZEYbWAVN5TQ0MNgbUYNJfnLWKkXFubN-3Xs9okgnkWVwFqYcRCHPEl6wyoEGKZLWjr7InPTRFHVxdcBAXIsaGQei3KbU-KzLxi42c',
    alt: 'Sigiriya Lion Rock fortress Sri Lanka ancient archaeological citadel rising from jungle mist dramatic sunrise warm natural light',
    inquiryTag: 'Sigiriya Rock',
    bestSeason: 'Year-round (Peak Dec – Apr)',
    elevationOrCoast: 'UNESCO World Heritage',
    curatedStays: ['Water Garden Sigiriya', 'Vil Uyana Eco Sanctuary', 'Kalundewa Retreat'],
    highlights: [
      'Dawn ascent of Lion Rock with a resident archaeologist before midday warmth',
      'Private sunrise hot-air ballooning or Pidurangala ridge meditation',
      'Sunset catamaran drift across Kandalama reservoir with wild elephants at the shore',
    ],
    editorialNote:
      'King Kashyapa’s fifth-century sky citadel rises dramatically from the dry-zone canopy—an enduring monument of hydraulic and artistic genius.',
  },
  {
    id: 'kandy',
    name: 'Kandy',
    province: 'Sacred Heartland',
    filterGroup: 'Cultural Triangle',
    description: 'The Temple of the Tooth, historic botanical reserves, and highland rituals.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAqdNUreYtz1dIzSLZcIZQDo--pnCkZQvcKQbzq7Y7T8oRnwb28YEi3W2WWw7f0O-K_uCbRpczcf2QclefKtQavOpnM3a826CalX_Y8ru97fsyW7hHrWbRRTHw7Nzt05eCodEqstIt3dNG4Jv18A0aBTfMCbqw0fuV4ogxbjIvNfwAaDaSsyPBPoz-VrZNTsLL0RqE4Tfwy7Kw2vyIvVVB7PXKuxctbeC0roh31b1Vg',
    alt: 'Temple of the Sacred Tooth Relic Kandy Sri Lanka serene royal palace reflecting on lake water calm morning atmosphere',
    inquiryTag: 'Kandy Temple',
    bestSeason: 'December – April',
    elevationOrCoast: '500m Foothills',
    curatedStays: ['Kings Pavilion Kandy', 'W15 Hanthana Estate', 'Santani Wellness Kandy'],
    highlights: [
      'Private evening Thevava drumming ceremony at the Temple of the Sacred Tooth Relic',
      'Guided botanical walk through Peradeniya’s century-old palm avenues',
      'Kandyan brass & handloom atelier visit with master craftspeople',
    ],
    editorialNote:
      'The last royal capital of Ceylon cradles living Buddhist heritage, mist-kissed hills, and quiet lakeside sanctuaries.',
  },
  {
    id: 'galle',
    name: 'Galle',
    province: 'South Coast',
    filterGroup: 'South & Coast',
    description: 'Seventeenth-century Dutch ramparts, jewel boutiques, and coastal architecture.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDVkhmIrLECi5bS2DNij4UfjPObfbfxRdK9ZvquatMSwoJg9krgpHn2WG9mNBMnklZhA-VUSVNqxbs-KO0hFx-uR-33mRuk74iQwmY_Y7XQn3-imKLD40qm8_2aU8beQ4vvyWmEELaJSQsylIVpU0LOWvKkvYXy6IhQRIRsm-r6x1VIUDQ1xuGbttOqaLVtSFWwCmnKfqJOX1IXSoxxad-vLFzFh8G0dn_Sj8qGXJX4',
    alt: 'Galle Fort colonial lighthouse ramparts southern Sri Lanka ocean waves crashing warm golden hour sunlight palm trees',
    inquiryTag: 'Galle Ramparts',
    bestSeason: 'November – April',
    elevationOrCoast: 'Indian Ocean Peninsula',
    curatedStays: ['Amangalla', 'Galle Fort Hotel', 'Kahanda Kanda'],
    highlights: [
      'Architect-led heritage walk along coral-stone bastions and Dutch courtyards',
      'Private sapphire & gemologist consultation in Pedlar Street',
      'Sunset drinks overlooking Flag Rock followed by courtyard degustation dining',
    ],
    editorialNote:
      'Inside UNESCO-listed coral walls, whitewashed colonial mansions now house quiet courtyard hotels, independent galleries, and spice-scented kitchens.',
  },
  {
    id: 'nuwara-eliya',
    name: 'Nuwara Eliya',
    province: 'Tea Country',
    filterGroup: 'Highlands & Tea',
    description: 'Colonial estates, crisp cool mountain air, and premier Ceylon single origin harvests.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC6lyzmZw1TJsnfB9Ic_oWjKhyU_fGfBi36U177URI4oBrxWr9iy-MuLYMxSf_4nfcEmxbgWJy-JPBuY89n-2OpX56FbvT8yCYEtGBGmF9wG0X2Y9kT5ZSDoxAU0eZbWsOd5DYLXIdLX7_wB6v_zf3sPoPL2RTyv_9Gs3G00lLJ2c8NSqNzoa22T8Wkz1A1fbkb4limqGh1pyLFoANc0Z7OqnZkFWDME8DIi7XqRBg_',
    alt: 'Nuwara Eliya colonial tea bungalow surrounded by manicured gardens and rolling green tea fields under soft mountain clouds',
    inquiryTag: 'Highlands & Ella',
    bestSeason: 'February – May',
    elevationOrCoast: '1,868m Tea Plateau',
    curatedStays: ['Ceylon Tea Trails', 'Goatfell Bungalow', 'Grand Hotel Heritage Wing'],
    highlights: [
      'Private master tea planter walk & Silver Tips white tea tasting',
      'Dawn trek across Horton Plains cloud forest to World’s End',
      'Fireside high tea in a restored 1920s planter’s bungalow',
    ],
    editorialNote:
      'High above the island’s tropical lowlands, manicured tea hedges wrap rolling valleys in cool mist and timeless planter hospitality.',
  },
  {
    id: 'mirissa',
    name: 'Mirissa',
    province: 'Maritime Coast',
    filterGroup: 'South & Coast',
    description: 'Golden horseshoe bays, private catamaran cruises, and seasonal blue whale sightings.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCprb7Uu-_QmFyvpCx3iYijbnKL_b4jhe9SFrb2ijwPOBXfYcPy9b-ltSN8fZ5c9sbtwWOhDYWU_6g8Y0VdvRGJ75yjiUQTLiMEsNw4ce1YG5mNhj2pr3jc81TMvWX134mvx_dd3a7uNwqfZ6ZT8vDfwf1gqrDSzxhjZonWWkV-LUpWBQEP5inANx0G6W2nYer_HxGBZAB-Whn5-UhQTBhAMW-8cuwuYj6BIP5tU61o',
    alt: 'Mirissa beach palm tree grove coconut hill turquoise blue Indian ocean water Sri Lanka sun-drenched serene morning',
    inquiryTag: 'Mirissa Beaches',
    bestSeason: 'November – April',
    elevationOrCoast: 'Southern Reefs',
    curatedStays: ['Cape Weligama', ' Malabar Hill', 'Lantern Boutique Hotel'],
    highlights: [
      'Private chartered catamaran voyage with marine biologist for blue whales',
      'Cliffside sunset dining above Weligama & Mirissa bays',
      'Secluded cove snorkelling with green sea turtles at dawn',
    ],
    editorialNote:
      'Where deep continental-shelf waters pass close to palm-fringed coves, Mirissa offers effortless maritime serenity.',
  },
  {
    id: 'yala',
    name: 'Yala',
    province: 'Wildlife Sanctuary',
    filterGroup: 'Wildlife',
    description: 'Private 4x4 safaris seeking the elusive Sri Lankan leopard, sloth bears, and wild elephants.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCc26t99eXhmg78waadDVQqbWrEg9SE0dLRDrrqUxgB-6YP7Fsxiq1ah8AgQ4OGmb6B-vMpEMdvgJ2KnlZHDNaqCveifSLDAsulTLC2AapmlU4xRY3CZyJdFWXSJTfwpFwEKnozPdLj3jZOAZKVaYymY1QPJ41Mtv2z_oP6m_t8AQRcjBM0CLF55RL6m3CWn4xRC4yfsdwKNKNcW7bnbO7GZbPSq5RsvCHVT8UP8X3p',
    alt: 'Sri Lankan leopard resting on granite boulder Yala National Park dry zone wilderness golden late afternoon safari atmosphere',
    inquiryTag: 'Yala Leopard Safari',
    bestSeason: 'February – July',
    elevationOrCoast: 'Coastal Dry-Zone Wilderness',
    curatedStays: ['Wild Coast Tented Lodge', 'Chena Huts by Uga', 'Leopard Trails Bespoke Camp'],
    highlights: [
      'Dawn & dusk game drives in custom open-top Land Cruisers with senior trackers',
      'Quiet Block V & Lunugamvehera buffer explorations away from crowds',
      'Lantern-lit bush dining beside coastal sand dunes under Southern Cross skies',
    ],
    editorialNote:
      'Granite outcrops, monsoon lagoons, and thorny scrubland shelter one of the highest densities of leopards on earth.',
  },
  {
    id: 'bentota',
    name: 'Bentota',
    province: 'Gold Coast',
    filterGroup: 'South & Coast',
    description: 'Geoffrey Bawa architectural gardens, mangrove river safaris, and tranquil sand spits.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB8KR2nFsCbDq9zBNqiUHdavR16P-nwV_qykSSGH-_9h7Nqanx6zis-SuHGz9fVRb9wMe4ST5DddKih64IAmxxlJunFHRtGt-YSbylLJJWm2HgXfRNuq93eqevaZ9RF1Ly0cO3QFr9escZXxHKdaH-5atD1-ysj2pRI6-A9ccNNWcDJFoAzgK4n3N3XcLfKZDgQiLymnrrYiZR2efPvIcjWadh4Yt2Q45KpUFgHarII',
    alt: 'Bentota tropical river lagoon secluded sand spit luxury private villa architectural sanctuary warm calm waters',
    inquiryTag: 'Mirissa Beaches',
    bestSeason: 'November – April',
    elevationOrCoast: 'River & Lagoon Peninsula',
    curatedStays: ['Lunuganga Country Estate', 'Tarus Villas Bentota', 'KK Beach'],
    highlights: [
      'Private guided tour of Geoffrey Bawa’s iconic Lunuganga garden sanctuary',
      'Early-morning electric boat glide through Bentota River mangroves',
      'Bespoke Ayurvedic physician consultation and restorative seaside spa ritual',
    ],
    editorialNote:
      'A serene river peninsula where tropical modernism meets calm lagoon waters, ideal for unhurried beginnings or final coastal rest.',
  },
];

export const JOURNEYS: Journey[] = [
  {
    id: 'classic-sri-lanka',
    title: 'The Classic Sri Lanka',
    duration: '7 Days',
    daysCount: 7,
    category: 'Culture · Highlands · Coast',
    pricePerGuest: 2450,
    summary:
      'Colombo, Sigiriya rock fortress, Sacred Kandy, scenic highland train ride to Ella, and the ramparts of Galle Fort.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBJUHvuNXyWI1XWTLkXHQjkMBIFExXFE7ke417OMjdqiZAp40OXgFca1COESoCb5q6kEVqDqY75xhIv-0ohkhsn5YMDMxMDpTXjoHNaBxho2CIaQWpN6goZ6KstGih4EY1eYUOfp-yawS3H7NfLJh-NZ9XDlAXVpQYJuvXgYc4roWOCQvjNt76oLt0jBUxFgxswKHea8XkCOa5H2v-AdTQSiJBX7CGga6Z8sQpqAg0M',
    alt: 'Luxury boutique colonial villa pool overlooking Sri Lankan highlands lush jungle greenery serene morning mist',
    routeStops: ['Colombo', 'Sigiriya', 'Kandy', 'Ella', 'Galle Fort'],
    preferredTags: ['Sigiriya Rock', 'Kandy Temple', 'Highlands & Ella', 'Galle Ramparts'],
    accommodationTier: '5-Star Heritage Villas & Tea Bungalows',
    inclusions: [
      'Private luxury hybrid SUV with dedicated English-speaking chauffeur-guide',
      'First-class observation carriage tickets on the Kandy-to-Ella highland railway',
      'All UNESCO archaeological & temple entrance permits with private historians',
      'Daily artisanal breakfast and three curated private dining experiences',
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Arrival & Cinnamon Gardens Welcome',
        location: 'Colombo',
        summary: 'VIP airport meet-and-greet, transfer to a colonial residence in Colombo 07, and an evening architectural walk.',
      },
      {
        day: 'Day 02',
        title: 'Monoliths & Jungle Sanctuaries',
        location: 'Sigiriya',
        summary: 'Journey north to your eco-luxury water villa; sunset boat excursion on Kandalama Lake watching wild elephants.',
      },
      {
        day: 'Day 03',
        title: 'Dawn Ascent of Lion Rock',
        location: 'Sigiriya to Kandy',
        summary: 'Early ascent of Sigiriya Rock Fortress with our resident historian before continuing via spice gardens to Kandy.',
      },
      {
        day: 'Day 04',
        title: 'Sacred Ceremonies & Highland Rails',
        location: 'Kandy to Ella',
        summary: 'Morning blessing at the Temple of the Tooth, followed by the iconic scenic train ascent into misty tea country.',
      },
      {
        day: 'Day 05',
        title: 'Tea Estates & Nine Arch Mist',
        location: 'Ella',
        summary: 'Private estate tea plucking and tasting at dawn, ridge walk above Ella Gap, and afternoon spa recovery.',
      },
      {
        day: 'Day 06',
        title: 'Descent to the Southern Ramparts',
        location: 'Galle Fort',
        summary: 'Drive south to the Indian Ocean coast for a twilight heritage stroll along Galle’s seventeenth-century bastions.',
      },
      {
        day: 'Day 07',
        title: 'Coastal Morning & Departure',
        location: 'Galle to Colombo',
        summary: 'Unhurried courtyard breakfast and expressway chauffeur transfer to Bandaranaike International Airport.',
      },
    ],
  },
  {
    id: 'island-explorer',
    title: 'Island Explorer',
    duration: '10 Days',
    daysCount: 10,
    category: 'Grand Island Tour',
    pricePerGuest: 3600,
    summary:
      'Comprehensive route uncovering UNESCO ruins, misty Ceylon tea hills, leopard tracking in Yala, and secluded southern coves.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuArUPkK6IaI5MOSrLRBiuMnpt4MCWQB-7sfKLLUdC5_2UJCjGeJ5CqebnmdRnSXPjL2W5UFfstIHAWJx8iXN86pyJwT23rUW_22eJKxRFVGZr_XwIorqG0MFPQoZyYTkXBr4An_5LXKjYsNIxWw6G_hI58eJpgsxb34JBWZvTzm_yN-vwuB4cFaP2utPE5qBbBM46I2_B6kEfTqdZ7jmVc2zxcwpgl2MQnaJ8lNsT3s',
    alt: 'Traditional luxury safari tent suite in Sri Lanka private deck nature view wild safari park setting dusk lantern light',
    routeStops: ['Cultural Triangle', 'Kandy', 'Nuwara Eliya', 'Ella', 'Yala', 'Mirissa', 'Galle'],
    preferredTags: ['Sigiriya Rock', 'Highlands & Ella', 'Yala Leopard Safari', 'Mirissa Beaches', 'Galle Ramparts'],
    accommodationTier: 'Relais & Châteaux Estates & Tented Safari Lodges',
    inclusions: [
      'Private luxury chauffeur-guide & specialist wildlife tracker in Yala',
      '2 private 4x4 safari drives + luxury tented coastal sanctuary stay',
      'Private tea planter’s luncheon & estate tour in Nuwara Eliya',
      '24/7 Colombo atelier concierge & seamless luggage handling',
    ],
    itinerary: [
      {
        day: 'Days 01–03',
        title: 'Ancient Kingdoms & Dambulla Caves',
        location: 'Cultural Triangle',
        summary: 'Explore Polonnaruwa’s medieval ruins by vintage bicycle, ascend Sigiriya at dawn, and dine beside paddy fields.',
      },
      {
        day: 'Days 04–05',
        title: 'Kandyan Heritage & Tea Highlands',
        location: 'Kandy & Nuwara Eliya',
        summary: 'Sacred Tooth Relic ritual, Peradeniya botanical walk, and fireside stay in an authentic 1920s tea bungalow.',
      },
      {
        day: 'Days 06–07',
        title: 'Cloud Ridges & Leopard Country',
        location: 'Ella to Yala',
        summary: 'Scenic rail crossing over Nine Arch Viaduct, descending to luxury coastal tented suites bordering Yala National Park.',
      },
      {
        day: 'Days 08–10',
        title: 'Whales, Reefs & Dutch Bastions',
        location: 'Mirissa & Galle',
        summary: 'Private catamaran dawn voyage along the southern shelf, culminating in two tranquil nights inside Galle Fort.',
      },
    ],
  },
  {
    id: 'romantic-sri-lanka',
    title: 'Romantic Sri Lanka',
    duration: '8 Days',
    daysCount: 8,
    category: 'Romance · Wellness',
    pricePerGuest: 3150,
    summary:
      'Secluded boutique hideaways, Ayurvedic spa rituals, private catamaran excursions, and intimate seaside dinners under constellations.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC3-2yuk-8i21_jdYW_caJ172Xi13DQiCx2-Sol6h-rfA16c1_BrxJVMR1WBMHh86QBpfNzdnUbGEotsQyMCNHDsIL6gEFgOzzXaQmehzxDVFPhI8z_vgPo739u3ePDkk_3q4gbNszyNa5xybR4xyxsr8BqxAqlm8aywLrVrQTn0FRaYE2suSezziHTk4QagaCfQWOufdYMzqHCjEBctYqUuvx04-FJ5QYcZBEmQCHq',
    alt: 'Couples private candlelit dinner under coconut palms on secluded tropical Sri Lankan beach turquoise sunset water',
    routeStops: ['Kandy Hills', 'Tea Country', 'Bentota Lagoon', 'Galle & Mirissa'],
    preferredTags: ['Kandy Temple', 'Highlands & Ella', 'Mirissa Beaches', 'Galle Ramparts'],
    accommodationTier: 'Adults-Focused Pool Villas & Wellness Sanctuaries',
    inclusions: [
      'Couples Ayurvedic consultation & bespoke herbal spa rituals',
      'Private candlelit beach pavilion dinner with personal chef',
      'Private sunset yacht charter from Weligama Bay',
      'Chauffeured luxury sedan with flexible unhurried daily start times',
    ],
    itinerary: [
      {
        day: 'Days 01–02',
        title: 'Mountain Wellness Sanctuary',
        location: 'Kandy Foothills',
        summary: 'Arrive directly to a ridge-top minimalist wellness estate with infinity valley views and restorative Ayurvedic treatments.',
      },
      {
        day: 'Days 03–04',
        title: 'Private Tea Bungalow Seclusion',
        location: 'Hatton & Ella',
        summary: 'Private estate lake kayak, aromatic spice-garden picnic, and misty highland rail journey in reserved first-class seats.',
      },
      {
        day: 'Days 05–06',
        title: 'Lagoon Architecture & Calm Waters',
        location: 'Bentota',
        summary: 'Explore Geoffrey Bawa’s Lunuganga estate, cruise quiet mangroves at dusk, and unwind in your private plunge-pool villa.',
      },
      {
        day: 'Days 07–08',
        title: 'Starlit Shores & Galle Ramparts',
        location: 'Mirissa & Galle',
        summary: 'Sunset catamaran sail with chilled champagne and an intimate farewell dinner lit by palm-oil lanterns by the surf.',
      },
    ],
  },
  {
    id: 'wild-sri-lanka',
    title: 'Wild Sri Lanka',
    duration: '6 Days',
    daysCount: 6,
    category: 'Wild Nature · Safaris',
    pricePerGuest: 2200,
    summary:
      'Naturalist-led safaris across Yala and Wilpattu, river glamping, rainforest canopy trails, and conservation deep-dives.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDNShkIsHK6Xuzl0tAfKK0s-lunhP1AUtxs7cjuLweRxV9BtCnNAE5F3GOxCYfRTZ_TfetzlIMaU3srNLzStODPQTK0tF1CC4kWUEuyCF1K-ria_Gfa8zr3VafsfNWwPLD3jQ452-JMsCdNOiuQiqcbnPQc2nOHcr3IR_C9de3CtLPqtNwqHHRUGkeDyJ3sxsow2cknJFJH7vrsj4uCC859XxEzyT3o5nJN-EmApZqI',
    alt: 'Herd of wild Asian elephants drinking at watering hole Udawalawe National Park Sri Lanka acacia trees golden sunset safari',
    routeStops: ['Wilpattu', 'Minneriya / Kaudulla', 'Udawalawe', 'Yala'],
    preferredTags: ['Yala Leopard Safari', 'Sigiriya Rock'],
    accommodationTier: 'Naturalist Tented Camps & Rainforest Eco-Lodges',
    inclusions: [
      'Accompaniment by a licensed Sri Lankan wildlife naturalist throughout',
      '5 private bespoke 4x4 safari drives in custom photographic Land Cruisers',
      'Conservation briefing & elephant transit sanctuary visit',
      'All park conservation fees, gourmet bush picnics, and chilled refreshments',
    ],
    itinerary: [
      {
        day: 'Days 01–02',
        title: 'Wilderness Lakes of Wilpattu',
        location: 'Wilpattu National Park',
        summary: 'Track sloth bears and leopards among ancient natural villus (sand-rimmed lakes) from an intimate bush camp.',
      },
      {
        day: 'Day 03',
        title: 'The Great Elephant Gathering',
        location: 'Minneriya & Kaudulla',
        summary: 'Witness matriarchal herds of wild Asian elephants grazing along ancient dry-zone reservoir shores.',
      },
      {
        day: 'Days 04–05',
        title: 'Granite Outcrops of Yala',
        location: 'Yala Block I & V',
        summary: 'Full-day ethical leopard tracking with telemetry-free field craft and golden-hour photography stops.',
      },
      {
        day: 'Day 06',
        title: 'Southern Wet-Zone Birds & Departure',
        location: 'Sinharaja Edge to Colombo',
        summary: 'Morning endemic birdwalk with a botanist before a smooth southern expressway transfer to Colombo.',
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'wildlife-safari',
    title: 'Wildlife Safari',
    subtitle: 'Track leopards & elephants',
    iconName: 'pets',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBYCaoinmGBP-dvoVEw_ueT5TY4K3cVgeQcBQiFkrX8DgbMfIhk23LoakKOKMaDDaCsqJw9y9FRgb89PoxBfNDnY5ImYwpKAaoS6zUkOSJVklpKNP4CDpVXgsIwnRYy3oGoXcQfM4Df18EcArK9F5zqidXqsrYxqMe5SeOhSDXMDWvqmpC7Ad9ZSXHJp0jQkTZ7gUukCao5ENhuMgQRRPS43YXfhpcQGWxwBUjMeuCm',
    alt: 'Open top 4x4 safari vehicle Sri Lanka wildlife park spotting wild spotted deer and majestic peacock in jungle clearing',
    bestWindow: 'February – September',
    duration: 'Half or Full-Day Private Drive',
    atelierDetail:
      'Our custom-modified safari jeeps enter quiet park gates ahead of day-tripper convoys, guided by certified trackers who read alarm calls and pugmarks.',
    highlights: [
      'Private photographic seating with beanbag camera rests and chilled towels',
      'Gourmet linen bush breakfast served beside tranquil jungle lagoons',
      'Ethical wildlife distancing protocols certified by local conservationists',
    ],
    relatedTag: 'Yala Leopard Safari',
  },
  {
    id: 'highland-trains',
    title: 'Scenic Highland Trains',
    subtitle: 'First class vintage carriages',
    iconName: 'train',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDzlcDLl43HMCutfaqc-UdtI-GWcjNRGEtN3TQWEzw6T5tJ2MH6HI1VVG0wjOPWAms-XQ2dLHl5giiCZRp39x74Gt5fUZTD8O1bl_2eJCPSkHeBQsHjZj0OMzO_p1w66fZwn3G_h0C8luHX81tKi14iIdRP2_E9rYoZMp9OeZO0O4sO1ru9os0-zmTn-26lkyQWzcXFvl8RUjxY09SA8_-evLGGGSyAbBx26q0ZwYHt',
    alt: 'Blue vintage Sri Lanka train winding through high mountain tea estates near Ella passenger looking out scenic open carriage window',
    bestWindow: 'Year-round',
    duration: '3–4 Hours (Curated Best Leg)',
    atelierDetail:
      'Rather than enduring the full crowded transit, we reserve premier observation seats for the most dramatic misty stretch from Nanu Oya to Demodara while your chauffeur transports your luggage ahead.',
    highlights: [
      'Guaranteed reserved seats on the panoramic valley side',
      'Freshly brewed Ceylon tea and estate pastries packed for the carriage',
      'Seamless chauffeur collection right at Ella or Demodara station',
    ],
    relatedTag: 'Highlands & Ella',
  },
  {
    id: 'tea-plantation-tours',
    title: 'Tea Plantation Tours',
    subtitle: 'Private estate tea tastings',
    iconName: 'coffee',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCOjQ9d2gFq_h085V7_jCFizctbnZ0d9mtMjhcEIRyAAWM3Ccp3GwZqd0jkZYy8XORJB2wRuoJhowFlyG7S2MzhWaXButOMjaK9-_9gSEC9XC9rVB1Nz6u2PU7OgB766Zb2KqUOWqWKUIYo-nuEkcmHUjz5uz358xZT4H_xsMpN1kwvwvQXyKWJVdP79hZ312qrOPHDAuIu4zQyyMYBXT681inlkpr5ZI3kf8xuqGNt',
    alt: 'Sri Lankan woman smiling gently plucking tea leaves in lush green Ceylon tea estate sunny clear morning mountain backdrop',
    bestWindow: 'January – May',
    duration: 'Morning Estate Immersion',
    atelierDetail:
      'Walk century-old terraced slopes with a senior estate superintendent, learn the delicate art of two-leaves-and-a-bud plucking, and taste rare Silver & Golden Tips.',
    highlights: [
      'Behind-the-scenes heritage factory rolling & oxidation walkthrough',
      'Comparative single-estate tasting across Dimbula, Nuwara Eliya, and Uva terroirs',
      'Private verandah luncheon prepared by the bungalow’s estate chef',
    ],
    relatedTag: 'Highlands & Ella',
  },
  {
    id: 'cultural-immersion',
    title: 'Cultural Immersion',
    subtitle: 'Ancient sacred ceremonies',
    iconName: 'temple',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDYYdbALdDVr80Ap72mpIpQBEiKGshjtW_o2LaC3wQSYQASwdEaY3GM6vpRcRD2JBGjvx_8FF6uCyMwQ1UIscPACVeQf3CcZWArIe-jeGY7BtOMYxwzbdIDpqbFXQpNdsVJEhEllRWguHZuO-cKgQP6i-dRq_XO-D9TOz0DYq39wGclx-Uw7G-Xo1vFfDqycCwdHVcuOJY1gsnK_lbpbkLKFkA-jVClOwJ93yees_JW',
    alt: 'Traditional Sri Lankan Kandyan dancers performing in ornate ceremonial dress and headdresses illuminated by oil lamps',
    bestWindow: 'Year-round (Esala Perahera in Jul/Aug)',
    duration: 'Evening Rituals & Private Walks',
    atelierDetail:
      'Step beyond guidebook circuits into living monasteries, private Kandyan drum workshops, and quiet twilight oil-lamp offerings alongside cultural scholars.',
    highlights: [
      'Private after-hours conversation with an architectural historian',
      'Preferred viewing access during seasonal Kandyan pageants',
      'Traditional artisan visits: Dumbara weavers and temple woodcarvers',
    ],
    relatedTag: 'Kandy Temple',
  },
  {
    id: 'tropical-coastlines',
    title: 'Tropical Coastlines',
    subtitle: 'Secluded cove retreats',
    iconName: 'beach',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCEDjFJFEtY4NeeL3raXSync9lyv4w8txOyTgBdctih-JaLWMZvOOWx_hWwbHqy8JbQPOX-wESFUQow6LTEdHFh3IcQtwO-zrhTQrMVAvQhv7K9uonHmRS2C1TVDbcfZiOXAMxhRaI8cQ8wpPghJd6Axwbk43W9bNo42OuPEo-DDPw9bh2ARwkMHSmTiNwhC6A7PdwYvoS3gtpZ1VOuX2cPEZP7gEFLWXWrxwgXOAvU',
    alt: 'Pristine white sand Sri Lankan beach clear turquoise gentle ocean surf shaded by leaning coconut palm trees sunny day',
    bestWindow: 'Nov – Apr (South/West) · May – Sep (East)',
    duration: 'Multi-Day Coastal Sanctuary',
    atelierDetail:
      'Because Sri Lanka enjoys two alternating monsoons, our curators always route you to sun-drenched, tranquil bays—whether Tangalle’s wild coves or Passikudah’s turquoise lagoon.',
    highlights: [
      'Private beachfront villas vetted for privacy and reef swimming',
      'Sunset stilt-fishermen coastal photography stops along Ahangama',
      'In-villa Ayurvedic massage pavilions listening to the Indian Ocean',
    ],
    relatedTag: 'Mirissa Beaches',
  },
  {
    id: 'adventure-activities',
    title: 'Adventure Activities',
    subtitle: 'Surfing, hiking & rafting',
    iconName: 'surfing',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD4l5l2dzQnUnxgq1-LZAlAVy3YiNZ5wPmhVWHaHKwBqwGzmZNcfZUIDmUlg3GR-qR0tECvGLDvzpniW-A3fMJkvUB3rRm8TDo-9Qu8lYTpBdOsQURpxgJaYE3HGlNEkYqulOObJlAVCHs3Obpt1VYmXgmi5MkrSufaOuogjN5r55BJIVaV88Kvmo8hd6hFiReEaXkFATNDThfLYIWSM2OatredLhtuHqhAx7kw6p5L',
    alt: 'Surfer catching glassy morning turquoise wave in southern Sri Lanka golden sunrise water reflection tropical palm shoreline',
    bestWindow: 'Seasonally Tailored by Coast',
    duration: 'Guided Half-Day Expeditions',
    atelierDetail:
      'From dawn longboarding sessions in Weligama and private white-water rafting in Kitulgala to cloud-forest ridges in the Knuckles Range, adventure stays effortless and safe.',
    highlights: [
      'Private ISA-certified surf coaching at uncrowded morning breaks',
      'Guided Pekoe Trail hiking segments through remote highland villages',
      'Sea kayaking through cinnamon-scented coastal lagoons',
    ],
    relatedTag: 'Mirissa Beaches',
  },
  {
    id: 'local-culinary-art',
    title: 'Local Culinary Art',
    subtitle: 'Chef-led spice market tours',
    iconName: 'restaurant',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD8M6HBmWmZ60yLToA1wBlfu4hzt4p_64RUgGmwUyG8C0lHi0P8CYlnwNb3BIHRbuDblStH3_pWT6BGP_mdE8HSSGDRrGmognDmoP_KvGHa9cAXhBbt6NhvEI0QS8O6uwW1vYnKnaJYH3LEEfbB07aqK5Tq4Aoeciy_JqP9oYgYBWl3sKDOnGFmUQ0Plr6SGLWX8Y0GdWOLqgTDw9ECvaNqugBGHcE35eMhXOS6Gsf0',
    alt: 'Traditional Sri Lankan clay pot feast with coconut sambol fragrant curry rice spices served in an open garden pavilion',
    bestWindow: 'Year-round',
    duration: '3–4 Hours Market & Kitchen',
    atelierDetail:
      'Forage fragrant wild curry leaves, Ceylon true cinnamon, and heirloom rice alongside a local matriarch or heritage chef before cooking over clay hearth embers.',
    highlights: [
      'Morning walk through vibrant coastal or highland spice markets',
      'Hands-on clay-pot curry & hand-ground coconut sambol masterclass',
      'Paired with boutique botanical infusions and palm toddy cocktails',
    ],
    relatedTag: 'Galle Ramparts',
  },
  {
    id: 'romantic-retreats',
    title: 'Romantic Retreats',
    subtitle: 'Secluded private sanctuaries',
    iconName: 'favorite',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBWidi2wCz7bKp64s-3iDZLwD-_sAvMhKbnfiL60d_e4ZgoXoEBMuXNcCKvlQxy3PnvJey5k2bAyboW6OJaJFru5N1IFV0NnF-OGpSLkQu9IJy5X3OZsOSD-QyBnpt0pb1acXluPVxrn_bd_2A7Sg0ldxles1ywq9rM9CgIom-ENt5M-V6P4rKpdBt49jCgn00MMkJoFvZ-Y8SJdQaaVkyHQnEsXLv79JAuxaOLNcCC',
    alt: 'Luxury infinity pool at sunset overlooking lush Sri Lankan rainforest valley two champagne glasses on edge',
    bestWindow: 'Year-round',
    duration: 'Curated Honeymoon & Milestone Stays',
    atelierDetail:
      'Intimate sanctuaries hidden in rainforest canopies and secluded cliffside coves—chosen for unhurried mornings, private plunge pools, and thoughtful celebratory touches.',
    highlights: [
      'Candlelit treehouse, boulder, or seaside dining set exclusively for two',
      'Private morning infinity-pool floating Ceylon breakfast',
      'Bespoke floral & oil-lamp welcome ceremonies at arrival',
    ],
    relatedTag: 'Galle Ramparts',
  },
];

export const ATELIER_PILLARS: AtelierPillar[] = [
  {
    id: 'tailored',
    title: 'Tailored Itinerary Planning',
    description:
      'Every route is conceived from your travel aspirations, balancing unhurried rest with rare cultural access.',
    iconName: 'design',
  },
  {
    id: 'naturalists',
    title: 'Licensed Naturalists & Historians',
    description:
      'Our guides are certified storytellers, botanists, and wildlife trackers fluent in the subtle nuances of Ceylon.',
    iconName: 'badge',
  },
  {
    id: 'fleet',
    title: 'Chauffeured Executive Fleet',
    description:
      'Glide effortlessly between provinces in climate-controlled luxury hybrid vehicles driven by experienced professional chauffeurs.',
    iconName: 'car',
  },
  {
    id: 'access',
    title: 'Authentic Sri Lankan Access',
    description:
      'Private after-hours temple visits, family estate luncheons, and artisanal encounters closed to conventional tour buses.',
    iconName: 'award',
  },
  {
    id: 'flexibility',
    title: 'Flexible Travel Customization',
    description:
      'Adapt your itinerary dynamically along the road. Extra morning in the tea clouds or sunset whale cruise? We adjust fluidly.',
    iconName: 'tune',
  },
  {
    id: 'concierge',
    title: '24/7 Dedicated Concierge',
    description:
      'Direct round-the-clock WhatsApp support with our Colombo operations team throughout your entire journey across the island.',
    iconName: 'concierge',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'vance',
    quote:
      '“The highland train journey and colonial tea estate stay arranged by Travel Ceylon were beyond expectations. Every detail was seamless, our chauffeur guide Rohan was pure magic, and the quiet pace allowed us to truly absorb Sri Lanka.”',
    author: 'Eleanor & James Vance',
    location: 'London, United Kingdom',
    journeyTaken: 'The Classic Sri Lanka · 7 Days',
  },
  {
    id: 'park',
    quote:
      '“Tracking leopards in Yala with our private naturalist was the thrill of a lifetime. The luxury tented lodge and candlelit jungle dinners felt like a movie set. Highly recommend their Romantic itinerary.”',
    author: 'Min-ho & Ji-woo Park',
    location: 'Seoul, South Korea',
    journeyTaken: 'Island Explorer · 10 Days',
  },
  {
    id: 'weber',
    quote:
      "“Their focus on boutique architecture and authentic village visits separated this from any vacation we've taken. The WhatsApp concierge was instantly responsive whenever we fancied an impromptu coastal stop.”",
    author: 'Dr. Markus Weber',
    location: 'Munich, Germany',
    journeyTaken: 'Romantic Sri Lanka · 8 Days',
  },
];

export const PREFERRED_REGION_OPTIONS = [
  'Sigiriya Rock',
  'Highlands & Ella',
  'Galle Ramparts',
  'Kandy Temple',
  'Yala Leopard Safari',
  'Mirissa Beaches',
] as const;

export const LEGAL_DOCUMENTS = {
  privacy: {
    title: 'Privacy Charter',
    subtitle: 'Travel Ceylon Atelier (Pvt) Ltd · Guest Confidentiality',
    sections: [
      {
        heading: 'Discreet Personal Data Stewardship',
        body: 'Personal itinerary details, passport numbers for wildlife park or rail permits, dietary notes, and WhatsApp preferences are encrypted and retained solely by your assigned Colombo travel designer and licensed chauffeur-guide.',
      },
      {
        heading: 'Zero Third-Party Solicitation',
        body: 'Travel Ceylon never sells, rents, or shares guest contact details with external marketing brokers. Partner boutique villas and conservation reserves receive only the minimum details required for seamless check-in and private hosting.',
      },
      {
        heading: 'Data Erasure on Request',
        body: 'Guests may request full deletion of inquiry records or post-journey travel archives at any moment by writing to concierge@travelceylon.lk.',
      },
    ],
  },
  terms: {
    title: 'Terms of Bespoke Travel',
    subtitle: 'Private Expeditions & Flexible Booking Standards',
    sections: [
      {
        heading: 'Bespoke Proposal & Confirmation',
        body: 'Every itinerary proposal is held complimentary for 7 days while boutique suites, first-class rail carriages, and naturalist slots are provisionally secured. A 25% atelier deposit confirms all ground arrangements.',
      },
      {
        heading: 'Dynamic On-Road Flexibility',
        body: 'Minor daily adjustments—such as shifting departure times, adding a tea estate tasting, or extending a coastal lunch—are accommodated seamlessly by your chauffeur and 24/7 Colombo concierge.',
      },
      {
        heading: 'Weather & Monsoon Stewardship',
        body: 'Should unexpected tropical weather affect a scheduled outdoor excursion, our atelier proactively substitutes equivalent indoor heritage, culinary, or wellness experiences at no additional coordination fee.',
      },
    ],
  },
  protocol: {
    title: 'Guest Protocol & Low-Impact Charter',
    subtitle: 'Travelling Gently Through Sri Lanka',
    sections: [
      {
        heading: 'Sacred Site Etiquette',
        body: 'At Buddhist and Hindu sanctuaries including Kandy and Anuradhapura, shoulders and knees are covered and footwear is removed. Our chauffeurs carry fresh linen wraps and water for every temple visit.',
      },
      {
        heading: 'Ethical Wildlife Distance',
        body: 'Inside Yala, Wilpattu, and Udawalawe, Travel Ceylon trackers maintain strict minimum distances from leopards, sloth bears, and elephant herds—never crowding sightings or driving off designated tracks.',
      },
      {
        heading: 'Plastic-Free Fleet Standard',
        body: 'Each executive vehicle carries chilled glass water flasks refilled daily at certified purification stations, eliminating single-use plastic bottles across your entire journey.',
      },
    ],
  },
};
