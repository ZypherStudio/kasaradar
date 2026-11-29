export type CpuSocket = "AM4" | "AM5" | "LGA1700";
export type RamStandard = "DDR4" | "DDR5";

export interface BuilderCpu {
  id: string;
  name: string;
  brand: "AMD" | "Intel";
  socket: CpuSocket;
  supportedRam: RamStandard[];
  tier: number;
  tdpWatts: number;
  price: number;
  store: string;
  storeCount: number;
  buyUrl: string;
  note?: string;
}

export interface BuilderGpu {
  id: string;
  name: string;
  brand: "Nvidia" | "AMD";
  tier: number;
  vramGb: number;
  tdpWatts: number;
  price: number;
  store: string;
  storeCount: number;
  buyUrl: string;
}

export interface BuilderMotherboard {
  id: string;
  name: string;
  socket: CpuSocket;
  ramType: RamStandard;
  formFactor: "mATX" | "ATX";
  price: number;
  store: string;
  storeCount: number;
  buyUrl: string;
}

export interface BuilderRam {
  id: string;
  name: string;
  ramType: RamStandard;
  sizeGb: number;
  speed: string;
  price: number;
  store: string;
  storeCount: number;
  buyUrl: string;
}

export interface BuilderSsd {
  id: string;
  name: string;
  sizeGb: number;
  speed: string;
  price: number;
  store: string;
  storeCount: number;
  buyUrl: string;
}

export interface BuilderCasePsu {
  id: string;
  name: string;
  wattage: number;
  formFactorSupport: ("mATX" | "ATX")[];
  price: number;
  store: string;
  storeCount: number;
  buyUrl: string;
}

export interface BuilderCooler {
  id: string;
  name: string;
  type: "Hava Soğutma" | "Sıvı Soğutma" | "Stok";
  maxTdp: number;
  price: number;
  store: string;
  storeCount: number;
  buyUrl: string;
}

export const BUILDER_CPUS: BuilderCpu[] = [
  {
    id: "cpu-r5-5500",
    name: "AMD Ryzen 5 5500 Tray (6C/12T)",
    brand: "AMD",
    socket: "AM4",
    supportedRam: ["DDR4"],
    tier: 55,
    tdpWatts: 65,
    price: 4642,
    store: "Amazon TR",
    storeCount: 29,
    buyUrl: "https://www.amazon.com.tr/s?k=AMD+Ryzen+5+5500+Tray&tag=kasaradar-21",
    note: "Giriş F/P"
  },
  {
    id: "cpu-r5-5600",
    name: "AMD Ryzen 5 5600 Tray (4.4GHz L3 32MB)",
    brand: "AMD",
    socket: "AM4",
    supportedRam: ["DDR4"],
    tier: 68,
    tdpWatts: 65,
    price: 4899,
    store: "Amazon TR",
    storeCount: 69,
    buyUrl: "https://www.amazon.com.tr/s?k=AMD+Ryzen+5+5600&tag=kasaradar-21",
    note: "AM4 Kralı"
  },
  {
    id: "cpu-r5-7500f",
    name: "AMD Ryzen 5 7500F Tray (5.0GHz AM5)",
    brand: "AMD",
    socket: "AM5",
    supportedRam: ["DDR5"],
    tier: 84,
    tdpWatts: 65,
    price: 5899,
    store: "Amazon TR",
    storeCount: 44,
    buyUrl: "https://www.amazon.com.tr/s?k=AMD+Ryzen+5+7500F&tag=kasaradar-21",
    note: "En Çok Satan AM5"
  },
  {
    id: "cpu-r5-7600",
    name: "AMD Ryzen 5 7600 (AM5 Dahili GPU)",
    brand: "AMD",
    socket: "AM5",
    supportedRam: ["DDR5"],
    tier: 85,
    tdpWatts: 65,
    price: 7299,
    store: "Amazon TR",
    storeCount: 38,
    buyUrl: "https://www.amazon.com.tr/s?k=AMD+Ryzen+5+7600&tag=kasaradar-21"
  },
  {
    id: "cpu-r7-7800x3d",
    name: "AMD Ryzen 7 7800X3D Tray (3D V-Cache)",
    brand: "AMD",
    socket: "AM5",
    supportedRam: ["DDR5"],
    tier: 99,
    tdpWatts: 120,
    price: 15319,
    store: "Amazon TR",
    storeCount: 58,
    buyUrl: "https://www.amazon.com.tr/s?k=AMD+Ryzen+7+7800X3D&tag=kasaradar-21",
    note: "Oyun Zirvesi"
  },
  {
    id: "cpu-r7-9800x3d",
    name: "AMD Ryzen 7 9800X3D Tray (AM5)",
    brand: "AMD",
    socket: "AM5",
    supportedRam: ["DDR5"],
    tier: 100,
    tdpWatts: 120,
    price: 22099,
    store: "Amazon TR",
    storeCount: 42,
    buyUrl: "https://www.amazon.com.tr/s?k=AMD+Ryzen+7+9800X3D&tag=kasaradar-21"
  },
  {
    id: "cpu-i5-12400f",
    name: "Intel Core i5-12400F (6C/12T LGA1700)",
    brand: "Intel",
    socket: "LGA1700",
    supportedRam: ["DDR4", "DDR5"],
    tier: 66,
    tdpWatts: 65,
    price: 4399,
    store: "Amazon TR",
    storeCount: 34,
    buyUrl: "https://www.amazon.com.tr/s?k=Intel+i5+12400F&tag=kasaradar-21"
  },
  {
    id: "cpu-i5-14400f",
    name: "Intel Core i5-14400F (10C/16T LGA1700)",
    brand: "Intel",
    socket: "LGA1700",
    supportedRam: ["DDR4", "DDR5"],
    tier: 78,
    tdpWatts: 65,
    price: 7499,
    store: "Amazon TR",
    storeCount: 27,
    buyUrl: "https://www.amazon.com.tr/s?k=Intel+i5+14400F&tag=kasaradar-21"
  }
];

