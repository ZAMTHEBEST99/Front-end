import { useState } from "react";

export default function NosOffresModal() {
  const [open, setOpen] = useState(false);

  // Images servies depuis /public/offres/
  const IMAGES = {
    photo: "/offres/photo-video.png",
    print: "/offres/conception-impression.png",
    mise: "/offres/mise-en-page.png",
  };

  return (
    <>
      <button onClick={() => setOpen(true)} className="btn">Nos Offres</button>

      {open && (
        <div
          className="sheet"
          onClick={() => setOpen(false)}
          style={{
            background: "rgba(15,23,42,.55)",
            backdropFilter: "blur(4px)",
            WebkitBackdropFilter: "blur(4px)",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 100,
          }}
        >
          <div
            className="section"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(92vw, 880px)",
              maxHeight: "82vh",
              overflowY: "auto",
              position: "relative",
              padding: "1.5rem",
            }}
          >
            <button
              onClick={() => setOpen(false)}
              aria-label="Fermer"
              style={{
                position: "absolute",
                top: 10,
                right: 12,
                background: "transparent",
                border: "none",
                fontSize: "1.6rem",
                cursor: "pointer",
                color: "var(--muted)",
                lineHeight: 1,
              }}
            >
              &times;
            </button>

            <h2 className="text-lg font-semibold" style={{ marginBottom: "1rem" }}>
              🎁 Nos Offres
            </h2>

            {/* 1. PRESTATION PHOTO & VIDÉO */}
            <section style={{ marginBottom: "1.25rem" }}>
              <img
                src={IMAGES.photo}
                alt="Prestation photo & vidéo"
                style={{
                  width: "100%",
                  height: 220,
                  objectFit: "cover",
                  borderRadius: 12,
                  marginBottom: "0.9rem",
                }}
              />
              <h3 style={{ color: "var(--brand-600)", marginBottom: ".35rem" }}>
                1. PRESTATION PHOTO & VIDÉO
              </h3>
              <p className="text-muted">
                Capturez l'attention de votre audience avec des contenus professionnels.
              </p>
              <ul className="mt-2" style={{ paddingLeft: "1rem" }}>
                <li>📸 <b>Packshot Produit :</b> Mise en valeur professionnelle de vos produits.</li>
                <li>👔 <b>Photo Corporate :</b> Portraits et photos d'équipe.</li>
                <li>🎬 <b>Vidéo Institutionnelle :</b> Court-métrage pour présenter votre entreprise.</li>
                <li>🎥 <b>Reportage Événementiel :</b> Couverture photo & vidéo complète.</li>
              </ul>
            </section>

            {/* 2. CONCEPTION & IMPRESSION */}
            <section style={{ marginBottom: "1.25rem" }}>
              <img
                src={IMAGES.print}
                alt="Conception & Impression"
                style={{
                  width: "100%",
                  height: 220,
                  objectFit: "cover",
                  borderRadius: 12,
                  marginBottom: "0.9rem",
                }}
              />
              <h3 style={{ color: "var(--brand-600)", marginBottom: ".35rem" }}>
                2. CONCEPTION & IMPRESSION
              </h3>
              <p className="text-muted">
                Des supports print percutants qui marquent les esprits.
              </p>
              <ul className="mt-2" style={{ paddingLeft: "1rem" }}>
                <li>🖊️ <b>Identité Visuelle :</b> Création de logos et charte graphique.</li>
                <li>📇 <b>Cartes de Visite :</b> Conception et impression premium.</li>
                <li>📄 <b>Flyers & Dépliants :</b> Imprimés publicitaires percutants.</li>
                <li>📊 <b>Supports Grand Format :</b> Affiches, kakémonos, roll-up.</li>
              </ul>
            </section>

            {/* 3. MISE EN PAGE PROFESSIONNELLE */}
            <section>
              <img
                src={IMAGES.mise}
                alt="Mise en page professionnelle"
                style={{
                  width: "100%",
                  height: 220,
                  objectFit: "cover",
                  borderRadius: 12,
                  marginBottom: "0.9rem",
                }}
              />
              <h3 style={{ color: "var(--brand-600)", marginBottom: ".35rem" }}>
                3. MISE EN PAGE PROFESSIONNELLE
              </h3>
              <p className="text-muted">
                Donnez une structure claire et une identité forte à vos documents.
              </p>
              <ul className="mt-2" style={{ paddingLeft: "1rem" }}>
                <li>📑 <b>Rapports & Mémoires :</b> Mise en page soignée et professionnelle.</li>
                <li>📊 <b>Présentations PowerPoint/Keynote :</b> Diaporamas élégants et percutants.</li>
                <li>📗 <b>Plaquettes Commerciales :</b> Création graphique multi-pages.</li>
                <li>🍽️ <b>Menus & Cartes :</b> Design professionnel pour restaurants et bars.</li>
              </ul>
            </section>
          </div>
        </div>
      )}
    </>
  );
}
