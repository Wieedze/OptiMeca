import { useRef, useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import domicileImg from "../assets/images/realisations/domicile-voiture.jpg";
import etabliImg from "../assets/images/realisations/calculateur-etabli.jpg";
import capotImg from "../assets/images/realisations/capot-ouvert.jpg";
import bmwImg from "../assets/images/realisations/bmw-habitacle.jpg";
import bancImg from "../assets/images/realisations/banc-calculateur.jpg";
import googlePhotos from "@/data/google-photos.json";

type GooglePhoto = { src: string; width: number; height: number; author: string; authorUri: string | null };

type Photo = {
  src: string;
  caption: string;
  alt: string;
  width?: number;
  height?: number;
  /** Crédit obligatoire pour les photos Google (conditions de l'API Places) */
  credit?: { author: string; uri: string | null };
};

// Vraies photos d'intervention Optimeca (plaques d'immatriculation recadrées hors champ, métadonnées retirées).
const ownPhotos: Photo[] = [
  {
    src: domicileImg,
    caption: "Sur place, chez le client",
    alt: "Nissan Juke blanche portière ouverte, garée devant une maison, pendant une reprogrammation à domicile",
  },
  {
    src: etabliImg,
    caption: "Lecture du calculateur à l'établi",
    alt: "Calculateur moteur branché à un boîtier de reprogrammation et à un ordinateur portable",
  },
  {
    src: bmwImg,
    caption: "Reprogrammation par la prise OBD",
    alt: "Ordinateur portable et boîtier de reprogrammation branchés dans l'habitacle d'une BMW",
  },
  {
    src: capotImg,
    caption: "Contrôle sous le capot",
    alt: "Peugeot blanche capot ouvert pendant une intervention",
  },
  {
    src: bancImg,
    caption: "Calculateur ouvert, branché au banc",
    alt: "Calculateur moteur ouvert sur un support, relié par des câbles à un ordinateur et à des outils de lecture",
  },
];

// Photos de la fiche Google (téléchargées au build par scripts/fetch-reviews.mjs ; tableau vide = rien d'ajouté).
const photos: Photo[] = [
  ...ownPhotos,
  ...(googlePhotos as GooglePhoto[]).map((g, i) => ({
    src: g.src,
    width: g.width,
    height: g.height,
    caption: "Photo de la fiche Google",
    alt: `Intervention Optimeca de reprogrammation moteur à domicile, photo Google ${i + 1}`,
    credit: { author: g.author, uri: g.authorUri },
  })),
];

// Disposition de la mosaïque sur grand écran (12 colonnes, rangées de 13rem).
const layout = [
  "lg:col-span-5 lg:row-span-2",
  "lg:col-span-7",
  "lg:col-span-3 lg:row-span-2",
  "lg:col-span-4 lg:row-span-2",
  "lg:col-span-5",
];
// Photos suivantes (fiche Google) : trois par rangée.
const layoutFor = (i: number) => layout[i] ?? "lg:col-span-4";

const Credit = ({ credit }: { credit: NonNullable<Photo["credit"]> }) => (
  <span className="text-[11px] text-fg/80">
    {credit.uri ? (
      <a href={credit.uri} target="_blank" rel="noopener noreferrer" className="hover:text-electric underline">
        {credit.author}
      </a>
    ) : (
      credit.author
    )}{" "}
    · Google
  </span>
);

const Gallery = () => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);

  const open = (i: number) => {
    setCurrent(i);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const step = useCallback((dir: 1 | -1) => setCurrent((c) => (c + dir + photos.length) % photos.length), []);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (!el.open) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  const photo = photos[current];

  return (
    <section id="realisations" className="py-24 md:py-32 bg-ink border-t border-line">
      <div className="container mx-auto px-5">
        <SectionHeading
          title={
            <>
              Nos <span className="text-accent">réalisations</span>
            </>
          }
          intro="Photos prises pendant nos interventions, chez nos clients et à l'atelier."
        />

        <ul className="grid grid-cols-2 lg:grid-cols-12 lg:auto-rows-[13rem] gap-3 md:gap-4">
          {photos.map((p, i) => (
            <li key={p.src} className={`relative ${layoutFor(i)} ${i === 0 ? "col-span-2" : ""}`}>
              <button
                type="button"
                onClick={() => open(i)}
                className="group relative block w-full h-full overflow-hidden chamfer-sm bg-panel text-left"
                aria-label={`Agrandir : ${p.caption}`}
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04] ${i === 0 ? "aspect-[4/3]" : "aspect-square"} lg:aspect-auto`}
                />
                <span className="absolute inset-x-0 bottom-0 p-3 md:p-4 pt-10 bg-gradient-to-t from-ink/90 to-transparent flex items-end justify-between gap-3">
                  <span className="label text-xs md:text-sm text-fg">{p.caption}</span>
                  <Expand
                    className="w-4 h-4 text-electric shrink-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                    aria-hidden="true"
                  />
                </span>
              </button>
              {/* Crédit hors du bouton : un lien ne peut pas être dans un bouton */}
              {p.credit && (
                <span className="absolute top-0 right-0 bg-ink/75 px-2 py-0.5">
                  <Credit credit={p.credit} />
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Visionneuse : <dialog> natif (Échap ferme, focus gardé dans la fenêtre) */}
      <dialog
        ref={dialog}
        className="m-auto bg-transparent p-0 max-w-[min(92vw,1100px)] w-full backdrop:bg-ink/92 backdrop:backdrop-blur-sm text-fg"
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label="Visionneuse de photos"
      >
        <figure className="relative">
          <img src={photo.src} alt={photo.alt} className="w-full max-h-[78vh] object-contain bg-ink" />
          <figcaption className="flex items-center justify-between gap-4 mt-4">
            <span className="flex items-baseline gap-3">
              <span className="label text-base">{photo.caption}</span>
              {photo.credit && <Credit credit={photo.credit} />}
            </span>
            <span className="label text-sm text-muted">
              {current + 1} / {photos.length}
            </span>
          </figcaption>
        </figure>
        <div className="flex justify-center gap-2 mt-4">
          <button
            onClick={() => step(-1)}
            className="chamfer-sm w-12 h-12 grid place-items-center bg-panel hover:bg-panel-2 transition-colors"
            aria-label="Photo précédente"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={close}
            className="chamfer-sm w-12 h-12 grid place-items-center bg-accent text-accent-foreground hover:bg-[#ffd149] transition-colors"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
          <button
            onClick={() => step(1)}
            className="chamfer-sm w-12 h-12 grid place-items-center bg-panel hover:bg-panel-2 transition-colors"
            aria-label="Photo suivante"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </dialog>
    </section>
  );
};

export default Gallery;
