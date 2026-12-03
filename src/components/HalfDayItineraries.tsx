import { destinations, type Destination } from "@/data/destinations";
import { itineraries } from "@/data/itineraries";

export default function HalfDayItineraries({ lang, onPlace }: {
  lang: "en" | "ms";
  onPlace: (place: Destination) => void;
}) {
  const en = lang === "en";

  return <section className="half-day" id="itineraries" aria-labelledby="itineraries-title" lang={lang}>
    <h3 id="itineraries-title">{en ? "Half-day itineraries in Pahang" : "Itinerari separuh hari di Pahang"}</h3>
    <p>{en
      ? "Times are estimates from the first stop to the last, including a break. Allow extra time to reach town, wait for transport and get back."
      : "Masa ialah anggaran dari hentian pertama hingga terakhir, termasuk rehat. Peruntukkan masa tambahan untuk tiba di bandar, menunggu pengangkutan dan pulang."}</p>
    {itineraries.map(route => <details className="half-day-route" key={route.id}>
      <summary><span>{route.title[lang]}</span><small>{route.duration[lang]}</small><span className="route-chevron" aria-hidden="true" /></summary>
      <ol>
        {route.stops.map((stop, index) => {
          const place = "place" in stop ? destinations.find(place => place.id === stop.place) : undefined;
          if ("place" in stop && !place) throw new Error(`Unknown itinerary stop: ${stop.place}`);

          return <li key={index}>
            <p className="route-leg">{stop.fromPrevious?.[lang] ?? (en ? "Start here" : "Mula di sini")}</p>
            <h4>{place ? <button type="button" onClick={() => onPlace(place)}>{en ? place.name : place.nameMs}</button> : "title" in stop && stop.title[lang]}</h4>
            <p><b>{en ? "Visit" : "Lawatan"}: {stop.visitMinutes} min.</b> {stop.note[lang]}</p>
          </li>;
        })}
      </ol>
      <p><b>{en ? "Transport: " : "Pengangkutan: "}</b>{route.transport[lang]}</p>
      <p>{route.alternative[lang]}</p>
      <ul className="planning-links">
        {route.links.map(link => <li key={link.url}><a href={link.url} target="_blank" rel="noreferrer">{link[lang]}</a></li>)}
      </ul>
    </details>)}
  </section>;
}
