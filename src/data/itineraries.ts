import type { VisitorDestinationId } from "./visitorPlanning";

type Text = { en: string; ms: string };
type Stop = ({ place: VisitorDestinationId } | { title: Text }) & {
  visitMinutes: string;
  note: Text;
};
type Leg = { fromPrevious: Text };
type Itinerary = {
  id: string;
  title: Text;
  duration: Text;
  stops: [Stop & { fromPrevious?: never }, ...Array<Stop & Leg>];
  transport: Text;
  alternative: Text;
  links: Array<Text & { url: string }>;
};

const text = (en: string, ms: string): Text => ({ en, ms });

export const itineraries: Itinerary[] = [
  {
    id: "royal-pekan",
    title: text("Royal Pekan", "Pekan Diraja"),
    duration: text("About 3–4 hours, including a break", "Kira-kira 3–4 jam, termasuk rehat"),
    stops: [
      { place: "sultan-abu-bakar-museum", visitMinutes: "60–75", note: text("Start with the royal and archaeology galleries.", "Mulakan di galeri diraja dan arkeologi.") },
      { place: "sultan-abdullah-mosque-museum", fromPrevious: text("5–10 min on foot", "5–10 min berjalan kaki"), visitMinutes: "35–45", note: text("Dress modestly and check gallery and prayer-space access separately.", "Berpakaian sopan dan semak akses ke galeri dan ruang solat secara berasingan.") },
      { place: "tunku-azizah-craft-village", fromPrevious: text("5–15 min by car or prearranged taxi", "5–15 min dengan kereta atau teksi yang ditempah awal"), visitMinutes: "50–65", note: text("See Tenun Pahang Diraja. Ask whether a weaving demonstration is scheduled.", "Lihat Tenun Pahang Diraja. Tanya sama ada demonstrasi tenunan dijadualkan.") },
    ],
    transport: text("From Kuantan, take BAS.MY C40 from Hentian Bandar, drive (allow 45–60 min one way), or arrange a return taxi. Check the last bus before leaving Kuantan.", "Dari Kuantan, naik BAS.MY C40 dari Hentian Bandar, pandu (peruntukkan 45–60 min sehala), atau atur teksi pergi balik. Semak bas terakhir sebelum meninggalkan Kuantan."),
    alternative: text("Allow 30 min for a break before heading to Pulau Keladi. Confirm all three venues first; if a museum is closed, view its exterior from public areas and shorten the route.", "Peruntukkan 30 min untuk berehat sebelum ke Pulau Keladi. Sahkan ketiga-tiga tempat dahulu; jika muzium ditutup, lihat bahagian luar dari kawasan awam dan pendekkan laluan."),
    links: [{ ...text("Check BAS.MY C40", "Semak BAS.MY C40"), url: "https://bas.my/route/C40-hentian-bandar-pekan.php" }],
  },
  {
    id: "kuala-lipis-walk",
    title: text("Kuala Lipis walking trail", "Jejak berjalan kaki Kuala Lipis"),
    duration: text("About 2½–3½ hours, including a break", "Kira-kira 2½–3½ jam, termasuk rehat"),
    stops: [
      { place: "kuala-lipis-railway-station", visitMinutes: "15–20", note: text("Start outside the old station; no platform access is needed.", "Mulakan di luar stesen lama; akses ke platform tidak diperlukan.") },
      { place: "lipis-heritage-museum", fromPrevious: text("10–15 min on foot", "10–15 min berjalan kaki"), visitMinutes: "40–50", note: text("Visit the former residence if open; otherwise view it from a permitted area.", "Lawati bekas kediaman jika dibuka; jika tidak, lihat dari kawasan yang dibenarkan.") },
      { place: "old-state-mosque", fromPrevious: text("5–10 min on foot", "5–10 min berjalan kaki"), visitMinutes: "15–20", note: text("See the timber mosque from the public side; ask before entering.", "Lihat masjid kayu dari kawasan awam; minta izin sebelum masuk.") },
      { place: "clifford-school", fromPrevious: text("5–15 min on foot", "5–15 min berjalan kaki"), visitMinutes: "10–15", note: text("View the exterior from a public path without entering school grounds.", "Lihat bahagian luar dari laluan awam tanpa memasuki kawasan sekolah.") },
      { place: "bukit-residen", fromPrevious: text("10–20 min uphill on foot", "10–20 min berjalan kaki mendaki bukit"), visitMinutes: "15–20", note: text("Optional hill stop. Stay on permitted public paths.", "Hentian pilihan di atas bukit. Kekal di laluan awam yang dibenarkan.") },
    ],
    transport: text("Arrive by KTM Intercity or car. Start at the old station; prearrange a local taxi if you need a lift back. Check train times in both directions.", "Tiba dengan KTM Intercity atau kereta. Mulakan di stesen lama; atur teksi tempatan lebih awal jika memerlukan pengangkutan pulang. Semak waktu tren pergi dan balik."),
    alternative: text("Allow a 25–30 min town break. For a shorter walk, finish at Clifford School. A continuous step-free route has not been confirmed.", "Peruntukkan 25–30 min untuk berehat di bandar. Untuk laluan lebih pendek, tamat di Sekolah Clifford. Laluan bebas tangga sepanjang perjalanan belum disahkan."),
    links: [{ ...text("Check KTMB departures", "Semak waktu tren KTMB"), url: "https://www.ktmb.com.my/TrainTime.html" }],
  },
  {
    id: "sungai-lembing-mining",
    title: text("Sungai Lembing mining heritage", "Warisan perlombongan Sungai Lembing"),
    duration: text("About 2½–4 hours with the mine, including a break", "Kira-kira 2½–4 jam dengan lawatan lombong, termasuk rehat"),
    stops: [
      { place: "sungai-lembing-museum", visitMinutes: "60–75", note: text("Start with the mining equipment and dioramas. Confirm museum hours and fees first.", "Mulakan dengan peralatan perlombongan dan diorama. Sahkan waktu dan bayaran muzium dahulu.") },
      { place: "sungai-lembing-mine", fromPrevious: text("10–20 min on foot or 5–10 min by car", "10–20 min berjalan kaki atau 5–10 min dengan kereta"), visitMinutes: "30–50", note: text("Optional: go only if the operator confirms public access. Allow this time as a planning estimate, not a tour schedule.", "Pilihan: pergi hanya jika pengendali mengesahkan akses awam. Masa ini ialah anggaran, bukan jadual lawatan.") },
      { title: text("Town monument and Kenau riverside", "Monumen pekan dan tebing Sungai Kenau"), fromPrevious: text("10–20 min on foot from the mine; allow 10–20 min from the museum if skipping the mine", "10–20 min berjalan kaki dari lombong; peruntukkan 10–20 min dari muzium jika melangkau lombong"), visitMinutes: "25–35", note: text("Use open public paths. The riverside stop does not require crossing a suspension bridge.", "Gunakan laluan awam yang dibuka. Hentian di tebing sungai tidak memerlukan anda menyeberangi jambatan gantung.") },
    ],
    transport: text("From Kuantan, take BAS.MY C50 from Hentian Bandar, drive (allow 45–60 min one way), or prearrange a return taxi. Check the return bus before leaving.", "Dari Kuantan, naik BAS.MY C50 dari Hentian Bandar, pandu (peruntukkan 45–60 min sehala), atau tempah teksi pergi balik lebih awal. Semak bas pulang sebelum bertolak."),
    alternative: text("If the mine is not confirmed open, go straight from the museum to the town monument and riverside. Allow 25–30 min for a break in town on either route.", "Jika pembukaan lombong belum disahkan, terus dari muzium ke monumen pekan dan tebing sungai. Peruntukkan 25–30 min untuk berehat di pekan bagi kedua-dua laluan."),
    links: [
      { ...text("Check BAS.MY C50", "Semak BAS.MY C50"), url: "https://bas.my/route/C50-hentian-bandar-sungai-lembing.php" },
      { ...text("See the council’s town sights", "Lihat tarikan pekan yang disenaraikan oleh majlis"), url: "https://mbk.gov.my/portal/destinasi-menarik/2/" },
    ],
  },
];
