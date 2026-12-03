import type { Destination } from "./destinations";

type DiningGroup = "local" | "chineseMuslim" | "halal" | "nonHalal";

type NearbyRecommendations = {
  dining: { group: DiningGroup; names: string[] }[];
  stays?: string[];
  stayLink?: { label: string; url: string };
};

export const nearbyRecommendations: Partial<Record<Destination["id"], NearbyRecommendations>> = {
  "sultan-abdullah-mosque-museum": {
    dining: [
      { group: "local", names: ["Warung Pekan Lama", "Restoran Ijoi Lauk Pauk Kampung", "Restoran Selera Serambi"] },
      { group: "chineseMuslim", names: ["Mixfood Chinese Muslim Restaurant", "Restoran Sumpit-Sumpit"] },
    ],
    stayLink: { label: "Tripadvisor – Pekan", url: "https://www.tripadvisor.com.my/HotelsNear-g2314857-d4293024-Muzium_Sultan_Abu_Bakar-Pekan_Pahang.html" },
  },
  "tunku-azizah-craft-village": {
    dining: [{ group: "local", names: ["Warung Pekan Lama", "Restoran Ijoi Lauk Pauk Kampung", "Restoran Selera Serambi", "Murtabak Mengkasar", "Afour Cafe (A4 Cafe)", "Kafe Pokok"] }],
    stays: ["Azzahra Homestay Pekan, Pahang", "Homestay Azirah", "Teratak Azilah (Roomstay De Orkid Pekan)", "Ruang by ZD", "Ancasa Royale Pekan", "1929 Chief's Rest House Pekan", "Hotel Bajet & Restoran Warisan Pekan"],
    stayLink: { label: "Tripadvisor – Pekan", url: "https://www.tripadvisor.com.my/HotelsNear-g2314857-d4293024-Muzium_Sultan_Abu_Bakar-Pekan_Pahang.html" },
  },
  "pulau-beram-museum": {
    dining: [{ group: "local", names: ["Restoran Selera Serambi", "Kafe Belibis"] }],
    stays: ["1929 Chief's Rest House Pekan", "Ancasa Royale Pekan Pahang", "The K Kabin", "Pekan Budget Hotel", "El's Cottage Private Pool Homestay"],
  },
  "bentong-gallery": {
    dining: [
      { group: "halal", names: ["Restoran Tawakal", "Wong Kham Makanan Cina Muslim", "Lemang To'ki", "Restoran Najath"] },
      { group: "nonHalal", names: ["Thong Kee Restaurant", "Yuan Kie Kopitiam", "Cheekee Kopitiam Bentong", "Bentong Kopitiam", "Kedai Kopi dan Makanan Weng Fatt"] },
    ],
    stayLink: { label: "Agoda – Bentong", url: "https://www.agoda.com/bentong-town/maps/bentong-my.html" },
  },
};

export const diningGroupLabels = {
  local: { en: "Local dining", ms: "Tempat makan tempatan" },
  chineseMuslim: { en: "Chinese Muslim dining", ms: "Makanan Cina Muslim" },
  halal: { en: "Listed as halal", ms: "Disenaraikan sebagai halal" },
  nonHalal: { en: "Listed as non-halal", ms: "Disenaraikan sebagai tidak halal" },
} satisfies Record<DiningGroup, { en: string; ms: string }>;
