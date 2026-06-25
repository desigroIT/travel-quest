import { Tour } from "@/types";

/**
 * Dummy inbound tour data parsed from inbound-details.md
 * All 5 tours from the client brief are represented here with full itineraries,
 * dummy Unsplash image URLs, pricing, includes/excludes, and wildlife highlights.
 */
export const dummyInboundTours: Tour[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  // 1. 10-Days Spiritual & Cultural Journey in Sri Lanka
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "spiritual-cultural-journey",
    title: "SPIRITUAL TRAIL",
    description: "10-Days Spiritual & Cultural Journey",
    longDescription:
      "Temples | Legends | Nature | Heritage — Follow the footsteps of Lord Rama and the Ramayana epic across Sri Lanka's most sacred pilgrimage sites, ancient temples, and mythological landmarks.",
    duration: "10 Days / 9 Nights",
    price: 1850,
    image:
      "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?q=80&w=1200",
    category: "Spiritual & Cultural",
    highlights: [
      "Visit Munneswaram & Manavari Temple — Ramayana trail",
      "Thirukoneswaram Temple at Trincomalee",
      "Sigiriya Rock Fortress — Ravana's legendary palace",
      "Temple of the Sacred Tooth Relic in Kandy",
      "Sita Amman Temple & Hakgala Botanical Garden",
      "Kataragama Temple dedicated to Lord Murugan",
      "Galle Fort colonial heritage walk",
      "Kelaniya Temple & Anjaneyar Temple in Colombo",
    ],
    color: "#C8923A",
    tourType: "Cultural",
    tourMood: "Spiritual",
    includes: [
      "Accommodation: 9 nights at comfortable 3-4 star hotels across the route.",
      "Room Sharing: Twin/double sharing basis. Single supplement available on request.",
      "Meals: Daily breakfast at hotel. Lunch and dinner on selected days as per itinerary.",
      "Transportation: Private air-conditioned vehicle with experienced chauffeur-guide throughout.",
      "Entry Fees: Temple and heritage site entry tickets as per the itinerary.",
      "Guide: Licensed English-speaking cultural and heritage guide.",
      "Airport Transfers: Arrival and departure transfers included.",
    ],
    excludes: [
      "International flights to/from Sri Lanka.",
      "Visa fees (Sri Lanka ETA or arrival visa).",
      "Personal expenses, shopping, and tips.",
      "Travel insurance.",
      "Any meals not specifically mentioned in the itinerary.",
    ],
    keyDestinations: [
      "Negombo",
      "Trincomalee",
      "Sigiriya",
      "Kandy",
      "Nuwara Eliya",
      "Ella",
      "Kataragama",
      "Galle",
      "Colombo",
    ],
    disableDefaultItineraryImages: true,
    itinerary: [
      {
        title: "PART 1: THE NORTHERN PILGRIMAGE — NEGOMBO TO TRINCOMALEE (DAY 1-2)",
        image:
          "https://images.unsplash.com/photo-1609137144813-7d9921338f24?q=80&w=1200",
        days: [
          {
            day: "DAY 1",
            title: "Arrival & Negombo",
            description:
              "Arrive at Bandaranaike International Airport, where our representative greets you. Transfer to Negombo for a short rest. Visit Munneswaram Temple, where Lord Rama prayed to Lord Shiva, and Manavari Temple, the only site where Rama installed a Shiva Lingam.\n\nOvernight in Negombo.",
            accommodation: "NEGOMBO 3-STAR HOTEL, BB",
            images: [
              "/tour-packages/10-Days-Spiritual/Day1/Day1.jpg",
              "/tour-packages/10-Days-Spiritual/Day1/644821725.jpg",
              "/tour-packages/10-Days-Spiritual/Day1/LK94009369-01-E.jpeg"
            ],
          },
          {
            day: "DAY 2",
            title: "Negombo to Chilaw to Trincomalee",
            description:
              "After breakfast, travel to Trincomalee. En route, stop at Thirukoneswaram Temple, built by Sage Agasthyar and worshipped by Lord Rama. Explore the Kanniya Hot Springs, linked to Ravana's legend. End the day relaxing at Nilaveli Beach.\n\nOvernight in Trincomalee.",
            accommodation: "TRINCOMALEE BEACH HOTEL, BB",
            images: [
              "/tour-packages/10-Days-Spiritual/Day2/a78806ce.avif",
              "/tour-packages/10-Days-Spiritual/Day2/visit-kanniya-hot-water-springs.webp",
              "/tour-packages/10-Days-Spiritual/Day2/thirukoneswaram-temple-in-sri-lanka.webp"
            ],
          },
        ],
      },
      {
        title: "PART 2: CULTURAL TRIANGLE — SIGIRIYA & KANDY (DAY 3-4)",
        image:
          "https://images.unsplash.com/photo-1567596296091-1d8b38e4c18a?q=80&w=1200",
        days: [
          {
            day: "DAY 3",
            title: "Trincomalee to Dambulla to Sigiriya",
            description:
              "Begin with a visit to Shankari Devi Temple, one of the revered Shakti Peethas. Later, climb the iconic Sigiriya Rock Fortress, believed to be King Ravana's palace.\n\nOvernight in Sigiriya.",
            accommodation: "SIGIRIYA ECO LODGE, BB",
            images: [
              "/tour-packages/10-Days-Spiritual/Day3/137-1024x683.jpg",
              "/tour-packages/10-Days-Spiritual/Day3/shankari.jpg"
            ],
          },
          {
            day: "DAY 4",
            title: "Sigiriya to Kandy",
            description:
              "Travel via Dambulla to see the Golden Cave Temple. Stop at a spice and herbal garden, then visit Sri Muthumariamman Temple in Matale. Continue to Kandy to see the Temple of the Sacred Tooth Relic, stroll around Kandy Lake, and enjoy a cultural dance performance.\n\nOvernight in Kandy.",
            accommodation: "KANDY BOUTIQUE HOTEL, BB",
            images: [
              "/tour-packages/10-Days-Spiritual/Day4/golden-cave-temple-in.jpg",
              "/tour-packages/10-Days-Spiritual/Day4/temple-sacred-tooth-relic-kandy-sri-lanka.jpg",
              "/tour-packages/10-Days-Spiritual/Day4/Sri-Muthumariamman-Temple.jpg"
            ],
          },
        ],
      },
      {
        title: "PART 3: HIGHLANDS & SOUTH — NUWARA ELIYA TO GALLE (DAY 5-8)",
        image:
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200",
        days: [
          {
            day: "DAY 5",
            title: "Kandy to Nuwara Eliya",
            description:
              "Drive through scenic tea country to Nuwara Eliya. Visit Sri Bhakta Hanuman Temple in Ramboda, pause at Ramboda Falls, and explore Sita Amman Temple near the site of Sita's captivity. Stroll through Hakgala Botanical Garden, linked to Ravana's Ashok Vatika.\n\nOvernight in Nuwara Eliya.",
            accommodation: "NUWARA ELIYA HERITAGE HOTEL, BB",
            images: [
              "/tour-packages/10-Days-Spiritual/Day5/3-ramboda-falls.jpg",
              "/tour-packages/10-Days-Spiritual/Day5/Best-Places-to-Visit-in-Nuwara-Eliya-banner.webp",
              "/tour-packages/10-Days-Spiritual/Day5/2023-01-02.jpg",
              "/tour-packages/10-Days-Spiritual/Day5/hakgala-botanical-gardens-title-photo_orig.jpg",
              "/tour-packages/10-Days-Spiritual/Day5/caption.jpg"
            ],
          },
          {
            day: "DAY 6",
            title: "Nuwara Eliya to Ella",
            description:
              "After breakfast, visit Divurumpola Temple, where Sita's fire test took place. Continue to Ella to explore Ravana Ella Caves and admire Ravana Falls.\n\nOvernight in Ella.",
            accommodation: "ELLA BOUTIQUE HOTEL, BB",
            images: [
              "/tour-packages/10-Days-Spiritual/Day6/inside-the-ravana-ella-cave-1.jpg",
              "/tour-packages/10-Days-Spiritual/Day6/52773560Ravana_Falls.jpg",
              "/tour-packages/10-Days-Spiritual/Day6/Divurumpola-1-2.jpg"
            ],
          },
          {
            day: "DAY 7",
            title: "Ella to Kataragama",
            description:
              "Travel to Kataragama. Visit the Kataragama Temple, dedicated to Lord Murugan, and Sella Kataragama, associated with Hanuman's journey.\n\nOvernight in Kataragama.",
            accommodation: "KATARAGAMA PILGRIM RESORT, BB",
            images: [
              "/tour-packages/10-Days-Spiritual/Day7/sellakataragama-06.jpg",
              "/tour-packages/10-Days-Spiritual/Day7/Kataragama-Temple-1.jpg"
            ],
          },
          {
            day: "DAY 8",
            title: "Kataragama to Ussangoda to Galle",
            description:
              "Proceed to Galle, stopping at Ussangoda, believed to be one of Ravana's ancient airports, and Rumassala Hill, said to be part of the Himalayan Sanjeevani Mountain. Explore the colonial charm of Galle Fort.\n\nOvernight in Galle.",
            accommodation: "GALLE FORT HOTEL, BB",
            images: [
              "/tour-packages/10-Days-Spiritual/Day8/Ussangoda-2.jpg",
              "/tour-packages/10-Days-Spiritual/Day8/Rumassala-Mountain-2.jpg",
              "/tour-packages/10-Days-Spiritual/Day8/Galle-Fort-attraction_1920x700.jpg"
            ],
          },
        ],
      },
      {
        title: "PART 4: COLOMBO & DEPARTURE (DAY 9-10)",
        image:
          "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?q=80&w=1200",
        days: [
          {
            day: "DAY 9",
            title: "Galle to Colombo",
            description:
              "Travel to Colombo. Visit Kelaniya Temple, where Vibishana was crowned, and the Anjaneyar Temple, Sri Lanka's only Hanuman shrine. Enjoy a Colombo city tour covering Independence Square, Galle Face Green, Lotus Tower, and Gangaramaya Temple.\n\nOvernight in Colombo.",
            accommodation: "COLOMBO CITY HOTEL, BB",
            images: [
              "/tour-packages/10-Days-Spiritual/Day9/shutterstock_2310595725.webp",
              "/tour-packages/10-Days-Spiritual/Day9/designed-by-the-country.jpg",
              "/tour-packages/10-Days-Spiritual/Day9/galle-face-beach-seen.jpg",
              "/tour-packages/10-Days-Spiritual/Day9/bc8da4f4d3ac4026afab7b8f0753d565.webp",
              "/tour-packages/10-Days-Spiritual/Day9/caption.jpg",
              "/tour-packages/10-Days-Spiritual/Day9/1.jpg"
            ],
          },
          {
            day: "DAY 10",
            title: "Colombo to Departure",
            description:
              "Breakfast at the hotel. Depending on your flight schedule, enjoy shopping or leisure time before transferring to Bandaranaike International Airport for departure.",
            images: [
              "/tour-packages/10-Days-Spiritual/Day10/Bandaranayake_International_Airport_1200px_23_02_14-1000x600.jpg"
            ],
          },
        ],
      },
    ],
    wildlife: [
      {
        name: "Sigiriya Rock Fortress",
        image:
          "https://images.unsplash.com/photo-1567596296091-1d8b38e4c18a?q=80&w=600",
      },
      {
        name: "Kandy Temple of Tooth",
        image:
          "https://images.unsplash.com/photo-1609137144813-7d9921338f24?q=80&w=600",
      },
      {
        name: "Ravana Falls Ella",
        image:
          "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=600",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 2. 8-Days Family Journey Through Sri Lanka
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "family-journey-sri-lanka",
    title: "FAMILY EXPLORER",
    description: "8-Days Family Journey Through Sri Lanka",
    longDescription:
      "Culture | Highlands | Wildlife | Coastline — A perfectly paced family adventure from the Cultural Triangle through misty tea hills, thrilling wildlife safaris and UNESCO-listed coastal heritage.",
    duration: "8 Days / 7 Nights",
    price: 1650,
    image:
      "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?q=80&w=1200",
    category: "Family Tour",
    highlights: [
      "Sigiriya Rock Fortress — UNESCO World Heritage",
      "Dambulla Cave Temple with ancient Buddha statues",
      "Kandyan cultural dance performance",
      "Ceylon tea plantation & factory visit",
      "Yala National Park jeep safari",
      "Galle Fort UNESCO colonial heritage",
      "Ella's Ravana Falls and scenic views",
      "Bullock cart village experience",
    ],
    color: "#4A7B9D",
    tourType: "Family",
    tourMood: "Adventurous",
    includes: [
      "Accommodation: 7 nights at family-friendly 3-4 star hotels and eco lodges.",
      "Room Sharing: Family rooms or twin/double sharing. Children's rates available.",
      "Meals: Daily breakfast. Lunch on safari day included.",
      "Transportation: Private air-conditioned vehicle suitable for families throughout.",
      "Safari: Half-day jeep safari in Yala National Park with park entry and jeep fees.",
      "Entry Fees: All heritage sites and national park entry fees included.",
      "Guide: Licensed English-speaking guide throughout.",
    ],
    excludes: [
      "International flights.",
      "Visa fees.",
      "Personal expenses and gratuities.",
      "Travel insurance.",
      "Optional whale-watching excursion (seasonal, available at extra cost).",
    ],
    keyDestinations: [
      "Colombo / Negombo",
      "Sigiriya",
      "Kandy",
      "Nuwara Eliya",
      "Ella",
      "Yala",
      "Galle",
    ],
    itinerary: [
      {
        title: "PART 1: CULTURAL TRIANGLE — COLOMBO TO KANDY (DAY 1-3)",
        image:
          "https://images.unsplash.com/photo-1609137144813-7d9921338f24?q=80&w=1200",
        days: [
          {
            day: "DAY 1",
            title: "Welcome to Sri Lanka",
            description:
              "Arrive at Bandaranaike International Airport, where our representative warmly greets your family. Transfer to your hotel in Colombo or Negombo. Rest and unwind after your flight, preparing for the adventure ahead.",
            accommodation: "NEGOMBO BEACH HOTEL, BB",
            images: [
              "/tour-packages/8-Days-Family-Journey/Day1/1729005340-Hotel.jpg",
              "/tour-packages/8-Days-Family-Journey/Day1/hotel-j-negombo-exterior-11ff7771.jpg"
            ],
          },
          {
            day: "DAY 2",
            title: "Sigiriya: The Cultural Heart",
            description:
              "Journey to Sigiriya, nestled in Sri Lanka's Cultural Triangle. In the afternoon, climb the world-famous Sigiriya Rock Fortress, a UNESCO treasure with ancient frescoes and breathtaking views. Families can also enjoy a traditional village experience with a bullock cart ride and authentic Sri Lankan lunch.",
            accommodation: "SIGIRIYA VILLAGE HOTEL, BB",
            images: [
              "/tour-packages/8-Days-Family-Journey/Day2/2.jpg",
              "/tour-packages/8-Days-Family-Journey/Day2/LK94007683-05-E.jpg",
              "/tour-packages/8-Days-Family-Journey/Day2/Sigiriya-Main.jpg"
            ],
          },
          {
            day: "DAY 3",
            title: "Temples & Traditions in Kandy",
            description:
              "Travel via Dambulla to explore the magnificent Cave Temple, home to centuries-old Buddha statues and murals. Continue to Kandy, the island's cultural capital. In the evening, witness a vibrant Kandyan dance show that brings local traditions to life.",
            accommodation: "KANDY HILLTOP HOTEL, BB",
            images: [
              "/tour-packages/8-Days-Family-Journey/Day3/22.jpg",
              "/tour-packages/8-Days-Family-Journey/Day3/Dambullagt1.jpg",
              "/tour-packages/8-Days-Family-Journey/Day3/kandy-kandy-is-the-last.jpg"
            ],
          },
        ],
      },
      {
        title: "PART 2: HIGHLANDS & WILDLIFE — NUWARA ELIYA TO YALA (DAY 4-6)",
        image:
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200",
        days: [
          {
            day: "DAY 4",
            title: "Tea Country Charm in Nuwara Eliya",
            description:
              "Drive through misty hills to Nuwara Eliya, affectionately called 'Little England.' Visit a tea plantation and factory to learn the secrets of Ceylon tea. Later, enjoy Gregory Lake with a boat ride or stroll, and relax among the blooms of Victoria Park.",
            accommodation: "NUWARA ELIYA COLONIAL HOTEL, BB",
            images: [
              "/tour-packages/8-Days-Family-Journey/Day4/573948556.jpg",
              "/tour-packages/8-Days-Family-Journey/Day4/The-Ceylon-Tea-Experience-1300x700-1.webp",
              "/tour-packages/8-Days-Family-Journey/Day4/nuwara-eliya-tea-picker.jpg",
              "/tour-packages/8-Days-Family-Journey/Day4/tiktok_thumbnail_7558510852211494152.webp",
              "/tour-packages/8-Days-Family-Journey/Day4/victoria-park-nuwara-eliya-20251.jpg"
            ],
          },
          {
            day: "DAY 5",
            title: "From Highlands to Wilderness",
            description:
              "Descend through Ella's scenic landscapes, pausing at Ravana Falls for photos. Continue to Yala National Park, arriving by evening. Settle into your lodge and prepare for tomorrow's thrilling safari.",
            accommodation: "YALA SAFARI LODGE, FB",
            images: [
              "/tour-packages/8-Days-Family-Journey/Day5/25.jpg",
              "/tour-packages/8-Days-Family-Journey/Day5/Ravana-Waterfall.jpg",
              "/tour-packages/8-Days-Family-Journey/Day5/train-ella-sri-lanka.webp"
            ],
          },
          {
            day: "DAY 6",
            title: "Safari Adventure in Yala",
            description:
              "Rise early for a jeep safari in Yala National Park, renowned for its leopards, elephants, crocodiles, and exotic birdlife. Spend the afternoon at leisure — relax at the lodge or explore nearby villages and beaches.",
            accommodation: "YALA SAFARI LODGE, FB",
            images: [
              "/tour-packages/8-Days-Family-Journey/Day6/153565370.jpg",
              "/tour-packages/8-Days-Family-Journey/Day6/1894272Yala_Jeep_Safari.jpg",
              "/tour-packages/8-Days-Family-Journey/Day6/6.jpg",
              "/tour-packages/8-Days-Family-Journey/Day6/lesserflamingo.jpg",
              "/tour-packages/8-Days-Family-Journey/Day6/safari-trip-to-Yala-National-Park-1.jpg",
              "/tour-packages/8-Days-Family-Journey/Day6/sudathsafarisrilankatours_Crocodiles.jpg"
            ],
          },
        ],
      },
      {
        title: "PART 3: COASTAL HERITAGE — GALLE & DEPARTURE (DAY 7-8)",
        image:
          "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200",
        days: [
          {
            day: "DAY 7",
            title: "Coastal Wonders in Galle",
            description:
              "Travel along the southern coast, with optional stops to see stilt fishermen or visit a turtle hatchery. Seasonal whale watching in Mirissa is also available. In Galle, wander through the Dutch Fort, a UNESCO site filled with colonial charm and seaside atmosphere.",
            accommodation: "GALLE FORT BOUTIQUE HOTEL, BB",
            images: [
              "/tour-packages/8-Days-Family-Journey/Day7/1614057476_farhath_firows_vo0mwcg5fjc_unsplash.jpg",
              "/tour-packages/8-Days-Family-Journey/Day7/Bailey-at-Parrot-Rock-in-Mirissa-Sri-Lanka.jpg",
              "/tour-packages/8-Days-Family-Journey/Day7/Galle-Fort-1456330238.jpeg",
              "/tour-packages/8-Days-Family-Journey/Day7/S4.jpg",
              "/tour-packages/8-Days-Family-Journey/Day7/Sea-Turtle-Hatchery-Rescue-Centre.jpg"
            ],
          },
          {
            day: "DAY 8",
            title: "Farewell & Departure",
            description:
              "Return to Colombo for your departure flight. Depending on your schedule, enjoy a quick city tour or last-minute shopping before heading to the airport.",
            images: [
              "/tour-packages/8-Days-Family-Journey/Day8/1579150-1920x1200-desktop-hd-colombo-sri-lanka-background-photo.jpg",
              "/tour-packages/8-Days-Family-Journey/Day8/2578560_1700685712.webp"
            ],
          },
        ],
      },
    ],
    wildlife: [
      {
        name: "Sri Lankan Leopard",
        image:
          "https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?q=80&w=600",
      },
      {
        name: "Asian Elephant",
        image:
          "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?q=80&w=600",
      },
      {
        name: "Mugger Crocodile",
        image:
          "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=600",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 3. 6-Days Romantic Escape in Sri Lanka
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "romantic-escape",
    title: "ROMANTIC ESCAPE",
    description: "6-Days Romantic Journey in Sri Lanka",
    longDescription:
      "Beaches | Highlands | Waterfalls | Sunsets — A lovingly crafted couples itinerary through golden coastlines, misty tea hills, scenic waterfalls, and secluded beach hideaways.",
    duration: "6 Days / 5 Nights",
    price: 1950,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200",
    category: "Romantic Getaway",
    highlights: [
      "Candlelit dinner on Negombo's golden coast",
      "Scenic train journey through emerald tea country",
      "Guided Ceylon tea estate & factory visit",
      "Nine Arches Bridge & Ravana Falls in Ella",
      "Couple's massage at a boutique hillside retreat",
      "Private plunge pool at Tangalle luxury hideaway",
      "Galle Fort sunset walk along ancient ramparts",
    ],
    color: "#C06F8C",
    tourType: "Romantic",
    tourMood: "Immersive",
    includes: [
      "Accommodation: 5 nights at handpicked boutique hotels, heritage bungalows, and luxury beach resorts.",
      "Room Sharing: Double/king rooms with romantic setups on request.",
      "Meals: Daily breakfast. Special private dinners on Days 1 and 3.",
      "Transportation: Private luxury vehicle with chauffeur throughout.",
      "Scenic Train Ticket: First-class seats on the iconic hill country train.",
      "Activities: Tea factory visit, botanical garden, couple's spa session.",
      "Airport Transfers: Arrival and departure included.",
    ],
    excludes: [
      "International flights.",
      "Visa fees.",
      "Personal expenses, tips, and extra beverages.",
      "Travel insurance.",
      "Optional private beach BBQ dinner (available at extra cost).",
    ],
    keyDestinations: [
      "Negombo",
      "Nuwara Eliya",
      "Ella",
      "Tangalle",
      "Galle",
      "Colombo",
    ],
    itinerary: [
      {
        title: "PART 1: COASTAL ROMANCE & HIGHLAND ESCAPE (DAY 1-3)",
        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200",
        days: [
          {
            day: "DAY 1",
            title: "Arrival & Coastal Romance in Negombo",
            description:
              "Touch down in Sri Lanka and transfer to a chic seaside resort in Negombo. Spend the afternoon unwinding by the pool or strolling along the golden sands. End the day with a candlelit dinner as the sun melts into the horizon.",
            accommodation: "NEGOMBO BEACHFRONT RESORT, BB",
            images: [
              "/tour-packages/6-Days-Romantic-Escape/Day1/083024-PoolsideRelaxation-4NurturingRelationships.webp",
              "/tour-packages/6-Days-Romantic-Escape/Day1/LK94009449-01-E.jpeg",
              "/tour-packages/6-Days-Romantic-Escape/Day1/private-beach-hotels.jpg",
              "/tour-packages/6-Days-Romantic-Escape/Day1/romantic-sunset-yacht-dinner-candlelit-table-setting-ocean-view-sea-candles-glasses-plates-arranged-warm-lighting-368136639.webp"
            ]
          },
          {
            day: "DAY 2",
            title: "Train Ride Through Tea Country",
            description:
              "Embark on one of the world's most scenic train journeys, winding past emerald tea plantations and misty valleys. Arrive in Nuwara Eliya and settle into a charming colonial bungalow. Share a cozy evening by the fireplace with tea and dinner in the cool mountain air.",
            accommodation: "NUWARA ELIYA COLONIAL BUNGALOW, BB",
            images: [
              "/tour-packages/6-Days-Romantic-Escape/Day2/176005325.jpg",
              "/tour-packages/6-Days-Romantic-Escape/Day2/DJI_20240418061903_0457_D-3.jpg",
              "/tour-packages/6-Days-Romantic-Escape/Day2/LK60022700-04-E-1280-720.webp",
              "/tour-packages/6-Days-Romantic-Escape/Day2/Train-Journeys-Sri-Lanka.jpg"
            ]
          },
          {
            day: "DAY 3",
            title: "Tea Trails & Highland Gardens",
            description:
              "Discover the art of Ceylon tea with a guided estate and factory visit. Wander hand-in-hand through Hakgala Botanical Gardens or enjoy a boat ride on Gregory Lake. Conclude the day with a private dinner in a tranquil garden setting overlooking the hills.",
            accommodation: "NUWARA ELIYA COLONIAL BUNGALOW, BB",
            images: [
              "/tour-packages/6-Days-Romantic-Escape/Day3/255610061.jpg",
              "/tour-packages/6-Days-Romantic-Escape/Day3/images.jpeg",
              "/tour-packages/6-Days-Romantic-Escape/Day3/images1.jpeg",
              "/tour-packages/6-Days-Romantic-Escape/Day3/images2.jpeg"
            ]
          },
        ],
      },
      {
        title: "PART 2: WATERFALLS, BEACHES & GALLE (DAY 4-6)",
        image:
          "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?q=80&w=1200",
        days: [
          {
            day: "DAY 4",
            title: "Waterfalls & Romance in Ella",
            description:
              "Travel downhill to Ella, pausing at waterfalls and scenic viewpoints. Explore the iconic Nine Arches Bridge or admire Ravana Falls together. Retreat to a boutique hotel for a couple's massage and sunset relaxation.",
            accommodation: "ELLA BOUTIQUE RETREAT, BB",
            images: [
              "/tour-packages/6-Days-Romantic-Escape/Day4/b1878388.jpg",
              "/tour-packages/6-Days-Romantic-Escape/Day4/images (1).jpeg",
              "/tour-packages/6-Days-Romantic-Escape/Day4/images.jpeg"
            ]
          },
          {
            day: "DAY 5",
            title: "Secluded Beach Bliss in Tangalle",
            description:
              "Check into a luxury hideaway on Tangalle's pristine beach. Swim in turquoise waters, lounge by your private plunge pool, and savor a starlit dinner on the sand with waves as your soundtrack.",
            accommodation: "TANGALLE LUXURY BEACH VILLA, BB",
            images: [
              "/tour-packages/6-Days-Romantic-Escape/Day5/Ocean-front-Cliff-Villa-Plunge-Pool.jpg",
              "/tour-packages/6-Days-Romantic-Escape/Day5/beachside-romantic-dinner-stockcake.jpg",
              "/tour-packages/6-Days-Romantic-Escape/Day5/images (1).jpeg"
            ]
          },
          {
            day: "DAY 6",
            title: "Galle Charm & Departure",
            description:
              "Take a final morning stroll along the beach before heading north. Explore the colonial beauty of Galle Fort, walking its ramparts with sweeping ocean views. Continue to Colombo for your departure, carrying cherished memories of your romantic journey.",
            images: [
              "/tour-packages/6-Days-Romantic-Escape/Day6/Galle-Fort-Sri-Lanka-Slide-2-1-1024x576.webp",
              "/tour-packages/6-Days-Romantic-Escape/Day6/Lighthouse-in-Galle-Fort.-Photo-by-Canva.jpg",
              "/tour-packages/6-Days-Romantic-Escape/Day6/colombo-sri-lanka-drone-view-1.jpg.webp",
              "/tour-packages/6-Days-Romantic-Escape/Day6/images (1).jpeg"
            ]
          },
        ],
      },
    ],
    wildlife: [
      {
        name: "Hakgala Botanical Garden",
        image:
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600",
      },
      {
        name: "Nine Arches Bridge Ella",
        image:
          "https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?q=80&w=600",
      },
      {
        name: "Tangalle Sunset Beach",
        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 4. 2-Days Ayurveda Retreat in Wadduwa
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "ayurveda-retreat-wadduwa",
    title: "AYURVEDA RETREAT",
    description: "2-Days Ayurveda & Wellness Retreat",
    longDescription:
      "Wellness | Yoga | Coastal Rejuvenation — An immersive two-day Ayurvedic escape at a tranquil seaside resort in Wadduwa, featuring personalized treatments, yoga, meditation, and holistic wellness.",
    duration: "2 Days / 1 Night",
    price: 450,
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1200",
    category: "Wellness & Spa",
    highlights: [
      "Personalized Ayurvedic doctor consultation",
      "Full-body traditional oil massage",
      "Herbal steam bath & specialized treatments",
      "Beachside meditation & breathing exercises",
      "Morning yoga session at sunrise",
      "Ayurveda cooking demonstration",
      "Customized herbal wellness plan on departure",
      "Wholesome vegetarian cuisine throughout",
    ],
    color: "#7B8F5E",
    tourType: "Wellness",
    tourMood: "Contemplative",
    includes: [
      "Accommodation: 1 night at a premium Ayurvedic resort in Wadduwa.",
      "Room Type: Deluxe room with garden or sea view.",
      "Meals: Full board — all wholesome vegetarian meals included.",
      "Treatments: Day 1 full-body massage, oil treatment, or herbal steam bath.",
      "Day 2 Treatments: Specialized Ayurvedic treatments tailored to individual needs.",
      "Activities: Welcome herbal drink, Ayurvedic doctor consultation, yoga, meditation, cooking demo.",
      "Herbal Plan: Customized take-home herbal plan from resident Ayurvedic doctor.",
      "Airport Transfers: From Colombo/Negombo airport to resort and back.",
    ],
    excludes: [
      "International flights.",
      "Visa fees.",
      "Additional spa treatments beyond the included sessions.",
      "Personal purchases from the resort shop.",
      "Travel insurance.",
    ],
    keyDestinations: ["Wadduwa", "Western Coastal Belt"],
    itinerary: [
      {
        title: "AYURVEDA IMMERSION — DAY 1 & DAY 2",
        image:
          "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1200",
        days: [
          {
            day: "DAY 1",
            title: "Arrival & Ayurvedic Immersion",
            description:
              "Arrive at your peaceful Ayurvedic resort in Wadduwa and be welcomed with a refreshing herbal drink. Begin your journey with a personalized consultation from an Ayurvedic doctor before indulging in rejuvenating therapies such as a full-body massage, oil treatment, or herbal steam bath.\n\nSavor wholesome vegetarian meals and end the day with calming beachside meditation or gentle breathing exercises in the garden.",
            accommodation: "WADDUWA AYURVEDA RESORT, FULL BOARD",
            images: [
              "/tour-packages/2-Days-Ayurveda-Retreat/Day1/Cooling-Pranayama-Practice.jpg",
              "/tour-packages/2-Days-Ayurveda-Retreat/Day1/Panchakarma_category_thum.jpg",
              "/tour-packages/2-Days-Ayurveda-Retreat/Day1/herb_drinks.jpg",
              "/tour-packages/2-Days-Ayurveda-Retreat/Day1/images.jpeg",
              "/tour-packages/2-Days-Ayurveda-Retreat/Day1/imaghes.jpeg",
              "/tour-packages/2-Days-Ayurveda-Retreat/Day1/one-of-the-two-common.jpg",
              "/tour-packages/2-Days-Ayurveda-Retreat/Day1/service-detail-17.jpg"
            ]
          },
          {
            day: "DAY 2",
            title: "Deepening the Practice",
            description:
              "Awaken to a revitalizing yoga session followed by specialized Ayurvedic treatments tailored to your needs. Spend time in mindful reflection with a beach walk or relax in the lush resort gardens.\n\nLater, join a nutritional awareness session or an Ayurveda cooking demonstration to enrich your wellness journey. Conclude with a final consultation and receive a customized herbal plan to carry the benefits of the retreat into your daily life.",
            images: [
              "/tour-packages/2-Days-Ayurveda-Retreat/Day2/1000_1662362172.avif",
              "/tour-packages/2-Days-Ayurveda-Retreat/Day2/DPP_0030.webp",
              "/tour-packages/2-Days-Ayurveda-Retreat/Day2/herbal-medicine-image-2.webp",
              "/tour-packages/2-Days-Ayurveda-Retreat/Day2/imagejs.jpeg",
              "/tour-packages/2-Days-Ayurveda-Retreat/Day2/images.jpeg",
              "/tour-packages/2-Days-Ayurveda-Retreat/Day2/imahges.jpeg",
              "/tour-packages/2-Days-Ayurveda-Retreat/Day2/relaxing-by-the-tranquil-pool-in-a-lush-tropical-garden-setting-photo.jpeg"
            ]
          },
        ],
      },
    ],
    wildlife: [
      {
        name: "Beachside Meditation",
        image:
          "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600",
      },
      {
        name: "Ayurveda Treatments",
        image:
          "https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=600",
      },
      {
        name: "Yoga at Sunrise",
        image:
          "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // 5. 5-Days South Coast Bliss in Sri Lanka
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: "south-coast-bliss",
    title: "SOUTH COAST BLISS",
    description: "5-Days Luxury South Coast Journey",
    longDescription:
      "Luxury Beaches | Culture | Adventure — Five indulgent days along Sri Lanka's golden southern coast, blending infinity pool resorts, river safaris, UNESCO heritage Galle Fort, beach clubs, and whale watching.",
    duration: "5 Days / 4 Nights",
    price: 2100,
    image:
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=1200",
    category: "Beach & Luxury",
    highlights: [
      "Luxury beachfront infinity pool resort in Bentota",
      "Thrilling jet skiing, banana boating & windsurfing",
      "Tranquil boat safari through Madu Ganga mangroves",
      "UNESCO Galle Dutch Fort colonial walk",
      "Unawatuna beach club with gourmet lunch & spa",
      "Snorkeling & stand-up paddle-boarding",
      "Luxury catamaran whale & dolphin watching off Mirissa",
      "Private seafood BBQ and starlit dinners",
    ],
    color: "#2A7FB0",
    tourType: "Luxury",
    tourMood: "Premium",
    includes: [
      "Accommodation: 4 nights at luxury beachfront resorts and boutique hotels.",
      "Room Type: Superior or Deluxe sea-view rooms.",
      "Meals: Daily breakfast. Special seafood dinner on Day 1 and Day 5 whale-watch brunch.",
      "Watersports: Jet ski, banana boat, windsurfing (Day 2), boat safari (Day 2).",
      "Whale Watching: Luxury catamaran cruise from Mirissa (Day 5, seasonal).",
      "Transportation: Private air-conditioned vehicle with chauffeur throughout.",
      "Guide: Licensed English-speaking guide for Galle Fort tour.",
    ],
    excludes: [
      "International flights.",
      "Visa fees.",
      "Optional beach club day pass and snorkeling/SUP equipment (available on-site).",
      "Alcoholic beverages.",
      "Travel insurance.",
      "Tips and personal expenses.",
    ],
    keyDestinations: ["Bentota", "Madu Ganga", "Galle", "Unawatuna", "Mirissa"],
    itinerary: [
      {
        title: "PART 1: BENTOTA LUXURY & RIVER ADVENTURE (DAY 1-2)",
        image:
          "https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=1200",
        days: [
          {
            day: "DAY 1",
            title: "Arrival & Relaxation in Bentota",
            description:
              "Arrive on the southern coast and check into a luxury beachfront resort in Bentota. Spend the afternoon unwinding by the infinity pool or indulge in a sunset spa treatment with sweeping ocean views. End the evening with a fine-dining seafood dinner under the stars.",
            accommodation: "BENTOTA LUXURY BEACHFRONT RESORT, BB",
            images: [
              "/tour-packages/5-Days-South-Coast-Bliss/Day1/images.jpeg",
              "/tour-packages/5-Days-South-Coast-Bliss/Day1/nh_bentota_ceysands_resort_homepage_944x510_new.jpg",
              "/tour-packages/5-Days-South-Coast-Bliss/Day1/ocean-grilled-seafood.jpg"
            ]
          },
          {
            day: "DAY 2",
            title: "Watersports & River Safari",
            description:
              "Begin your day with thrilling watersports such as jet skiing, banana boating, or windsurfing. Later, embark on a tranquil boat safari along the Madu Ganga River, gliding through mangroves and cinnamon farms. Return to your resort for cocktails and a cozy beachside bonfire.",
            accommodation: "BENTOTA LUXURY BEACHFRONT RESORT, BB",
            images: [
              "/tour-packages/5-Days-South-Coast-Bliss/Day2/2a331199-c2f6-456b-8707-bea9ce06bd7e.webp",
              "/tour-packages/5-Days-South-Coast-Bliss/Day2/Banana-Boat-Ride-image-1.webp",
              "/tour-packages/5-Days-South-Coast-Bliss/Day2/cq5dam.web.1280.0.webp",
              "/tour-packages/5-Days-South-Coast-Bliss/Day2/imagees.jpeg",
              "/tour-packages/5-Days-South-Coast-Bliss/Day2/images.jpeg"
            ]
          },
        ],
      },
      {
        title: "PART 2: GALLE HERITAGE & UNAWATUNA BLISS (DAY 3-4)",
        image:
          "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200",
        days: [
          {
            day: "DAY 3",
            title: "Coastal Drive to Galle & Heritage Walk",
            description:
              "Journey south to Galle and check into a boutique luxury hotel near the Dutch Fort. Explore the UNESCO-listed fort's cobbled streets, art galleries, and colonial architecture. As the sun sets, enjoy rooftop dining overlooking the ramparts and the Indian Ocean.",
            accommodation: "GALLE FORT BOUTIQUE HOTEL, BB",
            images: [
              "/tour-packages/5-Days-South-Coast-Bliss/Day3/299720.jpg",
              "/tour-packages/5-Days-South-Coast-Bliss/Day3/68eb10ba-30f7-11e9-80ef-0255f1ad860b_image_hires_183037.webp",
              "/tour-packages/5-Days-South-Coast-Bliss/Day3/Galle-Fort-Hotel-Galle-Guest-Pool.jpg",
              "/tour-packages/5-Days-South-Coast-Bliss/Day3/images (1).jpeg"
            ]
          },
          {
            day: "DAY 4",
            title: "Leisure & Beach Club Experience in Unawatuna",
            description:
              "Spend the day soaking up the sun on Unawatuna's golden sands or nearby Talpe. Relax at a stylish beach club with gourmet lunch, refreshing cocktails, and seaside spa treatments. Optional activities include snorkeling or stand-up paddle-boarding, followed by a private seafood BBQ under the stars.",
            accommodation: "UNAWATUNA BEACH RESORT, BB",
            images: [
              "/tour-packages/5-Days-South-Coast-Bliss/Day4/WoC-Unawatuna-Beach-Featured.webp",
              "/tour-packages/5-Days-South-Coast-Bliss/Day4/bbq-under-the-stars-singapore-grilled-seafood-buffet.jpg",
              "/tour-packages/5-Days-South-Coast-Bliss/Day4/images (1).jpeg",
              "/tour-packages/5-Days-South-Coast-Bliss/Day4/images (2).jpeg",
              "/tour-packages/5-Days-South-Coast-Bliss/Day4/massage-thumb.jpg",
              "/tour-packages/5-Days-South-Coast-Bliss/Day4/thalpe.jpg"
            ]
          },
        ],
      },
      {
        title: "PART 3: WHALE WATCHING & DEPARTURE (DAY 5)",
        image:
          "https://images.unsplash.com/photo-1568430462989-44163eb1752f?q=80&w=1200",
        days: [
          {
            day: "DAY 5",
            title: "Whale Watching & Departure from Mirissa",
            description:
              "Head to Mirissa for an early morning luxury catamaran cruise to spot whales and dolphins. Savor a light brunch on board before unwinding on the beach. Conclude your journey with one last spa session, leaving with sun-kissed memories of Sri Lanka's southern coast.",
            images: [
              "/tour-packages/5-Days-South-Coast-Bliss/Day5/68.jpg",
              "/tour-packages/5-Days-South-Coast-Bliss/Day5/Beach-Breakfast-2.webp",
              "/tour-packages/5-Days-South-Coast-Bliss/Day5/iStock-1767476450.jpeg",
              "/tour-packages/5-Days-South-Coast-Bliss/Day5/images (1).jpeg",
              "/tour-packages/5-Days-South-Coast-Bliss/Day5/maxresdefault-1.jpg"
            ]
          },
        ],
      },
    ],
    wildlife: [
      {
        name: "Blue Whale Mirissa",
        image:
          "https://images.unsplash.com/photo-1568430462989-44163eb1752f?q=80&w=600",
      },
      {
        name: "Madu Ganga Mangroves",
        image:
          "https://images.unsplash.com/photo-1510784722466-f2aa240c0b29?q=80&w=600",
      },
      {
        name: "Galle Fort Sunset",
        image:
          "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?q=80&w=600",
      },
    ],
  },
];