export const BUILDER_GPUS: BuilderGpu[] = [
  {
    id: "gpu-rx-580",
    name: "Turbox Radeon RX 580 Antares Volga 8GB",
    brand: "AMD",
    tier: 33,
    vramGb: 8,
    tdpWatts: 185,
    price: 7799,
    store: "N11",
    storeCount: 4,
    buyUrl: "https://www.n11.com/arama?q=RX+580+8GB"
  },
  {
    id: "gpu-rx-6600",
    name: "Sapphire Pulse Radeon RX 6600 8GB",
    brand: "AMD",
    tier: 58,
    vramGb: 8,
    tdpWatts: 132,
    price: 8999,
    store: "Akakçe",
    storeCount: 16,
    buyUrl: "https://www.akakce.com/arama/?q=Sapphire+RX+6600+8GB"
  },
  {
    id: "gpu-rtx-3050",
    name: "ASUS Dual GeForce RTX 3050 6GB/8GB",
    brand: "Nvidia",
    tier: 50,
    vramGb: 8,
    tdpWatts: 115,
    price: 8499,
    store: "Amazon TR",
    storeCount: 19,
    buyUrl: "https://www.amazon.com.tr/s?k=RTX+3050&tag=kasaradar-21"
  },
  {
    id: "gpu-rtx-4060",
    name: "Galax / ASUS GeForce RTX 4060 8GB OC",
    brand: "Nvidia",
    tier: 72,
    vramGb: 8,
    tdpWatts: 115,
    price: 12999,
    store: "Amazon TR",
    storeCount: 31,
    buyUrl: "https://www.amazon.com.tr/s?k=RTX+4060+8GB&tag=kasaradar-21"
  },
  {
    id: "gpu-rx-7600",
    name: "Gigabyte Radeon RX 7600 Gaming OC 8GB",
    brand: "AMD",
    tier: 71,
    vramGb: 8,
    tdpWatts: 165,
    price: 11299,
    store: "Akakçe",
    storeCount: 14,
    buyUrl: "https://www.akakce.com/arama/?q=RX+7600+8GB"
  },
  {
    id: "gpu-rtx-4060-ti",
    name: "ASUS Dual RTX 4060 Ti OC 8GB",
    brand: "Nvidia",
    tier: 79,
    vramGb: 8,
    tdpWatts: 160,
    price: 16999,
    store: "Amazon TR",
    storeCount: 22,
    buyUrl: "https://www.amazon.com.tr/s?k=RTX+4060+Ti&tag=kasaradar-21"
  },
  {
    id: "gpu-rx-7700-xt",
    name: "Sapphire Pulse RX 7700 XT 12GB",
    brand: "AMD",
    tier: 84,
    vramGb: 12,
    tdpWatts: 245,
    price: 17999,
    store: "Akakçe",
    storeCount: 15,
    buyUrl: "https://www.akakce.com/arama/?q=RX+7700+XT"
  },
  {
    id: "gpu-rtx-4070-super",
    name: "Palit / Galax RTX 4070 SUPER 12GB",
    brand: "Nvidia",
    tier: 89,
    vramGb: 12,
    tdpWatts: 220,
    price: 25999,
    store: "Amazon TR",
    storeCount: 26,
    buyUrl: "https://www.amazon.com.tr/s?k=RTX+4070+SUPER&tag=kasaradar-21"
  },
  {
    id: "gpu-rtx-4080-super",
    name: "Gainward / ASUS RTX 4080 SUPER 16GB",
    brand: "Nvidia",
    tier: 97,
    vramGb: 16,
    tdpWatts: 320,
    price: 45999,
    store: "Amazon TR",
    storeCount: 12,
    buyUrl: "https://www.amazon.com.tr/s?k=RTX+4080+SUPER&tag=kasaradar-21"
  }
];

