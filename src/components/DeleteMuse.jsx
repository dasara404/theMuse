import { useEffect, useState } from "react";
import { getDocs, deleteDoc, doc } from "firebase/firestore";
import { museCollection } from "../firebase/firebase";
import { Link } from "react-router"; 

function DeleteMuses() {
  const [muses, setMuses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMuses() {
      const snapshot = await getDocs(museCollection);
      const data = snapshot.docs.map(d => ({
        id: d.id,
        ...d.data()
      }));
      setMuses(data);
      setLoading(false);
    }

    fetchMuses();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this masterpiece permanently?");
    if (!confirmed) return;

    // Delete the doc safely
    await deleteDoc(doc(museCollection.firestore, "muses", id));

    // Update local state
    setMuses(prev => prev.filter(m => m.id !== id));
  };

  if (loading) return <div className="loader">Loading Admin</div>;

  return (
    <div className="delete-muse-page">
      {/* ===== STICKY NAVBAR ===== */}
      <header className="navbar">
        <div className="logo">
          <p>The Muse</p>
        </div>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/addmuse">Add</Link>
        </nav>
      </header>

      {/* ===== MAIN CONTENT ===== */}
      <main className="admin-table">
        <h1>Delete Pieces</h1>

        {muses.length === 0 && (
          <p
            style={{
              margin: "3rem auto",
              textAlign: "center",
              fontStyle: "italic",
              color: "#7a5f4b"
            }}
          >
            You have no masterpieces to delete.
          </p>
        )}

        {muses.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Creator</th>
                <th>Year</th>
                <th>Slug</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {muses.map(muse => (
                <tr key={muse.id}>
                  <td>
                    <img
                      src={muse.images?.[0] || "placeholder.jpg"}
                      alt={muse.title || "Unknown"}
                      className="table-img"
                    />
                  </td>
                  <td>{muse.title || "Unknown"}</td>
                  <td>{muse.creator || "Unknown"}</td>
                  <td>{muse.details?.yearCreated || "Unknown"}</td>
                  <td>{muse.slug || "Unknown"}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(muse.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </main>
    </div>
  );
}

export default DeleteMuses;
