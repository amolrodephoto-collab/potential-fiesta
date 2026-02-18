import React from "react";
import { Button } from "@/components/ui/button";

export default function SimplePhotographyPortfolio() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="text-center py-10">
        <h1 className="text-4xl font-bold">Amol Rode Photography</h1>
        <p className="text-gray-400 mt-2">Capturing timeless moments</p>
      </header>

      {/* Gallery */}
      <section className="grid grid-cols-2 md:grid-cols-3 gap-4 px-6 pb-16">
        {[1,2,3,4,5,6,7,8,9].map((item) => (
          <div key={item} className="bg-neutral-800 h-48 flex items-center justify-center rounded-2xl">
            Photo {item}
          </div>
        ))}
      </section>

      {/* Contact */}
      <footer className="text-center pb-10">
        <p className="text-gray-400 mb-4">For bookings contact on WhatsApp</p>
        <Button className="rounded-2xl">Chat on WhatsApp</Button>
      </footer>
    </div>
  );
}