export const BUILDER_MOTHERBOARDS: BuilderMotherboard[] = [
  {
    id: "mb-gigabyte-a520m",
    name: "Gigabyte A520M K V2 DDR4 (AM4)",
    socket: "AM4",
    ramType: "DDR4",
    formFactor: "mATX",
    price: 2449,
    store: "Amazon TR",
    storeCount: 41,
    buyUrl: "https://www.amazon.com.tr/s?k=Gigabyte+A520M+K+V2&tag=kasaradar-21"
  },
  {
    id: "mb-msi-b550m",
    name: "MSI B550M PRO-VDH DDR4 (AM4 Gen4)",
    socket: "AM4",
    ramType: "DDR4",
    formFactor: "mATX",
    price: 4499,
    store: "Amazon TR",
    storeCount: 24,
    buyUrl: "https://www.amazon.com.tr/s?k=MSI+B550M+PRO+VDH&tag=kasaradar-21"
  },
  {
    id: "mb-asus-a620m",
    name: "ASUS Prime A620M-K DDR5 (AM5)",
    socket: "AM5",
    ramType: "DDR5",
    formFactor: "mATX",
    price: 3699,
    store: "Amazon TR",
    storeCount: 33,
    buyUrl: "https://www.amazon.com.tr/s?k=ASUS+Prime+A620M-K&tag=kasaradar-21"
  },
  {
    id: "mb-asus-b650m",
    name: "ASUS Prime B650M-R DDR5 (AM5)",
    socket: "AM5",
    ramType: "DDR5",
    formFactor: "mATX",
    price: 5299,
    store: "Amazon TR",
    storeCount: 43,
    buyUrl: "https://www.amazon.com.tr/s?k=ASUS+Prime+B650M-R&tag=kasaradar-21"
  },
  {
    id: "mb-msi-b850m",
    name: "MSI B850M Gaming Plus WiFi6E DDR5 (AM5)",
    socket: "AM5",
    ramType: "DDR5",
    formFactor: "mATX",
    price: 10999,
    store: "Amazon TR",
    storeCount: 16,
    buyUrl: "https://www.amazon.com.tr/s?k=MSI+B850M+Gaming+Plus&tag=kasaradar-21"
  },
  {
    id: "mb-msi-h610m",
    name: "MSI PRO H610M-E DDR4 (LGA1700)",
    socket: "LGA1700",
    ramType: "DDR4",
    formFactor: "mATX",
    price: 2799,
    store: "Amazon TR",
    storeCount: 28,
    buyUrl: "https://www.amazon.com.tr/s?k=MSI+PRO+H610M-E+DDR4&tag=kasaradar-21"
  },
  {
    id: "mb-asus-b760m-d5",
    name: "ASUS Prime B760M-K DDR5 (LGA1700)",
    socket: "LGA1700",
    ramType: "DDR5",
    formFactor: "mATX",
    price: 4699,
    store: "Amazon TR",
    storeCount: 21,
    buyUrl: "https://www.amazon.com.tr/s?k=ASUS+Prime+B760M-K+DDR5&tag=kasaradar-21"
  }
];

