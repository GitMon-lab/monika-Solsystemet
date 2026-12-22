//Vi behöver beskriva vilka props vi tar emot
/* type Props = {
    antalValda: number
}

function Header({ antalValda }: Props) {
    return (
        <header className="header">
            <div className="logo" aria-hidden="true"></div>
            <div>
                <h1>Solsystemet</h1>
                <p>Åtta planeter, en resa. bygg din egen</p>
            </div>
            <p className="rese-raknare">
                Min resa: {antalValda}{' '}
                {antalValda === 1 ? 'planet' : 'planeter'}
            </p>
        </header>
    )
}
export default Header */

/* Här använder vi context istället för props */
/* import { useResa } from '../context/ResaContext'
export default function Header() {
    const { valda } = useResa()
    const antalValda = valda.length
    return (
        <header className="header">
            <div className="logo" aria-hidden="true"></div>
            <div>
                <h1>Solsystemet</h1>
                <p>Åtta planeter, en resa. bygg din egen</p>
            </div>
            <p className="rese-raknare">
                Min resa: {antalValda}{' '}
                {antalValda === 1 ? 'planet' : 'planeter'}
            </p>
        </header>
    )
}
 */

/* Nu uppdaterad header med router och nav */
import { NavLink } from 'react-router'
import { useResa } from '../context/ResaContext'

export default function Header() {
    const { valda } = useResa()
    const antalValda = valda.length
    return (
        <header className="header">
            <div className="logo" aria-hidden="true"></div>
            <div>
                <h1>Solsystemet</h1>
                <p>Åtta planeter, en resa. bygg din egen</p>
            </div>
            <nav className="nav" aria-label="Huvudmeny">
                <NavLink to="/" end>
                    Planeter
                </NavLink>
            </nav>
            <NavLink to="/resa" className="rese-raknare">
                Min resa: {antalValda}{' '}
                {antalValda === 1 ? 'planet' : 'planeter'}
            </NavLink>
        </header>
    )
}
