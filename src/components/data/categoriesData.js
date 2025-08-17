const categoriesData = [
 {
  name: "Phones",
  items: [
    {
      id: 1,
      name: "iPhone 14 Pro Max",
      image: "/images/iPhone 14 Pro Max.webp",
      brand: "Apple",
      description: "Apple iPhone 14 Pro Max - High-quality phone for modern needs.",
      price: 1299,
      stock: 15,
      stores: [{ name: "Apple Store" }, { name: "Slot Nigeria" }]
    },
    {
      id: 2,
      name: "Samsung Galaxy S22",
      image: "/images/Samsung Galaxy S22.webp",
      brand: "Samsung",
      description: "Samsung Galaxy S22 - High-quality phone for modern needs.",
      price: 1149,
      stock: 20,
      stores: [{ name: "Samsung Store" }, { name: "Jumia" }]
    },
    {
      id: 3,
      name: "iPhone 13",
      image: "/images/iPhone 13.webp",
      brand: "Apple",
      description: "Apple iPhone 13 - High-quality phone for modern needs.",
      price: 999,
      stock: 25,
      stores: [{ name: "Apple Store" }]
    },
    {
      id: 4,
      name: "Samsung Galaxy A53",
      image: "/images/Samsung Galaxy A53.webp",
      brand: "Samsung",
      description: "Samsung Galaxy A53 - High-quality phone for modern needs.",
      price: 549,
      stock: 30,
      stores: [{ name: "Jumia" }, { name: "Samsung Store" }]
    },
    {
      id: 5,
      name: "iPhone 12",
      image: "/images/iPhone 12.webp",
      brand: "Apple",
      description: "Apple iPhone 12 - High-quality phone for modern needs.",
      price: 799,
      stock: 18,
      stores: [{ name: "Apple Store" }, { name: "Konga" }]
    },
    {
      id: 6,
      name: "Samsung Galaxy Note 20",
      image: "/images/Samsung Galaxy Note 20.webp",
      brand: "Samsung",
      description: "Samsung Galaxy Note 20 - High-quality phone for modern needs.",
      price: 1049,
      stock: 10,
      stores: [{ name: "Samsung Store" }]
    },
    {
      id: 7,
      name: "iPhone SE",
      image: "/images/iPhone SE.webp",
      brand: "Apple",
      description: "Apple iPhone SE - High-quality phone for modern needs.",
      price: 499,
      stock: 22,
      stores: [{ name: "Slot Nigeria" }]
    },
    {
      id: 8,
      name: "Samsung Galaxy Z Fold",
      image: "/images/Samsung Galaxy Z Fold.webp",
      brand: "Samsung",
      description: "Samsung Galaxy Z Fold - High-quality phone for modern needs.",
      price: 1799,
      stock: 5,
      stores: [{ name: "Official Store" }, { name: "Samsung Store" }]
    },
    {
      id: 9,
      name: "Samsung Galaxy S21 FE",
      image: "/images/Samsung Galaxy S21 FE.webp",
      brand: "Samsung",
      description: "Samsung Galaxy S21 FE - High-quality phone for modern needs.",
      price: 799,
      stock: 12,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 10,
      name: "iPhone 11",
      image: "/images/iPhone 11.webp",
      brand: "Apple",
      description: "Apple iPhone 11 - High-quality phone for modern needs.",
      price: 599,
      stock: 27,
      stores: [{ name: "Apple Store" }]
    },
    {
      id: 11,
      name: "Google Pixel 6",
      image: "/images/Google Pixel 6.webp",
      brand: "Google",
      description: "Google Pixel 6 - AI-powered photography and performance.",
      price: 699,
      stock: 14,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 12,
      name: "Xiaomi Mi 11",
      image: "/images/Xiaomi Mi 11.webp",
      brand: "Xiaomi",
      description: "Xiaomi Mi 11 - Flagship specs at an affordable price.",
      price: 599,
      stock: 19,
      stores: [{ name: "Konga" }]
    },
    {
      id: 13,
      name: "OnePlus 10 Pro",
      image: "/images/OnePlus 10 Pro.webp",
      brand: "OnePlus",
      description: "OnePlus 10 Pro - Fast and smooth experience with premium build.",
      price: 899,
      stock: 8,
      stores: [{ name: "Slot Nigeria" }]
    },
    {
      id: 14,
      name: "Infinix Zero X",
      image: "/images/Infinix Zero X.webp",
      brand: "Infinix",
      description: "Infinix Zero X - Budget-friendly phone with great performance.",
      price: 299,
      stock: 35,
      stores: [{ name: "Jumia" }, { name: "Konga" }]
    },
    {
      id: 15,
      name: "Tecno Phantom X",
      image: "/images/Tecno-Phantom-X-feat.webp",
      brand: "Tecno",
      description: "Tecno Phantom X - Sleek design and capable camera system.",
      price: 349,
      stock: 28,
      stores: [{ name: "Slot Nigeria" }]
    },
    {
      id: 16,
      name: "iPhone XR",
      image: "/images/iPhone XR.webp",
      brand: "Apple",
      description: "Apple iPhone XR - Affordable iPhone with excellent performance.",
      price: 499,
      stock: 16,
      stores: [{ name: "Apple Store" }]
    },
    {
      id: 17,
      name: "Samsung Galaxy M32",
      image: "/images/Samsung Galaxy M32.webp",
      brand: "Samsung",
      description: "Samsung Galaxy M32 - Mid-range phone with AMOLED display.",
      price: 299,
      stock: 24,
      stores: [{ name: "Samsung Store" }]
    },
    {
      id: 18,
      name: "iPhone 15 Pro",
      image: "/images/iPhone 15 Pro.webp",
      brand: "Apple",
      description: "Apple iPhone 15 Pro - The latest flagship with A17 Bionic chip.",
      price: 1399,
      stock: 10,
      stores: [{ name: "Apple Store" }, { name: "Konga" }]
    },
    {
      id: 19,
      name: "Nokia G50",
      image: "/images/Nokia G50.webp",
      brand: "Nokia",
      description: "Nokia G50 - 5G ready smartphone with long battery life.",
      price: 249,
      stock: 20,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 20,
      name: "Huawei P40 Pro",
      image: "/images/Huawei P40 Pro.webp",
      brand: "Huawei",
      description: "Huawei P40 Pro - Excellent hardware with top-notch camera.",
      price: 899,
      stock: 9,
      stores: [{ name: "Official Store" }]
    }
  ]
}

,
 {
  name: "Laptops",
  items: [
    {
      id: 21,
      name: "MacBook Pro M2",
      image: "/images/MacBook Pro M2.webp",
      brand: "Apple",
      description: "Apple MacBook Pro M2 - High-quality laptop for modern needs.",
      price: 2399,
      stock: 10,
      stores: [{ name: "Apple Store" }, { name: "Konga" }]
    },
    {
      id: 22,
      name: "Dell XPS 13",
      image: "/images/Dell XPS 13.webp",
      brand: "Dell",
      description: "Dell XPS 13 - High-quality laptop for modern needs.",
      price: 1399,
      stock: 12,
      stores: [{ name: "Dell Store" }, { name: "Jumia" }]
    },
    {
      id: 23,
      name: "MacBook Air M2",
      image: "/images/MacBook Air M2.webp",
      brand: "Apple",
      description: "Apple MacBook Air M2 - High-quality laptop for modern needs.",
      price: 1199,
      stock: 18,
      stores: [{ name: "Apple Store" }]
    },
    {
      id: 24,
      name: "Dell Inspiron 14",
      image: "/images/Dell Inspiron 14.webp",
      brand: "Dell",
      description: "Dell Inspiron 14 - High-quality laptop for modern needs.",
      price: 949,
      stock: 20,
      stores: [{ name: "Konga" }]
    },
    {
      id: 25,
      name: "MacBook Pro M1",
      image: "/images/MacBook Pro M1.webp",
      brand: "Apple",
      description: "Apple MacBook Pro M1 - High-quality laptop for modern needs.",
      price: 1999,
      stock: 14,
      stores: [{ name: "Apple Store" }]
    },
    {
      id: 26,
      name: "HP Spectre x360",
      image: "/images/HP Spectre x360.webp",
      brand: "HP",
      description: "HP Spectre x360 - Premium 2-in-1 convertible laptop.",
      price: 1599,
      stock: 9,
      stores: [{ name: "HP Store" }, { name: "Jumia" }]
    },
    {
      id: 27,
      name: "Lenovo ThinkPad X1",
      image: "/images/Lenovo ThinkPad X1.webp",
      brand: "Lenovo",
      description: "Lenovo ThinkPad X1 - Business-grade powerful laptop.",
      price: 1349,
      stock: 15,
      stores: [{ name: "Lenovo Store" }]
    },
    {
      id: 28,
      name: "Asus ROG Zephyrus",
      image: "/images/Asus ROG Zephyrus.webp",
      brand: "Asus",
      description: "Asus ROG Zephyrus - High-performance gaming laptop.",
      price: 1799,
      stock: 8,
      stores: [{ name: "Asus Store" }, { name: "Konga" }]
    },
    {
      id: 29,
      name: "HP Envy 15",
      image: "/images/HP Envy 15.webp",
      brand: "HP",
      description: "HP Envy 15 - Reliable laptop for everyday productivity.",
      price: 1099,
      stock: 13,
      stores: [{ name: "HP Store" }]
    },
    {
      id: 30,
      name: "Acer Swift 3",
      image: "/images/Acer Swift 3.webp",
      brand: "Acer",
      description: "Acer Swift 3 - Lightweight and affordable ultrabook.",
      price: 899,
      stock: 25,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 31,
      name: "Microsoft Surface Laptop 5",
      image: "/images/Microsoft Surface Laptop 5.webp",
      brand: "Microsoft",
      description: "Microsoft Surface Laptop 5 - Elegant laptop for professionals.",
      price: 1299,
      stock: 11,
      stores: [{ name: "Microsoft Store" }]
    },
    {
      id: 32,
      name: "Razer Blade 14",
      image: "/images/Razer Blade 14.webp",
      brand: "Razer",
      description: "Razer Blade 14 - Compact and powerful gaming laptop.",
      price: 1899,
      stock: 6,
      stores: [{ name: "Razer Store" }]
    },
    {
      id: 33,
      name: "Samsung Galaxy Book3",
      image: "/images/Samsung Galaxy Book3.webp",
      brand: "Samsung",
      description: "Samsung Galaxy Book3 - Sleek and portable laptop.",
      price: 1249,
      stock: 17,
      stores: [{ name: "Samsung Store" }]
    },
    {
      id: 34,
      name: "Asus ZenBook 14",
      image: "/images/Asus ZenBook 14.webp",
      brand: "Asus",
      description: "Asus ZenBook 14 - Stylish ultrabook with OLED display.",
      price: 1149,
      stock: 10,
      stores: [{ name: "Asus Store" }]
    },
    {
      id: 35,
      name: "Lenovo Yoga 9i",
      image: "/images/Lenovo Yoga 9i.webp",
      brand: "Lenovo",
      description: "Lenovo Yoga 9i - Flexible 2-in-1 premium convertible laptop.",
      price: 1399,
      stock: 16,
      stores: [{ name: "Lenovo Store" }]
    },
    {
      id: 36,
      name: "HP Pavilion 15",
      image: "/images/HP Pavilion 15.webp",
      brand: "HP",
      description: "HP Pavilion 15 - Affordable laptop for students and workers.",
      price: 849,
      stock: 22,
      stores: [{ name: "HP Store" }, { name: "Jumia" }]
    },
    {
      id: 37,
      name: "Acer Aspire 5",
      image: "/images/Acer Aspire 5.webp",
      brand: "Acer",
      description: "Acer Aspire 5 - Budget-friendly performance laptop.",
      price: 749,
      stock: 30,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 38,
      name: "MSI Prestige 14",
      image: "/images/MSI Prestige 14.webp",
      brand: "MSI",
      description: "MSI Prestige 14 - Professional laptop for content creators.",
      price: 1499,
      stock: 7,
      stores: [{ name: "MSI Store" }]
    },
    {
      id: 39,
      name: "LG Gram 17",
      image: "/images/LG Gram 17.webp",
      brand: "LG",
      description: "LG Gram 17 - Ultra-light large-screen productivity laptop.",
      price: 1599,
      stock: 12,
      stores: [{ name: "LG Store" }]
    },
    {
      id: 40,
      name: "Chuwi HeroBook Pro",
      image: "/images/Chuwi HeroBook Pro.webp",
      brand: "Chuwi",
      description: "Chuwi HeroBook Pro - Budget laptop for basic tasks.",
      price: 449,
      stock: 40,
      stores: [{ name: "Konga" }]
    }
  ]
}

,
 {
  name: "Clothes",
  items: [
    {
      id: 41,
      name: "Men's T-Shirt",
      image: "/images/Men's T-Shirt.webp",
      brand: "H&M",
      description: "Soft cotton T-shirt perfect for everyday wear.",
      price: 25,
      stock: 50,
      stores: [{ name: "H&M" }, { name: "Zara" }]
    },
    {
      id: 42,
      name: "Women's Blazer",
      image: "/images/Women's Blazer.webp",
      brand: "Zara",
      description: "Stylish blazer for office and formal occasions.",
      price: 75,
      stock: 30,
      stores: [{ name: "Zara" }]
    },
    {
      id: 43,
      name: "Men's Jeans",
      image: "/images/Men's Jeans.webp",
      brand: "Levi's",
      description: "Classic blue jeans made from durable denim.",
      price: 60,
      stock: 40,
      stores: [{ name: "Levi's Store" }, { name: "H&M" }]
    },
    {
      id: 44,
      name: "Women's Dress",
      image: "/images/Women's Dress.webp",
      brand: "Forever 21",
      description: "Elegant evening dress with floral prints.",
      price: 90,
      stock: 25,
      stores: [{ name: "Forever 21" }]
    },
    {
      id: 45,
      name: "Hoodie",
      image: "/images/Hoodie.webp",
      brand: "Nike",
      description: "Cozy fleece hoodie for chilly days.",
      price: 50,
      stock: 60,
      stores: [{ name: "Nike Store" }, { name: "Zara" }]
    },
    {
      id: 46,
      name: "Men's Suit",
      image: "/images/Men's Suit.webp",
      brand: "Zara",
      description: "Formal suit for business and occasions.",
      price: 180,
      stock: 15,
      stores: [{ name: "Zara" }]
    },
    {
      id: 47,
      name: "Women's Skirt",
      image: "/images/Women's Skirt.webp",
      brand: "Mango",
      description: "A-line skirt with stylish patterns.",
      price: 40,
      stock: 35,
      stores: [{ name: "Mango" }]
    },
    {
      id: 48,
      name: "Men's Jacket",
      image: "/images/Men's Jacket.webp",
      brand: "North Face",
      description: "Water-resistant outdoor jacket.",
      price: 120,
      stock: 20,
      stores: [{ name: "North Face Store" }]
    },
    {
      id: 49,
      name: "Women's Top",
      image: "/images/Women's Top.webp",
      brand: "H&M",
      description: "Lightweight and fashionable summer top.",
      price: 28,
      stock: 45,
      stores: [{ name: "H&M" }]
    },
    {
      id: 50,
      name: "Denim Jacket",
      image: "/images/Denim Jacket.webp",
      brand: "Levi's",
      description: "Trendy denim jacket for all seasons.",
      price: 85,
      stock: 22,
      stores: [{ name: "Levi's Store" }]
    },
    {
      id: 51,
      name: "Women's Cardigan",
      image: "/images/Women's Cardigan.webp",
      brand: "Uniqlo",
      description: "Warm knitted cardigan for everyday wear.",
      price: 45,
      stock: 26,
      stores: [{ name: "Uniqlo" }]
    },
    {
      id: 52,
      name: "Men's Shorts",
      image: "/images/Men's Shorts.webp",
      brand: "Adidas",
      description: "Comfortable sports shorts for men.",
      price: 35,
      stock: 32,
      stores: [{ name: "Adidas Store" }]
    },
    {
      id: 53,
      name: "Women's Leggings",
      image: "/images/Women's Leggings.webp",
      brand: "Nike",
      description: "Stretch leggings ideal for workouts and lounging.",
      price: 30,
      stock: 40,
      stores: [{ name: "Nike Store" }]
    },
    {
      id: 54,
      name: "Men's Polo Shirt",
      image: "/images/Men's Polo Shirt.webp",
      brand: "Ralph Lauren",
      description: "Classic polo shirt with embroidered logo.",
      price: 65,
      stock: 18,
      stores: [{ name: "Ralph Lauren" }]
    },
    {
      id: 55,
      name: "Women's Coat",
      image: "/images/Women's Coat.webp",
      brand: "Mango",
      description: "Wool blend coat for a chic winter look.",
      price: 140,
      stock: 12,
      stores: [{ name: "Mango" }]
    },
    {
      id: 56,
      name: "Men's Tank Top",
      image: "/images/Men's Tank Top.webp",
      brand: "H&M",
      description: "Casual tank top for summer days.",
      price: 20,
      stock: 38,
      stores: [{ name: "H&M" }]
    },
    {
      id: 57,
      name: "Women's Jumpsuit",
      image: "/images/Women's Jumpsuit.webp",
      brand: "Zara",
      description: "Stylish one-piece jumpsuit for all occasions.",
      price: 88,
      stock: 17,
      stores: [{ name: "Zara" }]
    },
    {
      id: 58,
      name: "Men's Sweatpants",
      image: "/images/Men's Sweatpants.webp",
      brand: "Adidas",
      description: "Comfortable sweatpants for workouts or leisure.",
      price: 55,
      stock: 28,
      stores: [{ name: "Adidas Store" }]
    },
    {
      id: 59,
      name: "Women's Blouse",
      image: "/images/Women's Blouse.webp",
      brand: "H&M",
      description: "Lightweight blouse with elegant details.",
      price: 35,
      stock: 36,
      stores: [{ name: "H&M" }]
    },
    {
      id: 60,
      name: "Men's Coat",
      image: "/images/Men's Coat.webp",
      brand: "Zara",
      description: "Stylish overcoat for formal and casual wear.",
      price: 155,
      stock: 16,
      stores: [{ name: "Zara" }]
    }
  ]
},

  {
  name: "Cars",
  items: [
    {
      id: 61,
      name: "Tesla Model 3",
      image: "/images/Tesla Model 3.webp",
      brand: "Tesla",
      description: "All-electric sedan with cutting-edge autopilot and long range.",
      price: 35000,
      stock: 5,
      stores: [{ name: "Tesla Showroom" }]
    },
    {
      id: 62,
      name: "Toyota Corolla",
      image: "/images/Toyota Corolla.webp",
      brand: "Toyota",
      description: "Reliable and fuel-efficient sedan perfect for everyday use.",
      price: 20000,
      stock: 8,
      stores: [{ name: "Toyota Nigeria" }]
    },
    {
      id: 63,
      name: "Honda Civic",
      image: "/images/Honda Civic.webp",
      brand: "Honda",
      description: "Compact car with sleek design and advanced technology.",
      price: 22000,
      stock: 6,
      stores: [{ name: "Honda Motors" }]
    },
    {
      id: 64,
      name: "BMW X5",
      image: "/images/BMW X5.webp",
      brand: "BMW",
      description: "Luxury SUV with powerful engine and elegant interior.",
      price: 55000,
      stock: 3,
      stores: [{ name: "BMW Autohaus" }]
    },
    {
      id: 65,
      name: "Mercedes-Benz C-Class",
      image: "/images/Mercedes-Benz C-Class.webp",
      brand: "Mercedes-Benz",
      description: "High-performance sedan with premium comfort.",
      price: 48000,
      stock: 4,
      stores: [{ name: "Mercedes Nigeria" }]
    },
    {
      id: 66,
      name: "Ford Mustang",
      image: "/images/Ford Mustang.webp",
      brand: "Ford",
      description: "Iconic sports car known for speed and muscle.",
      price: 40000,
      stock: 2,
      stores: [{ name: "Ford AutoHub" }]
    },
    {
      id: 67,
      name: "Kia Sportage",
      image: "/images/Kia Sportage.webp",
      brand: "Kia",
      description: "Compact SUV with modern design and features.",
      price: 25000,
      stock: 7,
      stores: [{ name: "Kia Motors" }]
    },
    {
      id: 68,
      name: "Hyundai Sonata",
      image: "/images/Hyundai Sonata.webp",
      brand: "Hyundai",
      description: "Elegant mid-size sedan offering value and comfort.",
      price: 23000,
      stock: 6,
      stores: [{ name: "Hyundai Dealership" }]
    },
    {
      id: 69,
      name: "Audi A4",
      image: "/images/Audi A4.webp",
      brand: "Audi",
      description: "Stylish and efficient sedan with luxurious features.",
      price: 46000,
      stock: 3,
      stores: [{ name: "Audi Center" }]
    },
    {
      id: 70,
      name: "Range Rover Evoque",
      image: "/images/Range Rover Evoque.webp",
      brand: "Land Rover",
      description: "Luxury compact SUV with off-road capability.",
      price: 65000,
      stock: 2,
      stores: [{ name: "Land Rover Nigeria" }]
    },
    {
      id: 71,
      name: "Chevrolet Camaro",
      image: "/images/Chevrolet Camaro.webp",
      brand: "Chevrolet",
      description: "Performance coupe with bold styling.",
      price: 37000,
      stock: 3,
      stores: [{ name: "Chevy Store" }]
    },
    {
      id: 72,
      name: "Nissan Altima",
      image: "/images/Nissan Altima.webp",
      brand: "Nissan",
      description: "Smart and efficient mid-size sedan.",
      price: 21000,
      stock: 5,
      stores: [{ name: "Nissan Nigeria" }]
    },
    {
      id: 73,
      name: "Mazda CX-5",
      image: "/images/Mazda CX-5.webp",
      brand: "Mazda",
      description: "Compact crossover with upscale interior.",
      price: 27000,
      stock: 4,
      stores: [{ name: "Mazda AutoWorld" }]
    },
    {
      id: 74,
      name: "Volkswagen Passat",
      image: "/images/Volkswagen Passat.webp",
      brand: "Volkswagen",
      description: "German-engineered sedan with refined comfort.",
      price: 24000,
      stock: 6,
      stores: [{ name: "Volkswagen Nigeria" }]
    },
    {
      id: 75,
      name: "Subaru Outback",
      image: "/images/Subaru Outback.webp",
      brand: "Subaru",
      description: "All-wheel-drive SUV for adventure seekers.",
      price: 29000,
      stock: 3,
      stores: [{ name: "Subaru Store" }]
    },
    {
      id: 76,
      name: "Lexus RX 350",
      image: "/images/Lexus RX 350.webp",
      brand: "Lexus",
      description: "Luxury crossover with advanced features.",
      price: 50000,
      stock: 2,
      stores: [{ name: "Lexus Nigeria" }]
    },
    {
      id: 77,
      name: "Peugeot 3008",
      image: "/images/Peugeot 3008.webp",
      brand: "Peugeot",
      description: "French SUV with premium aesthetics.",
      price: 32000,
      stock: 4,
      stores: [{ name: "Peugeot Dealership" }]
    },
    {
      id: 78,
      name: "Jeep Wrangler",
      image: "/images/Jeep Wrangler.webp",
      brand: "Jeep",
      description: "Rugged off-road SUV built for rough terrain.",
      price: 43000,
      stock: 2,
      stores: [{ name: "Jeep Center" }]
    },
    {
      id: 79,
      name: "Volvo XC60",
      image: "/images/Volvo XC60.webp",
      brand: "Volvo",
      description: "Scandinavian luxury SUV with safety focus.",
      price: 47000,
      stock: 3,
      stores: [{ name: "Volvo Showroom" }]
    },
    {
      id: 80,
      name: "Mini Cooper",
      image: "/images/Mini Cooper.webp",
      brand: "Mini",
      description: "Compact city car with fun performance.",
      price: 28000,
      stock: 5,
      stores: [{ name: "Mini Nigeria" }]
    }
  ]
}
,
 {
  name: "TVs",
  items: [
    {
      id: 81,
      name: "Samsung QLED 55",
      image: "/images/Samsung QLED 55.webp",
      brand: "Samsung",
      description: "Ultra HD QLED smart TV with vibrant colors and crisp visuals.",
      price: 850,
      stock: 10,
      stores: [{ name: "Samsung Store" }, { name: "Konga" }]
    },
    {
      id: 82,
      name: "LG OLED 6",
      image: "/images/LG OLED 6.webp",
      brand: "LG",
      description: "Premium OLED display with deep blacks and Dolby Vision support.",
      price: 1200,
      stock: 6,
      stores: [{ name: "LG Store" }, { name: "Jumia" }]
    },
    {
      id: 83,
      name: "Sony Bravia 50",
      image: "/images/Sony Bravia 50.webp",
      brand: "Sony",
      description: "4K UHD Smart TV with HDR and X-Reality PRO.",
      price: 950,
      stock: 8,
      stores: [{ name: "Sony Center" }, { name: "Jumia" }]
    },
    {
      id: 84,
      name: "Hisense 43 Smart TV",
      image: "/images/Hisense 43 Smart TV.webp",
      brand: "Hisense",
      description: "Full HD smart TV with HDMI and USB support.",
      price: 400,
      stock: 12,
      stores: [{ name: "Hisense Store" }, { name: "Slot" }]
    },
    {
      id: 85,
      name: "Panasonic 55 LED TV",
      image: "/images/Panasonic 55 LED TV.webp",
      brand: "Panasonic",
      description: "Smart LED TV with vivid picture quality and slim design.",
      price: 600,
      stock: 9,
      stores: [{ name: "Panasonic Center" }]
    },
    {
      id: 86,
      name: "TCL 50 4K UHD",
      image: "/images/TCL 50 4K UHD.webp",
      brand: "TCL",
      description: "Roku smart TV with high resolution and voice control.",
      price: 520,
      stock: 15,
      stores: [{ name: "TCL Showroom" }]
    },
    {
      id: 87,
      name: "Skyworth 40 Android TV",
      image: "/images/Skyworth 40 Android TV.webp",
      brand: "Skyworth",
      description: "Affordable Android TV with smooth performance.",
      price: 350,
      stock: 11,
      stores: [{ name: "Kara Nigeria" }]
    },
    {
      id: 88,
      name: "Sharp Aquos 60",
      image: "/images/Sharp Aquos 60.webp",
      brand: "Sharp",
      description: "Massive 4K UHD screen with smart capabilities.",
      price: 1000,
      stock: 5,
      stores: [{ name: "Sharp Store" }]
    },
    {
      id: 89,
      name: "Samsung The Frame 55",
      image: "/images/Samsung The Frame 55.webp",
      brand: "Samsung",
      description: "Art-inspired smart TV with customizable bezels.",
      price: 1300,
      stock: 4,
      stores: [{ name: "Samsung Experience Center" }]
    },
    {
      id: 90,
      name: "LG NanoCell 75",
      image: "/images/LG NanoCell 75.webp",
      brand: "LG",
      description: "Cinematic smart TV with NanoCell display technology.",
      price: 2200,
      stock: 3,
      stores: [{ name: "LG Mega Store" }]
    },
    {
      id: 91,
      name: "Philips 50 Ambilight",
      image: "/images/Philips 50 Ambilight.webp",
      brand: "Philips",
      description: "Immersive Ambilight tech with Android OS.",
      price: 900,
      stock: 7,
      stores: [{ name: "Philips Store" }]
    },
    {
      id: 92,
      name: "Toshiba 43 Smart TV",
      image: "/images/Toshiba 43 Smart TV.webp",
      brand: "Toshiba",
      description: "Affordable LED TV with clear display and apps.",
      price: 420,
      stock: 14,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 93,
      name: "JVC 40 HD Smart TV",
      image: "/images/JVC 40 HD Smart TV.webp",
      brand: "JVC",
      description: "Compact smart TV ideal for small rooms.",
      price: 300,
      stock: 18,
      stores: [{ name: "Jumia" }, { name: "Konga" }]
    },
    // {
    //   id: 94,
    //   name: "Haier Thermocool 39",
    //   image: "/thermocool_39.jpg",
    //   brand: "Haier",
    //   description: "Budget-friendly smart TV with HDMI and VGA ports.",
    //   price: 270,
    //   stock: 10,
    //   stores: [{ name: "Thermocool Store" }]
    // },
    {
      id: 95,
      name: "Samsung Crystal UHD 65",
      image: "/images/Samsung Crystal UHD 65.webp",
      brand: "Samsung",
      description: "High-performance smart TV with vivid crystal display.",
      price: 1350,
      stock: 5,
      stores: [{ name: "Samsung Store" }]
    },
    {
      id: 96,
      name: "LG UHD 50",
      image: "/images/LG UHD 50.webp",
      brand: "LG",
      description: "AI-powered UHD TV with true color accuracy.",
      price: 890,
      stock: 7,
      stores: [{ name: "LG Nigeria" }]
    },
    {
      id: 97,
      name: "Polystar 32 LED TV",
      image: "/images/Polystar 32 LED TV.webp",
      brand: "Polystar",
      description: "Compact, energy-efficient LED TV for budget homes.",
      price: 180,
      stock: 20,
      stores: [{ name: "Kara Nigeria" }]
    },
    {
      id: 98,
      name: "Nexus 40 Smart TV",
      image: "/images/Nexus 40 Smart TV.webp",
      brand: "Nexus",
      description: "Sleek design with smart features at an affordable price.",
      price: 310,
      stock: 16,
      stores: [{ name: "Slot Nigeria" }]
    },
    {
      id: 99,
      name: "Maxi 43 Android TV",
      image: "/images/Maxi 43 Android TV.webp",
      brand: "Maxi",
      description: "Android-based TV with clear picture and WiFi.",
      price: 360,
      stock: 9,
      stores: [{ name: "Maxi Store" }]
    },
    {
      id: 100,
      name: "Syinix 32 Frameless TV",
      image: "/images/Syinix 32 Frameless TV.webp",
      brand: "Syinix",
      description: "Frameless smart TV with HDMI, USB, and vibrant display.",
      price: 210,
      stock: 13,
      stores: [{ name: "Syinix Nigeria" }]
    }
  ]
}
,
{
  name: "Watches",
  items: [
   {
      id: 101,
      name: "Samsung Galaxy Watch 6",
      image: "/images/Samsung Galaxy Watch 6.webp",
      brand: "Samsung",
      description: "Smartwatch with fitness tracking and Wear OS integration.",
      price: 349,
      stock: 15,
      stores: [{ name: "Samsung Store" }, { name: "Jumia" }]
    },
    {
      id: 102,
      name: "Fossil Gen 6",
      image: "/images/Fossil Gen 6.webp",
      brand: "Fossil",
      description: "Stylish smartwatch with advanced health tracking features.",
      price: 299,
      stock: 20,
      stores: [{ name: "Fossil Store" }, { name: "Amazon" }]
    },
    {
      id: 103,
      name: "Casio G-Shock",
      image: "/images/Casio G-Shock.webp",
      brand: "Casio",
      description: "Rugged sports watch with shock and water resistance.",
      price: 120,
      stock: 25,
      stores: [{ name: "Casio Outlet" }, { name: "Jumia" }]
    },
    {
      id: 104,
      name: "Garmin Fenix 7",
      image: "/images/Garmin Fenix 7.webp",
      brand: "Garmin",
      description: "Multisport GPS watch with solar charging and mapping.",
      price: 699,
      stock: 10,
      stores: [{ name: "Garmin Store" }]
    },
    {
      id: 105,
      name: "TAG Heuer Carrera",
      image: "/images/TAG Heuer Carrera.webp",
      brand: "TAG Heuer",
      description: "Luxury chronograph with precision timekeeping.",
      price: 4200,
      stock: 5,
      stores: [{ name: "TAG Heuer Store" }]
    },
    {
      id: 106,
      name: "Tissot T-Touch",
      image: "/images/Tissot T-Touch.webp",
      brand: "Tissot",
      description: "Hybrid smartwatch with altimeter, barometer, and compass.",
      price: 650,
      stock: 7,
      stores: [{ name: "Tissot Boutique" }]
    },
    {
      id: 107,
      name: "Seiko Prospex",
      image: "/images/Seiko Prospex.webp",
      brand: "Seiko",
      description: "Diver's watch with automatic movement and luminous hands.",
      price: 480,
      stock: 12,
      stores: [{ name: "Seiko Outlet" }]
    },
    {
      id: 108,
      name: "Huawei Watch GT 4",
      image: "/images/Huawei Watch GT 4.webp",
      brand: "Huawei",
      description: "Elegant smartwatch with long battery life and AMOLED screen.",
      price: 199,
      stock: 18,
      stores: [{ name: "Huawei Store" }]
    },
    {
      id: 109,
      name: "Michael Kors Lexington",
      image: "/images/Michael Kors Lexington.webp",
      brand: "Michael Kors",
      description: "Fashion smartwatch with Google Wear OS features.",
      price: 350,
      stock: 9,
      stores: [{ name: "Konga" }, { name: "Amazon" }]
    },
    {
      id: 110,
      name: "Fitbit Versa 4",
      image: "/images/Fitbit Versa 4.webp",
      brand: "Fitbit",
      description: "Fitness-focused smartwatch with heart rate and sleep tracking.",
      price: 179,
      stock: 30,
      stores: [{ name: "Fitbit Store" }, { name: "Jumia" }]
    },
    {
      id: 111,
      name: "Suunto 9 Peak",
      image: "/images/Suunto 9 Peak.webp",
      brand: "Suunto",
      description: "Adventure-ready watch with GPS and long battery life.",
      price: 529,
      stock: 6,
      stores: [{ name: "Suunto Official" }]
    },
    {
      id: 112,
      name: "Omega Seamaster",
      image: "/images/Omega Seamaster.webp",
      brand: "Omega",
      description: "Luxury watch with anti-magnetic technology and deep-sea design.",
      price: 7500,
      stock: 2,
      stores: [{ name: "Omega Boutique" }]
    },
    {
      id: 113,
      name: "Timex Expedition",
      image: "/images/Timex Expedition.webp",
      brand: "Timex",
      description: "Affordable outdoor watch with Indiglo backlight.",
      price: 85,
      stock: 28,
      stores: [{ name: "Amazon" }, { name: "Konga" }]
    },
    {
      id: 114,
      name: "Diesel On Axial",
      image: "/images/Diesel On Axial.webp",
      brand: "Diesel",
      description: "Bold smartwatch with voice assistant and customizable faces.",
      price: 279,
      stock: 11,
      stores: [{ name: "Diesel Outlet" }]
    },
    {
      id: 115,
      name: "Citizen Eco-Drive",
      image: "/images/Citizen Eco-Drive.webp",
      brand: "Citizen",
      description: "Solar-powered watch with sleek stainless steel finish.",
      price: 395,
      stock: 14,
      stores: [{ name: "Citizen Store" }]
    },
    {
      id: 116,
      name: "Movado Bold",
      image: "/images/Movado Bold.webp",
      brand: "Movado",
      description: "Minimalist luxury watch with modern appeal.",
      price: 650,
      stock: 8,
      stores: [{ name: "Movado Boutique" }]
    },
    {
      id: 117,
      name: "Pebble Time Steel",
      image: "/images/Pebble Time Steel.webp",
      brand: "Pebble",
      description: "Classic smartwatch with e-paper display and 10-day battery.",
      price: 149,
      stock: 20,
      stores: [{ name: "Online Stores" }]
    },
    {
      id: 118,
      name: "Guess Connect",
      image: "/images/Guess Connect.webp",
      brand: "Guess",
      description: "Hybrid smartwatch with voice command and call notifications.",
      price: 329,
      stock: 10,
      stores: [{ name: "Guess Outlet" }]
    },
    {
      id: 119,
      name: "Skagen Falster 3",
      image: "/images/Skagen Falster 3.webp",
      brand: "Skagen",
      description: "Scandinavian-designed smartwatch with Google Wear OS.",
      price: 295,
      stock: 13,
      stores: [{ name: "Skagen Store" }]
    },
    {
      id: 120,
      name: "Montblanc Summit 2",
      image: "/images/Montblanc Summit 2.webp",
      brand: "Montblanc",
      description: "High-end smartwatch with premium materials and Wear OS.",
      price: 895,
      stock: 4,
      stores: [{ name: "Montblanc Boutique" }]
    }
  ]
},
{
  name: "Shoes",
  items: [
    {
      id: 121,
      name: "Nike Air Max 270",
      image: "/images/Nike Air Max 270.webp",
      brand: "Nike",
      description: "Comfortable and stylish sneakers with Air cushioning for everyday wear.",
      price: 150,
      stock: 40,
      stores: [{ name: "Nike Store" }, { name: "Jumia" }]
    },
    {
      id: 122,
      name: "Adidas Ultraboost",
      image: "/images/Adidas Ultraboost.webp",
      brand: "Adidas",
      description: "High-performance running shoes with responsive cushioning.",
      price: 180,
      stock: 35,
      stores: [{ name: "Adidas Store" }, { name: "Konga" }]
    },
    {
      id: 123,
      name: "Puma RS-X",
      image: "/images/Puma RS-X.webp",
      brand: "Puma",
      description: "Retro-inspired sneakers with bold colors and modern cushioning.",
      price: 130,
      stock: 28,
      stores: [{ name: "Puma Store" }, { name: "Jumia" }]
    },
    {
      id: 124,
      name: "Converse Chuck Taylor",
      image: "/images/Converse Chuck Taylor.webp",
      brand: "Converse",
      description: "Classic canvas high-tops for timeless casual style.",
      price: 75,
      stock: 50,
      stores: [{ name: "Converse Store" }]
    },
    {
      id: 125,
      name: "Vans Old Skool",
      image: "/images/Vans Old Skool.webp",
      brand: "Vans",
      description: "Skate-inspired low-top sneakers with iconic side stripe.",
      price: 70,
      stock: 42,
      stores: [{ name: "Vans Outlet" }, { name: "Konga" }]
    },
    {
      id: 126,
      name: "Reebok Classic Leather",
      image: "/images/Reebok Classic Leather.webp",
      brand: "Reebok",
      description: "Versatile sneakers with soft leather and classic design.",
      price: 85,
      stock: 30,
      stores: [{ name: "Reebok Store" }]
    },
    {
      id: 127,
      name: "New Balance 574",
      image: "/images/New Balance 574.webp",
      brand: "New Balance",
      description: "Comfortable running-inspired shoes with retro styling.",
      price: 100,
      stock: 25,
      stores: [{ name: "New Balance Store" }, { name: "Jumia" }]
    },
    {
      id: 128,
      name: "Under Armour HOVR",
      image: "/images/Under Armour HOVR.webp",
      brand: "Under Armour",
      description: "Running shoes with energy-return cushioning and support.",
      price: 120,
      stock: 32,
      stores: [{ name: "UA Store" }]
    },
    {
      id: 129,
      name: "Jordan 1 Retro High",
      image: "/images/Jordan 1 Retro High.webp",
      brand: "Nike",
      description: "Iconic high-top sneakers with street and basketball appeal.",
      price: 200,
      stock: 15,
      stores: [{ name: "Nike Store" }]
    },
    {
      id: 130,
      name: "Crocs Classic Clog",
      image: "/images/Crocs Classic Clog.webp",
      brand: "Crocs",
      description: "Lightweight and waterproof casual clogs with comfort fit.",
      price: 45,
      stock: 60,
      stores: [{ name: "Crocs Outlet" }]
    },
    {
      id: 131,
      name: "Timberland Boots",
      image: "/images/Timberland Boots.webp",
      brand: "Timberland",
      description: "Durable waterproof boots for rugged outdoor use.",
      price: 160,
      stock: 20,
      stores: [{ name: "Timberland Store" }]
    },
    {
      id: 132,
      name: "Clarks Desert Boot",
      image: "/images/Clarks Desert Boot.webp",
      brand: "Clarks",
      description: "Classic suede chukka boots with crepe sole.",
      price: 140,
      stock: 18,
      stores: [{ name: "Clarks Store" }]
    },
    {
      id: 133,
      name: "Balenciaga Triple S",
      image: "/images/Balenciaga Triple S.webp",
      brand: "Balenciaga",
      description: "Chunky designer sneakers with oversized sole and luxury build.",
      price: 950,
      stock: 5,
      stores: [{ name: "Balenciaga Boutique" }]
    },
    {
      id: 134,
      name: "Gucci Ace Sneakers",
      image: "/images/Gucci Ace Sneakers.webp",
      brand: "Gucci",
      description: "Luxury leather sneakers with signature web stripe.",
      price: 700,
      stock: 7,
      stores: [{ name: "Gucci Store" }]
    },
    {
      id: 135,
      name: "Yeezy Boost 350",
      image: "/images/Yeezy Boost 350.webp",
      brand: "Adidas",
      description: "Kanye West’s futuristic sneakers with knit upper and Boost sole.",
      price: 300,
      stock: 12,
      stores: [{ name: "Adidas Store" }]
    },
    {
      id: 136,
      name: "Fila Disruptor II",
      image: "/images/Fila Disruptor II.webp",
      brand: "Fila",
      description: "Chunky retro sneakers with bold silhouette.",
      price: 95,
      stock: 22,
      stores: [{ name: "Fila Outlet" }]
    },
    {
      id: 137,
      name: "Asics Gel-Kayano",
      image: "/images/Asics Gel-Kayano.webp",
      brand: "Asics",
      description: "Stability running shoes with Gel cushioning system.",
      price: 130,
      stock: 19,
      stores: [{ name: "Asics Store" }]
    },
    {
      id: 138,
      name: "Hoka One One Clifton",
      image: "/images/Hoka One One Clifton.webp",
      brand: "Hoka",
      description: "Max-cushion shoes for long-distance runners.",
      price: 140,
      stock: 14,
      stores: [{ name: "Hoka Outlet" }]
    },
    {
      id: 139,
      name: "Birkenstock Arizona",
      image: "/images/Birkenstock Arizona.webp",
      brand: "Birkenstock",
      description: "Ergonomic sandals with cork footbed for casual comfort.",
      price: 85,
      stock: 38,
      stores: [{ name: "Birkenstock Store" }]
    },
    {
      id: 140,
      name: "Sketchers Go Walk",
      image: "/images/Sketchers Go Walk.webp",
      brand: "Sketchers",
      description: "Lightweight walking shoes with cushioned sole.",
      price: 70,
      stock: 29,
      stores: [{ name: "Sketchers Outlet" }]
    }
  ]
},
{
  name: "Smart Home Devices",
  items: [
    {
      id: 141,
      name: "Amazon Echo Dot (5th Gen)",
      image: "/images/Amazon Echo Dot (5th Gen).webp",
      brand: "Amazon",
      description: "Compact smart speaker with Alexa voice assistant.",
      price: 49.99,
      stock: 40,
      stores: [{ name: "Amazon" }, { name: "Jumia" }]
    },
    {
      id: 142,
      name: "Google Nest Hub",
      image: "/images/Google Nest Hub.webp",
      brand: "Google",
      description: "Smart display with Google Assistant and photo frame feature.",
      price: 89.99,
      stock: 28,
      stores: [{ name: "Google Store" }, { name: "Konga" }]
    },
    {
      id: 143,
      name: "Philips Hue Smart Bulb",
      image: "/images/Philips Hue Smart Bulb.webp",
      brand: "Philips",
      description: "Color-changing LED bulb controllable via app or voice.",
      price: 24.99,
      stock: 100,
      stores: [{ name: "Philips Store" }, { name: "Jumia" }]
    },
    {
      id: 144,
      name: "TP-Link Kasa Smart Plug",
      image: "/images/TP-Link Kasa Smart Plug.webp",
      brand: "TP-Link",
      description: "Wi-Fi smart plug to control devices remotely.",
      price: 17.99,
      stock: 60,
      stores: [{ name: "Konga" }, { name: "Jumia" }]
    },
    {
      id: 145,
      name: "Ring Video Doorbell",
      image: "/images/Ring Video Doorbell.webp",
      brand: "Ring",
      description: "Smart doorbell with video streaming and motion detection.",
      price: 99.99,
      stock: 22,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 146,
      name: "Ecobee Smart Thermostat",
      image: "/images/Ecobee Smart Thermostat.webp",
      brand: "Ecobee",
      description: "Energy-saving thermostat with Alexa built-in.",
      price: 199.99,
      stock: 15,
      stores: [{ name: "Best Buy" }]
    },
    {
      id: 147,
      name: "August Smart Lock Pro",
      image: "/images/August Smart Lock Pro.webp",
      brand: "August",
      description: "Keyless door lock system with remote access.",
      price: 229.99,
      stock: 10,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 148,
      name: "Wyze Cam v3",
      image: "/images/Wyze Cam v3.webp",
      brand: "Wyze",
      description: "Affordable home security camera with night vision.",
      price: 32.99,
      stock: 50,
      stores: [{ name: "Jumia" }, { name: "Wyze Store" }]
    },
    {
      id: 149,
      name: "Arlo Pro 4 Camera",
      image: "/images/Arlo Pro 4 Camera.webp",
      brand: "Arlo",
      description: "Wireless security camera with 2K HDR video.",
      price: 179.99,
      stock: 14,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 150,
      name: "Samsung SmartThings Hub",
      image: "/images/Samsung SmartThings Hub.webp",
      brand: "Samsung",
      description: "Central controller for all your smart home devices.",
      price: 69.99,
      stock: 19,
      stores: [{ name: "Samsung Store" }]
    },
    {
      id: 151,
      name: "Blink Indoor Camera",
      image: "/images/Blink Indoor Camera.webp",
      brand: "Blink",
      description: "Wire-free, battery-powered indoor security camera.",
      price: 79.99,
      stock: 33,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 152,
      name: "Leviton Decora Smart Dimmer",
      image: "/images/Leviton Decora Smart Dimmer.webp",
      brand: "Leviton",
      description: "Wi-Fi-enabled light dimmer switch.",
      price: 39.99,
      stock: 25,
      stores: [{ name: "Leviton Store" }]
    },
    {
      id: 153,
      name: "Eufy Smart Scale",
      image: "/images/Eufy Smart Scale.webp",
      brand: "Eufy",
      description: "Bluetooth smart scale that tracks body metrics.",
      price: 34.99,
      stock: 47,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 154,
      name: "iRobot Roomba i3+",
      image: "/images/iRobot Roomba i3+.webp",
      brand: "iRobot",
      description: "Smart robot vacuum with self-emptying base.",
      price: 399.99,
      stock: 12,
      stores: [{ name: "iRobot Store" }]
    },
    {
      id: 155,
      name: "Lenovo Smart Clock 2",
      image: "/images/Lenovo Smart Clock 2.webp",
      brand: "Lenovo",
      description: "Smart alarm clock with Google Assistant built-in.",
      price: 69.99,
      stock: 30,
      stores: [{ name: "Lenovo Store" }]
    },
    {
      id: 156,
      name: "Nanoleaf Shapes",
      image: "/images/Nanoleaf Shapes.webp",
      brand: "Nanoleaf",
      description: "Modular smart lighting panels with music sync.",
      price: 199.99,
      stock: 16,
      stores: [{ name: "Nanoleaf Store" }]
    },
    {
      id: 157,
      name: "Logitech Harmony Hub",
      image: "/images/Logitech Harmony Hub.webp",
      brand: "Logitech",
      description: "Smart remote hub for home theater automation.",
      price: 99.99,
      stock: 20,
      stores: [{ name: "Logitech Store" }]
    },
    {
      id: 158,
      name: "Yale Assure Lock SL",
      image: "/images/Yale Assure Lock SL.webp",
      brand: "Yale",
      description: "Key-free touchscreen deadbolt with Wi-Fi.",
      price: 179.99,
      stock: 9,
      stores: [{ name: "Yale Store" }]
    },
    {
      id: 159,
      name: "GE Cync Smart Switch",
      image: "/images/GE Cync Smart Switch.webp",
      brand: "GE",
      description: "Smart light switch that works without a hub.",
      price: 39.99,
      stock: 27,
      stores: [{ name: "GE Store" }]
    },
    {
      id: 160,
      name: "Tapo Smart Light Strip",
      image: "/images/Tapo Smart Light Strip.webp",
      brand: "TP-Link",
      description: "Colorful smart LED strip with app & voice control.",
      price: 29.99,
      stock: 55,
      stores: [{ name: "TP-Link Store" }]
    }
  ]
},
{
  name: "Health & Wellness",
  items: [
    {
      id: 161,
      name: "Smart Body Scale",
      image: "/images/Smart Body Scale.webp",
      brand: "FitTrack",
      description: "Track weight, BMI, and body fat with Bluetooth syncing.",
      price: 59.99,
      stock: 20,
      stores: [{ name: "Amazon" }, { name: "Jumia" }]
    },
    {
      id: 162,
      name: "Essential Oil Diffuser",
      image: "/images/Essential Oil Diffuser.webp",
      brand: "InnoGear",
      description: "Relax with aromatic mist and LED light therapy.",
      price: 29.99,
      stock: 35,
      stores: [{ name: "Jumia" }, { name: "HealthPlus" }]
    },
    {
      id: 163,
      name: "Electric Toothbrush",
      image: "/images/Electric Toothbrush.webp",
      brand: "Oral-B",
      description: "Deep clean technology with multiple brushing modes.",
      price: 89.99,
      stock: 18,
      stores: [{ name: "Oral-B Store" }, { name: "Jumia" }]
    },
    {
      id: 164,
      name: "Digital Thermometer",
      image: "/images/Digital Thermometer.webp",
      brand: "iHealth",
      description: "Contactless infrared forehead thermometer for all ages.",
      price: 24.99,
      stock: 50,
      stores: [{ name: "Amazon" }, { name: "PharmacyMart" }]
    },
    {
      id: 165,
      name: "Massage Gun",
      image: "/images/Massage Gun.webp",
      brand: "Theragun",
      description: "Relieves sore muscles with deep tissue percussion therapy.",
      price: 199.99,
      stock: 12,
      stores: [{ name: "Konga" }, { name: "Fitness Hub" }]
    },
    {
      id: 166,
      name: "UV Sterilizer Box",
      image: "/images/UV Sterilizer Box.webp",
      brand: "PhoneSoap",
      description: "Sterilize phones, jewelry, and tools with UV light.",
      price: 69.99,
      stock: 22,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 167,
      name: "Smart Blood Pressure Monitor",
      image: "/images/Smart Blood Pressure Monitor.webp",
      brand: "Omron",
      description: "Bluetooth-enabled BP monitor with app sync.",
      price: 99.99,
      stock: 15,
      stores: [{ name: "HealthPlus" }, { name: "Konga" }]
    },
    {
      id: 168,
      name: "White Noise Machine",
      image: "/images/White Noise Machine.webp",
      brand: "LectroFan",
      description: "Improves sleep with soothing white noise & fan sounds.",
      price: 49.99,
      stock: 40,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 169,
      name: "Portable Nebulizer",
      image: "/images/Portable Nebulizer.webp",
      brand: "Philips",
      description: "Treat asthma or respiratory issues on the go.",
      price: 129.99,
      stock: 10,
      stores: [{ name: "PharmacyMart" }]
    },
    {
      id: 170,
      name: "Infrared Heating Pad",
      image: "/images/Infrared Heating Pad.webp",
      brand: "Sunbeam",
      description: "Provides heat therapy for muscle relief and cramps.",
      price: 39.99,
      stock: 25,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 171,
      name: "Water Flosser",
      image: "/images/Water Flosser.webp",
      brand: "Waterpik",
      description: "Advanced oral care device for fresh breath and healthy gums.",
      price: 69.99,
      stock: 17,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 172,
      name: "Smart Posture Corrector",
      image: "/images/Smart Posture Corrector.webp",
      brand: "Upright Go",
      description: "Tracks posture and sends vibration reminders.",
      price: 49.99,
      stock: 20,
      stores: [{ name: "Amazon" }, { name: "Konga" }]
    },
    {
      id: 173,
      name: "Fitness Resistance Bands",
      image: "/images/Smart Posture Corrector.webp",
      brand: "Fit Simplify",
      description: "Set of 5 bands for home workouts and rehab.",
      price: 19.99,
      stock: 60,
      stores: [{ name: "Jumia" }, { name: "Fitness Hub" }]
    },
    {
      id: 174,
      name: "Sleep Tracker Ring",
      image: "/images/Sleep Tracker Ring.webp",
      brand: "Oura Ring",
      description: "Monitors sleep, activity, and readiness score.",
      price: 299.99,
      stock: 8,
      stores: [{ name: "Oura Store" }]
    },
    {
      id: 175,
      name: "Blue Light Glasses",
      image: "/images/Blue Light Glasses.webp",
      brand: "Felix Gray",
      description: "Protect eyes from digital screen exposure.",
      price: 49.99,
      stock: 45,
      stores: [{ name: "Amazon" }, { name: "Jumia" }]
    },
    {
      id: 176,
      name: "Foam Roller",
      image: "/images/Foam Roller.webp",
      brand: "TriggerPoint",
      description: "Massage and stretch muscles post-workout.",
      price: 34.99,
      stock: 30,
      stores: [{ name: "Fitness Hub" }]
    },
    {
      id: 177,
      name: "Digital Pulse Oximeter",
      image: "/images/Digital Pulse Oximeter.webp",
      brand: "Zacurate",
      description: "Check oxygen levels and pulse rate easily.",
      price: 19.99,
      stock: 50,
      stores: [{ name: "PharmacyMart" }]
    },
    {
      id: 178,
      name: "Herbal Detox Tea Pack",
      image: "/images/Herbal Detox Tea Pack.webp",
      brand: "Yogi",
      description: "Supports digestion and helps detox naturally.",
      price: 14.99,
      stock: 80,
      stores: [{ name: "Jumia" }, { name: "HealthPlus" }]
    },
    {
      id: 179,
      name: "Smart Thermometer Patch",
      image: "/images/Smart Thermometer Patch.webp",
      brand: "TempTraq",
      description: "Wearable patch to track body temperature remotely.",
      price: 69.99,
      stock: 15,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 180,
      name: "Aromatherapy Shower Steamers",
      image: "/images/Aromatherapy Shower Steamers.webp",
      brand: "BodyRestore",
      description: "Spa-like experience with essential oil-infused steam.",
      price: 24.99,
      stock: 35,
      stores: [{ name: "Konga" }]
    }
  ]
}
,
{
  name: "Beauty Products",
  items: [
    {
      id: 181,
      name: "Fenty Beauty Foundation",
      image: "/images/Fenty Beauty Foundation.webp",
      brand: "Fenty",
      description: "Long-wear foundation available in 50 shades for all skin tones.",
      price: 38,
      stock: 50,
      stores: [{ name: "Sephora" }, { name: "Jumia" }]
    },
    {
      id: 182,
      name: "Maybelline Lash Sensational Mascara",
      image: "/images/Maybelline Lash Sensational Mascara.webp",
      brand: "Maybelline",
      description: "Volumizing mascara with a curved brush for full fan effect.",
      price: 12,
      stock: 120,
      stores: [{ name: "Amazon" }, { name: "Konga" }]
    },
    {
      id: 183,
      name: "MAC Retro Matte Lipstick",
      image: "/images/MAC Retro Matte Lipstick.webp",
      brand: "MAC",
      description: "Bold color lipstick with a long-lasting matte finish.",
      price: 19,
      stock: 85,
      stores: [{ name: "MAC Store" }, { name: "Sephora" }]
    },
    {
      id: 184,
      name: "The Ordinary Niacinamide Serum",
      image: "/images/The Ordinary Niacinamide Serum.webp",
      brand: "The Ordinary",
      description: "Brightening serum for oily and acne-prone skin.",
      price: 7,
      stock: 200,
      stores: [{ name: "Deciem" }, { name: "Amazon" }]
    },
    {
      id: 185,
      name: "Huda Beauty Eyeshadow Palette",
      image: "/images/Huda Beauty Eyeshadow Palette.webp",
      brand: "Huda Beauty",
      description: "High-pigment eyeshadow palette with 18 stunning shades.",
      price: 65,
      stock: 35,
      stores: [{ name: "Huda Store" }, { name: "Jumia" }]
    },
    {
      id: 186,
      name: "Neutrogena Hydro Boost Gel",
      image: "/images/Neutrogena Hydro Boost Gel.webp",
      brand: "Neutrogena",
      description: "Hydrating gel moisturizer with hyaluronic acid.",
      price: 18,
      stock: 90,
      stores: [{ name: "Neutrogena Store" }, { name: "Amazon" }]
    },
    {
      id: 187,
      name: "L'Oréal Paris Revitalift Cream",
      image: "/images/L'Oréal Paris Revitalift Cream.webp",
      brand: "L'Oréal",
      description: "Anti-wrinkle and firming cream for mature skin.",
      price: 25,
      stock: 70,
      stores: [{ name: "L'Oréal Store" }, { name: "Jumia" }]
    },
    {
      id: 188,
      name: "Dove Beauty Bar",
      image: "/images/Dove Beauty Bar.webp",
      brand: "Dove",
      description: "Gentle cleansing bar with ¼ moisturizing cream.",
      price: 3,
      stock: 300,
      stores: [{ name: "Dove Store" }, { name: "Konga" }]
    },
    {
      id: 189,
      name: "Nivea Soft Cream",
      image: "/images/Nivea Soft Cream.webp",
      brand: "Nivea",
      description: "All-purpose moisturizing cream with Vitamin E and Jojoba oil.",
      price: 6,
      stock: 150,
      stores: [{ name: "Nivea Store" }, { name: "Jumia" }]
    },
    {
      id: 190,
      name: "Black Opal True Color Stick Foundation",
      image: "/images/Black Opal True Color Stick Foundation.webp",
      brand: "Black Opal",
      description: "Full coverage foundation for melanin-rich skin tones.",
      price: 14,
      stock: 65,
      stores: [{ name: "Black Opal Store" }, { name: "Amazon" }]
    },
    {
      id: 191,
      name: "Olay Regenerist Serum",
      image: "/images/Olay Regenerist Serum.webp",
      brand: "Olay",
      description: "Anti-aging serum that hydrates and firms skin.",
      price: 30,
      stock: 80,
      stores: [{ name: "Olay Store" }, { name: "Sephora" }]
    },
    {
      id: 192,
      name: "Simple Micellar Cleansing Water",
      image: "/images/Simple Micellar Cleansing Water.webp",
      brand: "Simple",
      description: "Gentle cleanser for sensitive skin with no harsh chemicals.",
      price: 10,
      stock: 110,
      stores: [{ name: "Simple Store" }, { name: "Jumia" }]
    },
    {
      id: 193,
      name: "EOS Lip Balm",
      image: "/images/EOS Lip Balm.webp",
      brand: "EOS",
      description: "Natural lip balm in a unique round container.",
      price: 5,
      stock: 160,
      stores: [{ name: "EOS Store" }, { name: "Konga" }]
    },
    {
      id: 194,
      name: "Fair & White So White Cream",
      image: "/images/Fair & White So White Cream.webp",
      brand: "Fair & White",
      description: "Brightening cream for even-toned skin.",
      price: 22,
      stock: 70,
      stores: [{ name: "Fair & White Store" }, { name: "Amazon" }]
    },
    {
      id: 195,
      name: "Shea Moisture Raw Shea Butter Lotion",
      image: "/images/Shea Moisture Raw Shea Butter Lotion.webp",
      brand: "Shea Moisture",
      description: "Deeply moisturizing lotion with raw shea butter and frankincense.",
      price: 16,
      stock: 85,
      stores: [{ name: "SheaMoisture" }, { name: "Jumia" }]
    },
    {
      id: 196,
      name: "Milani Baked Blush",
      image: "/images/Milani Baked Blush.webp",
      brand: "Milani",
      description: "Shimmering blush for radiant, sun-kissed cheeks.",
      price: 10,
      stock: 90,
      stores: [{ name: "Milani Store" }, { name: "Amazon" }]
    },
    {
      id: 197,
      name: "Pond's Bright Beauty Cream",
      image: "/images/Pond's Bright Beauty Cream.webp",
      brand: "Pond's",
      description: "Lightening cream for a fresh, glowing look.",
      price: 8,
      stock: 120,
      stores: [{ name: "Pond's Store" }, { name: "Konga" }]
    },
    {
      id: 198,
      name: "Zaron Face Primer",
      image: "/images/Zaron Face Primer.webp",
      brand: "Zaron",
      description: "Oil-control primer for long-lasting makeup.",
      price: 12,
      stock: 95,
      stores: [{ name: "Zaron Store" }, { name: "Jumia" }]
    },
    {
      id: 199,
      name: "NYX Professional Setting Spray",
      image: "/images/NYX Professional Setting Spray.webp",
      brand: "NYX",
      description: "Matte finish setting spray to keep makeup in place.",
      price: 14,
      stock: 80,
      stores: [{ name: "NYX Store" }, { name: "Amazon" }]
    },
    {
      id: 200,
      name: "Revlon ColorStay Foundation",
      image: "/images/Revlon ColorStay Foundation.webp",
      brand: "Revlon",
      description: "Long-wear liquid foundation for combination/oily skin.",
      price: 13,
      stock: 75,
      stores: [{ name: "Revlon Store" }, { name: "Konga" }]
    }
  ]
}
,
{
  name: "Toys & Games",
  items: [
    {
      id: 201,
      name: "Hot Wheels Track Set",
      image: "/images/Hot Wheels Track Set.webp",
      brand: "Hot Wheels",
      description: "Exciting racing track set for endless car action.",
      price: 29.99,
      stock: 40,
      stores: [{ name: "Walmart" }, { name: "Jumia" }]
    },
    {
      id: 202,
      name: "Play-Doh Fun Tub",
      image: "/images/Play-Doh Fun Tub.webp",
      brand: "Hasbro",
      description: "Creative tub of Play-Doh for molding and crafting.",
      price: 14.99,
      stock: 60,
      stores: [{ name: "Amazon" }, { name: "Target" }]
    },
    {
      id: 203,
      name: "Barbie Dreamhouse",
      image: "/images/Barbie Dreamhouse.webp",
      brand: "Barbie",
      description: "Deluxe Barbie playhouse with lights, sounds, and accessories.",
      price: 199.99,
      stock: 15,
      stores: [{ name: "Barbie Store" }, { name: "Jumia" }]
    },
    {
      id: 204,
      name: "Nerf Elite Blaster",
      image: "/images/Nerf Elite Blaster.webp",
      brand: "Nerf",
      description: "Powerful foam dart blaster for competitive play.",
      price: 34.99,
      stock: 25,
      stores: [{ name: "GameStop" }, { name: "Konga" }]
    },
    {
      id: 205,
      name: "Remote Control Car",
      image: "/images/Remote Control Car.webp",
      brand: "SpeedMaster",
      description: "High-speed RC car with rechargeable battery.",
      price: 49.99,
      stock: 30,
      stores: [{ name: "Jumia" }, { name: "Amazon" }]
    },
    {
      id: 206,
      name: "UNO Card Game",
      image: "/images/UNO Card Game.webp",
      brand: "Mattel",
      description: "Classic card game for family and friends.",
      price: 9.99,
      stock: 100,
      stores: [{ name: "Walmart" }, { name: "Shoprite" }]
    },
    {
      id: 207,
      name: "Kids Puzzle Set (100 pcs)",
      image: "/images/Kids Puzzle Set (100 pcs).webp",
      brand: "PuzzleTime",
      description: "Colorful puzzle set to develop kids’ problem-solving skills.",
      price: 12.99,
      stock: 45,
      stores: [{ name: "Jumia" }, { name: "Target" }]
    },
    {
      id: 208,
      name: "Magic Drawing Board",
      image: "/images/Magic Drawing Board.webp",
      brand: "CreativeKids",
      description: "Reusable LED drawing board for creative fun.",
      price: 18.99,
      stock: 50,
      stores: [{ name: "Amazon" }, { name: "Konga" }]
    },
    {
      id: 209,
      name: "Talking Tom Plush Toy",
      image: "/images/Talking Tom Plush Toy.webp",
      brand: "FunToys",
      description: "Soft and interactive Talking Tom with voice playback.",
      price: 24.99,
      stock: 35,
      stores: [{ name: "Jumia" }, { name: "AliExpress" }]
    },
    {
      id: 210,
      name: "Kids Cooking Set",
      image: "/cooking_set.jpg",
      brand: "LittleChef",
      description: "Play kitchen set with utensils, pots, and pretend food.",
      price: 39.99,
      stock: 20,
      stores: [{ name: "GameStop" }, { name: "Target" }]
    },
    {
      id: 211,
      name: "Stuffed Animal Dog",
      image: "/stuffed_dog.jpg",
      brand: "SnugglePals",
      description: "Fluffy plush dog toy for snuggles and comfort.",
      price: 17.99,
      stock: 80,
      stores: [{ name: "Jumia" }, { name: "Amazon" }]
    },
    {
      id: 212,
      name: "Mini Drone for Kids",
      image: "/mini_drone.jpg",
      brand: "FlyFun",
      description: "Safe and easy-to-use mini drone for children.",
      price: 59.99,
      stock: 22,
      stores: [{ name: "Konga" }, { name: "Walmart" }]
    },
    {
      id: 213,
      name: "Foosball Table (Mini)",
      image: "/mini_foosball.jpg",
      brand: "SportZone",
      description: "Tabletop foosball game for family entertainment.",
      price: 44.99,
      stock: 18,
      stores: [{ name: "Amazon" }, { name: "GameStore" }]
    },
    {
      id: 214,
      name: "RC Helicopter",
      image: "/rc_helicopter.jpg",
      brand: "AeroFun",
      description: "Remote-controlled helicopter with stable flight controls.",
      price: 69.99,
      stock: 16,
      stores: [{ name: "AliExpress" }, { name: "Konga" }]
    },
    {
      id: 215,
      name: "Magnetic Building Blocks",
      image: "/magnetic_blocks.jpg",
      brand: "MagniBuild",
      description: "Creative building toy with magnetic connection pieces.",
      price: 32.99,
      stock: 40,
      stores: [{ name: "Jumia" }, { name: "Amazon" }]
    },
    {
      id: 216,
      name: "Dinosaur Figures Set",
      image: "/dino_figures.jpg",
      brand: "DinoLand",
      description: "Realistic dinosaur toys for imaginative play.",
      price: 22.99,
      stock: 30,
      stores: [{ name: "GameStore" }, { name: "Walmart" }]
    },
    {
      id: 217,
      name: "Play Tent for Kids",
      image: "/play_tent.jpg",
      brand: "TinyHome",
      description: "Indoor/outdoor foldable play tent for toddlers.",
      price: 49.99,
      stock: 28,
      stores: [{ name: "Konga" }, { name: "Shoprite" }]
    },
    {
      id: 218,
      name: "Basketball Hoop Set",
      image: "/basketball_hoop.jpg",
      brand: "MiniSports",
      description: "Adjustable indoor basketball hoop for kids.",
      price: 39.99,
      stock: 33,
      stores: [{ name: "Amazon" }, { name: "Jumia" }]
    },
    {
      id: 219,
      name: "Robot Action Figure",
      image: "/robot_action_figure.jpg",
      brand: "RoboMax",
      description: "Movable robot toy with lights and sound effects.",
      price: 27.99,
      stock: 38,
      stores: [{ name: "Konga" }, { name: "AliExpress" }]
    },
    {
      id: 220,
      name: "Mini Keyboard Toy",
      image: "/mini_keyboard.jpg",
      brand: "SoundJoy",
      description: "Musical keyboard for toddlers to explore sounds.",
      price: 19.99,
      stock: 45,
      stores: [{ name: "Target" }, { name: "Amazon" }]
    }
  ]
}
,
{
  name: "Pet Supplies",
  items: [
    {
      id: 220,
      name: "Pedigree Adult Dog Food",
      image: "/pedigree_dog_food.jpg",
      brand: "Pedigree",
      description: "Balanced dry dog food with essential nutrients for adult dogs.",
      price: 35.99,
      stock: 60,
      stores: [{ name: "PetMart" }, { name: "Jumia" }]
    },
    {
      id: 221,
      name: "Whiskas Wet Cat Food",
      image: "/whiskas_wet_food.jpg",
      brand: "Whiskas",
      description: "Delicious wet food for cats enriched with vitamins and minerals.",
      price: 25.5,
      stock: 50,
      stores: [{ name: "Cat World" }, { name: "Konga" }]
    },
    {
      id: 222,
      name: "Trixie Cat Tree",
      image: "/trixie_cat_tree.jpg",
      brand: "Trixie",
      description: "Multi-level cat tree with scratching posts and lounging platforms.",
      price: 120,
      stock: 10,
      stores: [{ name: "Trixie Official" }, { name: "Jumia" }]
    },
    {
      id: 223,
      name: "Dog Leash with Harness",
      image: "/dog_harness.jpg",
      brand: "Pawfect",
      description: "Adjustable dog harness and leash set for all sizes of dogs.",
      price: 20.99,
      stock: 100,
      stores: [{ name: "Pet Supplies Plus" }]
    },
    {
      id: 224,
      name: "Pet Hair Remover Roller",
      image: "/pet_hair_roller.jpg",
      brand: "FurAway",
      description: "Reusable roller for removing pet hair from furniture and clothes.",
      price: 9.99,
      stock: 200,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 225,
      name: "Aquarium Starter Kit",
      image: "/aquarium_kit.jpg",
      brand: "AquaGlow",
      description: "Complete starter aquarium kit with LED lighting and filter system.",
      price: 89.99,
      stock: 25,
      stores: [{ name: "Fish World" }, { name: "Konga" }]
    },
    {
      id: 226,
      name: "Bird Cage with Stand",
      image: "/bird_cage.jpg",
      brand: "FeatheredHome",
      description: "Spacious bird cage for small to medium-sized birds with stand.",
      price: 65.5,
      stock: 15,
      stores: [{ name: "BirdMart" }]
    },
    {
      id: 227,
      name: "Cat Litter Box with Lid",
      image: "/cat_litter_box.jpg",
      brand: "PurrClean",
      description: "Enclosed litter box with odor control and easy-clean design.",
      price: 29.99,
      stock: 40,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 228,
      name: "Dog Chew Toys Set",
      image: "/dog_chew_toys.jpg",
      brand: "ChewMate",
      description: "Durable and safe chew toys set for dogs to prevent boredom.",
      price: 17.5,
      stock: 80,
      stores: [{ name: "PetCo" }, { name: "Konga" }]
    },
    {
      id: 229,
      name: "Catnip Toys for Cats",
      image: "/catnip_toys.jpg",
      brand: "MeowFun",
      description: "Interactive catnip-filled toys that stimulate play behavior.",
      price: 12.99,
      stock: 100,
      stores: [{ name: "PetMart" }]
    },
    {
      id: 230,
      name: "Automatic Pet Feeder",
      image: "/auto_pet_feeder.jpg",
      brand: "FeedBuddy",
      description: "Programmable pet feeder with portion control and voice recorder.",
      price: 75.99,
      stock: 30,
      stores: [{ name: "PetHub" }]
    },
    {
      id: 231,
      name: "Dog Cooling Mat",
      image: "/dog_cooling_mat.jpg",
      brand: "ChillPaws",
      description: "Self-cooling mat for pets to beat the heat during summer.",
      price: 22.0,
      stock: 70,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 232,
      name: "Pet Grooming Kit",
      image: "/pet_grooming_kit.jpg",
      brand: "GroomEase",
      description: "Complete grooming tools for cats and dogs with clippers and brush.",
      price: 48.75,
      stock: 45,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 233,
      name: "Fish Food Pellets",
      image: "/fish_food.jpg",
      brand: "AquaBite",
      description: "Nutritious floating pellets for tropical fish species.",
      price: 6.5,
      stock: 150,
      stores: [{ name: "Aqua Store" }]
    },
    {
      id: 234,
      name: "Hamster Cage with Accessories",
      image: "/hamster_cage.jpg",
      brand: "TinyHome",
      description: "Colorful hamster cage with wheel, water bottle, and tunnels.",
      price: 55,
      stock: 12,
      stores: [{ name: "Pet Supplies Plus" }]
    },
    {
      id: 235,
      name: "Dog Winter Jacket",
      image: "/dog_jacket.jpg",
      brand: "PawStyle",
      description: "Warm and stylish winter coat for dogs with adjustable fit.",
      price: 24.99,
      stock: 60,
      stores: [{ name: "PetMart" }, { name: "Amazon" }]
    },
    {
      id: 236,
      name: "Cat Scratching Post",
      image: "/cat_scratcher.jpg",
      brand: "Scratchy",
      description: "Durable scratching post to protect furniture and engage cats.",
      price: 30,
      stock: 40,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 237,
      name: "Dog Training Pads",
      image: "/dog_training_pads.jpg",
      brand: "PeePal",
      description: "Absorbent and leak-proof training pads for housebreaking puppies.",
      price: 19.99,
      stock: 90,
      stores: [{ name: "Konga" }]
    },
    {
      id: 238,
      name: "Pet Water Fountain",
      image: "/pet_water_fountain.jpg",
      brand: "HydroPet",
      description: "Filtered water fountain to encourage pets to drink more water.",
      price: 39.99,
      stock: 35,
      stores: [{ name: "PetHub" }]
    },
    {
      id: 239,
      name: "Portable Pet Carrier",
      image: "/pet_carrier.jpg",
      brand: "TravelPaws",
      description: "Lightweight and breathable carrier for traveling with pets.",
      price: 45.99,
      stock: 25,
      stores: [{ name: "Amazon" }]
    }
  ]
}
,
{
  name: "Camping & Outdoor",
  items: [
    {
      id: 241,
      name: "Coleman Sundome Tent",
      image: "/tent_coleman.jpg",
      brand: "Coleman",
      description: "Spacious dome tent with WeatherTec system and easy setup.",
      price: 129.99,
      stock: 25,
      stores: [{ name: "Amazon" }, { name: "Outdoor World" }]
    },
    {
      id: 242,
      name: "Therm-a-Rest Sleeping Pad",
      image: "/sleeping_pad.jpg",
      brand: "Therm-a-Rest",
      description: "Comfortable sleeping pad with self-inflating design for outdoor use.",
      price: 89.99,
      stock: 30,
      stores: [{ name: "REI" }, { name: "Jumia" }]
    },
    {
      id: 243,
      name: "Jetboil Flash Cooking System",
      image: "/jetboil.jpg",
      brand: "Jetboil",
      description: "Compact camping stove for quick boiling and cooking on the go.",
      price: 114.95,
      stock: 18,
      stores: [{ name: "Amazon" }, { name: "Konga" }]
    },
    {
      id: 244,
      name: "YETI Tundra Cooler",
      image: "/yeti_cooler.jpg",
      brand: "YETI",
      description: "Durable, heavy-duty cooler that keeps items cold for days.",
      price: 299.99,
      stock: 10,
      stores: [{ name: "YETI Store" }]
    },
    {
      id: 245,
      name: "Black Diamond Headlamp",
      image: "/headlamp.jpg",
      brand: "Black Diamond",
      description: "High-powered LED headlamp with adjustable brightness for camping and hiking.",
      price: 39.99,
      stock: 50,
      stores: [{ name: "Konga" }, { name: "Jumia" }]
    },
    {
      id: 246,
      name: "Osprey Hiking Backpack",
      image: "/osprey_backpack.jpg",
      brand: "Osprey",
      description: "Lightweight backpack with ergonomic design and hydration reservoir.",
      price: 169.99,
      stock: 20,
      stores: [{ name: "REI" }, { name: "Amazon" }]
    },
    {
      id: 247,
      name: "Camping Lantern LED",
      image: "/camping_lantern.jpg",
      brand: "Etekcity",
      description: "Bright LED lantern with collapsible design and long battery life.",
      price: 25.99,
      stock: 100,
      stores: [{ name: "Jumia" }, { name: "Amazon" }]
    },
    {
      id: 248,
      name: "Portable Camping Table",
      image: "/camping_table.jpg",
      brand: "ALPS Mountaineering",
      description: "Folding outdoor table ideal for picnics and camp setups.",
      price: 54.99,
      stock: 60,
      stores: [{ name: "Konga" }, { name: "Outdoor World" }]
    },
    {
      id: 249,
      name: "Sleeping Bag 0°F",
      image: "/sleeping_bag.jpg",
      brand: "Teton Sports",
      description: "Warm sleeping bag designed for cold weather adventures.",
      price: 79.99,
      stock: 35,
      stores: [{ name: "REI" }]
    },
    {
      id: 250,
      name: "Folding Camping Chair",
      image: "/camping_chair.jpg",
      brand: "KingCamp",
      description: "Sturdy and comfortable chair with cupholder and carrying case.",
      price: 45.00,
      stock: 80,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 251,
      name: "Survival Gear Kit",
      image: "/survival_kit.jpg",
      brand: "EVERLIT",
      description: "Complete survival set including fire starter, knife, and compass.",
      price: 39.99,
      stock: 45,
      stores: [{ name: "Konga" }, { name: "Jumia" }]
    },
    {
      id: 252,
      name: "Camping Hammock",
      image: "/camping_hammock.jpg",
      brand: "ENO",
      description: "Durable, portable hammock for relaxation in the wild.",
      price: 64.95,
      stock: 22,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 253,
      name: "Outdoor Fire Pit",
      image: "/fire_pit.jpg",
      brand: "Outland Living",
      description: "Compact propane fire pit for safe and warm campfires.",
      price: 149.99,
      stock: 12,
      stores: [{ name: "Outdoor World" }]
    },
    {
      id: 254,
      name: "Water Purifier Bottle",
      image: "/water_purifier.jpg",
      brand: "LifeStraw",
      description: "Removes bacteria and viruses from any water source instantly.",
      price: 49.95,
      stock: 55,
      stores: [{ name: "REI" }, { name: "Amazon" }]
    },
    {
      id: 255,
      name: "Camping Cookware Set",
      image: "/camping_cookware.jpg",
      brand: "Odoland",
      description: "All-in-one pots, pans, and utensils set for camp cooking.",
      price: 38.99,
      stock: 70,
      stores: [{ name: "Konga" }, { name: "Jumia" }]
    },
    {
      id: 256,
      name: "Backpacking Stove",
      image: "/backpacking_stove.jpg",
      brand: "MSR",
      description: "Compact and efficient stove for lightweight cooking outdoors.",
      price: 64.99,
      stock: 25,
      stores: [{ name: "REI" }]
    },
    {
      id: 257,
      name: "Bug Repellent Spray",
      image: "/bug_spray.jpg",
      brand: "OFF!",
      description: "Powerful insect repellent for mosquito-free nights.",
      price: 9.99,
      stock: 200,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 258,
      name: "Solar Charger Panel",
      image: "/solar_charger.jpg",
      brand: "Anker",
      description: "Recharge devices using sunlight during your adventures.",
      price: 69.99,
      stock: 33,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 259,
      name: "First Aid Kit Outdoor",
      image: "/first_aid.jpg",
      brand: "Swiss Safe",
      description: "Compact medical kit with all essentials for emergencies.",
      price: 34.95,
      stock: 90,
      stores: [{ name: "REI" }]
    },
    {
      id: 260,
      name: "Handheld GPS Navigator",
      image: "/gps_navigator.jpg",
      brand: "Garmin",
      description: "Track your location and routes with precise GPS technology.",
      price: 249.99,
      stock: 14,
      stores: [{ name: "Garmin Store" }, { name: "Amazon" }]
    }
  ]
}
,
{
  name: "DIY Tools & Equipment",
  items: [
    {
      id: 261,
      name: "Cordless Impact Wrench",
      image: "/impact_wrench.jpg",
      brand: "Milwaukee",
      description: "High torque wrench for tough fastening jobs.",
      price: 199.99,
      stock: 11,
      stores: [{ name: "Tool Zone" }]
    },
    {
      id: 262,
      name: "Table Saw",
      image: "/table_saw.jpg",
      brand: "DeWalt",
      description: "Heavy-duty table saw for accurate wood cutting.",
      price: 499.99,
      stock: 3,
      stores: [{ name: "Konga" }]
    },
    {
      id: 263,
      name: "Corded Jigsaw",
      image: "/corded_jigsaw.jpg",
      brand: "Bosch",
      description: "Precision jigsaw for curves and fine cuts.",
      price: 74.99,
      stock: 15,
      stores: [{ name: "Bosch Store" }]
    },
    {
      id: 264,
      name: "Socket Wrench Set (40pcs)",
      image: "/socket_wrench.jpg",
      brand: "Craftsman",
      description: "Comprehensive socket set for various repair needs.",
      price: 59.99,
      stock: 18,
      stores: [{ name: "Tool Depot" }]
    },
    {
      id: 265,
      name: "Air Compressor",
      image: "/air_compressor.jpg",
      brand: "Porter-Cable",
      description: "Portable air compressor for inflating and powering tools.",
      price: 159.99,
      stock: 7,
      stores: [{ name: "Tool Hub" }]
    },
    {
      id: 266,
      name: "Bench Grinder",
      image: "/bench_grinder.jpg",
      brand: "WEN",
      description: "Dual-wheel grinder for sharpening and polishing tools.",
      price: 64.99,
      stock: 9,
      stores: [{ name: "Konga" }]
    },
    {
      id: 267,
      name: "Electric Tile Cutter",
      image: "/tile_cutter.jpg",
      brand: "Ryobi",
      description: "Precision tile saw ideal for bathroom and kitchen renovations.",
      price: 139.99,
      stock: 5,
      stores: [{ name: "Tool Store" }]
    },
    {
      id: 268,
      name: "Voltage Tester Pen",
      image: "/voltage_tester.jpg",
      brand: "Klein Tools",
      description: "Non-contact voltage detector for safe inspections.",
      price: 19.99,
      stock: 25,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 269,
      name: "Dust Collector",
      image: "/dust_collector.jpg",
      brand: "Shop-Vac",
      description: "Dust control system for woodworking spaces.",
      price: 199.99,
      stock: 6,
      stores: [{ name: "Shop-Vac Store" }]
    },
    {
      id: 270,
      name: "Power Tool Battery Pack",
      image: "/battery_pack.jpg",
      brand: "Makita",
      description: "Rechargeable 18V lithium-ion battery for tools.",
      price: 89.99,
      stock: 14,
      stores: [{ name: "Makita Store" }]
    },
    {
      id: 271,
      name: "Cordless Oscillating Tool",
      image: "/oscillating_tool.jpg",
      brand: "DeWalt",
      description: "Multi-tool for sanding, grinding, and cutting.",
      price: 99.99,
      stock: 12,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 272,
      name: "Tool Belt",
      image: "/tool_belt.jpg",
      brand: "Carhartt",
      description: "Heavy-duty belt for holding tools on the job.",
      price: 49.99,
      stock: 20,
      stores: [{ name: "Tool Mart" }]
    },
    {
      id: 273,
      name: "Extension Cord Reel",
      image: "/cord_reel.jpg",
      brand: "Masterplug",
      description: "Retractable power cord for easy extension.",
      price: 34.99,
      stock: 17,
      stores: [{ name: "Konga" }]
    },
    {
      id: 274,
      name: "Ladder (6ft Aluminum)",
      image: "/ladder.jpg",
      brand: "Werner",
      description: "Lightweight ladder for indoor and outdoor use.",
      price: 109.99,
      stock: 10,
      stores: [{ name: "Tool Hub" }]
    },
    {
      id: 275,
      name: "Wood Router",
      image: "/wood_router.jpg",
      brand: "Bosch",
      description: "Powerful router for shaping and trimming wood.",
      price: 129.99,
      stock: 8,
      stores: [{ name: "Bosch Store" }]
    },
    {
      id: 276,
      name: "Shop Vacuum",
      image: "/shop_vacuum.jpg",
      brand: "Vacmaster",
      description: "Wet/dry vacuum cleaner for workshops and garages.",
      price: 119.99,
      stock: 13,
      stores: [{ name: "Vacmaster Store" }]
    },
    {
      id: 277,
      name: "T-Handle Hex Key Set",
      image: "/hex_key_set.jpg",
      brand: "Bondhus",
      description: "Sturdy hex wrenches for mechanics and DIYers.",
      price: 29.99,
      stock: 19,
      stores: [{ name: "Tool Depot" }]
    },
    {
      id: 278,
      name: "Electric Chainsaw",
      image: "/chainsaw.jpg",
      brand: "Greenworks",
      description: "Eco-friendly chainsaw with electric motor for cutting jobs.",
      price: 159.99,
      stock: 7,
      stores: [{ name: "Konga" }]
    },
    {
      id: 279,
      name: "Nail Gun Kit",
      image: "/nail_gun.jpg",
      brand: "Hitachi",
      description: "Framing nailer with fast loading and consistent power.",
      price: 189.99,
      stock: 5,
      stores: [{ name: "Tool Store" }]
    },
    {
      id: 280,
      name: "Magnetic Tool Holder",
      image: "/tool_holder.jpg",
      brand: "MagMate",
      description: "Wall-mounted magnetic strip for storing metal tools.",
      price: 24.99,
      stock: 22,
      stores: [{ name: "Tool Mart" }]
    }
  ]
}
,
{
  name: "Musical Instruments",
  items: [
    {
      id: 280,
      name: "Yamaha Acoustic Guitar F310",
      image: "/yamaha_guitar.jpg",
      brand: "Yamaha",
      description: "Full-size dreadnought acoustic guitar with rich sound.",
      price: 150,
      stock: 10,
      stores: [{ name: "Yamaha Store" }, { name: "Jumia" }]
    },
    {
      id: 281,
      name: "Roland FP-10 Digital Piano",
      image: "/roland_fp10.jpg",
      brand: "Roland",
      description: "Compact and affordable digital piano with authentic feel.",
      price: 499,
      stock: 6,
      stores: [{ name: "Roland Outlet" }, { name: "Konga" }]
    },
    {
      id: 282,
      name: "Casio CT-S300 Keyboard",
      image: "/casio_keyboard.jpg",
      brand: "Casio",
      description: "61-key portable keyboard with touch response and MIDI support.",
      price: 120,
      stock: 20,
      stores: [{ name: "Casio Store" }, { name: "Jumia" }]
    },
    {
      id: 283,
      name: "Fender Stratocaster",
      image: "/fender_strat.jpg",
      brand: "Fender",
      description: "Iconic electric guitar known for its bright tones and versatility.",
      price: 799,
      stock: 4,
      stores: [{ name: "Fender Store" }]
    },
    {
      id: 284,
      name: "Pearl Roadshow Drum Set",
      image: "/pearl_drums.jpg",
      brand: "Pearl",
      description: "Complete beginner drum kit with all necessary hardware.",
      price: 599,
      stock: 5,
      stores: [{ name: "Pearl Shop" }, { name: "Jumia" }]
    },
    {
      id: 285,
      name: "Yamaha YFL-222 Flute",
      image: "/yamaha_flute.jpg",
      brand: "Yamaha",
      description: "Student model silver-plated flute with excellent tone.",
      price: 349,
      stock: 8,
      stores: [{ name: "Yamaha Store" }]
    },
    {
      id: 286,
      name: "Ibanez Bass Guitar GSR200",
      image: "/ibanez_bass.jpg",
      brand: "Ibanez",
      description: "4-string electric bass guitar with smooth neck and great tone.",
      price: 299,
      stock: 6,
      stores: [{ name: "Ibanez Dealer" }, { name: "Konga" }]
    },
    {
      id: 287,
      name: "Korg Volca Beats",
      image: "/korg_volca.jpg",
      brand: "Korg",
      description: "Compact analog drum machine perfect for electronic music.",
      price: 159,
      stock: 12,
      stores: [{ name: "Korg Outlet" }]
    },
    {
      id: 288,
      name: "Alesis Nitro Mesh Kit",
      image: "/alesis_drumkit.jpg",
      brand: "Alesis",
      description: "Electronic drum kit with mesh heads for quiet practice.",
      price: 379,
      stock: 4,
      stores: [{ name: "Alesis Store" }]
    },
    {
      id: 289,
      name: "Yamaha P45 Digital Piano",
      image: "/yamaha_p45.jpg",
      brand: "Yamaha",
      description: "88-key weighted digital piano with realistic grand piano feel.",
      price: 499,
      stock: 9,
      stores: [{ name: "Yamaha Store" }]
    },
    {
      id: 290,
      name: "Kala KA-15S Soprano Ukulele",
      image: "/kala_ukulele.jpg",
      brand: "Kala",
      description: "Beginner soprano ukulele with mahogany body.",
      price: 59,
      stock: 15,
      stores: [{ name: "Kala Shop" }, { name: "Jumia" }]
    },
    {
      id: 291,
      name: "Boss RC-1 Loop Station",
      image: "/boss_loop.jpg",
      brand: "Boss",
      description: "Compact loop pedal ideal for live performances and practice.",
      price: 99,
      stock: 10,
      stores: [{ name: "Boss Store" }]
    },
    {
      id: 292,
      name: "Shure SM58 Microphone",
      image: "/shure_sm58.jpg",
      brand: "Shure",
      description: "Industry-standard vocal microphone for live performances.",
      price: 109,
      stock: 20,
      stores: [{ name: "Shure Dealer" }]
    },
    {
      id: 293,
      name: "Behringer UMC22 Audio Interface",
      image: "/behringer_umc22.jpg",
      brand: "Behringer",
      description: "Affordable USB audio interface for home studio setups.",
      price: 69,
      stock: 12,
      stores: [{ name: "Behringer Store" }]
    },
    {
      id: 294,
      name: "Zoom H1n Handy Recorder",
      image: "/zoom_h1n.jpg",
      brand: "Zoom",
      description: "Portable audio recorder with stereo mic and USB interface.",
      price: 119,
      stock: 7,
      stores: [{ name: "Zoom Store" }]
    },
    {
      id: 295,
      name: "AKG K240 Studio Headphones",
      image: "/akg_k240.jpg",
      brand: "AKG",
      description: "Professional semi-open studio headphones for mixing and tracking.",
      price: 79,
      stock: 13,
      stores: [{ name: "AKG Store" }]
    },
    {
      id: 296,
      name: "Line 6 Spider V 20 MkII Amp",
      image: "/line6_amp.jpg",
      brand: "Line 6",
      description: "Versatile practice guitar amp with built-in effects.",
      price: 129,
      stock: 9,
      stores: [{ name: "Line 6 Outlet" }]
    },
    {
      id: 297,
      name: "Arturia MiniLab 3",
      image: "/arturia_minilab.jpg",
      brand: "Arturia",
      description: "Compact MIDI controller with pads, knobs, and bundled software.",
      price: 99,
      stock: 11,
      stores: [{ name: "Arturia Dealer" }]
    },
    {
      id: 298,
      name: "Native Instruments Komplete Kontrol M32",
      image: "/ni_m32.jpg",
      brand: "Native Instruments",
      description: "Slim MIDI controller keyboard with seamless software integration.",
      price: 129,
      stock: 6,
      stores: [{ name: "NI Store" }]
    },
    {
      id: 299,
      name: "M-Audio Keystation 49 MK3",
      image: "/maudio_keystation.jpg",
      brand: "M-Audio",
      description: "49-key MIDI controller with USB power and plug-n-play setup.",
      price: 119,
      stock: 14,
      stores: [{ name: "M-Audio Store" }]
    }
  ]
}
,
{
  name: "Kitchen Appliances",
  items: [
    {
      id: 301,
      name: "Ninja Air Fryer",
      image: "/ninja_air_fryer.jpg",
      brand: "Ninja",
      description: "4-quart air fryer for quick and healthy meals.",
      price: 99,
      stock: 20,
      stores: [{ name: "Amazon" }, { name: "Konga" }]
    },
    {
      id: 302,
      name: "Instant Pot Duo 7-in-1",
      image: "/instant_pot.jpg",
      brand: "Instant Pot",
      description: "Multi-use pressure cooker for fast, convenient cooking.",
      price: 120,
      stock: 15,
      stores: [{ name: "Jumia" }, { name: "Amazon" }]
    },
    {
      id: 303,
      name: "KitchenAid Stand Mixer",
      image: "/kitchenaid_mixer.jpg",
      brand: "KitchenAid",
      description: "Powerful mixer for baking, whipping, and more.",
      price: 349,
      stock: 12,
      stores: [{ name: "KitchenAid Store" }, { name: "Jumia" }]
    },
    {
      id: 304,
      name: "Philips Blender ProBlend",
      image: "/philips_blender.jpg",
      brand: "Philips",
      description: "Efficient blending system for smoothies and sauces.",
      price: 65,
      stock: 25,
      stores: [{ name: "Philips Store" }, { name: "Konga" }]
    },
    {
      id: 305,
      name: "Kenwood Food Processor",
      image: "/kenwood_processor.jpg",
      brand: "Kenwood",
      description: "Versatile food processor with multiple attachments.",
      price: 140,
      stock: 10,
      stores: [{ name: "Kenwood Store" }]
    },
    {
      id: 306,
      name: "LG Microwave Oven",
      image: "/lg_microwave.jpg",
      brand: "LG",
      description: "Smart inverter microwave with even heating.",
      price: 180,
      stock: 18,
      stores: [{ name: "LG Store" }, { name: "Konga" }]
    },
    {
      id: 307,
      name: "Bosch Dishwasher",
      image: "/bosch_dishwasher.jpg",
      brand: "Bosch",
      description: "Quiet and efficient dishwasher with EcoSilence Drive.",
      price: 550,
      stock: 6,
      stores: [{ name: "Bosch Store" }]
    },
    {
      id: 308,
      name: "Tefal Rice Cooker",
      image: "/tefal_rice_cooker.jpg",
      brand: "Tefal",
      description: "Non-stick rice cooker with auto warm function.",
      price: 89,
      stock: 22,
      stores: [{ name: "Jumia" }, { name: "Konga" }]
    },
    {
      id: 309,
      name: "Breville Espresso Machine",
      image: "/breville_espresso.jpg",
      brand: "Breville",
      description: "Barista-quality espresso at home.",
      price: 599,
      stock: 5,
      stores: [{ name: "Breville Store" }]
    },
    {
      id: 310,
      name: "Panasonic Toaster Oven",
      image: "/panasonic_toaster.jpg",
      brand: "Panasonic",
      description: "Compact toaster oven with double infrared heating.",
      price: 99,
      stock: 16,
      stores: [{ name: "Panasonic Store" }]
    },
    {
      id: 311,
      name: "Hamilton Beach Juicer",
      image: "/hamilton_juicer.jpg",
      brand: "Hamilton Beach",
      description: "Powerful juicer for fresh fruit and vegetable juices.",
      price: 75,
      stock: 20,
      stores: [{ name: "Amazon" }, { name: "Jumia" }]
    },
    {
      id: 312,
      name: "Black+Decker Electric Kettle",
      image: "/blackdecker_kettle.jpg",
      brand: "Black+Decker",
      description: "1.7L fast boil electric kettle with auto shut-off.",
      price: 45,
      stock: 30,
      stores: [{ name: "Konga" }]
    },
    {
      id: 313,
      name: "Whirlpool Refrigerator",
      image: "/whirlpool_fridge.jpg",
      brand: "Whirlpool",
      description: "Double-door fridge with adaptive defrost.",
      price: 700,
      stock: 4,
      stores: [{ name: "Whirlpool Store" }]
    },
    {
      id: 314,
      name: "Samsung Smart Oven",
      image: "/samsung_oven.jpg",
      brand: "Samsung",
      description: "Convection microwave with grill and smart sensor.",
      price: 250,
      stock: 10,
      stores: [{ name: "Samsung Store" }]
    },
    {
      id: 315,
      name: "Russell Hobbs Hand Mixer",
      image: "/russell_mixer.jpg",
      brand: "Russell Hobbs",
      description: "5-speed hand mixer with chrome beaters.",
      price: 35,
      stock: 40,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 316,
      name: "Electrolux Induction Cooker",
      image: "/electrolux_cooker.jpg",
      brand: "Electrolux",
      description: "Energy-efficient cooker with touch controls.",
      price: 320,
      stock: 8,
      stores: [{ name: "Electrolux Store" }]
    },
    {
      id: 317,
      name: "Haier Chest Freezer",
      image: "/haier_freezer.jpg",
      brand: "Haier",
      description: "Large capacity freezer for long-term storage.",
      price: 430,
      stock: 7,
      stores: [{ name: "Haier Store" }]
    },
    {
      id: 318,
      name: "Delonghi Coffee Grinder",
      image: "/delonghi_grinder.jpg",
      brand: "Delonghi",
      description: "Burr coffee grinder with multiple settings.",
      price: 60,
      stock: 12,
      stores: [{ name: "Jumia" }, { name: "Konga" }]
    },
    {
      id: 319,
      name: "Cuisinart Toaster",
      image: "/cuisinart_toaster.jpg",
      brand: "Cuisinart",
      description: "4-slice toaster with custom shade settings.",
      price: 70,
      stock: 14,
      stores: [{ name: "Cuisinart Store" }]
    },
    {
      id: 320,
      name: "Scanfrost Gas Cooker",
      image: "/scanfrost_cooker.jpg",
      brand: "Scanfrost",
      description: "4-burner gas cooker with oven and grill.",
      price: 280,
      stock: 9,
      stores: [{ name: "Scanfrost Store" }]
    }
  ]
}
,
{
  name: "Office & Stationery",
  items: [
    {
      id: 321,
      name: "Ergonomic Office Chair",
      image: "/ergonomic_chair.jpg",
      brand: "ErgoComfort",
      description: "Adjustable office chair with lumbar support and breathable mesh back.",
      price: 129,
      stock: 15,
      stores: [{ name: "Jumia" }, { name: "OfficeMart" }]
    },
    {
      id: 322,
      name: "Standing Desk",
      image: "/standing_desk.jpg",
      brand: "FlexiDesk",
      description: "Height-adjustable desk ideal for sitting or standing work positions.",
      price: 299,
      stock: 10,
      stores: [{ name: "Konga" }, { name: "DeskPro" }]
    },
    {
      id: 323,
      name: "A4 Printing Paper - 500 Sheets",
      image: "/a4_paper.jpg",
      brand: "PaperOne",
      description: "High-quality multipurpose A4 printing paper for everyday use.",
      price: 7,
      stock: 120,
      stores: [{ name: "Konga" }, { name: "Staples" }]
    },
    {
      id: 324,
      name: "Ballpoint Pen Set - 10 Pack",
      image: "/pen_set.jpg",
      brand: "Bic",
      description: "Smooth writing pens in assorted colors for school or office.",
      price: 3,
      stock: 200,
      stores: [{ name: "Jumia" }, { name: "OfficeHub" }]
    },
    {
      id: 325,
      name: "Notebook - 200 Pages",
      image: "/notebook.jpg",
      brand: "Campus",
      description: "Spiral notebook with lined pages for note-taking and journaling.",
      price: 5,
      stock: 80,
      stores: [{ name: "BookStation" }, { name: "Konga" }]
    },
    {
      id: 326,
      name: "Desk Organizer Set",
      image: "/desk_organizer.jpg",
      brand: "DeskMate",
      description: "Multi-compartment organizer for stationery, notes, and supplies.",
      price: 25,
      stock: 30,
      stores: [{ name: "Jumia" }, { name: "Konga" }]
    },
    {
      id: 327,
      name: "Stapler & Staples Set",
      image: "/stapler_set.jpg",
      brand: "MAX",
      description: "Heavy-duty stapler with 1,000 staples included.",
      price: 10,
      stock: 50,
      stores: [{ name: "OfficeHub" }, { name: "Jumia" }]
    },
    {
      id: 328,
      name: "Whiteboard with Marker Set",
      image: "/whiteboard.jpg",
      brand: "WhiteWrite",
      description: "Magnetic whiteboard with markers and eraser for office use.",
      price: 45,
      stock: 22,
      stores: [{ name: "Konga" }, { name: "BoardWorld" }]
    },
    {
      id: 329,
      name: "Document File Organizer",
      image: "/file_organizer.jpg",
      brand: "DocuStore",
      description: "Expandable file holder for documents and certificates.",
      price: 15,
      stock: 35,
      stores: [{ name: "Jumia" }, { name: "OfficeMart" }]
    },
    {
      id: 330,
      name: "Highlighter Marker Set - 5 Colors",
      image: "/highlighter.jpg",
      brand: "Sharpie",
      description: "Fluorescent highlighters for marking and note emphasis.",
      price: 4,
      stock: 60,
      stores: [{ name: "Konga" }, { name: "Jumia" }]
    },
    {
      id: 331,
      name: "Inkjet Printer",
      image: "/inkjet_printer.jpg",
      brand: "Canon",
      description: "Compact inkjet printer for home and office printing.",
      price: 95,
      stock: 8,
      stores: [{ name: "Konga" }, { name: "Canon Store" }]
    },
    {
      id: 332,
      name: "Shredder Machine",
      image: "/shredder.jpg",
      brand: "Fellowes",
      description: "Cross-cut shredder for documents and credit cards.",
      price: 110,
      stock: 6,
      stores: [{ name: "Jumia" }, { name: "OfficeHub" }]
    },
    {
      id: 333,
      name: "Desk Lamp with USB Charging",
      image: "/desk_lamp.jpg",
      brand: "LightPro",
      description: "LED desk lamp with adjustable brightness and USB charging port.",
      price: 32,
      stock: 25,
      stores: [{ name: "Konga" }, { name: "Jumia" }]
    },
    {
      id: 334,
      name: "Calculator - Scientific",
      image: "/scientific_calculator.jpg",
      brand: "Casio",
      description: "Multi-function calculator suitable for students and professionals.",
      price: 18,
      stock: 45,
      stores: [{ name: "BookStation" }, { name: "Jumia" }]
    },
    {
      id: 335,
      name: "Sticky Notes Pack",
      image: "/sticky_notes.jpg",
      brand: "Post-it",
      description: "Colorful sticky notes for quick memos and reminders.",
      price: 3,
      stock: 70,
      stores: [{ name: "OfficeMart" }, { name: "Jumia" }]
    },
    {
      id: 336,
      name: "Paper Clips - 100 Pack",
      image: "/paper_clips.jpg",
      brand: "Staples",
      description: "Durable metal clips for organizing documents.",
      price: 2,
      stock: 150,
      stores: [{ name: "Konga" }, { name: "OfficeHub" }]
    },
    {
      id: 337,
      name: "Label Maker Machine",
      image: "/label_maker.jpg",
      brand: "Brother",
      description: "Portable label printer for files, cables, and more.",
      price: 55,
      stock: 12,
      stores: [{ name: "Jumia" }, { name: "Konga" }]
    },
    {
      id: 338,
      name: "Scissors - Office Grade",
      image: "/scissors.jpg",
      brand: "Fiskars",
      description: "Sharp, ergonomic scissors for smooth and precise cuts.",
      price: 6,
      stock: 90,
      stores: [{ name: "BookStation" }, { name: "Jumia" }]
    },
    {
      id: 339,
      name: "Glue Stick - Pack of 3",
      image: "/glue_stick.jpg",
      brand: "UHU",
      description: "Non-toxic glue sticks for crafts, school, and office.",
      price: 4,
      stock: 65,
      stores: [{ name: "Konga" }, { name: "Jumia" }]
    },
    {
      id: 340,
      name: "Binder Clips - 40 Pack",
      image: "/binder_clips.jpg",
      brand: "OfficePro",
      description: "Strong clips to hold large stacks of paper together.",
      price: 5,
      stock: 100,
      stores: [{ name: "OfficeMart" }, { name: "Jumia" }]
    }
  ]
}
,
{
  name: "Gaming Consoles & Accessories",
  items: [
    {
      id: 341,
      name: "PlayStation 5",
      image: "/ps5.jpg",
      brand: "Sony",
      description: "Next-gen gaming console with lightning-fast load times and stunning visuals.",
      price: 499,
      stock: 10,
      stores: [{ name: "Sony Store" }, { name: "Jumia" }]
    },
    {
      id: 342,
      name: "Xbox Series X",
      image: "/xbox_series_x.jpg",
      brand: "Microsoft",
      description: "Powerful console with 4K gaming, fast SSD, and Game Pass access.",
      price: 499,
      stock: 12,
      stores: [{ name: "Microsoft Store" }, { name: "Konga" }]
    },
    {
      id: 343,
      name: "Nintendo Switch OLED",
      image: "/nintendo_oled.jpg",
      brand: "Nintendo",
      description: "Portable console with a vibrant OLED display and flexible play styles.",
      price: 349,
      stock: 15,
      stores: [{ name: "Nintendo Store" }]
    },
    {
      id: 344,
      name: "DualSense Wireless Controller",
      image: "/ps5_controller.jpg",
      brand: "Sony",
      description: "Immersive PlayStation 5 controller with adaptive triggers and haptic feedback.",
      price: 69,
      stock: 25,
      stores: [{ name: "Sony Store" }]
    },
    {
      id: 345,
      name: "Xbox Wireless Controller",
      image: "/xbox_controller.jpg",
      brand: "Microsoft",
      description: "Ergonomic controller with textured grip and Bluetooth support.",
      price: 59,
      stock: 20,
      stores: [{ name: "Microsoft Store" }]
    },
    {
      id: 346,
      name: "Nintendo Pro Controller",
      image: "/nintendo_pro.jpg",
      brand: "Nintendo",
      description: "Comfortable controller for Switch with motion controls and HD rumble.",
      price: 69,
      stock: 18,
      stores: [{ name: "Nintendo Store" }]
    },
    {
      id: 347,
      name: "PS5 Charging Station",
      image: "/ps5_charger.jpg",
      brand: "Sony",
      description: "Charge two DualSense controllers simultaneously without console connection.",
      price: 29,
      stock: 30,
      stores: [{ name: "Sony Store" }]
    },
    {
      id: 348,
      name: "Xbox Rechargeable Battery Kit",
      image: "/xbox_battery.jpg",
      brand: "Microsoft",
      description: "Rechargeable battery and USB-C cable for Xbox controllers.",
      price: 24,
      stock: 40,
      stores: [{ name: "Microsoft Store" }]
    },
    {
      id: 349,
      name: "Gaming Headset for PS/Xbox",
      image: "/gaming_headset.jpg",
      brand: "Razer",
      description: "Immersive audio headset with mic, compatible with all consoles.",
      price: 79,
      stock: 22,
      stores: [{ name: "Jumia" }, { name: "Konga" }]
    },
    {
      id: 350,
      name: "Nintendo Switch Joy-Con",
      image: "/joycon.jpg",
      brand: "Nintendo",
      description: "Versatile Joy-Con controllers for multiplayer and solo gaming.",
      price: 79,
      stock: 35,
      stores: [{ name: "Nintendo Store" }]
    },
    {
      id: 351,
      name: "PlayStation VR2 Headset",
      image: "/ps_vr2.jpg",
      brand: "Sony",
      description: "Next-gen virtual reality headset for PlayStation 5.",
      price: 549,
      stock: 5,
      stores: [{ name: "Sony Store" }]
    },
    {
      id: 352,
      name: "Xbox Elite Series 2 Controller",
      image: "/xbox_elite.jpg",
      brand: "Microsoft",
      description: "Pro-level controller with customizable components.",
      price: 179,
      stock: 8,
      stores: [{ name: "Microsoft Store" }]
    },
    {
      id: 353,
      name: "Nintendo Switch Dock Set",
      image: "/switch_dock.jpg",
      brand: "Nintendo",
      description: "Official dock for connecting Switch to TV in full HD.",
      price: 89,
      stock: 14,
      stores: [{ name: "Nintendo Store" }]
    },
    {
      id: 354,
      name: "Gaming Keyboard",
      image: "/gaming_keyboard.jpg",
      brand: "Logitech",
      description: "RGB mechanical keyboard compatible with gaming consoles.",
      price: 99,
      stock: 27,
      stores: [{ name: "Konga" }]
    },
    {
      id: 355,
      name: "Gaming Mouse",
      image: "/gaming_mouse.jpg",
      brand: "Razer",
      description: "High-DPI wireless gaming mouse with customizable buttons.",
      price: 89,
      stock: 19,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 356,
      name: "VR Gaming Chair",
      image: "/vr_chair.jpg",
      brand: "GT Racing",
      description: "Ergonomic gaming chair designed for immersive VR experience.",
      price: 299,
      stock: 9,
      stores: [{ name: "GT Store" }]
    },
    {
      id: 357,
      name: "PS5 Media Remote",
      image: "/ps5_remote.jpg",
      brand: "Sony",
      description: "Streamline your media experience on PlayStation 5.",
      price: 29,
      stock: 22,
      stores: [{ name: "Sony Store" }]
    },
    {
      id: 358,
      name: "Game Capture Card",
      image: "/capture_card.jpg",
      brand: "Elgato",
      description: "Record and stream gameplay in 1080p60 for content creators.",
      price: 159,
      stock: 11,
      stores: [{ name: "Jumia" }, { name: "Konga" }]
    },
    {
      id: 359,
      name: "Gaming Monitor 27\"",
      image: "/gaming_monitor.jpg",
      brand: "Acer",
      description: "Fast refresh rate monitor with HDR support and low latency.",
      price: 299,
      stock: 16,
      stores: [{ name: "Acer Store" }]
    },
    {
      id: 360,
      name: "Gaming Console Stand",
      image: "/console_stand.jpg",
      brand: "Generic",
      description: "Universal stand for organizing consoles and controllers.",
      price: 35,
      stock: 28,
      stores: [{ name: "Konga" }]
    }
  ]
}
,
{
  name: "VR & AR Devices",
  items: [
    {
      id: 361,
      name: "Meta Quest 3",
      image: "/meta_quest_3.jpg",
      brand: "Meta",
      description: "Standalone VR headset with mixed reality capabilities.",
      price: 499,
      stock: 20,
      stores: [{ name: "Meta Store" }, { name: "Amazon" }]
    },
    {
      id: 362,
      name: "Apple Vision Pro",
      image: "/apple_vision_pro.jpg",
      brand: "Apple",
      description: "Revolutionary AR headset with spatial computing and high-resolution displays.",
      price: 3499,
      stock: 5,
      stores: [{ name: "Apple Store" }]
    },
    {
      id: 363,
      name: "HTC Vive XR Elite",
      image: "/htc_vive_xr_elite.jpg",
      brand: "HTC",
      description: "Compact XR headset with precise tracking and immersive visuals.",
      price: 1099,
      stock: 8,
      stores: [{ name: "HTC Store" }, { name: "Best Buy" }]
    },
    {
      id: 364,
      name: "Sony PlayStation VR2",
      image: "/ps_vr2.jpg",
      brand: "Sony",
      description: "Next-gen VR headset designed for PS5 with stunning immersion.",
      price: 549,
      stock: 15,
      stores: [{ name: "Sony Store" }, { name: "GameStop" }]
    },
    {
      id: 365,
      name: "Pico 4",
      image: "/pico_4.jpg",
      brand: "Pico",
      description: "Lightweight all-in-one VR headset with sharp visuals and smooth performance.",
      price: 429,
      stock: 18,
      stores: [{ name: "Pico Store" }, { name: "Amazon" }]
    },
    {
      id: 366,
      name: "Valve Index",
      image: "/valve_index.jpg",
      brand: "Valve",
      description: "High-end VR headset with precise finger tracking and immersive experience.",
      price: 999,
      stock: 10,
      stores: [{ name: "Steam Store" }]
    },
    {
      id: 367,
      name: "Oculus Quest 2",
      image: "/oculus_quest_2.jpg",
      brand: "Oculus",
      description: "Wireless VR headset with access to a vast content library.",
      price: 299,
      stock: 30,
      stores: [{ name: "Oculus Store" }, { name: "Walmart" }]
    },
    {
      id: 368,
      name: "Lenovo Mirage AR",
      image: "/lenovo_mirage.jpg",
      brand: "Lenovo",
      description: "Augmented reality headset designed for interactive experiences.",
      price: 249,
      stock: 12,
      stores: [{ name: "Lenovo Store" }]
    },
    {
      id: 369,
      name: "Magic Leap 2",
      image: "/magic_leap_2.jpg",
      brand: "Magic Leap",
      description: "Advanced AR headset for enterprise and creative workflows.",
      price: 3299,
      stock: 4,
      stores: [{ name: "Magic Leap" }]
    },
    {
      id: 370,
      name: "DPVR E4",
      image: "/dpvr_e4.jpg",
      brand: "DPVR",
      description: "PC VR headset designed for gamers with sharp visuals.",
      price: 429,
      stock: 14,
      stores: [{ name: "DPVR Store" }]
    },
    {
      id: 371,
      name: "Varjo Aero",
      image: "/varjo_aero.jpg",
      brand: "Varjo",
      description: "Professional VR headset with retina resolution and comfort.",
      price: 1990,
      stock: 3,
      stores: [{ name: "Varjo Store" }]
    },
    {
      id: 372,
      name: "Nreal Air",
      image: "/nreal_air.jpg",
      brand: "Nreal",
      description: "Stylish AR glasses for immersive video and spatial computing.",
      price: 379,
      stock: 9,
      stores: [{ name: "Nreal" }, { name: "Amazon" }]
    },
    {
      id: 373,
      name: "Xreal Beam",
      image: "/xreal_beam.jpg",
      brand: "Xreal",
      description: "AR streaming adapter to power immersive display experiences.",
      price: 119,
      stock: 20,
      stores: [{ name: "Xreal Store" }]
    },
    {
      id: 374,
      name: "Dream Glass Lead",
      image: "/dream_glass_lead.jpg",
      brand: "DreamGlass",
      description: "AR headset with wide FOV and support for multiple devices.",
      price: 499,
      stock: 6,
      stores: [{ name: "DreamGlass" }]
    },
    {
      id: 375,
      name: "AR Smart Helmet",
      image: "/ar_smart_helmet.jpg",
      brand: "Jarvish",
      description: "Augmented reality smart helmet for enhanced motorcycle navigation.",
      price: 899,
      stock: 7,
      stores: [{ name: "Jarvish Store" }]
    },
    {
      id: 376,
      name: "Microsoft HoloLens 2",
      image: "/hololens_2.jpg",
      brand: "Microsoft",
      description: "Industry-grade AR headset with spatial mapping and hand tracking.",
      price: 3500,
      stock: 5,
      stores: [{ name: "Microsoft Store" }]
    },
    {
      id: 377,
      name: "RealWear Navigator 500",
      image: "/realwear_500.jpg",
      brand: "RealWear",
      description: "Wearable AR headset for industrial fieldwork and remote support.",
      price: 2500,
      stock: 6,
      stores: [{ name: "RealWear" }]
    },
    {
      id: 378,
      name: "Snap Spectacles 4 AR",
      image: "/snap_spectacles.jpg",
      brand: "Snapchat",
      description: "AR-enabled smart glasses for immersive content creation.",
      price: 299,
      stock: 15,
      stores: [{ name: "Snap Store" }]
    },
    {
      id: 379,
      name: "Tilt Five AR Glasses",
      image: "/tilt_five.jpg",
      brand: "Tilt Five",
      description: "AR system designed for tabletop games and spatial fun.",
      price: 359,
      stock: 11,
      stores: [{ name: "Tilt Five" }]
    },
    {
      id: 380,
      name: "Xiaomi Wireless AR Glass Discovery",
      image: "/xiaomi_ar_glass.jpg",
      brand: "Xiaomi",
      description: "Cutting-edge AR glasses with full wireless connectivity and high-res visuals.",
      price: 499,
      stock: 10,
      stores: [{ name: "Xiaomi Store" }]
    }
  ]
}
,
{
  name: "Luxury Perfumes",
  items: [
    {
      id: 381,
      name: "Chanel No. 5",
      image: "/chanel_no5.jpg",
      brand: "Chanel",
      description: "Timeless floral-aldehydic fragrance that defines elegance.",
      price: 220,
      stock: 12,
      stores: [{ name: "Chanel Boutique" }, { name: "Konga" }]
    },
    {
      id: 382,
      name: "Dior Sauvage",
      image: "/dior_sauvage.jpg",
      brand: "Dior",
      description: "Fresh and powerful scent with bergamot and ambroxan.",
      price: 160,
      stock: 18,
      stores: [{ name: "Dior Store" }, { name: "Jumia" }]
    },
    {
      id: 383,
      name: "Creed Aventus",
      image: "/creed_aventus.jpg",
      brand: "Creed",
      description: "Iconic scent with notes of pineapple, birch, and musk.",
      price: 420,
      stock: 6,
      stores: [{ name: "Creed Boutique" }]
    },
    {
      id: 384,
      name: "Tom Ford Black Orchid",
      image: "/black_orchid.jpg",
      brand: "Tom Ford",
      description: "Luxurious and sensual fragrance with rich dark accords.",
      price: 180,
      stock: 10,
      stores: [{ name: "Tom Ford Store" }, { name: "Konga" }]
    },
    {
      id: 385,
      name: "YSL Libre",
      image: "/ysl_libre.jpg",
      brand: "YSL",
      description: "Bold floral fragrance with lavender essence and orange blossom.",
      price: 150,
      stock: 15,
      stores: [{ name: "YSL Store" }, { name: "Jumia" }]
    },
    {
      id: 386,
      name: "Maison Francis Kurkdjian Baccarat Rouge 540",
      image: "/baccarat_rouge.jpg",
      brand: "MFK",
      description: "Amber and floral scent known for its luxurious trail.",
      price: 450,
      stock: 5,
      stores: [{ name: "MFK Boutique" }]
    },
    {
      id: 387,
      name: "Jo Malone Peony & Blush Suede",
      image: "/jo_malone_peony.jpg",
      brand: "Jo Malone",
      description: "Delicate floral scent with red apple and suede undertones.",
      price: 175,
      stock: 8,
      stores: [{ name: "Jo Malone Store" }]
    },
    {
      id: 388,
      name: "Le Labo Santal 33",
      image: "/santal_33.jpg",
      brand: "Le Labo",
      description: "Iconic unisex scent with sandalwood and leather notes.",
      price: 300,
      stock: 7,
      stores: [{ name: "Le Labo Store" }]
    },
    {
      id: 389,
      name: "Valentino Voce Viva",
      image: "/valentino_voce.jpg",
      brand: "Valentino",
      description: "Floral woody scent inspired by the voice of every woman.",
      price: 140,
      stock: 20,
      stores: [{ name: "Valentino Store" }, { name: "Konga" }]
    },
    {
      id: 390,
      name: "Gucci Bloom",
      image: "/gucci_bloom.jpg",
      brand: "Gucci",
      description: "Rich white floral fragrance for everyday elegance.",
      price: 130,
      stock: 25,
      stores: [{ name: "Gucci Store" }, { name: "Jumia" }]
    },
    {
      id: 391,
      name: "Armani Code",
      image: "/armani_code.jpg",
      brand: "Armani",
      description: "Seductive oriental scent for the modern man.",
      price: 155,
      stock: 13,
      stores: [{ name: "Armani Store" }]
    },
    {
      id: 392,
      name: "Versace Eros",
      image: "/versace_eros.jpg",
      brand: "Versace",
      description: "Vibrant and intense scent with mint and vanilla.",
      price: 145,
      stock: 14,
      stores: [{ name: "Versace Store" }]
    },
    {
      id: 393,
      name: "Hermès Terre d’Hermès",
      image: "/terre_dhermes.jpg",
      brand: "Hermès",
      description: "Woody and mineral fragrance that symbolizes masculinity.",
      price: 175,
      stock: 9,
      stores: [{ name: "Hermès Store" }]
    },
    {
      id: 394,
      name: "Jean Paul Gaultier Le Male",
      image: "/le_male.jpg",
      brand: "Jean Paul Gaultier",
      description: "Warm and masculine scent with mint, lavender, and vanilla.",
      price: 135,
      stock: 16,
      stores: [{ name: "Gaultier Store" }]
    },
    {
      id: 395,
      name: "Bvlgari Man in Black",
      image: "/bvlgari_black.jpg",
      brand: "Bvlgari",
      description: "Spicy amber fragrance for strong and charismatic men.",
      price: 160,
      stock: 11,
      stores: [{ name: "Bvlgari Store" }]
    },
    {
      id: 396,
      name: "Carolina Herrera Good Girl",
      image: "/good_girl.jpg",
      brand: "Carolina Herrera",
      description: "Glamorous and bold scent in a high-heel bottle.",
      price: 145,
      stock: 19,
      stores: [{ name: "CH Store" }]
    },
    {
      id: 397,
      name: "Byredo Gypsy Water",
      image: "/gypsy_water.jpg",
      brand: "Byredo",
      description: "Dreamy blend of citrus, pine, and sandalwood.",
      price: 290,
      stock: 6,
      stores: [{ name: "Byredo Boutique" }]
    },
    {
      id: 398,
      name: "Paco Rabanne 1 Million",
      image: "/1_million.jpg",
      brand: "Paco Rabanne",
      description: "Spicy-leather scent with golden packaging.",
      price: 125,
      stock: 22,
      stores: [{ name: "Paco Rabanne Store" }]
    },
    {
      id: 399,
      name: "Lancôme La Vie Est Belle",
      image: "/la_vie_est_belle.jpg",
      brand: "Lancôme",
      description: "Sweet and floral fragrance with iris and patchouli.",
      price: 150,
      stock: 17,
      stores: [{ name: "Lancôme Store" }]
    },
    {
      id: 400,
      name: "Aerin Amber Musk",
      image: "/amber_musk.jpg",
      brand: "Aerin",
      description: "Warm, inviting scent with ambrox, coconut water, and musk.",
      price: 210,
      stock: 8,
      stores: [{ name: "Aerin Boutique" }]
    }
  ]
}
,
{
  name: "Drones & Quadcopters",
  items: [
    {
      id: 401,
      name: "DJI Mini 3 Pro",
      image: "/dji_mini_3_pro.jpg",
      brand: "DJI",
      description: "Lightweight drone with 4K camera and obstacle sensing.",
      price: 759,
      stock: 12,
      stores: [{ name: "DJI Store" }, { name: "Amazon" }]
    },
    {
      id: 402,
      name: "DJI Air 2S",
      image: "/dji_air_2s.jpg",
      brand: "DJI",
      description: "Compact drone with 1-inch sensor and advanced tracking features.",
      price: 999,
      stock: 8,
      stores: [{ name: "Konga" }]
    },
    {
      id: 403,
      name: "Autel EVO Lite+",
      image: "/autel_evo_lite_plus.jpg",
      brand: "Autel",
      description: "Professional drone with 6K video and long battery life.",
      price: 1249,
      stock: 6,
      stores: [{ name: "Autel Robotics" }]
    },
    {
      id: 404,
      name: "DJI Mavic 3",
      image: "/dji_mavic_3.jpg",
      brand: "DJI",
      description: "Flagship drone with dual camera system and omnidirectional obstacle sensing.",
      price: 2049,
      stock: 4,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 405,
      name: "Ryze Tello",
      image: "/ryze_tello.jpg",
      brand: "Ryze",
      description: "Beginner drone with 720p camera and programmable flight.",
      price: 99,
      stock: 30,
      stores: [{ name: "Tech Hub" }]
    },
    {
      id: 406,
      name: "Parrot Anafi",
      image: "/parrot_anafi.jpg",
      brand: "Parrot",
      description: "Compact foldable drone with 4K HDR camera and 180° gimbal.",
      price: 699,
      stock: 10,
      stores: [{ name: "Parrot Store" }]
    },
    {
      id: 407,
      name: "DJI FPV Combo",
      image: "/dji_fpv_combo.jpg",
      brand: "DJI",
      description: "Immersive FPV flying experience with 4K/60fps video.",
      price: 1299,
      stock: 5,
      stores: [{ name: "DJI Store" }]
    },
    {
      id: 408,
      name: "Hubsan Zino Mini Pro",
      image: "/hubsan_zino_mini_pro.jpg",
      brand: "Hubsan",
      description: "Mini drone with 4K camera and 40-minute flight time.",
      price: 579,
      stock: 15,
      stores: [{ name: "Hubsan Nigeria" }]
    },
    {
      id: 409,
      name: "PowerVision PowerEgg X",
      image: "/poweregg_x.jpg",
      brand: "PowerVision",
      description: "Versatile drone with AI camera and waterproof design.",
      price: 899,
      stock: 7,
      stores: [{ name: "Tech Global" }]
    },
    {
      id: 410,
      name: "Holy Stone HS720",
      image: "/holy_stone_hs720.jpg",
      brand: "Holy Stone",
      description: "GPS drone with 2K FHD camera and foldable design.",
      price: 329,
      stock: 20,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 411,
      name: "Snaptain SP510",
      image: "/snaptain_sp510.jpg",
      brand: "Snaptain",
      description: "Affordable GPS drone with 2.7K camera and auto return.",
      price: 219,
      stock: 22,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 412,
      name: "Potensic Dreamer Pro",
      image: "/potensic_dreamer_pro.jpg",
      brand: "Potensic",
      description: "4K GPS drone with 3-axis gimbal for stable shooting.",
      price: 429,
      stock: 14,
      stores: [{ name: "Potensic Store" }]
    },
    {
      id: 413,
      name: "Eachine E520S",
      image: "/eachine_e520s.jpg",
      brand: "Eachine",
      description: "Budget GPS drone with 4K camera and foldable design.",
      price: 189,
      stock: 25,
      stores: [{ name: "AliExpress" }]
    },
    {
      id: 414,
      name: "DEERC D20 Mini Drone",
      image: "/deerc_d20.jpg",
      brand: "DEERC",
      description: "Mini drone for kids with 720p camera and altitude hold.",
      price: 59,
      stock: 40,
      stores: [{ name: "DEERC Store" }]
    },
    {
      id: 415,
      name: "Snaptain A15H",
      image: "/snaptain_a15h.jpg",
      brand: "Snaptain",
      description: "Foldable drone with voice and gesture control.",
      price: 129,
      stock: 18,
      stores: [{ name: "Snaptain" }]
    },
    {
      id: 416,
      name: "SYMA X500",
      image: "/syma_x500.jpg",
      brand: "SYMA",
      description: "GPS drone with 4K camera and optical flow positioning.",
      price: 159,
      stock: 16,
      stores: [{ name: "Konga" }]
    },
    {
      id: 417,
      name: "Contixo F24 Pro",
      image: "/contixo_f24_pro.jpg",
      brand: "Contixo",
      description: "Foldable drone with 2.7K camera and GPS return home.",
      price: 249,
      stock: 13,
      stores: [{ name: "Contixo Store" }]
    },
    {
      id: 418,
      name: "Force1 U49WF",
      image: "/force1_u49wf.jpg",
      brand: "Force1",
      description: "Wi-Fi FPV drone with HD camera and long flight time.",
      price: 129,
      stock: 20,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 419,
      name: "Dragon Touch DF01G",
      image: "/dragon_touch_df01g.jpg",
      brand: "Dragon Touch",
      description: "Entry-level drone with 1080p camera and one-key return.",
      price: 99,
      stock: 26,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 420,
      name: "JJRC X5 Epik",
      image: "/jjrc_x5_epik.jpg",
      brand: "JJRC",
      description: "Smart GPS drone with brushless motors and 2K camera.",
      price: 239,
      stock: 17,
      stores: [{ name: "JJRC" }]
    }
  ]
}
,
{
  name: "Electronics & Gadgets",
  items: [
    {
      id: 421,
      name: "Smart Bluetooth Tracker",
      image: "/smart-bluetooth-tracker.jpg",
      brand: "Tile",
      description: "Compact GPS tracker to locate your keys, phone, or bag easily.",
      price: 29.99,
      stock: 80,
      stores: [{ name: "Jumia" }, { name: "Amazon" }]
    },
    {
      id: 422,
      name: "Portable Solar Charger",
      image: "/portable-solar-charger.jpg",
      brand: "Anker",
      description: "Eco-friendly charger for your devices anywhere, powered by sunlight.",
      price: 45.5,
      stock: 60,
      stores: [{ name: "Anker Store" }, { name: "Konga" }]
    },
    {
      id: 423,
      name: "Wireless Charging Station",
      image: "/wireless-charging-station.jpg",
      brand: "Belkin",
      description: "Charge your phone, AirPods, and smartwatch all at once.",
      price: 59.99,
      stock: 40,
      stores: [{ name: "Slot" }, { name: "Amazon" }]
    },
    {
      id: 424,
      name: "Smart LED Light Bulb",
      image: "/smart-led-light-bulb.jpg",
      brand: "Philips Hue",
      description: "Control brightness and color with voice or app.",
      price: 25,
      stock: 90,
      stores: [{ name: "Jumia" }, { name: "Philips Store" }]
    },
    {
      id: 425,
      name: "Mini Bluetooth Speaker",
      image: "/mini-bluetooth-speaker.jpg",
      brand: "JBL",
      description: "Pocket-sized waterproof speaker with powerful sound.",
      price: 39.99,
      stock: 120,
      stores: [{ name: "JBL Store" }, { name: "Konga" }]
    },
    {
      id: 426,
      name: "USB Rechargeable Fan",
      image: "/usb-fan.jpg",
      brand: "Baseus",
      description: "Portable cooling fan for desk or travel.",
      price: 18.75,
      stock: 100,
      stores: [{ name: "Baseus Nigeria" }, { name: "Amazon" }]
    },
    {
      id: 427,
      name: "Smart Wi-Fi Plug",
      image: "/smart-wifi-plug.jpg",
      brand: "TP-Link",
      description: "Automate and control your home devices remotely.",
      price: 19.99,
      stock: 65,
      stores: [{ name: "Konga" }, { name: "Slot" }]
    },
    {
      id: 428,
      name: "Portable Projector",
      image: "/portable-projector.jpg",
      brand: "ViewSonic",
      description: "Compact projector for home movies or presentations.",
      price: 199.99,
      stock: 35,
      stores: [{ name: "ViewSonic Store" }, { name: "Jumia" }]
    },
    {
      id: 429,
      name: "Digital Voice Recorder",
      image: "/digital-voice-recorder.jpg",
      brand: "Sony",
      description: "Capture lectures, meetings, and thoughts on-the-go.",
      price: 65.00,
      stock: 40,
      stores: [{ name: "Sony Store" }, { name: "Amazon" }]
    },
    {
      id: 430,
      name: "Bluetooth FM Transmitter",
      image: "/fm-transmitter.jpg",
      brand: "Roav",
      description: "Turn your car stereo into a Bluetooth system.",
      price: 24.99,
      stock: 50,
      stores: [{ name: "Konga" }, { name: "Roav Store" }]
    },
    {
      id: 431,
      name: "HD Webcam with Mic",
      image: "/hd-webcam.jpg",
      brand: "Logitech",
      description: "Clear video for meetings and streaming.",
      price: 79.99,
      stock: 30,
      stores: [{ name: "Logitech Store" }, { name: "Amazon" }]
    },
    {
      id: 432,
      name: "Smart Temperature Sensor",
      image: "/temp-sensor.jpg",
      brand: "Xiaomi",
      description: "Monitor room temperature and humidity via app.",
      price: 14.99,
      stock: 70,
      stores: [{ name: "Xiaomi Store" }, { name: "Jumia" }]
    },
    {
      id: 433,
      name: "Electric Lighter",
      image: "/electric-lighter.jpg",
      brand: "TackLife",
      description: "Rechargeable arc lighter with safety switch.",
      price: 15.49,
      stock: 85,
      stores: [{ name: "Amazon" }, { name: "Konga" }]
    },
    {
      id: 434,
      name: "Laptop Cooling Pad",
      image: "/cooling-pad.jpg",
      brand: "Cooler Master",
      description: "Prevent overheating with silent cooling fans.",
      price: 34.99,
      stock: 55,
      stores: [{ name: "Slot" }, { name: "Amazon" }]
    },
    {
      id: 435,
      name: "Magnetic Phone Mount",
      image: "/phone-mount.jpg",
      brand: "Spigen",
      description: "Secure your phone on dashboard or air vent.",
      price: 12.5,
      stock: 90,
      stores: [{ name: "Spigen Store" }, { name: "Jumia" }]
    },
    {
      id: 436,
      name: "Smart Alarm Clock",
      image: "/smart-alarm-clock.jpg",
      brand: "Lenovo",
      description: "Wake up with weather, news, and music.",
      price: 49.99,
      stock: 30,
      stores: [{ name: "Lenovo Store" }, { name: "Konga" }]
    },
    {
      id: 437,
      name: "Smartphone Gimbal",
      image: "/gimbal.jpg",
      brand: "DJI",
      description: "Stabilize your phone videos like a pro.",
      price: 99.99,
      stock: 25,
      stores: [{ name: "DJI Store" }, { name: "Amazon" }]
    },
    {
      id: 438,
      name: "Compact Power Bank 20000mAh",
      image: "/powerbank.jpg",
      brand: "Oraimo",
      description: "Charge your devices multiple times with fast charging.",
      price: 42.99,
      stock: 100,
      stores: [{ name: "Oraimo Nigeria" }, { name: "Jumia" }]
    },
    {
      id: 439,
      name: "USB-C Multiport Adapter",
      image: "/usb-hub.jpg",
      brand: "UGREEN",
      description: "Expand your laptop ports with HDMI, USB, and card reader.",
      price: 29.99,
      stock: 75,
      stores: [{ name: "UGREEN Store" }, { name: "Konga" }]
    },
    {
      id: 440,
      name: "Smart Digital Scale",
      image: "/digital-scale.jpg",
      brand: "RENPHO",
      description: "Track your weight and BMI via app.",
      price: 32.5,
      stock: 60,
      stores: [{ name: "Jumia" }, { name: "RENPHO Store" }]
    }
  ]
}
,
{
  name: "Travel & Luggage",
  items: [
    {
      id: 441,
      name: "Samsonite Carry-On Spinner",
      image: "/samsonite_carryon.jpg",
      brand: "Samsonite",
      description: "Durable hardside luggage with 360° spinner wheels.",
      price: 180,
      stock: 20,
      stores: [{ name: "Amazon" }, { name: "Jumia" }]
    },
    {
      id: 442,
      name: "Tumi Alpha Bravo Backpack",
      image: "/tumi_backpack.jpg",
      brand: "Tumi",
      description: "Stylish, water-resistant backpack for travel and work.",
      price: 295,
      stock: 10,
      stores: [{ name: "Tumi Store" }]
    },
    {
      id: 443,
      name: "American Tourister 3-Piece Set",
      image: "/american_tourister.jpg",
      brand: "American Tourister",
      description: "Lightweight luggage set with TSA locks.",
      price: 299,
      stock: 15,
      stores: [{ name: "Konga" }, { name: "Amazon" }]
    },
    {
      id: 444,
      name: "Nike Brasilia Duffel Bag",
      image: "/nike_duffel.jpg",
      brand: "Nike",
      description: "Spacious and durable duffel bag for gym or travel.",
      price: 75,
      stock: 30,
      stores: [{ name: "Nike Store" }, { name: "Jumia" }]
    },
    {
      id: 445,
      name: "Away The Bigger Carry-On",
      image: "/away_bigger_carryon.jpg",
      brand: "Away",
      description: "Sleek hardshell carry-on with ejectable battery.",
      price: 245,
      stock: 12,
      stores: [{ name: "Away Store" }]
    },
    {
      id: 446,
      name: "Travelpro Maxlite 5",
      image: "/travelpro_maxlite.jpg",
      brand: "Travelpro",
      description: "Lightweight expandable luggage with soft sides.",
      price: 160,
      stock: 18,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 447,
      name: "North Face Base Camp Duffel",
      image: "/northface_duffel.jpg",
      brand: "The North Face",
      description: "Rugged waterproof duffel for outdoor trips.",
      price: 140,
      stock: 22,
      stores: [{ name: "North Face" }]
    },
    {
      id: 448,
      name: "Victorinox Spectra 2.0",
      image: "/victorinox_spectra.jpg",
      brand: "Victorinox",
      description: "Hard-sided spinner luggage for long travel.",
      price: 340,
      stock: 6,
      stores: [{ name: "Konga" }]
    },
    {
      id: 449,
      name: "Eagle Creek Packing Cubes Set",
      image: "/packing_cubes.jpg",
      brand: "Eagle Creek",
      description: "Organize luggage with durable, lightweight packing cubes.",
      price: 60,
      stock: 50,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 450,
      name: "Delsey Paris Helium Aero",
      image: "/delsey_helium.jpg",
      brand: "Delsey",
      description: "Expandable suitcase with sleek design and secure zippers.",
      price: 210,
      stock: 14,
      stores: [{ name: "Jumia" }, { name: "Delsey Store" }]
    },
    {
      id: 451,
      name: "Nomatic Navigator Backpack",
      image: "/nomatic_backpack.jpg",
      brand: "Nomatic",
      description: "Expandable tech backpack with RFID and hidden pockets.",
      price: 260,
      stock: 9,
      stores: [{ name: "Nomatic" }]
    },
    {
      id: 452,
      name: "Calpak Luka Duffel",
      image: "/calpak_duffel.jpg",
      brand: "Calpak",
      description: "Compact travel duffel with water-resistant finish.",
      price: 115,
      stock: 25,
      stores: [{ name: "Calpak Store" }]
    },
    {
      id: 453,
      name: "AmazonBasics Hardside Spinner",
      image: "/amazonbasics_luggage.jpg",
      brand: "AmazonBasics",
      description: "Affordable and reliable luggage with smooth rolling wheels.",
      price: 89,
      stock: 40,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 454,
      name: "Fjällräven Kånken Backpack",
      image: "/fjallraven_kanken.jpg",
      brand: "Fjällräven",
      description: "Popular Scandinavian backpack for day trips and travel.",
      price: 100,
      stock: 28,
      stores: [{ name: "Jumia" }, { name: "Amazon" }]
    },
    {
      id: 455,
      name: "Samsonite Underseat Luggage",
      image: "/samsonite_underseat.jpg",
      brand: "Samsonite",
      description: "Compact rolling bag that fits under airplane seats.",
      price: 125,
      stock: 20,
      stores: [{ name: "Konga" }]
    },
    {
      id: 456,
      name: "Thule Subterra Luggage",
      image: "/thule_subterra.jpg",
      brand: "Thule",
      description: "Stylish luggage with smart compartments for electronics.",
      price: 230,
      stock: 10,
      stores: [{ name: "Thule Store" }]
    },
    {
      id: 457,
      name: "Béis The Weekender Bag",
      image: "/beis_weekender.jpg",
      brand: "Béis",
      description: "Chic weekender bag with bottom compartment for shoes.",
      price: 140,
      stock: 16,
      stores: [{ name: "Béis" }]
    },
    {
      id: 458,
      name: "Rimowa Essential Cabin",
      image: "/rimowa_cabin.jpg",
      brand: "Rimowa",
      description: "High-end luggage with luxury appeal and durability.",
      price: 720,
      stock: 5,
      stores: [{ name: "Rimowa Store" }]
    },
    {
      id: 459,
      name: "eBags Professional Slim Backpack",
      image: "/ebags_slim.jpg",
      brand: "eBags",
      description: "Business travel backpack with laptop sleeve and compartments.",
      price: 110,
      stock: 30,
      stores: [{ name: "eBags" }]
    },
    {
      id: 460,
      name: "CabinZero Military Backpack",
      image: "/cabinzero_backpack.jpg",
      brand: "CabinZero",
      description: "Military-grade cabin bag for rugged travel adventures.",
      price: 130,
      stock: 12,
      stores: [{ name: "Amazon" }]
    }
  ]
}
,
{
  name: "Automotive Accessories",
  items: [
    {
      id: 461,
      name: "Car Phone Mount",
      image: "/car_phone_mount.jpg",
      brand: "iOttie",
      description: "Dashboard & windshield mount for smartphones.",
      price: 25.99,
      stock: 50,
      stores: [{ name: "Jumia" }, { name: "Amazon" }]
    },
    {
      id: 462,
      name: "Car Vacuum Cleaner",
      image: "/car_vacuum.jpg",
      brand: "Baseus",
      description: "Compact high-power vacuum cleaner for vehicles.",
      price: 38.5,
      stock: 40,
      stores: [{ name: "Konga" }]
    },
    {
      id: 463,
      name: "Seat Organizer",
      image: "/seat_organizer.jpg",
      brand: "DriveAuto",
      description: "Backseat organizer for storing essentials.",
      price: 18.75,
      stock: 100,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 464,
      name: "Bluetooth FM Transmitter",
      image: "/fm_transmitter.jpg",
      brand: "Anker",
      description: "Stream music & charge devices via Bluetooth.",
      price: 22.99,
      stock: 60,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 465,
      name: "Car Sunshade",
      image: "/sunshade.jpg",
      brand: "EcoNour",
      description: "Windshield sunshade for UV and heat protection.",
      price: 19.99,
      stock: 80,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 466,
      name: "Tire Pressure Gauge",
      image: "/tire_gauge.jpg",
      brand: "Accutire",
      description: "Digital tire pressure gauge with LCD display.",
      price: 14.5,
      stock: 70,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 467,
      name: "Car Cover",
      image: "/car_cover.jpg",
      brand: "Kayme",
      description: "All-weather waterproof car cover.",
      price: 45.99,
      stock: 25,
      stores: [{ name: "Konga" }]
    },
    {
      id: 468,
      name: "Steering Wheel Lock",
      image: "/steering_lock.jpg",
      brand: "The Club",
      description: "Anti-theft security lock for steering wheels.",
      price: 29.99,
      stock: 32,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 469,
      name: "LED Headlight Bulbs",
      image: "/led_headlights.jpg",
      brand: "Auxbeam",
      description: "High-performance LED headlight kit.",
      price: 65.0,
      stock: 22,
      stores: [{ name: "Konga" }, { name: "Amazon" }]
    },
    {
      id: 470,
      name: "Car Air Freshener",
      image: "/air_freshener.jpg",
      brand: "Little Trees",
      description: "Hanging air freshener for pleasant aroma.",
      price: 5.49,
      stock: 200,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 471,
      name: "Jump Starter Pack",
      image: "/jump_starter.jpg",
      brand: "NOCO",
      description: "Portable lithium battery jump starter for cars.",
      price: 89.95,
      stock: 15,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 472,
      name: "Car LED Interior Lights",
      image: "/interior_lights.jpg",
      brand: "Govee",
      description: "RGB LED strip lights for car interior customization.",
      price: 24.99,
      stock: 40,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 473,
      name: "Blind Spot Mirrors",
      image: "/blind_spot_mirror.jpg",
      brand: "Ampper",
      description: "2-inch convex mirrors for enhanced visibility.",
      price: 6.99,
      stock: 75,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 474,
      name: "Car Charger Adapter",
      image: "/car_charger.jpg",
      brand: "Anker",
      description: "Dual USB fast car charger for phones and tablets.",
      price: 17.99,
      stock: 65,
      stores: [{ name: "Konga" }]
    },
    {
      id: 475,
      name: "Dashboard Camera",
      image: "/dash_cam.jpg",
      brand: "Rexing",
      description: "1080p full HD dash cam with wide-angle lens.",
      price: 99.99,
      stock: 30,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 476,
      name: "Car Battery Tester",
      image: "/battery_tester.jpg",
      brand: "ANCEL",
      description: "Digital analyzer for checking car battery health.",
      price: 34.5,
      stock: 50,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 477,
      name: "Portable Tire Inflator",
      image: "/tire_inflator.jpg",
      brand: "EPAuto",
      description: "12V DC air compressor for car tires.",
      price: 42.99,
      stock: 38,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 478,
      name: "Car Seat Cushions",
      image: "/seat_cushion.jpg",
      brand: "ComfiLife",
      description: "Ergonomic memory foam cushions for long drives.",
      price: 49.0,
      stock: 20,
      stores: [{ name: "Konga" }]
    },
    {
      id: 479,
      name: "Windshield Washer Tablets",
      image: "/washer_tablets.jpg",
      brand: "AutoNuvo",
      description: "Effervescent cleaning tablets for windshield fluid.",
      price: 11.99,
      stock: 90,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 480,
      name: "Magnetic Phone Holder",
      image: "/magnetic_holder.jpg",
      brand: "WizGear",
      description: "Air vent magnetic holder for smartphones.",
      price: 14.95,
      stock: 88,
      stores: [{ name: "Amazon" }]
    }
  ]
}
,
{
  name: "Home Decor",
  items: [
    {
      id: 481,
      name: "Abstract Wall Art",
      image: "/abstract_wall_art.jpg",
      brand: "ArtHaus",
      description: "Modern abstract canvas art for living room decoration.",
      price: 85,
      stock: 12,
      stores: [{ name: "Jumia" }, { name: "ArtHaus" }]
    },
    {
      id: 482,
      name: "Vintage Wall Clock",
      image: "/vintage_wall_clock.jpg",
      brand: "TimeMaster",
      description: "Rustic wall clock with classic Roman numerals.",
      price: 60,
      stock: 15,
      stores: [{ name: "Konga" }]
    },
    {
      id: 483,
      name: "Decorative Throw Pillow Set",
      image: "/throw_pillows.jpg",
      brand: "CozyNest",
      description: "Set of 4 plush pillows with unique patterns.",
      price: 45,
      stock: 20,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 484,
      name: "LED Curtain String Lights",
      image: "/curtain_lights.jpg",
      brand: "GlowX",
      description: "Warm white LED string lights perfect for bedroom or events.",
      price: 25,
      stock: 50,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 485,
      name: "Indoor Plant Set",
      image: "/indoor_plant.jpg",
      brand: "GreenScape",
      description: "3-piece artificial indoor plant set in ceramic pots.",
      price: 70,
      stock: 10,
      stores: [{ name: "Konga" }, { name: "GreenScape" }]
    },
    {
      id: 486,
      name: "Boho Wall Tapestry",
      image: "/boho_tapestry.jpg",
      brand: "Thread & Ink",
      description: "Colorful mandala tapestry for wall decor or bed cover.",
      price: 35,
      stock: 17,
      stores: [{ name: "Thread & Ink" }]
    },
    {
      id: 487,
      name: "Geometric Rug",
      image: "/geometric_rug.jpg",
      brand: "Rugify",
      description: "Soft area rug with modern geometric pattern.",
      price: 95,
      stock: 8,
      stores: [{ name: "Amazon" }, { name: "Rugify" }]
    },
    {
      id: 488,
      name: "Ceramic Vase Set",
      image: "/ceramic_vase.jpg",
      brand: "ClayCraft",
      description: "Minimalist ceramic vases for dried flowers or shelf decor.",
      price: 40,
      stock: 22,
      stores: [{ name: "Konga" }]
    },
    {
      id: 489,
      name: "Framed Motivational Quotes",
      image: "/motivational_frame.jpg",
      brand: "InspireDecor",
      description: "Set of 3 framed inspirational quote prints.",
      price: 38,
      stock: 14,
      stores: [{ name: "InspireDecor" }]
    },
    {
      id: 490,
      name: "Hanging Wall Mirror",
      image: "/wall_mirror.jpg",
      brand: "Reflekt",
      description: "Decorative round mirror with leather strap hanger.",
      price: 75,
      stock: 9,
      stores: [{ name: "Reflekt" }]
    },
    {
      id: 491,
      name: "Wooden Photo Frame Set",
      image: "/photo_frames.jpg",
      brand: "FrameIt",
      description: "Set of 5 assorted wooden photo frames for gallery wall.",
      price: 55,
      stock: 16,
      stores: [{ name: "Konga" }]
    },
    {
      id: 492,
      name: "Aroma Diffuser Lamp",
      image: "/diffuser_lamp.jpg",
      brand: "ZenGlow",
      description: "Ultrasonic diffuser and lamp combo for relaxing ambiance.",
      price: 65,
      stock: 18,
      stores: [{ name: "ZenGlow" }]
    },
    {
      id: 493,
      name: "Mason Jar Sconce Set",
      image: "/mason_jar_sconce.jpg",
      brand: "RusticCharm",
      description: "Wall-mounted mason jar sconces with LED fairy lights.",
      price: 48,
      stock: 13,
      stores: [{ name: "RusticCharm" }]
    },
    {
      id: 494,
      name: "Hanging Macrame Shelf",
      image: "/macrame_shelf.jpg",
      brand: "BohoNest",
      description: "Handmade boho shelf perfect for plants and books.",
      price: 52,
      stock: 7,
      stores: [{ name: "BohoNest" }]
    },
    {
      id: 495,
      name: "Wall Mounted Candle Holders",
      image: "/candle_holders.jpg",
      brand: "GlowArt",
      description: "Set of 2 decorative wall candle sconces.",
      price: 30,
      stock: 21,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 496,
      name: "Decorative Table Lamp",
      image: "/table_lamp.jpg",
      brand: "Light & Style",
      description: "Modern LED lamp with touch control and dimming.",
      price: 60,
      stock: 11,
      stores: [{ name: "Light & Style" }]
    },
    {
      id: 497,
      name: "Artificial Flower Bouquet",
      image: "/flower_bouquet.jpg",
      brand: "BloomNest",
      description: "Lifelike silk flower bouquet for vases or centerpieces.",
      price: 28,
      stock: 24,
      stores: [{ name: "BloomNest" }]
    },
    {
      id: 498,
      name: "Floating Wall Shelves",
      image: "/floating_shelves.jpg",
      brand: "Shelvo",
      description: "Set of 3 wooden floating shelves for minimalist spaces.",
      price: 68,
      stock: 12,
      stores: [{ name: "Shelvo" }]
    },
    {
      id: 499,
      name: "LED Neon Wall Sign",
      image: "/neon_sign.jpg",
      brand: "GlowFX",
      description: "Colorful 'Good Vibes Only' neon sign for bedrooms.",
      price: 42,
      stock: 20,
      stores: [{ name: "GlowFX" }]
    },
    {
      id: 500,
      name: "Decorative Lantern Set",
      image: "/lantern_set.jpg",
      brand: "VintageFlare",
      description: "Rustic lanterns for indoor/outdoor use.",
      price: 58,
      stock: 10,
      stores: [{ name: "VintageFlare" }]
    }
  ]
}
,
{
  name: "Bath & Cleaning Supplies",
  items: [
    {
      id: 501,
      name: "Microfiber Cleaning Cloths (Pack of 12)",
      image: "/microfiber_cloths.jpg",
      brand: "CleanPro",
      description: "Highly absorbent and reusable cloths for all surfaces.",
      price: 12.99,
      stock: 100,
      stores: [{ name: "Jumia" }, { name: "Konga" }]
    },
    {
      id: 502,
      name: "Bathroom Scrub Brush Set",
      image: "/scrub_brush_set.jpg",
      brand: "ScrubMate",
      description: "Multi-angle brushes for deep bathroom cleaning.",
      price: 19.99,
      stock: 60,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 503,
      name: "Disinfectant Floor Cleaner (1L)",
      image: "/floor_cleaner.jpg",
      brand: "Dettol",
      description: "Kills 99.9% of germs with a refreshing lemon scent.",
      price: 8.99,
      stock: 80,
      stores: [{ name: "Konga" }]
    },
    {
      id: 504,
      name: "Automatic Soap Dispenser",
      image: "/soap_dispenser.jpg",
      brand: "AutoSoap",
      description: "Touchless dispenser for hand hygiene and cleanliness.",
      price: 29.99,
      stock: 45,
      stores: [{ name: "Jumia" }, { name: "Kara" }]
    },
    {
      id: 505,
      name: "Toilet Bowl Cleaner (Twin Pack)",
      image: "/toilet_cleaner.jpg",
      brand: "Harpic",
      description: "Powerful toilet cleaner with limescale remover.",
      price: 10.5,
      stock: 70,
      stores: [{ name: "Supermart" }]
    },
    {
      id: 506,
      name: "Scented Bathroom Air Freshener",
      image: "/air_freshener.jpg",
      brand: "Glade",
      description: "Long-lasting fragrance for your bathroom.",
      price: 6.99,
      stock: 90,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 507,
      name: "Shower Caddy Organizer",
      image: "/shower_caddy.jpg",
      brand: "BathEase",
      description: "Rust-proof hanging organizer for bath essentials.",
      price: 18.5,
      stock: 50,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 508,
      name: "Multipurpose Cleaning Spray",
      image: "/cleaning_spray.jpg",
      brand: "Mr. Clean",
      description: "Effective spray for kitchen, bathroom, and surfaces.",
      price: 7.99,
      stock: 110,
      stores: [{ name: "Konga" }]
    },
    {
      id: 509,
      name: "Bath Mat Non-Slip Set",
      image: "/bath_mat.jpg",
      brand: "HomeSoft",
      description: "Plush and absorbent bath mat with anti-skid back.",
      price: 22.0,
      stock: 65,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 510,
      name: "Toilet Brush & Holder Set",
      image: "/toilet_brush.jpg",
      brand: "ScrubPro",
      description: "Durable toilet brush with a stylish holder.",
      price: 9.99,
      stock: 75,
      stores: [{ name: "Kara" }]
    },
    {
      id: 511,
      name: "Shower Curtain with Hooks",
      image: "/shower_curtain.jpg",
      brand: "AquaGuard",
      description: "Waterproof and mildew-resistant shower curtain.",
      price: 16.0,
      stock: 60,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 512,
      name: "Automatic Toilet Cleaner Tablets",
      image: "/toilet_tablets.jpg",
      brand: "BlueFlush",
      description: "Cleans with every flush and adds freshness.",
      price: 5.5,
      stock: 95,
      stores: [{ name: "Supermart" }]
    },
    {
      id: 513,
      name: "Reusable Mop Set with Bucket",
      image: "/mop_set.jpg",
      brand: "SpinMop",
      description: "360-degree mop with easy wring system.",
      price: 35.0,
      stock: 40,
      stores: [{ name: "Konga" }]
    },
    {
      id: 514,
      name: "Bathroom Organizer Shelf",
      image: "/bathroom_shelf.jpg",
      brand: "NeatSpace",
      description: "Wall-mounted shelf for organizing bath items.",
      price: 24.99,
      stock: 48,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 515,
      name: "Eco-Friendly Laundry Detergent",
      image: "/laundry_detergent.jpg",
      brand: "EcoWash",
      description: "Plant-based, safe for sensitive skin & environment.",
      price: 11.49,
      stock: 85,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 516,
      name: "Bath Towel Set (6 Pieces)",
      image: "/towel_set.jpg",
      brand: "SoftNest",
      description: "Ultra-soft cotton towels in assorted sizes.",
      price: 45.0,
      stock: 35,
      stores: [{ name: "Konga" }]
    },
    {
      id: 517,
      name: "Bathroom Slippers (Pair)",
      image: "/bath_slippers.jpg",
      brand: "ComfortSteps",
      description: "Anti-slip waterproof slippers for bath and spa.",
      price: 12.0,
      stock: 50,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 518,
      name: "Bathroom Mirror with LED Light",
      image: "/led_mirror.jpg",
      brand: "GlowView",
      description: "Touch-sensor LED mirror for grooming and decor.",
      price: 55.99,
      stock: 20,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 519,
      name: "Hand Sanitizer Gel (500ml)",
      image: "/hand_sanitizer.jpg",
      brand: "PureGuard",
      description: "Kills 99.99% of germs with aloe vera & vitamin E.",
      price: 6.5,
      stock: 100,
      stores: [{ name: "Kara" }]
    },
    {
      id: 520,
      name: "Bathroom Storage Cabinet",
      image: "/bathroom_cabinet.jpg",
      brand: "OrganizeIt",
      description: "Freestanding cabinet for extra bathroom storage.",
      price: 79.99,
      stock: 18,
      stores: [{ name: "Jumia" }, { name: "Konga" }]
    }
  ]
}
,
{
  name: "Personal Care & Hygiene",
  items: [
    {
      id: 521,
      name: "Colgate Total Toothpaste",
      image: "/colgate_total.jpg",
      brand: "Colgate",
      description: "All-in-one toothpaste for complete oral protection.",
      price: 5.99,
      stock: 200,
      stores: [{ name: "Jumia" }, { name: "SuperMart" }]
    },
    {
      id: 522,
      name: "Oral-B Toothbrush Pack",
      image: "/oralb_toothbrush.jpg",
      brand: "Oral-B",
      description: "Soft-bristle toothbrushes for gentle yet effective cleaning.",
      price: 8.49,
      stock: 180,
      stores: [{ name: "Amazon" }, { name: "SuperMart" }]
    },
    {
      id: 523,
      name: "Dettol Antiseptic Liquid",
      image: "/dettol_antiseptic.jpg",
      brand: "Dettol",
      description: "Multipurpose disinfectant for skin, wounds, and surfaces.",
      price: 6.99,
      stock: 150,
      stores: [{ name: "Dettol Store" }]
    },
    {
      id: 524,
      name: "Always Ultra Thin Pads",
      image: "/always_ultra.jpg",
      brand: "Always",
      description: "Comfortable sanitary pads with superior absorption.",
      price: 4.49,
      stock: 220,
      stores: [{ name: "HealthPlus" }]
    },
    {
      id: 525,
      name: "Dove Sensitive Skin Soap",
      image: "/dove_sensitive.jpg",
      brand: "Dove",
      description: "Gentle cleansing bar for sensitive skin types.",
      price: 3.99,
      stock: 260,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 526,
      name: "Old Spice Deodorant",
      image: "/old_spice.jpg",
      brand: "Old Spice",
      description: "Long-lasting deodorant with classic masculine scent.",
      price: 7.49,
      stock: 170,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 527,
      name: "Nivea Body Lotion",
      image: "/nivea_lotion.jpg",
      brand: "Nivea",
      description: "Hydrating body lotion for daily moisturizing care.",
      price: 9.99,
      stock: 140,
      stores: [{ name: "Konga" }]
    },
    {
      id: 528,
      name: "Listerine Mouthwash",
      image: "/listerine.jpg",
      brand: "Listerine",
      description: "Antibacterial mouthwash for fresh breath and healthy gums.",
      price: 6.89,
      stock: 190,
      stores: [{ name: "HealthPlus" }]
    },
    {
      id: 529,
      name: "Vaseline Petroleum Jelly",
      image: "/vaseline.jpg",
      brand: "Vaseline",
      description: "Healing moisturizer for dry skin and minor cuts.",
      price: 4.99,
      stock: 230,
      stores: [{ name: "SuperMart" }]
    },
    {
      id: 530,
      name: "Gillette Razor Blades",
      image: "/gillette_blades.jpg",
      brand: "Gillette",
      description: "Smooth shave with sharp, comfortable blades.",
      price: 10.49,
      stock: 160,
      stores: [{ name: "Gillette Store" }]
    },
    {
      id: 531,
      name: "Shea Moisture Shampoo",
      image: "/shea_shampoo.jpg",
      brand: "Shea Moisture",
      description: "Sulfate-free shampoo enriched with natural ingredients.",
      price: 11.99,
      stock: 120,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 532,
      name: "Neutrogena Face Wash",
      image: "/neutrogena_wash.jpg",
      brand: "Neutrogena",
      description: "Oil-free face cleanser for clear and healthy skin.",
      price: 8.99,
      stock: 130,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 533,
      name: "Always Panty Liners",
      image: "/panty_liners.jpg",
      brand: "Always",
      description: "Discreet and absorbent daily liners for freshness.",
      price: 3.99,
      stock: 210,
      stores: [{ name: "HealthPlus" }]
    },
    {
      id: 534,
      name: "Durex Condoms",
      image: "/durex_condoms.jpg",
      brand: "Durex",
      description: "Premium latex condoms for safe and pleasurable intimacy.",
      price: 6.49,
      stock: 100,
      stores: [{ name: "PharmacyStore" }]
    },
    {
      id: 535,
      name: "Clean & Clear Toner",
      image: "/clean_clear.jpg",
      brand: "Clean & Clear",
      description: "Oil-controlling toner for acne-prone skin.",
      price: 5.99,
      stock: 90,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 536,
      name: "Aveeno Daily Moisturizer",
      image: "/aveeno.jpg",
      brand: "Aveeno",
      description: "Soothing oat-based moisturizer for all skin types.",
      price: 12.49,
      stock: 110,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 537,
      name: "Sensodyne Toothpaste",
      image: "/sensodyne.jpg",
      brand: "Sensodyne",
      description: "Toothpaste specially formulated for sensitive teeth.",
      price: 6.79,
      stock: 130,
      stores: [{ name: "HealthPlus" }]
    },
    {
      id: 538,
      name: "Olay Night Cream",
      image: "/olay_night.jpg",
      brand: "Olay",
      description: "Hydrating night cream for youthful and smooth skin.",
      price: 14.99,
      stock: 95,
      stores: [{ name: "Konga" }]
    },
    {
      id: 539,
      name: "Lifebuoy Handwash",
      image: "/lifebuoy.jpg",
      brand: "Lifebuoy",
      description: "Antibacterial hand wash for hygiene and protection.",
      price: 4.29,
      stock: 200,
      stores: [{ name: "SuperMart" }]
    },
    {
      id: 540,
      name: "Rexona Antiperspirant",
      image: "/rexona.jpg",
      brand: "Rexona",
      description: "Roll-on deodorant for long-lasting dryness and confidence.",
      price: 5.49,
      stock: 175,
      stores: [{ name: "Jumia" }]
    }
  ]
}
,
{
  name: "Arts, Crafts & DIY Kits",
  items: [
    {
      id: 541,
      name: "Acrylic Paint Set",
      image: "/acrylic_paint_set.jpg",
      brand: "CraftsPro",
      description: "24 vibrant acrylic colors ideal for canvas painting.",
      price: 28.99,
      stock: 60,
      stores: [{ name: "Jumia" }, { name: "Amazon" }]
    },
    {
      id: 542,
      name: "Wood Burning Kit",
      image: "/wood_burning_kit.jpg",
      brand: "PyroMaster",
      description: "Complete pyrography toolset for wood carving and burning.",
      price: 39.99,
      stock: 25,
      stores: [{ name: "Konga" }]
    },
    {
      id: 543,
      name: "Beading Starter Kit",
      image: "/beading_kit.jpg",
      brand: "BeadWorks",
      description: "Everything you need to start beading jewelry at home.",
      price: 19.99,
      stock: 45,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 544,
      name: "Origami Paper Pack",
      image: "/origami_paper.jpg",
      brand: "PaperArt",
      description: "100 sheets of high-quality, double-sided origami paper.",
      price: 9.99,
      stock: 100,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 545,
      name: "DIY Candle Making Kit",
      image: "/candle_kit.jpg",
      brand: "GlowCraft",
      description: "Includes wax, wicks, scents, and containers.",
      price: 32.99,
      stock: 35,
      stores: [{ name: "Craft Store" }, { name: "Amazon" }]
    },
    {
      id: 546,
      name: "Kids’ Finger Painting Set",
      image: "/finger_paint.jpg",
      brand: "ColorFun",
      description: "Non-toxic paint set for children’s creative fun.",
      price: 15.99,
      stock: 50,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 547,
      name: "DIY Embroidery Kit",
      image: "/embroidery_kit.jpg",
      brand: "StitchUp",
      description: "Beginner embroidery hoop with threads and patterns.",
      price: 21.50,
      stock: 40,
      stores: [{ name: "Konga" }]
    },
    {
      id: 548,
      name: "DIY Resin Art Kit",
      image: "/resin_art.jpg",
      brand: "ArtGlow",
      description: "Create glossy resin crafts with this beginner kit.",
      price: 34.99,
      stock: 20,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 549,
      name: "Scrapbook Album Kit",
      image: "/scrapbook.jpg",
      brand: "Memories",
      description: "Perfect for memory keeping and creative journaling.",
      price: 26.50,
      stock: 30,
      stores: [{ name: "Craft Store" }]
    },
    {
      id: 550,
      name: "Coloring Book for Adults",
      image: "/adult_coloring.jpg",
      brand: "ZenArt",
      description: "Relax with intricate patterns and mandalas.",
      price: 12.99,
      stock: 60,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 551,
      name: "Clay Sculpting Kit",
      image: "/clay_kit.jpg",
      brand: "MoldIt",
      description: "Includes modeling clay and sculpting tools.",
      price: 29.99,
      stock: 25,
      stores: [{ name: "Konga" }]
    },
    {
      id: 552,
      name: "DIY Soap Making Kit",
      image: "/soap_kit.jpg",
      brand: "CleanCraft",
      description: "Melt-and-pour base, fragrances, molds and colorants.",
      price: 36.00,
      stock: 15,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 553,
      name: "Tie-Dye Kit",
      image: "/tie_dye.jpg",
      brand: "ColorSplash",
      description: "Bright dye powders, gloves, rubber bands included.",
      price: 18.75,
      stock: 55,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 554,
      name: "Calligraphy Starter Kit",
      image: "/calligraphy_kit.jpg",
      brand: "InkStyle",
      description: "Nibs, pen holder, and guide sheets for beginners.",
      price: 23.99,
      stock: 22,
      stores: [{ name: "Craft Store" }]
    },
    {
      id: 555,
      name: "Glass Painting Kit",
      image: "/glass_painting.jpg",
      brand: "ArtStain",
      description: "Glass paints, brushes, and design stencils included.",
      price: 27.99,
      stock: 18,
      stores: [{ name: "Konga" }]
    },
    {
      id: 556,
      name: "Quilling Paper Kit",
      image: "/quilling_kit.jpg",
      brand: "RollArt",
      description: "Paper strips, slotted tool, and glue included.",
      price: 14.99,
      stock: 65,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 557,
      name: "DIY Leather Craft Kit",
      image: "/leather_craft.jpg",
      brand: "CraftHide",
      description: "Tools and leather pieces to make wallets and keychains.",
      price: 42.50,
      stock: 12,
      stores: [{ name: "Craft Store" }]
    },
    {
      id: 558,
      name: "Miniature House Kit",
      image: "/miniature_house.jpg",
      brand: "TinyHome",
      description: "Build a tiny model house with lights and furniture.",
      price: 48.99,
      stock: 10,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 559,
      name: "DIY Diamond Painting Kit",
      image: "/diamond_painting.jpg",
      brand: "SparkleArt",
      description: "Stick colorful diamonds to canvas to create art.",
      price: 24.99,
      stock: 30,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 560,
      name: "Fabric Paint Set",
      image: "/fabric_paint.jpg",
      brand: "TextileColor",
      description: "12 fabric paints for custom clothing and crafts.",
      price: 19.99,
      stock: 40,
      stores: [{ name: "Konga" }]
    }
  ]
}
,
{
  name: "Books & Learning",
  items: [
    {
      id: 561,
      name: "Atomic Habits",
      image: "/atomic_habits.jpg",
      brand: "James Clear",
      description: "A guide to building good habits and breaking bad ones.",
      price: 18.99,
      stock: 45,
      stores: [{ name: "Amazon" }, { name: "Jumia" }]
    },
    {
      id: 562,
      name: "Think and Grow Rich",
      image: "/think_and_grow_rich.jpg",
      brand: "Napoleon Hill",
      description: "Classic personal development and success book.",
      price: 14.5,
      stock: 32,
      stores: [{ name: "Book Depository" }]
    },
    {
      id: 563,
      name: "Rich Dad Poor Dad",
      image: "/rich_dad_poor_dad.jpg",
      brand: "Robert Kiyosaki",
      description: "Finance book that changes your perception of money.",
      price: 16.75,
      stock: 38,
      stores: [{ name: "Konga" }, { name: "Amazon" }]
    },
    {
      id: 564,
      name: "Python Crash Course",
      image: "/python_crash_course.jpg",
      brand: "Eric Matthes",
      description: "A hands-on project-based introduction to programming in Python.",
      price: 28,
      stock: 22,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 565,
      name: "The 5 AM Club",
      image: "/5am_club.jpg",
      brand: "Robin Sharma",
      description: "Own your morning, elevate your life.",
      price: 17.99,
      stock: 29,
      stores: [{ name: "Jumia" }, { name: "Amazon" }]
    },
    {
      id: 566,
      name: "Start With Why",
      image: "/start_with_why.jpg",
      brand: "Simon Sinek",
      description: "How great leaders inspire everyone to take action.",
      price: 19.99,
      stock: 35,
      stores: [{ name: "Book Depository" }]
    },
    {
      id: 567,
      name: "Cracking the Coding Interview",
      image: "/cracking_coding.jpg",
      brand: "Gayle Laakmann McDowell",
      description: "189 programming questions and solutions for tech interviews.",
      price: 35.99,
      stock: 14,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 568,
      name: "The Alchemist",
      image: "/alchemist.jpg",
      brand: "Paulo Coelho",
      description: "A fable about following your dream.",
      price: 13.49,
      stock: 27,
      stores: [{ name: "Konga" }]
    },
    {
      id: 569,
      name: "Educated",
      image: "/educated.jpg",
      brand: "Tara Westover",
      description: "A memoir about family, education, and resilience.",
      price: 15.99,
      stock: 21,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 570,
      name: "The Subtle Art of Not Giving a F*ck",
      image: "/subtle_art.jpg",
      brand: "Mark Manson",
      description: "A counterintuitive approach to living a good life.",
      price: 17.95,
      stock: 30,
      stores: [{ name: "Jumia" }, { name: "Amazon" }]
    },
    {
      id: 571,
      name: "Mastering React",
      image: "/mastering_react.jpg",
      brand: "Adam Horton",
      description: "Learn advanced React techniques with hands-on projects.",
      price: 29.99,
      stock: 18,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 572,
      name: "Mindset",
      image: "/mindset.jpg",
      brand: "Carol S. Dweck",
      description: "The new psychology of success.",
      price: 16.95,
      stock: 25,
      stores: [{ name: "Book Depository" }]
    },
    {
      id: 573,
      name: "Designing Your Life",
      image: "/designing_your_life.jpg",
      brand: "Bill Burnett & Dave Evans",
      description: "Build a life that works for you.",
      price: 20.5,
      stock: 19,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 574,
      name: "How to Win Friends & Influence People",
      image: "/how_to_win_friends.jpg",
      brand: "Dale Carnegie",
      description: "Timeless principles for personal and professional success.",
      price: 14.99,
      stock: 34,
      stores: [{ name: "Amazon" }, { name: "Konga" }]
    },
    {
      id: 575,
      name: "Grit",
      image: "/grit.jpg",
      brand: "Angela Duckworth",
      description: "The power of passion and perseverance.",
      price: 18.25,
      stock: 20,
      stores: [{ name: "Book Depository" }]
    },
    {
      id: 576,
      name: "Principles: Life & Work",
      image: "/principles.jpg",
      brand: "Ray Dalio",
      description: "Powerful advice from one of the world’s top investors.",
      price: 24.95,
      stock: 12,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 577,
      name: "You Are a Badass",
      image: "/you_are_badass.jpg",
      brand: "Jen Sincero",
      description: "How to stop doubting your greatness and start living.",
      price: 14.95,
      stock: 22,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 578,
      name: "Rework",
      image: "/rework.jpg",
      brand: "Jason Fried & David Heinemeier Hansson",
      description: "A new approach to business and productivity.",
      price: 21.99,
      stock: 15,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 579,
      name: "Digital Minimalism",
      image: "/digital_minimalism.jpg",
      brand: "Cal Newport",
      description: "Choose a focused life in a noisy world.",
      price: 19.95,
      stock: 17,
      stores: [{ name: "Book Depository" }]
    },
    {
      id: 580,
      name: "Deep Work",
      image: "/deep_work.jpg",
      brand: "Cal Newport",
      description: "Rules for focused success in a distracted world.",
      price: 22.5,
      stock: 16,
      stores: [{ name: "Amazon" }]
    }
  ]
}
,
{
  name: "Mother & Baby",
  items: [
    {
      id: 581,
      name: "Huggies Diapers Size 3",
      image: "/huggies_size3.jpg",
      brand: "Huggies",
      description: "Comfortable and absorbent diapers for babies 4-9kg.",
      price: 30,
      stock: 100,
      stores: [{ name: "Jumia" }, { name: "Konga" }]
    },
    {
      id: 582,
      name: "Philips Avent Bottle Set",
      image: "/avent_bottle_set.jpg",
      brand: "Philips Avent",
      description: "Anti-colic baby bottles with natural latch nipples.",
      price: 55,
      stock: 25,
      stores: [{ name: "Amazon" }, { name: "Baby World" }]
    },
    {
      id: 583,
      name: "Johnson's Baby Lotion",
      image: "/johnsons_lotion.jpg",
      brand: "Johnson's",
      description: "Gentle moisturizing lotion for baby’s sensitive skin.",
      price: 12,
      stock: 60,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 584,
      name: "Medela Breast Pump",
      image: "/medela_pump.jpg",
      brand: "Medela",
      description: "Electric breast pump with 2-phase expression technology.",
      price: 180,
      stock: 10,
      stores: [{ name: "Mothercare" }]
    },
    {
      id: 585,
      name: "Baby Cot with Mattress",
      image: "/baby_cot.jpg",
      brand: "Dream On Me",
      description: "Wooden baby cot with comfy mattress and storage drawer.",
      price: 250,
      stock: 8,
      stores: [{ name: "Konga" }]
    },
    {
      id: 586,
      name: "Baby Wipes (72 Pack)",
      image: "/baby_wipes.jpg",
      brand: "Pampers",
      description: "Soft baby wipes enriched with aloe for gentle cleaning.",
      price: 8,
      stock: 200,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 587,
      name: "Tommee Tippee Sterilizer",
      image: "/tippee_sterilizer.jpg",
      brand: "Tommee Tippee",
      description: "Microwave steam sterilizer for baby feeding accessories.",
      price: 65,
      stock: 14,
      stores: [{ name: "Baby Store" }]
    },
    {
      id: 588,
      name: "Baby Rocker",
      image: "/baby_rocker.jpg",
      brand: "Fisher-Price",
      description: "Soothing baby rocker with calming vibrations.",
      price: 99,
      stock: 15,
      stores: [{ name: "Mothercare" }]
    },
    {
      id: 589,
      name: "Infant Car Seat",
      image: "/infant_car_seat.jpg",
      brand: "Chicco",
      description: "Rear-facing infant car seat with padded safety harness.",
      price: 120,
      stock: 12,
      stores: [{ name: "Konga" }]
    },
    {
      id: 590,
      name: "Baby Food Processor",
      image: "/baby_food_processor.jpg",
      brand: "Beaba",
      description: "All-in-one baby food maker for steaming, blending, and reheating.",
      price: 140,
      stock: 7,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 591,
      name: "Baby Bath Set",
      image: "/baby_bath_set.jpg",
      brand: "Summer Infant",
      description: "Complete bath set with tub, shampoo rinse cup, and accessories.",
      price: 45,
      stock: 20,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 592,
      name: "Pacifier 2-Pack",
      image: "/pacifier.jpg",
      brand: "Nuk",
      description: "Orthodontic pacifiers for calming newborns.",
      price: 6,
      stock: 100,
      stores: [{ name: "Baby Center" }]
    },
    {
      id: 593,
      name: "Nursing Pillow",
      image: "/nursing_pillow.jpg",
      brand: "Boppy",
      description: "Ergonomic nursing pillow for comfortable feeding sessions.",
      price: 40,
      stock: 18,
      stores: [{ name: "Mothercare" }]
    },
    {
      id: 594,
      name: "Baby Monitor",
      image: "/baby_monitor.jpg",
      brand: "Motorola",
      description: "Video baby monitor with night vision and 2-way audio.",
      price: 130,
      stock: 9,
      stores: [{ name: "Amazon" }]
    },
    {
      id: 595,
      name: "Baby Carrier",
      image: "/baby_carrier.jpg",
      brand: "Ergobaby",
      description: "Adjustable baby carrier with lumbar support and breathable fabric.",
      price: 110,
      stock: 16,
      stores: [{ name: "Konga" }]
    },
    {
      id: 596,
      name: "Diaper Bag Organizer",
      image: "/diaper_bag.jpg",
      brand: "Skip Hop",
      description: "Stylish diaper bag with multiple compartments and changing pad.",
      price: 75,
      stock: 22,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 597,
      name: "Baby Teether Rings",
      image: "/teether_rings.jpg",
      brand: "Munchkin",
      description: "Soft and safe teether rings to soothe teething pain.",
      price: 10,
      stock: 150,
      stores: [{ name: "Baby World" }]
    },
    {
      id: 598,
      name: "Baby Onesies (5-Pack)",
      image: "/baby_onesies.jpg",
      brand: "Carter's",
      description: "Cotton onesies for everyday comfort and convenience.",
      price: 35,
      stock: 40,
      stores: [{ name: "Konga" }]
    },
    {
      id: 599,
      name: "Digital Thermometer",
      image: "/baby_thermometer.jpg",
      brand: "Braun",
      description: "Accurate digital thermometer for fast baby temperature readings.",
      price: 25,
      stock: 30,
      stores: [{ name: "Jumia" }]
    },
    {
      id: 600,
      name: "Maternity Pillow",
      image: "/maternity_pillow.jpg",
      brand: "Leachco",
      description: "Full-body maternity pillow for better sleep and support.",
      price: 90,
      stock: 12,
      stores: [{ name: "Amazon" }]
    }
  ]
}


];

export default categoriesData;
