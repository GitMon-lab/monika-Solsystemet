// Sidan för /resa: de planeter användaren valt.
// Här möts routern (sidor) och Context (valen från steg 9).
import { Link } from 'react-router'
import { useResa } from '../context/ResaContext.tsx'
import type { Planet } from '../types.ts'

type Props = {
    planeter: Planet[] // alla planeter, så att vi kan slå upp namnen på de valda id:na
}

export default function MinResa({ planeter }: Props) {
    // Samma useResa() som Header och korten använder. Vi skickar ingen prop mellan sidorna,
    // alla läser från samma "anslagstavla"
    const { valda, toggla } = useResa()

    // Härlett state: valda är en lista med id:n. Vi behåller de planeter vars id finns i listan
    const minaPlaneter = planeter.filter((p) => valda.includes(p.id))

    // Tomt läge: ge användaren en väg vidare i stället för en tom sida
    if (minaPlaneter.length === 0) {
        return (
            <div className="tomt">
                <h2>Din resa är tom</h2>
                <Link to="/">Välj planeter att besöka</Link>
            </div>
        )
    }

    return (
        <section aria-labelledby="resa-rubrik">
            <h2 id="resa-rubrik">Min resa</h2>
            <ol className="resa-lista">
                {minaPlaneter.map((p) => (
                    // key = id, så att React kan hålla reda på varje rad
                    <li key={p.id}>
                        {/* Länk till planetens egen sida, samma adress som på korten */}
                        <Link to={`/planet/${p.id}`}>{p.namn}</Link>
                        {/* toggla tar bort planeten, eftersom den redan finns i resan.
                            Headerns räknare uppdateras direkt, den läser samma Context */}
                        <button type="button" onClick={() => toggla(p.id)}>
                            Ta bort
                        </button>
                    </li>
                ))}
            </ol>
        </section>
    )
}
