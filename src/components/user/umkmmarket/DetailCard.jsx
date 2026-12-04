import React, { useState, useEffect} from 'react';
import DefaultImage from "../../../assets/DefaultImage.svg"

const MAX_DETAIL_TITLE_LENGTH = 150;
const MAX_DETAIL_DESC_LENGTH = 1000;
const MAX_ALLOWED_PRICE = 500;

function isSafeImageSrc(value) {
  if(typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;

  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('./') ||
    trimmed.startsWith('../') ||
    trimmed.startsWith('data:image/')
  ) {
    return !trimmed.startsWith('data:image/svg+xml') || trimmed.startsWith('data:image/svg+xml;utf8,')
  } 
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function sanitizeDetailProduct(product) {
  if (!product || typeof product !== 'object') return null;

  const rawTitle = typeof product.title === 'string' ? product.title.trim() : '';
  const numericPrice = Number(product.price);
  const candidateImage = typeof product.image === "string" ? product.image.trim() : '';
  const image = isSafeImageSrc(candidateImage) ? candidateImage : DefaultImage;

  if (
    !rawTitle ||
    rawTitle.length > MAX_DETAIL_TITLE_LENGTH ||
    !Number.isFinite(numericPrice) ||
    numericPrice <= 0 ||
    numericPrice > MAX_ALLOWED_PRICE ||
    !image
  ) {
    return null;
  }

  const rawDesc =
    typeof product.description === 'string' && product.description.trim().length > 0
      ? product.description.trim().slice(0, MAX_DETAIL_DESC_LENGTH)
      : 'Deskripsi produk belum tersedia.';

  const category =
    typeof product.category === 'string' && product.category.trim().length > 0
      ? product.category.trim()
      : 'General';

  const rate =
    product.rating && Number.isFinite(Number(product.rating.rate))
      ? Number(product.rating.rate).toFixed(1)
      : 'N/A';

  const count =
    product.rating && Number.isFinite(Number(product.rating.count))
      ? Number(product.rating.count)
      : 0;

  return {
    id: product.id,
    title: rawTitle,
    price: numericPrice.toFixed(2),
    description: rawDesc,
    category,
    image,
    rate,
    count,
    original: product,
  };
}

function DetailCard({ product, onClose, onBuy }) {
  const detail = sanitizeDetailProduct(product);
  const [imgSrc, setImgSrc] = useState(detail?.image || DefaultImage);

  useEffect (() => {
    setImgSrc(detail?.image || DefaultImage);
  }, [detail?.image]);

  if (!detail) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#303841]/70 flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Detail ${detail.title}`}
    >
      <div className="w-full max-w-3xl bg-[#EFE8DD] text-[#303841] border-2 border-[#303841] shadow-[8px_8px_0px_#303841] p-5 sm:p-7 space-y-5">
        {/* Header Modal */}
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#303841] pb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 text-xs font-black uppercase bg-[#76ABAE] text-[#303841] border border-[#303841]">
              {detail.category}
            </span>
            <span className="px-2.5 py-0.5 text-xs font-black bg-[#E5A93B] text-[#303841] border border-[#303841]">
              ★ {detail.rate} ({detail.count} ulasan)
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail produk"
            className="px-3 py-1 text-xs font-black bg-[#A63D2F] text-[#EFE8DD] border-2 border-[#303841] shadow-[2px_2px_0px_#303841] hover:bg-[#FF5722] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer"
          >
            Tutup ✕
          </button>
        </div>

        {/* Isi Detail: Gambar & Informasi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="h-56 sm:h-72 w-full bg-white border-2 border-[#303841] shadow-[4px_4px_0px_#303841] p-5 flex items-center justify-center">
            <img
              src={imgSrc}
              alt={detail.title}
              onError={() => {
                if (imgSrc !== DefaultImage) {
                  setImgSrc(DefaultImage);
                }
              }}
              className="w-full h-full object-cover block"
            />
          </div>

          <div className="space-y-4">
            <h2 className="text-lg sm:text-2xl font-black leading-snug text-[#303841]">
              {detail.title}
            </h2>

            <p className="inline-block px-3 py-1 text-base sm:text-lg font-black bg-[#E5A93B] text-[#303841] border-2 border-[#303841] shadow-[2px_2px_0px_#303841]">
              ${detail.price}
            </p>

            <p className="text-xs sm:text-sm leading-relaxed text-[#303841]/90 bg-[#76ABAE]/15 p-3.5 border-l-4 border-[#76ABAE]">
              {detail.description}
            </p>

            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => onBuy?.(detail.original)}
                className="flex-1 px-4 py-2.5 text-sm font-black bg-[#FF5722] text-[#EFE8DD] border-2 border-[#303841] shadow-[3px_3px_0px_#303841] hover:bg-[#A63D2F] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
              >
                Beli Sekarang
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetailCard;