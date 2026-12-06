import { Fragment } from "react";
import { classNames, cssVariables } from "@/lib/css";
import { inkOffsetOf } from "@/lib/ink-offsets";
import styles from "./HopText.module.css";

interface HopWord {
  text: string;
  className?: string;
}

interface HopTextProps {
  words: readonly HopWord[];
  wordClassName?: string;
  playsIntro?: boolean;
}

const nonBreakingSpace = "\u00a0";

function hopShare(index: number, length: number): number {
  return Number(Math.sin((Math.PI * (index + 0.5)) / length).toFixed(3));
}

function firstLetterIndexes(words: readonly HopWord[]): number[] {
  return words.map((_, wordIndex) =>
    words.slice(0, wordIndex).reduce((total, word) => total + word.text.length, 0),
  );
}

export function HopText({ words, wordClassName, playsIntro = false }: HopTextProps) {
  const startIndexes = firstLetterIndexes(words);
  return (
    <>
      <span className="visually-hidden">{words.map((word) => word.text).join(" ")}</span>
      <span
        aria-hidden="true"
        className={classNames(styles.letters, playsIntro && styles.intro)}
        data-toy-group=""
      >
        {words.map((word, wordIndex) => (
          <Fragment key={`${wordIndex}-${word.text}`}>
            {wordIndex > 0 && " "}
            <span
              className={classNames(styles.word, wordClassName, word.className)}
              style={cssVariables({ "ink-offset": inkOffsetOf(word.text) })}
            >
              {[...word.text].map((letter, letterIndex) => {
                const index = startIndexes[wordIndex] + letterIndex;
                return (
                  <span
                    key={letterIndex}
                    className={styles.letter}
                    style={cssVariables({
                      hop: hopShare(letterIndex, word.text.length),
                      "letter-index": index,
                    })}
                  >
                    <span className={styles.key} data-toy="letter" data-toy-index={index}>
                      {letter === " " ? nonBreakingSpace : letter}
                    </span>
                  </span>
                );
              })}
            </span>
          </Fragment>
        ))}
      </span>
    </>
  );
}
