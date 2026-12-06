"use client";

import { useEffect } from "react";
import { bounceKonata } from "@/components/stickers/konata-bounce";
import { prefersReducedMotion } from "@/lib/css";
import { playJelly } from "./jelly";
import { startWave, type WavePoint } from "./letter-wave";

const holdDelay = 420;
const releaseSettleTime = 760;
const mouseDragDistance = 4;
const touchScrollDistance = 8;
const dragProbeDistance = 100;

interface Point {
  x: number;
  y: number;
}

type OffsetMapper = (deltaX: number, deltaY: number) => Point;

interface ActiveToy {
  element: HTMLElement;
  pointerId: number;
  pointerType: string;
  startX: number;
  startY: number;
  startScrollX: number;
  startScrollY: number;
  lastX: number;
  lastY: number;
  holdTimer: number;
  isHeld: boolean;
  dragOffset: OffsetMapper | null;
}

interface ReactionTap {
  element: HTMLElement;
  pointerId: number;
  startX: number;
  startY: number;
}

function toyAt(target: EventTarget | null): HTMLElement | null {
  return target instanceof Element ? target.closest<HTMLElement>("[data-toy]") : null;
}

function reactionAt(target: EventTarget | null): HTMLElement | null {
  return target instanceof Element
    ? target.closest<HTMLElement>("[data-wave], [data-jelly]")
    : null;
}

function reactsOnPress(element: HTMLElement) {
  return element.hasAttribute("data-jelly") || element.dataset.wave === "press";
}

function playReaction(element: HTMLElement, origin?: WavePoint) {
  if (prefersReducedMotion()) {
    return;
  }
  if (element.hasAttribute("data-wave")) {
    startWave(element, origin);
  }
  if (element.hasAttribute("data-jelly")) {
    playJelly(element);
  }
}

function restartAttribute(element: HTMLElement, name: string, value: string) {
  delete element.dataset[name];
  void element.offsetWidth;
  element.dataset[name] = value;
}

function setToyOffset(element: HTMLElement, x: number, y: number) {
  element.style.setProperty("--toy-x", `${x}px`);
  element.style.setProperty("--toy-y", `${y}px`);
}

function centerOf(element: HTMLElement): Point {
  const box = element.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
}

function localDragOffset(element: HTMLElement): OffsetMapper {
  const centerWith = (x: number, y: number) => {
    setToyOffset(element, x, y);
    return centerOf(element);
  };
  const origin = centerWith(0, 0);
  const alongX = centerWith(dragProbeDistance, 0);
  const alongY = centerWith(0, dragProbeDistance);
  setToyOffset(element, 0, 0);
  const xToScreen = {
    x: (alongX.x - origin.x) / dragProbeDistance,
    y: (alongX.y - origin.y) / dragProbeDistance,
  };
  const yToScreen = {
    x: (alongY.x - origin.x) / dragProbeDistance,
    y: (alongY.y - origin.y) / dragProbeDistance,
  };
  const determinant = xToScreen.x * yToScreen.y - xToScreen.y * yToScreen.x;
  return (deltaX, deltaY) => ({
    x: (yToScreen.y * deltaX - yToScreen.x * deltaY) / determinant,
    y: (xToScreen.x * deltaY - xToScreen.y * deltaX) / determinant,
  });
}

function settleRelease(element: HTMLElement, state: string) {
  window.setTimeout(() => {
    if (element.dataset.toyState === state) {
      delete element.dataset.toyState;
    }
  }, releaseSettleTime);
}

function playRipple(letter: HTMLElement, isBig: boolean) {
  const group = letter.closest<HTMLElement>("[data-toy-group]");
  if (!group) {
    return;
  }
  group.style.setProperty("--ripple-from", letter.dataset.toyIndex ?? "0");
  restartAttribute(group, "toyRipple", isBig ? "big" : "small");
}

