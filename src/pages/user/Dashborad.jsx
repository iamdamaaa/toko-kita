import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import DefaultImage from "../../assets/DefaultImage.svg";

const STORAGE_KEY = "umkm_market_products";
const ADMIN_USERNAMES = ["johnd"];

const INITIAL_PRODUCT_FORM = {
  title: "",
  price: "",
  description: "",
  category: "electronics",
  image: "",
};

const DEFAULT_PRODUCT_IMG = DefaultImage;
const resolveProductImage = (imageUrl) => {
  if (typeof imageUrl !== "string") return DEFAULT_PRODUCT_IMG;
  const trimmed = imageUrl.trim();
  if (!trimmed) return DEFAULT_PRODUCT_IMG;
  return trimmed;
};

function Dashboard() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [fetchError, setFetchError] = useState("");

  const [formData, setFormData] = useState(INITIAL_PRODUCT_FORM);
  const [editingId, setEditingId] = useState(null); // State untuk mode Edit
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [pendingDeleteProduct, setPendingDeleteProduct] = useState(null);
  const [submitStatus, setSubmitStatus] = useState({ type: "", message: "" });

  // Ambil data sesi dari localStorage
  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username") || "User";
  const role = localStorage.getItem("role") || "user";

  // Verifikasi ketat: Harus punya token, role 'admin', dan username terdaftar sebagai admin
  const isAdmin =
    Boolean(token) &&
    role === "admin" &&
    ADMIN_USERNAMES.includes(username.trim().toLowerCase());

  // ACTION GUARD: Fungsi penjaga di level eksekusi logic
  const guardAdminAction = (actionName = "melakukan perubahan data") => {
    const currentToken = localStorage.getItem("token");
    const currentUser = (localStorage.getItem("username") || "").trim().toLowerCase();
    const currentRole = localStorage.getItem("role");

    const validAdmin =
      Boolean(currentToken) &&
      currentRole === "admin" &&
      ADMIN_USERNAMES.includes(currentUser);

    if (!validAdmin) {
      setSubmitStatus({
        type: "error",
        message: `AKSES DITOLAK (403): Akun "${username}" tidak memiliki izin untuk ${actionName}.`,
      });
      return false;
    }
    return true;
  };

  const saveProductsToStorage = (nextProducts) => {
    setProducts(nextProducts);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProducts));
  };

  // 1. Load produk (semua role yang login bisa melihat katalog)
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setIsLoadingProducts(true);
        setFetchError("");

        const savedProducts = localStorage.getItem(STORAGE_KEY);
        if (savedProducts) {
          const parsed = JSON.parse(savedProducts);
          if (Array.isArray(parsed)) {
            setProducts(parsed);
            setIsLoadingProducts(false);
            return;
          }
        }

        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) throw new Error("Gagal mengambil daftar produk");
        const data = await response.json();
        const validData = Array.isArray(data) ? data : [];
        saveProductsToStorage(validData);
      } catch (err) {
        setFetchError(err.message);
      } finally {
        setIsLoadingProducts(false);
      }
    };

    loadProducts();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Masuk ke mode Edit (dilindungi Action Guard)
  const handleStartEdit = (product) => {
    if (!guardAdminAction("mengedit produk")) return;

    setSubmitStatus({ type: "", message: "" });
    setEditingId(product.id);
    setFormData({
      title: product.title || "",
      price: String(product.price || ""),
      description: product.description || "",
      category: product.category || "electronics",
      image: product.image || "",
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(INITIAL_PRODUCT_FORM);
    setSubmitStatus({ type: "", message: "" });
  };

  // 2. Tambah Produk Baru (POST) ATAU Update Produk (PUT)
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    setSubmitStatus({ type: "", message: "" });

    // ACTION GUARD: Blokir jika bukan admin
    const actionLabel = editingId ? "memperbarui produk" : "menambahkan produk";
    if (!guardAdminAction(actionLabel)) return;

    if (!formData.title.trim() || !formData.price) {
      setSubmitStatus({
        type: "error",
        message: "Judul produk dan harga wajib diisi!",
      });
      return;
    }

    const productPayload = {
      title: formData.title.trim(),
      price: parseFloat(formData.price),
      description: formData.description.trim() || "Produk UMKM unggulan.",
      image: resolveProductImage(formData.image),
      category: formData.category,
    };

    try {
      setIsSubmitting(true);

      if (editingId) {
        // PROSES UPDATE (PUT)
        const response = await fetch(`https://fakestoreapi.com/products/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(productPayload),
        });

        if (!response.ok) throw new Error("Gagal memperbarui produk ke API");

        const updatedProducts = products.map((item) =>
          item.id === editingId ? { ...item, ...productPayload, id: editingId } : item
        );

        saveProductsToStorage(updatedProducts);
        setEditingId(null);
        setFormData(INITIAL_PRODUCT_FORM);
        setSubmitStatus({
          type: "success",
          message: `Produk "${productPayload.title}" berhasil diperbarui!`,
        });
      } else {
        // PROSES TAMBAH BARU (POST)
        const response = await fetch("https://fakestoreapi.com/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(productPayload),
        });

        if (!response.ok) throw new Error("Gagal menambahkan produk ke API");

        const createdProduct = await response.json();
        const productWithUniqueId = {
          ...productPayload,
          ...createdProduct,
          id: Date.now(),
        };

        const updatedProducts = [productWithUniqueId, ...products];
        saveProductsToStorage(updatedProducts);

        setFormData(INITIAL_PRODUCT_FORM);
        setSubmitStatus({
          type: "success",
          message: `Produk "${productWithUniqueId.title}" berhasil ditambahkan!`,
        });
      }
    } catch (err) {
      setSubmitStatus({
        type: "error",
        message: err.message || "Terjadi kesalahan saat menyimpan produk.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // 3. Delete Guard Modal Escape listener
  useEffect(() => {
    if (!pendingDeleteProduct) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !deletingId) {
        setPendingDeleteProduct(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [pendingDeleteProduct, deletingId]);

  const handleOpenDeleteModal = (item) => {
    // ACTION GUARD sebelum membuka modal hapus
    if (!guardAdminAction("menghapus produk")) return;
    setPendingDeleteProduct(item);
  };

  const handleDeleteProduct = async (productId, productTitle) => {
    // ACTION GUARD di level eksekusi hapus
    if (!guardAdminAction("menghapus produk")) return;

    setSubmitStatus({ type: "", message: "" });
    try {
      setDeletingId(productId);

      await fetch(`https://fakestoreapi.com/products/${productId}`, {
        method: "DELETE",
      });

      const filteredProducts = products.filter((item) => item.id !== productId);
      saveProductsToStorage(filteredProducts);

      // Jika produk yang dihapus sedang diedit, reset form edit
      if (editingId === productId) {
        setEditingId(null);
        setFormData(INITIAL_PRODUCT_FORM);
      }

      setSubmitStatus({
        type: "success",
        message: `Produk "${productTitle}" berhasil dihapus!`,
      });
    } catch (err) {
      setSubmitStatus({
        type: "error",
        message: err.message || "Gagal menghapus produk.",
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!pendingDeleteProduct || deletingId) return;
    const { id, title } = pendingDeleteProduct;
    setPendingDeleteProduct(null);
    await handleDeleteProduct(id, title);
  };

  // Reset katalog ke data asli dari API (dilindungi Action Guard)
  const handleResetCatalog = async () => {
    if (!guardAdminAction("mereset data katalog")) return;

    try {
      setIsLoadingProducts(true);
      localStorage.removeItem(STORAGE_KEY);
      const response = await fetch("https://fakestoreapi.com/products");
      if (!response.ok) throw new Error("Gagal mereset katalog produk");
      const data = await response.json();
      const validData = Array.isArray(data) ? data : [];
      saveProductsToStorage(validData);
      setEditingId(null);
      setFormData(INITIAL_PRODUCT_FORM);
      setSubmitStatus({
        type: "success",
        message: "Katalog berhasil direset ke data awal API.",
      });
    } catch (err) {
      setSubmitStatus({
        type: "error",
        message: err.message || "Gagal mereset katalog.",
      });
    } finally {
      setIsLoadingProducts(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("role"); // Bersihkan role saat logout
    navigate("/umkm-market/login", { replace: true });
  };

  return (
    <div
      style={{
        "--bg-cream": "#EFE8DD",
        "--text-charcoal": "#303841",
        "--accent-orange": "#FF5722",
        "--accent-teal": "#76ABAE",
        "--accent-mustard": "#E5A93B",
        "--accent-rust": "#A63D2F",
        "--font-h": "'Syne', sans-serif",
        "--font-body": "'Space Grotesk', sans-serif",
        backgroundColor: "var(--bg-cream)",
        color: "var(--text-charcoal)",
        fontFamily: "var(--font-body)",
      }}
      className="min-h-screen w-full px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Top Retro Header Bar */}
        <header
          style={{
            backgroundColor: "var(--accent-mustard)",
            borderColor: "var(--text-charcoal)",
            boxShadow: "6px 6px 0px var(--text-charcoal)",
          }}
          className="flex flex-col justify-between gap-4 border-2 p-4 sm:flex-row sm:items-center"
        >
          <div>
            <div className="flex items-center gap-2">
              <span
                style={{
                  backgroundColor: "var(--text-charcoal)",
                  color: "var(--bg-cream)",
                }}
                className="inline-block px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase"
              >
                DASHBOARD // OS_90
              </span>
              <span
                style={{
                  backgroundColor: isAdmin ? "var(--accent-orange)" : "var(--accent-teal)",
                  color: isAdmin ? "var(--bg-cream)" : "var(--text-charcoal)",
                  borderColor: "var(--text-charcoal)",
                }}
                className="inline-block border px-2 py-0.5 text-[10px] font-extrabold tracking-widest uppercase"
              >
                {isAdmin ? "ROLE: ADMIN (FULL ACCESS)" : "ROLE: USER (VIEW ONLY)"}
              </span>
            </div>
            <h1
              style={{ fontFamily: "var(--font-h)" }}
              className="mt-1 text-xl font-extrabold uppercase sm:text-2xl"
            >
              Halo, {username}!
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => navigate("/umkmMarket")}
              style={{
                backgroundColor: "var(--bg-cream)",
                borderColor: "var(--text-charcoal)",
                boxShadow: "3px 3px 0px var(--text-charcoal)",
              }}
              className="cursor-pointer border-2 px-3 py-1.5 text-xs font-extrabold uppercase hover:bg-[#76ABAE]"
            >
              Lihat Market
            </button>

            {/* PERMISSION UI: Tombol Reset Data hanya muncul untuk Admin */}
            {isAdmin && (
              <button
                type="button"
                onClick={handleResetCatalog}
                style={{
                  backgroundColor: "var(--bg-cream)",
                  borderColor: "var(--text-charcoal)",
                  boxShadow: "3px 3px 0px var(--text-charcoal)",
                }}
                className="cursor-pointer border-2 px-3 py-1.5 text-xs font-extrabold uppercase hover:bg-[#E5A93B]"
              >
                Reset Data
              </button>
            )}

            <button
              type="button"
              onClick={handleLogout}
              style={{
                backgroundColor: "var(--accent-rust)",
                color: "var(--bg-cream)",
                borderColor: "var(--text-charcoal)",
                boxShadow: "3px 3px 0px var(--text-charcoal)",
              }}
              className="cursor-pointer border-2 px-3 py-1.5 text-xs font-extrabold uppercase hover:opacity-90"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Banner Notifikasi Status Global (termasuk jika Action Guard memblokir akses) */}
        {submitStatus.message && (
          <div
            style={{
              backgroundColor:
                submitStatus.type === "success"
                  ? "var(--accent-teal)"
                  : "var(--accent-rust)",
              color:
                submitStatus.type === "success"
                  ? "var(--text-charcoal)"
                  : "var(--bg-cream)",
              borderColor: "var(--text-charcoal)",
              boxShadow: "4px 4px 0px var(--text-charcoal)",
            }}
            className="border-2 p-3 text-xs font-extrabold uppercase"
          >
            {submitStatus.message}
          </div>
        )}

        {/* Grid Utama: Form (Kiri) & Daftar Produk (Kanan) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Kolom Kiri: Form Tambah/Edit (Khusus Admin) atau Info Read-Only (User Biasa) */}
          <section className="lg:col-span-5">
            <div
              style={{
                backgroundColor: "#F7F2E9",
                borderColor: "var(--text-charcoal)",
                boxShadow: "6px 6px 0px var(--text-charcoal)",
              }}
              className="border-2 p-5 sm:p-6"
            >
              {isAdmin ? (
                <>
                  <div className="mb-4 flex items-center justify-between border-b-2 border-dashed border-[#303841] pb-2">
                    <h2
                      style={{ fontFamily: "var(--font-h)" }}
                      className="text-lg font-extrabold uppercase"
                    >
                      {editingId ? "✎ Edit Produk" : "+ Tambah Produk Baru"}
                    </h2>
                    {editingId && (
                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        className="cursor-pointer bg-[#303841] px-2 py-0.5 text-[10px] font-bold text-[#EFE8DD] uppercase"
                      >
                        Batal Edit
                      </button>
                    )}
                  </div>

                  <form onSubmit={handleSaveProduct} className="space-y-4">
                    <div>
                      <label className="mb-1 block text-xs font-bold uppercase">
                        Nama Produk (Title) *
                      </label>
                      <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Contoh: Kopi Robusta Semarang"
                        style={{
                          backgroundColor: "var(--bg-cream)",
                          borderColor: "var(--text-charcoal)",
                          boxShadow: "3px 3px 0px var(--text-charcoal)",
                        }}
                        className="w-full border-2 px-3 py-2 text-sm font-medium focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="mb-1 block text-xs font-bold uppercase">
                          Harga ($) *
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          name="price"
                          value={formData.price}
                          onChange={handleChange}
                          placeholder="29.99"
                          style={{
                            backgroundColor: "var(--bg-cream)",
                            borderColor: "var(--text-charcoal)",
                            boxShadow: "3px 3px 0px var(--text-charcoal)",
                          }}
                          className="w-full border-2 px-3 py-2 text-sm font-medium focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-bold uppercase">
                          Kategori
                        </label>
                        <select
                          name="category"
                          value={formData.category}
                          onChange={handleChange}
                          style={{
                            backgroundColor: "var(--bg-cream)",
                            borderColor: "var(--text-charcoal)",
                            boxShadow: "3px 3px 0px var(--text-charcoal)",
                          }}
                          className="w-full border-2 px-2.5 py-2 text-sm font-medium focus:outline-none"
                        >
                          <option value="electronics">Electronics</option>
                          <option value="jewelery">Jewelery</option>
                          <option value="men's clothing">Men&apos;s Clothing</option>
                          <option value="women's clothing">Women&apos;s Clothing</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-bold uppercase">
                        URL Gambar
                      </label>
                      <input
                        type="url"
                        name="image"
                        value={formData.image}
                        onChange={handleChange}
                        placeholder="https://..."
                        style={{
                          backgroundColor: "var(--bg-cream)",
                          borderColor: "var(--text-charcoal)",
                          boxShadow: "3px 3px 0px var(--text-charcoal)",
                        }}
                        className="w-full border-2 px-3 py-2 text-sm font-medium focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-bold uppercase">
                        Deskripsi Singkat
                      </label>
                      <textarea
                        name="description"
                        rows="3"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Deskripsi produk..."
                        style={{
                          backgroundColor: "var(--bg-cream)",
                          borderColor: "var(--text-charcoal)",
                          boxShadow: "3px 3px 0px var(--text-charcoal)",
                        }}
                        className="w-full border-2 px-3 py-2 text-sm font-medium focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      style={{
                        backgroundColor: editingId
                          ? "var(--accent-teal)"
                          : "var(--accent-orange)",
                        color: editingId ? "var(--text-charcoal)" : "var(--bg-cream)",
                        borderColor: "var(--text-charcoal)",
                        boxShadow: "4px 4px 0px var(--text-charcoal)",
                        fontFamily: "var(--font-h)",
                      }}
                      className="w-full cursor-pointer border-2 py-2.5 text-sm font-extrabold uppercase transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none disabled:opacity-60"
                    >
                      {isSubmitting
                        ? "Memproses..."
                        : editingId
                        ? "Simpan Perubahan (Update)"
                        : "Simpan Produk Baru"}
                    </button>
                  </form>
                </>
              ) : (
                /* Tampilan Permission UI untuk User Biasa */
                <div className="space-y-3 py-4">
                  <span
                    style={{
                      backgroundColor: "var(--accent-teal)",
                      borderColor: "var(--text-charcoal)",
                    }}
                    className="inline-block border px-2 py-0.5 text-[10px] font-extrabold uppercase"
                  >
                    MODE BACA (READ-ONLY)
                  </span>
                  <h2
                    style={{ fontFamily: "var(--font-h)" }}
                    className="text-lg font-extrabold uppercase"
                  >
                    Akses Terbatas
                  </h2>
                  <p className="text-sm leading-relaxed font-medium">
                    Anda masuk sebagai <strong>{username}</strong> (User Biasa). Anda dapat
                    melihat seluruh katalog produk di samping, tetapi fitur{" "}
                    <strong>Tambah, Edit, Update, dan Hapus</strong> hanya tersedia
                    untuk akun Admin (<code>johnd</code>).
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Kolom Kanan: Daftar Produk */}
          <section className="lg:col-span-7">
            <div
              style={{
                backgroundColor: "#F7F2E9",
                borderColor: "var(--text-charcoal)",
                boxShadow: "6px 6px 0px var(--text-charcoal)",
              }}
              className="border-2 p-5 sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between border-b-2 border-dashed border-[#303841] pb-2">
                <h2
                  style={{ fontFamily: "var(--font-h)" }}
                  className="text-lg font-extrabold uppercase"
                >
                  Katalog Produk ({products.length})
                </h2>
                <span
                  style={{
                    backgroundColor: "var(--accent-teal)",
                    borderColor: "var(--text-charcoal)",
                  }}
                  className="border px-2 py-0.5 text-xs font-bold uppercase"
                >
                  LocalStorage Sync
                </span>
              </div>

              {isLoadingProducts ? (
                <p className="py-8 text-center text-sm font-bold">
                  Memuat data produk...
                </p>
              ) : fetchError ? (
                <p className="py-8 text-center text-sm font-bold text-red-700">
                  {fetchError}
                </p>
              ) : products.length === 0 ? (
                <p className="py-8 text-center text-sm font-bold">
                  Belum ada produk di katalog.
                </p>
              ) : (
                <div className="max-h-[540px] space-y-3 overflow-y-auto pr-1">
                  {products.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        backgroundColor:
                          editingId === item.id ? "#E5A93B33" : "var(--bg-cream)",
                        borderColor: "var(--text-charcoal)",
                      }}
                      className="flex items-center justify-between gap-3 border-2 p-3"
                    >
                      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                        <img
                          src={resolveProductImage(item.image)}
                          alt={item.title}
                          onError={(e) => {
                            if (e.currentTarget.src !== DEFAULT_PRODUCT_IMG) {
                              e.currentTarget.src = DEFAULT_PRODUCT_IMG;
                            }
                          }}
                          className="h-14 w-14 shrink-0 border border-[#303841] bg-white object-contain p-1"
                        />
                        <div className="min-w-0 flex-1">
                          <span className="inline-block bg-[#E5A93B] px-1.5 py-0.5 text-[10px] font-bold uppercase">
                            {item.category}
                          </span>
                          <h3 className="mt-1 truncate text-sm font-extrabold">
                            {item.title}
                          </h3>
                          <p className="text-xs font-bold text-[#A63D2F]">
                            ${Number(item.price).toFixed(2)}
                          </p>
                        </div>
                      </div>

                      {/* PERMISSION UI: Tombol Edit & Delete hanya tampil untuk Admin */}
                      {isAdmin ? (
                        <div className="flex shrink-0 items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleStartEdit(item)}
                            style={{
                              backgroundColor: "var(--accent-mustard)",
                              color: "var(--text-charcoal)",
                              borderColor: "var(--text-charcoal)",
                              boxShadow: "2px 2px 0px var(--text-charcoal)",
                            }}
                            className="cursor-pointer border-2 px-2.5 py-1.5 text-xs font-extrabold uppercase transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            disabled={deletingId === item.id}
                            onClick={() => handleOpenDeleteModal(item)}
                            style={{
                              backgroundColor: "var(--accent-rust)",
                              color: "var(--bg-cream)",
                              borderColor: "var(--text-charcoal)",
                              boxShadow: "2px 2px 0px var(--text-charcoal)",
                            }}
                            className="cursor-pointer border-2 px-2.5 py-1.5 text-xs font-extrabold uppercase transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:opacity-50"
                          >
                            {deletingId === item.id ? "..." : "Delete"}
                          </button>
                        </div>
                      ) : (
                        <span className="shrink-0 border border-[#303841] bg-[#EFE8DD] px-2 py-1 text-[10px] font-bold uppercase opacity-75">
                          View Only
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Modal Delete Guard (Hanya bisa dirender jika isAdmin bernilai true) */}
      {isAdmin && pendingDeleteProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-guard-title"
          onClick={() => {
            if (!deletingId) setPendingDeleteProduct(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "#F7F2E9",
              borderColor: "var(--text-charcoal)",
              boxShadow: "6px 6px 0px var(--text-charcoal)",
            }}
            className="w-full max-w-md space-y-4 border-2 p-5 sm:p-6"
          >
            <div className="border-b-2 border-dashed border-[#303841] pb-2">
              <span
                style={{
                  backgroundColor: "var(--accent-rust)",
                  color: "var(--bg-cream)",
                }}
                className="inline-block px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase"
              >
                PERINGATAN // DELETE GUARD
              </span>
              <h3
                id="delete-guard-title"
                style={{ fontFamily: "var(--font-h)" }}
                className="mt-1 text-lg font-extrabold uppercase"
              >
                Hapus Produk Ini?
              </h3>
            </div>

            <p className="text-sm leading-relaxed font-medium">
              Apakah Anda benar-benar mau menghapus{" "}
              <span className="font-extrabold">
                &ldquo;{pendingDeleteProduct.title}&rdquo;
              </span>
              ? Produk akan dihapus dari katalog dan penyimpanan lokal.
            </p>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setPendingDeleteProduct(null)}
                style={{
                  backgroundColor: "var(--bg-cream)",
                  borderColor: "var(--text-charcoal)",
                  boxShadow: "3px 3px 0px var(--text-charcoal)",
                }}
                className="cursor-pointer border-2 px-4 py-2 text-xs font-extrabold uppercase hover:bg-[#E5A93B]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                style={{
                  backgroundColor: "var(--accent-rust)",
                  color: "var(--bg-cream)",
                  borderColor: "var(--text-charcoal)",
                  boxShadow: "3px 3px 0px var(--text-charcoal)",
                }}
                className="cursor-pointer border-2 px-4 py-2 text-xs font-extrabold uppercase hover:opacity-90"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;