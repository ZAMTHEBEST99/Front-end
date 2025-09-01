// src/pages/ServicesComSN.jsx
import { useEffect } from "react";

export default function ServicesComSN() {
  // Titre de l'onglet
  useEffect(() => {
    document.title = "services_com_sn — Présentation";
  }, []);

  // Offres avec images
  const offres = [
    {
      id: 1,
      title: "PRESTATION PHOTO & VIDÉO",
      description:
        "Capturez l'attention de votre audience avec des contenus professionnels.",
      image: "/offres/photo-video.png",
      items: [
        "📸 Packshot Produit : Mise en valeur professionnelle de vos produits.",
        "👔 Photo Corporate : Portraits et photos d'équipe.",
        "🎬 Vidéo Institutionnelle : Présentez votre entreprise et vos valeurs.",
        "🎥 Reportage Événementiel : Couverture photo & vidéo complète.",
      ],
    },
    {
      id: 2,
      title: "CONCEPTION & IMPRESSION",
      description: "Des supports print percutants qui marquent les esprits.",
      image: "/offres/conception-impression.png",
      items: [
        "🖊️ Identité Visuelle : Création de logos et charte graphique.",
        "📇 Cartes de Visite : Conception et impression premium.",
        "📄 Flyers & Dépliants : Imprimés publicitaires percutants.",
        "📊 Grand Format : Affiches, kakémonos, roll-up.",
      ],
    },
    {
      id: 3,
      title: "MISE EN PAGE PROFESSIONNELLE",
      description:
        "Donnez une structure claire et une identité forte à vos documents.",
      image: "/offres/mise-en-page.png",
      items: [
        "📑 Rapports & Mémoires : Mise en page soignée et professionnelle.",
        "📊 Présentations (PowerPoint/Keynote) : Diaporamas élégants et percutants.",
        "📗 Plaquettes & Catalogues : Conception multi-pages.",
        "🍽️ Menus & Cartes : Design pour restaurants et bars.",
      ],
    },
  ];

  // Étapes de la méthode
  const steps = [
    { k: 1, t: "Découverte & Brief", d: "On clarifie vos objectifs, cibles et contraintes." },
    { k: 2, t: "Proposition Créative", d: "Moodboard, concepts et planning de production." },
    { k: 3, t: "Production / Design", d: "Tournage, shooting, création graphique & mise en page." },
    { k: 4, t: "Validation & Livraison", d: "Retours, corrections, exports web/print & livrables finaux." },
  ];

  return (
    <div className="page container">
      {/* HERO */}
      <section className="section" style={{ padding: "1.25rem" }}>
        <div className="grid grid-2 gap-4">
          {/* Texte de présentation */}
          <div>
            <h1
              className="text-lg font-semibold"
              style={{ fontSize: "1.6rem", marginBottom: ".25rem" }}
            >
              services_com_sn — Communication & Création
            </h1>
            <p className="text-muted">
              Nous aidons les marques et entreprises à raconter leur histoire avec des contenus
              impactants et des supports visuels professionnels (photo, vidéo, print, mise en page).
            </p>

            {/* Boutons d'action */}
            <div className="actions mt-3">
              <a
                className="btn"
                href="mailto:contact@services-com.sn?subject=Demande%20d'informations"
              >
                ✉️ Nous contacter
              </a>
              <a
                className="btn-ghost"
                href="https://wa.me/221770000000?text=Bonjour%20services_com_sn%2C%20je%20souhaite%20en%20savoir%20plus."
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Logo intégré */}
          <div
            className="card"
            style={{ overflow: "hidden", borderRadius: "12px" }}
          >
            <img
              src="/services/logo.png"
              alt="services_com_sn"
              style={{
                width: "100%",
                height: "260px",
                objectFit: "contain",
                padding: "1rem",
              }}
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          </div>
        </div>
      </section>

      {/* OFFRES */}
      <section className="section">
        <h2 className="font-semibold" style={{ marginBottom: ".75rem" }}>
          Nos Offres
        </h2>
        <div className="cards">
          {offres.map((o) => (
            <article
              key={o.id}
              className="card card--hover"
              style={{ padding: "1rem" }}
            >
              <img
                src={o.image}
                alt={o.title}
                loading="lazy"
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  marginBottom: "1rem",
                }}
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
              <h3
                style={{ color: "var(--brand-600)", marginBottom: ".35rem" }}
              >
                {o.title}
              </h3>
              <p className="text-muted">{o.description}</p>
              <ul
                style={{
                  marginTop: ".8rem",
                  paddingLeft: "1.1rem",
                  lineHeight: 1.5,
                }}
              >
                {o.items.map((it, i) => (
                  <li key={i} style={{ marginBottom: ".35rem" }}>
                    {it}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="section">
        <h2 className="font-semibold" style={{ marginBottom: ".75rem" }}>
          Notre méthode
        </h2>
        <div
          className="grid grid-4 gap-4"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,minmax(0,1fr))",
          }}
        >
          {steps.map((s) => (
            <div key={s.k} className="card" style={{ padding: "1rem" }}>
              <div
                className="badge"
                style={{
                  display: "inline-block",
                  marginBottom: ".5rem",
                }}
              >
                Étape {s.k}
              </div>
              <div className="font-semibold">{s.t}</div>
              <div className="text-muted">{s.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="grid grid-2 gap-4">
          <div>
            <h2
              className="font-semibold"
              style={{ marginBottom: ".35rem" }}
            >
              Parlons de votre projet
            </h2>
            <p className="text-muted">
              Un besoin précis ? Un accompagnement global ? Nous revenons
              vers vous sous 24h ouvrées.
            </p>
          </div>
          <div className="actions" style={{ justifyContent: "flex-end" }}>
            <a
              className="btn"
              href="mailto:contact@services-com.sn?subject=Brief%20projet"
            >
              ✉️ Envoyer un brief
            </a>
            <a
              className="btn-ghost"
              href="https://wa.me/221770000000"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