export const BUILDER_RAMS: BuilderRam[] = [
  {
    id: "ram-gskill-16-d4",
    name: "G.Skill RipjawsV 16GB (2x8GB) 3200MHz DDR4",
    ramType: "DDR4",
    sizeGb: 16,
    speed: "3200MHz CL16",
    price: 1699,
    store: "Amazon TR",
    storeCount: 35,
    buyUrl: "https://www.amazon.com.tr/s?k=G.Skill+Ripjaws+16GB+DDR4&tag=kasaradar-21"
  },
  {
    id: "ram-mushkin-16-d4",
    name: "Mushkin Redline 16GB (2x8GB) 3600MHz DDR4",
    ramType: "DDR4",
    sizeGb: 16,
    speed: "3600MHz CL18",
    price: 4954,
    store: "N11",
    storeCount: 3,
    buyUrl: "https://www.n11.com/arama?q=Mushkin+Redline+16GB+DDR4"
  },
  {
    id: "ram-corsair-32-d4",
    name: "Corsair Vengeance LPX 32GB (2x16GB) 3600MHz DDR4",
    ramType: "DDR4",
    sizeGb: 32,
    speed: "3600MHz CL18",
    price: 3299,
    store: "Amazon TR",
    storeCount: 22,
    buyUrl: "https://www.amazon.com.tr/s?k=Corsair+32GB+DDR4+3600&tag=kasaradar-21"
  },
  {
    id: "ram-kingston-16-d5",
    name: "Kingston Fury Beast 16GB (1x16GB) 5600MHz DDR5",
    ramType: "DDR5",
    sizeGb: 16,
    speed: "5600MHz CL36",
    price: 2249,
    store: "Amazon TR",
    storeCount: 27,
    buyUrl: "https://www.amazon.com.tr/s?k=Kingston+Fury+16GB+DDR5&tag=kasaradar-21"
  },
  {
    id: "ram-patriot-32-d5",
    name: "Patriot Viper Venom 32GB (2x16GB) 6000MHz CL30 DDR5",
    ramType: "DDR5",
    sizeGb: 32,
    speed: "6000MHz CL30",
    price: 4599,
    store: "Amazon TR",
    storeCount: 19,
    buyUrl: "https://www.amazon.com.tr/s?k=Patriot+Viper+32GB+6000MHz+DDR5&tag=kasaradar-21"
  }
];

export const BUILDER_SSDS: BuilderSsd[] = [
  {
    id: "ssd-kioxia-bg6-512",
    name: "KIOXIA BG6 512GB NVMe M.2 PCIe 4.0",
    sizeGb: 512,
    speed: "4400 MB/s Okuma",
    price: 4599,
    store: "N11",
    storeCount: 2,
    buyUrl: "https://www.n11.com/arama?q=KIOXIA+BG6+512GB"
  },
  {
    id: "ssd-kioxia-g2-500",
    name: "Kioxia Exceria G2 500GB NVMe M.2",
    sizeGb: 500,
    speed: "2100 MB/s Okuma",
    price: 1599,
    store: "Amazon TR",
    storeCount: 24,
    buyUrl: "https://www.amazon.com.tr/s?k=Kioxia+Exceria+G2+500GB&tag=kasaradar-21"
  },
  {
    id: "ssd-kioxia-g3-1tb",
    name: "Kioxia Exceria Plus G3 1TB Gen4 NVMe",
    sizeGb: 1000,
    speed: "5000 MB/s Okuma",
    price: 2749,
    store: "Amazon TR",
    storeCount: 31,
    buyUrl: "https://www.amazon.com.tr/s?k=Kioxia+Exceria+Plus+G3+1TB&tag=kasaradar-21"
  },
  {
    id: "ssd-kingston-kc3000-1tb",
    name: "Kingston KC3000 1TB PCIe 4.0 NVMe (DRAM'li)",
    sizeGb: 1000,
    speed: "7000 MB/s Okuma",
    price: 3699,
    store: "Amazon TR",
    storeCount: 18,
    buyUrl: "https://www.amazon.com.tr/s?k=Kingston+KC3000+1TB&tag=kasaradar-21"
  },
  {
    id: "ssd-samsung-990pro-2tb",
    name: "Samsung 990 PRO 2TB PCIe 4.0 NVMe",
    sizeGb: 2000,
    speed: "7450 MB/s Okuma",
    price: 7299,
    store: "Amazon TR",
    storeCount: 25,
    buyUrl: "https://www.amazon.com.tr/s?k=Samsung+990+PRO+2TB&tag=kasaradar-21"
  }
];

