export type PropertyStatus = "Available" | "Funded";

export type Property = {
  id: string;
  name: string;
  location: "Dubai Marina" | "Downtown" | "Business Bay";
  status: PropertyStatus;
  badges: Array<"Rented" | "Smart">;
  priceAED: number;
  annualizedReturnPercent: number;
  yieldPercent: number;
  appreciationPercent: number;
  fundingProgressPercent: number;
  fundedDate?: string;
  investorsCount?: number;
  imageUrl: string;
};

export const properties: Property[] = [
  {
    id: "p1",
    name: "Marina Skyline Residences",
    location: "Dubai Marina",
    status: "Available",
    badges: ["Rented", "Smart"],
    priceAED: 1750000,
    annualizedReturnPercent: 10.34,
    yieldPercent: 7.1,
    appreciationPercent: 3.24,
    fundingProgressPercent: 78,
    investorsCount: 312,
    imageUrl: "https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "p2",
    name: "Downtown Executive Tower",
    location: "Downtown",
    status: "Funded",
    badges: ["Rented"],
    priceAED: 2400000,
    annualizedReturnPercent: 9.85,
    yieldPercent: 6.6,
    appreciationPercent: 3.25,
    fundingProgressPercent: 100,
    fundedDate: "2025-10-03",
    imageUrl: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "p3",
    name: "Business Bay Urban Loft",
    location: "Business Bay",
    status: "Available",
    badges: ["Smart"],
    priceAED: 1350000,
    annualizedReturnPercent: 11.2,
    yieldPercent: 7.9,
    appreciationPercent: 3.3,
    fundingProgressPercent: 44,
    investorsCount: 128,
    imageUrl: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "p4",
    name: "Marina Pearl Apartments",
    location: "Dubai Marina",
    status: "Funded",
    badges: [],
    priceAED: 1600000,
    annualizedReturnPercent: 8.9,
    yieldPercent: 6.1,
    appreciationPercent: 2.8,
    fundingProgressPercent: 100,
    fundedDate: "2025-08-21",
    imageUrl: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "p5",
    name: "Downtown Boulevard View",
    location: "Downtown",
    status: "Available",
    badges: ["Rented"],
    priceAED: 1950000,
    annualizedReturnPercent: 10.1,
    yieldPercent: 7.2,
    appreciationPercent: 2.9,
    fundingProgressPercent: 63,
    investorsCount: 219,
    imageUrl: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "p6",
    name: "Business Bay Canal Suites",
    location: "Business Bay",
    status: "Available",
    badges: ["Smart"],
    priceAED: 1490000,
    annualizedReturnPercent: 10.9,
    yieldPercent: 7.5,
    appreciationPercent: 3.4,
    fundingProgressPercent: 81,
    investorsCount: 402,
    imageUrl: "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&w=1600&q=80",
  },
];
