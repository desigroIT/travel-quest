import { Tour, Testimonial, Destination } from "@/types";

export const tours: Tour[] = [
  {
    id: "pulli-trail",
    title: "PULLI TRAIL",
    description: "The Leopard Odyssey",
    longDescription: "Big Cat Tracking, Dry Zone Safaris, High and Cloud Forests and Coastal Wilderness",
    duration: "15 Days / 14 Nights",
    price: 4500,
    image: "/images/signature-tours/pulli-trail.png",
    category: "Wildlife Safari",
    highlights: [
      "Leopard tracking with expert guides",
      "Luxury tented accommodation",
      "Night safari experiences",
      "Wildlife photography sessions"
    ],
    color: "#D4AF37",
    tourType: "Expedition",
    tourMood: "Mixed",
    includes: [
      "Accommodation: The tour package includes accommodation for 14 nights at good 3-star hotels and specialized safari chalets.",
      "Room Sharing: Accommodation is based on twin/double sharing rooms, per night/daily for travelers. Single Occupancy with supplement.",
      "Meals: Daily breakfast (BB) throughout and Breakfast and Lunch during safari days.",
      "Food Preferences: Please inform us of your preferred food choices when making your booking. The tour operator will ensure that your dietary preferences are accommodated during safari meals.",
      "Activities: 10 Trail Safari Opportunities (seven full and three half-day sessions) in custom safari jeeps with expert trackers and licensed guides in Wilpattu, Kumana, and Yala. Park entrance, jeep fees and any government taxes are included.",
      "Transportation: All transfers and local transportation included."
    ],
    excludes: [
      "Any meals other than meals included in the hotel package.",
      "Any extra beverages or food.",
      "Any Tips to the staff.",
      "Any personal effects not mentioned here."
    ],
    keyDestinations: [
      "Wilpattu National Park",
      "Horton Plains National Park",
      "Kumana National Park",
      "Yala National Park"
    ],
    itinerary: [
      {
        title: "PART 1: THE NORTHERN WILDS — WILPATTU & NUWARA ELIYA (DAY 1–7)",
        image: "https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?q=80&w=1200",
        days: [
          {
            day: "DAY 1",
            title: "Arrival & Negombo",
            description: "Arrive at Bandaranaike International Airport (CMB). Meet your private guide and transfer to your hotel near the coast. If you arrive early, there is plenty of time for you to enjoy Negombo beach.\n\nEvening Tour Briefing: Your go-to naturalist will meet you before the dinner. Enjoy a welcome dinner and detailed briefing on the leopard tracking protocols and the trails ahead.",
            accommodation: "3-STAR HOTEL, BED"
          },
          {
            day: "DAY 2",
            title: "Transfer to Wilpattu",
            description: "After Breakfast, transfer to the lodge overlooking Wilpattu National Park (Drive time approx 3.5 hours). Lunch will be served on the way to Arugam Bay. Settle in at the Resort. Begin to feel prepare for your first safari.\n\nAfternoon Safari: By 2:30pm head into Wilpattu, to begin the hunt for leopards, sloth bear, and large herds of spotted deer around the park's characteristic villus (natural waterholes). We will be returning from the park by 05 pm. Dinner will be served at the resort.",
            accommodation: "THAMANKADUWA RESORT, FB"
          },
          {
            day: "DAY 3–5",
            title: "Wilpattu Full Immersion",
            description: "Full-Day Safaris: Three consecutive full days of dedicated exploration in Wilpattu. Focus on the park's leopard territories, wandering along the magnificent open plains and dense dry forest patches. Utilize the early morning and late afternoon hours for the best predator sightings. Safari will begin at 5:30am from the resort & Safari will end at 06:00pm. Picnic Breakfast & lunch will be served inside the park. Dinner will be served at the Hotel.",
            accommodation: "THAMANKADUWA RESORT, FB"
          },
          {
            day: "DAY 6",
            title: "Transfer to Nuwara Eliya",
            description: "After Breakfast drive to Nuwara Eliya (Drive time approx. 200km). Lunch will be served on the way to Nuwara Eliya. Morning city tours are available for you to enjoy cold climate after 04 days of continuous safaris in the wild. Dinner will be served at the Hotel.",
            accommodation: "NUWARA ELIYA HOTEL, FB"
          },
          {
            day: "DAY 7",
            title: "Horton Plains National Park",
            description: "Leave Hotel 05:00am to Horton plains National Park where you will be able to see mountain leopards (very rare), which are adapted to cold weather along with lot of other animals which most of them are endemic to Sri Lanka. Picnic Breakfast & Lunch will be served inside the park. Dinner will be served at the Hotel.",
            accommodation: "NUWARA ELIYA HOTEL, FB"
          }
        ]
      },
      {
        title: "PART 2: THE REMOTE COAST — KUMANA NATIONAL PARK (DAY 8–11)",
        image: "https://images.unsplash.com/photo-1456926631375-92c8ce872def?q=80&w=1200",
        days: [
          {
            day: "DAY 8",
            title: "Transfer to Kumana",
            description: "Scenic Transfer. After breakfast, begin the long, immersive transfer to the East Coast (approx. 06 hours). Lunch will be served on the way to Arugam Bay. Settle into your accommodation near Kumana/Arugam Bay.\n\nAfternoon Relaxation: Enjoy a well-deserved afternoon relaxing on the beach or by the pool, preparing for the remote wilderness ahead.",
            accommodation: "BAY VISTA APARTMENT / JUNGLE QUEEN, FB"
          },
          {
            day: "DAY 9–11",
            title: "Kumana Deep Wilderness",
            description: "Full-Day Safari: Three consecutive full days to explore the untamed wild. Leave the hotel by 05:00am to Kumana National Park. Explore the remote Kumana National Park, famous for its Leopards and Kumana Villu, and the incredible diversity of endemic and migratory birds. Picnic Breakfast & Lunch will be served inside the park. Safari will end at 05:00pm. Dinner will be served at the hotel.",
            accommodation: "BAY VISTA APARTMENT / JUNGLE QUEEN, FB"
          }
        ]
      },
      {
        title: "PART 3: THE SOUTHERN CORRIDOR — YALA & DEPARTURE (DAY 12–15)",
        image: "https://images.unsplash.com/photo-1535083783855-76ae62b2914e?q=80&w=1200",
        days: [
          {
            day: "DAY 12",
            title: "Transfer to Yala",
            description: "Morning Transfer. Drive south to the Yala region (approx. 4.5 hours). Lunch will be served on the way to Yala. Evening Half Day Safari in Yala (Block 01) a strategy often used to target specific leopard territories away from the main crowds. Safari will end at 06:00pm. Dinner will be served at the resort.",
            accommodation: "YALA CHAARYA BY LALAN LEISURE, FB"
          },
          {
            day: "DAY 13–14",
            title: "Yala Full-Day Safaris",
            description: "Full-Day Safari: Two consecutive full days in Yala National Park, utilizing your guide's expertise in the terrain to put yourself in the best possible position for that perfect sighting. Leave the hotel by 05:00am to Yala National Park, the high-stakes days for your Leopard Odyssey. Picnic Breakfast & Lunch will be served inside the park. Safari will end at 06:00pm. Dinner will be served at the resort.",
            accommodation: "YALA CHAARYA BY LALAN LEISURE, FB"
          },
          {
            day: "DAY 15",
            title: "Transfer to Colombo & Departure",
            description: "Following breakfast, Transfer to CMB. Begin the scenic drive back towards the capital region (CMB).\n\nEvening City Tour: Enjoy a brief overview of Colombo's cultural and commercial highlights.\n\nTransfer to Bandaranaike International Airport (CMB) for your international departure, concluding your Leopard Odyssey."
          }
        ]
      }
    ],
    wildlife: [
      { name: "Sri Lankan Leopard", image: "https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?q=80&w=600" },
      { name: "Sloth Bear", image: "https://images.unsplash.com/photo-1589656966895-2f33e7653819?q=80&w=600" },
      { name: "Spotted Deer", image: "https://images.unsplash.com/photo-1484406566174-437a054e2786?q=80&w=600" }
    ]
  },
  {
    id: "kanda-trail",
    title: "KANDA TRAIL",
    description: "Highland Wilderness Explorer",
    longDescription: "Mountain Forests, Cloud Leopards, Endemic Birds and Misty Highlands of Central Sri Lanka",
    duration: "8 Days / 7 Nights",
    price: 2800,
    image: "/images/signature-tours/Kanda-trail.jpg",
    category: "Wildlife & Nature",
    highlights: [
      "Highland wildlife tracking",
      "Endemic bird watching",
      "Cloud forest exploration",
      "Mountain leopard search"
    ],
    color: "#8B7355",
    tourType: "Expedition",
    tourMood: "Immersive",
    includes: [
      "Accommodation: 7 nights at premium eco-lodges and boutique hotels in the highlands.",
      "Room Sharing: Twin/double sharing basis. Single supplement available.",
      "Meals: Daily breakfast and lunch during safari/trekking days.",
      "Activities: 5 guided safari and trekking sessions with expert naturalists.",
      "Transportation: All transfers in comfortable 4WD vehicles."
    ],
    excludes: [
      "Meals not mentioned in the itinerary.",
      "Personal expenses and tips.",
      "Travel insurance.",
      "International flights."
    ],
    keyDestinations: [
      "Horton Plains National Park",
      "Knuckles Mountain Range",
      "Peak Wilderness Sanctuary",
      "Sinharaja Forest Reserve"
    ],
    itinerary: [
      {
        title: "PART 1: THE MISTY HIGHLANDS — KANDY & KNUCKLES (DAY 1–4)",
        image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?q=80&w=1200",
        days: [
          {
            day: "DAY 1",
            title: "Arrival & Transfer to Kandy",
            description: "Arrive at CMB Airport. Meet your naturalist guide and transfer to Kandy (approx. 3.5 hours). Check in to your highland boutique hotel. Evening briefing and welcome dinner with views of the surrounding mountains.",
            accommodation: "HIGHLAND BOUTIQUE HOTEL, BB"
          },
          {
            day: "DAY 2–3",
            title: "Knuckles Mountain Range Expedition",
            description: "Two full days exploring the UNESCO-listed Knuckles Mountain Range. Trek through cloud forests, discover endemic flora, and search for elusive mountain wildlife including the purple-faced langur and giant squirrels. Expert naturalist guides will lead you through ancient trails.",
            accommodation: "ECO LODGE KNUCKLES, FB"
          },
          {
            day: "DAY 4",
            title: "Transfer to Nuwara Eliya",
            description: "Morning transfer through scenic tea country to Nuwara Eliya. Afternoon visit to Horton Plains for the famous World's End viewpoint. Search for sambar deer and mountain hawk-eagles in the grasslands.",
            accommodation: "NUWARA ELIYA HOTEL, FB"
          }
        ]
      },
      {
        title: "PART 2: THE ANCIENT RAINFOREST — SINHARAJA (DAY 5–8)",
        image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?q=80&w=1200",
        days: [
          {
            day: "DAY 5",
            title: "Transfer to Sinharaja",
            description: "Drive south to the Sinharaja Forest Reserve, a UNESCO World Heritage Site. This pristine rainforest is home to more than 60% of Sri Lanka's endemic species. Settle into your forest-edge accommodation.",
            accommodation: "SINHARAJA RAINFOREST LODGE, FB"
          },
          {
            day: "DAY 6–7",
            title: "Sinharaja Deep Forest Exploration",
            description: "Two full days in Sinharaja with expert ornithologists. Join mixed-species feeding flocks, spot endemic birds like the Sri Lanka Blue Magpie and Red-faced Malkoha. Night walks to discover nocturnal species including the Sri Lankan endemic pit viper.",
            accommodation: "SINHARAJA RAINFOREST LODGE, FB"
          },
          {
            day: "DAY 8",
            title: "Departure",
            description: "After a final morning nature walk, transfer to CMB Airport for your departure (approx. 4 hours). Farewell lunch en route."
          }
        ]
      }
    ],
    wildlife: [
      { name: "Purple-faced Langur", image: "https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?q=80&w=600" },
      { name: "Sri Lanka Blue Magpie", image: "https://images.unsplash.com/photo-1444464666168-49d633b86797?q=80&w=600" },
      { name: "Sambar Deer", image: "https://images.unsplash.com/photo-1484406566174-437a054e2786?q=80&w=600" }
    ]
  },
  {
    id: "ukmaya-trail",
    title: "UKMAYA TRAIL",
    description: "Avian Wonderland",
    longDescription: "Endemic Birding, Wetland Safaris, Rainforest Canopy Walks and Migratory Bird Spectacles",
    duration: "10 Days / 9 Nights",
    price: 3200,
    image: "/images/signature-tours/ukmaya-trail.png",
    category: "Birding Tour",
    highlights: [
      "Endemic bird species tracking",
      "Multiple national park visits",
      "Expert ornithologist guide",
      "Photography workshops"
    ],
    color: "#4A9B7F",
    tourType: "Expedition",
    tourMood: "Contemplative",
    includes: [
      "Accommodation: 9 nights at birding lodges and nature resorts.",
      "Room Sharing: Twin/double sharing basis. Single supplement available.",
      "Meals: Full board during safari days, BB at transit hotels.",
      "Activities: Daily birding walks with expert ornithologist.",
      "Equipment: Spotting scopes and field guides provided.",
      "Transportation: All transfers in bird-friendly quiet vehicles."
    ],
    excludes: [
      "Personal photography equipment.",
      "Meals not mentioned in the itinerary.",
      "Tips and personal expenses.",
      "Travel insurance."
    ],
    keyDestinations: [
      "Sinharaja Forest Reserve",
      "Bundala National Park",
      "Kitulgala Rainforest",
      "Muthurajawela Wetlands"
    ],
    itinerary: [
      {
        title: "PART 1: THE WETLANDS & DRY ZONE — BUNDALA & TISSA (DAY 1–4)",
        image: "https://images.unsplash.com/photo-1444464666168-49d633b86797?q=80&w=1200",
        days: [
          {
            day: "DAY 1",
            title: "Arrival & Muthurajawela Wetlands",
            description: "Arrive at CMB Airport. Transfer to Negombo. Afternoon boat safari through the Muthurajawela Wetlands to spot water birds, kingfishers, and migrant waders.",
            accommodation: "NEGOMBO BEACH HOTEL, BB"
          },
          {
            day: "DAY 2–3",
            title: "Bundala National Park",
            description: "Transfer south to Bundala, Sri Lanka's premier RAMSAR wetland site. Two full days exploring for greater flamingos, painted storks, and over 200 migratory species. Evening birding sessions at Tissa Wewa lake.",
            accommodation: "TISSA ECO LODGE, FB"
          },
          {
            day: "DAY 4",
            title: "Yala Block 5 Special Birding",
            description: "Special access birding session in the less-visited Yala Block 5, known for raptors and forest birds. Afternoon transfer to hill country.",
            accommodation: "HILL COUNTRY LODGE, FB"
          }
        ]
      },
      {
        title: "PART 2: THE RAINFOREST CANOPY — SINHARAJA & KITULGALA (DAY 5–10)",
        image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?q=80&w=1200",
        days: [
          {
            day: "DAY 5–7",
            title: "Sinharaja Deep Birding",
            description: "Three days dedicated to Sinharaja's endemic birds. Track mixed-species flocks, photograph the Sri Lanka Blue Magpie, spot the elusive Sri Lanka Frogmouth, and document all 33 endemic species found in this World Heritage rainforest.",
            accommodation: "SINHARAJA BIRDERS LODGE, FB"
          },
          {
            day: "DAY 8–9",
            title: "Kitulgala Rainforest",
            description: "Transfer to Kitulgala for lowland rainforest birding. Search for the Chestnut-backed Owlet, Sri Lanka Hanging Parrot, and Layard's Parakeet. Night walks for owls and nightjars.",
            accommodation: "KITULGALA NATURE RESORT, FB"
          },
          {
            day: "DAY 10",
            title: "Departure",
            description: "Dawn chorus walk before departure. Final morning birding session. Transfer to CMB Airport (approx. 2.5 hours). Farewell with your birding checklist compilation."
          }
        ]
      }
    ],
    wildlife: [
      { name: "Sri Lanka Blue Magpie", image: "https://images.unsplash.com/photo-1444464666168-49d633b86797?q=80&w=600" },
      { name: "Greater Flamingos", image: "https://images.unsplash.com/photo-1497206365907-f5e630693df0?q=80&w=600" },
      { name: "Painted Stork", image: "https://images.unsplash.com/photo-1480044965905-02098d419e96?q=80&w=600" }
    ]
  },
  {
    id: "luxury-tours",
    title: "LUXURY TOURS",
    description: "Into The Bear Territory",
    longDescription: "Premium Safari Lodges, Private Guides, Exclusive Wilderness Experiences and 5-Star Comfort",
    duration: "7 Days / 6 Nights",
    price: 5500,
    image: "/images/signature-tours/luxury-tours.png",
    category: "Luxury Safari",
    highlights: [
      "Exclusive sloth bear tracking",
      "Private luxury safari lodges",
      "Personal naturalist guide",
      "Wildlife conservation insights"
    ],
    color: "#654321",
    tourType: "Luxury",
    tourMood: "Premium",
    includes: [
      "Accommodation: 6 nights at 5-star luxury safari lodges and boutique properties.",
      "Room Sharing: Luxury suites with private facilities. Single occupancy included.",
      "Meals: Full board throughout with gourmet dining experiences.",
      "Activities: Private safari drives with personal naturalist.",
      "Extras: Spa treatments, sundowner cocktails, private dining.",
      "Transportation: Private luxury 4WD with refreshments."
    ],
    excludes: [
      "Premium alcoholic beverages.",
      "Personal shopping and souvenirs.",
      "Travel insurance.",
      "International flights."
    ],
    keyDestinations: [
      "Wasgamuwa National Park",
      "Minneriya National Park",
      "Kaudulla National Park",
      "Sigiriya Cultural Triangle"
    ],
    itinerary: [
      {
        title: "PART 1: THE CULTURAL WILDERNESS — SIGIRIYA & MINNERIYA (DAY 1–3)",
        image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?q=80&w=1200",
        days: [
          {
            day: "DAY 1",
            title: "VIP Arrival & Sigiriya",
            description: "VIP airport reception with private lounge access. Luxury vehicle transfer to Sigiriya (approx. 4 hours). Check into your 5-star safari lodge. Welcome champagne dinner overlooking the ancient rock fortress.",
            accommodation: "WATER GARDEN SIGIRIYA, LUXURY SUITE"
          },
          {
            day: "DAY 2",
            title: "Minneriya & The Elephant Gathering",
            description: "Private morning safari into Minneriya National Park to witness the famous elephant gathering — one of Asia's greatest wildlife spectacles. Up to 300 elephants gather around the ancient reservoir. Gourmet picnic lunch in a private spot. Afternoon at leisure with spa treatments.",
            accommodation: "WATER GARDEN SIGIRIYA, LUXURY SUITE"
          },
          {
            day: "DAY 3",
            title: "Kaudulla & Cultural Experience",
            description: "Morning safari at Kaudulla National Park for more elephant encounters and bird watching. Afternoon private guided tour of Sigiriya Rock Fortress. Evening sundowner cocktails and exclusive dinner under the stars.",
            accommodation: "WATER GARDEN SIGIRIYA, LUXURY SUITE"
          }
        ]
      },
      {
        title: "PART 2: THE BEAR SANCTUARY — WASGAMUWA (DAY 4–7)",
        image: "https://images.unsplash.com/photo-1589656966895-2f33e7653819?q=80&w=1200",
        days: [
          {
            day: "DAY 4",
            title: "Transfer to Wasgamuwa",
            description: "Luxury transfer to Wasgamuwa National Park region. This remote park is Sri Lanka's premier sloth bear territory. Settle into your exclusive wilderness lodge. Afternoon orientation safari.",
            accommodation: "WILDERNESS LODGE WASGAMUWA, PREMIUM"
          },
          {
            day: "DAY 5–6",
            title: "Sloth Bear Tracking",
            description: "Two full days dedicated to tracking the elusive Sri Lankan sloth bear with your personal naturalist. Morning and evening safaris timed for peak bear activity around termite mounds and palu fruit trees. Enjoy gourmet bush meals and spa treatments between drives.",
            accommodation: "WILDERNESS LODGE WASGAMUWA, PREMIUM"
          },
          {
            day: "DAY 7",
            title: "Farewell & Departure",
            description: "Final dawn safari for last wildlife encounters. Brunch at the lodge before luxury transfer to CMB Airport. VIP departure lounge access. A farewell gift from Ceylon Wild Escapes to commemorate your journey."
          }
        ]
      }
    ],
    wildlife: [
      { name: "Sri Lankan Sloth Bear", image: "https://images.unsplash.com/photo-1589656966895-2f33e7653819?q=80&w=600" },
      { name: "Asian Elephant", image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?q=80&w=600" },
      { name: "Mugger Crocodile", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=600" }
    ]
  }
];

// ── Outbound Tours ────────────────────────────────────────────────────────────

export const outboundTours: Tour[] = [
  {
    id: "bali-essence",
    title: "BALI ESSENCE",
    description: "Island of the Gods",
    longDescription: "Tropical Temples, Rice Terraces, Sacred Monkey Forests and Luxury Cliff Villas",
    duration: "8 Days / 7 Nights",
    price: 2200,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200",
    category: "Cultural & Nature",
    highlights: [
      "Private villa with infinity pool",
      "Sunrise at Mount Batur volcano",
      "Sacred Monkey Forest & temples",
      "Traditional Balinese cooking class"
    ],
    color: "#E8A87C",
    tourType: "Cultural",
    tourMood: "Immersive",
    includes: [
      "Accommodation: 7 nights at a premium 4-star villa resort.",
      "Meals: Daily breakfast and 2 special dinners included.",
      "Activities: Volcano trek, temple tours, cooking class, spa session.",
      "Transportation: Private air-conditioned vehicle throughout.",
      "Guide: Certified English-speaking cultural guide."
    ],
    excludes: [
      "International flights.",
      "Visa fees.",
      "Personal expenses.",
      "Travel insurance."
    ],
    keyDestinations: ["Ubud", "Kintamani", "Tanah Lot", "Seminyak"],
    itinerary: [],
    wildlife: []
  },
  {
    id: "maldives-azure",
    title: "MALDIVES AZURE",
    description: "Paradise Beneath the Waves",
    longDescription: "Overwater Bungalows, Coral Reefs, Whale Shark Diving and Crystal-clear Lagoons",
    duration: "6 Days / 5 Nights",
    price: 3800,
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200",
    category: "Luxury Beach",
    highlights: [
      "Overwater villa with glass floor",
      "Whale shark & manta ray diving",
      "Private sandbank picnic",
      "Bioluminescent night swim"
    ],
    color: "#0EA5E9",
    tourType: "Luxury",
    tourMood: "Premium",
    includes: [
      "Accommodation: 5 nights in an overwater bungalow at a 5-star resort.",
      "Meals: Full board with unlimited à la carte dining.",
      "Activities: 2 dive sessions, snorkeling, kayaking, sunset cruise.",
      "Transportation: Speedboat or seaplane transfers.",
      "Extras: Couples spa treatment, private sandbank dinner."
    ],
    excludes: [
      "International flights.",
      "Alcoholic beverages.",
      "Personal shopping.",
      "Travel insurance."
    ],
    keyDestinations: ["North Malé Atoll", "South Ari Atoll", "Baa Atoll"],
    itinerary: [],
    wildlife: []
  },
  {
    id: "thailand-discovery",
    title: "THAILAND DISCOVERY",
    description: "Kingdom of Smiles",
    longDescription: "Ancient Temples, Floating Markets, Elephant Sanctuaries and Turquoise Island Hopping",
    duration: "10 Days / 9 Nights",
    price: 1900,
    image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=1200",
    category: "Adventure & Culture",
    highlights: [
      "Ethical elephant sanctuary visit",
      "Island hop between Koh Samui & Koh Phangan",
      "Chiang Mai temple & market trail",
      "Thai cooking masterclass"
    ],
    color: "#F59E0B",
    tourType: "Expedition",
    tourMood: "Mixed",
    includes: [
      "Accommodation: 9 nights at handpicked boutique hotels.",
      "Meals: Daily breakfast + 3 traditional Thai dinners.",
      "Activities: Elephant sanctuary, temple tours, cooking class, island tour.",
      "Transportation: Internal flights (BKK–CNX–KSM), private transfers.",
      "Guide: Expert local guide throughout."
    ],
    excludes: [
      "International flights.",
      "Visa on arrival fee.",
      "Personal expenses.",
      "Travel insurance."
    ],
    keyDestinations: ["Bangkok", "Chiang Mai", "Koh Samui", "Koh Phangan"],
    itinerary: [],
    wildlife: []
  },
  {
    id: "dubai-grandeur",
    title: "DUBAI GRANDEUR",
    description: "City of the Future",
    longDescription: "Desert Safaris, Skyline Experiences, Luxury Shopping and Old Dubai Cultural Immersion",
    duration: "5 Days / 4 Nights",
    price: 2600,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200",
    category: "Luxury City",
    highlights: [
      "Burj Khalifa At the Top experience",
      "Desert dune bashing & camel ride",
      "Abra ride through old Dubai souks",
      "Dhow cruise dinner on Dubai Creek"
    ],
    color: "#D4AF37",
    tourType: "Luxury",
    tourMood: "Premium",
    includes: [
      "Accommodation: 4 nights at a 5-star Downtown Dubai hotel.",
      "Meals: Daily breakfast + 2 special dinners (dhow cruise + desert).",
      "Activities: Burj Khalifa, desert safari, city tour, souks visit.",
      "Transportation: Private luxury transfers throughout.",
      "Guide: Certified multilingual city guide."
    ],
    excludes: [
      "International flights.",
      "Visa fees.",
      "Personal shopping.",
      "Travel insurance."
    ],
    keyDestinations: ["Downtown Dubai", "Old Dubai", "Desert Dunes", "Dubai Marina"],
    itinerary: [],
    wildlife: []
  }
];

export const destinations: Destination[] = [
  {
    id: "kandy",
    name: "Kandy",
    slug: "kandy",
    tagline: "Home of the Sacred Tooth Relic",
    description: "Kandy, the spiritual and cultural heart of Sri Lanka, is best known for the revered Temple of the Tooth Relic, which houses a tooth of the Buddha and attracts thousands of pilgrims and tourists throughout the year. This UNESCO World Heritage city is nestled amidst scenic hills and protected by lush tea plantations. The calm waters of Kandy Lake reflect the city's timeless beauty, while the bustling Kandy market, steeped in tradition, offers a vibrant array of color and culture. The annual Esala Perahera, a vibrant procession of dancers, elephants, and drummers brings Kandy to life with color and tradition. With its rich heritage, colonial architecture, cultural spaces, and river highland climates, Kandy offers a unique and immersive experience for every traveler.",
    images: [
      "/popular-destination/kandy/image1.jpg",
      "/popular-destination/kandy/image2.jpeg",
      "/popular-destination/kandy/image3.jpeg",
      "/popular-destination/kandy/image4.jpeg"
    ],
    category: "cultural",
    placesCount: 18,
    featured: true,
    highlights: [
      "Temple of the Sacred Tooth Relic",
      "Kandy Lake & Royal Botanical Gardens",
      "Traditional Kandyan Dance Performances",
      "Esala Perahera Festival",
    ],
  },
  {
    id: "polonnaruwa",
    name: "Polonnaruwa",
    slug: "polonnaruwa",
    tagline: "Ancient Kingdom of Stone and Glory",
    description: "Polonnaruwa is a medieval capital that flourished in the 11th to 13th centuries, offering a remarkable glimpse into the island's royal past. This well-preserved city dates back to the 11th century and features grand palaces, intricate stone carvings, monumental statues, including the iconic Gal Vihara – a group of serene Buddhist sculptures carved from solid granite. Visitors can explore the vast ruins of temples, royal baths, and sacred quadrangles that showcase the architectural brilliance of the Polonnaruwa Kingdom. Surrounded by lush greenery and tranquil reservoirs, Polonnaruwa offers a peaceful escape into the grandeur of Sri Lanka's ancient civilization.",
    images: [
      "/popular-destination/Polonnaruwa/image1.jpeg",
      "/popular-destination/Polonnaruwa/image2.jpg",
      "/popular-destination/Polonnaruwa/image3.jpg",
      "/popular-destination/Polonnaruwa/image4.jpg"
    ],
    category: "cultural",
    placesCount: 16,
    featured: true,
    highlights: [
      "Gal Vihara Stone Sculptures",
      "Royal Palace Ruins",
      "Sacred Quadrangle Temples",
      "Ancient Reservoirs",
    ],
  },
  {
    id: "anuradhapura",
    name: "Anuradhapura",
    slug: "anuradhapura",
    tagline: "The Sacred City of Ancient Kings",
    description: "Anuradhapura, Sri Lanka's first ancient capital and a UNESCO World Heritage Site, is renowned for its vast archaeological ruins and sacred Buddhist sites. Founded over 2,500 years ago, this spiritual city houses some of the oldest and most important stupas, massive dagobas, and ancient monasteries in the country. The revered Sri Maha Bodhi tree, grown from a sapling of the original Bodhi tree under which Buddha attained enlightenment, stands as a symbol of devotion and history. Visitors can explore the monumental dagobas of Ruwanwelisaya, Jetavanaramaya, and Abhayagiri, which speak to the grandeur of a civilization that shaped Sri Lanka's culture and religious heritage. Anuradhapura remains a pilgrimage center and a window into the island's rich past.",
    images: [
      "/popular-destination/Anuradhapura/image1.jpeg",
      "/popular-destination/Anuradhapura/image2.jpeg",
      "/popular-destination/Anuradhapura/image3.jpeg",
      "/popular-destination/Anuradhapura/image4.jpeg"
    ],
    category: "cultural",
    placesCount: 22,
    featured: true,
    highlights: [
      "Sri Maha Bodhi Sacred Tree",
      "Ruwanwelisaya Dagoba",
      "Ancient Monasteries",
      "Jetavanaramaya Stupa",
    ],
  },
  {
    id: "colombo",
    name: "Colombo",
    slug: "colombo",
    tagline: "The Vibrant Gateway to Sri Lanka",
    description: "Colombo, the bustling capital city, is a dynamic blend of modernity and tradition. This vibrant metropolis showcases colonial architecture alongside sleek skyscrapers, lively markets, and a thriving arts scene. Visitors can explore historic landmarks such as the Old Dutch Hospital and Independence Memorial Hall, stroll at scenic Galle Face Green by the Indian Ocean, or shop in stylish malls and bustling bazaars. Colombo's diverse culinary offerings, vibrant nightlife, and cultural events offer a fascinating insight into the cosmopolitan spirit.",
    images: [
      "/popular-destination/Colombo/image1.jpg",
      "/popular-destination/Colombo/image2.jpg",
      "/popular-destination/Colombo/image3.jpeg",
      "/popular-destination/Colombo/image4.jpeg"
    ],
    category: "city",
    placesCount: 20,
    featured: true,
    highlights: [
      "Galle Face Green",
      "Old Dutch Hospital & Independence Hall",
      "Bustling Markets & Malls",
      "Diverse Culinary Scene",
    ],
  },
  {
    id: "galle",
    name: "Galle",
    slug: "galle",
    tagline: "The Fort City by the Sea",
    description: "Galle is a captivating coastal city renowned for its historic Dutch Fort, a UNESCO World Heritage Site. The Fort's cobblestone streets, well-preserved colonial architecture, and charming cafes, boutique shops, art galleries, and museums that celebrate the city's rich heritage. The nearby lighthouse offers panoramic views of the Indian Ocean, while the surrounding beaches provide perfect spots for relaxation and water activities. Galle's vibrant atmosphere, colonial atmosphere, and sea-side cultural festivals make it a favorite destination for both history buffs and fitness travelers alike.",
    images: [
      "/popular-destination/Galle/image1.jpg",
      "/popular-destination/Galle/image2.jpeg",
      "/popular-destination/Galle/image3.jpeg",
      "/popular-destination/Galle/image4.jpeg"
    ],
    category: "beach",
    placesCount: 14,
    featured: true,
    highlights: [
      "Galle Dutch Fort",
      "Historic Lighthouse",
      "Colonial Architecture",
      "Beach & Water Activities",
    ],
  },
  {
    id: "sigiriya",
    name: "Sigiriya",
    slug: "sigiriya",
    tagline: "The Majestic Lion Rock Fortress",
    description: "Sigiriya, often called the 'Eighth Wonder of the World' is an ancient rock fortress rising nearly 200 meters above the surrounding plains. This UNESCO World Heritage Site was once the royal citadel of King Kashyapa in the 5th century. Visitors climb a series of staircases and galleries to reach the summit, passing the famous Mirror Wall and the imposing Lion's Paws that once guarded the entrance. The summit offers panoramic views of lush forests and ancient gardens below, showcasing sophisticated hydraulic systems and terraced landscaping. Sigiriya is not only an architectural marvel but also a testament to Sri Lanka's rich history, art, and ingenuity, making it a must-visit destination for travelers seeking culture, adventure, and breathtaking scenery.",
    images: [
      "/popular-destination/Sigiriya/image1.jpg",
      "/popular-destination/Sigiriya/image2.jpeg",
      "/popular-destination/Sigiriya/image3.jpg",
      "/popular-destination/Sigiriya/image4.jpeg"
    ],
    category: "cultural",
    placesCount: 12,
    featured: true,
    highlights: [
      "Ancient Rock Fortress & Palace Ruins",
      "Mirror Wall & Frescoes",
      "Lion's Gate & Summit Views",
      "Water Gardens & Hydraulic Systems",
    ],
  },
  {
    id: "ella",
    name: "Ella",
    slug: "ella",
    tagline: "Home of the Iconic Nine Arches Bridge",
    description: "Ella is a tranquil mountain town nestled in Sri Lanka's central highlands, considered for its stunning landscapes and cool climate. The highlight is the iconic Nine Arches Bridge, an architectural marvel set amidst lush greenery and tea plantations. Visitors can also enjoy scenic hikes to Ella Rock and Little Adam's Peak, waterfalls, and charming cafes. With its peaceful environment and breathtaking views, Ella is a must-visit for nature lovers and adventure seekers.",
    images: [
      "/popular-destination/Ella/image1.jpg",
      "/popular-destination/Ella/image2.jpeg",
      "/popular-destination/Ella/image3.jpg",
      "/popular-destination/Ella/image4.jpg"
    ],
    category: "hill-country",
    placesCount: 15,
    featured: true,
    highlights: [
      "Nine Arches Bridge",
      "Ella Rock & Little Adam's Peak",
      "Tea Plantations & Waterfalls",
      "Mountain Scenery",
    ],
  },
  {
    id: "nuwara-eliya",
    name: "Nuwara Eliya",
    slug: "nuwara-eliya",
    tagline: "Sri Lanka's Cool Hill Station and Tea Capital",
    description: "Nestled in the heart of Sri Lanka's central highlands, Nuwara Eliya is famous for its temperate climate, colonial-era buildings, and golf courses. Often called 'Little England', this picturesque town features beautifully maintained gardens like Hakgala and Victoria Park, boat rides on Gregory Lake, and lush green tea factories where visitors can tour the facilities and taste world-famous Ceylon tea. It offers a refreshing retreat from the tropical lowlands.",
    images: [
      "/popular-destination/NuwaraEliya/image1.jpg",
      "/popular-destination/NuwaraEliya/image2.jpg",
      "/popular-destination/NuwaraEliya/image3.jpeg",
      "/popular-destination/NuwaraEliya/image4.jpeg"
    ],
    category: "hill-country",
    placesCount: 14,
    featured: true,
    highlights: [
      "Gregory Lake Boat Rides",
      "Tea Factory Tours & Tastings",
      "Victoria Park Walks",
      "Hakgala Botanical Gardens",
    ],
  },
  {
    id: "dambulla",
    name: "Dambulla",
    slug: "dambulla",
    tagline: "The Ancient Cave Temples of Wonder",
    description: "Dambulla is famous for its vast rock cave temple complex, the largest and best-preserved in Sri Lanka. These sacred caves, dating back to the 1st century BC, house over 150 statues and elaborate murals depicting the life of Buddha. Perched on a hill, the site also provides panoramic views of the surrounding plains, making it both a cultural and scenic highlight for travelers.",
    images: [
      "/popular-destination/Dambulla/image1.jpg",
      "/popular-destination/Dambulla/image2.jpeg",
      "/popular-destination/Dambulla/image3.jpeg",
      "/popular-destination/Dambulla/image4.jpeg"
    ],
    category: "cultural",
    placesCount: 8,
    featured: true,
    highlights: [
      "Dambulla Cave Temples",
      "Golden Buddha Statue & Museum",
      "Ancient Cave Wall Paintings",
      "Scenic Rocky Outcrop Climb",
    ],
  },
  {
    id: "hikkaduwa",
    name: "Hikkaduwa",
    slug: "hikkaduwa",
    tagline: "Sri Lanka's Vibrant Beach Paradise",
    description: "Hikkaduwa is a lively coastal town famous for its golden sandy beaches, crystal-clear waters, and vibrant coral reefs. It is a hotspot for snorkeling, diving, and surfing enthusiasts who come to explore the colorful marine life and surf-friendly waves. The town also offers bustling beachside markets, lively nightlife, and a relaxed tropical vibe perfect for families and solo travelers alike.",
    images: [
      "/popular-destination/Hikkaduwa/image1.jpg",
      "/popular-destination/Hikkaduwa/image2.jpg",
      "/popular-destination/Hikkaduwa/image3.jpeg",
      "/popular-destination/Hikkaduwa/image4.jpeg"
    ],
    category: "beach",
    placesCount: 8,
    featured: true,
    highlights: [
      "Snorkeling in Hikkaduwa Marine Sanctuary",
      "Scuba Diving & Coral Garden Tours",
      "Sea Turtle Hatchery Visits",
      "Lively Beach Nightlife & Seafood",
    ],
  },
  {
    id: "yala",
    name: "Yala National Park",
    slug: "yala",
    tagline: "The Land of the Elusive Leopards",
    description: "Yala National Park is famous for having one of the highest densities of leopards in the world, making it a top destination for wildlife enthusiasts and photographers. Beyond the majestic leopards, the park is home to elephants, sloth bears, crocodiles, and a rich variety of birdlife. With its diverse landscapes of forests, grasslands, and wetlands, Yala offers thrilling safari adventures and a chance to experience Sri Lanka's wild heart up close.",
    images: [
      "/popular-destination/YalaNationalPark/image1.jpg",
      "/popular-destination/YalaNationalPark/image2.jpeg",
      "/popular-destination/YalaNationalPark/image3.jpeg",
      "/popular-destination/YalaNationalPark/image4.jpg"
    ],
    category: "adventure",
    placesCount: 10,
    featured: true,
    highlights: [
      "Leopard Spotting Safaris",
      "Wild Elephant Herd Sightings",
      "Birdwatching in lagoons & wetlands",
      "Raw Wilderness & Scenic Landscapes",
    ],
  },
  {
    id: "jaffna",
    name: "Jaffna",
    slug: "jaffna",
    tagline: "The Cultural Oasis of Northern Sri Lanka",
    description: "Jaffna is a vibrant city known for its rich Tamil heritage, ancient temples, and unique cultural traditions. Located in the northern tip of Sri Lanka, it offers visitors a glimpse into a distinct way of life, with colorful festivals, historic forts, and bustling local markets. The serene beaches, colonial architecture, and delicious local cuisine add to Jaffna's charm, making it a fascinating destination for those eager to explore Sri Lanka's diverse cultural tapestry.",
    images: [
      "/popular-destination/Jaffna/image1.jpeg",
      "/popular-destination/Jaffna/image2.jpg",
      "/popular-destination/Jaffna/image3.jpg",
      "/popular-destination/Jaffna/image4.jpg"
    ],
    category: "cultural",
    placesCount: 15,
    featured: true,
    highlights: [
      "Nallur Kandaswamy Kovil",
      "Historic Jaffna Fort Exploration",
      "Casuarina Beach & Delft Island",
      "Authentic Northern Tamil Cuisine",
    ],
  },
  {
    id: "pinnawala",
    name: "Pinnawala Elephant Orphanage",
    slug: "pinnawala",
    tagline: "Sri Lanka's Sanctuary for Gentle Giants",
    description: "Established in 1975, Pinnawala Elephant Orphanage is a renowned sanctuary dedicated to the care and protection of orphaned and injured wild elephants. Located near the village of Pinnawala, it is home to the largest captive herd of elephants in Sri Lanka. Visitors can witness daily feeding sessions and watch the elephants bathe in the Maha Oya River, offering a unique and memorable experience. The orphanage also plays a vital role in elephant conservation and education, making it a must-visit destination for families and nature enthusiasts.",
    images: [
      "/popular-destination/Pinnawala/image1.jpeg",
      "/popular-destination/Pinnawala/iage2.jpeg",
      "/popular-destination/Pinnawala/image3.jpeg",
      "/popular-destination/Pinnawala/image4.jpeg"
    ],
    category: "adventure",
    placesCount: 5,
    featured: true,
    highlights: [
      "Maha Oya River Bathing Watching",
      "Baby Elephant Milk Feeding Sessions",
      "Elephant Interaction & Up-Close Views",
      "Eco-Friendly Elephant Dung Paper Shop",
    ],
  },
  {
    id: "arugam-bay",
    name: "Arugam Bay",
    slug: "arugam-bay",
    tagline: "Sri Lanka's Surfing and Coastal Paradise",
    description: "Arugam Bay is a laid-back beach town famous for its world-class surfing waves and vibrant coastal vibe. Located on the east coast, it attracts surfers from around the globe, especially during the peak surf season from April to October. Beyond surfing, visitors can enjoy pristine beaches, lagoons teeming with wildlife, and nearby nature reserves like Kumana National Park. With its cool beachside cafes, surf schools, and stunning sunsets, Arugam Bay is perfect for adventure seekers and those looking to unwind by the sea.",
    images: [
      "/popular-destination/ArugamBay/image1.jpeg",
      "/popular-destination/ArugamBay/image2.jpeg",
      "/popular-destination/ArugamBay/image3.jpeg",
      "/popular-destination/ArugamBay/image4.jpeg"
    ],
    category: "beach",
    placesCount: 10,
    featured: true,
    highlights: [
      "World-Class Point Break Surfing",
      "Pristine Beaches & Lagoon Safaris",
      "Kumana National Park Wildlife Safaris",
      "Laid-Back Nightlife & Beachfront Dining",
    ],
  },
  {
    id: "mirissa",
    name: "Mirissa",
    slug: "mirissa",
    tagline: "A Tropical Beach Escape and Whale Watching Hub",
    description: "Mirissa is a beautiful beach town on Sri Lanka's southern coast, known for its golden beaches, whale watching opportunities, and laid-back vibe. Visitors can enjoy pristine stretches of sand, clear turquoise waters, and water sports, but its claim to fame is the winter whale-watching season (November to April) where Blue Whales, Sperm Whales, and dolphins grace the Indian Ocean. Mirissa is a must-visit for both relaxation and adventure lovers.",
    images: [
      "/popular-destination/Mirissa/image1.jpeg",
      "/popular-destination/Mirissa/image2.jpg",
      "/popular-destination/Mirissa/image3.jpeg",
      "/popular-destination/Mirissa/image4.jpeg"
    ],
    category: "beach",
    placesCount: 8,
    featured: true,
    highlights: [
      "Blue Whale & Dolphin Watching Tours",
      "Instagrammable Coconut Tree Hill",
      "Secret Beach Snorkeling & Relaxation",
      "Beachfront Dining & Fresh Seafood",
    ],
  },
  {
    id: "kithulgala",
    name: "Kithulgala",
    slug: "kithulgala",
    tagline: "Sri Lanka's Adventure and Nature Hub",
    description: "Kithulgala is a lush rainforest town located in the southwestern hill country, famous for its thrilling white-water rafting on the Kelani River. Surrounded by dense jungle, waterfalls, and rich biodiversity, it's a paradise for adventure seekers and nature lovers alike. Beyond rafting, visitors can explore hiking trails, birdwatching spots, and the iconic Belilena Cave. With its cool climate and tranquil environment, Kithulgala offers an exciting yet peaceful escape into Sri Lanka's natural beauty.",
    images: [
      "/popular-destination/Kithulgala/image1.jpeg",
      "/popular-destination/Kithulgala/image2.jpeg",
      "/popular-destination/Kithulgala/image3.jpeg",
      "/popular-destination/Kithulgala/image4.jpg"
    ],
    category: "adventure",
    placesCount: 12,
    featured: true,
    highlights: [
      "White-Water Rafting on Kelani River",
      "Waterfall Canyoning & Rock Sliding",
      "Rainforest Trekking & Birdwatching",
      "Historic Belilena Prehistoric Cave Visit",
    ],
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Yuhanhui Zang",
    country: "China",
    rating: 5,
    text: "From the luxury glamping arrangements to the thrill of tracking sloth bears, every detail was curated to perfection. Roshan's team are true masters of the wild."
  },
  {
    id: "2",
    name: "Milind Naik",
    country: "India",
    rating: 5,
    text: "The leopard sightings were beyond anything I could have imagined. The guides' knowledge was exceptional, getting us into the perfect position for light and composition without disturbing the animals."
  },
  {
    id: "3",
    name: "Santhosh Anand",
    country: "India",
    rating: 5,
    text: "Ceylon Wild Escapes delivered the most authentic wildlife experience I've had in 15 years of travel. Nothing just pure, unadulterated nature. Truly a photographer's dream."
  },
  {
    id: "4",
    name: "Roy Rebeira",
    country: "UK",
    rating: 5,
    text: "Their ethical approach to wildlife tourism sets a new standard for the industry. It was refreshing to see a team so dedicated to preservation while providing a luxury experience."
  },
  {
    id: "5",
    name: "Sarah Chen",
    country: "USA",
    rating: 5,
    text: "An unforgettable journey into Sri Lanka's wild heart. The attention to detail, from accommodations to daily itineraries, was impeccable. This isn't just a tour—it's a transformation."
  },
  {
    id: "6",
    name: "James Patterson",
    country: "Australia",
    rating: 5,
    text: "The bird diversity was astounding. Our guide could identify every species by call alone. This is the level of expertise that makes Ceylon Wild Escapes stand above the rest."
  }
];

export const galleryImages = [
  {
    id: "1",
    url: "https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?q=80&w=1200",
    title: "Sri Lankan Leopard",
    description: "A majestic leopard tracking prey through the dry-zone scrublands of Yala National Park.",
    category: "Wild Animals",
    location: "Yala National Park"
  },
  {
    id: "2",
    url: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?q=80&w=1200",
    title: "Elephant Gathering",
    description: "A large herd of Asian elephants gathered near the ancient reservoir in Minneriya.",
    category: "Wild Animals",
    location: "Minneriya National Park"
  },
  {
    id: "3",
    url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200",
    title: "Mirissa Golden Coast",
    description: "Pristine sandy beach bordered by leaning coconut trees and brilliant azure waters.",
    category: "Beaches",
    location: "Mirissa"
  },
  {
    id: "4",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200",
    title: "Nilaveli Beach Tranquility",
    description: "Quiet morning shoreline on the east coast, perfect for relaxation and sunbathing.",
    category: "Beaches",
    location: "Trincomalee"
  },
  {
    id: "5",
    url: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?q=80&w=1200",
    title: "Diyaluma Falls Peak",
    description: "Breathtaking views from the top of the second-highest waterfall in Sri Lanka.",
    category: "Waterfalls",
    location: "Koslanda"
  },
  {
    id: "6",
    url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200",
    title: "Ravana Falls Ella",
    description: "Water cascading down rock face surrounded by dense mountain forest.",
    category: "Waterfalls",
    location: "Ella"
  },
  {
    id: "7",
    url: "https://images.unsplash.com/photo-1535083783855-76ae62b2914e?q=80&w=1200",
    title: "Yala Jeep Safari",
    description: "An early morning drive in a custom 4WD jeep searching for big cats and bears.",
    category: "Safari",
    location: "Yala National Park"
  },
  {
    id: "8",
    url: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1200",
    title: "Wilpattu Safari Camp",
    description: "Exploring the dense forest tracks and natural lakes of Sri Lanka's largest national park.",
    category: "Safari",
    location: "Wilpattu National Park"
  }
];
