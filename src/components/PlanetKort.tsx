import { Link } from 'react-router' // NY: används för länken till planetens egen sida
import type { Planet } from '../types'
import TypBadge from './TypBadge'
import { planetStorlek } from '../utils/planeter.ts'
import styles from './PlanetKort.module.css'

type Props = {
    planet: Planet
    vald: boolean
    onToggleVald: (id: number) => void //En funktion som kortet anropar uppåt när klickar
}

function PlanetKort({ planet, vald, onToggleVald }: Props) {
    const storlek = planetStorlek(planet.diameterKm)
    return (
        <article
            className={styles.kort}
            aria-labelledby={`planet-${planet.id}`}
        >
            <div className={styles.scen} aria-hidden="true">
                <div
                    className={styles.planet}
                    style={{
                        width: storlek,
                        height: storlek,
                        // RÄTTAT: var "cricle" och hade ett komma för mycket. Då ignorerades hela raden
                        background: `radial-gradient(circle at 30% 30%, ${planet.farg}, ${planet.farg2})`
                    }}
                >
                    {planet.ring && <span className={styles.ring} />}
                </div>
            </div>
            <h3 id={`planet-${planet.id}`}>
                {/* NYTT: namnet är en länk. Mallen `/planet/${planet.id}` ger /planet/3 för Jorden.
                    Länken tar oss till Routen path="/planet/:id" i App */}
                <Link to={`/planet/${planet.id}`}>{planet.namn}</Link>
            </h3>
            <TypBadge typ={planet.typ} />
            <dl className={styles.data}>
                <dt>Diameter</dt>
                <dd>{planet.diameterKm.toLocaleString('sv-SE')} km</dd>
                <dt>Från solen</dt>
                <dd>{planet.avstandMkm.toLocaleString('sv-SE')} milj km</dd>
            </dl>
            <p>{planet.fakta}</p>
            <button
                type="button"
                className={vald ? styles.knappVald : styles.knapp}
                aria-pressed={vald}
                onClick={() => onToggleVald(planet.id)}
            >
                {vald ? 'I min resa' : 'Lägg till i min resa'}
            </button>
        </article>
    )
}

export default PlanetKort
