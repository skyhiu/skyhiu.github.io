import { readDuration, readNumber, readToken } from "@/lib/css";

type JellyProperty = "scale" | "transform";

const jellyId = "plate-jelly";

function scaleValue(property: JellyProperty, x: string, y: string) {
  return property === "scale" ? `${x} ${y}` : `scale(${x}, ${y})`;
}

export function jellyKeyframes(element: Element, property: JellyProperty): Keyframe[] {
  const token = (name: string) => readToken(element, name);
  const pose = (name: string) =>
    scaleValue(property, token(`--toy-${name}-x`), token(`--toy-${name}-y`));
  const rest = scaleValue(property, "1", "1");
  return [
    { [property]: rest, easing: token("--ease-settle") },
    {
      [property]: pose("squash"),
      offset: readNumber(element, "--jelly-squash-at"),
      easing: token("--ease-breathe"),
    },
    { [property]: pose("stretch"), offset: 0.55, easing: token("--ease-breathe") },
    { [property]: pose("settle"), offset: 0.8, easing: token("--ease-settle") },
    { [property]: rest },
  ];
}

export function playJelly(element: HTMLElement) {
  if (element.getAnimations().some((motion) => motion.id === jellyId)) {
    return;
  }
  element.animate(jellyKeyframes(element, "transform"), {
    duration: readDuration(element, "--toy-hover-duration"),
    id: jellyId,
  });
}
