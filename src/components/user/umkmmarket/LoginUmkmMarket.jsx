import { useState } from "react";
import { useNavigate } from "react-router";

const DUMMY_ACCOUNTS = [
  { id: 1, username: "johnd", password: "m38rmF$" },
  { id: 2, username: "mor_2314", password: "83r5^_" },
  { id: 3, username: "kevinryan", password: "kev02937@" },
  { id: 4, username: "donero", password: "ewedon" },
  { id: 5, username: "derek", password: "jklg*_56" },
  { id: 6, username: "david_r", password: "3478*#54" },
  { id: 7, username: "snyder", password: "f238&@*$" },
  { id: 8, username: "hopkins", password: "William56$hj" },
  { id: 9, username: "kate_h", password: "kfejk@*_" },
  { id: 10, username: "jimmie_k", password: "klein*#%*" },
];

const INITIAL_FORM_DATA = {
  username: "",
  password: "",
};

const ADMIN_USERNAMES = ["johnd"];

function LoginUmkmMarket({ redirectTo = "/dashboard" }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updateData = {
      ...formData,
      [name]: value,
    };

    console.log("data sedang berubah", updateData);
    setFormData(updateData);

    if (errors[name]) {
      setErrors((prevErrors) => ({ ...prevErrors, [name]: "" }));
    }
  };

  const handleFillAccount = (account) => {
    setFormData({
      username: account.username,
      password: account.password,
    });
    setErrors({});
    setApiError("");
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }
    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const credentials = {
      username: formData.username.trim(),
      password: formData.password,
    };

    try {
      setLoading(true);
      const response = await fetch("https://fakestoreapi.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Username or password is incorrect");
      }

      const data = await response.json();
      const normalizedUsername = credentials.username.toLowerCase();
      const userRole = ADMIN_USERNAMES.includes(normalizedUsername) ? "admin" : "user";
      console.log("Login berhasil:", data);

      // Simpan token & info user ke localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("username", credentials.username);
      localStorage.setItem("role", userRole); 

      // Direct pindah halaman (replace: true agar tombol Back tidak kembali ke login)
      navigate(redirectTo, { replace: true });
    } catch (err) {
      console.error("Login gagal:", err);
      setApiError(err.message || "Failed to login");
    } finally {
      setLoading(false);
    }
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
      className="relative w-full overflow-hidden px-4 py-6 sm:px-6 sm:py-10"
    >
      <style>{`
        @keyframes retroCardEnter {
          0% { opacity: 0; transform: translate3d(0px, 14px, 0px); }
          100% { opacity: 1; transform: translate3d(0px, 0px, 0px); }
        }
        .retro-card-enter {
          animation: retroCardEnter 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: transform, opacity;
        }
        @media (prefers-reduced-motion: reduce) {
          .retro-card-enter {
            animation: none !important;
          }
        }
      `}</style>

      {/* Grid garis-garis hanya di area login */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--text-charcoal) 1px, transparent 1px), linear-gradient(to bottom, var(--text-charcoal) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <main className="relative z-10 mx-auto w-full max-w-md sm:max-w-lg lg:max-w-xl">
        {/* Top Retro Window Bar */}
        <div
          style={{
            backgroundColor: "var(--accent-mustard)",
            borderColor: "var(--text-charcoal)",
            boxShadow: "4px 4px 0px var(--text-charcoal)",
          }}
          className="mb-4 flex items-center justify-between border-2 px-3 py-2 sm:px-4"
        >
          <div className="flex items-center gap-2">
            <span
              style={{
                backgroundColor: "var(--accent-orange)",
                borderColor: "var(--text-charcoal)",
              }}
              className="inline-block h-3 w-3 rounded-full border-2"
            />
            <span
              style={{
                backgroundColor: "var(--accent-teal)",
                borderColor: "var(--text-charcoal)",
              }}
              className="inline-block h-3 w-3 rounded-full border-2"
            />
            <span
              style={{
                backgroundColor: "var(--bg-cream)",
                borderColor: "var(--text-charcoal)",
              }}
              className="inline-block h-3 w-3 rounded-full border-2"
            />
            <span
              style={{ fontFamily: "var(--font-h)" }}
              className="ml-1 text-xs font-bold tracking-wider uppercase sm:text-sm"
            >
              UMKM_MARKET // LOGIN_OS
            </span>
          </div>
        </div>

        {/* Single-Column Login Card */}
        <section
          style={{
            backgroundColor: "#F7F2E9",
            borderColor: "var(--text-charcoal)",
            boxShadow: "8px 8px 0px var(--text-charcoal)",
          }}
          className="retro-card-enter border-2 p-5 sm:p-7"
        >
          <div className="mb-5 border-b-2 border-dashed border-[#303841] pb-3">
            <h1
              style={{ fontFamily: "var(--font-h)" }}
              className="text-xl font-extrabold tracking-wide uppercase sm:text-2xl"
            >
              Login UMKM Market
            </h1>
            <p className="mt-1 text-xs font-medium sm:text-sm">
              Sign in using your username and password.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Username */}
            <div>
              <label
                htmlFor="username"
                className="mb-1.5 block text-xs font-bold tracking-wider uppercase sm:text-sm"
              >
                username:
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="johnd"
                style={{
                  backgroundColor: "var(--bg-cream)",
                  borderColor: errors.username
                    ? "var(--accent-rust)"
                    : "var(--text-charcoal)",
                  boxShadow: "3px 3px 0px var(--text-charcoal)",
                }}
                className="w-full border-2 px-3.5 py-2.5 text-sm font-medium transition-transform duration-150 focus:-translate-x-0.5 focus:-translate-y-0.5 focus:outline-none sm:text-base"
              />
              {errors.username && (
                <small
                  style={{ color: "var(--accent-rust)" }}
                  className="mt-1 block text-xs font-bold"
                >
                  {errors.username}
                </small>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-xs font-bold tracking-wider uppercase sm:text-sm"
              >
                password:
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                style={{
                  backgroundColor: "var(--bg-cream)",
                  borderColor: errors.password
                    ? "var(--accent-rust)"
                    : "var(--text-charcoal)",
                  boxShadow: "3px 3px 0px var(--text-charcoal)",
                }}
                className="w-full border-2 px-3.5 py-2.5 text-sm font-medium transition-transform duration-150 focus:-translate-x-0.5 focus:-translate-y-0.5 focus:outline-none sm:text-base"
              />
              {errors.password && (
                <small
                  style={{ color: "var(--accent-rust)" }}
                  className="mt-1 block text-xs font-bold"
                >
                  {errors.password}
                </small>
              )}
            </div>

            {/* Tombol Login */}
            <button
              type="submit"
              disabled={loading}
              style={{
                backgroundColor: "var(--accent-orange)",
                color: "var(--bg-cream)",
                borderColor: "var(--text-charcoal)",
                boxShadow: "5px 5px 0px var(--text-charcoal)",
                fontFamily: "var(--font-h)",
              }}
              className="mt-2 w-full cursor-pointer border-2 px-5 py-3 text-sm font-extrabold tracking-wider uppercase transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
            >
              {loading ? "Signing In..." : "Login"}
            </button>
          </form>

          {/* Status Error dari API */}
          {apiError && (
            <div
              style={{
                backgroundColor: "var(--accent-rust)",
                color: "var(--bg-cream)",
                borderColor: "var(--text-charcoal)",
                boxShadow: "4px 4px 0px var(--text-charcoal)",
              }}
              className="mt-5 border-2 p-3 text-xs font-bold"
            >
              Login Failed: {apiError}
            </div>
          )}

          {/* Panel Daftar Akun Dummy (Username & Password) */}
          <div className="mt-6 border-t-2 border-dashed border-[#303841] pt-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-extrabold tracking-wider uppercase">
                Dummy Accounts (Click to Autofill)
              </span>
              <span
                style={{
                  backgroundColor: "var(--accent-mustard)",
                  borderColor: "var(--text-charcoal)",
                }}
                className="border px-1.5 py-0.5 text-[10px] font-bold uppercase"
              >
                10 USERS
              </span>
            </div>

            <div
              style={{
                backgroundColor: "var(--bg-cream)",
                borderColor: "var(--text-charcoal)",
              }}
              className="max-h-48 overflow-y-auto border-2 p-2"
            >
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#303841]">
                    <th className="py-1 pr-2 font-extrabold uppercase">
                      Username
                    </th>
                    <th className="py-1 pr-2 font-extrabold uppercase">
                      Password
                    </th>
                    <th className="py-1 text-right font-extrabold uppercase">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {DUMMY_ACCOUNTS.map((acc) => (
                    <tr
                      key={acc.id}
                      className="border-b border-dashed border-[#303841]/40 last:border-b-0"
                    >
                      <td className="py-1.5 pr-2 font-mono font-semibold">
                        {acc.username}
                      </td>
                      <td className="py-1.5 pr-2 font-mono">{acc.password}</td>
                      <td className="py-1.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleFillAccount(acc)}
                          style={{
                            backgroundColor: "var(--accent-mustard)",
                            borderColor: "var(--text-charcoal)",
                          }}
                          className="cursor-pointer border px-2 py-0.5 text-[10px] font-extrabold uppercase hover:bg-[#FF5722] hover:text-[#EFE8DD]"
                        >
                          Use
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default LoginUmkmMarket;