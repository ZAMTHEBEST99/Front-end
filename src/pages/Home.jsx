import NosOffresModal from "../components/NosOffresModal";

export default function Home() {
  return (
    <div className="page container">
      <header className="hero mb-5">
        <h1>🎟️ Event Manager — Frontend</h1>
        <p className="text-muted">Découvrez nos services premium !</p>
      </header>

      {/* Bouton Nos Offres */}
      <NosOffresModal />
    </div>
  );
}
