import { useCallback, useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
// import { loadAll } from "@tsparticles/all"; // opzionale, carica tutte le features
// import { loadFull } from "tsparticles"; // opzionale, carica tutte le features
import { loadSlim } from "@tsparticles/slim"; // versione leggera

const BackgroundParticles = () => {
    const [init, setInit] = useState(false);

    // Punto 1: inizializza l'engine dei particles una sola volta
    useEffect(() => {
        initParticlesEngine(async (engine) => {
            // Carica solo le funzionalità necessarie per ridurre il bundle
            await loadSlim(engine);
        }).then(() => setInit(true));
    }, []);

    // Punto 2: callback quando i particles sono caricati
    const particlesLoaded = (container) => {
        console.log(container);
    };

    return (
        // Punto 3: contenitore JSX <> </> per poter restituire più elementi
        <>
            {init && (
                <Particles
                    id="tsparticles"
                    particlesLoaded={particlesLoaded}
                    options={{
                        fullScreen: { enable: true, zIndex:-1}, // copre tutto lo schermo
                        fpsLimit: 120,
                        interactivity: {
                            events: {
                                onClick: { enable: true, mode: "push" },
                                onHover: { enable: true, mode: "repulse" },
                                resize: true,
                            },
                            modes: {
                                push: { quantity: 4 },
                                repulse: { distance: 80, duration: 1 },
                            },
                        },
                        particles: {
                            color: { value: "#ffffff" },
                            links: { color: "#ffffff", distance: 150, enable: true, opacity: 0.5, width: 1 },
                            move: { direction: "none", enable: true, outModes: { default: "bounce" }, speed: 2 },
                            number: { density: { enable: true, area: 1000 }, value: 350 },
                            opacity: { value: 0.5 },
                            shape: { type: "circle" },
                            size: { value: { min: 0.2, max: 3 } },
                        },
                        detectRetina: true,
                    }}
                />
            )}
        </>
    );
};

export default BackgroundParticles;
