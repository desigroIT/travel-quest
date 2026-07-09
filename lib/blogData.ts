export interface BlogContentSection {
  type: 'paragraph' | 'heading' | 'quote' | 'list';
  value: string | string[];
}

export interface BlogPost {
  id: number | string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  introduction: string;
  content: BlogContentSection[];
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: '10 Tips for Wildlife Photography in Sri Lanka',
    excerpt: 'Master the art of capturing Sri Lankan wildlife with these expert photography techniques.',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1200',
    date: '2026-05-15',
    category: 'Photography',
    readTime: '8 min read',
    author: {
      name: 'Rohan de Silva',
      role: 'Senior Wildlife Photojournalist',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150'
    },
    introduction: 'Sri Lanka is a biodiversity hotspot offering unparalleled opportunities for wildlife photographers. Whether you are aiming to capture the powerful gaze of a Yala leopard, the majestic gather of elephants in Minneriya, or the vibrant plumage of endemic birds in Sinharaja, preparation is key. Here are ten expert tips to ensure your photos do justice to the island\'s incredible fauna.',
    content: [
      {
        type: 'heading',
        value: '1. Choose the Right Telephoto Lens'
      },
      {
        type: 'paragraph',
        value: 'Wildlife is often distant and unpredictable. A telephoto lens with a focal length of at least 300mm (or 400mm+ on full-frame cameras) is essential. Zoom lenses like 100-400mm or 150-600mm offer the flexibility needed when animals approach closer or move away rapidly.'
      },
      {
        type: 'heading',
        value: '2. Master Low-Light Shooting'
      },
      {
        type: 'paragraph',
        value: 'Predators are most active during dawn and dusk—periods of challenging lighting. Don\'t be afraid to push your ISO settings higher (ISO 1600 to 6400) to maintain fast shutter speeds (minimum 1/500s or 1/1000s for action shots). Modern noise reduction software can easily clean up high-ISO noise.'
      },
      {
        type: 'quote',
        value: '"The magic of wildlife photography happens in the golden hours. Respect the light, and it will reward you with extraordinary details."'
      },
      {
        type: 'heading',
        value: '3. Focus on the Animal\'s Eyes'
      },
      {
        type: 'paragraph',
        value: 'An image immediately loses its impact if the subject\'s eyes are out of focus. Use single-point autofocus or animal-eye tracking mode, placing the focus point directly on the closest eye of the animal. A clear catchlight (the reflection of light in the eye) brings the subject to life.'
      },
      {
        type: 'heading',
        value: '4. Be Prepared for Dust and Moisture'
      },
      {
        type: 'paragraph',
        value: 'Sri Lankan national parks in the dry zone can be extremely dusty, while rainforests like Sinharaja are very humid. Use protective covers for your camera bodies and lenses. Never change lenses in an open safari jeep; wait until you are back at camp or in a closed vehicle to avoid getting dust on your sensor.'
      },
      {
        type: 'heading',
        value: '5. Capture Behavior and Environment'
      },
      {
        type: 'paragraph',
        value: 'A portrait of an animal is great, but a photo showing it interacting with its environment or exhibiting natural behavior—hunting, grooming, bathing—tells a far more compelling story. Step back occasionally and capture wide shots showing the vast landscapes.'
      },
      {
        type: 'heading',
        value: 'Essential Gear Checklist for Sri Lanka:'
      },
      {
        type: 'list',
        value: [
          'DSLR or Mirrorless camera body (weather-sealed preferred)',
          'Telephoto zoom lens (minimum 300mm equivalent)',
          'Wide-angle lens for landscapes and habitat shots',
          'Lens cleaning kit (brush, blower, microfiber cloths)',
          'Beanbag (highly useful for stabilizing cameras on safari jeep frames)',
          'Extra batteries and memory cards'
        ]
      }
    ]
  },
  {
    id: 2,
    title: 'The Best Time to Visit Yala National Park',
    excerpt: 'Discover when to plan your visit for the best leopard sightings and wildlife encounters.',
    image: 'https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?q=80&w=1200',
    date: '2026-05-10',
    category: 'Travel Tips',
    readTime: '6 min read',
    author: {
      name: 'Kavinda Perera',
      role: 'Head Naturalist at Travel Quest',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=150'
    },
    introduction: 'Yala National Park, located in Sri Lanka\'s southeastern region, is world-famous for having one of the highest densities of leopards. However, to maximize your chances of witnessing these elusive big cats along with elephants, sloth bears, and mugger crocodiles, you must time your visit carefully according to the seasonal weather patterns.',
    content: [
      {
        type: 'heading',
        value: 'The Peak Season: February to June (The Dry Period)'
      },
      {
        type: 'paragraph',
        value: 'This is universally considered the best time for wildlife viewing in Yala. As the dry season progresses, waterholes inside the park shrink, forcing animals to gather around the remaining water sources. The vegetation thins out, drastically increasing visibility. Leopard sightings are at their highest frequency during these months, especially in the early mornings and late afternoons.'
      },
      {
        type: 'quote',
        value: '"During the height of the dry season, the dust settles on the scrublands, and leopards regularly walk down the main gravel tracks in search of water."'
      },
      {
        type: 'heading',
        value: 'The Monsoon Season: September to December'
      },
      {
        type: 'paragraph',
        value: 'The northeast monsoon brings heavy rainfall to Yala. The park transforms into a lush, green jungle. While large mammals can be harder to spot due to the thick foliage and abundant water pools throughout the forest, this is an excellent time for bird watching as migratory birds arrive in their thousands. The air is fresh, and the park is much less crowded.'
      },
      {
        type: 'heading',
        value: 'Crucial Note: Annual Park Closure'
      },
      {
        type: 'paragraph',
        value: 'Every year, usually between early September and mid-October, Block 1 of Yala National Park closes for maintenance and to allow the wildlife to recover without human disturbance. Always check the exact closure dates before booking a trip during this period, although other blocks of the park often remain open.'
      },
      {
        type: 'heading',
        value: 'Quick Season Comparison Table:'
      },
      {
        type: 'list',
        value: [
          'Feb – Jun: Excellent visibility, high leopard spotting, warm and dry weather.',
          'Jul – Aug: Very dry, strong winds, park can get crowded.',
          'Sep – Oct: Annual closure of Block 1 (check dates). Heavy rains start.',
          'Nov – Jan: Green scenery, active birdlife, moderate temperatures, occasional rain.'
        ]
      }
    ]
  },
  {
    id: 3,
    title: 'Endemic Birds of Sri Lanka: A Complete Guide',
    excerpt: 'From the Ceylon Blue Magpie to the Sri Lankan Junglefowl, explore our endemic avian species.',
    image: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?q=80&w=1200',
    date: '2026-05-05',
    category: 'Wildlife',
    readTime: '10 min read',
    author: {
      name: 'Dr. Priyantha Wijesinghe',
      role: 'Ornithology Specialist',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150'
    },
    introduction: 'Sri Lanka is an absolute paradise for birdwatchers. Despite its relatively small size, the island boasts 34 endemic bird species—meaning they are found nowhere else on Earth. The diverse climate zones, ranging from wet rainforests to dry plains and cool mountain ranges, provide habitats for a fascinating variety of avian life.',
    content: [
      {
        type: 'heading',
        value: 'The Jewel of the Forest: Sri Lanka Blue Magpie'
      },
      {
        type: 'paragraph',
        value: 'With its bright blue body, chestnut head, red beak, and striking red eye-rings, the Sri Lanka Blue Magpie is arguably the most beautiful endemic bird on the island. It is a social bird, often seen moving in small flocks through the canopy of wet zone forests. The best place to spot them is the Sinharaja Rainforest Reserve, particularly in the quiet early hours of the morning.'
      },
      {
        type: 'quote',
        value: '"Hearing the metallic, ringing call of the Blue Magpie echo through the mist-shrouded canopy of Sinharaja is an unforgettable experience."'
      },
      {
        type: 'heading',
        value: 'The National Bird: Sri Lanka Junglefowl'
      },
      {
        type: 'paragraph',
        value: 'Similar in shape to a domestic rooster but with stunningly colorful orange-red plumage and a yellow center on its comb, the Sri Lanka Junglefowl is widely distributed across the island. It can be easily spotted scratching the forest floors of national parks like Yala, Wilpattu, and Kitulgala.'
      },
      {
        type: 'heading',
        value: 'The Elusive Master of Camouflage: Sri Lanka Frogmouth'
      },
      {
        type: 'paragraph',
        value: 'During the day, this nocturnal bird roosts on branches, blending perfectly with dead leaves and bark. Its wide, frog-like beak gives it a distinct appearance. Finding a pair of roosting frogmouths requires an incredibly sharp eye or the help of a skilled local birding guide. Kitulgala Forest Reserve is one of the most reliable locations for sightings.'
      },
      {
        type: 'heading',
        value: 'Top Birdwatching Hotspots in Sri Lanka:'
      },
      {
        type: 'list',
        value: [
          'Sinharaja Rainforest: The absolute best location, home to almost all endemic species.',
          'Kitulgala Forest Reserve: Excellent for lowland endemics and nocturnal birds.',
          'Horton Plains National Park: Perfect for highland species like the Sri Lanka Whistling Thrush and Yellow-eared Bulbul.',
          'Bundala National Park: A RAMSAR wetland famous for migratory waders, flamingos, and water birds.'
        ]
      }
    ]
  },
  {
    id: 4,
    title: 'Conservation Efforts in Sri Lankan National Parks',
    excerpt: 'Learn about the important conservation work protecting Sri Lanka\'s incredible biodiversity.',
    image: 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?q=80&w=1200',
    date: '2026-04-28',
    category: 'Conservation',
    readTime: '7 min read',
    author: {
      name: 'Anoma Wickramasinghe',
      role: 'Conservation Advocate & Researcher',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150'
    },
    introduction: 'Sri Lanka\'s rich biodiversity is facing constant pressure from habitat loss, human-wildlife conflict, and poaching. To protect this precious natural heritage, dedicated scientists, wildlife officers, and local communities are implementing innovative conservation projects across the island\'s national parks.',
    content: [
      {
        type: 'heading',
        value: '1. Mitigating the Human-Elephant Conflict (HEC)'
      },
      {
        type: 'paragraph',
        value: 'As forests are cleared for agriculture, elephant migratory pathways are disrupted, leading to conflicts between villagers and wild herds. Conservationists are now setting up community-managed electric fences, planting citrus trees (which elephants dislike) as natural barriers, and utilizing radio-telemetry collars to track elephant movements and warn farming communities in advance.'
      },
      {
        type: 'quote',
        value: '"Coexistence, not separation, is the ultimate key to saving the Sri Lankan elephant from extinction."'
      },
      {
        type: 'heading',
        value: '2. Protecting Marine and Coastal Habitats'
      },
      {
        type: 'paragraph',
        value: 'Sri Lanka\'s coastline is crucial for nesting sea turtles. Organizations are running hatcheries that collect eggs from beaches to protect them from poachers, releasing thousands of hatchlings safely into the ocean. Additionally, coral reef restoration projects in Hikkaduwa and Pigeon Island are helping to rebuild damaged marine ecosystems using artificial structures and coral nurseries.'
      },
      {
        type: 'heading',
        value: '3. Community-Led Tourism as a Conservation Tool'
      },
      {
        type: 'paragraph',
        value: 'By hiring local guides, jeep drivers, and lodge staff from communities bordering national parks, tourism creates a direct financial incentive to protect wildlife. When locals see that live animals are more valuable to their economy than poached ones, poaching rates drop significantly. Travel Quest actively participates in this initiative by partnering with local wildlife guides.'
      },
      {
        type: 'heading',
        value: 'How You Can Help as a Traveler:'
      },
      {
        type: 'list',
        value: [
          'Choose ethical wildlife tour operators who respect park rules and speed limits.',
          'Never purchase products made from wild animal parts (shells, ivory, skins).',
          'Reduce plastic waste; pack out all garbage you bring into national parks.',
          'Support local guides and local businesses to help sustain the local economy.'
        ]
      }
    ]
  }
];
