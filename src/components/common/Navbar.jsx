import React, { useState } from "react";
import { Link, NavLink } from "react-router";
import menuIcon from "../../assets/NavbarIcons/menu.svg";

const featureLinks = [
  {
    label: "Marketing & Growth",
    to: "/feature/marketing-acquisition-growth",
  },
  {
    label: "Sales & CRM",
    to: "/feature/sales-CRM",
  },
  {
    label: "Operation & Productivity",
    to: "/feature/operation-productivity",
  },
  {
    label: "Finance & Accounting",
    to: "/feature/finance-accounting",
  },
  {
    label: "Human Resource Information System",
    to: "/feature/human-resource-information-system",
  },
  {
    label: "Business Intelligence & AI",
    to: "/feature/business-intelligence-ai",
  },
  {
    label: "Custom & Enterprise",
    to: "/feature/custom-and-enterprise-service",
  },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFeatureOpen, setIsFeatureOpen] = useState(false);
  const [isResourceOpen, setIsResourceOpen] = useState(false);

  const closeAllMenus = () => {
    setIsMenuOpen(false);
    setIsFeatureOpen(false);
    setIsResourceOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#EFE8DD] text-[#303841] border-b-2 border-[#303841] font-sans">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* 1. Brand Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link
              to="/"
              onClick={closeAllMenus}
              className="text-xl sm:text-2xl font-black tracking-tight px-3 py-1 bg-[#E5A93B] text-[#303841] border-2 border-[#303841] shadow-[3px_3px_0px_#303841] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#303841] transition-all"
            >
              {`HiTech`}
            </Link>
          </div>

          {/* 2. Desktop Navigation Links (Hidden on Mobile, Flex on Desktop) */}
          <div className="hidden md:flex md:items-center md:space-x-6 lg:space-x-8 font-bold text-sm lg:text-base">
            <a
              href="#why"
              className="hover:text-[#A63D2F] transition-colors py-1 border-b-2 border-transparent hover:border-[#A63D2F]"
            >
              Why HiTech
            </a>

            {/* Desktop Dropdown: Features (Mirip Resource) */}
            <div
              className="relative group"
              onMouseEnter={() => setIsFeatureOpen(true)}
              onMouseLeave={() => setIsFeatureOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsFeatureOpen(!isFeatureOpen)}
                className="flex items-center gap-1 hover:text-[#A63D2F] transition-colors py-1 border-b-2 border-transparent group-hover:border-[#A63D2F] cursor-pointer"
              >
                <span>Features</span>
                <span
                  className={`text-xs transition-transform duration-200 ${isFeatureOpen ? "rotate-180" : ""}`}
                >
                  ▼
                </span>
              </button>

              {isFeatureOpen && (
                <div className="absolute left-0 mt-1 w-60 bg-[#EFE8DD] border-2 border-[#303841] shadow-[4px_4px_0px_#303841] py-1 z-50">
                  {featureLinks.map((item, idx) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setIsFeatureOpen(false)}
                      className={({ isActive }) =>
                        `block px-4 py-2 text-sm transition-colors ${
                          idx !== featureLinks.length - 1
                            ? "border-b border-[#303841]/20"
                            : ""
                        } ${
                          isActive
                            ? "bg-[#76ABAE] text-[#303841]"
                            : "hover:bg-[#76ABAE] hover:text-[#303841]"
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            {/* Desktop Dropdown: Resource */}
            <div
              className="relative group"
              onMouseEnter={() => setIsResourceOpen(true)}
              onMouseLeave={() => setIsResourceOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsResourceOpen(!isResourceOpen)}
                className="flex items-center gap-1 hover:text-[#A63D2F] transition-colors py-1 border-b-2 border-transparent group-hover:border-[#A63D2F] cursor-pointer"
              >
                <span>Resource</span>
                <span
                  className={`text-xs transition-transform duration-200 ${isResourceOpen ? "rotate-180" : ""}`}
                >
                  ▼
                </span>
              </button>

              {/* Dropdown Menu */}
              {isResourceOpen && (
                <div className="absolute left-0 mt-1 w-48 bg-[#EFE8DD] border-2 border-[#303841] shadow-[4px_4px_0px_#303841] py-1 z-50">
                  <a
                    href="#tutorial"
                    className="block px-4 py-2 text-sm hover:bg-[#76ABAE] hover:text-[#303841] border-b border-[#303841]/20 transition-colors"
                  >
                    Tutorial
                  </a>
                  <a
                    href="#testimonials"
                    className="block px-4 py-2 text-sm hover:bg-[#76ABAE] hover:text-[#303841] border-b border-[#303841]/20 transition-colors"
                  >
                    Testimonials
                  </a>
                  <a
                    href="#podcast"
                    className="block px-4 py-2 text-sm hover:bg-[#76ABAE] hover:text-[#303841] border-b border-[#303841]/20 transition-colors"
                  >
                    Podcast
                  </a>
                  <a
                    href="#blog"
                    className="block px-4 py-2 text-sm hover:bg-[#76ABAE] hover:text-[#303841] transition-colors"
                  >
                    Blog
                  </a>
                </div>
              )}
            </div>

            <a
              href="#pricing"
              className="hover:text-[#A63D2F] transition-colors py-1 border-b-2 border-transparent hover:border-[#A63D2F]"
            >
              Pricing
            </a>
            <NavLink
              to="/umkmMarket"
              onClick={closeAllMenus}
              className={({ isActive }) =>
                `px-2.5 py-1 border border-[#303841] rounded-sm transition-colors ${
                  isActive
                    ? "bg-[#76ABAE] text-[#303841]"
                    : "bg-[#76ABAE]/30 hover:bg-[#76ABAE]"
                }`
              }
            >
              UMKM Market
            </NavLink>
          </div>

          {/* 3. Right Actions (DarkMode, Desktop Sign In, Mobile Hamburger) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* DarkMode Toggle Pill */}
            <button
              type="button"
              className="px-2.5 py-1.5 text-xs sm:text-sm font-bold bg-[#EFE8DD] text-[#303841] border-2 border-[#303841] shadow-[2px_2px_0px_#303841] hover:bg-[#E5A93B] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
            >
              DarkMode
            </button>

            {/* Sign In Button (Visible on Desktop) */}
            <a
              href="#signin"
              className="hidden md:inline-block px-4 py-1.5 text-sm font-bold bg-[#FF5722] text-[#EFE8DD] border-2 border-[#303841] shadow-[3px_3px_0px_#303841] hover:bg-[#A63D2F] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
            >
              Sign In
            </a>

            {/* Tombol Hamburger (Visible ONLY on Mobile) */}
            <div className="md:hidden flex items-center">
              <button
                type="button"
                aria-label="Toggle Menu"
                aria-expanded={isMenuOpen}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-1.5 bg-[#E5A93B] border-2 border-[#303841] shadow-[2px_2px_0px_#303841] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
              >
                <img src={menuIcon} alt="Menu List" className="w-5 h-5 block" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* 4. Mobile Hamburger Drawer (Mobile-First Dropdown Panel) */}
      {isMenuOpen && (
        <div className="text-center md:hidden bg-[#EFE8DD] border-t-2 border-[#303841] px-4 pt-3 pb-5 space-y-2 shadow-[0_6px_0px_#303841]">
          <a
            href="#why"
            className="block px-3 py-2 font-bold text-base border-2 border-transparent hover:border-[#303841] hover:bg-[#E5A93B] transition-all"
          >
            Why HiTech
          </a>

          {/* Mobile Features Accordion (Mirip Resource) */}
          <div>
            <button
              type="button"
              onClick={() => setIsFeatureOpen(!isFeatureOpen)}
              className="w-full flex items-center justify-center gap-1.5 px-3 py-2 font-bold text-base text-[#303841] hover:text-[#A63D2F] transition-colors cursor-pointer"
            >
              <span>Features</span>
              <span
                className={`text-xs transition-transform duration-200 ${isFeatureOpen ? "rotate-180" : ""}`}
              >
                ▼
              </span>
            </button>

            {isFeatureOpen && (
              <div className="flex flex-col bg-[#EFE8DD] py-1 divide-y divide-[#303841]/20 font-semibold text-sm text-center">
                {featureLinks.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={closeAllMenus}
                    className={({ isActive }) =>
                      `py-2 px-3 transition-colors ${
                        isActive
                          ? "bg-[#76ABAE] text-[#303841]"
                          : "hover:text-[#A63D2F]"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Resource Accordion */}
          <div>
            <button
              type="button"
              onClick={() => setIsResourceOpen(!isResourceOpen)}
              className="w-full flex items-center justify-center gap-1.5 px-3 py-2 font-bold text-base text-[#303841] hover:text-[#A63D2F] transition-colors cursor-pointer"
            >
              <span>Resource</span>
              <span
                className={`text-xs transition-transform duration-200 ${isResourceOpen ? "rotate-180" : ""}`}
              >
                ▼
              </span>
            </button>

            {isResourceOpen && (
              <div className="flex flex-col bg-[#EFE8DD] py-1 divide-y divide-[#303841]/20 font-semibold text-sm text-center">
                <a href="#tutorial" className="py-2 px-3 hover:text-[#A63D2F]">
                  Tutorial
                </a>
                <a
                  href="#testimonials"
                  className="py-2 px-3 hover:text-[#A63D2F]"
                >
                  Testimonials
                </a>
                <a href="#podcast" className="py-2 px-3 hover:text-[#A63D2F]">
                  Podcast
                </a>
                <a href="#blog" className="py-2 px-3 hover:text-[#A63D2F]">
                  Blog
                </a>
              </div>
            )}
          </div>

          <a
            href="#pricing"
            className="block px-3 py-2 font-bold text-base border-2 border-transparent hover:border-[#303841] hover:bg-[#E5A93B] transition-all"
          >
            Pricing
          </a>
          <NavLink
            to="/umkmMarket"
            onClick={closeAllMenus}
            className={({ isActive }) =>
              `block px-3 py-2 font-bold text-base border-2 border-[#303841] transition-all ${
                isActive
                  ? "bg-[#76ABAE] text-[#303841]"
                  : "bg-[#76ABAE]/30 hover:bg-[#76ABAE]"
              }`
            }
          >
            UMKM Market
          </NavLink>

          {/* Sign In CTA in Mobile Menu */}
          <div className="pt-2">
            <a
              href="#signin"
              className="block w-full text-center px-4 py-2.5 font-extrabold text-base bg-[#FF5722] text-[#EFE8DD] border-2 border-[#303841] shadow-[3px_3px_0px_#303841] hover:bg-[#A63D2F] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
            >
              Sign In
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;