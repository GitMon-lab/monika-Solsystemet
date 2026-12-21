import type { ReactNode } from 'react' // ReactNode = "vad som helst som React kan rita"
import Header from './Header.tsx' // vår egen komponent

/* <type Props = {
    antalValda: number // skickas vidare ner till Header
    children: ReactNode // children = allt som skrivs MELLAN <Layout> och </Layout>
}

export default function Layout({ antalValda, children }: Props) {
    // plocka ut båda propsen
    return (
        // Fragment <>...</> = gruppera flera element utan att lägga till en extra div
        <>
            <Header antalValda={antalValda} />
            <main className="main">{children}</main>
        </>
    )
}>
 */

/* Nedan använder vi context istället för props för antalvalda då Layout inte behöver den
det är endast Header som informationen är relevant för */
type Props = {
    children: ReactNode // children = allt som skrivs MELLAN <Layout> och </Layout>
}

export default function Layout({ children }: Props) {
    // plocka ut båda propsen
    return (
        // Fragment <>...</> = gruppera flera element utan att lägga till en extra div
        <>
            <Header />
            <main className="main">{children}</main>
        </>
    )
}
