export type TierName = "Intro" | "Plus" | "Pro" | "Elite" | "Prestige";

export type Tier = {
  name: TierName;
  gradient: string;
  thresholdAED: number;
  cashbackPercent: number;
  referralBonusAED: number;
  perks: string[];
};

export const tiers: Tier[] = [
  {
    name: "Intro",
    gradient: "from-slate-100 to-white",
    thresholdAED: 0,
    cashbackPercent: 0,
    referralBonusAED: 50,
    perks: ["Access to fractional properties", "Standard support", "Basic referral rewards"],
  },
  {
    name: "Plus",
    gradient: "from-emerald-50 to-white",
    thresholdAED: 25000,
    cashbackPercent: 0.25,
    referralBonusAED: 100,
    perks: ["Early property previews", "Enhanced referral rewards", "Faster withdrawals"],
  },
  {
    name: "Pro",
    gradient: "from-teal-50 to-white",
    thresholdAED: 75000,
    cashbackPercent: 0.5,
    referralBonusAED: 150,
    perks: ["Priority allocations", "Advanced performance insights", "Dedicated onboarding"],
  },
  {
    name: "Elite",
    gradient: "from-yellow-50 to-white",
    thresholdAED: 150000,
    cashbackPercent: 0.75,
    referralBonusAED: 250,
    perks: ["VIP support", "Premium events", "Preferred access to new launches"],
  },
  {
    name: "Prestige",
    gradient: "from-amber-100 to-white",
    thresholdAED: 300000,
    cashbackPercent: 1,
    referralBonusAED: 400,
    perks: ["Top-tier allocations", "White-glove experience", "Exclusive partner benefits"],
  },
];
