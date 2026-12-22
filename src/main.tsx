import { StrictMode } from 'react' // StrictMode hjälper oss hitta fel i utvecklingsläget
import { createRoot } from 'react-dom/client' // createRoot kopplar React till sidan
import App from './App.tsx' // vår rot-komponent
import './index.css' // global CSS (läses in en gång)
import { ResaProvider } from './context/ResaContext.tsx'
import { BrowserRouter } from 'react-router'

// Här "monteras" React i div#root i index.html. Allt annat i appen är komponenter.
const rot = document.getElementById('root') // hitta div:en i index.html
if (!rot) throw new Error('Hittar inte #root i index.html') // stoppa med ett tydligt fel om den saknas

createRoot(rot).render(
    // rita appen i div:en
    <StrictMode>
        <BrowserRouter>
            <ResaProvider>
                <App />
            </ResaProvider>
        </BrowserRouter>
    </StrictMode>
)
