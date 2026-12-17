import type { PlanetTyp } from '../types.ts' // de tre tillåtna typerna
import styles from './TypBadge.module.css' // CSS Modules: styles.badge blir ett unikt klassnamn som aldrig krockar

// Gör om typen ("sten", "gas", "is") till en text som passar på sidan.
function typNamn(typ: PlanetTyp): string {
    // in: en typ, ut: en text
    if (typ === 'sten') return 'Stenplanet' // är det "sten" returnerar vi texten direkt
    if (typ === 'gas') return 'Gasjätte' // annars: är det "gas"?
    return 'Isjätte' // annars måste det vara "is"
}

type Props = { typ: PlanetTyp } // en enda prop: vilken typ är det?

export default function TypBadge({ typ }: Props) {
    // plocka ut typ ur props
    // Två klasser: den gemensamma (badge) och den som hör till just den här typen (sten, gas eller is)
    return (
        <span className={`${styles.badge} ${styles[typ]}`}>{typNamn(typ)}</span>
    ) // visa texten som hör till typen
}
