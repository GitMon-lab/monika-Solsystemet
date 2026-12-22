import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router'
import Layout from './components/Layout.tsx'
import PlanetLista from './pages/PlanetLista.tsx'
import PlanetSida from './pages/PlanetSida.tsx' // NY: sidan för en enda planet
import MinResa from './pages/MinResa.tsx' // NY: sidan med användarens resa
import IngenSida from './pages/IngenSida.tsx'
import { hamtaPlaneter } from './api/planeter.ts'
import type { Hamtning } from './types.ts'

export default function App() {
    const [hamtning, setHamtning] = useState<Hamtning>({ status: 'laddar' })

    function hamta() {
        setHamtning({ status: 'laddar' })
        hamtaPlaneter()
            .then((planeter) => setHamtning({ status: 'klar', planeter }))
            .catch((err: Error) =>
                setHamtning({ status: 'fel', meddelande: err.message })
            )
    }

    useEffect(() => {
        hamta()
    }, [])

    function innehall() {
        if (hamtning.status === 'laddar') {
            return <p role="status">Laddar planeter…</p>
        }

        if (hamtning.status === 'fel') {
            return (
                <div className="fel" role="alert">
                    <p>{hamtning.meddelande}</p>
                    <button type="button" onClick={hamta}>
                        Försök igen
                    </button>
                </div>
            )
        }

        const planeter = hamtning.planeter

        return (
            <Routes>
                <Route path="/" element={<PlanetLista planeter={planeter} />} />
                {/* NYTT: ":id" är en PARAMETER. /planet/3 och /planet/7 matchar båda den här Routen.
                    Värdet (3 eller 7) läser sidan själv med useParams */}
                <Route
                    path="/planet/:id"
                    element={<PlanetSida planeter={planeter} />}
                />
                {/* NYTT: /resa visar Min resa. Header-länken "Min resa" pekar hit */}
                <Route path="/resa" element={<MinResa planeter={planeter} />} />
                {/* path="*" ska ligga SIST: den matchar allt som ingen annan Route tog */}
                <Route path="*" element={<IngenSida />} />
            </Routes>
        )
    }

    return <Layout>{innehall()}</Layout>
}
