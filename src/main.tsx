import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './styles/index.scss'
import { BrowserRouter } from 'react-router-dom';
import { ParticlesProvider } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
        <ParticlesProvider
            init={async (engine) => {
                await loadSlim(engine);
            }}
        >

                <App />
        </ParticlesProvider>
    </BrowserRouter>

)
