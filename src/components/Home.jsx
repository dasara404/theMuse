import { getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { museCollection } from "../firebase/firebase";
import { Link } from "react-router"; 
import muze1 from "../assets/muze1.png";


function HomePage() {
  const [muses, setMuses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMuses() {
      try {
        const snapshot = await getDocs(museCollection);
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setMuses(data);
      } finally {
        setLoading(false);
      }
    }

    fetchMuses();
  }, []);

  if (loading) return <div className="loader">Loading Collection</div>;

  return (
    <>
      <nav className="navbar">
        <div className="logo">The Muse</div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/addmuse">Add</Link>
          <Link to="/admin/delete-muses">Delete</Link>
        </div>
      </nav>

      <main className="app">
        <header className="hero">
          <img src={muze1} alt="The Muse hero" />
          <h1>The Muse</h1>
          <p>Where the brushstrokes of the past meet the pixels of the future.</p>
        </header>

        <Link to={"/addmuse"}>Add Muse</Link>
        <Link to={"/admin/delete-muses"}>Delete Muse</Link>

        <section className="muse-grid">
          {muses.map(muse => (
            <Link
              to={`/muses/${muse.slug}`}
              className="muse-card"
              key={muse.id}
            >
              <div className="image-wrapper">
                <img src={muse.images?.[0] || "placeholder.jpg"} alt={muse.title} />
              </div>

              <div className="muse-info">
                <h2>{muse.title}</h2>

                <div className="footer">
                  <span>{muse.creator}</span>
                  <span className="cta">View Piece</span>
                </div>

              </div>
            </Link>
          ))}
        </section>
      </main>


      <footer className="site-footer">
        <p>© 2026 The Muse. All rights reserved.</p>
        <p>Celebrating the beauty of art, past and present ✨</p>
      </footer>
    </>
  );
}

export default HomePage;
