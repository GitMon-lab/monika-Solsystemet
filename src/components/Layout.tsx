import type { ReactNode } from 'react' // ReactNode = "vad som helst som React kan rita"
import Header from './Header.tsx' // vår egen komponent

type Props = {
    antalValda: number // skickas vidare ner till Header
    children: ReactNode // children = allt som skrivs MELLAN <Layout> och </Layout>
}

export default function Layout({ antalValda, children }: Props) {
    // plocka ut båda propsen
    return (
        // Fragment <>...</> = gruppera flera element utan att lägga till en extra div
        <>
            {/* Header högst upp. Vi skickar ner antalet valda planeter */}
            <Header antalValda={antalValda} />
            {/* main = sidans huvudinnehåll. Här hamnar allt som skrevs inuti <Layout> */}
            <main className="main">{children}</main>
        </>
    )
}
