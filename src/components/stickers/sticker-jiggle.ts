import { jellyKeyframes } from "@/components/interactions/jelly";
import { readDuration } from "@/lib/css";
import styles from "./StickerIcon.module.css";

const jiggleId = "sticker-jiggle";

export function jiggleSticker(icon: SVGSVGElement) {
  if (icon.getAnimations({ subtree: true }).some((animation) => animation.id === jiggleId)) {
    return;
  }
  const timing = { duration: readDuration(icon, "--toy-hover-duration"), id: jiggleId };
  icon.querySelector(`.${styles.peel}`)?.animate(jellyKeyframes(icon, "scale"), timing);
  icon
    .querySelectorAll(`.${styles.kissLine}, .${styles.kissGap}`)
    .forEach((backing) =>
      backing.animate(
        [
          { opacity: 1 },
          { opacity: 0, offset: 0.12 },
          { opacity: 0, offset: 0.85 },
          { opacity: 1 },
        ],
        timing,
      ),
    );
}

export function stopJiggle(icon: SVGSVGElement) {
  icon
    .getAnimations({ subtree: true })
    .filter((animation) => animation.id === jiggleId)
    .forEach((animation) => animation.cancel());
}
