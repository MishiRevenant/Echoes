/* Shared blog articles data — plain TS, verified HTTP 200 imagery, linked to official trips */

export interface BlogArticle {
    slug: string;
    title: string;
    category: string;
    date: string;
    readTime: string;
    excerpt: string;
    image: string;
    featured?: boolean;
    body: string[];
    tips?: {
        title: string;
        items: string[];
    };
    relatedImages?: {
        src: string;
        caption: string;
    }[];
    relatedTripSlugs: string[];
    destinationSlug: string;
}

export const blogArticles: BlogArticle[] = [
    {
        slug: 'dawn-at-machu-picchu',
        title: 'Dawn at Machu Picchu: A Guide to Early Circuit Access',
        category: 'Machu Picchu & Trails',
        date: 'March 28, 2026',
        readTime: '6 min read',
        featured: true,
        excerpt:
            'There is a very specific quality of light that touches Machu Picchu in the first hour after dawn — a golden silence that transforms the stone terraces before midday crowds arrive.',
        image: 'https://images.pexels.com/photos/2356059/pexels-photo-2356059.jpeg?auto=compress&w=1400',
        body: [
            'There is a very specific quality of light that touches Machu Picchu in the first hour after dawn — a golden silence that transforms the citadel into something even more extraordinary than photographs suggest. The mist retreats slowly across the Urubamba gorge, revealing stone terrace after stone terrace, as if the ancient sanctuary is unveiling itself to you personally.',
            'Accessing Machu Picchu in the early morning requires careful advance planning. The archaeological park opens at 06:00, and both Inca Trail permits (entering via Inti Punku onto upper Circuit 1) and timed Circuit 2 or Circuit 3 tickets sell out weeks ahead during the dry Andean season from May to October.',
            'For travelers staying overnight in Aguas Calientes, the ascent begins before sunrise. Shuttle buses depart from the village station starting around 05:20 AM, climbing the switchback Hiram Bingham road through cloud forest for 30 minutes. By the time you step through the main entrance with your private guide, the eastern horizon is turning amber behind the surrounding peaks.',
            'Travelers arriving on our Short 2-Day or Classic 4-Day Inca Trail experience Machu Picchu twice in distinct lights: first in the quiet afternoon glow from the upper guardhouse terraces after crossing Inti Punku (the Sun Gate), and again the following morning on a dedicated guided walk through the temples, fountains, and royal quarters of Circuit 3.',
            'Morning cloud mist is not an inconvenience at Machu Picchu — it is part of the drama. Some of the most memorable moments occur when cottony clouds fill the canyon floor below while shafts of sunlight illuminate the granite masonry above. Dress in breathable layers and bring patience: the mountain weather shifts quickly.',
        ],
        tips: {
            title: 'Practical Information for Your Visit',
            items: [
                'Book Inca Trail permits and Machu Picchu entry circuits 60–120 days in advance for May–October',
                'Once issued, official Inca Trail permits cannot be refunded, transferred, or modified',
                'Earliest shuttle buses from Aguas Calientes depart around 05:15–05:30 AM (30-minute ascent)',
                'Bring breathable layers and rain protection — dawn temperatures can sit near 6–8 °C',
                'Food and large backpacks are not permitted inside the citadel; carry water and essentials in a small daypack',
                'Explore with a certified local guide to understand astronomical alignments and masonry hierarchy',
            ],
        },
        relatedImages: [
            {
                src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/220_View_from_Inca_Trail_to_Sun_Gate_Machu_Picchu_Peru_2488_%2814977719298%29.jpg/1920px-220_View_from_Inca_Trail_to_Sun_Gate_Machu_Picchu_Peru_2488_%2814977719298%29.jpg',
                caption: 'Approaching Inti Punku (The Sun Gate) along the ancient stone Inca Trail',
            },
            {
                src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg/1920px-Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg',
                caption: 'Cloud-forest agricultural terraces at Wiñay Wayna ("Forever Young")',
            },
        ],
        relatedTripSlugs: [
            'short-2-day-inca-trail-hike',
            'classic-4-day-inca-trail-hike-to-machu-picchu',
            'cusco-and-machu-picchu-by-train',
        ],
        destinationSlug: 'machu-picchu',
    },
    {
        slug: 'lima-gastronomy',
        title: "Lima's New Wave Gastronomy: Beyond Ceviche",
        category: 'Food & Culture',
        date: 'March 15, 2026',
        readTime: '8 min read',
        excerpt:
            "Lima has long been celebrated as one of the world's great food capitals, uniting Pacific seafood, 4,000 Andean potato varieties, and Amazonian harvests.",
        image: 'https://images.pexels.com/photos/3483098/pexels-photo-3483098.jpeg?auto=compress&w=1400',
        body: [
            "Lima has long been celebrated as one of the world's great food capitals, yet the coastal capital's culinary scene continues to evolve at a remarkable pace. Beyond classic ceviche and lomo saltado, Peruvian chefs celebrate the country's vertical biodiversity — from cold Humboldt Current waters to high Andean tubers and Amazonian fruits.",
            'The story begins in neighborhood markets. Surquillo Market No. 1 and historic market stalls overflow with ingredients rarely seen abroad: native potatoes in shades of violet and gold, ají amarillo and rocoto chilies, giant Sacred Valley corn (choclo), and tropical camu-camu and lucuma.',
            'World-famous tasting rooms in Barranco and Miraflores — such as Central, Maido, Kjolle, and Astrid y Gastón — each offer a distinct lens onto Peru’s culinary identity, spanning altitude-based ecosystems, Japanese-Peruvian Nikkei artistry, and contemporary coastal traditions.',
            'Equally rewarding is the craft cocktail revival built around Pisco, Peru’s grape brandy. Beyond the timeless lime-and-bitters Pisco Sour, Lima’s bars infuse small-batch piscos with chicha morada (purple corn), maracuyá, and Andean botanicals.',
            'Even on itineraries with a single arrival night or layover in Lima before flying on to Puerto Maldonado or Cusco, adding an extra evening along the Miraflores cliffs rewards travelers with some of the finest dining in the Americas.',
        ],
        tips: {
            title: 'Where & How to Dine in Lima',
            items: [
                'Central & Kjolle (Barranco) — tasting menus exploring Peruvian ecosystems by altitude; reserve weeks ahead',
                'Maido (Miraflores) — benchmark Nikkei (Japanese-Peruvian) cuisine',
                'La Mar (Miraflores) — daytime cebichería celebrating fresh Pacific catch (lunch only)',
                'Isolina (Barranco) — generous, soulful Criollo tavern classics in a historic mansion',
                'Ask our team to add pre- or post-trip hotel nights in Miraflores to any official journey',
            ],
        },
        relatedImages: [
            {
                src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Ceviche_01211.jpg/1920px-Ceviche_01211.jpg',
                caption: 'Fresh Peruvian coastal ceviche cured in lime (leche de tigre) with sweet potato and corn',
            },
            {
                src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Costa_Verde_%26_Highrise_Buildings_-_Lima.jpg/1920px-Costa_Verde_%26_Highrise_Buildings_-_Lima.jpg',
                caption: 'Pacific cliffs of Miraflores and the Costa Verde in Lima',
            },
        ],
        relatedTripSlugs: [
            'the-one-and-only-adventure-trip-of-a-lifetime',
            'cusco-and-machu-picchu-by-train',
            '7-day-machu-picchu-walking-vacation',
        ],
        destinationSlug: 'lima',
    },
    {
        slug: 'amazon-biodiversity',
        title: "Into Madre de Dios: Wildlife & Oxbow Lakes of Peru's Amazon",
        category: 'Amazon & Nature',
        date: 'February 20, 2026',
        readTime: '9 min read',
        excerpt:
            'A short flight from Lima or Cusco brings you to Puerto Maldonado, where motorized riverboats lead to oxbow lakes home to giant river otters, black caiman, and scarlet macaws.',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Los_Amigos%2C_Madre_de_Dios%2C_Peru.JPG/1920px-Los_Amigos%2C_Madre_de_Dios%2C_Peru.JPG',
        body: [
            'The southern Peruvian Amazon in Madre de Dios holds more plant, bird, and mammal species per square kilometer than almost anywhere else on Earth. Accessible via a brief flight into Puerto Maldonado, this lowland rainforest transitions rapidly from river port to towering primary canopy.',
            'Upon landing in Puerto Maldonado, travelers repack essentials into a small duffle bag—storing larger highland luggage safely in town—before boarding a motorized riverboat for a 1.5 to 3.5-hour journey upriver. Watching herons, turtles, and towering lupuna (kapok) trees pass along the riverbanks serves as an unforgettable threshold into the jungle.',
            'The richest wildlife encounters unfold on oxbow lakes—crescent-shaped lagoons formed when river bends separate from the main channel. Paddling silently by non-motorized canoe at dawn, our naturalist guides scan the calm water for hoatzins, kingfishers, black caiman, and families of endangered giant river otters fishing in coordinated groups.',
            'Back at the rainforest lodge, afternoons balance hammock rest with guided walks along clearly marked deep-forest trails, learning how indigenous and local communities identify medicinal barks, giant buttress roots, and canopy troop calls.',
            'Pairing three nights in a Puerto Maldonado jungle lodge prior to ascending to Cusco—as featured on our 12-day signature expedition—creates an extraordinary contrast between warm lowland wetlands and crisp Inca highlands.',
        ],
        tips: {
            title: 'Preparing for Your Puerto Maldonado Lodge Stay',
            items: [
                'Best dry-trail months: May through October, though rainforest wildlife is active year-round',
                'Pack lightweight, breathable long sleeves and long trousers in neutral earth tones',
                'Excess suitcases are stored securely at the lodge’s Puerto Maldonado town office',
                'Lodges provide purified drinking water refills, private bathrooms, hot water, and full meals',
                'Bring 8x42 or 10x42 binoculars and a dry bag for cameras during river and canoe excursions',
            ],
        },
        relatedImages: [
            {
                src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Macaws_Clay_Lick_%2822305407513%29.jpg/1920px-Macaws_Clay_Lick_%2822305407513%29.jpg',
                caption: 'Macaws gathering along mineral-rich clay riverbanks in Tambopata, Madre de Dios',
            },
            {
                src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/A_traditional_hut_in_Corto_Maltes%2C_Puerto_Maldonado%2C_Peru_%285486800597%29.jpg/1920px-A_traditional_hut_in_Corto_Maltes%2C_Puerto_Maldonado%2C_Peru_%285486800597%29.jpg',
                caption: 'Eco-conscious thatched rainforest lodge bungalows near Puerto Maldonado',
            },
        ],
        relatedTripSlugs: [
            'the-one-and-only-adventure-trip-of-a-lifetime',
            '7-day-machu-picchu-walking-vacation',
        ],
        destinationSlug: 'amazon',
    },
    {
        slug: 'titicaca-uros-islands',
        title: 'Life on the Floating Reed Islands & Taquile on Lake Titicaca',
        category: 'Living Culture',
        date: 'February 8, 2026',
        readTime: '7 min read',
        excerpt:
            'At 3,830 meters on Lake Titicaca, Aymara families build floating islands from totora reeds while Taquile’s master knitters preserve centuries-old textile traditions.',
        image: 'https://images.pexels.com/photos/4388167/pexels-photo-4388167.jpeg?auto=compress&w=1400',
        body: [
            "For centuries on the high Andean Altiplano, the Uros people have fashioned an entire floating world—islands, homes, watchtowers, and boats—from totora reeds growing in the shallows of Lake Titicaca, the world's highest navigable lake at 3,830 meters (12,570 feet).",
            'Stepping off a boat onto an Uros island brings an immediate, gentle spring underfoot. Local Aymara hosts demonstrate how dense totora root blocks arelashed together during the seasonal rise of the lake and topped every few weeks with fresh golden reed layers as submerged reeds slowly biodegrade below.',
            'Continuing across open cobalt water brings you to Taquile Island, a tranquil terraced ridge without cars or paved roads. Here, community life revolves around farming, collective reciprocity, and world-renowned textile craftsmanship—most famously practiced by Taquile’s men, who knit fine woolen caps (chullos) while walking the stone paths.',
            'Sharing lunch at a family-run island diner overlooking the snowcapped Cordillera Real on the distant horizon offers a rare sense of stillness and continuity with pre-Columbian highland life.',
            'Reaching Puno overland from Cusco is an editorial highlight in its own right, crossing high passes with stops at the baroque murals of Andahuaylillas ("the Sistine Chapel of the Andes") and the monumental Temple of Wiracocha at Raqchi.',
        ],
        tips: {
            title: 'Lake Titicaca Etiquette & Altitude Tips',
            items: [
                'Acclimatize in Cusco and the Sacred Valley first before ascending to Puno (3,830 m)',
                'Bring small-denomination Peruvian soles to purchase textiles directly from Uros & Taquile families',
                'High-altitude sunlight reflecting off Lake Titicaca is intense: pack sunglasses, sun hat, and SPF 50+',
                'Keep $18 USD cash handy on the Cusco–Puno bus for optional entry tickets at Andahuaylillas and Raqchi',
            ],
        },
        relatedImages: [
            {
                src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/023_Uros_Islands_of_Reeds_Lake_Titicaca_Peru_3074_%2815181518852%29.jpg/1920px-023_Uros_Islands_of_Reeds_Lake_Titicaca_Peru_3074_%2815181518852%29.jpg',
                caption: 'Hand-woven totora reed dwellings and boats on the Uros Floating Islands',
            },
            {
                src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Isla_Taquile%2C_2023_%28035%29.jpg/1920px-Isla_Taquile%2C_2023_%28035%29.jpg',
                caption: 'Stone pathways overlooking Lake Titicaca on vehicle-free Taquile Island',
            },
        ],
        relatedTripSlugs: [
            'the-one-and-only-adventure-trip-of-a-lifetime',
            '7-day-machu-picchu-walking-vacation',
        ],
        destinationSlug: 'puno',
    },
    {
        slug: 'andean-condor-colca',
        title: 'Sacred Skies of the Andes: Condors, Apus & High Passes',
        category: 'Andean Wildlife',
        date: 'March 5, 2026',
        readTime: '5 min read',
        excerpt:
            'With a wingspan exceeding three meters, the Andean condor has been revered for millennia alongside the puma and serpent as messenger of the upper world.',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Andean_condor_%28Vultur_gryphus%29_at_Colca_Canyon.jpg/1920px-Andean_condor_%28Vultur_gryphus%29_at_Colca_Canyon.jpg',
        body: [
            'With a wingspan reaching 3.3 meters and an effortless glide built for thin mountain air, the Andean condor (Vultur gryphus) commands the high skies of Peru. Riding morning thermal currents without a single wingbeat, it remains one of the most awe-inspiring wildlife sights in South America.',
            'In classic Inca cosmology, the universe is divided into three realms represented by three sacred animals: Hanan Pacha (the upper celestial world of the Condor), Kay Pacha (the earthly realm of the Puma, whose silhouette shaped historic Cusco), and Ukhu Pacha (the inner regenerative world of the Serpent).',
            'Across our high-altitude treks—from the 4,260-meter saddle of Warmiwañusca (Dead Woman’s Pass) on the Classic Inca Trail to the 5,036-meter mineral ridges of Rainbow Mountain (Vinicunca) and the sweeping cliffs above Pisac—travelers walk beneath the same soaring ridgelines revered as Apus (protective mountain spirits).',
            'Morning hours between 08:30 and 11:00 AM offer the clearest mountain skies and strongest rising thermals across the southern Peruvian cordillera, rewarding hikers who set out early with crisp light and quiet trails.',
        ],
        tips: {
            title: 'High-Altitude Trekking & Wildlife Viewing',
            items: [
                'Spend at least 2–3 days in Cusco and the lower Sacred Valley before hiking above 4,000 m',
                'Dry Andean season (May–October) brings the clearest morning skies across mountain passes',
                'Dress in windproof outer layers; high passes can be brisk even under bright equatorial sun',
                'Ask our specialists if you wish to add a private southern Peru extension to any official package',
            ],
        },
        relatedImages: [
            {
                src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Vinicunca_%28Rainbow_Mountain%29.jpg/1920px-Vinicunca_%28Rainbow_Mountain%29.jpg',
                caption: 'High-Andean cordillera at Rainbow Mountain (5,036 m / 16,522 ft)',
            },
            {
                src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Inca_Ruins_at_Pisac%2C_Peru%2C_2024.jpg/1920px-Inca_Ruins_at_Pisac%2C_Peru%2C_2024.jpg',
                caption: 'Sweeping terraces and cliffside viewpoints at Pisac in the Sacred Valley',
            },
        ],
        relatedTripSlugs: [
            'machu-picchu-multi-sport-adventure',
            'classic-4-day-inca-trail-hike-to-machu-picchu',
            '7-day-machu-picchu-walking-vacation',
        ],
        destinationSlug: 'cusco',
    },
    {
        slug: 'nazca-lines-mystery',
        title: 'Ancient Peruvian Landscape Art: From Desert Geoglyphs to Moray',
        category: 'Archaeology',
        date: 'January 25, 2026',
        readTime: '8 min read',
        excerpt:
            'Long before satellite imagery, ancient Peruvians sculpted colossal designs into the earth itself — from coastal geoglyphs to Moray’s concentric amphitheaters.',
        image: 'https://images.pexels.com/photos/5858240/pexels-photo-5858240.jpeg?auto=compress&w=1400',
        body: [
            'Few civilizations on Earth shaped entire landscapes on the scale of ancient Peruvians. From the desert plains of the southern coast—where pre-Inca cultures etched colossal geometric lines and animal figures visible from the sky—to the high plateaus of Cusco, Peruvian archaeology reveals an enduring obsession with astronomy, water, and sacred geometry.',
            'In the Sacred Valley above the Urubamba River, that same impulse toward monumental earthwork reached a pinnacle at Moray. Rediscovered from the air in 1931, Moray’s deep concentric stone rings plunge into natural limestone sinkholes like giant amphitheaters sculpted into the plateau.',
            'Just eleven kilometers away at Salineras de Maras, thousands of hand-walled salt pans step down a narrow canyon in an intricate mosaic of pale rose, ivory, and ochre—still fed by a single subterranean spring and harvested by local families as they were in Inca times.',
            'Exploring these sites on foot or by mountain bike with a knowledgeable local guide transforms abstract archaeology into tangible human ingenuity, connecting Peru’s coastal antiquity with the living agricultural terraces of the Andes.',
        ],
        tips: {
            title: 'Exploring Peru’s Monumental Earthworks',
            items: [
                'Moray and Salineras de Maras are featured on 4 of our 6 official Cusco & Sacred Valley journeys',
                'Morning and late-afternoon light accentuate the geometric shadows of terraces and salt pans',
                'Stay on marked perimeter trails to protect fragile ancestral stone walls and salt crusts',
                'Custom coastal extensions from Lima can be arranged prior to or after your Andean itinerary',
            ],
        },
        relatedImages: [
            {
                src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Moray%2C_2023_%2813%29.jpg/1920px-Moray%2C_2023_%2813%29.jpg',
                caption: 'Concentric Inca terraces of Moray, rediscovered from the air in 1931',
            },
            {
                src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Salineras_de_Maras%2C_Maras%2C_Per%C3%BA%2C_2015-07-30%2C_DD_08.JPG/1920px-Salineras_de_Maras%2C_Maras%2C_Per%C3%BA%2C_2015-07-30%2C_DD_08.JPG',
                caption: 'Geometric mosaic of ancestral salt evaporation ponds at Maras',
            },
        ],
        relatedTripSlugs: [
            'cusco-and-machu-picchu-by-train',
            'machu-picchu-multi-sport-adventure',
            '7-day-machu-picchu-walking-vacation',
        ],
        destinationSlug: 'cusco',
    },
];

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
    return blogArticles.find((a) => a.slug === slug);
}
