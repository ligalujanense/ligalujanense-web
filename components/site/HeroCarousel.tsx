"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { posicionFoto } from "@/lib/foco";

type Noticia = {
  id: string;
  titulo: string;
  slug: string;
  resumen: string | null;
  imagen_url: string | null;
  web_foco_x?: number | null;
  web_foco_y?: number | null;
};

export function HeroCarousel({ noticias }: { noticias: Noticia[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (noticias.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => {
      setIndex((i) => (i + 1) % noticias.length);
    }, 6000);
    return () => clearInterval(id);
  }, [noticias.length]);

  const actual = noticias[index];

  return (
    <section className="relative h-[62vh] min-h-[420px] max-h-[640px] overflow-hidden bg-marino-oscuro">
      {noticias.map((noticia, i) => (
        <div
          key={noticia.id}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: i === index ? 1 : 0 }}
          aria-hidden={i !== index}
        >
          {noticia.imagen_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={noticia.imagen_url}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: posicionFoto(noticia.web_foco_x, noticia.web_foco_y) }}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-dorado-oscuro via-dorado to-celeste-oscuro" />
          )}
          {/* Oscurece abajo y a la izquierda (donde va el texto) para que se lea aunque la imagen traiga letras. */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/5" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />
        </div>
      ))}

      <div className="relative h-full max-w-6xl mx-auto px-4 flex flex-col justify-end pb-16 sm:pb-20">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="text-dorado-claro text-xs font-bold uppercase tracking-[0.18em] [text-shadow:0_2px_6px_rgba(0,0,0,0.9)]">
            Liga Lujanense — Temporada 2026
          </span>
          <h1 className="text-white font-extrabold uppercase text-2xl sm:text-4xl leading-tight text-wrap-balance [text-shadow:0_2px_4px_rgba(0,0,0,0.85),0_4px_22px_rgba(0,0,0,0.8)]">
            {actual?.titulo ?? "Liga Lujanense de Fútbol"}
          </h1>
          {actual?.resumen && (
            <p className="text-white max-w-lg text-sm sm:text-base [text-shadow:0_1px_4px_rgba(0,0,0,0.9),0_2px_14px_rgba(0,0,0,0.75)]">{actual.resumen}</p>
          )}
          <Link
            href={actual ? `/noticias/${actual.slug}` : "/noticias"}
            className="inline-flex items-center gap-2 self-start bg-white hover:bg-dorado-claro text-marino-oscuro font-bold text-sm px-5 py-2.5 rounded-full transition-colors mt-1"
          >
            Leer más <span aria-hidden>→</span>
          </Link>
        </div>
      </div>

      {noticias.length > 1 && (
        <div className="absolute bottom-5 right-4 sm:right-8 flex gap-2">
          {noticias.map((noticia, i) => (
            <button
              key={noticia.id}
              type="button"
              aria-label={`Ver noticia ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                i === index ? "bg-dorado" : "bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
