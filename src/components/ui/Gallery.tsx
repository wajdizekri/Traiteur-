"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";

type Img = { src: string; alt: string };

/** Masonry-style photo grid with an animated lightbox. */
export function Gallery({ images }: { images: Img[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  return (
    <>
      <div className="columns-2 gap-4 md:columns-3 [&>*]:mb-4">
        {images.map((img, i) => (
          <motion.button
            type="button"
            key={img.src}
            onClick={() => setIndex(i)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
            className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl break-inside-avoid"
            aria-label={`Agrandir : ${img.alt}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={800}
              height={i % 3 === 1 ? 1000 : 600}
              sizes="(min-width:768px) 33vw, 50vw"
              className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                i % 3 === 1 ? "aspect-[4/5]" : "aspect-[4/3]"
              }`}
            />
            <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-forest-deep/80 via-transparent p-4 opacity-0 transition duration-500 group-hover:opacity-100">
              <span className="font-serif text-lg text-ivory">{img.alt}</span>
              <span className="grid size-9 place-items-center rounded-full bg-gold text-forest">
                <ZoomIn className="size-4" />
              </span>
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-forest-deep/95 p-4 backdrop-blur"
            onClick={() => setIndex(null)}
            role="dialog"
            aria-modal="true"
          >
            <button type="button" aria-label="Fermer" className="absolute top-5 right-5 grid size-11 place-items-center rounded-full bg-ivory/10 text-ivory transition hover:bg-gold hover:text-forest">
              <X className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Précédente"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              className="absolute left-3 z-10 grid size-11 place-items-center rounded-full bg-ivory/10 text-ivory transition hover:bg-gold hover:text-forest sm:left-6"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Suivante"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              className="absolute right-3 z-10 grid size-11 place-items-center rounded-full bg-ivory/10 text-ivory transition hover:bg-gold hover:text-forest sm:right-6"
            >
              <ChevronRight className="size-5" />
            </button>
            <motion.figure
              key={index}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="relative h-[75vh] w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={images[index].src} alt={images[index].alt} fill sizes="90vw" className="rounded-2xl object-contain" />
              <figcaption className="absolute -bottom-10 w-full text-center font-serif text-xl text-ivory">
                {images[index].alt} <span className="ml-2 font-sans text-xs text-ivory/50">{index + 1} / {images.length}</span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
