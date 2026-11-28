import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

const STORAGE_KEY = "umkm_market_products";

const INITIAL_PRODUCT_FORM = {
  title: "",
  price: "",
  description: "",
  category: "electronics",
  image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
};

function Dasboard() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [fetchError, setFetchError] = useState("");

  const [formData, setFormData] = useState(INITIAL_PRODUCT_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [submitStatus, setSubmitStatus] = useState({ type: "", message: "" });

  const username = localStorage.getItem("username") || "Admin";

  const saveProductsToStorage = (nextProducts) => {
    setProducts(nextProducts);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProducts));
  };

  // 1. Ambil produk dari localStorage dulu; kalau kosong baru fetch dari FakeStoreAPI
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

  // 2. Tambah produk baru (POST) + simpan ke localStorage
  const handleAddProduct = async (e) => {
    e.preventDefault();
    setSubmitStatus({ type: "", message: "" });

    if (!formData.title.trim() || !formData.price) {
      setSubmitStatus({
        type: "error",
        message: "Judul produk dan harga wajib diisi!",
      });
      return;
    }

    const newProductPayload = {
      title: formData.title.trim(),
      price: parseFloat(formData.price),
      description: formData.description.trim() || "Produk UMKM unggulan.",
      image: formData.image.trim() || "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
      category: formData.category,
    };

    try {
      setIsSubmitting(true);
      const response = await fetch("https://fakestoreapi.com/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProductPayload),
      });

      if (!response.ok) throw new Error("Gagal menambahkan produk ke API");

      const createdProduct = await response.json();
      console.log("Response POST Produk:", createdProduct);

      const productWithUniqueId = {
        ...newProductPayload,
        ...createdProduct,
        id: Date.now(),
      };

      const updatedProducts = [productWithUniqueId, ...products];
      saveProductsToStorage(updatedProducts);

      setFormData(INITIAL_PRODUCT_FORM);
      setSubmitStatus({
        type: "success",
        message: `Produk "${productWithUniqueId.title}" berhasil ditambahkan & disimpan!`,
      });
    } catch (err) {
      setSubmitStatus({
        type: "error",
        message: err.message || "Terjadi kesalahan saat menyimpan produk.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // 3. Hapus produk (DELETE) + hapus dari localStorage
  const handleDeleteProduct = async (productId, productTitle) => {
    setSubmitStatus({ type: "", message: "" });
    try {
      setDeletingId(productId);

      await fetch(`https://fakestoreapi.com/products/${productId}`, {
        method: "DELETE",
      });

      const filteredProducts = products.filter((item) => item.id !== productId);
      saveProductsToStorage(filteredProducts);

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

  // Reset katalog ke data asli dari API
  const handleResetCatalog = async () => {
    try {
      setIsLoadingProducts(true);
      localStorage.removeItem(STORAGE_KEY);
      const response = await fetch("https://fakestoreapi.com/products");
      if (!response.ok) throw new Error("Gagal mereset katalog produk");
      const data = await response.json();
      const validData = Array.isArray(data) ? data : [];
      saveProductsToStorage(validData);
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
            <span
              style={{
                backgroundColor: "var(--text-charcoal)",
                color: "var(--bg-cream)",
              }}
              className="inline-block px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase"
            >
              SELLER DASHBOARD // OS_90
            </span>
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

        {/* Grid Utama: Form Tambah Produk (Kiri) & Daftar Produk (Kanan) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Kolom Kiri: Form Tambah Produk */}
          <section className="lg:col-span-5">
            <div
              style={{
                backgroundColor: "#F7F2E9",
                borderColor: "var(--text-charcoal)",
                boxShadow: "6px 6px 0px var(--text-charcoal)",
              }}
              className="border-2 p-5 sm:p-6"
            >
              <h2
                style={{ fontFamily: "var(--font-h)" }}
                className="mb-4 border-b-2 border-dashed border-[#303841] pb-2 text-lg font-extrabold uppercase"
              >
                + Tambah Produk Baru
              </h2>

              <form onSubmit={handleAddProduct} className="space-y-4">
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
                    backgroundColor: "var(--accent-orange)",
                    color: "var(--bg-cream)",
                    borderColor: "var(--text-charcoal)",
                    boxShadow: "4px 4px 0px var(--text-charcoal)",
                    fontFamily: "var(--font-h)",
                  }}
                  className="w-full cursor-pointer border-2 py-2.5 text-sm font-extrabold uppercase transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none disabled:opacity-60"
                >
                  {isSubmitting ? "Menyimpan..." : "Simpan Produk"}
                </button>
              </form>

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
                  }}
                  className="mt-4 border-2 p-3 text-xs font-bold"
                >
                  {submitStatus.message}
                </div>
              )}
            </div>
          </section>

          {/* Kolom Kanan: Daftar Produk + Tombol Delete */}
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
                        backgroundColor: "var(--bg-cream)",
                        borderColor: "var(--text-charcoal)",
                      }}
                      className="flex items-center justify-between gap-3 border-2 p-3"
                    >
                      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                        <img
                          src={item.image}
                          alt={item.title}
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

                      <button
                        type="button"
                        disabled={deletingId === item.id}
                        onClick={() => handleDeleteProduct(item.id, item.title)}
                        style={{
                          backgroundColor: "var(--accent-rust)",
                          color: "var(--bg-cream)",
                          borderColor: "var(--text-charcoal)",
                          boxShadow: "2px 2px 0px var(--text-charcoal)",
                        }}
                        className="shrink-0 cursor-pointer border-2 px-3 py-1.5 text-xs font-extrabold uppercase transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:opacity-50"
                      >
                        {deletingId === item.id ? "..." : "Delete"}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Dasboard;