const products = [
  // Gadgets
   {
    id: 1,
    name: "iPhone 15 Pro",
    description: "Latest Apple smartphone with A17 chip.",
    price: 1199,
    category: "Gadgets",
    image: "/iPhone 15 Pro.avif",
    stock: 76,
    stores: ["TechStop", "GadgetZone"]
  },
  {
    id: 2,
    name: "Samsung Galaxy S24",
    description: "Flagship Android phone with amazing display.",
    price: 999,
    category: "Gadgets",
    image: "/Samsung Galaxy S24.avif",
    stock: 48,
    stores: ["GadgetZone", "Electronix"]
  },
  {
    id: 3,
    name: "Google Pixel 8 Pro",
    description: "Pure Android experience with AI features.",
    price: 899,
    category: "Gadgets",
    image: "/Google Pixel 8 Pro.webp",
    stock: 51,
    stores: ["TechStop", "PrimeDeals"]
  },
  {
    id: 4,
    name: "OnePlus 12",
    description: "Fast and smooth performance with clean design.",
    price: 749,
    category: "Gadgets",
    image: "/OnePlus 12.webp",
    stock: 67,
    stores: ["Electronix", "DeviceWorld"]
  },
  {
    id: 5,
    name: "Xiaomi 13 Ultra",
    description: "Affordable flagship with great camera.",
    price: 699,
    category: "Gadgets",
    image: "/Xiaomi 13 Ultra.webp",
    stock: 59,
    stores: ["GadgetZone", "GizmoGalaxy"]
  },
  {
    id: 6,
    name: "Nothing Phone (2)",
    description: "Unique transparent design with clean UI.",
    price: 649,
    category: "Gadgets",
    image: "/Nothing Phone (2).webp",
    stock: 42,
    stores: ["TechStop", "DeviceWorld"]
  },
  {
    id: 7,
    name: "iPhone 14",
    description: "Previous-gen iPhone with solid performance.",
    price: 899,
    category: "Gadgets",
    image: "/iPhone 14.webp",
    stock: 90,
    stores: ["AppleMart", "TechStop"]
  },
  {
    id: 8,
    name: "Samsung A74 5G",
    description: "Midrange phone with 120Hz display.",
    price: 499,
    category: "Gadgets",
    image: "/Samsung A74 5G.webp",
    stock: 77,
    stores: ["GadgetZone", "PrimeDeals"]
  },
  {
    id: 9,
    name: "Infinix Zero Ultra",
    description: "Budget smartphone with fast charging.",
    price: 399,
    category: "Gadgets",
    image: "/Infinix Zero Ultra.webp",
    stock: 37,
    stores: ["Electronix", "GizmoGalaxy"]
  },
  {
    id: 10,
    name: "Tecno Phantom X2 Pro",
    description: "Flagship killer with pop-up lens.",
    price: 599,
    category: "Gadgets",
    image: "/Tecno Phantom X2 Pro.webp",
    stock: 70,
    stores: ["DeviceWorld", "PrimeDeals"]
  },

  // Gadgets
   {
  id: 11,
  name: "MacBook Pro M3",
  description: "Powerful laptop for professionals.",
  price: 2299,
  category: "Gadgets",
  image: "/MacBook Pro M3.webp",
  stock: 18 ,
  stores: [
    { name: "Apple Store", },
    { name: "MegaTech" }
  ]
},
{
  id: 12,
  name: "Dell XPS 13",
  description: "Lightweight and premium Windows laptop.",
  price: 1399,
  category: "Gadgets",
  image: "/Dell XPS 13.webp",
  stock: 14,
  stores: [
    { name: "Dell Official" },
    { name: "CompuWorld" }
  ]
},
{
  id: 13,
  name: "HP Spectre x360",
  description: "Convertible laptop with touchscreen.",
  price: 1499,
  category: "Gadgets",
  image: "/HP Spectre x360.webp",
  stock: 15,
  stores: [
    { name: "HP World" },
    { name: "BestBuy" }
  ]
},
{
  id: 14,
  name: "Lenovo ThinkPad X1 Carbon",
  description: "Business laptop with top-notch keyboard.",
  price: 1599,
  category: "Gadgets",
  image: "/Lenovo ThinkPad X1 Carbon.webp",
  stock: 12,
  stores: [
    { name: "Lenovo Official" },
    { name: "GadgetHouse" }
  ]
},
{
  id: 15,
  name: "Asus ROG Zephyrus G14",
  description: "Gaming laptop with compact design.",
  price: 1899,
  category: "Gadgets",
  image: "/Asus ROG Zephyrus G14.webp",
  stock: 11,
  stores: [
    { name: "Asus Store" },
    { name: "GameStop" }
  ]
},
{
  id: 16,
  name: "Acer Swift X",
  description: "Affordable laptop for creators.",
  price: 999,
  category: "Gadgets",
  image: "/Acer Swift X.webp",
  stock: 18,
  stores: [
    { name: "Acer Official" },
    { name: "TechPlus" }
  ]
},
{
  id: 17,
  name: "Microsoft Surface Laptop 5",
  description: "Clean and minimalist design.",
  price: 1299,
  category: "Gadgets",
  image: "/Microsoft Surface Laptop 5.webp",
  stock: 15,
  stores: [
    { name: "Microsoft Store" },
    { name: "GadgetMart" }
  ]
},
{
  id: 18,
  name: "MSI Stealth 16 Studio",
  description: "Powerful performance and RTX graphics.",
  price: 2099,
  category: "Gadgets",
  image: "/MSI Stealth 16 Studio.webp",
  stock: 13,
  stores: [
    { name: "MSI Official" },
    { name: "Newegg" }
  ]
},
{
  id: 19,
  name: "LG Gram 17",
  description: "Ultra-lightweight 17-inch laptop.",
  price: 1699,
  category: "Gadgets",
  image: "/LG Gram 17.webp",
  stock: 9,
  stores: [
    { name: "LG World" },
    { name: "LaptopArena" }
  ]
},
{
  id: 20,
  name: "Chuwi HeroBook Pro",
  description: "Affordable Windows laptop for students.",
  price: 399,
  category: "Gadgets",
  image: "/Chuwi HeroBook Pro.webp",
  stock: 24,
  stores: [
    { name: "Chuwi Store" },
    { name: "BudgetPC" }
  ]
},
{
  id: 21,
  name: "Apple Watch Ultra",
  description: "Rugged smartwatch with health features.",
  price: 799,
  category: "Accessories",
  image: "/Apple Watch Ultra.webp",
  stock: 20,
  stores: [
    { name: "Apple Store" },
    { name: "SmartGear" }
  ]
},
{
  id: 22,
  name: "Samsung Galaxy Watch 6",
  description: "Stylish Android smartwatch.",
  price: 299,
  category: "Accessories",
  image: "/Samsung Galaxy Watch 6.webp",
  stock: 20,
  stores: [
    { name: "Samsung Store" },
    { name: "WristTech" }
  ]
},
{
  id: 23,
  name: "Fitbit Sense 2",
  description: "Health-focused smartwatch.",
  price: 249,
  category: "Accessories",
  image: "/Fitbit Sense 2.webp",
  stock: 18,
  stores: [
    { name: "Fitbit Official" },
    { name: "HealthTrack" }
  ]
},
{
  id: 24,
  name: "Garmin Fenix 7",
  description: "GPS sports watch with rugged build.",
  price: 699,
  category: "Accessories",
  image: "/Garmin Fenix 7.webp",
  stock: 15,
  stores: [
    { name: "Garmin Store" },
    { name: "OutdoorTime" }
  ]
},
{
  id: 25,
  name: "Sony WH-1000XM5",
  description: "Industry-leading noise-cancelling headphones.",
  price: 399,
  category: "Accessories",
  image: "/Sony WH-1000XM5.webp",
  stock: 22,
  stores: [
    { name: "Sony Center" },
    { name: "AudioPro" }
  ]
},
{
  id: 26,
  name: "Bose QuietComfort Ultra",
  description: "Premium ANC headphones for travel.",
  price: 429,
  category: "Accessories",
  image: "/Bose QuietComfort Ultra.webp",
  stock: 17,
  stores: [
    { name: "Bose Store" },
    { name: "SoundWave" }
  ]
},
{
  id: 27,
  name: "Anker Soundcore Liberty 4",
  description: "Budget wireless earbuds with great sound.",
  price: 149,
  category: "Accessories",
  image: "/Anker Soundcore Liberty 4.webp",
  stock: 28,
  stores: [
    { name: "Anker Direct" },
    { name: "EarMart" }
  ]
},
{
  id: 28,
  name: "Jabra Elite 7 Pro",
  description: "Secure fit earbuds with clear calls.",
  price: 199,
  category: "Accessories",
  image: "/Jabra Elite 7 Pro.webp",
  stock: 16,
  stores: [
    { name: "Jabra Official" },
    { name: "TechSound" }
  ]
},
{
  id: 29,
  name: "Beats Studio Buds",
  description: "Stylish earbuds with deep bass.",
  price: 179,
  category: "Accessories",
  image: "/Beats Studio Buds.webp",
  stock: 22,
  stores: [
    { name: "Beats by Dre" },
    { name: "BassWorld" }
  ]
},
{
  id: 30,
  name: "Nothing Ear (2)",
  description: "Transparent earbuds with smart features.",
  price: 159,
  category: "Accessories",
  image: "/Nothing Ear (2).webp",
  stock: 19,
  stores: [
    { name: "Nothing Store" },
    { name: "AudioDrop" }
  ]
}
,

  // Gadgets
  {
  id: 31,
  name: "Sony WH-1000XM5",
  description: "Industry-leading noise canceling headphones.",
  price: 349,
  category: "Accessories",
  image: "/Sony WH-1000XM5.webp",
  stock: 24,
  stores: [
    { name: "Sony Center" },
    { name: "EliteAudio" }
  ]
},
{
  id: 32,
  name: "Bose QuietComfort 45",
  description: "Comfortable headphones with clear audio.",
  price: 329,
  category: "Accessories",
  image: "/Bose QuietComfort 45.webp",
  stock: 20,
  stores: [
    { name: "Bose Store" },
    { name: "SoundBay" }
  ]
},
{
  id: 33,
  name: "Jabra Elite 85h",
  description: "Smart noise cancellation and long battery life.",
  price: 279,
  category: "Accessories",
  image: "/Jabra Elite 85h.webp",
  stock: 21,
  stores: [
    { name: "Jabra Zone" },
    { name: "GadgetPlus" }
  ]
},
{
  id: 34,
  name: "Beats Studio3 Wireless",
  description: "Powerful sound and sleek design.",
  price: 299,
  category: "Accessories",
  image: "/Beats Studio3 Wireless.webp",
  stock: 19,
  stores: [
    { name: "Beats Store" },
    { name: "MusicHouse" }
  ]
},
{
  id: 35,
  name: "Marshall Monitor II ANC",
  description: "Stylish headphones with active noise canceling.",
  price: 319,
  category: "Accessories",
  image: "/Marshall Monitor II ANC.webp",
  stock: 16,
  stores: [
    { name: "Marshall Store" },
    { name: "AmpTech" }
  ]
},
{
  id: 36,
  name: "Sennheiser Momentum 4",
  description: "High-end headphones with studio-grade sound.",
  price: 379,
  category: "Accessories",
  image: "/Sennheiser Momentum 4.webp",
  stock: 24,
  stores: [
    { name: "Sennheiser Pro" },
    { name: "AudiophileWorld" }
  ]
},
{
  id: 37,
  name: "Anker Soundcore Space Q45",
  description: "Affordable ANC headphones with solid performance.",
  price: 149,
  category: "Accessories",
  image: "/Anker Soundcore Space Q45.webp",
  stock: 29,
  stores: [
    { name: "Anker Store" },
    { name: "BudgetGear" }
  ]
},
{
  id: 38,
  name: "Skullcandy Crusher Evo",
  description: "Bass-heavy headphones with long battery life.",
  price: 199,
  category: "Accessories",
  image: "/Skullcandy Crusher Evo.webp",
  stock: 24,
  stores: [
    { name: "Skullcandy Store" },
    { name: "VibeSound" }
  ]
},
{
  id: 39,
  name: "Sony WF-1000XM5",
  description: "Premium true wireless earbuds with ANC.",
  price: 299,
  category: "Accessories",
  image: "/Sony WF-1000XM5.webp",
  stock: 27,
  stores: [
    { name: "Sony Center" },
    { name: "TechBuds" }
  ]
},
{
  id: 40,
  name: "Apple AirPods Pro (2nd Gen)",
  description: "Advanced noise-canceling wireless earbuds.",
  price: 249,
  category: "Accessories",
  image: "/Apple AirPods Pro (2nd Gen).webp",
  stock: 31,
  stores: [
    { name: "Apple Store" },
    { name: "iGear Shop" }
  ]
},
{
  id: 41,
  name: "Google Pixel Buds Pro",
  description: "Comfortable and immersive true wireless earbuds.",
  price: 199,
  category: "Accessories",
  image: "/Google Pixel Buds Pro.webp",
  stock: 21,
  stores: [
    { name: "Google Store" },
    { name: "SoundNest" }
  ]
},
{
  id: 42,
  name: "JBL Live Pro 2",
  description: "Earbuds with adaptive noise canceling and long playtime.",
  price: 179,
  category: "Accessories",
  image: "/JBL Live Pro 2.webp",
  stock: 18,
  stores: [
    { name: "JBL Audio" },
    { name: "BassZone" }
  ]
},
{
  id: 43,
  name: "Nothing Ear (2)",
  description: "Stylish transparent earbuds with rich sound.",
  price: 149,
  category: "Accessories",
  image: "/Nothing Ear (2).webp",
  stock: 24,
  stores: [
    { name: "Nothing Official" },
    { name: "ModernGadgets" }
  ]
},
{
  id: 44,
  name: "Samsung Galaxy Buds 2 Pro",
  description: "Premium earbuds with seamless ecosystem integration.",
  price: 229,
  category: "Accessories",
  image: "/Samsung Galaxy Buds 2 Pro.webp",
  stock: 21,
  stores: [
    { name: "Samsung Store" },
    { name: "TechNest" }
  ]
},
{
  id: 45,
  name: "Beats Fit Pro",
  description: "Earbuds built for workouts with spatial audio.",
  price: 199,
  category: "Accessories",
  image: "/Beats Fit Pro.webp",
  stock: 16,
  stores: [
    { name: "Beats Store" },
    { name: "PulseZone" }
  ]
},
{
  id: 46,
  name: "Realme Buds Air 5 Pro",
  description: "Affordable ANC earbuds with dual drivers.",
  price: 99,
  category: "Accessories",
  image: "/Realme Buds Air 5 Pro.webp",
  stock: 30,
  stores: [
    { name: "Realme Store" },
    { name: "AudioEdge" }
  ]
},
{
  id: 47,
  name: "OnePlus Buds Pro 2",
  description: "Flagship wireless earbuds from OnePlus.",
  price: 149,
  category: "Accessories",
  image: "/OnePlus Buds Pro 2.webp",
  stock: 24,
  stores: [
    { name: "OnePlus Store" },
    { name: "EarTech" }
  ]
},
{
  id: 48,
  name: "Redmi Buds 5 Pro",
  description: "Budget-friendly earbuds with ANC and long battery life.",
  price: 89,
  category: "Accessories",
  image: "/Redmi Buds 5 Pro.webp",
  stock: 28,
  stores: [
    { name: "Mi Store" },
    { name: "BudgetZone" }
  ]
},
{
  id: 49,
  name: "Soundcore Liberty 4 NC",
  description: "Great value earbuds with excellent ANC.",
  price: 129,
  category: "Accessories",
  image: "/Soundcore Liberty 4 NC.webp",
  stock: 24,
  stores: [
    { name: "Anker Store" },
    { name: "DailyDeals" }
  ]
},
{
  id: 50,
  name: "Sony LinkBuds S",
  description: "Compact earbuds with natural ambient sound.",
  price: 199,
  category: "Accessories",
  image: "/Sony LinkBuds S.webp",
  stock: 21,
  stores: [
    { name: "Sony Center" },
    { name: "GadgetWave" }
  ]
},
{
  id: 51,
  name: "Boat Wave Sigma",
  description: "Budget smartwatch with fitness tracking.",
  price: 69,
  category: "Accessories",
  image: "/Boat Wave Sigma.webp",
  stock: 25,
  stores: [
    { name: "Boat Official" },
    { name: "WristWare" }
  ]
},
{
  id: 52,
  name: "Noise ColorFit Pro 4",
  description: "Budget smartwatch with bright screen.",
  price: 79,
  category: "Accessories",
  image: "/Noise ColorFit Pro 4.webp",
  stock: 23,
  stores: [
    { name: "Noise Store" },
    { name: "BudgetWatches" }
  ]
},
{
  id: 53,
  name: "Huawei Watch GT 4",
  description: "Affordable alternative to premium watches.",
  price: 199,
  category: "Accessories",
  image: "/Huawei Watch GT 4.webp",
  stock: 17,
  stores: [
    { name: "Huawei Store" },
    { name: "SmartGear" }
  ]
},
{
  id: 54,
  name: "TicWatch Pro 5",
  description: "Dual display smartwatch with Wear OS.",
  price: 299,
  category: "Accessories",
  image: "/TicWatch Pro 5.webp",
  stock: 20,
  stores: [
    { name: "TicWatch Store" },
    { name: "TechTime" }
  ]
},
{
  id: 55,
  name: "Fossil Gen 6",
  description: "Fashion smartwatch with smart features.",
  price: 279,
  category: "Accessories",
  image: "/Fossil Gen 6.webp",
  stock: 19,
  stores: [
    { name: "Fossil Store" },
    { name: "StyleTech" }
  ]
},
{
  id: 56,
  name: "Amazfit GTR 4",
  description: "Smartwatch with long battery life.",
  price: 179,
  category: "Accessories",
  image: "/Amazfit GTR 4.webp",
  stock: 20,
  stores: [
    { name: "Amazfit Store" },
    { name: "EnduroTech" }
  ]
},
{
  id: 57,
  name: "Garmin Venu 3",
  description: "Vivid AMOLED display with GPS and fitness tracking.",
  price: 349,
  category: "Accessories",
  image: "/Garmin Venu 3.webp",
  stock: 18,
  stores: [
    { name: "Garmin Store" },
    { name: "FitSmart" }
  ]
},
{
  id: 58,
  name: "Realme Watch 3 Pro",
  description: "Affordable smartwatch with calling feature.",
  price: 89,
  category: "Accessories",
  image: "/Realme Watch 3 Pro.webp",
  stock: 26,
  stores: [
    { name: "Realme Store" },
    { name: "TechCart" }
  ]
},
{
  id: 59,
  name: "Fire-Boltt Invincible Plus",
  description: "Luxury design with AMOLED and Bluetooth calling.",
  price: 119,
  category: "Accessories",
  image: "/Fire-Boltt Invincible Plus.webp",
  stock: 22,
  stores: [
    { name: "Fire-Boltt Store" },
    { name: "WatchCorner" }
  ]
},
{
  id: 60,
  name: "Pebble Cosmos Engage",
  description: "Rugged smartwatch with always-on display.",
  price: 109,
  category: "Accessories",
  image: "/Pebble Cosmos Engage.webp",
  stock: 19,
  stores: [
    { name: "Pebble Store" },
    { name: "RuggedTech" }
  ]
}
,
    // Fashion
  {
  id: 61,
  name: "Men's Denim Jacket",
  description: "Classic fit with button closures.",
  price: 69,
  category: "Fashion",
  image: "/Men's Denim Jacket.webp",
  stock: 18,
  stores: [
    { name: "UrbanWear" },
    { name: "FashionHub" }
  ]
},
{
  id: 62,
  name: "Women's Summer Dress",
  description: "Lightweight and breathable cotton dress.",
  price: 49,
  category: "Fashion",
  image: "/Women's Summer Dress.webp",
  stock: 20,
  stores: [
    { name: "TrendyStyle" },
    { name: "DressWell" }
  ]
},
{
  id: 63,
  name: "Men's T-Shirt Pack",
  description: "3-pack slim fit cotton tees.",
  price: 39,
  category: "Fashion",
  image: "/Men's T-Shirt Pack.webp",
  stock: 25,
  stores: [
    { name: "BasicFit" },
    { name: "DailyWear" }
  ]
},
{
  id: 64,
  name: "Women's Yoga Pants",
  description: "High-waisted with stretch fit.",
  price: 29,
  category: "Fashion",
  image: "/Women's Yoga Pants.webp",
  stock: 22,
  stores: [
    { name: "FlexFit" },
    { name: "AthletiShop" }
  ]
},
{
  id: 65,
  name: "Men's Hoodie",
  description: "Fleece-lined zip-up hoodie.",
  price: 59,
  category: "Fashion",
  image: "/Men's Hoodie.webp",
  stock: 19,
  stores: [
    { name: "WinterWear" },
    { name: "CozyLook" }
  ]
},
{
  id: 66,
  name: "Women's Blazer",
  description: "Tailored fit with single button.",
  price: 89,
  category: "Fashion",
  image: "/Women's Blazer.webp",
  stock: 16,
  stores: [
    { name: "WorkChic" },
    { name: "FormalTouch" }
  ]
},
{
  id: 67,
  name: "Unisex Windbreaker",
  description: "Lightweight and waterproof.",
  price: 55,
  category: "Fashion",
  image: "/Unisex Windbreaker.webp",
  stock: 21,
  stores: [
    { name: "AllSeason" },
    { name: "StyleEdge" }
  ]
},
{
  id: 68,
  name: "Men's Cargo Pants",
  description: "Comfort fit with multiple pockets.",
  price: 49,
  category: "Fashion",
  image: "/Men's Cargo Pants.webp",
  stock: 18,
  stores: [
    { name: "StreetGear" },
    { name: "MenBasics" }
  ]
},
{
  id: 69,
  name: "Women's Knit Sweater",
  description: "Soft fabric, perfect for fall.",
  price: 45,
  category: "Fashion",
  image: "/Women's Knit Sweater.webp",
  stock: 23,
  stores: [
    { name: "WarmNest" },
    { name: "SweaterWorld" }
  ]
},
{
  id: 70,
  name: "Graphic Tee",
  description: "Trendy and comfortable.",
  price: 25,
  category: "Fashion",
  image: "/Graphic Tee.webp",
  stock: 30,
  stores: [
    { name: "PopStyle" },
    { name: "TeesExpress" }
  ]
},
{
  id: 71,
  name: "Nike Air Max",
  description: "Cushioned running shoes.",
  price: 129,
  category: "Fashion",
  image: "/Nike Air Max.webp",
  stock: 17,
  stores: [
    { name: "Nike Store" },
    { name: "Runner's Hub" }
  ]
},
{
  id: 72,
  name: "Adidas Ultraboost",
  description: "Responsive and lightweight sneakers.",
  price: 149,
  category: "Fashion",
  image: "/Adidas Ultraboost.webp",
  stock: 18,
  stores: [
    { name: "Adidas Official" },
    { name: "SneakerTown" }
  ]
},
{
  id: 73,
  name: "Vans Classic Slip-On",
  description: "Iconic checkerboard design.",
  price: 59,
  category: "Fashion",
  image: "/Vans Classic Slip-On.webp",
  stock: 15,
  stores: [
    { name: "Vans Shop" },
    { name: "SkateLife" }
  ]
},
{
  id: 74,
  name: "Puma Running Fashion",
  description: "Breathable and durable.",
  price: 89,
  category: "Fashion",
  image: "/Puma Running Fashion.webp",
  stock: 20,
  stores: [
    { name: "Puma Store" },
    { name: "FitFoot" }
  ]
},
{
  id: 75,
  name: "Timberland Boots",
  description: "Rugged outdoor boots.",
  price: 169,
  category: "Fashion",
  image: "/Timberland Boots.webp",
  stock: 12,
  stores: [
    { name: "Timberland Official" },
    { name: "BootBarn" }
  ]
},
{
  id: 76,
  name: "Heeled Sandals",
  description: "Elegant style for events.",
  price: 79,
  category: "Fashion",
  image: "/Heeled Sandals.webp",
  stock: 14,
  stores: [
    { name: "StepInStyle" },
    { name: "ChicWalk" }
  ]
},
{
  id: 77,
  name: "New Balance 574",
  description: "Retro sneakers with comfort.",
  price: 99,
  category: "Fashion",
  image: "/New Balance 574.webp",
  stock: 20,
  stores: [
    { name: "New Balance" },
    { name: "SneakPeak" }
  ]
},
{
  id: 78,
  name: "Converse Chuck Taylor",
  description: "Timeless high-top sneakers.",
  price: 65,
  category: "Fashion",
  image: "/Converse Chuck Taylor.webp",
  stock: 21,
  stores: [
    { name: "Converse" },
    { name: "ClassicKicks" }
  ]
},
{
  id: 79,
  name: "Men's Loafers",
  description: "Dressy yet casual shoes.",
  price: 89,
  category: "Fashion",
  image: "/Men's Loafers.webp",
  stock: 13,
  stores: [
    { name: "StepSharp" },
    { name: "StyleWalk" }
  ]
},
{
  id: 80,
  name: "Crocs Classic Clog",
  description: "Lightweight and water-friendly.",
  price: 45,
  category: "Fashion",
  image: "/Crocs Classic Clog.webp",
  stock: 24,
  stores: [
    { name: "Crocs Store" },
    { name: "ComfyFeet" }
  ]
},
{
  id: 81,
  name: "L'Oréal Moisturizer",
  description: "Hydrating day cream with SPF.",
  price: 29,
  category: "Beauty",
  image: "/L'Oréal Moisturizer.webp",
  stock: 22,
  stores: [
    { name: "L'Oréal Paris" },
    { name: "BeautyMart" }
  ]
},
{
  id: 82,
  name: "Maybelline Mascara",
  description: "Volume express waterproof mascara.",
  price: 12,
  category: "Beauty",
  image: "/Maybelline Mascara.webp",
  stock: 28,
  stores: [
    { name: "Maybelline" },
    { name: "GlamShop" }
  ]
},
{
  id: 83,
  name: "The Ordinary Niacinamide Serum",
  description: "Affordable skincare solution.",
  price: 15,
  category: "Beauty",
  image: "/The Ordinary Niacinamide Serum.webp",
  stock: 19,
  stores: [
    { name: "The Ordinary" },
    { name: "SkincareCo" }
  ]
},
{
  id: 84,
  name: "CeraVe Foaming Cleanser",
  description: "Gentle face wash for oily skin.",
  price: 13,
  category: "Beauty",
  image: "/CeraVe Foaming Cleanser.webp",
  stock: 25,
  stores: [
    { name: "CeraVe" },
    { name: "FaceFresh" }
  ]
},
{
  id: 85,
  name: "Neutrogena Sunscreen",
  description: "SPF 50 broad-spectrum protection.",
  price: 18,
  category: "Beauty",
  image: "/Neutrogena Sunscreen.webp",
  stock: 18,
  stores: [
    { name: "Neutrogena" },
    { name: "SunGuard" }
  ]
},
{
  id: 86,
  name: "Fenty Beauty Lip Gloss",
  description: "High-shine finish lip gloss.",
  price: 20,
  category: "Beauty",
  image: "/Fenty Beauty Lip Gloss.webp",
  stock: 20,
  stores: [
    { name: "Fenty Beauty" },
    { name: "GlossyGlam" }
  ]
},
{
  id: 87,
  name: "Garnier Micellar Water",
  description: "Makeup remover and cleanser.",
  price: 11,
  category: "Beauty",
  image: "/Garnier Micellar Water.webp",
  stock: 30,
  stores: [
    { name: "Garnier" },
    { name: "BeautyBasics" }
  ]
},
{
  id: 88,
  name: "Olaplex Hair Perfector",
  description: "Repair damaged hair.",
  price: 28,
  category: "Beauty",
  image: "/Olaplex Hair Perfector.webp",
  stock: 14,
  stores: [
    { name: "Olaplex" },
    { name: "HairCarePro" }
  ]
},
{
  id: 89,
  name: "NIVEA Body Lotion",
  description: "Smooth and nourishing formula.",
  price: 9,
  category: "Beauty",
  image: "/NIVEA Body Lotion.webp",
  stock: 26,
  stores: [
    { name: "NIVEA" },
    { name: "SkinSoft" }
  ]
},
{
  id: 90,
  name: "Real Techniques Brush Set",
  description: "Makeup brush essentials.",
  price: 25,
  category: "Beauty",
  image: "/Real Techniques Brush Set.webp",
  stock: 20,
  stores: [
    { name: "Real Techniques" },
    { name: "BeautyTools" }
  ]
},
{
  id: 91,
  name: "Atomic Habits",
  description: "Tiny changes, remarkable results – by James Clear.",
  price: 18,
  category: "Books",
  image: "/Atomic Habits.webp",
  stock: 21,
  stores: [
    { name: "BookNest" },
    { name: "ReadsOnline" }
  ]
},
{
  id: 92,
  name: "The Alchemist",
  description: "A journey of dreams and destiny – by Paulo Coelho.",
  price: 14,
  category: "Books",
  image: "/The Alchemist.webp",
  stock: 24,
  stores: [
    { name: "PageTurner" },
    { name: "ClassicReads" }
  ]
},
{
  id: 93,
  name: "Rich Dad Poor Dad",
  description: "Financial lessons and mindset – by Robert Kiyosaki.",
  price: 16,
  category: "Books",
  image: "/Rich Dad Poor Dad.webp",
  stock: 22,
  stores: [
    { name: "FinanceBooks" },
    { name: "ReadSmart" }
  ]
},
{
  id: 94,
  name: "The Subtle Art of Not Giving a F*ck",
  description: "Counterintuitive approach to life – by Mark Manson.",
  price: 17,
  category: "Books",
  image: "/105489093.webp",
  stock: 19,
  stores: [
    { name: "SelfHelpShelf" },
    { name: "ModernReads" }
  ]
},
{
  id: 95,
  name: "Deep Work",
  description: "Focus and productivity guide – by Cal Newport.",
  price: 19,
  category: "Books",
  image: "/Deep Work.webp",
  stock: 17,
  stores: [
    { name: "WorkSmart" },
    { name: "ProductiveReads" }
  ]
},
{
  id: 96,
  name: "Think and Grow Rich",
  description: "Timeless principles of wealth – by Napoleon Hill.",
  price: 15,
  category: "Books",
  image: "/Think and Grow Rich.webp",
  stock: 20,
  stores: [
    { name: "MotivationMart" },
    { name: "BookRise" }
  ]
},
{
  id: 97,
  name: "Sapiens",
  description: "A brief history of humankind – by Yuval Noah Harari.",
  price: 22,
  category: "Books",
  image: "/Sapiens.webp",
  stock: 16,
  stores: [
    { name: "HistoryShelf" },
    { name: "Bestsellers" }
  ]
},
{
  id: 98,
  name: "The 5 AM Club",
  description: "Morning habits of high achievers – by Robin Sharma.",
  price: 20,
  category: "Books",
  image: "/The 5 AM Club.webp",
  stock: 15,
  stores: [
    { name: "EarlyReads" },
    { name: "LifeBooks" }
  ]
},
{
  id: 99,
  name: "Can't Hurt Me",
  description: "Master your mind – by David Goggins.",
  price: 21,
  category: "Books",
  image: "/Can't Hurt Me.webp",
  stock: 13,
  stores: [
    { name: "MindPower" },
    { name: "ResilienceReads" }
  ]
},
{
  id: 100,
  name: "The Lean Startup",
  description: "Startup success principles – by Eric Ries.",
  price: 23,
  category: "Books",
  image: "/he Lean Startup.webp",
  stock: 18,
  stores: [
    { name: "StartupBooks" },
    { name: "BuildSmart" }
  ]
}
,
 {
  id: 101,
  name: "Electric Sport Car",
  description: "Self-driving electric car with futuristic dashboard.",
  price: 35000,
  category: "Cars",
  image: "/Electric Sport Car.webp",
  stock: 7,
  stores: [
    { name: "AutoHub" },
    { name: "FutureDrive" }
  ]
},
{
  id: 102,
  name: "Compact SUV",
  description: "Compact SUV with smart sensors and premium comfort.",
  price: 27000,
  category: "Cars",
  image: "/Compact SUV.webp",
  stock: 12,
  stores: [
    { name: "CityMotors" },
    { name: "AutoHub" }
  ]
},
{
  id: 103,
  name: "Luxury Sedan",
  description: "Luxury sedan with leather seats and voice control.",
  price: 45000,
  category: "Cars",
  image: "/Luxury Sedan.webp",
  stock: 6,
  stores: [
    { name: "PrestigeAuto" },
    { name: "DriveLux" }
  ]
},
{
  id: 104,
  name: "Convertible Coupe",
  description: "Sporty convertible perfect for summer rides.",
  price: 30000,
  category: "Cars",
  image: "/Convertible Coupe.webp",
  stock: 5,
  stores: [
    { name: "AutoHub" },
    { name: "Sunset Motors" }
  ]
},
{
  id: 105,
  name: "Electric Pickup",
  description: "Heavy-duty electric truck with large cargo bed.",
  price: 40000,
  category: "Cars",
  image: "/Electric Pickup.webp",
  stock: 9,
  stores: [
    { name: "TruckNation" },
    { name: "EcoDrive" }
  ]
},
{
  id: 106,
  name: "City Car",
  description: "Small electric car for city commuting.",
  price: 19000,
  category: "Cars",
  image: "/City Car.webp",
  stock: 15,
  stores: [
    { name: "MetroAuto" },
    { name: "GreenWheelz" }
  ]
},
{
  id: 107,
  name: "Off-Road Jeep",
  description: "All-terrain jeep for adventure and travel.",
  price: 37000,
  category: "Cars",
  image: "/Off-Road Jeep.webp",
  stock: 8,
  stores: [
    { name: "RuggedRides" },
    { name: "TrekAuto" }
  ]
},
{
  id: 108,
  name: "Hybrid Hatchback",
  description: "Fuel-efficient hybrid hatchback with smart dashboard.",
  price: 25000,
  category: "Cars",
  image: "/Hybrid Hatchback.webp",
  stock: 10,
  stores: [
    { name: "EcoDrive" },
    { name: "AutoWorld" }
  ]
},
{
  id: 109,
  name: "Luxury Electric SUV",
  description: "Premium SUV with self-driving and advanced tech.",
  price: 55000,
  category: "Cars",
  image: "/Luxury Electric SUV.webp",
  stock: 4,
  stores: [
    { name: "DriveLux" },
    { name: "FutureDrive" }
  ]
},
{
  id: 110,
  name: "Classic Vintage Car",
  description: "Restored vintage car with timeless elegance.",
  price: 60000,
  category: "Cars",
  image: "/Classic Vintage Car.webp",
  stock: 2,
  stores: [
    { name: "RetroMotors" },
    { name: "CollectorsGarage" }
  ]
},
{
  id: 111,
  name: "Luxury Diamond Ring",
  description: "Elegant diamond ring with a timeless design.",
  price: 299.99,
  category: "Jewelry",
  image: "/Luxury Diamond Ring.webp",
  stock: 25,
  stores: [
    { name: "Jewels & Co" },
    { name: "GemVault" }
  ]
},
{
  id: 112,
  name: "Gold Necklace",
  description: "24K gold necklace with intricate design.",
  price: 499.99,
  category: "Jewelry",
  image: "/Gold Necklace.webp",
  stock: 20,
  stores: [
    { name: "Goldsmiths" },
    { name: "ShinyThings" }
  ]
},
{
  id: 113,
  name: "Silver Bracelet",
  description: "Classic silver bracelet with modern twist.",
  price: 99.99,
  category: "Jewelry",
  image: "/ilver Bracelet.webp",
  stock: 30,
  stores: [
    { name: "SilverWave" },
    { name: "OrnaLux" }
  ]
},
{
  id: 114,
  name: "Pearl Earrings",
  description: "Elegant pearl earrings for any occasion.",
  price: 79.99,
  category: "Jewelry",
  image: "/Pearl Earrings.webp",
  stock: 22,
  stores: [
    { name: "GemVault" },
    { name: "PearlHouse" }
  ]
},
{
  id: 115,
  name: "Emerald Pendant",
  description: "Emerald gemstone pendant with silver chain.",
  price: 249.99,
  category: "Jewelry",
  image: "/Emerald Pendant.webp",
  stock: 12,
  stores: [
    { name: "Emerald Isle" },
    { name: "GemVault" }
  ]
},
{
  id: 116,
  name: "Diamond Stud Earrings",
  description: "Minimalist diamond studs for daily wear.",
  price: 199.99,
  category: "Jewelry",
  image: "/Diamond Stud Earrings.webp",
  stock: 18,
  stores: [
    { name: "Jewels & Co" },
    { name: "ShinyThings" }
  ]
},
{
  id: 117,
  name: "Rose Gold Bangle",
  description: "Trendy rose gold bangle with geometric design.",
  price: 89.99,
  category: "Jewelry",
  image: "/Rose Gold Bangle.webp",
  stock: 26,
  stores: [
    { name: "Rose & Shine" },
    { name: "OrnaLux" }
  ]
},
{
  id: 118,
  name: "Men's Signet Ring",
  description: "Bold and stylish silver signet ring.",
  price: 129.99,
  category: "Jewelry",
  image: "/Men's Signet Ring.webp",
  stock: 19,
  stores: [
    { name: "SignetStyle" },
    { name: "SilverWave" }
  ]
},
{
  id: 119,
  name: "Anklet with Charms",
  description: "Charming anklet with beads and metal charms.",
  price: 49.99,
  category: "Jewelry",
  image: "/Anklet with Charms.webp",
  stock: 21,
  stores: [
    { name: "CharmZone" },
    { name: "Jewels & Co" }
  ]
},
{
  id: 120,
  name: "Blue Sapphire Ring",
  description: "Sapphire gemstone ring in sterling silver.",
  price: 199.99,
  category: "Jewelry",
  image: "/Blue Sapphire Ring.webp",
  stock: 15,
  stores: [
    { name: "GemVault" },
    { name: "BlueStone" }
  ]
},
,
{
  id: 121,
  name: "Baseball Cap",
  description: "Classic cotton cap with adjustable strap.",
  price: 19.99,
  category: "Hats",
  image: "/Baseball Cap.webp",
  stock: 30,
  stores: [
    { name: "CapCorner" },
    { name: "HatWorld" }
  ]
},
{
  id: 122,
  name: "Beanie",
  description: "Warm knitted beanie for winter.",
  price: 14.99,
  category: "Hats",
  image: "/Beanie.webp",
  stock: 25,
  stores: [
    { name: "WinterWear" },
    { name: "HeadWarm" }
  ]
},
{
  id: 123,
  name: "Bucket Hat",
  description: "Trendy bucket hat with wide brim.",
  price: 22.99,
  category: "Hats",
  image: "/Bucket Hat.webp",
  stock: 18,
  stores: [
    { name: "SunnyCaps" },
    { name: "TrendHead" }
  ]
},
{
  id: 124,
  name: "Fedora",
  description: "Stylish fedora for formal wear.",
  price: 35.99,
  category: "Hats",
  image: "/Fedora.webp",
  stock: 12,
  stores: [
    { name: "FormalHeads" },
    { name: "HatElegance" }
  ]
},
{
  id: 125,
  name: "Snapback Hat",
  description: "Street-style snapback hat.",
  price: 18.99,
  category: "Hats",
  image: "/Snapback Hat.webp",
  stock: 20,
  stores: [
    { name: "UrbanCaps" },
    { name: "StreetWear" }
  ]
},
{
  id: 126,
  name: "Panama Hat",
  description: "Lightweight Panama hat for sunny days.",
  price: 29.99,
  category: "Hats",
  image: "/Panama Hat.webp",
  stock: 16,
  stores: [
    { name: "TropiStyle" },
    { name: "SunHeadgear" }
  ]
},
{
  id: 127,
  name: "Beret",
  description: "French‑style wool beret.",
  price: 24.99,
  category: "Hats",
  image: "/French‑style wool beret.webp",
  stock: 14,
  stores: [
    { name: "ParisChic" },
    { name: "HatGlam" }
  ]
},
{
  id: 128,
  name: "Flat Cap",
  description: "Vintage flat cap with tweed design.",
  price: 26.99,
  category: "Hats",
  image: "/Flat Cap.webp",
  stock: 18,
  stores: [
    { name: "ClassicCaps" },
    { name: "TweedHeads" }
  ]
},
{
  id: 129,
  name: "Trucker Hat",
  description: "Breathable mesh trucker hat.",
  price: 15.99,
  category: "Hats",
  image: "/Trucker Hat.webp",
  stock: 22,
  stores: [
    { name: "RoadCaps" },
    { name: "MeshStyle" }
  ]
},
{
  id: 130,
  name: "Cowboy Hat",
  description: "Western cowboy hat with wide brim.",
  price: 39.99,
  category: "Hats",
  image: "/Cowboy Hat.webp",
  stock: 10,
  stores: [
    { name: "WesternWear" },
    { name: "HatBarn" }
  ]
},
{
  id: 131,
  name: "Leather Handbag",
  description: "Elegant leather handbag with gold accents.",
  price: 89.99,
  category: "Bags",
  image: "/Leather Handbag.webp",
  stock: 24,
  stores: [
    { name: "LeatherLux" },
    { name: "BagBoutique" }
  ]
},
{
  id: 132,
  name: "Backpack",
  description: "Multi‑compartment travel backpack.",
  price: 59.99,
  category: "Bags",
  image: "/Backpack.webp",
  stock: 30,
  stores: [
    { name: "TravelGear" },
    { name: "PackPro" }
  ]
},
{
  id: 133,
  name: "Messenger Bag",
  description: "Casual messenger bag with flap cover.",
  price: 49.99,
  category: "Bags",
  image: "/Messenger Bag.webp",
  stock: 20,
  stores: [
    { name: "UrbanCarry" },
    { name: "BagZone" }
  ]
},
{
  id: 134,
  name: "Clutch Purse",
  description: "Chic clutch purse for evening events.",
  price: 39.99,
  category: "Bags",
  image: "/Clutch Purse.webp",
  stock: 18,
  stores: [
    { name: "EveningWear" },
    { name: "ChicPurse" }
  ]
},
{
  id: 135,
  name: "Duffel Bag",
  description: "Spacious duffel for gym or travel.",
  price: 69.99,
  category: "Bags",
  image: "/Duffel Bag.webp",
  stock: 22,
  stores: [
    { name: "SportCarry" },
    { name: "TravelPack" }
  ]
},
{
  id: 136,
  name: "Tote Bag",
  description: "Large cotton tote with prints.",
  price: 29.99,
  category: "Bags",
  image: "/Tote Bag.webp",
  stock: 28,
  stores: [
    { name: "PrintTotes" },
    { name: "EcoCarry" }
  ]
},
{
  id: 137,
  name: "Crossbody Bag",
  description: "Sleek crossbody for daily essentials.",
  price: 34.99,
  category: "Bags",
  image: "/Crossbody Bag.webp",
  stock: 20,
  stores: [
    { name: "EverydayBag" },
    { name: "CityCarry" }
  ]
},
{
  id: 138,
  name: "Laptop Bag",
  description: "Protective laptop bag with padding.",
  price: 44.99,
  category: "Bags",
  image: "/Laptop Bag.webp",
  stock: 25,
  stores: [
    { name: "TechCarry" },
    { name: "SafePack" }
  ]
},
{
  id: 139,
  name: "Shoulder Bag",
  description: "Classic shoulder bag with zipper.",
  price: 42.99,
  category: "Bags",
  image: "/Shoulder Bag.webp",
  stock: 19,
  stores: [
    { name: "ClassicCarry" },
    { name: "BagStyle" }
  ]
},
{
  id: 140,
  name: "Drawstring Bag",
  description: "Lightweight drawstring for sport gear.",
  price: 19.99,
  category: "Bags",
  image: "/Drawstring Bag.webp",
  stock: 27,
  stores: [
    { name: "SportBag" },
    { name: "GymGear" }
  ]
},
{
  id: 141,
  name: "Smart Refrigerator",
  description: "Wi‑Fi enabled fridge with touch screen.",
  price: 999.99,
  category: "Home Appliances",
  image: "/Smart Refrigerator.webp",
  stock: 8,
  stores: [
    { name: "HomeTech" },
    { name: "ApplianceKing" }
  ]
},
{
  id: 142,
  name: "Microwave Oven",
  description: "900W microwave with grill function.",
  price: 149.99,
  category: "Home Appliances",
  image: "/Microwave Oven.webp",
  stock: 15,
  stores: [
    { name: "KitchenPro" },
    { name: "ApplianceKing" }
  ]
},
{
  id: 143,
  name: "Electric Kettle",
  description: "Fast‑boil stainless kettle.",
  price: 49.99,
  category: "Home Appliances",
  image: "/Electric Kettle.webp",
  stock: 30,
  stores: [
    { name: "KitchenBasics" },
    { name: "HomeTech" }
  ]
},
{
  id: 144,
  name: "Blender",
  description: "High‑speed blender for smoothies.",
  price: 89.99,
  category: "Home Appliances",
  image: "/Blender.webp",
  stock: 18,
  stores: [
    { name: "SmoothieSpot" },
    { name: "KitchenPro" }
  ]
},
{
  id: 145,
  name: "Air Fryer",
  description: "Oil‑free digital air fryer.",
  price: 119.99,
  category: "Home Appliances",
  image: "/Air Fryer.webp",
  stock: 20,
  stores: [
    { name: "KitchenTech" },
    { name: "ApplianceKing" }
  ]
},
{
  id: 146,
  name: "Washing Machine",
  description: "Top‑load automatic washer.",
  price: 499.99,
  category: "Home Appliances",
  image: "/Washing Machine.webp",
  stock: 9,
  stores: [
    { name: "CleanHome" },
    { name: "ApplianceKing" }
  ]
},
{
  id: 147,
  name: "Vacuum Cleaner",
  description: "Cordless vacuum with HEPA filter.",
  price: 199.99,
  category: "Home Appliances",
  image: "/Vacuum Cleaner.webp",
  stock: 17,
  stores: [
    { name: "CleanHome" },
    { name: "HomeTech" }
  ]
},
{
  id: 148,
  name: "Toaster",
  description: "2‑slice electric toaster.",
  price: 29.99,
  category: "Home Appliances",
  image: "/Toaster.webp",
  stock: 25,
  stores: [
    { name: "KitchenBasics" },
    { name: "HomeTech" }
  ]
},
{
  id: 149,
  name: "Air Conditioner",
  description: "Split AC with energy‑saving mode.",
  price: 399.99,
  category: "Home Appliances",
  image: "/Air Conditioner.webp",
  stock: 11,
  stores: [
    { name: "CoolAir" },
    { name: "ApplianceKing" }
  ]
},
{
  id: 151,
  name: "Modern Sofa",
  category: "Furniture",
  description: "3-seater comfy fabric sofa.",
  price: 599.99,
  image: "/Modern Sofa.webp",
  stock: 10,
  stores: [
    { name: "FurniWorld" },
    { name: "CozyLiving" }
  ]
},
{
  id: 152,
  name: "Dining Table Set",
  category: "Furniture",
  description: "Wooden table with 4 chairs.",
  price: 299.99,
  image: "/Dining Table Set.webp",
  stock: 12,
  stores: [
    { name: "FurniWorld" },
    { name: "DecoMart" }
  ]
},
{
  id: 153,
  name: "Office Chair",
  category: "Furniture",
  description: "Ergonomic chair with armrest.",
  price: 149.99,
  image: "/Office Chair.webp",
  stock: 25,
  stores: [
    { name: "OfficeGear" },
    { name: "FurniWorld" }
  ]
},
{
  id: 154,
  name: "TV Stand",
  category: "Furniture",
  description: "Compact TV stand with drawers.",
  price: 109.99,
  image: "/TV Stand.webp",
  stock: 18,
  stores: [
    { name: "DecoMart" },
    { name: "CozyLiving" }
  ]
},
{
  id: 155,
  name: "Bookshelf",
  category: "Furniture",
  description: "5-tier wooden bookshelf.",
  price: 89.99,
  image: "/Bookshelf.webp",
  stock: 20,
  stores: [
    { name: "ReadSpace" },
    { name: "FurniWorld" }
  ]
},
{
  id: 156,
  name: "Wardrobe Closet",
  category: "Furniture",
  description: "Double-door wardrobe with mirror.",
  price: 399.99,
  image: "/Wardrobe Closet.webp",
  stock: 9,
  stores: [
    { name: "CozyLiving" },
    { name: "UrbanFurnish" }
  ]
},
{
  id: 157,
  name: "Coffee Table",
  category: "Furniture",
  description: "Tempered glass coffee table.",
  price: 119.99,
  image: "/Coffee Table.webp",
  stock: 17,
  stores: [
    { name: "DecoMart" },
    { name: "FurniWorld" }
  ]
},
{
  id: 158,
  name: "Bed Frame",
  category: "Furniture",
  description: "Queen size bed frame.",
  price: 349.99,
  image: "/Bed Frame.webp",
  stock: 14,
  stores: [
    { name: "CozyLiving" },
    { name: "SleepZone" }
  ]
},
{
  id: 159,
  name: "Recliner Chair",
  category: "Furniture",
  description: "Adjustable reclining chair.",
  price: 199.99,
  image: "/Recliner Chair.webp",
  stock: 11,
  stores: [
    { name: "FurniWorld" },
    { name: "RelaxHome" }
  ]
},
{
  id: 160,
  name: "Shoe Rack",
  category: "Furniture",
  description: "Multi-tier wooden shoe rack.",
  price: 69.99,
  image: "/Shoe Rack.webp",
  stock: 22,
  stores: [
    { name: "DecoMart" },
    { name: "HomeEase" }
  ]
},
{
  id: 161,
  name: "Smart Baby Monitor",
  category: "Baby Products",
  description: "Track sleep, breathing, and temperature in real time.",
  price: 89.99,
  image: "/Smart Baby Monitor.webp",
  stock: 30,
  stores: [
    { name: "BabyCare" },
    { name: "TechTots" }
  ]
},
{
  id: 162,
  name: "Ergonomic Baby Stroller",
  category: "Baby Products",
  description: "Foldable stroller with smooth ride and storage.",
  price: 149.99,
  image: "/Ergonomic Baby Stroller.webp",
  stock: 20,
  stores: [
    { name: "BabyCare" },
    { name: "LittleSteps" }
  ]
},
{
  id: 163,
  name: "Organic Baby Diapers",
  category: "Baby Products",
  description: "Eco-friendly and ultra-absorbent for sensitive skin.",
  price: 29.99,
  image: "/Organic Baby Diapers.webp",
  stock: 50,
  stores: [
    { name: "EcoBabies" },
    { name: "BabyCare" }
  ]
},
{
  id: 164,
  name: "Smart Bottle Warmer",
  category: "Baby Products",
  description: "Auto temperature control for feeding bottles.",
  price: 49.99,
  image: "/Smart Bottle Warmer.webp",
  stock: 25,
  stores: [
    { name: "FeediTech" },
    { name: "TechTots" }
  ]
},
{
  id: 165,
  name: "Baby Swing Chair",
  category: "Baby Products",
  description: "Soothing swing chair with music and vibration.",
  price: 129.99,
  image: "/Baby Swing Chair.webp",
  stock: 18,
  stores: [
    { name: "BabyCare" },
    { name: "LittleSteps" }
  ]
},
{
  id: 166,
  name: "Convertible Crib",
  category: "Baby Products",
  description: "Modern crib that converts into toddler bed.",
  price: 249.99,
  image: "/Convertible Crib.webp",
  stock: 14,
  stores: [
    { name: "SleepyTots" },
    { name: "BabyCare" }
  ]
},
{
  id: 167,
  name: "Smart Pacifier",
  category: "Baby Products",
  description: "Tracks baby temperature and sleep.",
  price: 19.99,
  image: "/Smart Pacifier.webp",
  stock: 40,
  stores: [
    { name: "TechTots" },
    { name: "HealthBabies" }
  ]
},
{
  id: 168,
  name: "Infant Car Seat",
  category: "Baby Products",
  description: "Safe and comfy car seat for newborns.",
  price: 99.99,
  image: "/Infant Car Seat.webp",
  stock: 22,
  stores: [
    { name: "BabyTravel" },
    { name: "LittleSteps" }
  ]
},
{
  id: 169,
  name: "Soft Baby Blanket",
  category: "Baby Products",
  description: "Hypoallergenic and breathable baby blanket.",
  price: 24.99,
  image: "/Soft Baby Blanket.webp",
  stock: 30,
  stores: [
    { name: "CozyTots" },
    { name: "BabyCare" }
  ]
},
{
  id: 170,
  name: "Baby Feeding Set",
  category: "Baby Products",
  description: "Silicone bowls, spoon, bibs, and cup set.",
  price: 39.99,
  image: "/Baby Feeding Set.webp",
  stock: 28,
  stores: [
    { name: "FeediTech" },
    { name: "EcoBabies" }
  ]
}
,
{
  id: 171,
  name: "Smart Door Lock Pro",
  description: "Fingerprint-enabled smart lock for home security.",
  price: 299,
  category: "Home Appliances",
  image: "/smart-door-lock.webp",
  stock: 16,
  stores: [
    { name: "SecureTech" },
    { name: "Amazon" }
  ]
},
{
  id: 172,
  name: "Luxury King Bed",
  description: "Spacious bed with memory foam and smart adjust features.",
  price: 1800,
  category: "Furniture",
  image: "/luxury-king-bed.webp",
  stock: 6,
  stores: [
    { name: "FurniWorld" },
    { name: "Royal Home" }
  ]
},
{
  id: 173,
  name: "Baby Stroller Max",
  description: "Compact and foldable stroller with shock-absorbing wheels.",
  price: 230,
  category: "Baby Products",
  image: "/baby-stroller-max.webp",
  stock: 22,
  stores: [
    { name: "BabyCare" },
    { name: "Mother's Love" }
  ]
},
{
  id: 174,
  name: "Adjustable Dumbbells Set",
  description: "Space-saving dumbbells for home workouts.",
  price: 310,
  category: "Fitness",
  image: "/adjustable-dumbbells.webp",
  stock: 18,
  stores: [
    { name: "FitStore" },
    { name: "PowerGym" }
  ]
},
{
  id: 175,
  name: "Organic Grocery Box",
  description: "Monthly delivery of fresh organic vegetables and fruits.",
  price: 120,
  category: "Groceries",
  image: "/organic-grocery-box.webp",
  stock: 40,
  stores: [
    { name: "Nature Basket" },
    { name: "GreenMart" }
  ]
},
{
  id: 176,
  name: "Digital Wall Art",
  description: "Animated LED art for modern interior decor.",
  price: 275,
  category: "Art & Decor",
  image: "/digital-wall-art.webp",
  stock: 9,
  stores: [
    { name: "Artify" },
    { name: "NeoDecor" }
  ]
},
{
  id: 177,
  name: "Ultra HD 85-inch TV",
  description: "Massive 8K resolution smart TV with cinematic sound.",
  price: 3799,
  category: "TVs",
  image: "/ultra-hd-85in-tv.webp",
  stock: 4,
  stores: [
    { name: "ElectroHub" },
    { name: "TechLand" }
  ]
},
{
  id: 178,
  name: "Ergonomic Recliner Chair",
  description: "Fully adjustable recliner with heating and massage.",
  price: 799,
  category: "Furniture",
  image: "/ergonomic-recliner-chair.webp",
  stock: 10,
  stores: [
    { name: "HomeZone" },
    { name: "ComfortSpace" }
  ]
},
{
  id: 179,
  name: "Convertible Baby Crib",
  description: "Crib that transforms into a toddler bed.",
  price: 349,
  category: "Baby Products",
  image: "/convertible-baby-crib.webp",
  stock: 13,
  stores: [
    { name: "BabyDream" },
    { name: "Care&Cradle" }
  ]
},
{
  id: 180,
  name: "Smart Indoor Bike",
  description: "Interactive cycling with real-time tracking and classes.",
  price: 1150,
  category: "Fitness",
  image: "/smart-indoor-bike.webp",
  stock: 7,
  stores: [
    { name: "CycloTech" },
    { name: "SpinFit" }
  ]
},
{
  id: 181,
  name: "Family Grocery Combo",
  description: "All-in-one grocery kit for a week's meals.",
  price: 90,
  category: "Groceries",
  image: "/family-grocery-combo.webp",
  stock: 50,
  stores: [
    { name: "QuickBuy" },
    { name: "MartFresh" }
  ]
},
{
  id: 182,
  name: "Framed Abstract Canvas",
  description: "Large-sized abstract painting for modern homes.",
  price: 160,
  category: "Art & Decor",
  image: "/framed-abstract-canvas.webp",
  stock: 11,
  stores: [
    { name: "CanvasCraft" },
    { name: "Urban Walls" }
  ]
},
{
  id: 183,
  name: "Mini 32-inch Smart TV",
  description: "Compact smart TV for small rooms and kitchens.",
  price: 280,
  category: "TVs",
  image: "/mini-32-smart-tv.webp",
  stock: 23,
  stores: [
    { name: "ElectroMart" },
    { name: "GadgetPlace" }
  ]
},
{
  id: 184,
  name: "Wall Mounted Folding Desk",
  description: "Space-saving work desk perfect for small rooms.",
  price: 190,
  category: "Furniture",
  image: "/wall-mounted-desk.webp",
  stock: 15,
  stores: [
    { name: "SmartFurnish" },
    { name: "WorkNest" }
  ]
},
{
  id: 185,
  name: "Baby Monitoring Camera",
  description: "HD camera with night vision and 2-way audio.",
  price: 140,
  category: "Baby Products",
  image: "/baby-monitoring-camera.webp",
  stock: 20,
  stores: [
    { name: "BabyWatch" },
    { name: "GuardianCare" }
  ]
},
{
  id: 186,
  name: "Resistance Band Set",
  description: "5-level resistance bands for full-body workouts.",
  price: 75,
  category: "Fitness",
  image: "/resistance-band-set.webp",
  stock: 30,
  stores: [
    { name: "PowerStretch" },
    { name: "TrainWell" }
  ]
},
{
  id: 187,
  name: "QuickCook Vegetable Pack",
  description: "Pre-chopped and packaged vegetables for quick meals.",
  price: 35,
  category: "Groceries",
  image: "/quickcook-vegetables.webp",
  stock: 35,
  stores: [
    { name: "VegEase" },
    { name: "FastFresh" }
  ]
},
{
  id: 188,
  name: "LED Light Sculpture",
  description: "Modern sculpture with adjustable LED colors.",
  price: 220,
  category: "Art & Decor",
  image: "/led-light-sculpture.webp",
  stock: 12,
  stores: [
    { name: "Lumina" },
    { name: "GlowSpace" }
  ]
},
{
  id: 189,
  name: "Quantum OLED 65-inch TV",
  description: "Ultra-thin smart TV with Dolby Atmos sound.",
  price: 2899,
  category: "TVs",
  image: "/quantum-oled-tv.webp",
  stock: 8,
  stores: [
    { name: "VisionTech" },
    { name: "UltraTV" }
  ]
},
{
  id: 190,
  name: "Convertible Study Cabinet",
  description: "Cabinet that unfolds into a desk and shelves.",
  price: 410,
  category: "Furniture",
  image: "/convertible-study-cabinet.webp",
  stock: 9,
  stores: [
    { name: "FurniSmart" },
    { name: "BookNest" }
  ]
},
{
  id: 191,
  name: "Baby Health Kit",
  description: "Complete grooming and health kit for infants.",
  price: 85,
  category: "Baby Products",
  image: "/baby-health-kit.webp",
  stock: 18,
  stores: [
    { name: "CareFirst" },
    { name: "BabyBasics" }
  ]
},
{
  id: 192,
  name: "Vibration Plate Exercise Machine",
  description: "Enhance workouts with high-frequency vibrations.",
  price: 360,
  category: "Fitness",
  image: "/vibration-plate-machine.webp",
  stock: 10,
  stores: [
    { name: "FitXtreme" },
    { name: "CoreVibe" }
  ]
},
{
  id: 193,
  name: "All-in-One Pantry Box",
  description: "Dry food essentials for monthly groceries.",
  price: 99,
  category: "Groceries",
  image: "/all-in-one-pantry-box.webp",
  stock: 38,
  stores: [
    { name: "PantryGo" },
    { name: "FoodNest" }
  ]
},
{
  id: 194,
  name: "Geometric Wall Mirror",
  description: "Stylish mirror for bedrooms or living areas.",
  price: 145,
  category: "Art & Decor",
  image: "/geometric-wall-mirror.webp",
  stock: 14,
  stores: [
    { name: "DecorGrid" },
    { name: "MirrorHaus" }
  ]
},
{
  id: 195,
  name: "Frameless 55-inch 4K TV",
  description: "Borderless display with smart OS and vivid color.",
  price: 1250,
  category: "TVs",
  image: "/frameless-4k-tv.webp",
  stock: 5,
  stores: [
    { name: "TechWave" },
    { name: "Digitron" }
  ]
},
{
  id: 196,
  name: "L-Shaped Office Desk",
  description: "Modern workstation with cable management system.",
  price: 525,
  category: "Furniture",
  image: "/l-shaped-desk.webp",
  stock: 6,
  stores: [
    { name: "Workspace360" },
    { name: "DeskFlow" }
  ]
},
{
  id: 197,
  name: "Multi-Stage Baby Walker",
  description: "Adjustable walker with music and light.",
  price: 115,
  category: "Baby Products",
  image: "/multi-stage-baby-walker.webp",
  stock: 17,
  stores: [
    { name: "LittleSteps" },
    { name: "ToddleTrek" }
  ]
},
{
  id: 198,
  name: "Heavy Duty Gym Bench",
  description: "Durable bench press station with incline adjustment.",
  price: 650,
  category: "Fitness",
  image: "/heavy-duty-gym-bench.webp",
  stock: 8,
  stores: [
    { name: "IronZone" },
    { name: "BenchPro" }
  ]
},
{
  id: 199,
  name: "Family Value Grocery Set",
  description: "Bulk grocery essentials for a family of four.",
  price: 155,
  category: "Groceries",
  image: "/family-value-grocery-set.webp",
  stock: 44,
  stores: [
    { name: "FamilyMart" },
    { name: "HomeGrocer" }
  ]
},
{
  id: 200,
  name: "Abstract 3D Wall Panel",
  description: "Textured decorative wall panel for modern homes.",
  price: 310,
  category: "Art & Decor",
  image: "/abstract-3d-wall-panel.webp",
  stock: 10,
  stores: [
    { name: "DecoArts" },
    { name: "StyleWalls" }
  ]
}
,
{
  id: 201,
  name: "Hydrating Face Serum",
  category: "Skincare",
  description: "Nourishing serum for smooth, radiant skin.",
  price: 25.99,
  image: "/serum.avif"
},
{
  id: 202,
  name: "Revitalizing Night Cream",
  category: "Skincare",
  description: "Deeply moisturizes and rejuvenates overnight.",
  price: 30.49,
  image: "/nightcream.avif"
},
{
  id: 203,
  name: "Anti-Frizz Hair Serum",
  category: "Haircare",
  description: "Smooths and strengthens frizzy hair.",
  price: 18.99,
  image: "/hairserum.avif"
},
{
  id: 204,
  name: "Matte Liquid Lipstick",
  category: "Makeup",
  description: "Long-lasting, smudge-proof lip color.",
  price: 9.99,
  image: "/lipstick.avif"
},
{
  id: 205,
  name: "Eau de Parfum Spray",
  category: "Fragrances",
  description: "Elegant floral fragrance for women.",
  price: 45.00,
  image: "/perfume.avif"
},
{
  id: 206,
  name: "Men’s Beard Grooming Kit",
  category: "Grooming Kits",
  description: "Includes trimmer, oil, and comb.",
  price: 39.95,
  image: "/beardkit.avif"
},
{
  id: 207,
  name: "Hair Growth Shampoo",
  category: "Haircare",
  description: "Stimulates roots and prevents hair fall.",
  price: 14.50,
  image: "/shampoo.avif"
},
{
  id: 208,
  name: "Nail Polish Set",
  category: "Makeup",
  description: "Includes 6 glossy colors.",
  price: 12.99,
  image: "/nailpolish.avif"
},
{
  id: 209,
  name: "Organic Body Lotion",
  category: "Skincare",
  description: "Non-greasy formula with essential oils.",
  price: 11.95,
  image: "/bodylotion.avif"
},
{
  id: 210,
  name: "Facial Cleanser Brush",
  category: "Skincare",
  description: "Deep pore cleansing brush with soft bristles.",
  price: 16.75,
  image: "/facialbrush.avif"
},
{
  id: 211,
  name: "Ultra-Soft Baby Diapers (40pcs)",
  category: "Diapers & Wipes",
  description: "Hypoallergenic diapers for extra comfort.",
  price: 14.99,
  image: "/diapers.avif"
},
{
  id: 212,
  name: "Organic Baby Wipes (100pcs)",
  category: "Diapers & Wipes",
  description: "Gentle, fragrance-free baby wipes.",
  price: 5.99,
  image: "/babywipes.avif"
},
{
  id: 213,
  name: "Cotton Baby Romper Set",
  category: "Baby Clothing",
  description: "Includes 3 colorful soft rompers.",
  price: 21.49,
  image: "/romperset.avif"
},
{
  id: 214,
  name: "Baby Feeding Bottle (BPA-Free)",
  category: "Feeding Bottles",
  description: "Leak-proof bottle with anti-colic valve.",
  price: 7.25,
  image: "/feedingbottle.avif"
},
{
  id: 215,
  name: "Soft Plush Teddy Toy",
  category: "Baby Toys",
  description: "Cuddly teddy bear with safe stitching.",
  price: 12.99,
  image: "/teddybear.avif"
},
{
  id: 216,
  name: "Colorful Rattle Toy Set",
  category: "Baby Toys",
  description: "Safe & fun rattles for early play.",
  price: 8.49,
  image: "/rattleset.avif"
},
{
  id: 217,
  name: "Maternity Nursing Bra Pack",
  category: "Maternity Wear",
  description: "Adjustable, breathable nursing bras (2pcs).",
  price: 19.99,
  image: "/nursingbra.avif"
},
{
  id: 218,
  name: "Infant Swaddle Blanket Set",
  category: "Baby Clothing",
  description: "Ultra-soft cotton swaddle wraps.",
  price: 17.50,
  image: "/swaddleset.avif"
},
{
  id: 219,
  name: "Silicone Teething Ring",
  category: "Baby Toys",
  description: "Soothes sore gums, easy to grip.",
  price: 6.99,
  image: "/teethingring.avif"
},
{
  id: 220,
  name: "Adjustable Baby Bibs (5pcs)",
  category: "Baby Clothing",
  description: "Waterproof bibs with snap buttons.",
  price: 9.99,
  image: "/babybibs.avif"
},
{
  id: 221,
  name: "Cordless Electric Drill Set",
  category: "Power Tools",
  description: "18V rechargeable drill with accessories.",
  price: 79.99,
  image: "/electricdrill.avif"
},
{
  id: 222,
  name: "Angle Grinder 1000W",
  category: "Power Tools",
  description: "Powerful grinder for cutting and polishing.",
  price: 64.50,
  image: "/anglegrinder.avif"
},
{
  id: 223,
  name: "Precision Screwdriver Kit (32-in-1)",
  category: "Screwdrivers & Wrenches",
  description: "Compact set for electronics and gadgets.",
  price: 19.95,
  image: "/screwdriverkit.avif"
},
{
  id: 224,
  name: "Heavy-Duty Wrench Set (10pcs)",
  category: "Screwdrivers & Wrenches",
  description: "Durable wrench set in various sizes.",
  price: 29.99,
  image: "/wrenchset.avif"
},
{
  id: 225,
  name: "Industrial Safety Helmet",
  category: "Safety Gear",
  description: "Impact-resistant helmet with adjustable strap.",
  price: 15.00,
  image: "/safetyhelmet.avif"
},
{
  id: 226,
  name: "Anti-Slip Work Gloves",
  category: "Safety Gear",
  description: "Comfortable gloves with excellent grip.",
  price: 7.49,
  image: "/workgloves.avif"
},
{
  id: 227,
  name: "PVC Pipe Cutter Tool",
  category: "Plumbing Tools",
  description: "Sharp and efficient cutter for pipes.",
  price: 11.99,
  image: "/pipecutter.avif"
},
{
  id: 228,
  name: "Multi-Function Plumber Wrench",
  category: "Plumbing Tools",
  description: "Strong adjustable wrench for plumbing jobs.",
  price: 13.25,
  image: "/plumberwrench.avif"
},
{
  id: 229,
  name: "Wall Paint Roller Kit",
  category: "Paints & Accessories",
  description: "Includes roller, tray, and brush set.",
  price: 14.99,
  image: "/paintroller.avif"
},
{
  id: 230,
  name: "Acrylic Wall Paint - 5L",
  category: "Paints & Accessories",
  description: "Smooth matte finish, weather-resistant.",
  price: 24.99,
  image: "/wallpaint.avif"
},
{
  id: 231,
  name: "Non-Stick Cookware Set (10pcs)",
  category: "Cookware Sets",
  description: "Durable non-stick pots and pans with glass lids.",
  price: 99.99,
  image: "/cookwareset.avif"
},
{
  id: 232,
  name: "Stainless Steel Blender - 800W",
  category: "Blenders",
  description: "Powerful blender for smoothies, soups, and sauces.",
  price: 45.50,
  image: "/blender.avif"
},
{
  id: 233,
  name: "Ceramic Dinner Plate Set (6pcs)",
  category: "Plates & Utensils",
  description: "Microwave-safe ceramic plates with modern design.",
  price: 34.99,
  image: "/plateset.avif"
},
{
  id: 234,
  name: "Stainless Steel Cutlery Set (24pcs)",
  category: "Plates & Utensils",
  description: "Elegant silverware for everyday use.",
  price: 29.95,
  image: "/cutleryset.avif"
},
{
  id: 235,
  name: "Automatic Coffee Maker - 12 Cup",
  category: "Coffee Makers",
  description: "Programmable machine with reusable filter.",
  price: 59.99,
  image: "/coffeemaker.avif"
},
{
  id: 236,
  name: "Espresso Machine with Frother",
  category: "Coffee Makers",
  description: "Barista-style espresso at home.",
  price: 139.00,
  image: "/espressomachine.avif"
},
{
  id: 237,
  name: "Plastic Food Storage Containers (20pcs)",
  category: "Food Storage Containers",
  description: "Microwave-safe and BPA-free.",
  price: 25.00,
  image: "/foodcontainers.avif"
},
{
  id: 238,
  name: "Glass Meal Prep Containers (8pcs)",
  category: "Food Storage Containers",
  description: "Leakproof lids and stackable design.",
  price: 39.95,
  image: "/glasscontainers.avif"
},
{
  id: 239,
  name: "Kitchen Knife Set with Wooden Block",
  category: "Cookware Sets",
  description: "Professional-grade knives with ergonomic handles.",
  price: 49.99,
  image: "/knifeset.avif"
},
{
  id: 240,
  name: "Electric Food Chopper 400W",
  category: "Blenders",
  description: "Compact and powerful for fast food prep.",
  price: 27.99,
  image: "/foodchopper.avif"
},
{
  id: 241,
  name: "PlayStation 5 Console",
  category: "Gaming Consoles",
  description: "Next-gen console with ultra-fast load times.",
  price: 499.99,
  image: "/ps5.avif"
},
{
  id: 242,
  name: "Xbox Series X",
  category: "Gaming Consoles",
  description: "Powerful gaming console for immersive gameplay.",
  price: 479.99,
  image: "/xbox.avif"
},
{
  id: 243,
  name: "Gaming Chair with Lumbar Support",
  category: "Gaming Chairs",
  description: "Ergonomic chair designed for long gaming sessions.",
  price: 179.00,
  image: "/gamingchair.avif"
},
{
  id: 244,
  name: "Virtual Reality Headset Pro",
  category: "VR Headsets",
  description: "Immersive VR experience with HD visuals.",
  price: 299.99,
  image: "/vrheadset.avif"
},
{
  id: 245,
  name: "Wireless Game Controller",
  category: "Game Controllers",
  description: "Responsive and compatible with multiple platforms.",
  price: 59.99,
  image: "/gamecontroller.avif"
},
{
  id: 246,
  name: "Nintendo Switch OLED Model",
  category: "Gaming Consoles",
  description: "Versatile gaming on-the-go or docked.",
  price: 349.00,
  image: "/switch.avif"
},
{
  id: 247,
  name: "Gaming Desk with LED Lights",
  category: "Gaming Chairs",
  description: "Spacious desk with cable management and RGB glow.",
  price: 139.95,
  image: "/gamingdesk.avif"
},
{
  id: 248,
  name: "Top Rated Action Game 2025",
  category: "Video Games",
  description: "Adrenaline-pumping storyline and multiplayer mode.",
  price: 69.99,
  image: "/videogame1.avif"
},
{
  id: 249,
  name: "Multiplayer Shooter Game Bundle",
  category: "Video Games",
  description: "Includes 3 high-rated FPS games.",
  price: 89.50,
  image: "/videogame2.avif"
},
{
  id: 250,
  name: "360° Motion VR Treadmill",
  category: "VR Headsets",
  description: "Walk and run in VR like never before.",
  price: 1299.99,
  image: "/vrtreadmill.avif"
},
{
  id: 251,
  name: "Bestselling Fiction Novel",
  category: "Books",
  description: "Gripping story from a top author of the decade.",
  price: 14.99,
  image: "/fiction.avif"
},
{
  id: 252,
  name: "Non-Fiction: Think Like a CEO",
  category: "Books",
  description: "Learn leadership and decision-making from experts.",
  price: 18.99,
  image: "/nonfiction.avif"
},
{
  id: 253,
  name: "Exam Success Study Guide",
  category: "Study Materials",
  description: "Ace your exams with this comprehensive prep book.",
  price: 12.50,
  image: "/studyguide.avif"
},
{
  id: 254,
  name: "A5 Hardcover Notebook",
  category: "Notebooks & Pens",
  description: "Premium lined notebook with elastic strap.",
  price: 9.99,
  image: "/notebook.avif"
},
{
  id: 255,
  name: "Luxury Pen Set",
  category: "Notebooks & Pens",
  description: "Smooth writing experience with stylish finish.",
  price: 24.99,
  image: "/penset.avif"
},
{
  id: 256,
  name: "Watercolor Painting Kit",
  category: "Art Supplies",
  description: "Complete watercolor set for beginners and pros.",
  price: 29.99,
  image: "/watercolor.avif"
},
{
  id: 257,
  name: "Graphite Drawing Pencils (12 pcs)",
  category: "Art Supplies",
  description: "Perfect for sketching and shading.",
  price: 8.49,
  image: "/drawingpencils.avif"
},
{
  id: 258,
  name: "Kids’ School Bag - Cartoon Edition",
  category: "School Bags",
  description: "Lightweight and colorful backpack for school kids.",
  price: 17.99,
  image: "/schoolbag.avif"
},
{
  id: 259,
  name: "Highlighter & Marker Pack",
  category: "Study Materials",
  description: "Bright colors, smudge-free, long-lasting ink.",
  price: 6.99,
  image: "/markers.avif"
},
{
  id: 260,
  name: "DIY Calligraphy Set",
  category: "Art Supplies",
  description: "Master the art of beautiful writing.",
  price: 21.95,
  image: "/calligraphy.avif"
},
{
  id: 261,
  name: "Organic Dog Food - 5kg",
  category: "Pet Food",
  description: "Nutritious and vet-approved dog food for healthy pets.",
  price: 25.99,
  image: "/dogfood.avif"
},
{
  id: 262,
  name: "Premium Cat Food - Chicken Flavor",
  category: "Pet Food",
  description: "Delicious chicken-flavored dry food for cats.",
  price: 19.99,
  image: "/catfood.avif"
},
{
  id: 263,
  name: "Reflective Dog Collar",
  category: "Dog Collars",
  description: "Adjustable and durable collar with reflective stripe.",
  price: 8.99,
  image: "/dogcollar.avif"
},
{
  id: 264,
  name: "Comfortable Pet Bed",
  category: "Pet Beds",
  description: "Soft, washable bed for dogs or cats.",
  price: 29.99,
  image: "/petbed.avif"
},
{
  id: 265,
  name: "Interactive Cat Toy Ball",
  category: "Cat Toys",
  description: "LED motion-activated toy to keep cats engaged.",
  price: 7.99,
  image: "/cattoy.avif"
},
{
  id: 266,
  name: "Chew Toy for Dogs - Bone Shape",
  category: "Pet Toys",
  description: "Durable chew toy to strengthen dog’s teeth.",
  price: 6.50,
  image: "/chewtoy.avif"
},
{
  id: 267,
  name: "Pet Shampoo & Conditioner",
  category: "Pet Grooming",
  description: "Gently cleans and softens pet fur.",
  price: 10.99,
  image: "/petshampoo.avif"
},
{
  id: 268,
  name: "Fish Food Flakes - 100g",
  category: "Aquarium Supplies",
  description: "Nutritious formula for all tropical fish.",
  price: 4.99,
  image: "/fishfood.avif"
},
{
  id: 269,
  name: "Aquarium Cleaning Kit",
  category: "Aquarium Supplies",
  description: "Everything you need to maintain clean tanks.",
  price: 14.99,
  image: "/aquariumkit.avif"
},
{
  id: 270,
  name: "Pet Feeding Bowl - Non-Slip",
  category: "Pet Accessories",
  description: "Dual stainless steel bowl with rubber base.",
  price: 11.99,
  image: "/petbowl.avif"
},
{
  id: 271,
  name: "Organic Vegetable Seeds Pack",
  category: "Plants & Seeds",
  description: "A mix of vegetable seeds for your backyard garden.",
  price: 9.99,
  image: "/vegetableseeds.avif"
},
{
  id: 272,
  name: "Flowering Plant - Hibiscus",
  category: "Plants & Seeds",
  description: "Live potted hibiscus plant ready for transplant.",
  price: 12.99,
  image: "/hibiscus.avif"
},
{
  id: 273,
  name: "Adjustable Garden Hose Nozzle",
  category: "Watering Tools",
  description: "Multi-spray pattern for watering or cleaning.",
  price: 7.49,
  image: "/nozzle.avif"
},
{
  id: 274,
  name: "Large Watering Can - 10L",
  category: "Watering Tools",
  description: "Durable plastic watering can with handle.",
  price: 14.99,
  image: "/wateringcan.avif"
},
{
  id: 275,
  name: "Outdoor Lounge Chair",
  category: "Outdoor Furniture",
  description: "Foldable and cushioned chair for garden relaxation.",
  price: 69.99,
  image: "/loungechair.avif"
},
{
  id: 276,
  name: "Patio Table Set (4 Chairs)",
  category: "Outdoor Furniture",
  description: "Weather-resistant table set with umbrella holder.",
  price: 199.99,
  image: "/patioset.avif"
},
{
  id: 277,
  name: "Portable BBQ Grill",
  category: "BBQ Grills",
  description: "Charcoal-based grill perfect for camping and picnics.",
  price: 49.99,
  image: "/bbq.avif"
},
{
  id: 278,
  name: "Outdoor Fire Pit",
  category: "BBQ Grills",
  description: "Steel fire pit with mesh cover and poker.",
  price: 89.99,
  image: "/firepit.avif"
},
{
  id: 279,
  name: "Solar Garden Lights (8 Pack)",
  category: "Solar Lights",
  description: "Automatically lights up pathways and flowerbeds.",
  price: 24.99,
  image: "/solarlights.avif"
},
{
  id: 280,
  name: "Wall Mounted Solar Lanterns (2 pcs)",
  category: "Solar Lights",
  description: "Vintage-style solar lanterns with dusk sensor.",
  price: 18.99,
  image: "/solarlantern.avif"
},
{
  id: 281,
  name: "Ergonomic Office Chair",
  category: "Office Chairs",
  description: "Adjustable mesh back chair with lumbar support.",
  price: 139.99,
  image: "/officechair.avif"
},
{
  id: 282,
  name: "Leather Executive Chair",
  category: "Office Chairs",
  description: "Premium padded swivel chair for executives.",
  price: 189.99,
  image: "/executivechair.avif"
},
{
  id: 283,
  name: "14-inch Business Laptop",
  category: "Gadgets & Desktops",
  description: "Core i5, 8GB RAM, 512GB SSD - Windows 11 Pro.",
  price: 499.99,
  image: "/businesslaptop.avif"
},
{
  id: 284,
  name: "All-in-One Desktop PC",
  category: "Gadgets & Desktops",
  description: "23-inch screen, Intel i7, 16GB RAM, 1TB SSD.",
  price: 799.99,
  image: "/desktoppc.avif"
},
{
  id: 285,
  name: "Wireless Printer Scanner",
  category: "Printers",
  description: "Print, scan, and copy with wireless connectivity.",
  price: 149.99,
  image: "/printer.avif"
},
{
  id: 286,
  name: "LaserJet Black & White Printer",
  category: "Printers",
  description: "Fast printing, energy efficient and compact.",
  price: 99.99,
  image: "/laserjet.avif"
},
{
  id: 287,
  name: "Expanding File Folder (12 Pockets)",
  category: "Files & Folders",
  description: "Organize documents and school papers easily.",
  price: 9.49,
  image: "/filefolder.avif"
},
{
  id: 288,
  name: "Set of 5 Ring Binders",
  category: "Files & Folders",
  description: "Durable and colorful for office or school use.",
  price: 14.99,
  image: "/binders.avif"
},
{
  id: 289,
  name: "Complete Stationery Set",
  category: "Stationery Sets",
  description: "Includes pens, highlighters, notepad & sticky notes.",
  price: 12.99,
  image: "/stationeryset.avif"
},
{
  id: 290,
  name: "Desk Organizer with Drawer",
  category: "Stationery Sets",
  description: "Keeps pens, clips, and papers neatly arranged.",
  price: 19.99,
  image: "/deskorganizer.avif"
},
{
  id: 291,
  name: "Wi-Fi Smart Plug (4-Pack)",
  category: "Smart Plugs",
  description: "Control appliances remotely via mobile app or voice.",
  price: 29.99,
  image: "/smartplug.avif"
},
{
  id: 292,
  name: "Outdoor Smart Plug",
  category: "Smart Plugs",
  description: "Weather-resistant dual socket with Alexa support.",
  price: 24.99,
  image: "/outdoorsmartplug.avif"
},
{
  id: 293,
  name: "1080p Smart Security Camera",
  category: "Security Cameras",
  description: "Night vision, motion detection, and cloud storage.",
  price: 49.99,
  image: "/smartcamera.avif"
},
{
  id: 294,
  name: "Wireless Video Doorbell",
  category: "Security Cameras",
  description: "Real-time alerts with 2-way talk and motion sensor.",
  price: 89.99,
  image: "/videodoorbell.avif"
},
{
  id: 295,
  name: "Smart LED Light Bulbs (4-Pack)",
  category: "Smart Lights",
  description: "Color changing bulbs with app & voice control.",
  price: 22.99,
  image: "/smartbulbs.avif"
},
{
  id: 296,
  name: "Smart Light Strip",
  category: "Smart Lights",
  description: "RGB LED strip syncs with music and apps.",
  price: 19.99,
  image: "/lightstrip.avif"
},
{
  id: 297,
  name: "Smart Door Sensor",
  category: "Door Sensors",
  description: "Receive alerts when doors/windows open.",
  price: 12.99,
  image: "/doorsensor.avif"
},
{
  id: 298,
  name: "Window Security Sensor (2-Pack)",
  category: "Door Sensors",
  description: "Compatible with smart alarm systems.",
  price: 17.99,
  image: "/windowsensor.avif"
},
{
  id: 299,
  name: "Wi-Fi Smart Thermostat",
  category: "Smart Thermostats",
  description: "Remote temperature control and energy saving.",
  price: 129.99,
  image: "/smartthermostat.avif"
},
{
  id: 300,
  name: "Touchscreen Smart Thermostat",
  category: "Smart Thermostats",
  description: "Intuitive interface with programmable scheduling.",
  price: 149.99,
  image: "/thermostattouch.avif"
},
{
  id: 301,
  name: "Hard Shell Suitcase Set (3 pcs)",
  category: "Suitcases",
  description: "Lightweight, durable, and TSA-approved locks.",
  price: 179.99,
  image: "/hardshellsuitcase.avif"
},
{
  id: 302,
  name: "Expandable Carry-On Spinner",
  category: "Suitcases",
  description: "Fits overhead bins, 360° wheels for easy travel.",
  price: 89.99,
  image: "/carryon.avif"
},
{
  id: 303,
  name: "Memory Foam Travel Pillow",
  category: "Travel Pillows",
  description: "Neck support with washable cover and snap closure.",
  price: 19.99,
  image: "/travelpillow.avif"
},
{
  id: 304,
  name: "Inflatable Neck Pillow Set",
  category: "Travel Pillows",
  description: "With eye mask, ear plugs, and pouch.",
  price: 14.99,
  image: "/inflatablepillow.avif"
},
{
  id: 305,
  name: "Leather Passport Holder Wallet",
  category: "Passport Holders",
  description: "RFID blocking, slots for cards and ID.",
  price: 16.99,
  image: "/passportholder.avif"
},
{
  id: 306,
  name: "Minimalist Passport Cover",
  category: "Passport Holders",
  description: "Sleek design with water-resistant leather.",
  price: 11.99,
  image: "/passportcover.avif"
},
{
  id: 307,
  name: "Large Travel Backpack (Anti-Theft)",
  category: "Backpacks",
  description: "Laptop compartment, USB charging port.",
  price: 49.99,
  image: "/travelbackpack.avif"
},
{
  id: 308,
  name: "Foldable Lightweight Backpack",
  category: "Backpacks",
  description: "Compact, waterproof, ideal for hiking/trips.",
  price: 22.99,
  image: "/foldablebag.avif"
},
{
  id: 309,
  name: "Universal Travel Adapter with USB-C",
  category: "Travel Adapters",
  description: "Covers 150+ countries with multiple ports.",
  price: 29.99,
  image: "/traveladapter.avif"
},
{
  id: 310,
  name: "All-in-One International Charger",
  category: "Travel Adapters",
  description: "With surge protection and interchangeable plugs.",
  price: 24.99,
  image: "/universalcharger.avif"
},
{
  id: 311,
  name: "Multivitamin Gummies (60ct)",
  category: "Supplements",
  description: "Boosts immune system with essential vitamins.",
  price: 14.99,
  image: "/multivitamingummies.avif"
},
{
  id: 312,
  name: "Omega-3 Fish Oil Capsules",
  category: "Supplements",
  description: "Supports heart and brain health.",
  price: 21.99,
  image: "/fishoil.avif"
},
{
  id: 313,
  name: "Digital Infrared Thermometer",
  category: "Thermometers",
  description: "Non-contact, quick reading with fever alarm.",
  price: 29.99,
  image: "/thermometer.avif"
},
{
  id: 314,
  name: "Oral Thermometer (Flexible Tip)",
  category: "Thermometers",
  description: "Waterproof, fast & accurate reading.",
  price: 12.99,
  image: "/oralmeter.avif"
},
{
  id: 315,
  name: "Hand Sanitizer Gel (500ml)",
  category: "Sanitizers",
  description: "Kills 99.9% of germs with moisturizers.",
  price: 6.99,
  image: "/handsanitizer.avif"
},
{
  id: 316,
  name: "Pocket-Sized Spray Sanitizer",
  category: "Sanitizers",
  description: "Quick drying, alcohol-based for travel use.",
  price: 3.99,
  image: "/spraysanitizer.avif"
},
{
  id: 317,
  name: "Portable First Aid Kit (85 pcs)",
  category: "First Aid Kits",
  description: "Ideal for home, travel & emergency use.",
  price: 24.99,
  image: "/firstaidkit.avif"
},
{
  id: 318,
  name: "Mini First Aid Travel Pouch",
  category: "First Aid Kits",
  description: "Compact, includes essentials for small injuries.",
  price: 9.99,
  image: "/firstaidpouch.avif"
},
{
  id: 319,
  name: "Digital Blood Pressure Monitor",
  category: "Blood Pressure Monitors",
  description: "Arm cuff with display and memory storage.",
  price: 39.99,
  image: "/bpmonitor.avif"
},
{
  id: 320,
  name: "Smart Wrist BP Monitor with App",
  category: "Blood Pressure Monitors",
  description: "Bluetooth-enabled tracking via mobile app.",
  price: 54.99,
  image: "/smartbpmonitor.avif"
},
{
  id: 321,
  name: "Leather Belt (Black)",
  category: "Belts",
  description: "Classic black leather belt with metal buckle.",
  price: 18.99,
  image: "/leatherbelt.avif"
},
{
  id: 322,
  name: "Canvas Casual Belt (Brown)",
  category: "Belts",
  description: "Durable and stylish for everyday wear.",
  price: 14.99,
  image: "/canvasbelt.avif"
},
{
  id: 323,
  name: "Men's Bifold Leather Wallet",
  category: "Wallets",
  description: "Sleek and compact with multiple compartments.",
  price: 19.99,
  image: "/bifoldwallet.avif"
},
{
  id: 324,
  name: "Women's Zip Around Wallet",
  category: "Wallets",
  description: "Elegant design with card slots and coin pocket.",
  price: 24.99,
  image: "/zipwallet.avif"
},
{
  id: 325,
  name: "Winter Knit Scarf (Unisex)",
  category: "Scarves",
  description: "Soft, warm, and stylish winter accessory.",
  price: 16.99,
  image: "/knitscarf.avif"
},
{
  id: 326,
  name: "Silk Fashion Scarf",
  category: "Scarves",
  description: "Lightweight and colorful for all seasons.",
  price: 22.99,
  image: "/silkscarf.avif"
},
{
  id: 327,
  name: "Men's Striped Necktie Set",
  category: "Ties",
  description: "Includes matching handkerchief and cufflinks.",
  price: 29.99,
  image: "/necktieset.avif"
},
{
  id: 328,
  name: "Classic Solid Color Tie",
  category: "Ties",
  description: "Perfect for formal and business wear.",
  price: 14.99,
  image: "/solidtie.avif"
},
{
  id: 329,
  name: "Hairbands (Pack of 10)",
  category: "Hairbands",
  description: "Stretchable and colorful for daily use.",
  price: 6.99,
  image: "/hairbands.avif"
},
{
  id: 330,
  name: "Velvet Knot Hairband",
  category: "Hairbands",
  description: "Trendy and soft headband for all ages.",
  price: 9.99,
  image: "/velvethairband.avif"
},
{
  id: 331,
  name: "Mountain Bicycle",
  category: "Bicycles",
  description: "Durable frame, perfect for off-road adventures.",
  price: 259.99,
  image: "/mountainbike.avif"
},
{
  id: 332,
  name: "Foldable City Bike",
  category: "Bicycles",
  description: "Compact and easy to store, ideal for city rides.",
  price: 189.99,
  image: "/foldablebike.avif"
},
{
  id: 333,
  name: "Waterproof Camping Tent (2-person)",
  category: "Tents",
  description: "Lightweight and weather-resistant with easy setup.",
  price: 89.99,
  image: "/campingtent.avif"
},
{
  id: 334,
  name: "Family Camping Tent (6-person)",
  category: "Tents",
  description: "Spacious and durable for group camping.",
  price: 199.99,
  image: "/familytent.avif"
},
{
  id: 335,
  name: "Stainless Steel Water Bottle (1L)",
  category: "Water Bottles",
  description: "Insulated bottle keeps drinks hot or cold.",
  price: 24.99,
  image: "/steelbottle.avif"
},
{
  id: 336,
  name: "Collapsible Sports Water Bottle",
  category: "Water Bottles",
  description: "Portable and reusable, great for travel and hiking.",
  price: 14.99,
  image: "/collapsbottle.avif"
},
{
  id: 337,
  name: "Men's Breathable Running Shirt",
  category: "Sportswear",
  description: "Moisture-wicking and lightweight for performance.",
  price: 27.99,
  image: "/runningshirt.avif"
},
{
  id: 338,
  name: "Women's Yoga Set (Top + Leggings)",
  category: "Sportswear",
  description: "Comfortable and stretchy fabric for workouts.",
  price: 39.99,
  image: "/yogaset.avif"
},
{
  id: 339,
  name: "Adjustable Dumbbells (Pair)",
  category: "Dumbbells",
  description: "Compact design, ideal for home workouts.",
  price: 59.99,
  image: "/adjustabledumbbell.avif"
},
{
  id: 340,
  name: "Neoprene Dumbbells (Set of 3)",
  category: "Dumbbells",
  description: "Non-slip grip, perfect for strength training.",
  price: 34.99,
  image: "/neoprenedumbbell.avif"
},
{
  id: 341,
  name: "Framed Abstract Wall Art",
  category: "Decor",
  description: "Modern art print in a sleek black frame.",
  price: 45.99,
  image: "/abstractwallart.avif"
},
{
  id: 342,
  name: "LED Canvas Painting",
  category: "Decor",
  description: "Illuminated artwork perfect for bedrooms and lounges.",
  price: 59.99,
  image: "/ledcanvas.avif"
},
{
  id: 343,
  name: "Handmade Clay Vase",
  category: "Decor",
  description: "Rustic centerpiece for tables or shelves.",
  price: 29.99,
  image: "/clayvase.avif"
},
{
  id: 344,
  name: "DIY Acrylic Paint Kit",
  category: "Art Supplies",
  description: "Complete painting kit with brushes and canvas.",
  price: 22.99,
  image: "/acrylickit.avif"
},
{
  id: 345,
  name: "Sketching Pencil Set (24 pcs)",
  category: "Art Supplies",
  description: "Perfect for artists and illustrators of all levels.",
  price: 18.50,
  image: "/pencilset.avif"
},
{
  id: 346,
  name: "Miniature Easel Stand",
  category: "Art Supplies",
  description: "Small easel great for showcasing small art.",
  price: 12.99,
  image: "/easel.avif"
},
{
  id: 347,
  name: "Framed Motivational Quote",
  category: "Decor",
  description: "Inspires positivity with sleek typography.",
  price: 19.99,
  image: "/quoteart.avif"
},
{
  id: 348,
  name: "Wall Tapestry (Mandala Design)",
  category: "Decor",
  description: "Large fabric wall hanging with vibrant colors.",
  price: 25.99,
  image: "/mandalatapestry.avif"
},
{
  id: 349,
  name: "Glow-in-the-Dark Wall Stickers",
  category: "Decor",
  description: "Stars and planets for a cosmic night theme.",
  price: 15.49,
  image: "/glowstars.avif"
},
{
  id: 350,
  name: "Origami Starter Pack",
  category: "Art Supplies",
  description: "50 sheets of colorful paper with folding guide.",
  price: 9.99,
  image: "/origamipack.avif"
},
{
  id: 351,
  name: "Bluetooth Tracker Tag",
  category: "Tech Gadgets",
  description: "Keep track of your items with GPS-enabled tags.",
  price: 18.99,
  image: "/bluetoothtracker.avif"
},
{
  id: 352,
  name: "Mini USB Fan",
  category: "Accessories",
  description: "Portable and silent USB-powered cooling fan.",
  price: 9.99,
  image: "/miniusbfan.avif"
},
{
  id: 353,
  name: "Ring Light with Tripod",
  category: "Tech Gadgets",
  description: "Perfect for content creators and video calls.",
  price: 32.50,
  image: "/ringlight.avif"
},
{
  id: 354,
  name: "Magnetic Phone Holder",
  category: "Accessories",
  description: "360-degree rotation, ideal for cars or desks.",
  price: 11.99,
  image: "/magneticholder.avif"
},
{
  id: 355,
  name: "Smart Alarm Clock",
  category: "Tech Gadgets",
  description: "LED clock with voice control and USB charging port.",
  price: 27.99,
  image: "/smartclock.avif"
},
{
  id: 356,
  name: "Laptop Cooling Pad",
  category: "Accessories",
  description: "Keeps your laptop cool during long use.",
  price: 21.50,
  image: "/coolingpad.avif"
},
{
  id: 357,
  name: "Universal Cable Organizer",
  category: "Accessories",
  description: "Tidy up your charging station with ease.",
  price: 8.49,
  image: "/cableorganizer.avif"
},
{
  id: 358,
  name: "Smartphone Tripod Mount",
  category: "Tech Gadgets",
  description: "Adjustable mount for capturing steady videos.",
  price: 16.99,
  image: "/tripodmount.avif"
},
{
  id: 359,
  name: "Wireless Presenter Remote",
  category: "Tech Gadgets",
  description: "With laser pointer, perfect for meetings.",
  price: 24.99,
  image: "/presenterremote.avif"
},
{
  id: 360,
  name: "Adjustable Phone Stand",
  category: "Accessories",
  description: "Multi-angle desk stand for smartphones and tablets.",
  price: 14.99,
  image: "/phonestand.avif"
},
{
  id: 361,
  name: "Rolex Submariner Watch",
  category: "Luxury",
  description: "Authentic luxury watch with premium build and precision.",
  price: 12500,
  image: "/rolexsubmariner.avif"
},
{
  id: 362,
  name: "Chanel Classic Flap Bag",
  category: "Luxury",
  description: "Timeless designer handbag with elegant quilted leather.",
  price: 8400,
  image: "/chanelbag.avif"
},
{
  id: 363,
  name: "Christian Louboutin Heels",
  category: "Luxury",
  description: "Iconic red-soled heels made with fine Italian leather.",
  price: 995,
  image: "/louboutin.avif"
},
{
  id: 364,
  name: "Tom Ford Noir Perfume",
  category: "Designer",
  description: "Bold and sensual fragrance for men.",
  price: 160,
  image: "/tomford.avif"
},
{
  id: 365,
  name: "Gucci Aviator Sunglasses",
  category: "Designer",
  description: "Stylish gold-rimmed sunglasses with UV protection.",
  price: 490,
  image: "/guccisunglasses.avif"
},
{
  id: 366,
  name: "Louis Vuitton Wallet",
  category: "Luxury",
  description: "Premium monogram wallet made with natural cowhide leather.",
  price: 675,
  image: "/lvwallet.avif"
},
{
  id: 367,
  name: "Hermès Silk Scarf",
  category: "Luxury",
  description: "Elegant and colorful scarf from Hermès Paris.",
  price: 410,
  image: "/hermesscarf.avif"
},
{
  id: 368,
  name: "Prada Leather Loafers",
  category: "Designer",
  description: "Classic black loafers with luxurious finish.",
  price: 770,
  image: "/pradaloafers.avif"
},
{
  id: 369,
  name: "Versace Gold Necklace",
  category: "Luxury",
  description: "Gold-plated chain necklace with Medusa medallion.",
  price: 880,
  image: "/versacenecklace.avif"
},
{
  id: 370,
  name: "Dolce & Gabbana Suit",
  category: "Designer",
  description: "Modern tailored two-piece suit for a luxury look.",
  price: 2100,
  image: "/dgsuit.avif"
},
{
  id: 371,
  name: "3-Bedroom Apartment in Lekki",
  category: "Real Estate",
  description: "Modern apartment with 3 bathrooms and 24/7 power in Lekki Phase 1.",
  price: 48000000,
  image: "/lekki3bed.avif"
},
{
  id: 372,
  name: "Luxury Duplex in Banana Island",
  category: "Real Estate",
  description: "Fully furnished 5-bedroom duplex with swimming pool and ocean view.",
  price: 320000000,
  image: "/bananaduplex.avif"
},
{
  id: 373,
  name: "Mini Flat in Yaba",
  category: "Real Estate",
  description: "Affordable 1-bedroom mini flat, suitable for students or young workers.",
  price: 18000000,
  image: "/yabaminiflat.avif"
},
{
  id: 374,
  name: "Office Space in Ikeja GRA",
  category: "Real Estate",
  description: "Spacious open-plan office space with ample parking.",
  price: 60000000,
  image: "/ikejaoffice.avif"
},
{
  id: 375,
  name: "Shop Space in Ajah Mall",
  category: "Real Estate",
  description: "Strategically located shop unit in a busy mall area.",
  price: 15000000,
  image: "/ajahshop.avif"
},
{
  id: 376,
  name: "3 Plots of Land in Ibadan",
  category: "Real Estate",
  description: "Dry and fenced land in a fast-developing neighborhood.",
  price: 12000000,
  image: "/ibadanland.avif"
},
{
  id: 377,
  name: "Hostel Apartment in Ilorin",
  category: "Real Estate",
  description: "Student-friendly, 10-room hostel building near University of Ilorin.",
  price: 25000000,
  image: "/ilorinhostel.avif"
},
{
  id: 378,
  name: "Bungalow in Abeokuta",
  category: "Real Estate",
  description: "3-bedroom bungalow with a garden and borehole water supply.",
  price: 17000000,
  image: "/abeokutabungalow.avif"
},
{
  id: 379,
  name: "Penthouse in Victoria Island",
  category: "Real Estate",
  description: "Exquisite penthouse with panoramic ocean views and high security.",
  price: 950000000,
  image: "/vipenthouse.avif"
},
{
  id: 380,
  name: "Warehouse in Apapa",
  category: "Real Estate",
  description: "Massive storage facility with 24-hour security and easy port access.",
  price: 110000000,
  image: "/apapawarehouse.avif"
},



  
];

export default products;
