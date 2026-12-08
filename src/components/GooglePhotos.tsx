import googlePhotos from "@/data/google-photos.json";

type Photo = { src: string; width: number; height: number; author: string; authorUri: string | null };
const photos = googlePhotos as Photo[];

// Photos de la fiche Google (téléchargées au build par scripts/fetch-reviews.mjs).
// Section masquée tant qu'aucune photo n'a été récupérée.
const GooglePhotos = () => {
  if (!photos.length) return null;

  return (
    <section id="photos" className="py-24 md:py-32 bg-navy border-t border-line">
      <div className="container mx-auto px-5">
        <h2 className="tech-title text-4xl sm:text-5xl mb-12">
          Nos interventions <span className="text-accent">en photos</span>
        </h2>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {photos.map((p, i) => (
            <li key={p.src} className="relative overflow-hidden rounded-xl aspect-[4/3] bg-panel">
              <img
                src={p.src}
                width={p.width}
                height={p.height}
                loading="lazy"
                decoding="async"
                alt={`Intervention Optimeca de reprogrammation ou mécanique à domicile, photo ${i + 1}`}
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-0 right-0 text-[10px] text-fg/80 bg-ink/70 px-2 py-0.5 rounded-tl">
                {p.authorUri ? (
                  <a href={p.authorUri} target="_blank" rel="noopener noreferrer">{p.author}</a>
                ) : (
                  p.author
                )}{" "}
                · Google
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default GooglePhotos;
