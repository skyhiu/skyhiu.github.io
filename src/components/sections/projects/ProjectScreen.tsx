import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { classNames, cssVariables } from "@/lib/css";
import styles from "./ProjectScreen.module.css";

type ScreenCopy = Dictionary["projects"]["screens"];

interface ProjectScreenProps {
  projectId: string;
  copy: ScreenCopy;
  className?: string;
}

const clickBars = [0.35, 0.5, 0.42, 0.7, 0.58, 0.9, 0.76];
const habitScores = ["96%", "88%", "41%"];
const pipelineCards = [3, 2, 1];
const endpoints = [
  { verb: "GET", path: "/books", status: "200" },
  { verb: "POST", path: "/loans", status: "201" },
  { verb: "PUT", path: "/loans/42/return", status: "200" },
  { verb: "GET", path: "/members/7/fines", status: "200" },
];
const fallingWords = [
  { word: "deploy", x: "12%", y: "14%" },
  { word: "async", x: "52%", y: "34%", isTyped: true },
  { word: "cache", x: "30%", y: "58%" },
  { word: "merge", x: "42%", y: "6%" },
];

function LinkShortener({ copy }: { copy: ScreenCopy }) {
  return (
    <div className={classNames(styles.app, styles.shortener)}>
      <div className={styles.browserBar}>
        <i />
        <i />
        <i />
        <span>hop301.app</span>
      </div>
      <div className={styles.shortLink}>
        <b>hop301.app/konata</b>
        <span>{copy.copy}</span>
      </div>
      <div className={styles.clickChart}>
        {clickBars.map((share, index) => (
          <span key={index} style={cssVariables({ "bar-share": share })} />
        ))}
      </div>
      <p className={styles.clickTotal}>
        <b>1.284</b> {copy.clicks}
      </p>
    </div>
  );
}

function HabitTracker({ copy }: { copy: ScreenCopy }) {
  return (
    <div className={classNames(styles.app, styles.habits)}>
      <p className={styles.habitDay}>{copy.today}</p>
      <ul className={styles.habitList}>
        {copy.habits.map((habit, index) => (
          <li key={habit} data-done={index < 2 || undefined}>
            <i />
            {habit}
            <b>{habitScores[index]}</b>
          </li>
        ))}
      </ul>
      <p className={styles.habitStreak}>{copy.streak}</p>
    </div>
  );
}

function JobBoard({ copy }: { copy: ScreenCopy }) {
  return (
    <div className={classNames(styles.app, styles.board)}>
      {copy.columns.map((column, columnIndex) => (
        <div key={column} className={styles.boardColumn} data-stage={columnIndex}>
          <p>{column}</p>
          {Array.from({ length: pipelineCards[columnIndex] }, (_, cardIndex) => (
            <i key={cardIndex} data-moving={(columnIndex === 1 && cardIndex === 1) || undefined} />
          ))}
        </div>
      ))}
    </div>
  );
}

function LibraryApi() {
  return (
    <div className={classNames(styles.app, styles.api)}>
      {endpoints.map((endpoint) => (
        <p key={`${endpoint.verb}${endpoint.path}`}>
          <b data-verb={endpoint.verb}>{endpoint.verb}</b>
          {endpoint.path}
          <em>{endpoint.status}</em>
        </p>
      ))}
    </div>
  );
}

function TypingGame() {
  return (
    <div className={classNames(styles.app, styles.game)}>
      {fallingWords.map((falling) => (
        <span
          key={falling.word}
          className={styles.fallingWord}
          data-typed={falling.isTyped || undefined}
          style={cssVariables({ "word-x": falling.x, "word-y": falling.y })}
        >
          {falling.word}
        </span>
      ))}
      <p className={styles.typedWord}>
        asy
        <i />
      </p>
      <p className={styles.gameScore}>62 WPM</p>
    </div>
  );
}

const screens: Readonly<Record<string, (copy: ScreenCopy) => ReactNode>> = {
  hop301: (copy) => <LinkShortener copy={copy} />,
  uptime: (copy) => <HabitTracker copy={copy} />,
  pipeline: (copy) => <JobBoard copy={copy} />,
  dewey: () => <LibraryApi />,
  keyfall: () => <TypingGame />,
};

export function ProjectScreen({ projectId, copy, className }: ProjectScreenProps) {
  return (
    <div className={classNames(styles.screen, className)} aria-hidden="true">
      {screens[projectId](copy)}
    </div>
  );
}
