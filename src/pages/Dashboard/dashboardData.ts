export type Period = "weekly" | "monthly" | "yearly";

// Sample data: replace with your API responses
export const SALES: Record<Period, [string, number][]> = {
  weekly: [["Mon", 18200], ["Tue", 21400], ["Wed", 19800], ["Thu", 24600], ["Fri", 31200], ["Sat", 42800], ["Sun", 39500]],
  monthly: [["Week 1", 182000], ["Week 2", 196500], ["Week 3", 174300], ["Week 4", 221800]],
  yearly: [["Jan", 710], ["Feb", 680], ["Mar", 742], ["Apr", 805], ["May", 890], ["Jun", 760], ["Jul", 734], ["Aug", 812], ["Sep", 798], ["Oct", 905], ["Nov", 871], ["Dec", 960]]
    .map(([m, v]) => [m as string, (v as number) * 1000]),
};
export type OrderType = "Dine-in" | "Online" | "Takeaway";

export const ORDER_TOTALS: { type: OrderType; orders: number; amount: number }[] = [
  { type: "Dine-in", orders: 48, amount: 16890 },
  { type: "Online", orders: 23, amount: 7820 },
  { type: "Takeaway", orders: 15, amount: 3740 },
];

// ref: table number for dine-in, order or token number otherwise
export const TICKETS: { type: OrderType; ref: string; items: string; mins: number }[] = [
  { type: "Dine-in", ref: "Table 4", items: "2 Masala dosa, 2 Filter coffee", mins: 6 },
  { type: "Online", ref: "Order #1042", items: "Veg fried rice, Gobi manchurian", mins: 9 },
  { type: "Takeaway", ref: "Token 17", items: "Chicken biryani, Raita", mins: 14 },
  { type: "Dine-in", ref: "Table 2", items: "Paneer tikka, 3 Butter naan", mins: 22 },
];
export const TOP_DISHES: [string, number][] = [["Chicken biryani", 64], ["Masala dosa", 51], ["Filter coffee", 47], ["Paneer tikka", 29]];
export const BUSY_TABLES = [2, 4, 5, 9, 11];

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;