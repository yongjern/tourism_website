"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Bus, CarTaxiFront, ChevronDown, Clock3, ExternalLink, Languages, MapPin, Menu, Search, Ticket, TrainFront, UtensilsCrossed, X } from "lucide-react";
import { categories, destinations, type Destination } from "@/data/destinations";
import { diningGroupLabels, nearbyRecommendations } from "@/data/nearbyRecommendations";
import { getVisitorPlanning, visitorLastChecked } from "@/data/visitorPlanning";
import HalfDayItineraries from "./HalfDayItineraries";
import WelcomeAnimation from "./WelcomeAnimation";

function VisitorInformation({ place, lang }: { place: Destination; lang: "en" | "ms" }) {
  const visit = getVisitorPlanning(place.id);
  const en = lang === "en";
  const date = new Intl.DateTimeFormat(en ? "en-MY" : "ms-MY", {
    dateStyle: "long",
    timeZone: "Asia/Kuala_Lumpur",
  }).format(new Date(visitorLastChecked));

  return <section className="visitor-planning" aria-labelledby="visitor-title" lang={lang}>
    <h3 id="visitor-title">{en ? "Visitor information" : "Maklumat lawatan"}</h3>
    <p className="visitor-checked">{en ? "Last checked: " : "Semakan terakhir: "}<time dateTime={visitorLastChecked}>{date}</time></p>
    <dl>
      <div><dt>{en ? "Opening hours" : "Waktu operasi"}</dt><dd>{visit.hours[lang]}</dd></div>
      <div><dt>{en ? "Admission" : "Bayaran masuk"}</dt><dd>{visit.admission[lang]}</dd></div>
      <div><dt>{en ? "Accessibility" : "Kebolehcapaian"}</dt><dd>{visit.accessibility[lang]}</dd></div>
    </dl>
    {place.visitorInfo?.address && <p><b>{en ? "Location: " : "Lokasi: "}</b>{place.visitorInfo.address}</p>}
    {place.visitorInfo?.advice && <p>{place.visitorInfo.advice[lang]}</p>}
    <h4>{en ? "Official sources and contacts" : "Sumber rasmi dan pertanyaan"}</h4>
    <ul className="planning-links">{visit.official.map(source => <li key={source.url}>
      <a href={source.url} target="_blank" rel="noreferrer">{source[lang]}</a>
    </li>)}</ul>
    {visit.references && <>
      <h4>{en ? "Other references" : "Rujukan lain"}</h4>
      <ul className="planning-links">{visit.references.map(source => <li key={source.url}>
        <a href={source.url} target="_blank" rel="noreferrer">{source[lang]}</a>
      </li>)}</ul>
    </>}
  </section>;
}

const copy = {
  en: { nav: ["Discover", "Journeys", "Stories", "Plan your visit"], eyebrow: "The soul of the east coast", titleA: "Stories live", titleB: "here.", hero: "Journey through royal towns, riverside villages and living traditions in the heart of Pahang.", explore: "Explore the heritage", map: "View heritage map", featured: "15 places with a past", featuredSub: "Explore royal, colonial, industrial, religious, archaeological and living-cultural heritage across Pahang.", all: "All places", details: "View place", stays: "Stay nearby", food: "Food guide", getting: "Getting there", activity: "Things to experience", concern: "Conservation concern", rating: "Heritage potential", indicative: "Visitor information is indicative — confirm before travel", close: "Close", search: "Search a place", noResults: "No places match your search.", mapLink: "Open in OpenStreetMap", quote: "Pahang is not only a place to see. It is a story to enter.", footer: "Made for thoughtful journeys through Pahang." },
  ms: { nav: ["Terokai", "Perjalanan", "Cerita", "Rancang lawatan"], eyebrow: "Jiwa pantai timur", titleA: "Cerita hidup", titleB: "di sini.", hero: "Jelajahi bandar diraja, kampung tepian sungai dan tradisi hidup di tengah negeri Pahang.", explore: "Terokai warisan", map: "Lihat peta warisan", featured: "15 tempat penuh sejarah", featuredSub: "Terokai warisan diraja, kolonial, industri, agama, arkeologi dan budaya hidup di seluruh Pahang.", all: "Semua tempat", details: "Lihat tempat", stays: "Penginapan berdekatan", food: "Panduan makanan", getting: "Cara ke sana", activity: "Aktiviti", concern: "Isu pemuliharaan", rating: "Potensi warisan", indicative: "Maklumat pelawat adalah anggaran — sahkan sebelum perjalanan", close: "Tutup", search: "Cari tempat", noResults: "Tiada tempat sepadan dengan carian anda.", mapLink: "Buka di OpenStreetMap", quote: "Pahang bukan sekadar tempat untuk dilihat. Ia sebuah cerita untuk diterokai.", footer: "Dicipta untuk perjalanan bermakna di Pahang." }
};

