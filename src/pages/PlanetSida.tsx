// Sidan för /planet/:id. Visar EN planet, och vilken styrs av adressen.
// /planet/3 visar Jorden, /planet/6 visar Saturnus. Samma komponent, olika id.
import { Link, useParams } from 'react-router'
import TypBadge from '../components/TypBadge.tsx'
import { planetStorlek } from '../utils/planeter.ts'
import { useResa } from '../context/ResaContext.tsx'
import type { Planet } from '../types.ts'
import styles from '../components/PlanetKort.module.css' // vi återanvänder kortets utseende

type Props = {
    planeter: Planet[] // alla planeter kommer från App
}

export default function PlanetSida({ planeter }: Props) {
    // useParams läser :id ur adressen.
    // VIKTIGT: det är alltid TEXT (eller undefined), aldrig ett tal. Adressen är ju text
    const { id } = useParams()
    const { valda, toggla } = useResa() // samma resa som Header och korten använder

    // Vi gör om texten till ett tal och letar upp planeten.
    // "3" === 3 är false i JavaScript, så utan Number() hittar vi ingenting
    const planet = planeter.find((p) => p.id === Number(id))

    // Adressen kan vara fel, till exempel /planet/99. Då är planet undefined.
    // Vi hanterar det här, så att appen visar ett vänligt meddelande i stället för att krascha
    if (!planet) {
        return (
            <div className="tomt">
                <p>Hittar ingen planet med id "{id}".</p>
                <Link to="/">← Tillbaka till alla planeter</Link>
            </div>
        )
    }

    // Härlett state: finns planeten i resan? Och hur stor ska den ritas?
    const vald = valda.includes(planet.id)
    const storlek = planetStorlek(planet.diameterKm)

    return (
        <article className="detalj" aria-labelledby="planet-rubrik">
            <Link to="/">← Alla planeter</Link>
            {/* Själva planeten: en rund div med en färgövergång mellan två färger */}
            <div className={styles.scen} aria-hidden="true">
                <div
                    className={styles.planet}
                    style={{
                        width: storlek,
                        height: storlek,
                        background: `radial-gradient(circle at 30% 30%, ${planet.farg}, ${planet.farg2})`
                    }}
                >
                    {/* Saturnus har ring: ritas bara om planet.ring är true */}
                    {planet.ring && <span className={styles.ring} />}
                </div>
            </div>
            {/* Här är namnet en h2 (på startsidan är korten h3) eftersom sidan har en egen rubriknivå */}
            <h2 id="planet-rubrik">{planet.namn}</h2>
            <TypBadge typ={planet.typ} />
            <dl className={styles.data}>
                <dt>Diameter</dt>
                <dd>{planet.diameterKm.toLocaleString('sv-SE')} km</dd>
                <dt>Från solen</dt>
                <dd>{planet.avstandMkm.toLocaleString('sv-SE')} milj km</dd>
            </dl>
            <p>{planet.fakta}</p>
            {/* Samma knapp som på kortet, och samma toggla från Context.
                Därför är valet synkat mellan startsidan, den här sidan och headern */}
            <button
                type="button"
                className={vald ? styles.knappVald : styles.knapp}
                aria-pressed={vald}
                onClick={() => toggla(planet.id)}
            >
                {vald ? 'I min resa' : 'Lägg till i min resa'}
            </button>
        </article>
    )
}
