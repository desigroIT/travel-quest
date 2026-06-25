import { Tour } from "@/types";

/**
 * Dummy outbound tour data from client-provided outbound-details.md
 * 5 outbound packages: Malaysia, Thailand, Singapore, Vietnam, Maldives
 * Prices are in LKR per person (Double Sharing) as provided by the client.
 */
export const dummyOutboundTours: Tour[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  // 1. Malaysia 4N/5D
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "malaysia-4n5d",
    title: "MALAYSIA MAGIC",
    description: "4 Nights / 5 Days from LKR 79,500/=",
    longDescription:
      "City Skylines | Theme Parks | Ancient Temples | Highland Escapes — Experience the vibrant diversity of Malaysia — from the iconic twin towers of Kuala Lumpur and the misty heights of Genting Highland to the sacred Batu Caves and the thrills of Sunway Lagoon.",
    duration: "4 Nights / 5 Days",
    price: 79500,
    image:
      "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=1200",
    category: "City & Culture",
    highlights: [
      "Kuala Lumpur arrival & city tour transfer",
      "Genting Highland with Cable Car experience",
      "Batu Caves — sacred Hindu limestone temple complex",
      "Ramayana Cave & Chin Swee Chinese Temple",
      "Sunway Lagoon Theme Park (water, wildlife & amusement)",
      "Free day for shopping at Petaling Street & KLCC",
      "Per Person — DBL Sharing (LKR 79,500/=)",
    ],
    color: "#E85D04",
    tourType: "Cultural",
    tourMood: "Adventurous",
    includes: [
      "Accommodation: 4 nights at a centrally located 3-4 star hotel in Kuala Lumpur.",
      "Room Type: Twin/Double sharing basis.",
      "Meals: Daily breakfast included.",
      "Transportation: Airport transfers & air-conditioned coach for all tours.",
      "Genting Highland: Cable Car (CC) ride included.",
      "Sunway Lagoon: Full-day entry ticket to all parks included.",
      "Guide: English-speaking tour guide for all excursions.",
      "Sightseeing: Batu Caves, Ramayana Cave, Chin Swee Temple.",
    ],
    excludes: [
      "International airfare (Colombo — Kuala Lumpur — Colombo).",
      "Malaysia visa fees.",
      "Lunch and dinner (unless specifically mentioned).",
      "Personal expenses, shopping, and tips.",
      "Travel insurance.",
      "Any optional activities not listed in the itinerary.",
    ],
    keyDestinations: [
      "Kuala Lumpur",
      "Genting Highland",
      "Batu Caves",
      "Sunway Lagoon",
      "Petaling Street",
    ],
    itinerary: [
      {
        title: "MALAYSIA DISCOVERY — 5 DAYS",
        image:
          "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=1200",
        days: [
          {
            day: "DAY 1",
            title: "Arrival in Kuala Lumpur — City Tour",
            description:
              "Arrive at Kuala Lumpur International Airport (KLIA) and be met by our representative. Transfer to your hotel in the heart of Kuala Lumpur. After check-in, embark on a panoramic city tour — pass by the iconic Petronas Twin Towers, KL Tower, and Merdeka Square. Evening at leisure.\n\nOvernight in Kuala Lumpur.",
            accommodation: "KUALA LUMPUR 3-4 STAR HOTEL, BB",
            images: [
              "/tour-packages/outbound/Malaysia/Day1/1091364708.webp",
              "/tour-packages/outbound/Malaysia/Day1/476884449.webp",
              "/tour-packages/outbound/Malaysia/Day1/holiday-inn-express-kuala-lumpur-9159404245-original.avif"
            ]
          },
          {
            day: "DAY 2",
            title: "Genting Highland • Batu Caves • Ramayana Cave • Chin Swee Temple",
            description:
              "After breakfast, ascend to the cool misty heights of Genting Highland via the famous Cable Car ride. Enjoy the panoramic views and explore the resort complex. On the way back, visit the iconic Batu Caves — a sacred Hindu temple complex carved into a limestone hill with 272 steps. Continue to Ramayana Cave with its colorful statues and the serene Chin Swee Chinese Temple perched on the hillside.\n\nOvernight in Kuala Lumpur.",
            accommodation: "KUALA LUMPUR 3-4 STAR HOTEL, BB",
            images: [
              "/tour-packages/outbound/Malaysia/Day2/99.jpg",
              "/tour-packages/outbound/Malaysia/Day2/Batu-caves-in-Kuala-Lumpur-1-scaled.webp",
              "/tour-packages/outbound/Malaysia/Day2/InsideBatuCaves-768x1024.jpg",
              "/tour-packages/outbound/Malaysia/Day2/caption (1).jpg",
              "/tour-packages/outbound/Malaysia/Day2/caption (2).jpg",
              "/tour-packages/outbound/Malaysia/Day2/caption.jpg",
              "/tour-packages/outbound/Malaysia/Day2/ccimage-shutterstock_600280511-1.jpg",
              "/tour-packages/outbound/Malaysia/Day2/images.jpeg"
            ]
          },
          {
            day: "DAY 3",
            title: "Sunway Lagoon Theme Park — Full Day",
            description:
              "A full day of thrills and fun at Sunway Lagoon, one of Asia's best theme parks! Experience 6 parks in one: Water Park, Scream Park, Wildlife Park, Extreme Park, Nickelodeon Lost Lagoon, and the newly added Fun Parks. Entry ticket for all parks is included.\n\nOvernight in Kuala Lumpur.",
            accommodation: "KUALA LUMPUR 3-4 STAR HOTEL, BB",
            images: [
              "/tour-packages/outbound/Malaysia/Day3/55.jpg",
              "/tour-packages/outbound/Malaysia/Day3/caption.jpg",
              "/tour-packages/outbound/Malaysia/Day3/sunway-lagoon.webp",
              "/tour-packages/outbound/Malaysia/Day3/sunway_lagoon_theme_park_leisure_C.jpg",
              "/tour-packages/outbound/Malaysia/Day3/waterpark.jpg"
            ]
          },
          {
            day: "DAY 4",
            title: "Free Day — Shopping & Leisure",
            description:
              "Today is all yours! Explore Kuala Lumpur at your own pace. Popular options include Bukit Bintang for upscale shopping, Petaling Street (Chinatown) for bargains and street food, KLCC Mall beneath the twin towers, or simply relax at the hotel.\n\nOvernight in Kuala Lumpur.",
            accommodation: "KUALA LUMPUR 3-4 STAR HOTEL, BB",
            images: [
              "/tour-packages/outbound/Malaysia/Day4/KLSHOP1PavilMelLooi.jpg",
              "/tour-packages/outbound/Malaysia/Day4/c78c8e39529a09dfdb8e652a78ca9a50.webp",
              "/tour-packages/outbound/Malaysia/Day4/central-market.avif",
              "/tour-packages/outbound/Malaysia/Day4/d8b900fb01e6da83d149f66490b582fabf1b285e-1920x1280.webp",
              "/tour-packages/outbound/Malaysia/Day4/terminal-21-hero.webp"
            ]
          },
          {
            day: "DAY 5",
            title: "Departure",
            description:
              "Enjoy a leisurely morning and a final breakfast at the hotel. Transfer to Kuala Lumpur International Airport in time for your return flight to Colombo. End of the Malaysia Magic tour.",
            images: [
              "/tour-packages/outbound/Malaysia/Day5/malaysia_a380_1.webp"
            ]
          },
        ],
      },
    ],
    wildlife: [
      {
        name: "Petronas Twin Towers",
        image:
          "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=600",
      },
      {
        name: "Batu Caves Temple",
        image:
          "https://images.unsplash.com/photo-1518309925150-ec7ebfd54c5e?q=80&w=600",
      },
      {
        name: "Genting Highland",
        image:
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 2. Thailand 3N/4D
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "thailand-3n4d",
    title: "THAILAND THRILLS",
    description: "3 Nights / 4 Days from LKR 79,500/=",
    longDescription:
      "City Energy | River Cruises | Dream World Adventure | Shopping — Immerse yourself in the thrilling heart of Bangkok — from a scenic river cruise at sunset to a full day of rides and entertainment at Dream World, Asia's beloved theme park.",
    duration: "3 Nights / 4 Days",
    price: 79500,
    image:
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=1200",
    category: "City & Adventure",
    highlights: [
      "Arrival in Bangkok + Panoramic City Tour",
      "Evening Chao Phraya River Cruise with dinner",
      "Dream World — Bangkok's iconic theme park",
      "Free day for shopping at Chatuchak & MBK Center",
      "Per Person — DBL Sharing (LKR 79,500/=)",
    ],
    color: "#E9A400",
    tourType: "Adventure",
    tourMood: "Adventurous",
    includes: [
      "Accommodation: 3 nights at a well-located Bangkok hotel.",
      "Room Type: Twin/Double sharing basis.",
      "Meals: Daily breakfast included.",
      "Transportation: Airport transfers & private air-conditioned coach.",
      "City Tour: Bangkok panoramic city tour on arrival day.",
      "Evening Cruise: Chao Phraya River cruise ticket included.",
      "Dream World: Full-day entry to Dream World Theme Park included.",
      "Guide: English-speaking guide for excursion days.",
    ],
    excludes: [
      "International airfare (Colombo — Bangkok — Colombo).",
      "Thailand visa on arrival fee.",
      "Lunch and dinner (unless specifically mentioned).",
      "Personal expenses, shopping, and tips.",
      "Travel insurance.",
    ],
    keyDestinations: ["Bangkok", "Chao Phraya River", "Dream World", "Chatuchak"],
    itinerary: [
      {
        title: "THAILAND THRILLS — 4 DAYS",
        image:
          "https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=1200",
        days: [
          {
            day: "DAY 1",
            title: "Arrival in Bangkok — City Tour & Evening Cruise",
            description:
              "Arrive at Suvarnabhumi Airport, Bangkok, and be welcomed by our representative. Transfer to your hotel and freshen up. Begin with a panoramic Bangkok city tour — Grand Palace, Wat Pho (Reclining Buddha), and scenic city views. In the evening, enjoy a relaxing Chao Phraya River cruise, passing illuminated temples and the city skyline.\n\nOvernight in Bangkok.",
            accommodation: "BANGKOK HOTEL, BB",
            images: [
              "/tour-packages/outbound/Thailand/Day1/2a.jpg",
              "/tour-packages/outbound/Thailand/Day1/GT-Best-Global-City-for-Food-Bangkok-FT-BLOG0325-04-0c10093965174c6db724bd2bf9382607.jpg",
              "/tour-packages/outbound/Thailand/Day1/bb.jpg",
              "/tour-packages/outbound/Thailand/Day1/places-to-visit-in-bangkok-1600x900.webp",
              "/tour-packages/outbound/Thailand/Day1/slide8.jpg"
            ]
          },
          {
            day: "DAY 2",
            title: "Dream World — Full Day Adventure",
            description:
              "Today is dedicated to fun! Head to Dream World, Bangkok's beloved theme park. Enjoy thrill rides, Snow Town, the Dream Garden, and Wonder Land. A perfect day for families and adventure seekers alike.\n\nOvernight in Bangkok.",
            accommodation: "BANGKOK HOTEL, BB",
            images: [
              "/tour-packages/outbound/Thailand/Day2/4d.jpg",
              "/tour-packages/outbound/Thailand/Day2/Bangkok-Dream-World-Ticket-Entry.jpg",
              "/tour-packages/outbound/Thailand/Day2/Dream-World-Bangkok.jpg",
              "/tour-packages/outbound/Thailand/Day2/bkk-dreamworld07.jpg",
              "/tour-packages/outbound/Thailand/Day2/bw6wj4yti05g319qby1i0sc2defo_shutterstock_259194836.webp"
            ]
          },
          {
            day: "DAY 3",
            title: "Free Day — Shopping & Leisure",
            description:
              "Enjoy a free day at your own pace. Popular options include the massive Chatuchak Weekend Market (world's largest market), MBK Center, Siam Paragon, or IndyMarket. Street food lovers can explore the vibrant Yaowarat (Chinatown) night market.\n\nOvernight in Bangkok.",
            accommodation: "BANGKOK HOTEL, BB",
            images: [
              "/tour-packages/outbound/Thailand/Day3/Things-You-Should-Buy-In-Thailand-1024x681.jpg",
              "/tour-packages/outbound/Thailand/Day3/bangkok-thailand-april-ratchaprasong-area-main-shopping-zone-large-department-stores-outdoor-food-courts-other-158065432.webp",
              "/tour-packages/outbound/Thailand/Day3/chatuchak-weekend-market.webp",
              "/tour-packages/outbound/Thailand/Day3/images.jpeg",
              "/tour-packages/outbound/Thailand/Day3/mall_shopping_bangkok.avif",
              "/tour-packages/outbound/Thailand/Day3/oct-6---2.jpeg",
              "/tour-packages/outbound/Thailand/Day3/shopping-in-thailand.jpg",
              "/tour-packages/outbound/Thailand/Day3/thailand-souvenir.webp"
            ]
          },
          {
            day: "DAY 4",
            title: "Departure",
            description:
              "Final breakfast at the hotel. Transfer to Suvarnabhumi Airport for your departure flight back to Colombo. End of the Thailand Thrills tour.",
            images: [
              "/tour-packages/outbound/Thailand/Day4/KLSHOP1PavilMelLooi.jpg",
              "/tour-packages/outbound/Thailand/Day4/c78c8e39529a09dfdb8e652a78ca9a50.webp",
              "/tour-packages/outbound/Thailand/Day4/central-market.avif",
              "/tour-packages/outbound/Thailand/Day4/d8b900fb01e6da83d149f66490b582fabf1b285e-1920x1280.webp",
              "/tour-packages/outbound/Thailand/Day4/terminal-21-hero.webp"
            ]
          },
        ],
      },
    ],
    wildlife: [
      {
        name: "Bangkok Grand Palace",
        image:
          "https://images.unsplash.com/photo-1508009603885-50cf7c8dd0d5?q=80&w=600",
      },
      {
        name: "Chao Phraya Cruise",
        image:
          "https://images.unsplash.com/photo-1562602833-0f4ab2fc46e3?q=80&w=600",
      },
      {
        name: "Dream World Bangkok",
        image:
          "https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=600",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 3. Singapore 3N/4D
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "singapore-3n4d",
    title: "SINGAPORE SPLENDOUR",
    description: "3 Nights / 4 Days from LKR 129,000/=",
    longDescription:
      "World-Class Attractions | Universal Studios | Sentosa Island | Iconic Skylines — Discover the Lion City's perfect blend of futuristic architecture, tropical gardens, spectacular attractions, and legendary shopping — all in just 4 unforgettable days.",
    duration: "3 Nights / 4 Days",
    price: 129000,
    image:
      "https://images.unsplash.com/photo-1565967511849-76a60a516170?q=80&w=1200",
    category: "City & Theme Parks",
    highlights: [
      "Sentosa Island evening tour — cable car & S.E.A. Aquarium",
      "Full day at Universal Studios Singapore",
      "Gardens by the Bay & Marina Bay Sands Skypark",
      "Clarke Quay night life & dining",
      "Free day for Orchard Road & Chinatown shopping",
      "Per Person — DBL Sharing (LKR 129,000/=)",
    ],
    color: "#2A5FC5",
    tourType: "Urban",
    tourMood: "Premium",
    includes: [
      "Accommodation: 3 nights at a well-located Singapore hotel.",
      "Room Type: Twin/Double sharing basis.",
      "Meals: Daily breakfast included.",
      "Transportation: Airport transfers & metro/coach for tours.",
      "Sentosa Evening: Cable car ride & Sentosa Island entry.",
      "Universal Studios: Full-day entry ticket included.",
      "Guide: English-speaking guide for arrival day and city tour.",
    ],
    excludes: [
      "International airfare (Colombo — Singapore — Colombo).",
      "Singapore visa fees (if applicable).",
      "Lunch and dinner (unless specifically mentioned).",
      "Personal expenses, shopping, and tips.",
      "Travel insurance.",
      "Optional Gardens by the Bay Flower Dome/Cloud Forest entry.",
    ],
    keyDestinations: [
      "Sentosa Island",
      "Universal Studios Singapore",
      "Marina Bay",
      "Clarke Quay",
      "Orchard Road",
    ],
    itinerary: [
      {
        title: "SINGAPORE SPLENDOUR — 4 DAYS",
        image:
          "https://images.unsplash.com/photo-1565967511849-76a60a516170?q=80&w=1200",
        days: [
          {
            day: "DAY 1",
            title: "Arrival in Singapore & Sentosa Evening Tour",
            description:
              "Arrive at Changi Airport — consistently ranked the world's best. Transfer to your hotel and freshen up. In the evening, head to Sentosa Island for a spectacular experience — cable car ride, waterfront, and the vibrant Resorts World Sentosa. Enjoy the iconic S.E.A. Aquarium or iFly Singapore.\n\nOvernight in Singapore.",
            accommodation: "SINGAPORE HOTEL, BB",
          },
          {
            day: "DAY 2",
            title: "Universal Studios Singapore — Full Day",
            description:
              "A full day of magic and adventure at Universal Studios Singapore — Asia's premier Hollywood film-inspired theme park! Experience zones including Jurassic World, Transformers, Far Far Away, The Lost World, and Ancient Egypt. Rides, shows, and characters galore.\n\nOvernight in Singapore.",
            accommodation: "SINGAPORE HOTEL, BB",
          },
          {
            day: "DAY 3",
            title: "Free Day — Shopping & Leisure",
            description:
              "Singapore at your own pace! Options include Orchard Road (world-famous shopping belt), Chinatown for cultural gems and bargains, Little India for vibrant colours and spices, Clarke Quay for riverside dining, or Gardens by the Bay for the spectacular Supertree Grove light show in the evening.\n\nOvernight in Singapore.",
            accommodation: "SINGAPORE HOTEL, BB",
          },
          {
            day: "DAY 4",
            title: "Departure",
            description:
              "Final breakfast at the hotel. Transfer to Changi Airport for your departure flight back to Colombo. End of the Singapore Splendour tour.",
          },
        ],
      },
    ],
    wildlife: [
      {
        name: "Singapore Marina Bay Sands",
        image:
          "https://images.unsplash.com/photo-1565967511849-76a60a516170?q=80&w=600",
      },
      {
        name: "Universal Studios Singapore",
        image:
          "https://images.unsplash.com/photo-1580136608583-e1bab42875fa?q=80&w=600",
      },
      {
        name: "Sentosa Island Cable Car",
        image:
          "https://images.unsplash.com/photo-1571131671175-4c1e83d07b67?q=80&w=600",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 4. Vietnam 4N/5D
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "vietnam-4n5d",
    title: "VIETNAM VOYAGE",
    description: "4 Nights / 5 Days from LKR 113,000/=",
    longDescription:
      "Ancient Hanoi | Halong Bay | Limestone Karsts | Cultural Depth — Explore the timeless charm of Vietnam — wander the ancient Old Quarter of Hanoi, sail through the UNESCO-listed Halong Bay with its thousands of emerald limestone islands, and soak in the rich tapestry of Vietnamese culture.",
    duration: "4 Nights / 5 Days",
    price: 113000,
    image:
      "https://images.unsplash.com/photo-1557750255-c76072a7aad1?q=80&w=1200",
    category: "Cultural & Nature",
    highlights: [
      "Guided Hanoi City Tour — Old Quarter & Hoan Kiem Lake",
      "Ho Chi Minh Mausoleum & Temple of Literature",
      "Halong Bay Cruise — UNESCO World Heritage Site",
      "Kayaking among limestone karsts & floating villages",
      "Overnight on a traditional junk boat",
      "Free day in Hanoi for shopping & street food",
      "Per Person — DBL Sharing (LKR 113,000/=)",
    ],
    color: "#B5451B",
    tourType: "Cultural",
    tourMood: "Immersive",
    includes: [
      "Accommodation: 3 nights in Hanoi at a centrally located hotel + 1 night on a Halong Bay cruise junk boat.",
      "Room Type: Twin/Double sharing.",
      "Meals: Daily breakfast + all meals on Halong Bay cruise (Day 3).",
      "Transportation: Airport transfers + private coach + cruise boat.",
      "Halong Bay: 2-day/1-night cruise on a traditional junk boat with guided kayaking.",
      "City Tour: Licensed English-speaking Hanoi city guide.",
      "Sightseeing: Ho Chi Minh Mausoleum, Temple of Literature, Old Quarter, Hoan Kiem Lake.",
    ],
    excludes: [
      "International airfare (Colombo — Hanoi — Colombo).",
      "Vietnam visa fees (e-visa required).",
      "Lunch and dinner on land days (unless specifically mentioned).",
      "Personal expenses, shopping, and tips.",
      "Travel insurance.",
    ],
    keyDestinations: [
      "Hanoi",
      "Halong Bay",
      "Old Quarter",
      "Hoan Kiem Lake",
      "Limestone Karsts",
    ],
    itinerary: [
      {
        title: "VIETNAM VOYAGE — 5 DAYS",
        image:
          "https://images.unsplash.com/photo-1557750255-c76072a7aad1?q=80&w=1200",
        days: [
          {
            day: "DAY 1",
            title: "Arrival in Hanoi",
            description:
              "Arrive at Noi Bai International Airport, Hanoi, and be greeted by our local representative. Transfer to your hotel in the heart of the city. In the evening, take a stroll around Hoan Kiem Lake and the vibrant night scene of the Old Quarter — sample Vietnamese street food and take in the buzzing atmosphere.\n\nOvernight in Hanoi.",
            accommodation: "HANOI HOTEL, BB",
            images: [
              "/tour-packages/outbound/Vietnam/Day1/caption.jpg",
              "/tour-packages/outbound/Vietnam/Day1/hanoigettyimages-641627204hr.avif",
              "/tour-packages/outbound/Vietnam/Day1/images (1).jpeg",
              "/tour-packages/outbound/Vietnam/Day1/images.jpeg",
              "/tour-packages/outbound/Vietnam/Day1/shutterstock_2397559069-390x700.jpg",
              "/tour-packages/outbound/Vietnam/Day1/things-to-do-in-hanoi-vietnam.jpg",
              "/tour-packages/outbound/Vietnam/Day1/vietnam-1-1024x768.jpg"
            ]
          },
          {
            day: "DAY 2",
            title: "Guided Hanoi City Tour",
            description:
              "A full day exploring Hanoi's most iconic landmarks. Visit the Ho Chi Minh Mausoleum, the Presidential Palace, and One Pillar Pagoda. Explore the Temple of Literature — Vietnam's first university. Wander through the narrow lanes of the 36-street Old Quarter, visiting traditional craft guilds. Afternoon visit to the Hoa Lo Prison Museum and evening at the Thang Long Water Puppet Theatre.\n\nOvernight in Hanoi.",
            accommodation: "HANOI HOTEL, BB",
            images: [
              "/tour-packages/outbound/Vietnam/Day2/6c.jpg",
              "/tour-packages/outbound/Vietnam/Day2/Experience-Hanoi-–-Travel-back-through-a-thousand-years-of-history-and-tradition-1.jpg",
              "/tour-packages/outbound/Vietnam/Day2/c1.jpg",
              "/tour-packages/outbound/Vietnam/Day2/c8.jpg",
              "/tour-packages/outbound/Vietnam/Day2/hn03.jpg",
              "/tour-packages/outbound/Vietnam/Day2/images (1).jpeg",
              "/tour-packages/outbound/Vietnam/Day2/images (2).jpeg",
              "/tour-packages/outbound/Vietnam/Day2/images.jpeg"
            ]
          },
          {
            day: "DAY 3",
            title: "Halong Bay Cruise Experience",
            description:
              "Transfer to Halong Bay — UNESCO World Heritage Site. Board a traditional wooden junk boat and set sail through over 1,600 limestone islands and islets. Explore Thien Cung Cave (Heaven Cave), go kayaking through emerald lagoons, and visit floating fishing villages. Enjoy fresh seafood on board and watch the sunset over the karst seascape.\n\nOvernight on Halong Bay junk boat.",
            accommodation: "HALONG BAY JUNK BOAT, FULL BOARD",
            images: [
              "/tour-packages/outbound/Vietnam/Day3/228965995.jpg",
              "/tour-packages/outbound/Vietnam/Day3/DJI_0972-HDR-2.jpg",
              "/tour-packages/outbound/Vietnam/Day3/images (1).jpeg",
              "/tour-packages/outbound/Vietnam/Day3/images (2).jpeg",
              "/tour-packages/outbound/Vietnam/Day3/images (3).jpeg",
              "/tour-packages/outbound/Vietnam/Day3/images (4).jpeg",
              "/tour-packages/outbound/Vietnam/Day3/images.jpeg"
            ]
          },
          {
            day: "DAY 4",
            title: "Free Day — Shopping & Leisure in Hanoi",
            description:
              "Return from Halong Bay to Hanoi by midday. The afternoon and evening are free for shopping and leisure. Head to Dong Xuan Market for local goods, Hang Gai Street for silk and lacquerware, or the French Quarter for a coffee and people-watching.\n\nOvernight in Hanoi.",
            accommodation: "HANOI HOTEL, BB",
            images: [
              "/tour-packages/outbound/Vietnam/Day4/1520096854433.jpeg",
              "/tour-packages/outbound/Vietnam/Day4/GettyImages-978985846-800x400.jpg",
              "/tour-packages/outbound/Vietnam/Day4/images (1).jpeg",
              "/tour-packages/outbound/Vietnam/Day4/images (2).jpeg",
              "/tour-packages/outbound/Vietnam/Day4/images (3).jpeg",
              "/tour-packages/outbound/Vietnam/Day4/images.jpeg",
              "/tour-packages/outbound/Vietnam/Day4/local-leather-100-made.jpg",
              "/tour-packages/outbound/Vietnam/Day4/public.avif",
              "/tour-packages/outbound/Vietnam/Day4/umbrella-street-market-in-hanoi-vietnam.jpg"
            ]
          },
          {
            day: "DAY 5",
            title: "Departure",
            description:
              "Final breakfast at the hotel. Transfer to Noi Bai International Airport for your return flight to Colombo. End of the Vietnam Voyage tour.",
            images: [
              "/tour-packages/outbound/Vietnam/Day5/anh-1-kem-tin-tan-son-nhat-1.jpg",
              "/tour-packages/outbound/Vietnam/Day5/images.jpeg"
            ]
          },
        ],
      },
    ],
    wildlife: [
      {
        name: "Halong Bay Limestone Karsts",
        image:
          "https://images.unsplash.com/photo-1557750255-c76072a7aad1?q=80&w=600",
      },
      {
        name: "Hanoi Old Quarter",
        image:
          "https://images.unsplash.com/photo-1555921015-5532091f6026?q=80&w=600",
      },
      {
        name: "Halong Bay Kayaking",
        image:
          "https://images.unsplash.com/photo-1570957004928-3e38febe6773?q=80&w=600",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 5. Maldives 3N/4D
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "maldives-3n4d",
    title: "MALDIVES ESCAPE",
    description: "3 Nights / 4 Days from LKR 93,000/=",
    longDescription:
      "Turquoise Lagoons | Snorkelling | Island Living | Night Fishing — Escape to the pearl of the Indian Ocean for a blissful retreat — crystal-clear waters, vibrant coral reefs, colourful marine life, and the most breathtaking sunsets on Earth.",
    duration: "3 Nights / 4 Days",
    price: 93000,
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200",
    category: "Beach & Island",
    highlights: [
      "Arrival, speedboat transfer & welcome dinner",
      "Guided snorkelling adventure in coral gardens",
      "Island hopping tour — local island discovery",
      "Delicious tropical lunch on the island",
      "Evening night fishing experience (traditional Maldivian)",
      "Free day for swimming, sunbathing & relaxation",
      "Per Person — DBL Sharing (LKR 93,000/=)",
    ],
    color: "#06B6D4",
    tourType: "Leisure",
    tourMood: "Contemplative",
    includes: [
      "Accommodation: 3 nights at a comfortable guesthouse or beach resort on a local island.",
      "Room Type: Double/Twin room.",
      "Meals: Daily breakfast + dinner on Day 1 + lunch on Day 2.",
      "Transportation: Speedboat transfer from Malé airport to island and return.",
      "Snorkelling: Guided snorkelling session with equipment.",
      "Island Tour: Full island tour with local guide.",
      "Night Fishing: Evening traditional night fishing excursion.",
    ],
    excludes: [
      "International airfare (Colombo — Malé — Colombo).",
      "Maldives tourist tax (USD 50 GST — payable on arrival).",
      "Lunch and dinner not listed above.",
      "Personal expenses, water sports rentals, and tips.",
      "Travel insurance.",
      "Optional overwater bungalow or speedboat excursions.",
    ],
    keyDestinations: [
      "Malé Atoll",
      "Local Island",
      "Coral Reef",
      "Indian Ocean",
    ],
    itinerary: [
      {
        title: "MALDIVES ESCAPE — 4 DAYS",
        image:
          "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200",
        days: [
          {
            day: "DAY 1",
            title: "Arrival, Speedboat Transfer & Welcome Dinner",
            description:
              "Arrive at Velana International Airport, Malé. Be greeted by our representative and transfer via speedboat to your island retreat. Check in, unwind, and let the calming sound of the ocean wash away your worries. Enjoy a delicious welcome dinner at the resort — fresh seafood, tropical fruits, and local Maldivian flavours under the stars.\n\nOvernight on the island.",
            accommodation: "MALDIVES ISLAND RESORT, BB",
            images: [
              "/tour-packages/outbound/Maldives/Day1/BDCA56A1-FD07-4E6A-A8F0-296F009ABBD4_1_201_a-XL.jpg",
              "/tour-packages/outbound/Maldives/Day1/FINE-DINING-RESTAURANT-IN-MALDIVES-1200-2.jpg",
              "/tour-packages/outbound/Maldives/Day1/SAii-Lagoon-Maldives-Dining-Banner.webp",
              "/tour-packages/outbound/Maldives/Day1/arrival-beach-and-spa-overview-700-2.jpg",
              "/tour-packages/outbound/Maldives/Day1/images (1).jpeg",
              "/tour-packages/outbound/Maldives/Day1/images.jpeg"
            ]
          },
          {
            day: "DAY 2",
            title: "Snorkelling Adventure, Island Tour & Night Fishing",
            description:
              "Start the day with a guided snorkelling adventure — dive into crystal-clear waters teeming with colourful coral reefs, tropical fish, sea turtles, and rays. Return for a tropical island lunch. In the afternoon, take a tour of the local island — visit the harbour, mosque, and local community. As night falls, join an authentic Maldivian night fishing excursion — a magical experience under a canopy of stars.\n\nOvernight on the island.",
            accommodation: "MALDIVES ISLAND RESORT, BB",
            images: [
              "/tour-packages/outbound/Maldives/Day2/24dca0f0-058a-11f0-9e05-a90a1a392c84.webp",
              "/tour-packages/outbound/Maldives/Day2/Delicious-Maldives-Seafood.jpg",
              "/tour-packages/outbound/Maldives/Day2/L_119237.jpg",
              "/tour-packages/outbound/Maldives/Day2/Maldives-Fishing-Adventures.jpeg",
              "/tour-packages/outbound/Maldives/Day2/Snorkelling.webp",
              "/tour-packages/outbound/Maldives/Day2/Sri-Lanka-and-Maldives-Tour-Packages.jpg",
              "/tour-packages/outbound/Maldives/Day2/images (1).jpeg",
              "/tour-packages/outbound/Maldives/Day2/images (2).jpeg",
              "/tour-packages/outbound/Maldives/Day2/images.jpeg",
              "/tour-packages/outbound/Maldives/Day2/images1.jpeg"
            ]
          },
          {
            day: "DAY 3",
            title: "Free Day — Leisure & Relaxation",
            description:
              "Today is completely yours. Swim in the turquoise lagoon, laze on the pristine white sand beach, or treat yourself to a spa session. Optional activities include dolphin watching, stand-up paddle-boarding, or a romantic sunset cruise (at extra cost).\n\nOvernight on the island.",
            accommodation: "MALDIVES ISLAND RESORT, BB",
            images: [
              "/tour-packages/outbound/Maldives/Day3/Photo-75-1008x636.jpg",
              "/tour-packages/outbound/Maldives/Day3/images (1).jpeg",
              "/tour-packages/outbound/Maldives/Day3/images (2).jpeg",
              "/tour-packages/outbound/Maldives/Day3/images.jpeg",
              "/tour-packages/outbound/Maldives/Day3/istockphoto-1215125308-612x612.jpg",
              "/tour-packages/outbound/Maldives/Day3/uvfjaipy-large.jpg"
            ]
          },
          {
            day: "DAY 4",
            title: "Departure",
            description:
              "A final tropical breakfast followed by check-out. Transfer via speedboat to Malé International Airport for your return flight to Colombo. Carry with you golden memories of your Maldives escape.",
            images: [
              "/tour-packages/outbound/Maldives/Day4/velana-int-airport-672x428.jpg"
            ]
          },
        ],
      },
    ],
    wildlife: [
      {
        name: "Maldives Coral Reef",
        image:
          "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=600",
      },
      {
        name: "Maldives Turquoise Lagoon",
        image:
          "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=600",
      },
      {
        name: "Night Fishing Experience",
        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600",
      },
    ],
  },
];
