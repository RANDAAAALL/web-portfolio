import { useCallback, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { reducedMotionQuery } from "@/lib/helper/reduced-motion";

export function useGalleryNavigation(startIndex: number) {
  const [viewport, carousel] = useEmblaCarousel({ loop: true, startIndex });
  const [keyboardNavigation, setKeyboardNavigation] = useState(false);
  const previousButton = useRef<HTMLButtonElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);

  const subscribe = useCallback(
    (onChange: () => void) => {
      carousel?.on("select", onChange).on("reInit", onChange);
      return () => {
        carousel?.off("select", onChange).off("reInit", onChange);
      };
    },
    [carousel],
  );
  const index = useSyncExternalStore(
    subscribe,
    () => carousel?.selectedScrollSnap() ?? startIndex,
    () => startIndex,
  );

  const previous = () => carousel?.scrollPrev(reducedMotionQuery().matches);
  const next = () => carousel?.scrollNext(reducedMotionQuery().matches);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    setKeyboardNavigation(true);
    const backwards = event.key === "ArrowLeft";
    const button = backwards ? previousButton : nextButton;
    button.current?.focus({ preventScroll: true });
    if (backwards) previous();
    else next();
  }

  return {
    viewport,
    index,
    handleKeyDown,
    keyboardNavigation,
    handlePointerMove: () => setKeyboardNavigation(false),
    previousButton: { ref: previousButton, onClick: previous },
    nextButton: { ref: nextButton, onClick: next },
  };
}
