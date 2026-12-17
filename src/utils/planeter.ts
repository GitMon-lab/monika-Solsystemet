//Rena funktioner: samma input ger alltid samma output och dom ändrar aldrig sina argument
//enkla att testa, inga react hooks
import type { Planet } from '../types'
export function planetStorlek(diameterKm: number): number {
    return Math.round(24 + Math.sqrt(diameterKm / 142984) * 96)
}

//Lägger till id om det saknas, ta bort det om det finns
//Vi bygger en NY lista (aldrig push eller splice)
export function togglaVal(valda: number[], id: number): number[] {
    //"valda" =nuvarande id
    return valda.includes(id) ? valda.filter((v) => v !== id) : [...valda, id]
}

export function filtreraPlaneter(
    planeter: Planet[],
    sok: string,
    typ: string
): Planet[] {
    const sokOrd = sok.trim().toLowerCase()
    return planeter.filter(
        (p) =>
            (typ === 'alla' || p.typ === typ) &&
            p.namn.toLowerCase().includes(sokOrd)
    )
}
