//Typer beskriver formen på vår data, TS varnar oss redan i editorn om vi gör fel

//vi skapar en "union", värdet måste vara exakt en av dessa 3 strängar
export type PlanetTyp = 'sten' | 'gas' | 'is'

//Nu skapar vi typerna i objektet (vår json)
export type Planet = {
    id: number //Unikt nummer (används som key i listan)
    namn: string //"Jupiter"
    typ: PlanetTyp
    diameterKm: number
    avstandMkm: number
    farg: string
    farg2: string
    fakta: string
    ring?: boolean
}

export type Hamtning =
    | { status: 'laddar' }
    | { status: 'fel'; meddelande: string }
    | { status: 'klar'; planeter: Planet[] }
