import { useState } from "react";

// ✅ MUST be inside src/assets
const images = import.meta.glob("../assets/hobbies/*.{JPG,jpg,jpeg,png}", {
  eager: true,
  import: "default",
});

function Hobbies() {
  const [selected, setSelected] = useState(null);

  const photos = Object.values(images);

  if (photos.length === 0) {
    console.warn("No hobby images found");
  }

  if (selected) {
    return (
      <section className="hobby-view">
        <button className="back-btn" onClick={() => setSelected(null)}>
          ← Back
        </button>
        <img src={selected} alt="Large view" />
      </section>
    );
  }

  return (
    <section className="py-5">
      <div className="container">
        <h2 className="fw-bold mb-3">Hobbies</h2>
        <p className="text-muted mb-4">
          Photography & Travelling
        </p>

        <div className="hobby-grid">
          {photos.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Hobby ${i}`}
              onClick={() => setSelected(img)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hobbies;
