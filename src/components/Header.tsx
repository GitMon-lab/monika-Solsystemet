// Header med navigation.
// NavLink är en länk som vet om den pekar på sidan vi står på just nu.
import { NavLink } from 'react-router'
import { useResa } from '../context/ResaContext'

export default function Header() {
    const { valda } = useResa() // antalet valda planeter kommer från Context (steg 9)
    const antalValda = valda.length
    return (
        <header className="header">
            <div className="logo" aria-hidden="true"></div>
            <div>
                <h1>Solsystemet</h1>
                <p>Åtta planeter, en resa. bygg din egen</p>
            </div>
            {/* nav + aria-label: skärmläsare kan hoppa direkt till menyn */}
            <nav className="nav" aria-label="Huvudmeny">
                {/* to = vart länken går. NavLink lägger själv på klassen "active" när adressen matchar.
                    "end" betyder "aktiv ENDAST på exakt /". Utan end vore "/" aktiv på alla sidor,
                    eftersom varje adress börjar med / */}
                <NavLink to="/" end>
                    Planeter
                </NavLink>
            </nav>
            {/* Räknaren är nu också en länk till Min resa (/resa). Den sidan bygger vi i del C,
                tills dess hamnar man på 404-sidan. NavLink är aktiv när vi står på /resa */}
            <NavLink to="/resa" className="rese-raknare">
                Min resa: {antalValda} {antalValda === 1 ? 'planet' : 'planeter'}
            </NavLink>
        </header>
    )
}
