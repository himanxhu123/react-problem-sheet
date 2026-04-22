import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

// Using environment variable as required by Question 6
const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: "", body: "" });
  const [editId, setEditId] = useState(null);

  // READ (GET)
  const fetchPosts = async () => {
    try {
      const res = await axios.get(API_URL);
      setPosts(res.data.slice(0, 10)); // limit data
      setLoading(false);
    } catch (error) {
      console.error("Fetch error:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // CREATE (POST)
  const handleCreate = async () => {
    if (!form.title || !form.body) return alert("Please fill in all fields");
    try {
      const res = await axios.post(API_URL, form);
      // Manually adding ID since JSONPlaceholder doesn't persist
      setPosts([{ ...res.data, id: Date.now() }, ...posts]);
      setForm({ title: "", body: "" });
    } catch (error) {
      console.error("Create error:", error);
    }
  };

  // UPDATE (PUT)
  const handleUpdate = async () => {
    try {
      const res = await axios.put(`${API_URL}/${editId}`, form);
      setPosts(posts.map((p) => (p.id === editId ? { ...res.data, id: editId } : p)));
      setEditId(null);
      setForm({ title: "", body: "" });
    } catch (error) {
      console.error("Update error:", error);
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setPosts(posts.filter((p) => p.id !== id));
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  // EDIT
  const handleEdit = (post) => {
    setForm({ title: post.title, body: post.body });
    setEditId(post.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="container">
      <h1 className="title">Deployed CRUD Application</h1>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2rem' }}>
        Question 6: Environment Variables & Deployment Ready
      </p>

      {/* FORM */}
      <div className="form">
        <h2 style={{ marginBottom: '0.5rem', fontSize: '1.2rem' }}>
          {editId ? "Update Existing Post" : "Create New Post"}
        </h2>
        <input
          type="text"
          placeholder="Enter title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <textarea
          placeholder="Enter body"
          value={form.body}
          onChange={(e) => setForm({ ...form, body: e.target.value })}
        ></textarea>

        {editId ? (
          <div className="btn-group">
            <button onClick={handleUpdate} className="update-btn">
              Update Post
            </button>
            <button onClick={() => { setEditId(null); setForm({ title: "", body: "" }); }} className="edit-btn">
              Cancel
            </button>
          </div>
        ) : (
          <button onClick={handleCreate} className="create-btn">
            Create Post
          </button>
        )}
      </div>

      {/* DATA */}
      {loading ? (
        <div className="loader">
          <div className="spinner"></div>
          <p>Loading posts from API...</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Body</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id}>
                  <td>{post.id}</td>
                  <td style={{ fontWeight: 600, color: 'var(--text)' }}>{post.title}</td>
                  <td>{post.body.substring(0, 100)}...</td>
                  <td style={{ minWidth: '180px' }}>
                    <button className="edit-btn" onClick={() => handleEdit(post)}>
                      Edit
                    </button>
                    <button className="delete-btn" onClick={() => handleDelete(post.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;