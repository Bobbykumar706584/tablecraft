const heroImage = "https://cdn.no-ga.com/0129d6c4-ba11-42c8-9750-471f874896df?f=webp&q=80&w=1920";

export default function PlateArtwork() {
  return (
    <div className="hero-photo-wrap">
      <div className="hero-photo-frame">
        <img
          src={heroImage}
          alt="Overhead arrangement of ceramic plates and polished stainless-steel cutlery on a warm tabletop"
          className="hero-photo"
          fetchPriority="high"
        />
      </div>
      <div className="photo-note">
        <span className="photo-note-dot" />
        <span>Designed for hospitality</span>
      </div>
      <div className="photo-index">TABLEWARE / 01</div>
    </div>
  );
}
