// Allt vi lärt oss i modul 7 på ett ställe: komponenter, props, state, härlett state och data från ett API.
import { useEffect, useState } from 'react' // useState = minne, useEffect = kod som körs efter rendering
import Layout from './components/Layout.tsx' // sidans ram
import Filter from './components/Filter.tsx' // sökfält och typ
import PlanetKort from './components/PlanetKort.tsx' // ett kort per planet
import { hamtaPlaneter } from './api/planeter.ts' // hämtar planeterna från /planeter.json
import { filtreraPlaneter, togglaVal } from './utils/planeter.ts' // våra rena hjälpfunktioner
import type { Hamtning } from './types.ts' // typen för de tre hämtningslägena
import { useLocalStorage } from './hooks/useLocalStorage.ts'

export default function App() {
    // appens rot-komponent. main.tsx ritar den
    // STATE = värden som React kommer ihåg mellan renderingar. När de ändras ritas sidan om.
    //const [valda, setValda] = useState<number[]>([]) // id:n på planeter i användarens resa (börjar tom)
    const [valda, setValda] = useLocalStorage<number[]>('valda', [])
    const [sok, setSok] = useState('') // texten i sökfältet (börjar tom)
    const [typ, setTyp] = useState('alla') // vald planettyp (börjar som "alla")
    // Ett enda state för hela hämtningen: laddar, fel eller klar (med data). Börjar som "laddar".
    const [hamtning, setHamtning] = useState<Hamtning>({ status: 'laddar' })

    function hamta() {
        // startar en hämtning. Används både första gången och vid "Försök igen"
        setHamtning({ status: 'laddar' }) // visa laddar-läget
        hamtaPlaneter() // starta hämtningen (ger ett Promise)
            .then((planeter) => setHamtning({ status: 'klar', planeter })) // lyckades: spara datan
            .catch((err: Error) =>
                setHamtning({ status: 'fel', meddelande: err.message })
            ) // misslyckades: spara felets text
    }

    // EFFEKT = kod som körs EFTER att sidan ritats. Perfekt för att starta en hämtning.
    useEffect(() => {
        hamta() // hämta planeterna
    }, []) // tom lista [] = kör bara en gång, efter första renderingen

    function hanteraToggle(id: number) {
        // klick på ett korts knapp
        setValda(togglaVal(valda, id)) // spara en NY lista, aldrig push på den gamla
    }

    // Tre lägen = tre tidiga returns. Efter dem vet TypeScript att hamtning.planeter finns.
    function innehall() {
        if (hamtning.status === 'laddar') {
            // läge 1: väntar på svar
            return <p role="status">Laddar planeter…</p> // role="status": skärmläsare läser upp texten vänligt
        }

        if (hamtning.status === 'fel') {
            // läge 2: något gick fel
            return (
                // role="alert": läses upp direkt, eftersom ett fel är viktigt
                <div className="fel" role="alert">
                    {/* Felets text, t.ex. "Kunde inte hämta planeter (500)" */}
                    <p>{hamtning.meddelande}</p>
                    {/* Knappen anropar hamta, som startar hämtningen på nytt */}
                    <button type="button" onClick={hamta}>
                        Försök igen
                    </button>
                </div>
            )
        }

        // Läge 3: klart. HÄRLETT STATE: synliga räknas ut vid varje rendering, ingen useState behövs.
        const synliga = filtreraPlaneter(hamtning.planeter, sok, typ) // de planeter som matchar sökordet och typen

        return (
            <>
                {/* Filtret får nuvarande värden ner. setSok och setTyp tar emot ändringar uppåt */}
                <Filter
                    sok={sok}
                    typ={typ}
                    onSokChange={setSok}
                    onTypChange={setTyp}
                />
                {/* aria-live: skärmläsare läser upp den nya texten när antalet ändras */}
                <p className="antal" aria-live="polite">
                    Visar {synliga.length} av {hamtning.planeter.length}{' '}
                    planeter
                </p>
                {/* Tom lista? Visa ett meddelande. Annars ett kort per planet */}
                {synliga.length === 0 ? (
                    <p className="tomt">Inga planeter matchar din sökning.</p>
                ) : (
                    <div className="rutnat">
                        {synliga.map((p) => (
                            <PlanetKort
                                key={p.id}
                                planet={p}
                                vald={valda.includes(p.id)}
                                onToggleVald={hanteraToggle}
                            />
                        ))}
                    </div>
                )}
            </>
        )
    }

    // Layout ritar sidans ram. Vi skickar ner antalet valda planeter och ritar innehållet efter läge
    return <Layout antalValda={valda.length}>{innehall()}</Layout>
}
