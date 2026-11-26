import React, { useEffect, useState } from 'react';

const MAX_DESC_LENGTH = 200;
const AUTO_SLIDE_DELAY = 3000;

function guardDescription(text = '', maxLength = MAX_DESC_LENGTH) {
  const cleanText = text.trim();
  if (cleanText.length <= maxLength) return cleanText;
  return `${cleanText.slice(0, maxLength).trimEnd()}...`;
}

function Hero({
  product,
  currentIndex,
  hasMultipleProducts,
  isLoading,
  error,
  onPrev,
  onNext,
  onRetry,
}) {
  const [interactionTick, setInteractionTick] = useState(0);

  const handleUserPrev = () => {
    setInteractionTick((prev) => prev + 1);
    onPrev?.();
  };

  const handleUserNext = () => {
    setInteractionTick((prev) => prev + 1);
    onNext?.();
  };

  useEffect(() => {
    if (isLoading || error || !hasMultipleProducts) return;

    const timer = setTimeout(() => {
      onNext?.();
    }, AUTO_SLIDE_DELAY);

    return () => clearTimeout(timer);
  }, [currentIndex, hasMultipleProducts, isLoading, error, interactionTick, onNext]);

  if (isLoading) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="min-h-[420px] md:h-[440px] grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-[#EFE8DD] border-2 border-[#303841] p-6 sm:p-8 shadow-[6px_6px_0px_#303841]">
          <div className="space-y-4 animate-pulse">
            <div className="h-6 w-36 bg-[#76ABAE]/40 border border-[#303841]" />
            <div className="h-9 w-4/5 bg-[#303841]/15" />
            <div className="h-20 w-full bg-[#303841]/10" />
          </div>
          <div className="h-64 md:h-80 w-full bg-[#76ABAE]/20 border-2 border-[#303841] animate-pulse" />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="min-h-[300px] flex flex-col justify-center bg-[#EFE8DD] border-2 border-[#303841] p-6 sm:p-8 shadow-[6px_6px_0px_#A63D2F] space-y-4">
          <p className="inline-block w-fit px-2.5 py-1 text-xs font-black uppercase tracking-wider bg-[#A63D2F] text-[#EFE8DD] border border-[#303841]">
            Fetch Error
          </p>
          <h1 className="text-2xl sm:text-3xl font-black text-[#303841]">
            Data Produk Belum Dapat Ditampilkan
          </h1>
          <p className="text-sm sm:text-base text-[#303841]/85">{error}</p>
          <button
            type="button"
            onClick={onRetry}
            className="w-fit px-4 py-2 text-sm font-black bg-[#FF5722] text-[#EFE8DD] border-2 border-[#303841] shadow-[3px_3px_0px_#303841] hover:bg-[#A63D2F] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
          >
            Coba Muat Ulang
          </button>
        </div>
      </section>
    );
  }

  if (!product) return null;

  const { title, description, rating, image } = product;
  const safeDescription = guardDescription(description, MAX_DESC_LENGTH);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Container Utama Retro dengan Panah Kecil di Dalam */}
      <div className="relative min-h-[440px] md:h-[440px] flex items-center bg-[#EFE8DD] border-2 border-[#303841] shadow-[6px_6px_0px_#303841] px-10 sm:px-12 py-7 md:py-8">
        {/* Panah Kecil Kiri di Dalam Container */}
        <button
          type="button"
          onClick={handleUserPrev}
          aria-label="Slide sebelumnya"
          className="absolute left-2.5 sm:left-3.5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-xs sm:text-sm font-black bg-[#E5A93B] text-[#303841] border-2 border-[#303841] shadow-[2px_2px_0px_#303841] hover:bg-[#FF5722] hover:text-[#EFE8DD] active:translate-x-[1px] active:translate-y-[calc(-50%+1px)] active:shadow-none transition-all cursor-pointer"
        >
          ◀
        </button>

        {/* Panah Kecil Kanan di Dalam Container */}
        <button
          type="button"
          onClick={handleUserNext}
          aria-label="Slide berikutnya"
          className="absolute right-2.5 sm:right-3.5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-xs sm:text-sm font-black bg-[#E5A93B] text-[#303841] border-2 border-[#303841] shadow-[2px_2px_0px_#303841] hover:bg-[#FF5722] hover:text-[#EFE8DD] active:translate-x-[1px] active:translate-y-[calc(-50%+1px)] active:shadow-none transition-all cursor-pointer"
        >
          ▶
        </button>

        {/* Grid 2 Kolom: Kiri (Rating, Title, Description) & Kanan (Image) */}
        <div className="w-full h-full grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center">
          {/* Kolom Kiri */}
          <div className="space-y-3.5 md:space-y-4 order-2 md:order-1">
            <div className="flex items-center">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#E5A93B] text-[#303841] border-2 border-[#303841] shadow-[2px_2px_0px_#303841] text-xs font-black">
                <span>★ {rating?.rate ?? "-"} / 5</span>
                <span className="text-[#303841]/75 font-bold">
                  ({rating?.count ?? 0})
                </span>
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl lg:text-3xl font-black leading-snug tracking-tight text-[#303841] line-clamp-2">
              {title}
            </h1>

            <p className="text-xs sm:text-sm md:text-base leading-relaxed text-[#303841]/90 bg-[#76ABAE]/15 p-3.5 border-l-4 border-[#76ABAE]">
              {safeDescription}
            </p>
          </div>

          {/* Kolom Kanan: Gambar Utama */}
          <div className="order-1 md:order-2 h-52 sm:h-60 md:h-full max-h-[340px] w-full flex items-center justify-center">
            <div className="w-full h-full max-w-md bg-white border-2 border-[#303841] shadow-[4px_4px_0px_#303841] p-4 sm:p-6 flex items-center justify-center">
              <img
                src={image}
                alt={title}
                className="max-h-full max-w-full object-contain block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;