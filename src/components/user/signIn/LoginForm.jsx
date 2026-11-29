import { NavLink } from "react-router";
import { useState } from "react";

const INITIAL_FORM_DATA = {
  identifier: "",
  password: "",
};

function LoginForm({ onRegisterClick }) {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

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

  const validate = () => {
    const newErrors = {};
    const trimmedIdentifier = formData.identifier.trim();

    if (!trimmedIdentifier) {
      newErrors.identifier = "Email or phone number is required";
    } else {
      const isEmail = trimmedIdentifier.includes("@");
      const isPhone = /^\+?\d{8,15}$/.test(trimmedIdentifier.replace(/[\s-]/g, ""));

      if (!isEmail && !isPhone) {
        newErrors.identifier = "Enter a valid email or phone number (min 8 digits)";
      }
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const trimmedIdentifier = formData.identifier.trim();
    const isEmail = trimmedIdentifier.includes("@");

    // Payload siap dikonsumsi backend (memisahkan email atau phone_number secara otomatis)
    const payload = {
      ...(isEmail
        ? { email: trimmedIdentifier }
        : { phone_number: trimmedIdentifier }),
      password: formData.password,
    };

    setSubmittedData(payload);
    setFormData(INITIAL_FORM_DATA);
  };

  const handleRegister = () => {
    if (typeof onRegisterClick === "function") {
      onRegisterClick();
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

      {/* Grid garis-garis dibatasi hanya di dalam area login */}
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
              RETRO_90S // LOGIN_OS
            </span>
          </div>
        </div>

        {/* Single-Column Form Card */}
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
              Login Form
            </h1>
            <p className="mt-1 text-xs font-medium sm:text-sm">
              Sign in with your email or phone number to access your account.
            </p>
          </div>

          <form
            action=""
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4"
          >
            {/* Email or Phone Number */}
            <div>
              <label
                htmlFor="identifier"
                className="mb-1.5 block text-xs font-bold tracking-wider uppercase sm:text-sm"
              >
                email or phone number:
              </label>
              <input
                type="text"
                id="identifier"
                name="identifier"
                value={formData.identifier}
                onChange={handleChange}
                placeholder="YourEmail@com or 08123456789"
                style={{
                  backgroundColor: "var(--bg-cream)",
                  borderColor: errors.identifier
                    ? "var(--accent-rust)"
                    : "var(--text-charcoal)",
                  boxShadow: "3px 3px 0px var(--text-charcoal)",
                }}
                className="w-full border-2 px-3.5 py-2.5 text-sm font-medium transition-transform duration-150 focus:-translate-x-0.5 focus:-translate-y-0.5 focus:outline-none sm:text-base"
              />
              {errors.identifier && (
                <small
                  style={{ color: "var(--accent-rust)" }}
                  className="mt-1 block text-xs font-bold"
                >
                  {" "}
                  {errors.identifier}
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
                placeholder="Your Password Here"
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
                  {" "}
                  {errors.password}
                </small>
              )}
            </div>

            <button
              type="submit"
              style={{
                backgroundColor: "var(--accent-orange)",
                color: "var(--bg-cream)",
                borderColor: "var(--text-charcoal)",
                boxShadow: "5px 5px 0px var(--text-charcoal)",
                fontFamily: "var(--font-h)",
              }}
              className="mt-2 w-full cursor-pointer border-2 px-5 py-3 text-sm font-extrabold tracking-wider uppercase transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none sm:text-base"
            >
              Sign In
            </button>
          </form>

          {/* Register Option for New Users */}
          <div className="mt-5 flex flex-col items-center justify-between gap-2 border-t-2 border-dashed border-[#303841] pt-4 text-center sm:flex-row sm:text-left">
            <span className="text-xs font-semibold sm:text-sm">
              Don&apos;t have an account yet?
            </span>
            <NavLink
              to="/register"
              style={({ isActive }) => ({
                backgroundColor: isActive ? "#E5A93B" : "var(--bg-cream)",
                color: "var(--text-charcoal)",
                borderColor: "var(--text-charcoal)",
                boxShadow: isActive ? "none" : "3px 3px 0px var(--text-charcoal)",
                fontFamily: "var(--font-h)",
              })}
              className={({ isActive }) =>
                `inline-block w-full cursor-pointer border-2 px-4 py-2 text-center text-xs font-extrabold tracking-wider uppercase transition-transform duration-150 sm:w-auto ${
                  isActive
                    ? "translate-x-0.5 translate-y-0.5 bg-[#E5A93B]"
                    : "hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#E5A93B] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                }`
              }
            >
              Register
            </NavLink>
          </div>

          {submittedData && (
            <div
              style={{
                backgroundColor: "var(--bg-cream)",
                borderColor: "var(--text-charcoal)",
                boxShadow: "4px 4px 0px var(--text-charcoal)",
              }}
              className="mt-6 border-2 p-3.5"
            >
              <div className="mb-1.5 text-xs font-bold tracking-wider uppercase">
                Submitted Payload
              </div>
              <pre className="overflow-x-auto text-xs font-semibold">
                {JSON.stringify(submittedData, null, 2)}
              </pre>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default LoginForm;