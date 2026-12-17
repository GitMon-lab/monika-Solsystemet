//Vi behöver beskriva vilka props vi tar emot
type Props = {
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
export default Header
