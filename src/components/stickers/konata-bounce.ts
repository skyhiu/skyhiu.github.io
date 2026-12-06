import { readDuration, readNumber, readToken } from "@/lib/css";
import styles from "./WindowSticker.module.css";

const hopId = "konata-hop";

function hopLift(sticker: HTMLElement, lift: HTMLElement) {
  const token = (name: string) => readToken(sticker, name);
  const pose = (name: string) => `scale(${token(`--${name}-x`)}, ${token(`--${name}-y`)})`;
  const current = getComputedStyle(lift).transform;
  lift
    .getAnimations()
    .filter((motion) => motion.id === hopId)
    .forEach((motion) => motion.cancel());
  const liftedBy = current === "none" ? 0 : new DOMMatrixReadOnly(current).m42;
  const kickFrom = Math.min(
    0,
    liftedBy + lift.offsetHeight * readNumber(sticker, "--konata-tap-dip"),
  );
  lift.animate(
    [
      { transform: current, easing: token("--ease-settle") },
      {
        transform: `translateY(${kickFrom}px) ${pose("konata-squash")}`,
        offset: 0.12,
        easing: token("--ease-drop"),
      },
      {
        transform: `translateY(0px) ${pose("konata-takeoff")}`,
        offset: 0.24,
        easing: token("--ease-settle"),
      },
      {
        transform: `translateY(${token("--konata-hop")}) scale(1, 1)`,
        offset: 0.42,
        easing: token("--ease-drop"),
      },
      {
        transform: `translateY(0px) ${pose("konata-squash")}`,
        offset: 0.75,
        easing: token("--ease-settle"),
      },
      { transform: "translateY(0px) scale(1, 1)" },
    ],
    { duration: readDuration(sticker, "--konata-hop-duration"), id: hopId },
  );
}

export function bounceKonata(sticker: HTMLElement) {
  sticker
    .querySelectorAll<HTMLElement>(`.${styles.lift}`)
    .forEach((lift) => hopLift(sticker, lift));
}
