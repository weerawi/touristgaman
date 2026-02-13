import type { IDestination } from "@/types";

export const destinations: IDestination[] = [
  {
    slug: "sigiriya",
    name: "Sigiriya",
    tagline: "The Eighth Wonder of the World",
    description:
      "Rise above the ancient jungle to discover the legendary Lion Rock — a 5th-century fortress in the sky with breathtaking frescoes and mirror walls.",
    longDescription: `Sigiriya, or Lion Rock, is an ancient rock fortress located in the central Matale District. Built by King Kashyapa (477-495 AD), this UNESCO World Heritage Site rises nearly 200 meters above the surrounding plains.

The site features remarkable frescoes of celestial maidens, the stunning Mirror Wall with ancient graffiti, and the iconic Lion's Paw entrance. The summit houses the ruins of the king's palace, offering panoramic 360-degree views of the lush Sri Lankan landscape.

The surrounding gardens include some of the oldest landscaped gardens in the world, featuring sophisticated hydraulic engineering including surface and subsurface water systems. Nearby Pidurangala Rock offers an equally stunning viewpoint, perfect for photographing Sigiriya at sunrise.`,
    image: "/images/sigiriya.jpg",
    images: [
      "/images/sigiriya.jpg",
    ],
    highlights: [
      "UNESCO World Heritage Site",
      "Ancient frescoes & Mirror Wall",
      "360° panoramic views from summit",
      "Water gardens & boulder gardens",
      "Sunrise view from Pidurangala Rock",
    ],
    bestTimeToVisit: "January to April (dry season)",
    distanceFromColombo: "170 km (4-5 hours)",
    suggestedDuration: "1-2 days",
    suggestedVehicles: ["suv", "van", "4x4"],
    region: "cultural-triangle",
    coordinates: { lat: 7.957, lng: 80.7603 },
    featured: true,
  },
  {
    slug: "kandy",
    name: "Kandy",
    tagline: "The Cultural Heart of Sri Lanka",
    description:
      "Explore the last royal capital of Sri Lanka, home to the sacred Temple of the Tooth Relic and surrounded by misty hills and lush tea plantations.",
    longDescription: `Kandy, nestled among hills in the heart of Sri Lanka, was the last capital of the ancient kings' era. This UNESCO World Heritage city is home to the Temple of the Tooth Relic (Sri Dalada Maligawa), one of the most sacred Buddhist sites in the world.

The city is set around beautiful Kandy Lake, built by the last Sinhalese king, Sri Wickrama Rajasinghe, in 1807. The Royal Botanical Gardens at Peradeniya, just outside Kandy, span 147 acres and feature a magnificent collection of tropical flora including the iconic avenue of Royal Palm trees.

Every July/August, Kandy hosts the spectacular Esala Perahera — a grand festival featuring beautifully decorated elephants, fire dancers, drummers, and acrobats parading through the streets in honor of the Sacred Tooth Relic.`,
    image: "/images/kandy.jpg",
    images: [
      "/images/kandy.jpg",
    ],
    highlights: [
      "Temple of the Sacred Tooth Relic",
      "Kandy Lake & Royal Palace",
      "Peradeniya Botanical Gardens",
      "Esala Perahera Festival",
      "Traditional Kandyan dance shows",
      "Tea plantations nearby",
    ],
    bestTimeToVisit: "January to April, July to August (Perahera)",
    distanceFromColombo: "115 km (3-4 hours)",
    suggestedDuration: "2-3 days",
    suggestedVehicles: ["sedan", "suv", "van"],
    region: "hill-country",
    coordinates: { lat: 7.2906, lng: 80.6337 },
    featured: true,
  },
  {
    slug: "galle",
    name: "Galle",
    tagline: "Where History Meets the Ocean",
    description:
      "Walk along the ramparts of a 16th-century Dutch fort, explore charming cobblestone streets, and watch the sunset over the Indian Ocean.",
    longDescription: `Galle Fort, a UNESCO World Heritage Site, is a fortified old city founded by Portuguese colonists in the 16th century and extensively fortified by the Dutch from 1649 onwards. It's the best surviving example of a fortified city built by Europeans in South and Southeast Asia.

Within the fort walls, you'll find a vibrant mix of boutique hotels, artisan shops, cafes, museums, and colonial-era architecture. The iconic Galle Lighthouse, originally built in 1848, stands proudly at the southern tip of the fort.

Beyond the fort, Galle is a gateway to Sri Lanka's stunning southern coast. The nearby beaches of Unawatuna, Jungle Beach, and Mirissa offer world-class surfing, snorkeling, and whale watching. The area is also home to the famous stilt fishermen of Koggala.`,
    image: "/images/sigiriya.jpg",
    images: [],
    highlights: [
      "UNESCO World Heritage Fort",
      "Dutch colonial architecture",
      "Galle Lighthouse",
      "Boutique shopping & cafes",
      "Nearby whale watching",
      "Stilt fishermen of Koggala",
    ],
    bestTimeToVisit: "November to April (dry season)",
    distanceFromColombo: "130 km (2.5-3 hours)",
    suggestedDuration: "1-2 days",
    suggestedVehicles: ["sedan", "suv"],
    region: "southern-coast",
    coordinates: { lat: 6.0329, lng: 80.2168 },
    featured: true,
  },
  {
    slug: "ella",
    name: "Ella",
    tagline: "Paradise in the Hills",
    description:
      "A tiny hill town with mighty views — hike to Little Adam's Peak, cross the iconic Nine Arches Bridge, and breathe in the cool mountain air.",
    longDescription: `Ella is a small, laid-back town in the Badulla District of Sri Lanka's Uva Province. Nestled in the highlands at approximately 1,000 meters above sea level, it offers some of the most spectacular scenery in the country.

The famous Nine Arches Bridge (also called the Bridge in the Sky) is an architectural masterpiece built during British colonial rule using only bricks, cement, and stone — with no steel. Watching a train cross this bridge surrounded by lush jungle is an unforgettable experience.

Little Adam's Peak is an easy hike offering panoramic views of the Ella Gap — a dramatic opening in the southern mountains revealing views all the way to the southern coast on clear days. For the more adventurous, Ella Rock provides a challenging trek through tea plantations and cloud forests.`,
    image: "/images/ella.jpg",
    images: [],
    highlights: [
      "Nine Arches Bridge",
      "Little Adam's Peak hiking",
      "Ella Rock trekking",
      "Ravana Falls",
      "Tea factory tours",
      "Scenic train ride from Kandy",
    ],
    bestTimeToVisit: "January to March (driest months)",
    distanceFromColombo: "200 km (5-6 hours)",
    suggestedDuration: "2-3 days",
    suggestedVehicles: ["suv", "4x4"],
    region: "hill-country",
    coordinates: { lat: 6.8667, lng: 81.0466 },
    featured: true,
  },
  {
    slug: "yala",
    name: "Yala National Park",
    tagline: "The Kingdom of the Leopard",
    description:
      "Sri Lanka's most famous wildlife sanctuary, home to the world's highest leopard density, majestic elephants, sloth bears, and over 200 bird species.",
    longDescription: `Yala National Park, situated in the southeast region of Sri Lanka, is the most visited and second largest national park in the country. Spanning 979 square kilometers, it is renowned for having the highest density of leopards in the world.

The park's diverse ecosystem includes moist monsoon forests, dry monsoon forests, semi-arid thorn forests, freshwater and marine wetlands, and sandy beaches. This variety supports an incredible array of wildlife including Sri Lankan elephants, sloth bears, spotted deer, crocodiles, and over 215 bird species.

Safari jeep tours depart early morning and late afternoon for the best wildlife viewing. The park is divided into five blocks, with Block 1 being the most popular for leopard sightings. The ancient Buddhist monastery of Sithulpawwa, dating back to the 2nd century BC, is also located within the park.`,
    image: "/images/yala.jpg",
    images: [],
    highlights: [
      "Highest leopard density in the world",
      "Wild elephants & sloth bears",
      "215+ bird species",
      "Morning & evening safari drives",
      "Ancient Sithulpawwa monastery",
      "Coastal lagoons & beaches",
    ],
    bestTimeToVisit: "February to July (park open, best sightings)",
    distanceFromColombo: "305 km (6-7 hours)",
    suggestedDuration: "2-3 days",
    suggestedVehicles: ["4x4", "suv"],
    region: "southern-coast",
    coordinates: { lat: 6.3798, lng: 81.5118 },
    featured: true,
  },
  {
    slug: "anuradhapura",
    name: "Anuradhapura",
    tagline: "The Sacred Ancient City",
    description:
      "Discover one of the world's oldest continuously inhabited cities, featuring massive dagobas, ancient monasteries, and the sacred Sri Maha Bodhi tree.",
    longDescription: `Anuradhapura was the first established kingdom in ancient Sri Lanka, serving as its capital for over 1,000 years (from the 4th century BC to the 11th century AD). Today, this UNESCO World Heritage Site is one of the most important archaeological sites in South Asia.

The Sri Maha Bodhi is the oldest historically documented tree in the world — a sacred fig tree planted from a cutting of the original Bodhi tree under which the Buddha attained enlightenment. The city is also home to massive brick dagobas (stupas), including the Ruwanwelisaya and Jetavanaramaya, which was once the third tallest structure in the ancient world.

The ancient city contains remarkable ruins of palaces, monasteries, and irrigation tanks that showcase the sophisticated engineering capabilities of ancient Sri Lankan civilization.`,
    image: "/images/kandy.jpg",
    images: [],
    highlights: [
      "Sri Maha Bodhi (oldest documented tree)",
      "Ruwanwelisaya Dagoba",
      "Jetavanaramaya (ancient mega-structure)",
      "Isurumuniya Lovers carving",
      "Ancient irrigation systems",
      "Mihintale — birthplace of Buddhism in Sri Lanka",
    ],
    bestTimeToVisit: "May to September",
    distanceFromColombo: "200 km (4-5 hours)",
    suggestedDuration: "1-2 days",
    suggestedVehicles: ["sedan", "suv", "van"],
    region: "cultural-triangle",
    coordinates: { lat: 8.3114, lng: 80.4037 },
    featured: false,
  },
  {
    slug: "nuwara-eliya",
    name: "Nuwara Eliya",
    tagline: "Little England of Sri Lanka",
    description:
      "A charming colonial hill station surrounded by rolling tea estates, strawberry farms, and misty mountain landscapes at 1,868 meters.",
    longDescription: `Nuwara Eliya, meaning "City of Light," sits at 1,868 meters above sea level in the heart of Sri Lanka's hill country. Founded as a British colonial retreat, it still retains its English country village charm with colonial bungalows, a golf course, and manicured gardens.

The town is the center of Sri Lanka's world-famous Ceylon tea industry. Visitors can tour working tea factories to learn the process from leaf to cup, and walk through emerald-green tea plantations that blanket the hillsides. The Pedro Tea Estate and Mackwoods Labookellie are popular choices.

Gregory Lake, at the heart of town, offers boating and horseback riding. The nearby Horton Plains National Park features the dramatic World's End escarpment — a sheer cliff with a 880-meter drop offering views to the southern coast on clear mornings.`,
    image: "/images/ella.jpg",
    images: [],
    highlights: [
      "Ceylon tea factory tours",
      "Horton Plains & World's End",
      "Gregory Lake",
      "Strawberry farms",
      "Colonial architecture",
      "Victoria Park",
    ],
    bestTimeToVisit: "April (Sinhalese/Tamil New Year season)",
    distanceFromColombo: "180 km (5-6 hours)",
    suggestedDuration: "2-3 days",
    suggestedVehicles: ["suv", "4x4"],
    region: "hill-country",
    coordinates: { lat: 6.9497, lng: 80.7891 },
    featured: false,
  },
  {
    slug: "mirissa",
    name: "Mirissa",
    tagline: "Where Blue Whales Dance",
    description:
      "A tropical beach paradise on Sri Lanka's southern coast, famous for blue whale watching, golden sunsets, and laid-back coastal vibes.",
    longDescription: `Mirissa is a small, crescent-shaped beach town on Sri Lanka's southern coast that has become one of the island's most popular destinations. Known for its pristine golden sand beach, palm-fringed coastline, and vibrant beach bar scene, Mirissa offers the perfect blend of relaxation and adventure.

The main attraction is whale watching — Mirissa is one of the best places in the world to see blue whales, the largest animals ever to have lived on Earth. The season runs from November to April, with peak sightings in February and March. Spinner dolphins, sperm whales, and whale sharks are also regularly spotted.

Coconut Tree Hill, a small headland covered with photogenic leaning coconut palms, has become one of Sri Lanka's most iconic viewpoints. The tiny island of Parrot Rock, accessible by foot at low tide, offers stunning sunset views.`,
    image: "/images/yala.jpg",
    images: [],
    highlights: [
      "Blue whale watching",
      "Coconut Tree Hill",
      "Parrot Rock at sunset",
      "Surfing & snorkeling",
      "Sea turtle conservation",
      "Fresh seafood dining",
    ],
    bestTimeToVisit: "November to April (whale season & dry weather)",
    distanceFromColombo: "150 km (3-4 hours)",
    suggestedDuration: "2-3 days",
    suggestedVehicles: ["sedan", "suv"],
    region: "southern-coast",
    coordinates: { lat: 5.9467, lng: 80.4588 },
    featured: false,
  },
  {
    slug: "trincomalee",
    name: "Trincomalee",
    tagline: "The East Coast Gem",
    description:
      "Pristine beaches, historic temples, and one of the world's finest natural harbors — Trincomalee is the untouched paradise of Sri Lanka's east.",
    longDescription: `Trincomalee, located on Sri Lanka's northeast coast, boasts one of the finest natural deep-water harbors in the world. This ancient port city offers a perfect blend of cultural heritage, pristine beaches, and marine adventures.

Nilaveli and Uppuveli beaches rank among Sri Lanka's most beautiful, with crystal-clear turquoise waters perfect for swimming and snorkeling. Pigeon Island National Park, a short boat ride from Nilaveli, is a haven for snorkelers with vibrant coral reefs and reef sharks.

The Koneswaram Temple, perched dramatically on Swami Rock overlooking the ocean, is one of the five ancient Shiva temples of Sri Lanka. The nearby hot springs at Kanniya provide a unique bathing experience with seven wells of naturally heated mineral water.`,
    image: "/images/ella.jpg",
    images: [],
    highlights: [
      "Nilaveli & Uppuveli beaches",
      "Pigeon Island snorkeling",
      "Koneswaram Temple on Swami Rock",
      "Marble Beach",
      "Whale watching (Mar-Aug)",
      "Kanniya Hot Springs",
    ],
    bestTimeToVisit: "April to September (east coast dry season)",
    distanceFromColombo: "260 km (5-6 hours)",
    suggestedDuration: "3-4 days",
    suggestedVehicles: ["suv", "4x4", "van"],
    region: "east-coast",
    coordinates: { lat: 8.5874, lng: 81.2152 },
    featured: false,
  },
  {
    slug: "polonnaruwa",
    name: "Polonnaruwa",
    tagline: "The Medieval Marvel",
    description:
      "Cycle through the remarkably well-preserved ruins of Sri Lanka's medieval capital — a UNESCO gem with stunning stone sculptures and ancient palaces.",
    longDescription: `Polonnaruwa served as the second capital of Sri Lanka after the destruction of Anuradhapura in 993 AD. Today, this UNESCO World Heritage Site is considered one of the best-planned archaeological sites in the country, offering a more compact and accessible experience than Anuradhapura.

The Gal Vihara (Rock Temple) is the highlight — four colossal Buddha statues carved from a single granite rock face. The 14-meter reclining Buddha is widely considered the finest stone carving in all of Sri Lanka. The Royal Palace of King Parakramabahu, though now in ruins, gives a sense of the grandeur of the medieval kingdom.

The ancient city is best explored by bicycle, allowing visitors to leisurely traverse the well-maintained grounds. The massive Parakrama Samudra (Sea of Parakrama), an ancient man-made reservoir, demonstrates the remarkable hydraulic engineering of ancient Sri Lankan civilization.`,
    image: "/images/kandy.jpg",
    images: [],
    highlights: [
      "Gal Vihara Buddha statues",
      "Royal Palace ruins",
      "Explore by bicycle",
      "Parakrama Samudra reservoir",
      "Vatadage circular relic house",
      "Ancient Shiva temples",
    ],
    bestTimeToVisit: "May to September",
    distanceFromColombo: "215 km (5-6 hours)",
    suggestedDuration: "1-2 days",
    suggestedVehicles: ["sedan", "suv", "van"],
    region: "cultural-triangle",
    coordinates: { lat: 7.9403, lng: 81.0188 },
    featured: false,
  },
];

export function getDestinationBySlug(slug: string): IDestination | undefined {
  return destinations.find((d) => d.slug === slug);
}

export function getFeaturedDestinations(): IDestination[] {
  return destinations.filter((d) => d.featured);
}

export function getDestinationsByRegion(region: string): IDestination[] {
  return destinations.filter((d) => d.region === region);
}
