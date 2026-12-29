export interface DemoMenuItem {
  id: string;
  name: string;
  category: "Paket Hemat" | "Menu Utama" | "Cemilan" | "Minuman";
  price: number;
  hpp: number;
  description: string;
  available: boolean;
  popular?: boolean;
  spicyOption?: boolean;
}

export interface DemoOrderItem {
  menuId: string;
  name: string;
  qty: number;
  unitPrice: number;
  unitHpp: number;
  note?: string;
}

export interface DemoTransaction {
  id: string;
  createdAt: string;
  customerName: string;
  channel: "Dine-In" | "Takeaway" | "Delivery" | "Menu Digital";
  tableOrNote?: string;
  status: "Antrean Online" | "Lunas";
  items: DemoOrderItem[];
  subtotal: number;
  discount: number;
  voucherCode?: string;
  pb1Tax: number;
  netRevenue: number;
  totalHpp: number;
  netProfit: number;
  paymentMethod: "QRIS Dinamis" | "Tunai" | "Transfer";
}

export interface MarginRecipePreset {
  id: string;
  name: string;
  category: string;
  portionsPerBatch: number;
  directMaterials: { id: string; name: string; totalCost: number }[];
  variableOverhead: { id: string; name: string; totalCost: number }[];
  packaging: { id: string; name: string; unitCost: number }[];
  targetMarginPct: number;
  appCommissionPct: number;
  fixedAppFee: number;
  promoQty: number;
  promoDiscountPct: number;
  promoDiscountCap: number;
}

export const DEMO_BRAND = {
  name: "Kedai Nusantara",
  suiteName: "ServeCore Suite v4.2",
  city: "Malang · Mode Simulasi",
  hours: "Buka 24 Jam (Mode Demo)",
  rating: "4.9",
  reviews: "240+ ulasan simulasi",
} as const;

export const INITIAL_DEMO_MENU: DemoMenuItem[] = [
  {
    id: "mn-1",
    name: "Ayam Geprek Sambal Matah",
    category: "Menu Utama",
    price: 24000,
    hpp: 10450,
    description:
      "Ayam crispy fillet dengan sambal matah segar khas Nusantara & nasi pulen.",
    available: true,
    popular: true,
    spicyOption: true,
  },
  {
    id: "mn-2",
    name: "Paket Hemat Geprek + Es Teh",
    category: "Paket Hemat",
    price: 27000,
    hpp: 11850,
    description:
      "Bundling best seller: Ayam Geprek Sambal Matah lengkap dengan Es Teh Manis.",
    available: true,
    popular: true,
    spicyOption: true,
  },
  {
    id: "mn-3",
    name: "Rice Bowl Beef Teriyaki",
    category: "Menu Utama",
    price: 32000,
    hpp: 15200,
    description:
      "Irisan daging sapi saus teriyaki gurih manis, telur omega setengah matang & wijen.",
    available: true,
    popular: true,
    spicyOption: false,
  },
  {
    id: "mn-4",
    name: "Nasi Tongkol Kemangi",
    category: "Menu Utama",
    price: 22000,
    hpp: 9800,
    description:
      "Tongkol suwir aromatik daun kemangi & serai dengan lalapan segar.",
    available: true,
    spicyOption: true,
  },
  {
    id: "mn-5",
    name: "Tahu Walik Crispy (6 pcs)",
    category: "Cemilan",
    price: 15000,
    hpp: 5900,
    description:
      "Tahu walik renyah isi adonan ayam gurih, cocok untuk teman ngopi atau makan siang.",
    available: true,
    spicyOption: false,
  },
  {
    id: "mn-6",
    name: "Kopi Susu Gula Aren 250ml",
    category: "Minuman",
    price: 18000,
    hpp: 6150,
    description:
      "House blend espresso arabika-robusta, susu creamy & gula aren organik.",
    available: true,
    popular: true,
    spicyOption: false,
  },
  {
    id: "mn-7",
    name: "Es Jeruk Peras Murni",
    category: "Minuman",
    price: 12000,
    hpp: 3800,
    description:
      "Perasan jeruk segar tanpa pemanis buatan, margin sehat untuk bundling.",
    available: true,
    spicyOption: false,
  },
  {
    id: "mn-8",
    name: "Es Teh Manis Nusantara",
    category: "Minuman",
    price: 7000,
    hpp: 1650,
    description: "Seduhan teh melati wangi dingin yang menyegarkan.",
    available: true,
    spicyOption: false,
  },
];