function photoBackground(place: Destination, gradient: string): CSSProperties {
  return {
    backgroundImage: `${gradient}, url('${place.image}')`,
    ...(place.uncroppedImage && { backgroundSize: "cover, contain", backgroundRepeat: "no-repeat", backgroundColor: "var(--ink)" }),
  };
}

const mapBounds = { north: 4.75, south: 2.45, west: 101.35, east: 103.5 };
const mapOffsets: Record<string, [number, number]> = {
  "sultan-abu-bakar-museum": [-38, -24],
  "sultan-abdullah-mosque-museum": [-12, -36],
  "tunku-azizah-craft-village": [16, -25],
  "pulau-beram-museum": [36, -5],
  "royal-mausoleum-precinct": [0, 8],
  "lipis-heritage-museum": [-36, -22],
  "old-state-mosque": [-10, -36],
  "kuala-lipis-railway-station": [20, -23],
  "clifford-school": [-27, 7],
  "bukit-residen": [13, 8],
  "sungai-lembing-museum": [-17, -16],
  "sungai-lembing-mine": [17, 9],
};

const getMapPosition = (place: Destination): CSSProperties => {
  const [latitude, longitude] = place.coordinates;
  const x = 16 + ((longitude - mapBounds.west) / (mapBounds.east - mapBounds.west)) * 66;
  const y = 8 + ((mapBounds.north - latitude) / (mapBounds.north - mapBounds.south)) * 84;
  const [offsetX, offsetY] = mapOffsets[place.id] ?? [0, 0];

  return {
    left: `${x}%`,
    top: `${y}%`,
    "--marker-x": `${offsetX}px`,
    "--marker-y": `${offsetY}px`,
  } as CSSProperties;
};

