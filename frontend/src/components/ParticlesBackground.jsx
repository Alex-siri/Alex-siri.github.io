import React, { useEffect } from "react";

const ParticlesBackground = () => {
  useEffect(() => {
    // If the tsParticles global object is available from the CDN script
    if (window.tsParticles) {
      window.tsParticles.load("tsparticles", {
        background: {
          color: {
            value: "transparent",
          },
        },
        fpsLimit: 120,
        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "grab",
            },
            resize: true,
          },
          modes: {
            grab: {
              distance: 140,
              links: {
                opacity: 0.5,
              },
            },
          },
        },
        particles: {
          color: {
            value: "#d4af37", // Primary gold color
          },
          links: {
            color: "#d4af37",
            distance: 150,
            enable: true,
            opacity: 0.3,
            width: 1,
          },
          move: {
            direction: "none",
            enable: true,
            outModes: {
              default: "bounce",
            },
            random: false,
            speed: 1,
            straight: false,
          },
          number: {
            density: {
              enable: true,
              area: 800,
            },
            value: 60,
          },
          opacity: {
            value: 0.5,
          },
          shape: {
            type: "circle",
          },
          size: {
            value: { min: 1, max: 3 },
          },
        },
        detectRetina: true,
        fullScreen: { enable: true, zIndex: -10 },
      });
    }
  }, []);

  return <div id="tsparticles" className="absolute inset-0 -z-10 h-full w-full pointer-events-none"></div>;
};

export default ParticlesBackground;
