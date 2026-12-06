import { readDuration, readToken } from "@/lib/css";

const waveId = "letter-wave";

export interface WavePoint {
  x: number;
  y: number;
}

function lettersIn(element: Element) {
  return [...element.querySelectorAll<HTMLElement>("[data-wave-letter]")];
}

function isWaving(letter: HTMLElement) {
  return letter.getAnimations().some((motion) => motion.id === waveId);
}

function distanceTo(letter: HTMLElement, point: WavePoint) {
  const box = letter.getBoundingClientRect();
  return Math.hypot(box.left + box.width / 2 - point.x, box.top + box.height / 2 - point.y);
}

function nearestIndex(letters: HTMLElement[], point: WavePoint) {
  const distances = letters.map((letter) => distanceTo(letter, point));
  return distances.indexOf(Math.min(...distances));
}

function hopLetter(element: Element, letter: HTMLElement, order: number) {
  const rise = readDuration(element, "--wave-rise");
  const fall = readDuration(element, "--wave-fall");
  letter.animate(
    [
      { translate: "0 0", easing: readToken(element, "--ease-settle") },
      {
        translate: `0 ${readToken(element, "--wave-hop")}`,
        offset: rise / (rise + fall),
        easing: readToken(element, "--ease-drop"),
      },
      { translate: "0 0" },
    ],
    { duration: rise + fall, delay: order * readDuration(element, "--wave-step"), id: waveId },
  );
}

export function startWave(element: Element, origin?: WavePoint) {
  const letters = lettersIn(element);
  if (letters.some(isWaving)) {
    return;
  }
  const originIndex = origin ? nearestIndex(letters, origin) : 0;
  letters.forEach((letter, index) => hopLetter(element, letter, Math.abs(index - originIndex)));
}
