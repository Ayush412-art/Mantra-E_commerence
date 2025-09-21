enum category {
  cotton,
  nylon,
  polister,
  wool
}

interface inventoryProp {
  icon: string;
  title: string;
  price: number;
  discount: number;
  rating: number[];
  size: string[];
  description: string;
  category: category;
  color ?: string
}

 const inventory: inventoryProp[] = [
  {
    icon: "/assets/sh1.jpg",
    title: "Classic Cotton Tee",
    price: 799,
    discount: 10,
    rating: [5, 4, 5, 4],
    size: ["S", "M", "L", "XL"],
    description: "Soft and breathable cotton t-shirt for everyday wear.",
    category: category.cotton,
    color : 'red'
  },
  {
    icon: "/assets/sh2.jpg",
    title: "Nylon Activewear Tee",
    price: 999,
    discount: 15,
    rating: [4, 4, 3, 5],
    size: ["M", "L", "XL"],
    description: "Lightweight nylon t-shirt for workouts and sports.",
    category: category.nylon,
    color : 'red'
  },
  {
    icon: "/assets/sh3.jpg",
    title: "Polister Graphic Tee",
    price: 699,
    discount: 5,
    rating: [5, 3, 4, 4],
    size: ["S", "M", "L"],
    description: "Trendy graphic t-shirt made with polyester fabric.",
    category: category.polister,
    color : 'red'
  },
  {
    icon: "/assets/sh4.jpg",
    title: "Wool Winter Tee",
    price: 1299,
    discount: 20,
    rating: [5, 5, 4, 5],
    size: ["M", "L", "XL", "XXL"],
    description: "Warm wool t-shirt perfect for chilly weather.",
    category: category.wool,
    color : 'red'
  },
  {
    icon: "/assets/sh5.jpg",
    title: "Premium Cotton Polo",
    price: 1099,
    discount: 12,
    rating: [5, 4, 5, 5],
    size: ["M", "L", "XL"],
    description: "A stylish cotton polo t-shirt with premium finish.",
    category: category.cotton,
    color : 'red'
  },
  {
    icon: "/images/tshirt6.png",
    title: "QuickDry Nylon Tee",
    price: 899,
    discount: 8,
    rating: [4, 3, 4, 4],
    size: ["S", "M", "L", "XL"],
    description: "Moisture-wicking nylon tee ideal for athletes.",
    category: category.nylon,
    color : 'red'
  },
  {
    icon: "/images/tshirt7.png",
    title: "Polister Striped Tee",
    price: 749,
    discount: 10,
    rating: [4, 4, 3, 5],
    size: ["M", "L"],
    description: "Casual striped polyester t-shirt for outings.",
    category: category.polister,
    color : 'red'
  },
  {
    icon: "/images/tshirt8.png",
    title: "Woolen Crew Neck",
    price: 1399,
    discount: 18,
    rating: [5, 5, 5, 4],
    size: ["L", "XL", "XXL"],
    description: "Cozy wool crew neck t-shirt for winters.",
    category: category.wool,
    color : 'red'
  },
  {
    icon: "/images/tshirt9.png",
    title: "Cotton V-Neck Tee",
    price: 699,
    discount: 5,
    rating: [4, 4, 4, 5],
    size: ["S", "M", "L", "XL"],
    description: "Casual cotton V-neck t-shirt with a classic look.",
    category: category.cotton,
    color : 'red'
  },
  {
    icon: "/images/tshirt10.png",
    title: "Nylon Compression Tee",
    price: 1199,
    discount: 25,
    rating: [5, 5, 4, 4],
    size: ["M", "L"],
    description: "Tight-fit nylon compression tee for gym enthusiasts.",
    category: category.nylon,
    color : 'red'
  },
  {
    icon: "/images/tshirt11.png",
    title: "Polister Casual Tee",
    price: 599,
    discount: 10,
    rating: [3, 4, 4, 3],
    size: ["S", "M", "L"],
    description: "Affordable polyester casual t-shirt.",
    category: category.polister,
    color : 'red'
  },
  {
    icon: "/images/tshirt12.png",
    title: "Wool Sports Tee",
    price: 1499,
    discount: 15,
    rating: [5, 4, 5, 5],
    size: ["L", "XL"],
    description: "High-performance wool sports tee for winter games.",
    category: category.wool,
    color : 'red'
  },
  {
    icon: "/images/tshirt13.png",
    title: "Cotton Oversized Tee",
    price: 899,
    discount: 12,
    rating: [4, 5, 4, 4],
    size: ["M", "L", "XL", "XXL"],
    description: "Trendy oversized cotton t-shirt for streetwear lovers.",
    category: category.cotton,
    color : 'red'
  },
  {
    icon: "/images/tshirt14.png",
    title: "Nylon Running Tee",
    price: 849,
    discount: 10,
    rating: [4, 4, 3, 4],
    size: ["S", "M", "L"],
    description: "Breathable nylon tee designed for runners.",
    category: category.nylon,
    color : 'red'
  },
  {
    icon: "/images/tshirt15.png",
    title: "Polister Performance Tee",
    price: 799,
    discount: 12,
    rating: [4, 5, 4, 3],
    size: ["M", "L", "XL"],
    description: "Durable polyester tee for daily performance wear.",
    category: category.polister,
    color : 'red'
  },
  {
    icon: "/images/tshirt16.png",
    title: "Wool Half Sleeve Tee",
    price: 1299,
    discount: 22,
    rating: [5, 4, 4, 5],
    size: ["L", "XL"],
    description: "Half-sleeve wool t-shirt with modern fit.",
    category: category.wool,
    color : 'red'
    
  },
  {
    icon: "/images/tshirt17.png",
    title: "Cotton Round Neck Tee",
    price: 749,
    discount: 7,
    rating: [5, 4, 3, 5],
    size: ["S", "M", "L", "XL"],
    description: "Classic round-neck cotton t-shirt.",
    category: category.cotton,
    color : 'red'
  },
  {
    icon: "/images/tshirt18.png",
    title: "Nylon Gym Tee",
    price: 1099,
    discount: 15,
    rating: [5, 5, 4, 4],
    size: ["M", "L"],
    description: "Stretchable nylon tee for gym and fitness.",
    category: category.nylon,
    color : 'red'
  },
  {
    icon: "/images/tshirt19.png",
    title: "Polister Party Tee",
    price: 999,
    discount: 20,
    rating: [4, 5, 4, 5],
    size: ["M", "L", "XL"],
    description: "Shiny polyester party-wear t-shirt.",
    category: category.polister,
    color : 'red'
  },
  {
    icon: "/images/tshirt20.png",
    title: "Wool Premium Tee",
    price: 1599,
    discount: 25,
    rating: [5, 5, 5, 5],
    size: ["L", "XL", "XXL"],
    description: "Luxury wool tee for premium winter fashion.",
    category: category.wool,
    color : 'red'
  },
];

 export default inventory