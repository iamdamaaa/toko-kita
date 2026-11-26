import React from 'react';

const FOOTER_SECTIONS = [
  {
    title: 'Feature',
    accentClass: 'border-[#FF5722]',
    items: [
      { label: 'Sales funnels', href: '#sales-funnels' },
      { label: 'Email marketing', href: '#email-marketing' },
      { label: 'Website builder', href: '#website-builder' },
      { label: 'Affiliate management', href: '#affiliate-management' },
      { label: 'Marketing automation', href: '#marketing-automation' },
      { label: 'Online courses builder', href: '#online-courses-builder' },
      { label: 'SMS marketing', href: '#sms-marketing' },
      { label: 'Pipelines', href: '#pipelines' },
    ],
  },
  {
    title: 'Resources',
    accentClass: 'border-[#76ABAE]',
    items: [
      { label: 'Tutorial', href: '#tutorial' },
      { label: 'Testimonials', href: '#testimonials' },
      { label: 'Podcast', href: '#podcast' },
      { label: 'Blog', href: '#blog' },
    ],
  },
  {
    title: 'Info',
    accentClass: 'border-[#E5A93B]',
    items: [{ label: 'pricing', href: '#pricing' }],
  },
  {
    title: 'legal',
    accentClass: 'border-[#A63D2F]',
    items: [
      { label: 'privacy policy', href: '#privacy-policy' },
      { label: 'terms and conditions', href: '#terms-and-conditions' },
    ],
  },
];

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    shortLabel: 'FB',
    href: '#facebook',
    hoverClass: 'hover:bg-[#76ABAE]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.5v3.2h2.7V22h3.3z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    shortLabel: 'YT',
    href: '#youtube',
    hoverClass: 'hover:bg-[#FF5722] hover:text-[#EFE8DD]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9A28.4 28.4 0 0 0 2 12a28.4 28.4 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28.4 28.4 0 0 0 22 12a28.4 28.4 0 0 0-.4-4.8zM10 15.1V8.9l5.4 3.1-5.4 3.1z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    shortLabel: 'LinkedIn',
    href: '#linkedin',
    hoverClass: 'hover:bg-[#76ABAE]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M6.9 8.5H3.6V19h3.3V8.5zM5.2 4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13c0-2.9-1.6-4.7-4.2-4.7-1.9 0-2.8 1-3.3 1.8V8.5H9.6V19h3.3v-5.5c0-1.5.3-2.9 2.1-2.9s1.8 1.6 1.8 3V19h3.6v-6z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    shortLabel: 'IG',
    href: '#instagram',
    hoverClass: 'hover:bg-[#E5A93B]',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    shortLabel: 'TikTok',
    href: '#tiktok',
    hoverClass: 'hover:bg-[#76ABAE]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M16.6 3c.5 2 1.9 3.4 3.9 3.9v3.2a7.1 7.1 0 0 1-3.9-1.2v6.6a6.5 6.5 0 1 1-6.5-6.5c.4 0 .8 0 1.2.1v3.3a3.2 3.2 0 1 0 2 3V3h3.3z" />
      </svg>
    ),
  },
  {
    name: 'Threads',
    shortLabel: 'Threads',
    href: '#threads',
    hoverClass: 'hover:bg-[#E5A93B]',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <path d="M19 12a7 7 0 1 0-3.2 5.9" />
        <path d="M15.5 11.5c0-1.9-1.4-3.3-3.4-3.3-2 0-3.6 1.5-3.6 3.7 0 2.1 1.5 3.6 3.6 3.6 1.7 0 3-.8 3.4-2.2l2.1 1" />
      </svg>
    ),
  },
  {
    name: 'X',
    shortLabel: 'X',
    href: '#x',
    hoverClass: 'hover:bg-[#A63D2F] hover:text-[#EFE8DD]',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M18.2 3h3.1l-6.8 7.8L22.5 21h-6.3l-4.9-6.4L5.7 21H2.6l7.3-8.4L2 3h6.4l4.4 5.8L18.2 3zm-1.1 16.1h1.7L7.5 4.8H5.7l11.4 14.3z" />
      </svg>
    ),
  },
];

function Footer() {
  return (
    <footer className="w-full bg-[#EFE8DD] text-[#303841] border-t-2 border-[#303841] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 space-y-10">
        {/* Brand Header Retro */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b-2 border-[#303841] pb-6">
          <div className="inline-flex items-center gap-3 w-fit">
            <span className="px-3 py-1 text-lg sm:text-xl font-black tracking-tight bg-[#E5A93B] text-[#303841] border-2 border-[#303841] shadow-[3px_3px_0px_#303841]">
              HiTech
            </span>
            <span className="text-xs font-black uppercase px-2.5 py-1 bg-[#76ABAE] text-[#303841] border-2 border-[#303841] shadow-[2px_2px_0px_#303841]">
              v1
            </span>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-[#303841]/85">
            An integrated digital platform for automation, business growth, and marketing.
          </p>
        </div>

        {/* Grid Sub-Bagian & Isi (Mobile-First: 1 -> 2 -> 4 Kolom) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FOOTER_SECTIONS.map((section) => (
            <div
              key={section.title}
              className="bg-[#EFE8DD] border-2 border-[#303841] shadow-[4px_4px_0px_#303841] p-4 sm:p-5 flex flex-col justify-between"
            >
              <div>
                <h2
                  className={`text-sm sm:text-base font-black tracking-wide pb-2 mb-3.5 border-b-2 ${section.accentClass} text-[#303841]`}
                >
                  {section.title}
                </h2>

                <ul className="space-y-2">
                  {section.items.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="group inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#303841]/90 hover:text-[#A63D2F] transition-colors"
                      >
                        <span className="w-1.5 h-1.5 bg-[#FF5722] border border-[#303841] group-hover:bg-[#E5A93B] transition-colors" />
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Bagian Paling Akhir: Ikon Media Sosial + Copyright hi.tech v1 */}
        <div className="pt-6 border-t-2 border-[#303841] flex flex-col md:flex-row items-center justify-between gap-5">
          {/* Ikon Media Sosial: FB, YT, LinkedIn, IG, TikTok, Threads, X */}
          <div className="w-full md:w-auto flex flex-col sm:flex-row items-center gap-3">

            <div className="flex flex-wrap items-center justify-center gap-2">
              {SOCIAL_LINKS.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  aria-label={soc.name}
                  title={soc.name}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-black bg-[#EFE8DD] text-[#303841] border-2 border-[#303841] shadow-[2px_2px_0px_#303841] ${soc.hoverClass} active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all`}
                >
                  {soc.icon}
                  <span className="hidden sm:inline">{soc.shortLabel}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <p className="text-xs sm:text-sm font-black tracking-wide px-3.5 py-1.5 bg-[#E5A93B] text-[#303841] border-2 border-[#303841] shadow-[2px_2px_0px_#303841] text-center">
            copyfirht hi.tech v1
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;