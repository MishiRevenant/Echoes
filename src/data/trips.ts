/* Shared trips data — plain TS, no React, safe for both server and client */

export type TripDifficulty = 'Easy' | 'Moderate' | 'Active' | 'Challenging';

export interface TripImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface TripDay {
  day: number;
  title: string;
  description: string;
  hotel: string;
  meals: string;
  distance?: string;
  maxAltitude?: string;
  image?: string;
}

export interface Trip {
  slug: string;
  title: string;
  subtitle: string;
  priceUsd: number;
  priceNote: string;
  durationDays: number;
  beginsEnds: string;
  minGroupSize: number;
  maxAltitudeMeters: number;
  maxAltitudeFeet: number;
  accommodationSummary: string;
  difficulty: TripDifficulty;
  destinationSlugs: string[];
  heroImage: string;
  gallery: TripImage[];
  highlights: string[];
  overview: string;
  itinerary: TripDay[];
  includes: string[];
  notIncluded: string[];
  importantNotes: string[];
}

export const trips: Trip[] = [
  {
    slug: 'short-2-day-inca-trail-hike',
    title: 'Short 2-Day Inca Trail Hike',
    subtitle:
      'Hike the iconic final stretch of the Inca Trail through cloud forest to the Sun Gate and explore Machu Picchu over two days.',
    priceUsd: 687,
    priceNote: 'per person in dbl/trp',
    durationDays: 2,
    beginsEnds: 'Cusco, Peru',
    minGroupSize: 2,
    maxAltitudeMeters: 2743,
    maxAltitudeFeet: 9000,
    accommodationSummary: '1 night in 3* hotel in Aguas Calientes (private bathroom & breakfast included)',
    difficulty: 'Active',
    destinationSlugs: ['cusco', 'machu-picchu'],
    heroImage: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg/1920px-Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg', // TODO: replace with client photo
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Aguas_Calientes%2C_Cuzco%2C_Per%C3%BA%2C_2015-07-30%2C_DD_69.JPG/1920px-Aguas_Calientes%2C_Cuzco%2C_Per%C3%BA%2C_2015-07-30%2C_DD_69.JPG', // TODO: replace with client photo
        alt: 'Scenic train ride through the Urubamba Valley to Km 104',
        caption: 'Morning train journey along the Urubamba River toward Km 104',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg/1920px-Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg', // TODO: replace with client photo
        alt: 'Stone terraces of Wiñay Wayna archaeological site in the cloud forest',
        caption: 'Exploring the terraced ruins of Wiñay Wayna ("Forever Young")',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/220_View_from_Inca_Trail_to_Sun_Gate_Machu_Picchu_Peru_2488_%2814977719298%29.jpg/1920px-220_View_from_Inca_Trail_to_Sun_Gate_Machu_Picchu_Peru_2488_%2814977719298%29.jpg', // TODO: replace with client photo
        alt: 'First panoramic view of Machu Picchu from Inti Punku Sun Gate',
        caption: 'Arriving at Inti Punku (The Sun Gate) for your first glimpse of Machu Picchu',
      },
      {
        src: 'https://images.pexels.com/photos/2356059/pexels-photo-2356059.jpeg?auto=compress&w=1600', // TODO: replace with client photo
        alt: 'Morning light over Machu Picchu Citadel during Circuit 3 guided tour',
        caption: 'Private guided tour of the lower terraces and temples on Circuit 3',
      },
    ],
    highlights: [
      'Explore wonders with our incredible local tour guides',
      'Unleash the story of ancient Inca legends',
      'Conquer the epic trek to Machu Picchu',
      'Savor world-class gastronomy',
      'Unwind in unique boutique hotels',
    ],
    overview:
      'Experience the highlights of the Inca Trail without multi-day camping. Board the morning train to Km 104, hike past Chachabamba and a secluded cloud-forest waterfall to the remarkable terraces of Wiñay Wayna, and enter Machu Picchu through Inti Punku (The Sun Gate) for upper-terrace views before overnighting in Aguas Calientes and returning the next morning for a private Circuit 3 guided tour.',
    itinerary: [
      {
        day: 1,
        title: 'Cusco - Ollantaytambo - Chachabamba - Wiñay Wayna - Machu Picchu Circuit 1',
        description:
          '4:30 AM. Our team will pick you up from your hotel or Airbnb near the city center (or in the Sacred Valley) to transfer 2 hours by van to the Ollantaytambo train station, where we board the train. Your private tour guide will accompany you on the train as it winds about 1.5 hours through the mountains and cloud forests with breathtaking scenery. The train stops at Km 104, and the adventure begins. You and your guide will jump off the train and cross the Urubamba River on a footbridge. Then you check in with park rangers at the control point and staging area. Your hike begins with a quick stop at the archaeological site of Chachabamba, with an elevation of 2,150 m. From here you ascend the canyon diagonally for about 2 hours until you reach a beautiful secluded waterfall. From there you hike a few more minutes until you arrive at the fascinating archaeological site of Wiñay Wayna (meaning "Forever Young") at 2,650 m (8,694.23 ft). After you explore the site, you continue to hike a little up and a little down through the semitropical cloud forest area until you cross over the mountain through Inti Punku (The Sun Gate) to get your first glimpse of Machu Picchu. After a short 40-minute hike down, hikers enjoy the afternoon view from the guard shack and the upper terraces before exiting the park to descend 30 minutes by bus to Aguas Calientes. Here you walk to your hotel for check-in and enjoy the evening in the village.',
        hotel: 'Aguas Calientes',
        meals: 'Box lunch',
        distance: '12 km / 7.5 miles',
        maxAltitude: '2,743 m / 9,000 ft',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg/1920px-Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg', // TODO: replace with client photo
      },
      {
        day: 2,
        title: 'Machu Picchu Guided Tour Circuit 3 - Return to Cusco',
        description:
          '6:00–7:00 AM. After breakfast included in your hotel stay, your Echoes of the Andes tour guide will meet you in your hotel lobby and walk with you to the bus stop to begin the 30-minute ride by shuttle bus up to the Machu Picchu main entry. You enter with your guide to enjoy the magic of the morning light and begin a private, guided tour on lower Circuit 3. Following your 2–2.5 hour guided tour, you return to Aguas Calientes by bus, then back to Cusco 2 hours by train and another 2 hours by private vehicle.',
        hotel: 'None (return to Cusco)',
        meals: 'Breakfast in hotel',
        image: 'https://images.pexels.com/photos/2356059/pexels-photo-2356059.jpeg?auto=compress&w=1600', // TODO: replace with client photo
      },
    ],
    includes: [
      'All ground transportation: private van, trains, shuttle buses',
      '1 night in 3* hotel (private bathroom and breakfast included)',
      'Box lunch during the hike (let us know if you have a special diet)',
      'Inca Trail permits + Machu Picchu upper terrace view Circuit 1',
      'Machu Picchu - 1 entry ticket to Circuit 3',
      'English-speaking tour guide for 2 days',
      'Guided Inca Trail hike and tour of the Inca city ruins',
      'Pickup and return transport to any hotel in Sacred Valley or Cusco',
    ],
    notIncluded: [
      'Breakfast or dinner on Day 1, lunch or dinner on Day 2, and purified water (suggested minimum 1.5 liters per adult)',
      'Single supplement',
      'Travel insurance',
      'Gratuities',
      'Accommodations in Ollantaytambo or Cusco',
    ],
    importantNotes: [
      'Once booked, Inca Trail permits cannot be refunded, transferred, or changed in any way.',
      'Please notify us in advance if you have any special dietary requirements for the box lunch.',
      'Bring at least 1.5 liters of purified drinking water per adult for the Day 1 hike.',
    ],
  },
  {
    slug: 'cusco-and-machu-picchu-by-train',
    title: 'Cusco and Machu Picchu by Train',
    subtitle:
      'Discover Cusco’s Inca heritage, the Sacred Valley’s living traditions, and a scenic rail journey to Machu Picchu.',
    priceUsd: 1192,
    priceNote: 'per person in dbl/trp',
    durationDays: 5,
    beginsEnds: 'Cusco, Peru',
    minGroupSize: 2,
    maxAltitudeMeters: 3754,
    maxAltitudeFeet: 12316,
    accommodationSummary: '4 nights in 3* hotels in Cusco, Ollantaytambo & Aguas Calientes (private bathroom & breakfast included)',
    difficulty: 'Active',
    destinationSlugs: ['cusco', 'machu-picchu'],
    heroImage: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/80_-_Machu_Picchu_-_Juin_2009_-_edit.2.jpg/1920px-80_-_Machu_Picchu_-_Juin_2009_-_edit.2.jpg', // TODO: replace with client photo
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Catedral%2C_Plaza_de_Armas%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_73.JPG/1920px-Catedral%2C_Plaza_de_Armas%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_73.JPG', // TODO: replace with client photo
        alt: 'Historic Inca stone streets and Plaza de Armas in Cusco',
        caption: 'Guided walking tour through Cusco’s Plaza de Armas and Qoricancha Temple',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Chinchero_Cusco2_0.jpg/1920px-Chinchero_Cusco2_0.jpg', // TODO: replace with client photo
        alt: 'Traditional Quechua weaving demonstration in Chinchero',
        caption: 'Chinchero weavers demonstrating ancestral dyeing and textile techniques',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Salineras_de_Maras%2C_Maras%2C_Per%C3%BA%2C_2015-07-30%2C_DD_08.JPG/1920px-Salineras_de_Maras%2C_Maras%2C_Per%C3%BA%2C_2015-07-30%2C_DD_08.JPG', // TODO: replace with client photo
        alt: 'Terraced salt ponds of Maras and concentric terraces of Moray',
        caption: 'Exploring the Maras salt pans and Moray’s concentric Inca terraces',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Aguas_Calientes%2C_Cuzco%2C_Per%C3%BA%2C_2015-07-30%2C_DD_69.JPG/1920px-Aguas_Calientes%2C_Cuzco%2C_Per%C3%BA%2C_2015-07-30%2C_DD_69.JPG', // TODO: replace with client photo
        alt: 'Scenic train winding through the Urubamba Valley toward Machu Picchu',
        caption: 'Panoramic train journey from Ollantaytambo to Aguas Calientes',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/80_-_Machu_Picchu_-_Juin_2009_-_edit.2.jpg/1920px-80_-_Machu_Picchu_-_Juin_2009_-_edit.2.jpg', // TODO: replace with client photo
        alt: 'Machu Picchu Citadel overlooking the cloud forest peaks',
        caption: '2–3 hour private guided walking tour of the Machu Picchu Citadel',
      },
    ],
    highlights: [
      'Explore the wonders with our devoted local tour guides',
      'Unleash the story of ancient Inca legends',
      'Settle back for an unforgettable train journey',
      'Savor world-class gastronomy',
      'Unwind in unique boutique hotels',
    ],
    overview:
      'Designed for travelers who want a rich cultural immersion without multi-day trekking, this 5-day journey pairs a gentle walking tour of Cusco with an overland exploration of Chinchero, Maras, Moray, and Ollantaytambo, followed by a scenic train ride through the Urubamba Valley to Aguas Calientes and a guided tour of Machu Picchu.',
    itinerary: [
      {
        day: 1,
        title: 'Welcome to Cusco, the Land of the Inca! Walking City Tour (3h)',
        description:
          'From Lima, it is a short 1 hour 20 minute flight to Cusco. We recommend that you arrive between 9:00 AM and 12:00 PM. An Echoes of the Andes tour guide and driver will greet you at the airport and transfer you to the hotel, followed by a walking city tour. Your guide introduces you to local Peruvian culture and ancient Inca civilization with legendary stories and a visit to the main Plaza de Armas, once considered the center of the Inca Empire, and where the statue of King Pachacutec, whose brilliant vision led to the design and building of Machu Picchu, greets everyone. Continue on foot through authentic narrow Inca streets where you explore the historical city including markets and Qoricancha Temple, also known as the "Golden Temple of the Sun." See the remarkable achievements of ancient Peruvians that include stone arches, Inca walls, cobbled streets, and many examples of exotic architecture. Observe the impact of colonial invasion and how the collision of two very different societies fused into one enchanting hub of modern Peruvian culture. You can do as little or as much as you like. This will give you a day to adapt to the 11,000 ft altitude. Dine in local restaurants of your choice.',
        hotel: 'Cusco',
        meals: 'None',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Catedral%2C_Plaza_de_Armas%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_73.JPG/1920px-Catedral%2C_Plaza_de_Armas%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_73.JPG', // TODO: replace with client photo
      },
      {
        day: 2,
        title: 'Cusco - Van Tour of Sacred Valley of the Incas - Ollantaytambo',
        description:
          '08:30 AM. Your Echoes of the Andes driver and tour guide will pick you up from the hotel and drive about 30–40 minutes to Chinchero, home of the famous colonial-style church and archaeological ruins, and the backdrop for Quechua women and girls who demonstrate traditional dyeing and weaving. Then drive about 11 km over dirt roads to Maras Terraced Salt Ponds. Here you learn how salt is harvested and the importance of salt for economic exchange since Inca times. Each town offers its own unique view of life and traditions established long ago. Continue 20 km to the geologic sinkhole of Moray to explore the concentric terraces of one of the most sophisticated Inca landscape masterpieces; its purpose remains unknown to this day. Finally arrive in Ollantaytambo, the oldest still-occupied town in Peru, where you check in to your hotel. Dine in a local restaurant of your choice. Pack a small bag to take on the train and store your excess luggage at the hotel.',
        hotel: 'Ollantaytambo',
        meals: 'Breakfast at your hotel',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Salineras_de_Maras%2C_Maras%2C_Per%C3%BA%2C_2015-07-30%2C_DD_08.JPG/1920px-Salineras_de_Maras%2C_Maras%2C_Per%C3%BA%2C_2015-07-30%2C_DD_08.JPG', // TODO: replace with client photo
      },
      {
        day: 3,
        title: 'Train from Ollantaytambo to the village of Aguas Calientes',
        description:
          'After breakfast in your hotel, your tour guide will meet you and walk to the prominent ruins overlooking the Sacred Valley, where you enjoy a guided tour. Continue to the train station where you board the train for a 2-hour ride through the picturesque Urubamba Valley. Arrive in the village of Aguas Calientes, where you have time to explore the village on your own or visit the hot springs if time permits.',
        hotel: 'Aguas Calientes',
        meals: 'Breakfast at your hotel',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Aguas_Calientes%2C_Cuzco%2C_Per%C3%BA%2C_2015-07-30%2C_DD_69.JPG/1920px-Aguas_Calientes%2C_Cuzco%2C_Per%C3%BA%2C_2015-07-30%2C_DD_69.JPG', // TODO: replace with client photo
      },
      {
        day: 4,
        title: 'Machu Picchu Guided Tour (2-3 hours) - Return to Cusco',
        description:
          'After breakfast, your Echoes of the Andes guide will meet you and walk to the bus stop. Ride 30 minutes to the main entry where you begin a 2–3 hour walking tour of the Machu Picchu Citadel. After exiting the park, you take the shuttle bus back to the village where you have time to stop for lunch (at your own expense). Board the train to Ollantaytambo where our driver will be waiting. You will stop to pick up your excess luggage, then drive 2 hours by van to your hotel in Cusco, usually arriving by 6:00–7:00 PM.',
        hotel: 'Cusco',
        meals: 'Breakfast at your hotel',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/80_-_Machu_Picchu_-_Juin_2009_-_edit.2.jpg/1920px-80_-_Machu_Picchu_-_Juin_2009_-_edit.2.jpg', // TODO: replace with client photo
      },
      {
        day: 5,
        title: 'Cusco Farewell to the Land of the Inca / Self Transfer to Cusco Airport',
        description:
          'Self transfer to the airport at least 2 hours prior to your scheduled departure. Farewell and conclusion of our services.',
        hotel: 'None',
        meals: 'Breakfast at your hotel',
      },
    ],
    includes: [
      'All ground transportation - private van',
      '4 nights in 3* hotel (private bathroom and breakfast included)',
      'Round trip train tickets',
      'Round trip shuttle bus tickets to Machu Picchu',
      '1 entry to all the sites listed in the itinerary (in case a site is closed, there is no refund)',
      'Machu Picchu entry tickets on Circuit 2 or 3 (subject to availability at the time of booking)',
      'English-speaking tour guide for 4 days',
      'Guided tours to all sites listed in the itinerary',
    ],
    notIncluded: [
      'International airfare',
      'Domestic airfare into and out of Cusco',
      'Meals: lunch or dinner',
      'Purified drinking water',
      'Travel insurance',
      'Gratuities',
      'Accommodations before and after the trip',
    ],
    importantNotes: [
      'Machu Picchu entry tickets on Circuit 2 or 3 are subject to availability at the time of booking.',
      'In case a site listed in the itinerary is closed, there is no refund.',
      'Recommended arrival in Cusco on Day 1 is between 9:00 AM and 12:00 PM to allow time for acclimatization and the afternoon walking tour.',
    ],
  },
  {
    slug: 'machu-picchu-multi-sport-adventure',
    title: 'Machu Picchu Multi Sport Adventure',
    subtitle:
      'Combine Sacred Valley mountain biking, the 1-day Inca Trail hike, Machu Picchu exploration, and Rainbow Mountain in six active days.',
    priceUsd: 1329,
    priceNote: 'per person in dbl/trp',
    durationDays: 6,
    beginsEnds: 'Cusco, Peru',
    minGroupSize: 2,
    maxAltitudeMeters: 5036,
    maxAltitudeFeet: 16522,
    accommodationSummary: '5 nights in 3* hotels in Cusco, Ollantaytambo & Aguas Calientes (private bathroom & breakfast included)',
    difficulty: 'Active',
    destinationSlugs: ['cusco', 'machu-picchu'],
    heroImage: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Vinicunca_%28Rainbow_Mountain%29.jpg/1920px-Vinicunca_%28Rainbow_Mountain%29.jpg', // TODO: replace with client photo
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Moray%2C_2023_%2813%29.jpg/1920px-Moray%2C_2023_%2813%29.jpg', // TODO: replace with client photo
        alt: 'Downhill mountain biking from Moray into the Sacred Valley',
        caption: '15 km downhill mountain bike descent from Moray toward the Urubamba River',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg/1920px-Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg', // TODO: replace with client photo
        alt: 'Hiking the 1-day Inca Trail past Wiñay Wayna ruins',
        caption: 'Ascending the Inca Trail from Km 104 past waterfalls and Wiñay Wayna',
      },
      {
        src: 'https://images.pexels.com/photos/2356059/pexels-photo-2356059.jpeg?auto=compress&w=1600', // TODO: replace with client photo
        alt: 'Classic upper-terrace view of Machu Picchu from Circuit 1',
        caption: 'Upper-terrace panorama after entering through Inti Punku (Sun Gate)',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Vinicunca_%28Rainbow_Mountain%29.jpg/1920px-Vinicunca_%28Rainbow_Mountain%29.jpg', // TODO: replace with client photo
        alt: 'Mineral-striped slopes of Rainbow Mountain at 5,036 meters',
        caption: 'High-altitude trek to the Rainbow Mountain viewpoint at 5,036 m / 16,522 ft',
      },
    ],
    highlights: [
      'Explore the wonders with our devoted local tour guides',
      'Unleash the story of ancient Inca legends',
      'Bike through the Sacred Valley',
      'Hike to Machu Picchu',
      'Discover the lofty heights of Rainbow Mountain',
      'Savor world-class gastronomy',
      'Unwind in boutique hotels',
    ],
    overview:
      'Built for active travelers seeking variety, this 6-day multi-sport itinerary blends Cusco’s historic center with a Sacred Valley mountain bike ride from Moray to Ollantaytambo, the 12 km Inca Trail hike from Km 104 to Machu Picchu, a dedicated Circuit 3 tour of the citadel, and a high-altitude day trek to Rainbow Mountain (5,036 m / 16,522 ft).',
    itinerary: [
      {
        day: 1,
        title: 'Arrive Cusco Airport / Walking City Tour PM (about 3 hours)',
        description:
          'Arrive at Cusco airport anytime between 9:00 AM and 12:00 PM. A driver will be waiting to transfer you to your hotel for check-in (about 15 minutes). Your tour guide meets you in the lobby where you begin walking to the main Plaza de Armas, the heart of the legendary Inca Empire, and where the statue of King Pachacutec, whose brilliant vision led to the design and building of Machu Picchu, greets everyone. Continue on foot through authentic narrow Inca streets to explore the historical city and Qoricancha Temple, also known as the "Golden Temple of the Sun." See the remarkable achievements of the ancient Inca civilization, Inca walls, cobbled streets, and many examples of exotic architecture. Observe the impact of colonial invasion and how the collision of two very different societies fused into one enchanting hub of modern Peruvian culture.',
        hotel: 'Cusco',
        meals: 'None',
      },
      {
        day: 2,
        title: 'Sacred Valley Tour with Mountain Bike, Chinchero Weavers, Maras, Moray',
        description:
          '8:00 AM. Tour guide and driver arrive at your hotel to begin a 30-minute drive to the Chinchero weavers’ village where local Quechua women demonstrate traditional Inca weaving and dyeing techniques. Continue by van to Maras salt mines, where an actively flowing underground stream evaporates and deposits salt into a cascade of terraced ponds, each owned and harvested by a local family. Then drive to Moray to hike around unique terraced geologic sinkholes, shaped by the Inca into a landscape masterpiece. Here you begin a 15 km downhill mountain bike ride over wide, dirt roads to the valley of the Urubamba River. From the valley, you follow a flat, dirt road about 5–6 km to your hotel in Ollantaytambo, the oldest still-occupied village in Peru. Pack your backpack with everything you need for the 1-day hike plus 1 overnight in a hotel, and store excess luggage at the hotel in Ollantaytambo. Suggested backpack size: up to 24 liters women / 28 liters men / 20 liters children depending on their size. Lunch break is after biking. Bring a full day’s supply of water and snacks for biking.',
        hotel: 'Ollantaytambo',
        meals: 'Breakfast in your hotel',
        distance: '20–21 km biking',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Moray%2C_2023_%2813%29.jpg/1920px-Moray%2C_2023_%2813%29.jpg', // TODO: replace with client photo
      },
      {
        day: 3,
        title: '1-Day Inca Trail Hike (12 km) to Machu Picchu Circuit 1',
        description:
          'After an early breakfast at your hotel, your tour guide will meet you and begin a 5–10 minute walk to the train station where you will board the early morning train. Ride 1.5 hours to Km 104 where you get off and begin the 12 km / 7.5 mi hike up out of the canyon passing waterfalls and the ancient Inca town of Wiñay Wayna (meaning "Forever Young" in the native language). Continue to the Sun Gate for your first glimpse of Machu Picchu (depending on cloud cover). Then descend to the guard shack in the upper terraces to enjoy the classic view of Machu Picchu before you exit the park. Take the shuttle bus 30 minutes to the village of Aguas Calientes and walk to your hotel.',
        hotel: 'Aguas Calientes',
        meals: 'Breakfast in your hotel, box lunch, and sport drink',
        distance: '12 km / 7.5 miles',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg/1920px-Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg', // TODO: replace with client photo
      },
      {
        day: 4,
        title: 'Explore Machu Picchu Circuit 3 / Return to Cusco',
        description:
          'After breakfast in your hotel, your tour guide will meet you in the lobby and walk to the bus stop for the 30-minute ride to Machu Picchu. Begin a guided tour of historical sites on the lower circuit (average 2 hours) before you exit and return by bus to the village. Eat lunch (at your own expense), then board the afternoon train for the 2-hour ride to Ollantaytambo where our driver will be waiting. Pick up excess luggage, then drive 2 hours to your hotel in Cusco arriving by 6:00–7:00 PM.',
        hotel: 'Cusco',
        meals: 'Breakfast in your hotel',
        image: 'https://images.pexels.com/photos/2356059/pexels-photo-2356059.jpeg?auto=compress&w=1600', // TODO: replace with client photo
      },
      {
        day: 5,
        title: 'Rainbow Mountain 5:00 AM - 4:00 PM (drive 3.5 hours each way)',
        description:
          'Pickup from the hotel and begin a 3.5-hour drive to the parking area below Rainbow Mountain. Hike for about 2 hours, or you can rent a horse from a local wrangler who will lead a horse while you ride part way (up only), then hike the remaining distance to the viewpoint (no experience necessary). Descend on foot for about 1 hour to the parking area and return 3.5 hours by van to your hotel.',
        hotel: 'Cusco',
        meals: 'Breakfast in your hotel, box lunch',
        maxAltitude: '5,036 m / 16,522 ft',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Vinicunca_%28Rainbow_Mountain%29.jpg/1920px-Vinicunca_%28Rainbow_Mountain%29.jpg', // TODO: replace with client photo
      },
      {
        day: 6,
        title: 'Departure Day / Fly to Lima and Your Next Destination',
        description:
          'Self-transfer to Cusco airport at least 2 hours prior to scheduled departure.',
        hotel: 'None',
        meals: 'Breakfast in your hotel',
      },
    ],
    includes: [
      'All ground transportation to all tours and activities in your itinerary',
      '5 nights in 3* hotel (private bathroom and breakfast included)',
      'Mountain bikes, helmets, and gloves',
      'Round trip train tickets',
      'Round trip bus tickets to Machu Picchu',
      '1 entry to all the sites listed in your itinerary',
      'Inca Trail permits + Machu Picchu upper terrace view Circuit 1 (subject to availability at booking time)',
      'Box lunch during the hike (let us know if you have a special diet)',
      'Snacks and water refills on the day trip to Rainbow Mountain',
      'Machu Picchu - 1 entry ticket to Circuit 3',
      'English-speaking tour guide for 5 days',
      'Guided tours of all the sites listed in your itinerary',
    ],
    notIncluded: [
      'International airfare',
      'Domestic airfare into and out of Cusco',
      'Meals: lunch or dinner',
      'Purified water',
      'Travel insurance',
      'Gratuities',
      'Accommodations before and after the trip',
      'Single Supplement: add $275 (applies to groups of 2 or more)',
    ],
    importantNotes: [
      'Once booked, Inca Trail permits cannot be refunded, transferred, or changed in any way.',
      'Single Supplement is an additional $275 USD (applies to groups of 2 or more).',
      'On Day 2, bring all your luggage so excess bags can be stored at your Ollantaytambo hotel before the Day 3 hike.',
    ],
  },
  {
    slug: 'classic-4-day-inca-trail-hike-to-machu-picchu',
    title: 'Classic 4-Day Inca Trail Hike to Machu Picchu',
    subtitle:
      'Trek the legendary 4-day Inca Trail with dedicated porters and trail chef over Warmiwañusca Pass to Machu Picchu.',
    priceUsd: 1592,
    priceNote: 'per person',
    durationDays: 4,
    beginsEnds: 'Cusco, Peru',
    minGroupSize: 2,
    maxAltitudeMeters: 4260,
    maxAltitudeFeet: 13976,
    accommodationSummary: '3 nights backpacking tent camping (2 people per 3-person tent)',
    difficulty: 'Challenging',
    destinationSlugs: ['cusco', 'machu-picchu'],
    heroImage: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Inca_Trail%2C_Peru_-_52390133322.jpg/1920px-Inca_Trail%2C_Peru_-_52390133322.jpg', // TODO: replace with client photo
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Ollantaytambo%2C_Peru.jpg/1920px-Ollantaytambo%2C_Peru.jpg', // TODO: replace with client photo
        alt: 'Starting the Classic Inca Trail at Km 82 Piskacucho along the Urubamba River',
        caption: 'Day 1 trailhead at Km 82 overlooking Llactapata ruins',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Inca_Trail%2C_Peru_-_52390133322.jpg/1920px-Inca_Trail%2C_Peru_-_52390133322.jpg', // TODO: replace with client photo
        alt: 'Ascending to Dead Woman’s Pass (Warmiwañusca) at 4,260 meters',
        caption: 'Crossing Warmiwañusca Pass at 4,260 m / 13,976 ft',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg/1920px-Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg', // TODO: replace with client photo
        alt: 'Inca stone staircases and ruins along the Day 3 cloud forest ridge',
        caption: 'Passing Runcuracay, Sayacmarca, and Puyupatamarka toward Wiñay Wayna',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/220_View_from_Inca_Trail_to_Sun_Gate_Machu_Picchu_Peru_2488_%2814977719298%29.jpg/1920px-220_View_from_Inca_Trail_to_Sun_Gate_Machu_Picchu_Peru_2488_%2814977719298%29.jpg', // TODO: replace with client photo
        alt: 'Sunrise panorama of Machu Picchu from Inti Punku Sun Gate',
        caption: 'Arriving at Inti Punku on Day 4 before touring Machu Picchu Citadel',
      },
    ],
    highlights: [
      'Follow the footsteps of our Inca ancestors with a devoted local tour guide',
      'Conquer the epic trek to Machu Picchu with a dedicated team of porters',
      'Savor noteworthy trail cuisine',
      'Unwind in cozy tents',
    ],
    overview:
      'Follow the original stone-paved Inca highway from Km 82 in Piskacucho to the Sun Gate above Machu Picchu. Supported by a dedicated crew of porters, a trail chef, and an expert guide, you will ascend through diverse ecological zones over Warmiwañusca (Dead Woman’s Pass) at 4,260 m / 13,976 ft, explore remote ruins including Runcuracay, Sayacmarca, Puyupatamarka, and Wiñay Wayna, and walk into Machu Picchu on Day 4.',
    itinerary: [
      {
        day: 1,
        title: 'Cusco - Wayllabamba',
        description:
          'Our Echoes of the Andes team will pick you up by 6:00 AM from your hotel in Cusco and begin a 2.5-hour drive to Km 82 in Piskacucho, with a brief stop in Ollantaytambo where you can buy last-minute gear and personal items. We arrive in Piskacucho where you meet up with your porters and enter the checkpoint. The hike begins on a strolling, flat path along the Urubamba River and begins an easy climb up to our lunch stop. Our cook and porters set up a dining table and stools for a hot, hearty meal. After lunch, you continue hiking with a close-up view of the archaeological site of Llactapata before arriving at our campsite for the night.',
        hotel: 'Wayllabamba campsite',
        meals: 'Lunch, Dinner',
        distance: '10 km / 6 mi',
        maxAltitude: '3,000 m / 9,900 ft',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Ollantaytambo%2C_Peru.jpg/1920px-Ollantaytambo%2C_Peru.jpg', // TODO: replace with client photo
      },
      {
        day: 2,
        title: 'Wayllabamba - Warmiwañusca - Pacaymayo',
        description:
          'Porters will wake you with hot tea and (instant) coffee in your tent before you rise. Your trail chef prepares a healthy breakfast before you begin the hike up to the highest point of the Inca Trail (Dead Woman’s Pass). Hike through changing landscapes and ecological zones as you approach the mountain pass. The chef will have lunch ready and waiting at midday prior to passing the highest point, Warmiwañusca Pass at 4,260 m / 13,976 ft above sea level. Your descent will eventually bring you to the Pacaymayo campsite, where you will enjoy dinner and a well-deserved rest.',
        hotel: 'Pacaymayo campsite',
        meals: 'Breakfast, Lunch, Dinner',
        distance: '12 km / 7.5 mi',
        maxAltitude: '4,260 m / 13,976 ft',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Inca_Trail%2C_Peru_-_52390133322.jpg/1920px-Inca_Trail%2C_Peru_-_52390133322.jpg', // TODO: replace with client photo
      },
      {
        day: 3,
        title: "Pacaymayo - Chaq'icocha - Wiñay Wayna",
        description:
          'Our day begins with a nutritious breakfast and then a 45-minute hike up to the second pass on the Inca Trail (3,950 meters / 12,959 feet above sea level). Along the way we are able to visit Inca ruins including Runcuracay, Sayacmarca, and Puyupatamarka. Your guide readily provides additional information about the history and significance of ruins, wildlife, and plants throughout the hike. After lunch we hike to the Wiñay Wayna campsite for our last night on the trail.',
        hotel: 'Wiñay Wayna campsite',
        meals: 'Breakfast, Lunch, Dinner',
        distance: '15 km / 9.3 mi',
        maxAltitude: '3,600 m / 11,800 ft',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg/1920px-Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg', // TODO: replace with client photo
      },
      {
        day: 4,
        title: 'Wiñay Wayna - Machu Picchu - Cusco',
        description:
          'After an early breakfast, you say farewell to porters and begin the final trek to the lost city of Machu Picchu. We cross over the top of the mountain saddle at Inti Punku ("the Sun Gate"), where we get our first inspiring and panoramic view of Machu Picchu. Then descend to the upper terrace for the classic view of Machu Picchu. From there you exit the park to store your backpacks and re-enter for a guided tour of the ancient Inca city, getting up close to structures, fountains, and temples for 2–3 hours. From there you take the bus down to Aguas Calientes and, if time permits, you can stop for lunch in a local restaurant (at your expense) before you board the train and return to Cusco.',
        hotel: 'None (return to Cusco)',
        meals: 'Breakfast',
        distance: '7 km / 4.5 mi',
        maxAltitude: '2,440 m / 8,000 ft',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/220_View_from_Inca_Trail_to_Sun_Gate_Machu_Picchu_Peru_2488_%2814977719298%29.jpg/1920px-220_View_from_Inca_Trail_to_Sun_Gate_Machu_Picchu_Peru_2488_%2814977719298%29.jpg', // TODO: replace with client photo
      },
    ],
    includes: [
      'Pre-departure briefing (at your hotel or by phone)',
      '1 duffle bag per person (for up to 11 lbs / 5.5 kilos for personal gear)',
      'Transportation to the starting point of the Inca Trail',
      'Inca Trail permits + Machu Picchu upper terrace view Circuit 1',
      'Machu Picchu - 1 entry ticket to Circuit 3',
      'All the tickets for the bus to Aguas Calientes',
      'Train tickets to Ollantaytambo',
      'Meals during the hike: 3 breakfasts, 3 lunches, 3 dinners (let us know if you have a special diet)',
      'Camping gear, tents (2 people in 3-person capacity tent)',
      'Therm-a-Rest sleeping pad',
      'Trail chef and cooking gear',
      'Dining tent (with tables and chairs)',
      'Kitchen tent for meal preparation',
      'Porters (to carry tents, food, cooking equipment, and hikers’ duffel bags)',
      'English-speaking tour guide for 4 days',
      'Guided tour of the Inca Trail and Machu Picchu',
      'Return transport to any hotel in Sacred Valley or Cusco',
    ],
    notIncluded: [
      'Breakfast on Day 1 or lunch on the last day',
      'Sleeping bags (can be rented for $20 USD pp for entire hike)',
      'Pillows (not provided)',
      'Personal day pack (suggested max size 24 liters women / 28 liters men)',
      'Travel insurance (strongly suggested)',
      'Gratuities (suggested: porters $35 USD, cook $50 USD, guide $100 USD per group)',
      'Accommodations before and after the hike (Ollantaytambo or Cusco)',
    ],
    importantNotes: [
      'Once booked, Inca Trail permits cannot be refunded, transferred, or changed in any way.',
      'Itinerary is subject to change based on rules of the Ministry of Culture, which reserves the right to assign campsites and may impact the exact distance hiked each day, including the last day.',
      'Sleeping bags can be rented for $20 USD per person for the entire hike; pillows are not provided.',
    ],
  },
  {
    slug: '7-day-machu-picchu-walking-vacation',
    title: '7-Day Machu Picchu Walking Vacation',
    subtitle:
      'Explore Cusco’s archaeological outskirts, Sacred Valley villages, Pisac’s pink-granite citadel, and the 1-Day Inca Trail to Machu Picchu.',
    priceUsd: 1518,
    priceNote: 'per person in dbl/trp',
    durationDays: 7,
    beginsEnds: 'Cusco, Peru',
    minGroupSize: 2,
    maxAltitudeMeters: 3754,
    maxAltitudeFeet: 12316,
    accommodationSummary: '6 nights in 3* hotels in Cusco, Ollantaytambo & Aguas Calientes (private bathroom & breakfast included)',
    difficulty: 'Active',
    destinationSlugs: ['cusco', 'machu-picchu'],
    heroImage: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Inca_Ruins_at_Pisac%2C_Peru%2C_2024.jpg/1920px-Inca_Ruins_at_Pisac%2C_Peru%2C_2024.jpg', // TODO: replace with client photo
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Sacsayhuaman%2C_Cusco%2C_Peru.jpg/1920px-Sacsayhuaman%2C_Cusco%2C_Peru.jpg', // TODO: replace with client photo
        alt: 'Megalithic stone walls of Sacsayhuamán above Cusco',
        caption: 'Walking from Tambomachay and Qenko down to Sacsayhuamán',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Moray%2C_2023_%2813%29.jpg/1920px-Moray%2C_2023_%2813%29.jpg', // TODO: replace with client photo
        alt: 'Concentric agricultural terraces of Moray in the Sacred Valley',
        caption: 'Exploring Chinchero, Maras salt ponds, and the Moray terraces',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg/1920px-Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg', // TODO: replace with client photo
        alt: 'Cloud forest trail leading to Wiñay Wayna and Inti Punku',
        caption: 'Hiking the 1-Day Inca Trail from Km 104 to Machu Picchu',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Inca_Ruins_at_Pisac%2C_Peru%2C_2024.jpg/1920px-Inca_Ruins_at_Pisac%2C_Peru%2C_2024.jpg', // TODO: replace with client photo
        alt: 'Intihuatana temple and agricultural terraces at Pisac',
        caption: 'Hiking the pink-granite temples and terraces of Pisac',
      },
    ],
    highlights: [
      'Explore the wonders with our devoted local tour guides',
      'Unleash the story of ancient Inca legends',
      'Hike to Machu Picchu on the ancient Inca Trail',
      'Savor world-class gastronomy',
      'Unwind in boutique hotels',
    ],
    overview:
      'A well-paced 7-day walking vacation that builds altitude acclimatization naturally. Begin with Cusco’s historic center and an easy downhill walk from Tambomachay through Qenko to Sacsayhuamán, continue through Chinchero, Maras, and Moray to Ollantaytambo, hike the 1-Day Inca Trail into Machu Picchu, return for a Circuit 3 guided tour, and conclude with a scenic hike through the Pisac ruins.',
    itinerary: [
      {
        day: 1,
        title: 'Welcome to Cusco! / Walking City Tour',
        description:
          'Your guide and driver will be waiting at the Cusco airport to transfer you to the hotel for check-in, followed by a guided walking city tour (about 3 hours). Your guide introduces you to local Peruvian culture and ancient Inca civilization with legendary stories and a visit to the main Plaza de Armas, once considered the center of the Inca Empire, and where the statue of King Pachacutec, whose brilliant vision led to the design and building of Machu Picchu, greets everyone. Continue on foot through authentic narrow Inca streets where you explore the historical city including markets and Qoricancha Temple, also known as the "Golden Temple of the Sun." See the remarkable achievements of ancient Peruvians that include Inca walls, cobbled streets, and many examples of exotic architecture. Observe the impact of colonial invasion and how the collision of two very different societies fused into one enchanting hub of modern Peruvian culture. Dine in local restaurants for lunch and dinner (cost not included).',
        hotel: 'Cusco',
        meals: 'None',
      },
      {
        day: 2,
        title: 'Cusco Outskirts Easy Historical Walk',
        description:
          '08:30 AM. After breakfast in your hotel, your local guide arrives for pickup to begin a 30-minute drive to the tranquil terraced rocks of Tambomachay ruins, with aqueducts, waterfalls, and canals. It is said that the Inca emperor came here to bathe and perform religious rites in the water. Begin an easy hike of about 7 km mostly downhill, through local farms, to the mysterious Qenko temple ruins where sacrifices and mummification took place. Not far are the ruins of Sacsayhuamán, first built by the Killke culture beginning 1100 A.D. and expanded by the Inca. It is considered the largest structure built and one of the most significant archaeological legacies of the Incas; due to the complexity of the layout of the massive blocks of stone, some bigger than a car, it is said that construction lasted more than 50 years and employed over 20,000 men. About 5–6 hours.',
        hotel: 'Cusco',
        meals: 'Breakfast in your hotel',
        distance: '7 km',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Sacsayhuaman%2C_Cusco%2C_Peru.jpg/1920px-Sacsayhuaman%2C_Cusco%2C_Peru.jpg', // TODO: replace with client photo
      },
      {
        day: 3,
        title: 'Sacred Valley Van Tour / Chinchero / Moray / Maras',
        description:
          '08:30 AM. Your Echoes of the Andes driver and tour guide will pick you up from the hotel and drive about 30–40 minutes to Chinchero, home to the famous colonial-style church and archaeological ruins, and the backdrop for Quechua women and girls who demonstrate traditional dyeing and weaving. Then drive about 11 km over dirt roads to Maras Terraced Salt Ponds. Here you learn how salt is harvested and the importance of salt for economic exchange since Inca times. Each town offers its own unique view of life and traditions established long ago. Continue 20 km to the geologic sinkhole of Moray to explore the concentric terraces of one of the most sophisticated Inca landscape masterpieces; we explore the area for 30 to 45 minutes on foot, passing fields of potatoes, quinoa, and barley along the way. Finally we lead you to Ollantaytambo, the oldest still-occupied town in Peru, where you check in to your hotel. Dine in a local restaurant of your choice. Pack a small bag to take on the train and store your excess luggage at the hotel.',
        hotel: 'Ollantaytambo',
        meals: 'Breakfast in your hotel',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Moray%2C_2023_%2813%29.jpg/1920px-Moray%2C_2023_%2813%29.jpg', // TODO: replace with client photo
      },
      {
        day: 4,
        title: '1-Day Inca Trail Hike to Machu Picchu (Optional, Subject to Permit Availability)',
        description:
          'After an early breakfast, you walk to the station with your backpack and board an early train for a 1.5-hour ride to Km 104. The train stops so you can jump off, then cross the bridge over the Urubamba River. You pass through the checkpoint and begin the 12 km / 7.5 mi hike—a segment of one of the most famous networks of trails in the world. For the next 5–7 hours you will tread in the footsteps of the ancient ones, gradually hiking up the canyon on Inca paths and short stone steps to the archaeological site of Wiñay Wayna. Pass by waterfalls and the lush landscape of the cloud forest as you make your way to Inti Punku (Sun Gate) for your first glimpse of the famous citadel of Machu Picchu. Descend for another 45 minutes to one hour, stopping for photos in the upper terraces before exiting the national park. Board shuttle buses to Aguas Calientes, walk to your hotel for check-in, and enjoy dinner in a local restaurant.',
        hotel: 'Aguas Calientes',
        meals: 'Breakfast in your hotel, box lunch',
        distance: '12 km / 7.5 miles',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg/1920px-Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg', // TODO: replace with client photo
      },
      {
        day: 5,
        title: 'Machu Picchu / Ollantaytambo',
        description:
          'After breakfast, your tour guide will meet you in the hotel lobby and walk to the boarding area for your shuttle bus back up to Machu Picchu where you enter with your guide for a private tour of the archaeological site (earliest bus departs around 5:20 AM). Tour the lower section Circuit 3 of the city to get up close to the temples, structures, and fountains. Exit the ruins, then take the shuttle bus down to meet up in Aguas Calientes for a quick lunch. Walk to the station to board the afternoon train to Ollantaytambo and walk to your hotel.',
        hotel: 'Ollantaytambo',
        meals: 'Breakfast in your hotel',
      },
      {
        day: 6,
        title: 'Ollantaytambo / Pisac / Cusco',
        description:
          '08:30 AM. Driver and guide will pick you up from your hotel and begin a 1.5-hour drive to the village of Pisac, home of the famous market as well as one of the lesser-known archaeological gems of the Sacred Valley. Continue past the village and up to the parking area past sweeping agricultural terraces. The car parks and you prepare for a 2–3 hour hike beginning with a short walk to the Inca cemetery where you see hundreds of holes in the mountain. Continue on the trail for another 20–30 minutes until you reach the first residential structure. Further down is the stunning Intihuatana temple complex constructed from exquisitely carved pink granite, featuring a sun temple, ceremonial altars, water channels, and wells. After a tour of the site, you can choose to hike down many stone steps to the village, or take the trail and loop back to the van, where you are driven 10 minutes to the village. Here you can enjoy refreshments in the cafe and check out the small shops. Continue 1 hour by van to your hotel in Cusco.',
        hotel: 'Cusco',
        meals: 'Breakfast in your hotel',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Inca_Ruins_at_Pisac%2C_Peru%2C_2024.jpg/1920px-Inca_Ruins_at_Pisac%2C_Peru%2C_2024.jpg', // TODO: replace with client photo
      },
      {
        day: 7,
        title: 'Farewell to Cusco / Travel to Lima (or Other Destinations)',
        description:
          'Self-transfer to Cusco Airport, where you check in for your departure flight to Lima for your international connections.',
        hotel: 'None',
        meals: 'Breakfast in your hotel',
      },
    ],
    includes: [
      'All ground transportation to all tours and activities in your itinerary',
      '6 nights in 3* hotel (private bathroom and breakfast included)',
      'Round trip train tickets',
      'All the bus tickets to Machu Picchu',
      '1 entry to all the sites listed in your itinerary',
      'Inca Trail permits + Machu Picchu upper terrace view Circuit 1 (subject to availability at the booking time)',
      'Box lunch during the hike (let us know if you have a special diet)',
      'Machu Picchu - 1 entry ticket to Circuit 3',
      'English-speaking tour guide for 6 days',
      'Guided tours of all the sites listed in your itinerary',
    ],
    notIncluded: [
      'International airfare',
      'Domestic airfare into and out of Cusco',
      'Meals: lunch or dinner',
      'Purified water',
      'Travel insurance',
      'Gratuities',
      'Accommodations before and after the trip',
    ],
    importantNotes: [
      'Once booked, Inca Trail permits cannot be refunded, transferred, or changed in any way.',
      'The Day 4 1-Day Inca Trail hike is subject to permit availability at the time of booking.',
    ],
  },
  {
    slug: 'the-one-and-only-adventure-trip-of-a-lifetime',
    title: 'The One & Only Adventure Trip of a Lifetime',
    subtitle:
      'A 12-day grand expedition spanning Lima, the Amazon rainforest, Cusco, the Sacred Valley, Machu Picchu, and Lake Titicaca.',
    priceUsd: 2792,
    priceNote: 'per person',
    durationDays: 12,
    beginsEnds: 'Lima, Peru',
    minGroupSize: 2,
    maxAltitudeMeters: 3830,
    maxAltitudeFeet: 12570,
    accommodationSummary: '3 nights Amazon jungle lodge (full board) + 8 nights 3* hotels in Lima, Cusco, Aguas Calientes & Puno (breakfast included)',
    difficulty: 'Active',
    destinationSlugs: ['lima', 'amazon', 'cusco', 'machu-picchu', 'puno'],
    heroImage: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Amanecer_en_el_lago_Titicaca%2C_Puno%2C_Per%C3%BA%2C_2015-08-01%2C_DD_01.JPG/1920px-Amanecer_en_el_lago_Titicaca%2C_Puno%2C_Per%C3%BA%2C_2015-08-01%2C_DD_01.JPG', // TODO: replace with client photo
    gallery: [
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Lupuna_tree%2C_Tambopata_River%2C_Peru..jpg/1920px-Lupuna_tree%2C_Tambopata_River%2C_Peru..jpg', // TODO: replace with client photo
        alt: 'Riverboat journey into the Peruvian Amazon rainforest near Puerto Maldonado',
        caption: 'Exploring Amazonian oxbow lakes, black caiman, and giant river otters',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Catedral%2C_Plaza_de_Armas%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_73.JPG/1920px-Catedral%2C_Plaza_de_Armas%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_73.JPG', // TODO: replace with client photo
        alt: 'Inca stonework and colonial architecture in historic Cusco',
        caption: 'Cusco walking tour and archaeological sites of Tambomachay, Qenko, and Sacsayhuamán',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Salineras_de_Maras%2C_Maras%2C_Per%C3%BA%2C_2015-07-30%2C_DD_08.JPG/1920px-Salineras_de_Maras%2C_Maras%2C_Per%C3%BA%2C_2015-07-30%2C_DD_08.JPG', // TODO: replace with client photo
        alt: 'Maras salt ponds and Chinchero weavers in the Sacred Valley',
        caption: 'Sacred Valley highlights from Chinchero and Moray to Ollantaytambo',
      },
      {
        src: 'https://images.pexels.com/photos/2356059/pexels-photo-2356059.jpeg?auto=compress&w=1600', // TODO: replace with client photo
        alt: 'Machu Picchu Citadel at sunrise',
        caption: 'Private guided tour of Machu Picchu with optional Huayna Picchu hike',
      },
      {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/023_Uros_Islands_of_Reeds_Lake_Titicaca_Peru_3074_%2815181518852%29.jpg/1920px-023_Uros_Islands_of_Reeds_Lake_Titicaca_Peru_3074_%2815181518852%29.jpg', // TODO: replace with client photo
        alt: 'Floating reed islands of Uros on Lake Titicaca',
        caption: 'Navigating Lake Titicaca to visit the Uros floating islands and Taquile Island',
      },
    ],
    highlights: [
      'Explore the world’s wonders with our dedicated local tour guides',
      'Unleash the story of ancient Inca legends',
      'Discover the remote must-see Amazon jungle',
      'Step back in time on Lake Titicaca',
      'Savor world-class gastronomy',
      'Unwind in boutique hotels',
    ],
    overview:
      'Peru’s complete signature journey across three distinct worlds in 12 days. Touch down in Lima before flying into the Amazon basin at Puerto Maldonado for three nights at a jungle lodge, then ascend to Cusco and the Sacred Valley, explore Machu Picchu by train, cross the Altiplano via Andahuaylillas and Raqchi to Puno, and sail Lake Titicaca to the Uros and Taquile islands.',
    itinerary: [
      {
        day: 1,
        title: 'Arrive Lima Airport / Welcome to Peru, the Land of the Inca!',
        description:
          'After clearing immigration and customs, it is a short walk to the shuttle bus for a 20-minute ride to your hotel.',
        hotel: 'Lima (Holiday Inn or similar, with free shuttle every 30 minutes outside customs)',
        meals: 'None',
      },
      {
        day: 2,
        title: 'Fly Lima to Puerto Maldonado / Transfer to Jungle Lodge',
        description:
          'After breakfast at your hotel, take the shuttle bus back to the airport where you check in at least 2 hours prior to your short flight to Puerto Maldonado (or according to your airline instructions). The local guide from your lodge will be waiting at the airport in Puerto Maldonado holding a sign with your name. It is a short drive to the local office where you repack into a small duffle bag provided by the lodge and store excess luggage. Then begin a 45-minute bus ride to the river port, followed by a river journey of about 1.5–3.5 hours depending on which lodge you are in. The river journey serves as your first introduction to the jungle, and upon arrival—after time to relax and enjoy the lodge—you will be escorted into the forest in the company of our trained guide. After arrival on your first day, you will have time for a short orientation to help you enjoy your stay in the jungle and answer any questions. Your guide will work with you to select activities each day, some of which will be based on weather conditions and wildlife sightings.',
        hotel: 'Jungle lodge (private bath, hot water, meals, and drinking water refills included)',
        meals: 'Lunch, Dinner',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Lupuna_tree%2C_Tambopata_River%2C_Peru..jpg/1920px-Lupuna_tree%2C_Tambopata_River%2C_Peru..jpg', // TODO: replace with client photo
      },
      {
        day: 3,
        title: 'Discover Forest Trails and Wetlands',
        description:
          'The first full day in the rainforest begins on the trail system leading to an oxbow lake. We board canoes and search for local birdlife and native animals—forest lake systems are the best places to spot birds and wildlife. Return to the lodge where a homemade dinner awaits.',
        hotel: 'Jungle lodge (private bath, hot water, meals, and drinking water refills included)',
        meals: 'Breakfast, Lunch, Dinner',
      },
      {
        day: 4,
        title: 'Into the Deep Forest',
        description:
          'We venture much further into the forest to visit the wetland system around an oxbow lake. The forests around these lakes teem with birdlife, and the lakes are home to black caiman and endangered giant river otters. Back at the lodge in the afternoon, you will have lunch followed by time to relax in a hammock or explore our clearly marked trail system independently.',
        hotel: 'Jungle lodge (private bath, hot water, meals, and drinking water refills included)',
        meals: 'Breakfast, Lunch, Dinner',
      },
      {
        day: 5,
        title: 'Rainforest Lodge to Puerto Maldonado / Fly to Cusco / Walking City Tour',
        description:
          'We leave early for the return journey downstream to Puerto Maldonado, where you will be transferred to the airport for your flight to Cusco. Your Echoes of the Andes tour guide will be waiting at the airport in Cusco holding a sign with your name to transfer you to the hotel for check-in, followed by a guided walking tour of the city center. The schedule is flexible to allow you time to adjust to the altitude.',
        hotel: 'Cusco',
        meals: 'Breakfast',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Catedral%2C_Plaza_de_Armas%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_73.JPG/1920px-Catedral%2C_Plaza_de_Armas%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_73.JPG', // TODO: replace with client photo
      },
      {
        day: 6,
        title: 'Cusco Outskirts Historical Tour / Free Afternoon in Cusco',
        description:
          '08:30 AM. Your tour guide will pick you up from your hotel and drive 15 minutes to the tranquil terraced rocks of the Tambomachay site. See Inca aqueducts, waterfalls, and canals, where it is said the emperor came to bathe and perform religious rites in the water. Choose to walk 7 km through local farms (or drive on paved road) to the mysterious Qenko temple ruins where sacrifices and mummification took place. Continue to the nearby ruins of Sacsayhuamán, one of the most significant archaeological legacies of the Incas; due to the complexity of the layout of the mega blocks of stone, some larger than a car, construction lasted more than 50 years and employed over 20,000 men. Return to your hotel and dine in restaurants of your choice. Pack an overnight bag or backpack to bring on the train to Machu Picchu and store excess luggage at your hotel in Cusco.',
        hotel: 'Cusco',
        meals: 'Breakfast',
      },
      {
        day: 7,
        title: 'Sacred Valley Tour by Car / Train to Aguas Calientes',
        description:
          '8:30 AM. Our guide and driver pick you up from your hotel, then drive 30 minutes to the Chinchero weavers’ village where local Quechua women demonstrate traditional Incan weaving and dyeing techniques (textiles are for sale and 100% of sales support the women’s textile community). Lunch will be arranged at a restaurant on the way (at your expense). Continue to Moray to explore unusual geologic sinkholes that the Inca reconstructed into concentric terraces to create a landscape masterpiece; its purpose has been debated for decades since it was rediscovered from the air in 1931. Drive to Maras terraced salt ponds—a cascade of pink-hued salt crystals from an actively flowing underground stream that has evaporated and pooled on the surface, with each pond owned and harvested by a local family. Continue to Ollantaytambo, the oldest still-occupied village in Peru. Arrive at the train station at least 20 minutes prior to scheduled departure and ride about 2 hours to the village of Aguas Calientes, where you walk to your hotel for check-in with time to dine on your own (option for short hikes during the day if desired).',
        hotel: 'Aguas Calientes',
        meals: 'Breakfast',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Salineras_de_Maras%2C_Maras%2C_Per%C3%BA%2C_2015-07-30%2C_DD_08.JPG/1920px-Salineras_de_Maras%2C_Maras%2C_Per%C3%BA%2C_2015-07-30%2C_DD_08.JPG', // TODO: replace with client photo
      },
      {
        day: 8,
        title: 'Machu Picchu - Cusco',
        description:
          '6:00–7:00 AM. After breakfast in your hotel, you meet up with your Echoes of the Andes guide and board the shuttle bus (earliest is 5:15 AM) to arrive at the main entrance to Machu Picchu National Park anytime after opening at 6:00 AM. Begin a guided tour for up to 2–3 hours through the ancient Inca city (option to hike Huayna Picchu if tickets are available and requested in advance). Exit the park and take the shuttle bus back to Aguas Calientes where you stop for lunch (at your expense) if time permits. Then walk to the station for the afternoon train to Ollantaytambo, where our driver will be waiting. Continue 2 hours by van to Cusco, arriving at your hotel by 6:00–7:00 PM (a good day to send out laundry at your hotel).',
        hotel: 'Cusco',
        meals: 'Breakfast',
        image: 'https://images.pexels.com/photos/2356059/pexels-photo-2356059.jpeg?auto=compress&w=1600', // TODO: replace with client photo
      },
      {
        day: 9,
        title: 'Explore Cusco on Your Own',
        description:
          'Enjoy a day of leisure in the historical city center. Museums, markets, and restaurants are within walking distance.',
        hotel: 'Cusco',
        meals: 'Breakfast',
      },
      {
        day: 10,
        title: 'Cusco to Puno by Tourist Bus',
        description:
          '6:20 AM. A driver will pick you up from your hotel and transfer you to the station for the 7:00 AM tourist bus. Begin a full-day ride through the beautiful highlands with stops at the "Sistine Chapel of the Andes," known as Andahuaylillas, and Raqchi ruins (entry to the sites is optional; buy tickets on site for about $18 USD pp). A buffet lunch stop is included. Arrive at the Puno bus station where a local driver will be waiting holding a sign with your name to transfer you to your hotel. Your local guide will meet you in the hotel lobby or call by phone at 6:00 PM for a pre-trip briefing. Walk to a local restaurant of your choice for dinner.',
        hotel: 'Puno',
        meals: 'Breakfast, Lunch',
      },
      {
        day: 11,
        title: 'Boat Trip to Uros and Taquile Islands / Return to Puno',
        description:
          '06:30 AM. Depart your hotel to the docks where you board motorized double-decker boats with a shared tour guide for a 30-minute trip to the Floating Reed Islands. Here you disembark to meet the Aymara people who demonstrate how they learned to build livable floating space and useful products from totora reed grass. Then reboard your boat and continue to Taquile Island where local men, famous for their knitting skills, can be observed knitting while strolling around the island. Step back in time to a place where people live without modern conveniences, farming and trading with each other to sustain their simple lifestyle. Walk around the island stopping for lunch in a local family-run "indigenous diner." Reboard your boat and return to Puno, where you transfer to your hotel by 4:00–5:00 PM.',
        hotel: 'Puno',
        meals: 'Breakfast',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/023_Uros_Islands_of_Reeds_Lake_Titicaca_Peru_3074_%2815181518852%29.jpg/1920px-023_Uros_Islands_of_Reeds_Lake_Titicaca_Peru_3074_%2815181518852%29.jpg', // TODO: replace with client photo
      },
      {
        day: 12,
        title: 'Puno to Lima / Farewell to the Land of the Inca',
        description:
          'Our driver will pick you up at your hotel at least 3 hours prior to the scheduled departure for the flight to Lima. Drive about 45 minutes to the airport in Juliaca, where you board your flight to Lima. Allow at least 5–6 hours or more layover in Lima airport before connecting for your flight to return home.',
        hotel: 'None',
        meals: 'Breakfast',
      },
    ],
    includes: [
      'All ground transportation',
      '3 nights in the jungle lodge with private bathrooms and meals (B, L, D)',
      '8 nights in 3* hotels in Cusco and Puno (plus Lima/Aguas Calientes per itinerary); private bathroom and breakfast included',
      'Round trip train tickets (Ollantaytambo - Machu Picchu)',
      'Round trip bus tickets (Aguas Calientes to Machu Picchu)',
      '1 entry to each of the sites as listed on your itinerary',
      '1 Machu Picchu entry ticket on Circuit 2 or 3 (subject to availability at the time of booking)',
      'One-way tickets for the bus ride from Cusco to Puno, including lunch',
      'Local English-speaking tour guides during your activities',
      'Guided tours to all the sites as listed in your itinerary',
      'Shared boating excursions and guided tours in Amazon and Lake Titicaca',
    ],
    notIncluded: [
      'International airfare',
      'Domestic airfare (LIM-PEM; PEM-CUZ; JUL-LIM), estimated $500–$700 USD per person',
      'Meals: lunch or dinner (outside included lodge meals and Day 10 buffet lunch)',
      'Entry tickets to historical sites on the bus ride from Cusco to Puno (bring $18 USD per person in cash and pay in person; optional)',
      'Purified drinking water',
      'Travel insurance',
      'Gratuities',
      'Accommodations before the trip begins and after the trip concludes',
    ],
    importantNotes: [
      'Domestic flights (LIM–PEM, PEM–CUZ, JUL–LIM) are not included and are estimated at $500–$700 USD per person.',
      'Optional entry tickets for Andahuaylillas and Raqchi along the Cusco–Puno route cost approximately $18 USD per person in cash on site.',
      'Huayna Picchu hike on Day 8 is optional, subject to ticket availability and advance request.',
      'Allow at least 5–6 hours layover in Lima airport on Day 12 before your international return flight.',
    ],
  },
];

export function getTripBySlug(slug: string): Trip | undefined {
  return trips.find((trip) => trip.slug === slug);
}
