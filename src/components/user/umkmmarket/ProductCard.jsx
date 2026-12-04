import React from 'react';
import DefaultImagge from "../../../assets/DefaultImage.svg"

const MAX_CARD_TITLE_LENGTH = 85;
const MAX_ALLOWED_PRICE = 500;

function isValidCardProduct(product) {
  if (!product || typeof product !== 'object') return false;

  const hasValidTitle =
    typeof product.title === 'string' &&
    product.title.trim().length > 0 &&
    product.title.trim().length <= MAX_CARD_TITLE_LENGTH;

  const numericPrice = Number(product.price);
  const hasValidPrice =
    Number.isFinite(numericPrice) &&
    numericPrice > 0 &&
    numericPrice <= MAX_ALLOWED_PRICE;

  const hasValidImage =
    typeof product.image === 'string' && product.image.trim().length > 0;

  return hasValidTitle && hasValidPrice && hasValidImage;
}

function ProductCard({ product, onBuy, onDetail }) {
  if (!isValidCardProduct(product)) {
    return null;
  }

  const formattedPrice = Number(product.price).toFixed(2);

  return (
    <article className="flex flex-col justify-between bg-[#EFE8DD] text-[#303841] border-2 border-[#303841] shadow-[4px_4px_0px_#303841] overflow-hidden">
      {/* Bagian Atas: Gambar */}
      <div className="h-36 sm:h-44 w-full bg-white border-b-2 border-[#303841] p-3 sm:p-4 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title.trim()}
          loading="lazy"
          className="max-h-full max-w-full object-contain block"
        />
      </div>

      {/* Konten: Kategori, Title, Harga, Tombol Beli & Detail */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-2">
          {typeof product.category === 'string' && product.category.trim().length > 0 && (
            <span className="inline-block px-2 py-0.5 text-[10px] font-black uppercase bg-[#76ABAE]/40 text-[#303841] border border-[#303841]">
              {product.category.trim()}
            </span>
          )}

          <h2 className="text-xs sm:text-sm font-black leading-snug text-[#303841] line-clamp-2">
            {product.title.trim()}
          </h2>

          <p className="inline-block px-2 py-0.5 text-xs sm:text-sm font-black bg-[#E5A93B] text-[#303841] border border-[#303841]">
            ${formattedPrice}
          </p>
        </div>

        {/* Aksi Beli & Detail */}
        <div className="pt-2 border-t border-[#303841]/25 grid grid-cols-2 gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => onBuy?.(product)}
            className="px-2 py-1.5 text-[11px] sm:text-xs font-black bg-[#FF5722] text-[#EFE8DD] border-2 border-[#303841] shadow-[2px_2px_0px_#303841] hover:bg-[#A63D2F] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer"
          >
            Beli
          </button>

          <button
            type="button"
            onClick={() => onDetail?.(product)}
            className="px-2 py-1.5 text-[11px] sm:text-xs font-black bg-[#76ABAE] text-[#303841] border-2 border-[#303841] shadow-[2px_2px_0px_#303841] hover:bg-[#E5A93B] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer"
          >
            Detail
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;