export default function HeritageExplorer() {
  const [lang, setLang] = useState<"en" | "ms">("en");
  const [category, setCategory] = useState<(typeof categories)[number]>("All places");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Destination | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [menu, setMenu] = useState(false);
  const t = copy[lang];
  const recommendations = selected ? nearbyRecommendations[selected.id] : undefined;
  const visible = useMemo(() => destinations.filter((item) => (category === "All places" || item.category === category) && `${item.name} ${item.nameMs} ${item.region}`.toLowerCase().includes(query.toLowerCase())), [category, query]);

  useEffect(() => {
    if (!selected) return;
    const trigger = document.activeElement;
    closeButton.current?.focus();
    return () => { if (trigger instanceof HTMLElement) trigger.focus(); };
  }, [selected]);

  return <main>
    <WelcomeAnimation />
    <header className="topbar">
      <a className="brand" href="#top" aria-label="Warisan Pahang home"><img src="/logo-mark.svg" alt=""/><span><b>WARISAN</b><small>PAHANG</small></span></a>
      <nav className={menu ? "nav open" : "nav"}>{t.nav.map((item, i) => <a key={item} href={i === 0 ? "#discover" : i === 1 ? "/journeys/bus" : i === 3 ? "#plan" : "#stories"} onClick={() => setMenu(false)}>{item}</a>)}<Link href="/ask-ai" onClick={() => setMenu(false)}>{lang === "en" ? "Ask Warisan" : "Tanya Warisan"}</Link></nav>
      <div className="nav-actions"><button className="lang" onClick={() => setLang(lang === "en" ? "ms" : "en")}><Languages size={16}/>{lang === "en" ? "BM" : "EN"}</button><button className="menu" onClick={() => setMenu(!menu)} aria-label="Toggle menu">{menu ? <X/> : <Menu/>}</button></div>
    </header>

    <section className="hero" id="top">
      <div className="hero-overlay"/><div className="hero-grain"/>
      <div className="hero-content"><p className="eyebrow light">— {t.eyebrow}</p><h1>{t.titleA}<br/><em>{t.titleB}</em></h1><p className="hero-copy">{t.hero}</p><div className="hero-actions"><a className="button gold" href="#discover">{t.explore}<ChevronDown size={17}/></a><a className="text-link" href="#map"><MapPin size={17}/>{t.map}</a></div></div>
      <div className="hero-index"><span>03° 49&apos; N</span><i/><span>103° 20&apos; E</span></div>
    </section>

    <section className="intro section" id="discover"><div><p className="eyebrow">01 — {lang === "en" ? "Discover Pahang" : "Terokai Pahang"}</p><h2>{t.featured}</h2></div><p>{t.featuredSub}</p></section>

    <section className="filters section"><div className="category-list">{categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item === "All places" ? t.all : item}</button>)}</div><label className="search"><Search size={18}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.search}/></label></section>

    <section className="places section">
      {visible.map((place, index) => <article className="place-card" key={place.id} onClick={() => setSelected(place)} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setSelected(place)}>
        <div className="card-image" style={photoBackground(place, "linear-gradient(180deg, transparent 45%, rgba(15,28,23,.78))")}><span className="card-number">{String(index + 1).padStart(2, "0")}</span><span className="card-category">{place.category}</span><div className="card-location"><MapPin size={14}/>{place.region}, Pahang</div></div>
        <div className="card-body"><h3>{lang === "en" ? place.name : place.nameMs}</h3><p>{lang === "en" ? place.intro : place.introMs}</p><div className="card-meta"><span><Ticket size={16}/>{t.rating}: {place.rating}/5</span><span><Clock3 size={16}/>{lang === "en" ? "Visitor information" : "Maklumat lawatan"}</span></div><button>{t.details}<span>↗</span></button></div>
      </article>)}
      {!visible.length && <p className="empty">{t.noResults}</p>}
    </section>

    <section className="map-section" id="map"><div className="map-copy"><p className="eyebrow light">02 — {lang === "en" ? "Find your way" : "Cari perjalanan"}</p><h2>{lang === "en" ? "Heritage, across the state." : "Warisan di seluruh negeri."}</h2><p>{lang === "en" ? "From the royal riverlands to old railway towns, every route reveals another layer of Pahang." : "Dari lembah sungai diraja ke bandar kereta api lama, setiap laluan menyingkap lapisan baharu Pahang."}</p></div><div className="map-visual"><div className="map-lines"/>{destinations.map((place, i) => <button className="map-marker" key={place.id} style={getMapPosition(place)} onClick={() => setSelected(place)} aria-label={`${i + 1}. ${lang === "en" ? place.name : place.nameMs}, ${place.region}`}><span><b aria-hidden="true">{i + 1}</b></span><small><b>{lang === "en" ? place.name : place.nameMs}</b>{place.region}</small></button>)}</div></section>

    <section className="story" id="stories"><div className="story-image"/><blockquote>“{t.quote}”<span>— {lang === "en" ? "A journey shaped by memory" : "Perjalanan dibentuk oleh kenangan"}</span></blockquote></section>

    <section className="plan section" id="plan"><div><p className="eyebrow">03 — {lang === "en" ? "Plan with confidence" : "Rancang dengan yakin"}</p><h2>{lang === "en" ? "Everything for the road." : "Segalanya untuk perjalanan."}</h2></div><HalfDayItineraries lang={lang} onPlace={setSelected}/><div className="plan-grid"><div><Bus/><h3><a href="/journeys/bus">{lang === "en" ? "Road & bus" : "Jalan & bas"}</a></h3><p>{lang === "en" ? "Browse the published MyBus routes from Kuantan before you travel." : "Lihat laluan MyBus yang diterbitkan dari Kuantan sebelum bergerak."}</p></div><div><TrainFront/><h3>{lang === "en" ? "Rail journeys" : "Perjalanan kereta api"}</h3><p>{lang === "en" ? "The Jungle Railway serves inland towns including Kuala Lipis and Jerantut." : "Laluan Kereta Api Hutan melalui Kuala Lipis dan Jerantut."}</p></div><div><CarTaxiFront/><h3>{lang === "en" ? "Taxi & e-hailing" : "Teksi & e-panggilan"}</h3><p>{lang === "en" ? "Taxis and e-hailing services provide flexible connections within major towns." : "Teksi dan perkhidmatan e-panggilan menyediakan perjalanan fleksibel di bandar utama."}</p></div></div></section>

    <footer>
      <div className="brand inverse"><img src="/logo-mark.svg" alt=""/><span><b>WARISAN</b><small>PAHANG</small></span></div>
      <div>
        <p>{t.footer}</p>
        <p><Link className="inline-flex min-h-11 items-center underline underline-offset-4" href="/origin-data">Origin Data</Link></p>
      </div>
      <p>© 2026 · Malaysia</p>
    </footer>

    {selected && <div className="modal-backdrop" onMouseDown={() => setSelected(null)}>
      <aside className="detail" aria-labelledby="destination-title" onMouseDown={(e) => e.stopPropagation()} onKeyDown={(e) => { if (e.key === "Escape") setSelected(null); }}>
        <button className="close" ref={closeButton} onClick={() => setSelected(null)} aria-label={t.close}><X/></button>
        <div className="detail-hero" style={photoBackground(selected, "linear-gradient(180deg, transparent, rgba(11,28,22,.85))")}><span>{selected.category}</span><h2 id="destination-title">{lang === "en" ? selected.name : selected.nameMs}</h2><p><MapPin size={16}/>{selected.region}, Pahang</p></div>
        <div className="detail-body">
          <div className="price-line"><b>{t.rating}: {selected.rating}/5</b></div>
          <p>{lang === "en" ? selected.intro : selected.introMs}</p>
          <VisitorInformation place={selected} lang={lang}/>
          {selected.background && <>
            <h3>{lang === "en" ? "History and background" : "Sejarah dan latar belakang"}</h3>
            <p>{selected.background[lang]}</p>
          </>}
          {selected.detailPhoto && <Image
            src={selected.detailPhoto.src}
            alt={selected.detailPhoto.alt[lang]}
            width={1024}
            height={768}
            unoptimized
            className="mt-6 block h-auto w-full"
          />}
          <h3>{t.concern}</h3><p>{lang === "ms" ? selected.concernMs ?? selected.concern : selected.concern}</p>
          <h3>{t.activity}</h3>
          <ul>{(lang === "ms" ? selected.activitiesMs ?? selected.activities : selected.activities).map(x => <li key={x}>{x}</li>)}</ul>
          {selected.visitorInfo && <>
            {([
              ["facilities", "Facilities", "Kemudahan"],
              ["nearby", "Nearby attractions", "Tarikan berdekatan"],
            ] as const).map(([key, en, ms]) => {
              const items = selected.visitorInfo?.[key]?.[lang];
              return items?.length ? <section key={key}>
                <h3>{lang === "en" ? en : ms}</h3>
                <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
              </section> : null;
            })}
            {!!selected.visitorInfo.sources?.length && <>
              <h3>{lang === "en" ? "Background references" : "Rujukan latar belakang"}</h3>
              <ul>{selected.visitorInfo.sources.map(source => <li key={source.url}>
                <a className="detail-source" href={source.url} target="_blank" rel="noreferrer">{source[lang]}</a>
              </li>)}</ul>
            </>}
          </>}
          <div className="detail-columns">
            <section>
              <h3>{t.stays}</h3>
              {recommendations ? <>
                {recommendations.stays && <ul>{recommendations.stays.map(name => <li key={name}>{name}</li>)}</ul>}
                {recommendations.stayLink && <ul className="planning-links"><li>
                  <a href={recommendations.stayLink.url} target="_blank" rel="noreferrer">{recommendations.stayLink.label}</a>
                </li></ul>}
              </> : selected.stays.map(x => <div className="item" key={x.name}><b>{x.name}</b><span>{x.distance} · {x.price}</span></div>)}
            </section>
            <section>
              <h3><UtensilsCrossed size={17}/>{t.food}</h3>
              {recommendations ? <>
                {recommendations.dining.map(({ group, names }) => <div key={group}>
                  <h4 className="font-semibold">{diningGroupLabels[group][lang]}</h4>
                  <ul>{names.map(name => <li key={name}>{name}</li>)}</ul>
                </div>)}
                <small>{lang === "en"
                  ? "Halal status and certification were not independently verified. Check with the restaurant before visiting."
                  : "Status dan pensijilan halal belum disahkan secara bebas. Semak dengan pihak restoran sebelum berkunjung."}</small>
              </> : selected.food.map(x => <div className="item" key={x.label}><b>{x.label}</b><span>{x.range}</span></div>)}
            </section>
          </div>
          <h3>{t.getting}</h3><div className="chips">{selected.transport.map(x => <span key={x}>{x}</span>)}</div>
          <a className="map-button" target="_blank" rel="noreferrer" href={`https://www.openstreetmap.org/?mlat=${selected.coordinates[0]}&mlon=${selected.coordinates[1]}#map=14/${selected.coordinates[0]}/${selected.coordinates[1]}`}><MapPin size={18}/>{t.mapLink}<ExternalLink size={15}/></a>
          <small className="disclaimer">{t.indicative}</small>
        </div>
      </aside>
    </div>}
  </main>;
}
