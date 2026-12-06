"use client";

import { useEffect, useRef, useState } from "react";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { useHasHydrated } from "@/hooks/useHasHydrated";
import type { Dictionary } from "@/i18n/dictionaries";
import { prefersReducedMotion, readDuration } from "@/lib/css";
import styles from "./ContactScene.module.css";

type LineKey = keyof Dictionary["contact"]["lines"];
type ChoiceKey = Extract<LineKey, "email" | "copy" | "github">;
type Reaction = "wink" | "cheer" | "glasses";

interface ContactSceneProps {
  copy: Dictionary["contact"];
  email: string;
  githubUrl: string;
}

const reactionOf: Readonly<Record<LineKey, Reaction>> = {
  start: "wink",
  email: "cheer",
  copy: "wink",
  copied: "cheer",
  github: "glasses",
};

const moods = ["calm", "cheer", "note", "focus"] as const;

const moodOf: Readonly<Record<LineKey, (typeof moods)[number]>> = {
  start: "calm",
  email: "cheer",
  copy: "note",
  copied: "cheer",
  github: "focus",
};

interface ReactionSprite {
  reaction: Reaction;
  image: string;
  widths: readonly number[];
  width: number;
  height: number;
}

const sprites: readonly ReactionSprite[] = [
  { reaction: "wink", image: "konata-reaksi-wink", widths: [320, 587], width: 587, height: 641 },
  { reaction: "cheer", image: "konata-reaksi-girang", widths: [320, 391], width: 391, height: 629 },
  {
    reaction: "glasses",
    image: "konata-reaksi-kacamata",
    widths: [320, 532],
    width: 532,
    height: 627,
  },
];

const wholeLine = Number.POSITIVE_INFINITY;

export function ContactScene({ copy, email, githubUrl }: ContactSceneProps) {
  const canCopy = useHasHydrated();
  const [lineKey, setLineKey] = useState<LineKey>("start");
  const [hasCopied, setHasCopied] = useState(false);
  const [hasBeenSeen, setHasBeenSeen] = useState(false);
  const [typedCount, setTypedCount] = useState(wholeLine);
  const [announcement, setAnnouncement] = useState("");
  const sceneRef = useRef<HTMLDivElement>(null);
  const isTypingSkippedRef = useRef(false);
  const idleLineKey: LineKey = hasCopied ? "copied" : "start";
  const line = copy.lines[lineKey].replace("{email}", email);
  const reaction = reactionOf[lineKey];
  const highlightedChoice = lineKey === "copied" ? "copy" : lineKey;

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) {
      return;
    }
    let isFirstReport = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasBeenSeen(true);
          observer.disconnect();
        } else if (isFirstReport && !prefersReducedMotion()) {
          setTypedCount(0);
        }
        isFirstReport = false;
      },
      { threshold: 0.5 },
    );
    observer.observe(scene);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || !hasBeenSeen || prefersReducedMotion()) {
      return;
    }
    const step = readDuration(scene, "--type-step");
    const startedAt = performance.now();
    isTypingSkippedRef.current = false;
    setTypedCount(0);
    const timer = window.setInterval(() => {
      if (isTypingSkippedRef.current) {
        window.clearInterval(timer);
        return;
      }
      const count = Math.ceil((performance.now() - startedAt) / step);
      setTypedCount(count);
      if (count >= line.length) {
        window.clearInterval(timer);
      }
    }, step);
    return () => window.clearInterval(timer);
  }, [line, hasBeenSeen]);

  const choiceHandlers = (key: ChoiceKey) => {
    const speak = () => setLineKey(key === "copy" && hasCopied ? "copied" : key);
    const rest = () => setLineKey(idleLineKey);
    return {
      onPointerEnter: speak,
      onFocus: speak,
      onPointerLeave: rest,
      onBlur: rest,
      "data-active": highlightedChoice === key && lineKey !== idleLineKey ? "" : undefined,
    };
  };

  const copyEmail = () => {
    const showAddress = () => {
      setLineKey("copy");
      setAnnouncement(copy.lines.copy.replace("{email}", email));
    };
    if (!navigator.clipboard) {
      showAddress();
      return;
    }
    navigator.clipboard.writeText(email).then(() => {
      setHasCopied(true);
      setLineKey("copied");
      setAnnouncement(copy.lines.copied);
    }, showAddress);
  };

  return (
    <div ref={sceneRef} className={styles.scene}>
      <div className={styles.stage} aria-hidden="true">
        {moods.map((mood) => (
          <span
            key={mood}
            className={styles.mood}
            data-mood={mood}
            data-shown={mood === moodOf[lineKey] || undefined}
          />
        ))}
        {sprites.map((sprite) => (
          <span
            key={sprite.reaction}
            className={styles.sprite}
            data-shown={sprite.reaction === reaction || undefined}
            data-echo={lineKey === "copy" || undefined}
          >
            <ResponsiveImage
              name={sprite.image}
              widths={sprite.widths}
              width={sprite.width}
              height={sprite.height}
              sizes="(min-width: 64rem) 30rem, 18rem"
              alt=""
              className={styles.spriteImage}
            />
          </span>
        ))}
      </div>
      <div
        className={styles.box}
        onClick={() => {
          isTypingSkippedRef.current = true;
          setTypedCount(wholeLine);
        }}
      >
        <p className={styles.speaker}>{copy.speaker}</p>
        <p className={styles.line}>
          <span className="visually-hidden">{line}</span>
          <span role="status" className="visually-hidden">
            {announcement}
          </span>
          {Object.values(copy.lines).map((spacer) => (
            <span key={spacer} className={styles.lineSpace} aria-hidden="true">
              {spacer.replace("{email}", email)}
            </span>
          ))}
          <span className={styles.lineTyped} aria-hidden="true">
            {line.slice(0, typedCount)}
          </span>
        </p>
        <span
          className={styles.next}
          data-shown={typedCount >= line.length || undefined}
          aria-hidden="true"
        />
      </div>
      <div className={styles.choices}>
        <a
          href={`mailto:${email}`}
          className={styles.choice}
          data-main=""
          data-toy="press"
          data-jelly=""
          {...choiceHandlers("email")}
        >
          {copy.sendEmail}
        </a>
        {canCopy && (
          <button
            type="button"
            className={styles.choice}
            data-toy="press"
            data-jelly=""
            onClick={copyEmail}
            {...choiceHandlers("copy")}
          >
            {copy.copyEmail}
          </button>
        )}
        <a
          href={githubUrl}
          className={styles.choice}
          target="_blank"
          rel="noopener noreferrer"
          data-toy="press"
          data-jelly=""
          {...choiceHandlers("github")}
        >
          {copy.github}
          <span className="visually-hidden">, {copy.newTabNote}</span>
        </a>
      </div>
    </div>
  );
}
