import { useState } from 'react'
import Filter from '../components/Filter'
import PlanetKort from '../components/PlanetKort'
import { filtreraPlaneter } from '../utils/planeter'
import { useResa } from '../context/ResaContext'
import type { Planet } from '../types'

type Props = {
    planeter: Planet[]
}

export default function PlanetLista({ planeter }: Props) {
    const { valda, toggla } = useResa()

    //Sök och typ hör till DENNA SIDAN, så deras state flyttar med hit
    const [sok, setSok] = useState('')
    const [typ, setTyp] = useState('alla')

    const synliga = filtreraPlaneter(planeter, sok, typ)

    return (
        <>
            <Filter
                sok={sok}
                typ={typ}
                onSokChange={setSok}
                onTypChange={setTyp}
            />
            <p className="antal" aria-live="polite">
                Visar {synliga.length} av {planeter.length} planeter
            </p>
            {synliga.length === 0 ? (
                <p className="tomt">Inga planeter matchar din sökning</p>
            ) : (
                <div className="rutnat">
                    {synliga.map((p) => (
                        <PlanetKort
                            key={p.id}
                            planet={p}
                            vald={valda.includes(p.id)}
                            onToggleVald={toggla}
                        />
                    ))}
                </div>
            )}
        </>
    )
}