export function PlayfulPointer() {
  useEffect(() => {
    let active: ActiveToy | null = null;
    let hoveredReaction: HTMLElement | null = null;
    let reactionTap: ReactionTap | null = null;

    const enterReaction = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }
      const reaction = reactionAt(event.target);
      if (reaction === hoveredReaction) {
        return;
      }
      hoveredReaction = reaction;
      if (reaction && !reactsOnPress(reaction)) {
        playReaction(reaction, { x: event.clientX, y: event.clientY });
      }
    };

    const tapReaction = (event: PointerEvent) => {
      const tap = reactionTap;
      reactionTap = null;
      if (!tap || tap.pointerId !== event.pointerId) {
        return;
      }
      if (
        Math.hypot(event.clientX - tap.startX, event.clientY - tap.startY) <= touchScrollDistance
      ) {
        playReaction(tap.element, { x: tap.startX, y: tap.startY });
      }
    };

    const focusReaction = (event: FocusEvent) => {
      const reaction = reactionAt(event.target);
      if (reaction && event.target instanceof Element && event.target.matches(":focus-visible")) {
        playReaction(reaction);
      }
    };

    const finishDrag = (toy: ActiveToy) => {
      toy.element.dataset.toyState = "return";
      setToyOffset(toy.element, 0, 0);
      settleRelease(toy.element, "return");
    };

    const startPress = (event: PointerEvent) => {
      if (event.button !== 0 || !event.isPrimary) {
        return;
      }
      const reaction = reactionAt(event.target);
      reactionTap =
        reaction && event.pointerType !== "mouse"
          ? {
              element: reaction,
              pointerId: event.pointerId,
              startX: event.clientX,
              startY: event.clientY,
            }
          : null;
      if (reaction && event.pointerType === "mouse" && reactsOnPress(reaction)) {
        playReaction(reaction, { x: event.clientX, y: event.clientY });
      }
      const element = toyAt(event.target);
      if (!element) {
        return;
      }
      const toy: ActiveToy = {
        element,
        pointerId: event.pointerId,
        pointerType: event.pointerType,
        startX: event.clientX,
        startY: event.clientY,
        startScrollX: window.scrollX,
        startScrollY: window.scrollY,
        lastX: event.clientX,
        lastY: event.clientY,
        isHeld: false,
        dragOffset: null,
        holdTimer: window.setTimeout(() => {
          if (active !== toy || element.dataset.toyHold === "off") {
            return;
          }
          toy.isHeld = true;
          if (!toy.dragOffset) {
            element.dataset.toyState = "hold";
          }
        }, holdDelay),
      };
      active = toy;
      if (event.pointerType === "touch") {
        document.addEventListener("touchmove", blockTouchScroll, { passive: false });
      }
      element.dataset.toyState = "press";
    };

    const followDrag = (toy: ActiveToy) => {
      if (!toy.dragOffset) {
        return;
      }
      const offset = toy.dragOffset(
        toy.lastX - toy.startX + window.scrollX - toy.startScrollX,
        toy.lastY - toy.startY + window.scrollY - toy.startScrollY,
      );
      setToyOffset(toy.element, offset.x, offset.y);
    };

    const followScroll = () => {
      if (active) {
        followDrag(active);
      }
    };

    const moveToy = (event: PointerEvent) => {
      const toy = active;
      if (!toy || toy.pointerId !== event.pointerId) {
        return;
      }
      toy.lastX = event.clientX;
      toy.lastY = event.clientY;
      const deltaX = event.clientX - toy.startX;
      const deltaY = event.clientY - toy.startY;
      const distance = Math.hypot(deltaX, deltaY);
      const canDrag =
        toy.element.dataset.toy === "sticker" && !toy.element.hasAttribute("data-pinned");
      if (toy.pointerType !== "mouse" && !toy.isHeld && distance > touchScrollDistance) {
        window.clearTimeout(toy.holdTimer);
        delete toy.element.dataset.toyState;
        releaseActive();
        return;
      }
      const mayStartDrag = toy.pointerType === "mouse" ? distance > mouseDragDistance : toy.isHeld;
      if (canDrag && !toy.dragOffset && mayStartDrag) {
        toy.element.dataset.toyState = "drag";
        toy.dragOffset = localDragOffset(toy.element);
      }
      followDrag(toy);
    };

    const endPress = (event: PointerEvent, isCancelled: boolean) => {
      const toy = active;
      if (!toy || toy.pointerId !== event.pointerId) {
        return;
      }
      releaseActive();
      window.clearTimeout(toy.holdTimer);
      if (toy.dragOffset) {
        finishDrag(toy);
        return;
      }
      if (isCancelled) {
        delete toy.element.dataset.toyState;
        return;
      }
      const state = toy.isHeld ? "release-hold" : "release";
      toy.element.dataset.toyState = state;
      settleRelease(toy.element, state);
      if (state === "release" && toy.element.dataset.toy === "konata" && !prefersReducedMotion()) {
        bounceKonata(toy.element);
      }
      if (toy.element.dataset.toy === "letter") {
        playRipple(toy.element, toy.isHeld);
      }
    };

    const onPointerUp = (event: PointerEvent) => {
      tapReaction(event);
      endPress(event, false);
    };

    const onPointerCancel = (event: PointerEvent) => {
      reactionTap = null;
      endPress(event, true);
    };

    const onPointerOut = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.relatedTarget) {
        return;
      }
      hoveredReaction = null;
    };

    const releaseActive = () => {
      active = null;
      document.removeEventListener("touchmove", blockTouchScroll);
    };

    const blockTouchScroll = (event: TouchEvent) => {
      const holdsLooseSticker =
        active?.isHeld &&
        active.element.dataset.toy === "sticker" &&
        !active.element.hasAttribute("data-pinned");
      if (active?.dragOffset || holdsLooseSticker) {
        event.preventDefault();
      }
    };

    const blockNativeDrag = (event: DragEvent) => event.preventDefault();

    const blockTouchMenu = (event: MouseEvent) => {
      if (active && active.pointerType !== "mouse") {
        event.preventDefault();
      }
    };

    document.addEventListener("pointerdown", startPress);
    document.addEventListener("pointermove", moveToy);
    window.addEventListener("scroll", followScroll, { passive: true });
    document.addEventListener("pointerup", onPointerUp);
    document.addEventListener("pointercancel", onPointerCancel);
    document.addEventListener("pointerout", onPointerOut);
    document.addEventListener("pointerover", enterReaction);
    document.addEventListener("focusin", focusReaction);
    document.addEventListener("dragstart", blockNativeDrag);
    document.addEventListener("contextmenu", blockTouchMenu);
    return () => {
      document.removeEventListener("pointerdown", startPress);
      document.removeEventListener("pointermove", moveToy);
      window.removeEventListener("scroll", followScroll);
      document.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("pointercancel", onPointerCancel);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("pointerover", enterReaction);
      document.removeEventListener("focusin", focusReaction);
      document.removeEventListener("touchmove", blockTouchScroll);
      document.removeEventListener("dragstart", blockNativeDrag);
      document.removeEventListener("contextmenu", blockTouchMenu);
    };
  }, []);

  return null;
}
