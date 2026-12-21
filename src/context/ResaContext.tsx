import { useContext, createContext } from 'react' //createContext = Skapar tavlan, useContext = Den som ska läsa kontexten
import type { ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { togglaVal } from '../utils/planeter'

type ResaVarde = { valda: number[]; toggla: (id: number) => void } //Vad ligger på tavlan?

const ResaContext = createContext<ResaVarde | null>(null) //Detta är tavlan. om det är null = ingen provider ännu

export function ResaProvider({ children }: { children: ReactNode }) {
    const [valda, setValda] = useLocalStorage<number[]>('valda', [])

    function toggla(id: number) {
        setValda((prev) => togglaVal(prev, id)) //ny lista (ALDRIG PUSH)
    }
    //Providern är den som ansvarar för att ge ut information(analogi, läraren i rummet med de studerande som det berör)
    //children är alltså de studerande som det berör
    return (
        <ResaContext.Provider value={{ valda, toggla }}>
            {children}
        </ResaContext.Provider>
    )
}

export function useResa() {
    //Den som ska läsa lappen använder useResa
    const varde = useContext(ResaContext) //till närmaste provider ovanför
    if (varde === null)
        throw new Error(
            'useResa måste användas inuti en ReseProvider för att fungera'
        )
    return varde
}

//