export const BUILDER_CASES: BuilderCasePsu[] = [
  {
    id: "case-powerboost-500w",
    name: "PowerBoost M5001B Seaview Siyah 500W",
    wattage: 500,
    formFactorSupport: ["mATX", "ATX"],
    price: 2418,
    store: "KraftOnline",
    storeCount: 2,
    buyUrl: "https://www.akakce.com/arama/?q=PowerBoost+M5001B+Seaview+500W"
  },
  {
    id: "case-vento-650w",
    name: "Vento VG15FE Mesh + FSP 650W 80+ Bronze",
    wattage: 650,
    formFactorSupport: ["mATX", "ATX"],
    price: 4199,
    store: "Akakçe",
    storeCount: 14,
    buyUrl: "https://www.akakce.com/arama/?q=Vento+VG15FE+650W"
  },
  {
    id: "case-msi-mag-650w",
    name: "MSI MAG Forge 120A B65 650W 80+ Bronze",
    wattage: 650,
    formFactorSupport: ["mATX", "ATX"],
    price: 4699,
    store: "Amazon TR",
    storeCount: 19,
    buyUrl: "https://www.amazon.com.tr/s?k=MSI+MAG+Forge+120A+650W&tag=kasaradar-21"
  },
  {
    id: "case-lianli-850w",
    name: "Lian Li Lancool 216 + FSP Hydro 850W 80+ Gold",
    wattage: 850,
    formFactorSupport: ["mATX", "ATX"],
    price: 7899,
    store: "Akakçe",
    storeCount: 9,
    buyUrl: "https://www.akakce.com/arama/?q=Lian+Li+Lancool+216"
  }
];

export const BUILDER_COOLERS: BuilderCooler[] = [
  {
    id: "cool-thermalright-x90",
    name: "Thermalright Assassin X 90 SE ARGB TL-P9-S",
    type: "Hava Soğutma",
    maxTdp: 150,
    price: 999,
    store: "Gaming.Gen.TR",
    storeCount: 4,
    buyUrl: "https://www.gaming.gen.tr/?s=Thermalright+Assassin+X+90+SE"
  },
  {
    id: "cool-thermalright-120",
    name: "Thermalright Assassin King 120 SE ARGB",
    type: "Hava Soğutma",
    maxTdp: 185,
    price: 1199,
    store: "Gaming.Gen.TR",
    storeCount: 8,
    buyUrl: "https://www.gaming.gen.tr/?s=Thermalright+Assassin+King+120"
  },
  {
    id: "cool-peerless-assassin",
    name: "Thermalright Peerless Assassin 120 SE (Çift Kule)",
    type: "Hava Soğutma",
    maxTdp: 240,
    price: 1699,
    store: "Gaming.Gen.TR",
    storeCount: 11,
    buyUrl: "https://www.gaming.gen.tr/?s=Thermalright+Peerless+Assassin+120"
  },
  {
    id: "cool-arctic-360",
    name: "Arctic Liquid Freezer III 360 ARGB Sıvı Soğutma",
    type: "Sıvı Soğutma",
    maxTdp: 320,
    price: 4899,
    store: "Amazon TR",
    storeCount: 14,
    buyUrl: "https://www.amazon.com.tr/s?k=Arctic+Liquid+Freezer+III+360&tag=kasaradar-21"
  }
];

export interface BuilderPreset {
  id: string;
  label: string;
  tag: string;
  cpuId: string;
  gpuId: string;
  mbId: string;
  ramId: string;
  ssdId: string;
  caseId: string;
  coolerId: string;
}

export const BUILDER_PRESETS: BuilderPreset[] = [
  {
    id: "preset-bench5x5",
    label: "🎬 @bench5x5 Shorts (27.860 ₺)",
    tag: "Videodaki Sistem",
    cpuId: "cpu-r5-5500",
    gpuId: "gpu-rx-580",
    mbId: "mb-gigabyte-a520m",
    ramId: "ram-mushkin-16-d4",
    ssdId: "ssd-kioxia-bg6-512",
    caseId: "case-powerboost-500w",
    coolerId: "cool-thermalright-x90"
  },
  {
    id: "preset-fp-am4",
    label: "🔥 Akıllı 27K RTX 4060 F/P",
    tag: "Önerilen AM4",
    cpuId: "cpu-r5-5600",
    gpuId: "gpu-rtx-4060",
    mbId: "mb-gigabyte-a520m",
    ramId: "ram-gskill-16-d4",
    ssdId: "ssd-kioxia-g3-1tb",
    caseId: "case-vento-650w",
    coolerId: "cool-thermalright-120"
  },
  {
    id: "preset-am5-2k",
    label: "⚡ 46K AM5 DDR5 2K Canavar",
    tag: "Geleceğe Dönük",
    cpuId: "cpu-r5-7500f",
    gpuId: "gpu-rtx-4070-super",
    mbId: "mb-asus-b650m",
    ramId: "ram-patriot-32-d5",
    ssdId: "ssd-kingston-kc3000-1tb",
    caseId: "case-msi-mag-650w",
    coolerId: "cool-peerless-assassin"
  }
];
