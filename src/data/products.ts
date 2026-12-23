export interface Product {
  id: string;
  name: string;
  category: "Wok classics" | "Sides" | "Drinks";
  price: number;
  tint: "purple" | "pink" | "yellow" | "olive" | "peach" | "green";
  icon: string;
  image?: string;
  outOfStock?: boolean;
}

export const products: Product[] = [
  {
    id: "rice",
    name: "Fried Rice",
    category: "Wok classics",
    price: 249,
    tint: "purple",
    icon: "🍚",
  },
  {
    id: "paneer",
    name: "Chilli Paneer",
    category: "Wok classics",
    price: 298,
    tint: "pink",
    icon: "🌶️",
  },
  {
    id: "noodles",
    name: "Hakka Noodles",
    category: "Wok classics",
    price: 219,
    tint: "yellow",
    icon: "🍜",
  },
  {
    id: "momos",
    name: "Veg Momos",
    category: "Sides",
    price: 179,
    tint: "olive",
    icon: "🥟",
  },
  {
    id: "rolls",
    name: "Spring Rolls",
    category: "Sides",
    price: 159,
    tint: "peach",
    icon: "🌯",
  },
  {
    id: "soda",
    name: "Lime Soda",
    category: "Drinks",
    price: 99,
    tint: "green",
    icon: "🍹",
  },
];
