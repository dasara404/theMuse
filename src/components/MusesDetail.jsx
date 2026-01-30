import { useParams, Link } from "react-router";
import { useEffect, useState } from "react";
import { getDocs, query, where } from "firebase/firestore";
import { museCollection } from "../firebase/firebase";

function MuseDetails() {
  const { slug } = useParams();
  const [muse, setMuse] = useState(null);

  useEffect(() => {
    async function fetchMuse() {
      const q = query(museCollection, where("slug", "==", slug));
      const snapshot = await getDocs(q);
      setMuse(snapshot.docs[0]?.data() || null);
    }

    fetchMuse();
  }, [slug]);

  if (!muse) return <div className="loader">Loading</div>;

  return (
    <main className="muse-page">
      <Link className="back" to="/">← Back</Link>

      <div className="image-wrapper">
        <img src={muse.images?.[0] || "placeholder.jpg"} alt={muse.title || "Unknown"} />
      </div>

      <section className="muse-details">
        <h1>{muse.title || "Unknown"}</h1>
        <p className="description">{muse.description || "No description available."}</p>

        <ul>
          <li><strong>Creator:</strong>{muse.creator || "Unknown"} </li>
          <li><strong>Medium:</strong> {muse.details?.medium || "Unknown"}</li>
          <li><strong>Material:</strong> {muse.details?.material || "Unknown"}</li>
          <li><strong>Palette:</strong> {muse.details?.palette || "Unknown"}</li>
          <li><strong>Year Created:</strong> {muse.details?.yearCreated || "Unknown"}</li>
        </ul>
      </section>
    </main>
  );
}

export default MuseDetails;
