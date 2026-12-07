import { cssVariables } from "@/lib/css";
import styles from "./WaveLetters.module.css";

interface WavePart {
  text: string;
  className?: string;
}

interface WaveLettersProps {
  parts: readonly WavePart[];
  firstLetterIndex?: number;
}

const nonBreakingSpace = " ";

function partStartIndexes(parts: readonly WavePart[], firstLetterIndex: number): number[] {
  return parts.map(
    (_, partIndex) =>
      firstLetterIndex +
      parts.slice(0, partIndex).reduce((total, part) => total + [...part.text].length, 0),
  );
}

export function WaveLetters({ parts, firstLetterIndex }: WaveLettersProps) {
  const startIndexes = partStartIndexes(parts, firstLetterIndex ?? 0);
  return (
    <>
      <span className="visually-hidden">{parts.map((part) => part.text).join("")}</span>
      <span aria-hidden="true" className={styles.letters}>
        {parts.map((part, partIndex) => (
          <span key={partIndex} className={part.className}>
            {[...part.text].map((letter, letterIndex) => (
              <span
                key={letterIndex}
                className={styles.letter}
                style={
                  firstLetterIndex === undefined
                    ? undefined
                    : cssVariables({ "letter-index": startIndexes[partIndex] + letterIndex })
                }
                data-wave-letter=""
              >
                {letter === " " ? nonBreakingSpace : letter}
              </span>
            ))}
          </span>
        ))}
      </span>
    </>
  );
}
