// src/pages/NosOffres.jsx
import { useCart } from "../context/useCart";

export default function NosOffres() {
  const offres = [
    {
      id: 1,
      title: "PRESTATION PHOTO & VIDÉO",
      description:
        "Capturez l'attention de votre audience avec des contenus professionnels.",
      image: "/offres/photo-video.png",
      catalog: [
        { sku: "photo-packshot", title: "Packshot Produit", priceXof: 25000 },
        { sku: "photo-corporate", title: "Photo Corporate", priceXof: 30000 },
        { sku: "video-institutionnelle", title: "Vidéo Institutionnelle", priceXof: 120000 },
        { sku: "reportage-evenementiel", title: "Reportage Événementiel", priceXof: 80000 },
      ],
      items: [
        "📸 Packshot Produit : Mise en valeur professionnelle de vos produits.",
        "👔 Photo Corporate : Portraits et photos d'équipe.",
        "🎬 Vidéo Institutionnelle : Court-métrage pour présenter votre entreprise.",
        "🎥 Reportage Événementiel : Couverture photo & vidéo complète.",
      ],
    },
    {
      id: 2,
      title: "CONCEPTION & IMPRESSION",
      description: "Des supports print percutants qui marquent les esprits.",
      image: "/offres/conception-impression.png",
      catalog: [
        { sku: "identite-visuelle", title: "Identité Visuelle", priceXof: 90000 },
        { sku: "cartes-visite", title: "Cartes de Visite (100 ex.)", priceXof: 15000 },
        { sku: "flyers-depliants", title: "Flyers & Dépliants", priceXof: 20000 },
        { sku: "grand-format", title: "Support Grand Format", priceXof: 45000 },
      ],
      items: [
        "🖊️ Identité Visuelle : Création de logos et charte graphique.",
        "📇 Cartes de Visite : Conception et impression premium.",
        "📄 Flyers & Dépliants : Imprimés publicitaires percutants.",
        "📊 Supports Grand Format : Affiches, kakémonos, roll-up.",
      ],
    },
    {
      id: 3,
      title: "MISE EN PAGE PROFESSIONNELLE",
      description:
        "Donnez une structure claire et une identité forte à vos documents.",
      image: "/offres/mise-en-page.png",
      catalog: [
        { sku: "rapports-memoires", title: "Rapports & Mémoires", priceXof: 60000 },
        { sku: "presentations", title: "Présentations (PPT/Keynote)", priceXof: 35000 },
        { sku: "plaquettes-catalogues", title: "Plaquettes & Catalogues", priceXof: 70000 },
        { sku: "menus-cartes", title: "Menus & Cartes", priceXof: 25000 },
      ],
      items: [
        "📑 Rapports & Mémoires : Mise en page soignée et professionnelle.",
        "📊 Présentations PowerPoint/Keynote : Diaporamas élégants et percutants.",
        "📗 Plaquettes Commerciales : Création graphique multi-pages.",
        "🍽️ Menus & Cartes : Design professionnel pour restaurants et bars.",
      ],
    },
  ];

  return (
    <div className="page container">
      <header className="hero mb-5">
        <h1>🎁 Nos Offres</h1>
        <p className="text-muted">Choisissez un service, ajoutez au panier, puis réservez.</p>
      </header>

      <div className="cards">
        {offres.map((o) => (
          <ServiceCard key={o.id} {...o} />
        ))}
      </div>
    </div>
  );
}

function ServiceCard({ image, title, description, items, catalog }) {
  const { addItem } = useCart();

  return (
    <article className="card card--hover" style={{ padding: "1rem" }}>
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="card__img"
        onError={(e) => (e.currentTarget.style.display = "none")}
      />
      <h2 style={{ color: "var(--brand-600)", marginBottom: ".35rem" }}>{title}</h2>
      <p className="text-muted">{description}</p>

      {/* produits “commandables” */}
      <div className="mt-3" style={{ display: "grid", gap: ".6rem" }}>
        {catalog.map((p) => (
          <div key={p.sku} className="card" style={{ padding: ".6rem" }}>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">{p.title}</div>
                <div className="text-sm text-muted">{Number(p.priceXof).toLocaleString()} XOF</div>
              </div>
              <div className="actions">
                <button className="btn" onClick={() => addItem({ ...p, category: title }, 1)}>
                  Ajouter
                </button>
                <a
                  className="btn-ghost"
                  href="/checkout"
                  onClick={(e) => {
                    e.preventDefault();
                    addItem({ ...p, category: title }, 1);
                    window.location.href = "/checkout";
                  }}
                >
                  Réserver
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* rappel du descriptif */}
      <ul style={{ marginTop: ".8rem", paddingLeft: "1.1rem", lineHeight: 1.5 }}>
        {items.map((it, i) => (
          <li key={i} style={{ marginBottom: ".35rem" }}>{it}</li>
        ))}
      </ul>
    </article>
  );
}
