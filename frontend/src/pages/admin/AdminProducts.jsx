import { useState, useEffect } from "react";
import { API_ORIGIN } from "../../api/config";
import axios from "../../api/axiosInstance";
import toast from "react-hot-toast";
import { FiPlus, FiEdit2, FiTrash2, FiX } from "react-icons/fi";

const API_URL = API_ORIGIN;
const EMPTY = {
  name: "",
  description: "",
  price: "",
  category: "",
  stock: "",
  badge: "",
  weight: "100ml",
  images: [],
  isFeatured: false,
  benefits: "",
  usage: "",
  ingredients: "",
};

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    document.title = "Manage Products — Admin";
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    const [p, c] = await Promise.all([
      axios.get("/products?limit=100"),
      axios.get("/categories"),
    ]);
    setProducts(p.data.products || []);
    setCategories(c.data || []);
    setLoading(false);
  };

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY);
    setImageUrl("");
    setModal(true);
  };
  const openEdit = (p) => {
    setEditing(p._id);
    setForm({
      ...p,
      category: p.category?._id || p.category,
      benefits: p.benefits?.join("\n") || "",
    });
    setImageUrl(p.images?.[0] || "");
    setModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        benefits: form.benefits
          ? form.benefits.split("\n").filter(Boolean)
          : [],
        images: imageUrl ? [imageUrl] : form.images || [],
      };
      if (editing) {
        await axios.put(`/products/${editing}`, payload);
        toast.success("Product updated!");
      } else {
        await axios.post("/products", payload);
        toast.success("Product created!");
      }
      setModal(false);
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error saving product");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    try {
      await axios.delete(`/products/${id}`);
      toast.success("Deleted");
      fetchAll();
    } catch {
      toast.error("Failed to delete");
    }
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("image", file);
    try {
      const { data } = await axios.post("/products/upload/image", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setImageUrl(data.imageUrl);
      toast.success("Image uploaded!");
    } catch {
      toast.error("Upload failed");
    }
  };

  return (
    <div>
      <div
        className="admin-header"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <h1>Products</h1>
          <p style={{ color: "var(--text-light)", fontSize: "0.9rem" }}>
            {products.length} products total
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={openCreate}
          id="add-product-btn"
        >
          <FiPlus size={16} /> Add Product
        </button>
      </div>

      {loading ? (
        <div className="loader-wrap">
          <div className="loader" />
        </div>
      ) : (
        <div className="data-table">
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Badge</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => {
                const imgSrc = p.images?.[0]
                  ? p.images[0].startsWith("http")
                    ? p.images[0]
                    : `${API_URL}${p.images[0]}`
                  : "https://placehold.co/48x48/d8f3dc/1b4332?text=🌿";
                return (
                  <tr key={p._id}>
                    <td>
                      <img
                        src={imgSrc}
                        alt={p.name}
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: "var(--radius-sm)",
                          objectFit: "cover",
                        }}
                        onError={(e) => {
                          e.target.src =
                            "https://placehold.co/48x48/d8f3dc/1b4332?text=🌿";
                        }}
                      />
                    </td>
                    <td style={{ fontWeight: 600, maxWidth: 200 }}>{p.name}</td>
                    <td>{p.category?.name || "—"}</td>
                    <td>Rs. {p.price?.toLocaleString()}</td>
                    <td>
                      <span
                        style={{
                          color: p.stock > 0 ? "var(--primary)" : "#e63946",
                          fontWeight: 600,
                        }}
                      >
                        {p.stock}
                      </span>
                    </td>
                    <td>
                      {p.badge ? (
                        <span
                          className={`product-badge ${p.badge === "Best Seller" ? "best-seller" : "new"}`}
                        >
                          {p.badge}
                        </span>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: "0.4rem" }}>
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() => openEdit(p)}
                        >
                          <FiEdit2 size={13} /> Edit
                        </button>
                        <button
                          className="btn btn-sm"
                          style={{
                            background: "#f8d7da",
                            color: "#721c24",
                            border: "none",
                          }}
                          onClick={() => handleDelete(p._id, p.name)}
                        >
                          <FiTrash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {modal && (
        <div
          className="modal-overlay"
          onClick={(e) => e.target === e.currentTarget && setModal(false)}
        >
          <div className="modal">
            <div className="modal-header">
              <h3 style={{ fontSize: "1.1rem" }}>
                {editing ? "Edit Product" : "Add New Product"}
              </h3>
              <button onClick={() => setModal(false)} className="nav-icon-btn">
                <FiX size={16} />
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div
                className="modal-body"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                }}
              >
                {[
                  ["name", "Product Name", "text", "span 2"],
                  ["description", "Description", "text", "span 2"],
                  ["price", "Price (Rs.)", "number", "span 1"],
                  ["stock", "Stock", "number", "span 1"],
                  ["weight", "Weight/Size", "text", "span 1"],
                ].map(([key, label, type, col]) => (
                  <div
                    key={key}
                    className="form-group"
                    style={{ gridColumn: col }}
                  >
                    <label className="form-label">{label}</label>
                    {key === "description" ? (
                      <textarea
                        className="form-input"
                        rows={3}
                        value={form[key]}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, [key]: e.target.value }))
                        }
                        placeholder={label}
                        style={{ resize: "vertical" }}
                        required
                      />
                    ) : (
                      <input
                        type={type}
                        className="form-input"
                        value={form[key]}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, [key]: e.target.value }))
                        }
                        placeholder={label}
                        required={!["weight"].includes(key)}
                      />
                    )}
                  </div>
                ))}
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select
                    className="form-input sort-select"
                    value={form.category}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, category: e.target.value }))
                    }
                    required
                  >
                    <option value="">Select category</option>
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Badge</label>
                  <select
                    className="form-input sort-select"
                    value={form.badge}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, badge: e.target.value }))
                    }
                  >
                    <option value="">None</option>
                    <option value="Best Seller">Best Seller</option>
                    <option value="New">New</option>
                    <option value="Sale">Sale</option>
                  </select>
                </div>
                <div className="form-group" style={{ gridColumn: "span 2" }}>
                  <label className="form-label">Benefits (one per line)</label>
                  <textarea
                    className="form-input"
                    rows={3}
                    value={form.benefits}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, benefits: e.target.value }))
                    }
                    placeholder="Boosts immunity&#10;Anti-inflammatory"
                    style={{ resize: "vertical" }}
                  />
                </div>
                <div className="form-group" style={{ gridColumn: "span 2" }}>
                  <label className="form-label">How to Use</label>
                  <input
                    type="text"
                    className="form-input"
                    value={form.usage}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, usage: e.target.value }))
                    }
                    placeholder="Take 1 tsp daily..."
                  />
                </div>
                <div className="form-group" style={{ gridColumn: "span 2" }}>
                  <label className="form-label">
                    Product Image URL or Upload
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://... or upload below"
                    style={{ marginBottom: "0.5rem" }}
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUpload}
                    style={{ fontSize: "0.85rem" }}
                  />
                  {imageUrl && (
                    <img
                      src={
                        imageUrl.startsWith("http")
                          ? imageUrl
                          : `${API_URL}${imageUrl}`
                      }
                      alt="preview"
                      style={{
                        width: 80,
                        height: 80,
                        objectFit: "cover",
                        borderRadius: "var(--radius-sm)",
                        marginTop: "0.5rem",
                      }}
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                  )}
                </div>
                <div
                  className="form-group"
                  style={{
                    gridColumn: "span 2",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                  }}
                >
                  <input
                    type="checkbox"
                    id="featured"
                    checked={form.isFeatured}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, isFeatured: e.target.checked }))
                    }
                    style={{
                      width: 18,
                      height: 18,
                      accentColor: "var(--primary)",
                    }}
                  />
                  <label
                    htmlFor="featured"
                    style={{ fontWeight: 600, cursor: "pointer" }}
                  >
                    Featured Product (show on homepage)
                  </label>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editing
                      ? "Update Product"
                      : "Add Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
