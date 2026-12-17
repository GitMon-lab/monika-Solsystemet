import type { Planet } from '../types'

const vanta = (ms: number) => new Promise<void>((klar) => setTimeout(klar, ms))

export async function hamtaPlaneter(): Promise<Planet[]> {
    if (import.meta.env.MODE !== 'test') await vanta(1200)

    const svar = await fetch('/planeter.json')

    if (!svar.ok) {
        throw new Error(`Kunde inte hämta planeter (${svar.status})`)
    }
    return (await svar.json()) as Planet[]
}
