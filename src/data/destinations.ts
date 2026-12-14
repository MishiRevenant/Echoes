/* Shared destinations data — plain TS, no React, safe for both server and client */

import { trips, type Trip } from './trips';

export interface DestinationImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface DestinationData {
  slug: string;
  name: string;
  region: string;
  tagline: string;
  description: string;
  longDescription: string;
  coordinates: [number, number];
  altitude: string;
  bestTimeToVisit: string;
  heroImage: string;
  gallery: DestinationImage[];
  highlights: string[];
}

const destinationData: DestinationData[] = [
  {
    slug: 'cusco',
    name: 'Cusco & Sacred Valley',
    region: 'Cusco Region',
    tagline: 'Living Inca Capital & Sacred Valley of the Incas',
    description:
      'Explore the historic Plaza de Armas and Qoricancha Temple before venturing into the Sacred Valley’s weaving villages, salt ponds, concentric terraces, and high Andean peaks.',
    longDescription:
      'Once the center of the Inca Empire, Cusco blends monumental Inca stonework, cobbled streets, and colonial architecture into a vibrant highland hub. Beyond the city center, our itineraries traverse the outskirts of Tambomachay, Qenko, and the megalithic fortress of Sacsayhuamán, and wind through the Sacred Valley—visiting Quechua weavers in Chinchero, the family-harvested terraced salt ponds of Maras, the concentric agricultural sinkholes of Moray, the pink-granite temples of Pisac, the living Inca town of Ollantaytambo, and the mineral-striped heights of Rainbow Mountain.',
    coordinates: [-13.5319, -71.9675],
    altitude: '3,399 m / 11,152 ft (up to 5,036 m / 16,522 ft at Rainbow Mountain)',
    bestTimeToVisit: 'April to October (dry Andean season)',
    heroImage: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Catedral%2C_Plaza_de_Armas%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_73.JPG/1920px-Catedral%2C_Plaza_de_Armas%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_73.JPG', // TODO: replace with client photo
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Catedral%2C_Plaza_de_Armas%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_73.JPG/1920px-Catedral%2C_Plaza_de_Armas%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_73.JPG', // TODO: replace with client photo
        alt: 'Plaza de Armas and Qoricancha Temple stonework in historic Cusco',
        caption: 'Cusco historic center, Plaza de Armas, and Qoricancha Temple',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Sacsayhuaman%2C_Cusco%2C_Peru.jpg/1920px-Sacsayhuaman%2C_Cusco%2C_Peru.jpg', // TODO: replace with client photo
        alt: 'Megalithic zigzag walls of Sacsayhuamán overlooking Cusco',
        caption: 'Tambomachay, Qenko, and the megalithic walls of Sacsayhuamán',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Salineras_de_Maras%2C_Maras%2C_Per%C3%BA%2C_2015-07-30%2C_DD_08.JPG/1920px-Salineras_de_Maras%2C_Maras%2C_Per%C3%BA%2C_2015-07-30%2C_DD_08.JPG', // TODO: replace with client photo
        alt: 'Traditional Quechua textile dyeing and weaving in Chinchero',
        caption: 'Chinchero weavers and the terraced salt ponds of Maras',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Moray%2C_2023_%2813%29.jpg/1920px-Moray%2C_2023_%2813%29.jpg', // TODO: replace with client photo
        alt: 'Concentric Inca agricultural terraces of Moray and Ollantaytambo village',
        caption: 'Moray’s concentric terraces and Ollantaytambo, the oldest still-occupied town in Peru',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Vinicunca_%28Rainbow_Mountain%29.jpg/1920px-Vinicunca_%28Rainbow_Mountain%29.jpg', // TODO: replace with client photo
        alt: 'Rainbow Mountain ridge at 5,036 meters in the Cusco highlands',
        caption: 'Pisac’s Intihuatana ruins and high-altitude treks to Rainbow Mountain',
      },
    ],
    highlights: [
      'Cusco Plaza de Armas & Qoricancha Temple',
      'Tambomachay, Qenko & Sacsayhuamán',
      'Chinchero Quechua Weavers',
      'Maras Terraced Salt Ponds',
      'Moray Concentric Terraces',
      'Ollantaytambo Living Inca Town',
      'Pisac Citadel & Market',
      'Rainbow Mountain (5,036 m / 16,522 ft)',
    ],
  },
  {
    slug: 'machu-picchu',
    name: 'Machu Picchu & Inca Trail',
    region: 'Cusco Region',
    tagline: 'Cloud-Forest Trails, Sun Gate & the Lost City of the Incas',
    description:
      'Arrive by scenic Urubamba Valley train or on foot along the ancient Inca Trail from Km 82 or Km 104 to witness Machu Picchu through Inti Punku.',
    longDescription:
      'Set high on a dramatic mountain ridge surrounded by semitropical cloud forest, Machu Picchu is accessible either by a panoramic rail journey through the Urubamba River canyon or by trekking the original stone-paved Inca Trail. Our routes include the 4-day Classic Inca Trail from Km 82 over Warmiwañusca Pass (4,260 m / 13,976 ft), the Short 2-Day and 1-Day Inca Trail hikes starting at Km 104 past Chachabamba and Wiñay Wayna ("Forever Young"), and upper-terrace Circuit 1 and lower Circuit 3 guided explorations from Aguas Calientes.',
    coordinates: [-13.1631, -72.545],
    altitude: '2,430 m / 7,972 ft (up to 4,260 m / 13,976 ft on the Classic Inca Trail)',
    bestTimeToVisit: 'April to October (clearer mountain views; Inca Trail closed in February)',
    heroImage: 'https://images.pexels.com/photos/2356059/pexels-photo-2356059.jpeg?auto=compress&w=1600', // TODO: replace with client photo
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Inca_Trail%2C_Peru_-_52390133322.jpg/1920px-Inca_Trail%2C_Peru_-_52390133322.jpg', // TODO: replace with client photo
        alt: 'Km 82 Piskacucho trailhead along the Urubamba River',
        caption: 'Km 82 Piskacucho trailhead and Warmiwañusca Pass on the Classic 4-Day Inca Trail',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg/1920px-Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg', // TODO: replace with client photo
        alt: 'Cloud forest trail at Km 104 leading to Chachabamba and Wiñay Wayna',
        caption: 'Km 104 trailhead, Chachabamba, and the terraces of Wiñay Wayna',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/220_View_from_Inca_Trail_to_Sun_Gate_Machu_Picchu_Peru_2488_%2814977719298%29.jpg/1920px-220_View_from_Inca_Trail_to_Sun_Gate_Machu_Picchu_Peru_2488_%2814977719298%29.jpg', // TODO: replace with client photo
        alt: 'First panoramic view of Machu Picchu from Inti Punku Sun Gate',
        caption: 'Inti Punku (The Sun Gate) overlooking the Machu Picchu Citadel',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/80_-_Machu_Picchu_-_Juin_2009_-_edit.2.jpg/1920px-80_-_Machu_Picchu_-_Juin_2009_-_edit.2.jpg', // TODO: replace with client photo
        alt: 'Ancient stone temples and fountains inside Machu Picchu Citadel',
        caption: 'Guided Circuit 1 upper terraces and Circuit 3 citadel temples',
      },
    ],
    highlights: [
      'Km 82 (Piskacucho) & Warmiwañusca Pass',
      'Km 104 & Chachabamba Ruins',
      'Wiñay Wayna ("Forever Young")',
      'Inti Punku (The Sun Gate)',
      'Aguas Calientes (Machu Picchu Pueblo)',
      'Machu Picchu Citadel (Circuits 1, 2 & 3)',
    ],
  },
  {
    slug: 'amazon',
    name: 'Amazon Rainforest',
    region: 'Madre de Dios Region (Puerto Maldonado)',
    tagline: 'Oxbow Lakes, Canopy Trails & Remote Jungle Lodges',
    description:
      'Journey by riverboat from Puerto Maldonado into the southern Peruvian Amazon to spot giant river otters, black caiman, and vibrant rainforest birdlife.',
    longDescription:
      'A short flight from Lima brings you to Puerto Maldonado, gateway to one of the most biodiverse regions on Earth. Traveling 1.5 to 3.5 hours upriver by motorized boat, you settle into an eco-conscious jungle lodge surrounded by primary rainforest. With trained local naturalist guides, days are spent hiking clearly marked forest trails, paddling canoes across tranquil oxbow lakes teeming with birdlife, and searching for black caiman and endangered giant river otters.',
    coordinates: [-12.5933, -69.1891],
    altitude: '183 m / 600 ft',
    bestTimeToVisit: 'May to October (drier trails and active wildlife along riverbanks)',
    heroImage: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Los_Amigos%2C_Madre_de_Dios%2C_Peru.JPG/1920px-Los_Amigos%2C_Madre_de_Dios%2C_Peru.JPG', // TODO: replace with client photo
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Los_Amigos%2C_Madre_de_Dios%2C_Peru.JPG/1920px-Los_Amigos%2C_Madre_de_Dios%2C_Peru.JPG', // TODO: replace with client photo
        alt: 'Motorized riverboat navigating toward an Amazon jungle lodge near Puerto Maldonado',
        caption: 'Scenic riverboat transfer from Puerto Maldonado to your rainforest lodge',
      },
      {
        src: 'https://upload.wikimedia.org/wikipedia/commons/9/99/En_route_to_Sandoval_Lake_Lodge_%2C_Tambopata_-_panoramio.jpg', // TODO: replace with client photo
        alt: 'Canoe excursion on a calm Amazonian oxbow lake at dawn',
        caption: 'Canoeing oxbow lakes in search of giant river otters and black caiman',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Macaws_Clay_Lick_%2822305407513%29.jpg/1920px-Macaws_Clay_Lick_%2822305407513%29.jpg', // TODO: replace with client photo
        alt: 'Guided walk through lush rainforest trails and wetland systems',
        caption: 'Guided deep-forest hikes with local Amazonian naturalists',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/A_traditional_hut_in_Corto_Maltes%2C_Puerto_Maldonado%2C_Peru_%285486800597%29.jpg/1920px-A_traditional_hut_in_Corto_Maltes%2C_Puerto_Maldonado%2C_Peru_%285486800597%29.jpg', // TODO: replace with client photo
        alt: 'Thatched jungle lodge nestled in the Madre de Dios rainforest',
        caption: 'Relaxing in hammocks at your full-board rainforest lodge',
      },
    ],
    highlights: [
      'Puerto Maldonado River Port',
      'Eco-Friendly Amazon Jungle Lodges',
      'Oxbow Lakes & Wetland Canoes',
      'Giant River Otters & Black Caiman',
      'Deep-Forest Wildlife Trails',
    ],
  },
  {
    slug: 'puno',
    name: 'Puno & Lake Titicaca',
    region: 'Puno Region',
    tagline: 'High-Andean Altiplano, Uros Floating Islands & Taquile',
    description:
      'Cross the dramatic Andean Altiplano past Andahuaylillas and Raqchi to Puno, then sail Lake Titicaca to visit the Uros reed islands and Taquile Island.',
    longDescription:
      'Traveling south from Cusco across the sweeping Altiplano, the highland route pauses at the "Sistine Chapel of the Andes" in Andahuaylillas and the monumental Inca temple ruins of Raqchi before reaching Puno on the shores of Lake Titicaca (3,830 m / 12,570 ft). From Puno’s docks, motorized boats carry you across the highest navigable lake in the world to meet the Aymara communities living on hand-woven totora reed islands at Uros and the master knitters of timeless Taquile Island.',
    coordinates: [-15.8402, -70.0219],
    altitude: '3,830 m / 12,570 ft',
    bestTimeToVisit: 'May to October (crisp sunny days on the Altiplano)',
    heroImage: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Amanecer_en_el_lago_Titicaca%2C_Puno%2C_Per%C3%BA%2C_2015-08-01%2C_DD_01.JPG/1920px-Amanecer_en_el_lago_Titicaca%2C_Puno%2C_Per%C3%BA%2C_2015-08-01%2C_DD_01.JPG', // TODO: replace with client photo
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Qolqas_au_Temple_de_Wiracocha_de_Raqchi.jpg/1920px-Qolqas_au_Temple_de_Wiracocha_de_Raqchi.jpg', // TODO: replace with client photo
        alt: 'Andahuaylillas church and Raqchi ruins along the Cusco to Puno Altiplano route',
        caption: 'Altiplano stops at Andahuaylillas ("Sistine Chapel of the Andes") and Raqchi',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/023_Uros_Islands_of_Reeds_Lake_Titicaca_Peru_3074_%2815181518852%29.jpg/1920px-023_Uros_Islands_of_Reeds_Lake_Titicaca_Peru_3074_%2815181518852%29.jpg', // TODO: replace with client photo
        alt: 'Hand-built totora reed islands of the Uros people on Lake Titicaca',
        caption: 'Visiting the Aymara families of the Uros Floating Reed Islands',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Isla_Taquile%2C_2023_%28035%29.jpg/1920px-Isla_Taquile%2C_2023_%28035%29.jpg', // TODO: replace with client photo
        alt: 'Stone pathways and traditional weavers on Taquile Island',
        caption: 'Walking Taquile Island and meeting its renowned local knitters',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Amanecer_en_el_lago_Titicaca%2C_Puno%2C_Per%C3%BA%2C_2015-08-01%2C_DD_01.JPG/1920px-Amanecer_en_el_lago_Titicaca%2C_Puno%2C_Per%C3%BA%2C_2015-08-01%2C_DD_01.JPG', // TODO: replace with client photo
        alt: 'Panoramic view of Lake Titicaca from Puno shoreline',
        caption: 'Sailing across the deep blue waters of Lake Titicaca',
      },
    ],
    highlights: [
      'Andahuaylillas ("Sistine Chapel of the Andes")',
      'Raqchi Inca Archaeological Site',
      'Uros Floating Reed Islands',
      'Taquile Island & Local Knitters',
      'Juliaca Highland Connections',
    ],
  },
  {
    slug: 'lima',
    name: 'Lima',
    region: 'Lima Region',
    tagline: 'International Gateway & Pacific Coastal Hub',
    description:
      'Peru’s welcoming international gateway, connecting travelers seamlessly to the Amazon rainforest, Cusco, and the southern Andes.',
    longDescription:
      'As Peru’s primary international arrival and departure hub, Lima serves as the launchpad for our grand 12-day expedition across the country. From Jorge Chávez International Airport, travelers enjoy convenient hotel transfers upon arrival before catching morning flights into Puerto Maldonado or Cusco, and return through Lima at the end of their journey for international connections home.',
    coordinates: [-12.0464, -77.0428],
    altitude: '154 m / 505 ft (sea level coast)',
    bestTimeToVisit: 'Year-round (warmest coastal weather from December to April)',
    heroImage: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Costa_Verde_%26_Highrise_Buildings_-_Lima.jpg/1920px-Costa_Verde_%26_Highrise_Buildings_-_Lima.jpg', // TODO: replace with client photo
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Costa_Verde_%26_Highrise_Buildings_-_Lima.jpg/1920px-Costa_Verde_%26_Highrise_Buildings_-_Lima.jpg', // TODO: replace with client photo
        alt: 'Pacific coastline and Miraflores cliffs in Lima, Peru',
        caption: 'Lima’s Pacific coastline and welcoming arrival gateway',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/La_Plaza_Mayor%2C_Lima%2C_Peru.jpg/1920px-La_Plaza_Mayor%2C_Lima%2C_Peru.jpg', // TODO: replace with client photo
        alt: 'Historic colonial balconies and architecture in central Lima',
        caption: 'Historic architecture in Peru’s coastal capital',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Ceviche_01211.jpg/1920px-Ceviche_01211.jpg', // TODO: replace with client photo
        alt: 'Peruvian culinary heritage and fresh coastal gastronomy in Lima',
        caption: 'World-renowned Peruvian gastronomy in Lima',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Costa_Verde_Miraflores.JPG/1920px-Costa_Verde_Miraflores.JPG', // TODO: replace with client photo
        alt: 'Convenient airport hotel transfer hub for domestic Andean flights',
        caption: 'Seamless domestic flight connections to Puerto Maldonado, Cusco, and Juliaca',
      },
    ],
    highlights: [
      'Jorge Chávez International Airport Gateway',
      'Seamless Domestic Flight Connections (LIM–PEM, JUL–LIM)',
      'Convenient Arrival & Transit Accommodations',
    ],
  },
];

/**
 * Legacy-compatible fields (id, lat, lng, image, category) derived from the
 * canonical data so existing map/header/destination components keep working.
 */
export interface Destination extends DestinationData {
    id: string;
    lat: number;
    lng: number;
    image: string;
    category: 'citadel' | 'city' | 'nature' | 'amazon' | 'culture';
}

const categoryBySlug: Record<string, Destination['category']> = {
    cusco: 'culture',
    'machu-picchu': 'citadel',
    amazon: 'amazon',
    puno: 'nature',
    lima: 'city',
};

export const destinations: Destination[] = destinationData.map((d) => ({
    ...d,
    id: d.slug,
    lat: d.coordinates[0],
    lng: d.coordinates[1],
    image: d.heroImage,
    category: categoryBySlug[d.slug] ?? 'culture',
}));

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((destination) => destination.slug === slug);
}

export function getTripsByDestination(slug: string): Trip[] {
  return trips.filter((trip) => trip.destinationSlugs.includes(slug));
}
