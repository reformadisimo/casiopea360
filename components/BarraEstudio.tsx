"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Móvil (y pastilla en escritorio): barra fija abajo en toda la web, como la de Reformadísimo: Instagram, Chat con Cas y el botón
// amarillo «Haz el test», que es lo que nos interesa. Sin botón de llamar (no atendemos por teléfono).
// - Se esconde cuando el test está en pantalla (no tiene sentido invitar a lo que ya se ve), cuando hay
//   otra barra fija abajo (la del calculador de costes), un aviso abierto o el aviso de cookies.
// - No sale en las herramientas de ejemplo.
const SIN_BARRA = ["/panel", "/crm-ejemplo", "/lupa-ejemplo", "/avisos-ejemplo", "/panel-antiguo", "/mesa"];

export default function BarraEstudio() {
  const ruta = usePathname() || "/";
  const [ver, setVer] = useState(false);
  const [bajado, setBajado] = useState(false);
  const [destino, setDestino] = useState("/test#solicitud");
  const excluida = SIN_BARRA.some((r) => ruta === r || ruta.startsWith(r + "/"));

  useEffect(() => {
    if (excluida) return;
    // Si la página tiene el test dentro, el botón lleva a él sin cambiar de página
    setDestino(document.getElementById("solicitud") ? "#solicitud" : "/test#solicitud");
    let marco = 0;
    const revisar = () => {
      marco = 0;
      setBajado(window.scrollY > 500);
      const test = document.getElementById("solicitud");
      let testVisible = false;
      if (test) {
        const r = test.getBoundingClientRect();
        testVisible = r.top < window.innerHeight * 0.6 && r.bottom > window.innerHeight * 0.4;
      }
      const otraBarra = !!document.querySelector("[data-barra-inferior]");
      const aviso = !!document.querySelector("[role=dialog][aria-modal=true]");
      const cookies = document.querySelector<HTMLElement>("[data-aviso-cookies]");
      const cookiesVisibles = !!cookies && cookies.offsetParent !== null;
      setVer(!testVisible && !otraBarra && !aviso && !cookiesVisibles);
    };
    const pedir = () => {
      if (!marco) marco = requestAnimationFrame(revisar);
    };
    revisar();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir, { passive: true });
    // Avisos y cookies cambian sin desplazarse: miramos cada segundo, que no cuesta nada
    const intervalo = window.setInterval(pedir, 1000);
    return () => {
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
      window.clearInterval(intervalo);
      if (marco) cancelAnimationFrame(marco);
    };
  }, [ruta, excluida]);

  if (excluida) return null;
  const t = ver ? 0 : -1;
  return (
    <>
    {/* Escritorio: pastilla fija abajo, centrada, con el estudio gratuito. */}
    <div
      aria-hidden={!(ver && bajado)}
      className={`fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-3 rounded-full bg-noche/95 py-2 pl-2 pr-2 shadow-[0_18px_40px_-12px_rgba(14,26,61,0.7)] ring-1 ring-white/15 backdrop-blur transition-all duration-300 sm:flex ${
        ver && bajado ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"
      }`}
    >
      <span className="hidden text-sm font-bold text-white/85 md:block">Sin compromiso. Sin pedirte accesos.</span>
      <Link
        href={destino}
        tabIndex={ver && bajado ? 0 : -1}
        className="boton-brillo inline-flex min-h-11 items-center justify-center rounded-full bg-estrella px-6 text-base font-extrabold text-tinta transition-colors hover:bg-estrella-2"
      >
        Quiero mi estudio gratuito
      </Link>
    </div>
    <div
      aria-hidden={!ver}
      className={`fixed inset-x-0 bottom-0 z-40 flex items-end gap-3 border-t border-white/10 bg-noche/95 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur transition-transform duration-300 sm:hidden ${
        ver ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
    >
      <a
        href="https://www.instagram.com/casiopea360.agencia"
        target="_blank"
        rel="noopener me"
        tabIndex={t}
        aria-label="Casiopea 360 en Instagram" className="flex shrink-0 items-center text-white"
      >
        <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10 ring-2 ring-white/30">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>
        </span>
      </a>
      <button
        type="button"
        tabIndex={t}
        onClick={() => window.dispatchEvent(new Event("casiopea:chat"))}
        aria-label="Chat con Cas" className="flex shrink-0 items-center text-[0.72rem] font-bold text-white"
      >
        <span className="relative grid h-11 w-11 place-items-center rounded-full bg-white/10 ring-2 ring-estrella/70">
          <img src="/marca/icono.svg" alt="" className="h-8 w-8 rounded-[0.5rem]" />
          <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-noche" />
        </span>
      </button>
      <Link
        href={destino}
        tabIndex={t}
        className="flex min-h-11 min-w-0 flex-1 items-center justify-center gap-2 self-center rounded-full bg-estrella px-4 text-[1.05rem] font-extrabold text-tinta shadow-[0_8px_24px_-8px_rgba(255,197,61,0.7)] active:bg-estrella-2"
      >
        Pide tu estudio
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </Link>
    </div>
    </>
  );
}
