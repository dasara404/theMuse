import { useState } from "react";
import { addDoc, serverTimestamp } from "firebase/firestore";
import { museCollection } from "../firebase/firebase";
import { Link } from "react-router"; 

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

function AddMuse() {
  const [form, setForm] = useState({
    title: "",
    creator: "",
    origin: "",
    image: "",
    description: "",
    medium: "",
    material: "",
    palette: "",
    yearCreated: ""
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();

    const muse = {
      slug: slugify(form.title),
      title: form.title,
      creator: form.creator,
      origin: form.origin,
      images: [form.image],
      description: form.description,
      details: {
        medium: form.medium,
        material: form.material,
        palette: form.palette,
        yearCreated: form.yearCreated
      },
      createdAt: serverTimestamp()
    };

    await addDoc(museCollection, muse);
    alert("Muse added ✨");
  };

  return (
    <>
      {/* ===== NAVBAR ===== */}
      <header className="navbar">
        <div className="logo">
          <p>The Muse</p>
        </div>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/admin/delete-muses">Delete</Link>
        </nav>
      </header>

      <div className="add-muse">
        <h1>Add Muse</h1>

        <form onSubmit={handleSubmit}>
          <input name="title" placeholder="Title" onChange={handleChange} />
          <input name="creator" placeholder="Creator" onChange={handleChange} />
          <input name="origin" placeholder="Studio / Origin" onChange={handleChange} />
          <input name="image" placeholder="Image URL" onChange={handleChange} />

          <textarea
            name="description"
            placeholder="Description"
            onChange={handleChange}
          />

          <input name="medium" placeholder="Medium (Acrylic, Oil, Digital…)" onChange={handleChange} />
          <input name="material" placeholder="Material" onChange={handleChange} />
          <input name="palette" placeholder="Color / Palette" onChange={handleChange} />
          <input name="yearCreated" placeholder="Year Created" onChange={handleChange} />

          <button>Add Muse</button>
        </form>
      </div>
    </>
  );
}

export default AddMuse;