export const DEMO_VOUCHERS = [
  { code: "HEMAT10", label: "Diskon 10% (Maks. Rp 12.000)", pct: 10, max: 12000 },
  { code: "PROMO5K", label: "Potongan Langsung Rp 5.000", flat: 5000 },
] as const;

export const INITIAL_DEMO_TRANSACTIONS: DemoTransaction[] = [
  {
    id: "SC-108",
    createdAt: "Hari ini, 13:15",
    customerName: "Budi Santoso",
    channel: "Menu Digital",
    tableOrNote: "Meja 04 · Level 2",
    status: "Antrean Online",
    items: [
      {
        menuId: "mn-1",
        name: "Ayam Geprek Sambal Matah",
        qty: 2,
        unitPrice: 24000,
        unitHpp: 10450,
        note: "Level 2",
      },
      {
        menuId: "mn-6",
        name: "Kopi Susu Gula Aren 250ml",
        qty: 2,
        unitPrice: 18000,
        unitHpp: 6150,
      },
    ],
    subtotal: 84000,
    discount: 0,
    pb1Tax: 8400,
    netRevenue: 84000,
    totalHpp: 33200,
    netProfit: 50800,
    paymentMethod: "QRIS Dinamis",
  },
  {
    id: "SC-107",
    createdAt: "Hari ini, 12:48",
    customerName: "Sari Kusuma",
    channel: "Dine-In",
    tableOrNote: "Meja 02",
    status: "Lunas",
    items: [
      {
        menuId: "mn-3",
        name: "Rice Bowl Beef Teriyaki",
        qty: 3,
        unitPrice: 32000,
        unitHpp: 15200,
      },
      {
        menuId: "mn-7",
        name: "Es Jeruk Peras Murni",
        qty: 3,
        unitPrice: 12000,
        unitHpp: 3800,
      },
    ],
    subtotal: 132000,
    discount: 12000,
    voucherCode: "HEMAT10",
    pb1Tax: 12000,
    netRevenue: 120000,
    totalHpp: 57000,
    netProfit: 63000,
    paymentMethod: "QRIS Dinamis",
  },
  {
    id: "SC-106",
    createdAt: "Hari ini, 12:12",
    customerName: "Andi Pratama",
    channel: "Takeaway",
    tableOrNote: "Bungkus",
    status: "Lunas",
    items: [
      {
        menuId: "mn-2",
        name: "Paket Hemat Geprek + Es Teh",
        qty: 4,
        unitPrice: 27000,
        unitHpp: 11850,
      },
      {
        menuId: "mn-5",
        name: "Tahu Walik Crispy (6 pcs)",
        qty: 2,
        unitPrice: 15000,
        unitHpp: 5900,
      },
    ],
    subtotal: 138000,
    discount: 5000,
    voucherCode: "PROMO5K",
    pb1Tax: 13300,
    netRevenue: 133000,
    totalHpp: 59200,
    netProfit: 73800,
    paymentMethod: "Tunai",
  },
  {
    id: "SC-105",
    createdAt: "Hari ini, 11:30",
    customerName: "Dina Rahma",
    channel: "Menu Digital",
    tableOrNote: "Takeaway · QRIS",
    status: "Lunas",
    items: [
      {
        menuId: "mn-4",
        name: "Nasi Tongkol Kemangi",
        qty: 3,
        unitPrice: 22000,
        unitHpp: 9800,
      },
      {
        menuId: "mn-6",
        name: "Kopi Susu Gula Aren 250ml",
        qty: 2,
        unitPrice: 18000,
        unitHpp: 6150,
      },
    ],
    subtotal: 102000,
    discount: 0,
    pb1Tax: 10200,
    netRevenue: 102000,
    totalHpp: 41700,
    netProfit: 60300,
    paymentMethod: "QRIS Dinamis",
  },
  {
    id: "SC-104",
    createdAt: "Hari ini, 10:45",
    customerName: "Rizky Wijaya",
    channel: "Dine-In",
    tableOrNote: "Meja 01",
    status: "Lunas",
    items: [
      {
        menuId: "mn-1",
        name: "Ayam Geprek Sambal Matah",
        qty: 5,
        unitPrice: 24000,
        unitHpp: 10450,
      },
      {
        menuId: "mn-8",
        name: "Es Teh Manis Nusantara",
        qty: 5,
        unitPrice: 7000,
        unitHpp: 1650,
      },
    ],
    subtotal: 155000,
    discount: 12000,
    voucherCode: "HEMAT10",
    pb1Tax: 14300,
    netRevenue: 143000,
    totalHpp: 60500,
    netProfit: 82500,
    paymentMethod: "Transfer",
  },
  {
    id: "SC-103",
    createdAt: "Hari ini, 09:50",
    customerName: "Nadia Putri",
    channel: "Delivery",
    tableOrNote: "Kurir Internal",
    status: "Lunas",
    items: [
      {
        menuId: "mn-6",
        name: "Kopi Susu Gula Aren 250ml",
        qty: 6,
        unitPrice: 18000,
        unitHpp: 6150,
      },
      {
        menuId: "mn-5",
        name: "Tahu Walik Crispy (6 pcs)",
        qty: 3,
        unitPrice: 15000,
        unitHpp: 5900,
      },
    ],
    subtotal: 153000,
    discount: 0,
    pb1Tax: 15300,
    netRevenue: 153000,
    totalHpp: 54600,
    netProfit: 98400,
    paymentMethod: "QRIS Dinamis",
  },
];

