import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { CardProj } from "./CardProj";

export function EmblaCarousel({ projects }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "center",
    containScroll: "trimSnaps",
    startIndex: 1,
  });

  const [selectedIndex, setSelectedIndex] = useState(1);
  const [showMask, setShowMask] = useState(false);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
      const prev = emblaApi.canScrollPrev();
      const next = emblaApi.canScrollNext();
      setCanScrollPrev(prev);
      setCanScrollNext(next);
      setShowMask(prev && next);
    };

    onSelect();
    emblaApi.on("select", onSelect);

    return () => emblaApi.off("select", onSelect);
  }, [emblaApi]);

  return (
    <div className="w-full h-full">
      <div
        ref={emblaRef}
        className={`h-[500px] cursor-pointer
          ${
            showMask
              ? "md:mask-[linear-gradient(to_right,transparent,black_15%,black_85%,transparent)] transition-all duration-300"
              : ""
          }`}
      >
        <div className="flex gap-1 py-3 h-full">
          {projects.map((project, i) => {
            const isActive = i === selectedIndex;

            // w-[360px]
            return (
              <div
                key={i}
                className={`
                  flex shrink-0
                  w-[360px]
                  h-full
                  transition-all duration-300
                  ${isActive ? "scale-100 opacity-100 blur-0" : "scale-85 opacity-60 blur-[1px]"}
                `}
              >
                <CardProj {...project} />
              </div>
            );
          })}
        </div>
      </div>
      <div className="-mt-10 flex items-center justify-between gap-3 relative z-10">
        <button
          type="button"
          aria-label="Anterior"
          onClick={() => emblaApi?.scrollPrev()}
          disabled={!canScrollPrev}
          className={`
            grid place-items-center size-10 rounded-full
            bg-black/40 text-white backdrop-blur
            transition-opacity cursor-pointer
            ${canScrollPrev ? "opacity-100 hover:bg-black/55" : "opacity-30 cursor-not-allowed"}
          `}
        >
          <FiChevronLeft className="text-xl" />
        </button>

        <button
          type="button"
          aria-label="Próximo"
          onClick={() => emblaApi?.scrollNext()}
          disabled={!canScrollNext}
          className={`
            grid place-items-center size-10 rounded-full
            bg-black/40 text-white backdrop-blur
            transition-opacity cursor-pointer
            ${canScrollNext ? "opacity-100 hover:bg-black/55" : "opacity-30 cursor-not-allowed"}
          `}
        >
          <FiChevronRight className="text-xl" />
        </button>
      </div>
    </div>
  );
}
