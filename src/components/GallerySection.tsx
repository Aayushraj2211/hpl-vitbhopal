"use client";

import { SportsPickerSection } from "./sports-picker/SportsPickerSection";

export function GallerySection() {
  return (
    <div className="bg-white py-6 md:py-10">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <SportsPickerSection />
      </div>
    </div>
  );
}