export const MARGINLAB_PRESETS: MarginRecipePreset[] = [
  {
    id: "preset-geprek",
    name: "Ayam Geprek Sambal Matah",
    category: "F&B Makanan Utama",
    portionsPerBatch: 10,
    directMaterials: [
      { id: "dm-1", name: "Ayam Fillet & Tepung Crispy (1,2 kg)", totalCost: 56000 },
      { id: "dm-2", name: "Beras Pulen + Sambal Matah Segar", totalCost: 22500 },
    ],
    variableOverhead: [
      { id: "op-1", name: "Gas LPG & Listrik Dapur (per batch)", totalCost: 7500 },
      { id: "op-2", name: "Minyak Goreng & Bumbu Pelengkap", totalCost: 8000 },
    ],
    packaging: [
      { id: "pk-1", name: "Paper Lunch Box Food Grade", unitCost: 750 },
      { id: "pk-2", name: "Sendok, Cup Sambal & Stiker Brand", unitCost: 300 },
    ],
    targetMarginPct: 58,
    appCommissionPct: 20,
    fixedAppFee: 1000,
    promoQty: 3,
    promoDiscountPct: 20,
    promoDiscountCap: 15000,
  },
  {
    id: "preset-kopi",
    name: "Kopi Susu Gula Aren 250ml",
    category: "Kafe & Minuman",
    portionsPerBatch: 10,
    directMaterials: [
      { id: "dm-k1", name: "Espresso Blend & Fresh Milk (10 cup)", totalCost: 39000 },
      { id: "dm-k2", name: "Sirup Gula Aren Organik & Es Kristal", totalCost: 9500 },
    ],
    variableOverhead: [
      { id: "op-k1", name: "Listrik Mesin Espresso & Air Filter", totalCost: 3500 },
    ],
    packaging: [
      { id: "pk-k1", name: "Cup PET 14oz + Lid + Sedotan", unitCost: 950 },
    ],
    targetMarginPct: 65,
    appCommissionPct: 20,
    fixedAppFee: 1000,
    promoQty: 4,
    promoDiscountPct: 15,
    promoDiscountCap: 12000,
  },
  {
    id: "preset-bowl",
    name: "Rice Bowl Beef Teriyaki",
    category: "Cloud Kitchen / Rice Bowl",
    portionsPerBatch: 8,
    directMaterials: [
      { id: "dm-b1", name: "Shortplate Beef Slice & Saus Teriyaki", totalCost: 84000 },
      { id: "dm-b2", name: "Beras Jepang + Telur Omega + Wijen", totalCost: 22400 },
    ],
    variableOverhead: [
      { id: "op-b1", name: "Gas, Listrik & Minyak Wijen", totalCost: 6400 },
    ],
    packaging: [
      { id: "pk-b1", name: "Paper Bowl 650ml + Tutup + Sendok", unitCost: 1100 },
    ],
    targetMarginPct: 54,
    appCommissionPct: 20,
    fixedAppFee: 1000,
    promoQty: 2,
    promoDiscountPct: 20,
    promoDiscountCap: 15000,
  },
];
