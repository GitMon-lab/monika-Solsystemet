//hur vill vi testa och med vilka metoder?
//describe = en grupp tester
//it = ett test
//expect = kontrollerar värden
import { describe, it, expect } from 'vitest'

//importera det som ska testas
import { togglaVal } from './planeter'

describe('togglaVal', () => {
    //Gruppen heter som funktion
    it('Lägger till id:t när det saknas', () => {
        expect(togglaVal([], 3)).toEqual([3])
    })
    it('tar bort id:t när det redan finns', () => {
        expect(togglaVal([1, 3], 3)).toEqual([1]) //3 finns redan så det ska tas bort, kvar blir [1]
    })
    it('ändrar inte originallistan', () => {
        const orginal = [1, 2] //förbereder en lista som vi tittar på efteråt
        togglaVal(orginal, 3) //Bryr oss inte om svaret utan det vi vill här är att tag reda på vad som hände med orginalet
        expect(orginal).toEqual([1, 2])
    })
})
