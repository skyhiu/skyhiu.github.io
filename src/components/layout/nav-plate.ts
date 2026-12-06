import { readDuration, readNumber, readToken } from "@/lib/css";

interface Edges {
  left: number;
  right: number;
}

interface SlotBox extends Edges {
  top: number;
  height: number;
}

interface PlatePose extends Edges {
  grow: number;
  corner?: number;
  lift?: number;
  round?: boolean;
}

export function slotBox(strip: HTMLElement, slot: HTMLElement): SlotBox {
  const bleed = readNumber(strip, "--plate-bleed");
  return {
    left: slot.offsetLeft,
    right: slot.offsetLeft + slot.offsetWidth,
    top: slot.offsetTop - bleed,
    height: slot.offsetHeight + bleed * 2,
  };
}

export function plateEdges(plate: HTMLElement): Edges {
  const style = getComputedStyle(plate);
  const left = parseFloat(style.translate);
  return { left, right: left + parseFloat(style.width) };
}

export function placePlate(strip: HTMLElement, box: SlotBox) {
  strip.style.setProperty("--plate-x", `${box.left}px`);
  strip.style.setProperty("--plate-y", `${box.top}px`);
  strip.style.setProperty("--plate-width", `${box.right - box.left}px`);
  strip.style.setProperty("--plate-height", `${box.height}px`);
  strip.dataset.plate = "placed";
}

function plateFrame(pose: PlatePose, slot: SlotBox, offset: number, easing?: string): Keyframe {
  const height = slot.height + pose.grow;
  return {
    offset,
    easing,
    translate: `${pose.left}px ${slot.top - pose.grow / 2 - (pose.lift ?? 0)}px`,
    width: `${pose.right - pose.left}px`,
    height: `${height}px`,
    borderRadius: `${pose.round ? height / 2 : pose.corner}px`,
  };
}

function slidePlate(strip: HTMLElement, plate: HTMLElement, from: Edges, to: SlotBox) {
  const readPlateNumber = (name: string) => readNumber(strip, name);
  const readEasing = (name: string) => readToken(strip, name);
  const direction = to.left > from.left ? 1 : -1;
  const corner = parseFloat(getComputedStyle(plate).borderTopLeftRadius);
  const lead = readPlateNumber("--plate-lead");
  const squeeze = readPlateNumber("--plate-squeeze");
  const wind = readPlateNumber("--plate-wind");
  const bulge = readPlateNumber("--plate-bulge");
  const trailShare = readPlateNumber("--plate-trail-share");
  const slotWidth = to.right - to.left;
  const longest = slotWidth * readPlateNumber("--plate-stretch-max");
  const windUp =
    direction > 0
      ? { left: from.left - wind, right: from.right - wind - squeeze }
      : { left: from.left + wind + squeeze, right: from.right + wind };
  const stretched =
    direction > 0
      ? {
          left: Math.max(from.left + (to.left - from.left) * trailShare, to.right + lead - longest),
          right: to.right + lead,
        }
      : {
          left: to.left - lead,
          right: Math.min(
            from.right + (to.right - from.right) * trailShare,
            to.left - lead + longest,
          ),
        };
  const keptShare = Math.max(
    readPlateNumber("--plate-thin-min"),
    Math.sqrt(slotWidth / (stretched.right - stretched.left)),
  );
  const caught =
    direction > 0
      ? { left: to.left + squeeze, right: to.right }
      : { left: to.left, right: to.right - squeeze };
  const rebound = { left: to.left - bulge / 2, right: to.right + bulge / 2 };
  return plate.animate(
    [
      plateFrame({ ...from, grow: 0, corner }, to, 0, readEasing("--ease-breathe")),
      plateFrame(
        { ...windUp, grow: bulge, corner: corner + bulge },
        to,
        readPlateNumber("--plate-wind-at"),
        readEasing("--ease-breathe"),
      ),
      plateFrame(
        {
          ...stretched,
          grow: to.height * (keptShare - 1),
          lift: readPlateNumber("--plate-arc"),
          round: true,
        },
        to,
        readPlateNumber("--plate-stretch-at"),
        readEasing("--ease-settle"),
      ),
      plateFrame(
        { ...caught, grow: bulge, corner: corner + bulge },
        to,
        readPlateNumber("--plate-catch-at"),
        readEasing("--ease-breathe"),
      ),
      plateFrame(
        { ...rebound, grow: -bulge / 2, corner },
        to,
        readPlateNumber("--plate-rebound-at"),
        readEasing("--ease-settle"),
      ),
      plateFrame({ ...to, grow: 0, corner }, to, 1),
    ],
    { duration: readDuration(strip, "--plate-slide") },
  );
}

function dipPlate(strip: HTMLElement, plate: HTMLElement) {
  const impact =
    readDuration(strip, "--slap-delay") +
    readDuration(strip, "--toy-boing-duration") * readNumber(strip, "--slap-impact-share");
  return plate.animate(
    [
      { scale: "1", easing: readToken(strip, "--ease-settle") },
      {
        scale: `${readToken(strip, "--plate-dip-x")} ${readToken(strip, "--plate-dip-y")}`,
        offset: 0.3,
        easing: readToken(strip, "--ease-boing"),
      },
      { scale: "1" },
    ],
    { duration: readDuration(strip, "--duration-state"), delay: impact },
  );
}

export function movePlate(strip: HTMLElement, plate: HTMLElement, from: Edges, to: SlotBox) {
  return [slidePlate(strip, plate, from, to), dipPlate(strip, plate)];
}
