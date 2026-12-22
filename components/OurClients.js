"use client";

import { useEffect, useRef, useState } from "react";

const clients = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  image: `/images/clients/client-${index + 1}.png`,
  alt: `Client ${index + 1}`,
}));

export default function OurClients() {
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let animationFrame;
    let lastTime = 0;

    const animate = (time) => {
      if (lastTime && !paused) {
        const delta = Math.min(time - lastTime, 50);

        // Faster carousel movement
        track.scrollLeft += delta * 0.075;

        if (track.scrollLeft >= track.scrollWidth / 2) {
          track.scrollLeft = 0;
        }
      }

      lastTime = time;
      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [paused]);

  return (
    <div className="w-full overflow-hidden  py-8 sm:py-10">
      {/* Carousel heading */}
      <div className="mb-10 text-center">
        <p className="mb-3 font-heading text-xs font-semibold uppercase tracking-[0.25em] text-[#a8c7ba]">
          Trusted Partnerships
        </p>

        <h3 className="font-heading text-3xl font-semibold text-[#eef0ef] sm:text-4xl">
          Our Clients
        </h3>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#c5d4ce]">
          Proud to build lasting relationships with hospitality businesses
          through quality products and reliable service.
        </p>
      </div>

      {/* Carousel */}
      <div
        ref={trackRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        className="flex gap-5 overflow-x-auto pb-4"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {[...clients, ...clients].map((client, index) => (
          <div
            key={`${client.id}-${index}`}
            className="flex h-36 w-36 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:h-40 sm:w-40"
          >
            <img
              src={client.image}
              alt={client.alt}
              loading="lazy"
              draggable="false"
              className="h-full w-full object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
