//egen hook: som useState, men värdet sparas också i webläsaren (localStorage)
import { useState, useEffect } from 'react'
import type { Dispatch, SetStateAction } from 'react' //typen för setVarde

//Platshållare för typen. Den som använder hooken väljer, t.ex  <number[]>
export function useLocalStorage<T>(
    nyckel: string,
    startVarde: T
): [T, Dispatch<SetStateAction<T>>] {
    const [varde, setVarde] = useState<T>(() => {
        try {
            const sparat = localStorage.getItem(nyckel) //text eller null om lådan är tom
            try {
                return JSON.parse(sparat ?? '[]')
            } catch {
                console.warn('Trasig JSON')
                return startVarde
            }
        } catch {
            return startVarde
        }
    })

    // här använder vi useEffect, körs efter rending när nyckel eller värda ändras
    useEffect(() => {
        localStorage.setItem(nyckel, JSON.stringify(varde)) //lagra till localstorage med setitem och gör det till strängform
    }, [nyckel, varde])

    return [varde, setVarde] //returnera samma par som useState
}
