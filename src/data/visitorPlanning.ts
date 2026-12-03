type Localized = { en: string; ms: string };
type Source = Localized & { url: string };

type Visit = {
  hours: Localized;
  admission: Localized;
  accessibility: Localized;
  official: Source[];
  references?: Source[];
};

const text = (en: string, ms: string): Localized => ({ en, ms });
const source = (en: string, ms: string, url: string): Source => ({ en, ms, url });

export const visitorLastChecked = "2026-12-04";

const unconfirmed = text("Not confirmed; check before travelling.", "Belum disahkan; semak sebelum bertolak.");
const pekanMuseums = source("Pekan Municipal Council: museum directory", "Majlis Perbandaran Pekan: direktori muzium", "https://mpp.gov.my/pelancongan/muzium-dan-istana/");
const pahangMuseums = source("Muzium Pahang: operator updates", "Muzium Pahang: makluman pengendali", "https://www.facebook.com/MuziumPahangOfficial/");
const lipisCouncil = source("Lipis District Council: enquiries", "Majlis Daerah Lipis: pertanyaan", "https://www.mdlipis.gov.my/");
const jerantutCouncil = source("Jerantut District Council: enquiries", "Majlis Daerah Jerantut: pertanyaan", "https://mdjerantut.gov.my/");

const visits = {
  "sultan-abu-bakar-museum": {
    hours: text("A Visit Pahang listing last updated in October 2022 shows 9:00 am–4:30 pm. Confirm current opening days, hours and holiday closures with Muzium Pahang.", "Penyenaraian Visit Pahang yang dikemas kini pada Oktober 2022 menunjukkan 9.00 pagi–4.30 petang. Sahkan hari dan waktu operasi semasa serta penutupan cuti dengan Muzium Pahang."),
    admission: unconfirmed,
    accessibility: text("Ask which galleries have step-free entry and whether an accessible toilet is available.", "Tanya galeri yang boleh dimasuki tanpa tangga dan sama ada tandas mesra OKU disediakan."),
    official: [pahangMuseums, pekanMuseums],
    references: [source("Visit Pahang: published hours", "Visit Pahang: waktu yang disenaraikan", "https://www.visitpahang.my/listing/sultan-abu-bakar-museum-muzium-sultan-abu-bakar/")],
  },
  "sultan-abdullah-mosque-museum": {
    hours: unconfirmed,
    admission: unconfirmed,
    accessibility: text("Ask about step-free gallery entry and accessible toilets. Confirm prayer-space access separately.", "Tanya tentang laluan tanpa tangga ke galeri dan tandas mesra OKU. Sahkan akses ke ruang solat secara berasingan."),
    official: [pahangMuseums, pekanMuseums],
  },
  "tunku-azizah-craft-village": {
    hours: text("Public opening was announced in 2025; current hours and demonstration times are not confirmed.", "Pembukaan kepada orang ramai diumumkan pada 2025; waktu operasi dan demonstrasi semasa belum disahkan."),
    admission: unconfirmed,
    accessibility: text("Ask about thresholds, wheelchair access between buildings and accessible toilets.", "Tanya tentang ambang pintu, laluan kerusi roda antara bangunan dan tandas mesra OKU."),
    official: [pahangMuseums, source("Pahang State Secretary: opening announcement", "Setiausaha Kerajaan Pahang: pengumuman pembukaan", "https://www.facebook.com/PejabatSUKPahang/posts/perkampungan-kraf-diraja-tunku-azizah-mula-dibuka-kepada-orang-ramaisumber-muziu/611966621587625/"), source("Tourism Malaysia: craft village listing", "Tourism Malaysia: penyenaraian perkampungan kraf", "https://tmgallery.tourism.gov.my/tmgallery/pages/view.php?ref=89892")],
  },
  "pulau-beram-museum": {
    hours: unconfirmed,
    admission: unconfirmed,
    accessibility: text("Ask Muzium Pahang about step-free entry and drop-off before adding this gallery to your trip.", "Tanya Muzium Pahang tentang pintu masuk tanpa tangga dan tempat turun penumpang sebelum merancang lawatan."),
    official: [pahangMuseums],
  },
  "royal-mausoleum-precinct": {
    hours: text("Tourist visiting hours are not confirmed. Check permission before entering; avoid prayer times.", "Waktu lawatan pelancong belum disahkan. Semak kebenaran masuk dan elakkan waktu solat."),
    admission: unconfirmed,
    accessibility: text("Ask about an accessible drop-off and which paths are open to visitors; do not assume access to the tombs.", "Tanya tentang tempat turun penumpang mesra OKU dan laluan pelawat; jangan anggap kawasan makam boleh dimasuki."),
    official: [source("Pekan Municipal Council: mosque directory", "Majlis Perbandaran Pekan: direktori masjid", "https://mpp.gov.my/pelawat/masjid/")],
  },
  "lipis-heritage-museum": {
    hours: unconfirmed,
    admission: unconfirmed,
    accessibility: text("Ask about the entrance, gallery floors and accessible toilets in the former residence.", "Tanya tentang pintu masuk, tingkat galeri dan tandas mesra OKU di bekas kediaman ini."),
    official: [lipisCouncil, source("Lipis District Council: museum notice", "Majlis Daerah Lipis: makluman muzium", "https://www.mdlipis.gov.my/en/mdl/media-centre/news/kerja-kerja-memindahkan-sepihan-kapal-ke-muzium-warisan-lipis")],
  },
  "old-state-mosque": {
    hours: text("No tourist hours confirmed. Plan a public-side view; ask permission before entering.", "Waktu lawatan pelancong belum disahkan. Lihat dari kawasan awam; minta izin sebelum masuk."),
    admission: text("No ticket needed for viewing from the public street; interior fees are not confirmed.", "Tiada tiket diperlukan untuk melihat dari jalan awam; bayaran masuk belum disahkan."),
    accessibility: text("Check pavement conditions and ask whether there is a step-free entrance.", "Semak keadaan laluan pejalan kaki dan tanya sama ada terdapat pintu masuk tanpa tangga."),
    official: [lipisCouncil],
  },
  "kuala-lipis-railway-station": {
    hours: text("Plan a daylight exterior visit. Check KTMB for train times; the timetable is not an opening schedule for the old station.", "Lihat bahagian luar pada waktu siang. Semak jadual KTMB untuk waktu tren; jadual itu bukan waktu operasi stesen lama."),
    admission: text("No ticket needed for viewing from the public street. Train fares depend on the service.", "Tiada tiket diperlukan untuk melihat dari jalan awam. Tambang tren bergantung pada perkhidmatan."),
    accessibility: text("Ask KTMB about boarding assistance and step-free access for your specific service.", "Tanya KTMB tentang bantuan menaiki tren dan akses tanpa tangga bagi perkhidmatan yang dipilih."),
    official: [source("KTMB: train timetable", "KTMB: jadual tren", "https://www.ktmb.com.my/TrainTime.html")],
  },
  "clifford-school": {
    hours: text("Operating school; no walk-in visits. View only from public areas.", "Sekolah masih beroperasi; tiada lawatan tanpa kebenaran. Lihat dari kawasan awam sahaja."),
    admission: text("No ticket needed for an exterior view from the public street.", "Tiada tiket diperlukan untuk melihat bahagian luar dari jalan awam."),
    accessibility: text("Stay on public paths and check kerbs and crossings; campus access is not part of the route.", "Kekal di laluan awam dan perhatikan bebendul serta lintasan; laluan ini tidak memasuki kawasan sekolah."),
    official: [source("Lipis District Council: school directory", "Majlis Daerah Lipis: direktori sekolah", "https://www.mdlipis.gov.my/en/visitors/education/schools")],
  },
  "bukit-residen": {
    hours: text("Interior access and hours are not confirmed. View from permitted public areas only.", "Akses ke dalam bangunan dan waktu operasi belum disahkan. Lihat dari kawasan awam yang dibenarkan sahaja."),
    admission: unconfirmed,
    accessibility: text("This is an uphill stop. Arrange a taxi or skip it if the climb is unsuitable; step-free access is not confirmed.", "Hentian ini terletak di atas bukit. Atur teksi atau langkau jika pendakian tidak sesuai; akses tanpa tangga belum disahkan."),
    official: [lipisCouncil],
  },
  "sungai-lembing-museum": {
    hours: text("The detailed JMM guide lists daily 9:00 am–5:00 pm, closed the first two days of Aidilfitri and the first day of Aidiladha. Its overview lists 9:00 am–6:00 pm. Confirm before travelling.", "Panduan terperinci JMM menyenaraikan 9.00 pagi–5.00 petang setiap hari, kecuali dua hari pertama Aidilfitri dan hari pertama Aidiladha. Halaman ringkas menyenaraikan 9.00 pagi–6.00 petang. Sahkan sebelum bertolak."),
    admission: text("Detailed JMM guide: RM2 Malaysian adult; Malaysian children 12 and under free. Non-Malaysian adult RM5; ages 6–12 RM2; under 6 free. The guide also lists RM1 for seniors or OKU visitors. The JMM overview instead lists free entry; confirm current rates.", "Panduan terperinci JMM: RM2 dewasa warganegara; kanak-kanak warganegara berumur 12 tahun ke bawah percuma. Dewasa bukan warganegara RM5; umur 6–12 tahun RM2; bawah 6 tahun percuma. Panduan turut menyenaraikan RM1 untuk warga emas atau pelawat OKU. Halaman ringkas JMM pula menyatakan kemasukan percuma; sahkan kadar semasa."),
    accessibility: text("The museum is on a hill and has galleries on two levels. Ask about drop-off, step-free access, a lift and accessible toilets. The OKU rate does not confirm physical access.", "Muzium terletak di atas bukit dan galeri berada di dua tingkat. Tanya tentang tempat turun penumpang, akses tanpa tangga, lif dan tandas mesra OKU. Kadar OKU tidak mengesahkan akses fizikal."),
    official: [source("JMM: detailed visitor guide", "JMM: panduan pelawat terperinci", "https://www.jmm.gov.my/ms/content/muzium-sungai-lembing-0"), source("JMM: museum overview", "JMM: ringkasan muzium", "https://www.jmm.gov.my/ms/muzium-sungai-lembing-0")],
  },
  "sungai-lembing-mine": {
    hours: text("Reopening and tour hours are not confirmed. Kuantan City Council published a tunnel conservation tender in 2026; confirm public access before going.", "Pembukaan semula dan waktu lawatan belum disahkan. Majlis Bandaraya Kuantan menerbitkan tender pemuliharaan terowong pada 2026; sahkan akses awam sebelum berkunjung."),
    admission: unconfirmed,
    accessibility: text("Do not enter unless staff confirm the tunnel is open. Ask about steps, surfaces and wheelchair access before booking.", "Jangan masuk melainkan petugas mengesahkan terowong dibuka. Tanya tentang tangga, permukaan laluan dan akses kerusi roda sebelum membuat tempahan."),
    official: [source("Kuantan City Council: enquiries", "Majlis Bandaraya Kuantan: pertanyaan", "https://mbk.gov.my/portal/"), source("Kuantan City Council: tunnel conservation notice", "Majlis Bandaraya Kuantan: notis pemuliharaan terowong", "https://mbk.gov.my/portal/tender/kenyataan-tawaran-tender-t01-2026/")],
  },
  "mat-kilau-tomb": {
    hours: unconfirmed,
    admission: unconfirmed,
    accessibility: text("Confirm cemetery access, the path surface and the nearest drop-off with the council.", "Sahkan akses ke tanah perkuburan, permukaan laluan dan tempat turun penumpang terdekat dengan pihak majlis."),
    official: [jerantutCouncil],
  },
  "kota-gelanggi": {
    hours: text("Current cave access and tour hours are not confirmed. Check whether advance booking or a guide is required.", "Akses gua dan waktu lawatan semasa belum disahkan. Semak sama ada tempahan awal atau pemandu diperlukan."),
    admission: unconfirmed,
    accessibility: text("Ask about steps, uneven or wet surfaces and lighting. Do not assume cave routes are wheelchair-accessible.", "Tanya tentang tangga, permukaan tidak rata atau basah dan pencahayaan. Jangan anggap laluan gua sesuai untuk kerusi roda."),
    official: [source("Jerantut District Council: Kota Gelanggi listing", "Majlis Daerah Jerantut: penyenaraian Kota Gelanggi", "https://mdjerantut.gov.my/destinasi-menarik/")],
  },
  "bentong-gallery": {
    hours: text("Gallery hours are not confirmed. The old-town walk is separate from gallery entry.", "Waktu galeri belum disahkan. Berjalan di bandar lama tidak memerlukan akses ke galeri."),
    admission: unconfirmed,
    accessibility: text("Ask about gallery thresholds and toilets; check street crossings along the old-town walk.", "Tanya tentang ambang pintu dan tandas galeri; perhatikan lintasan jalan di bandar lama."),
    official: [source("Bentong Municipal Council: enquiries", "Majlis Perbandaran Bentong: pertanyaan", "https://www.mpbentong.gov.my/hubungi-kami")],
  },
} satisfies Record<string, Visit>;

export type VisitorDestinationId = keyof typeof visits;

export function getVisitorPlanning(id: VisitorDestinationId): Visit {
  return visits[id];
}
