import styles from "./WaveLetters.module.css";

interface WavePart {
  text: string;
  className?: string;
}

interface WaveLettersProps {
  parts: readonly WavePart[];
}

const nonBreakingSpace = "\u00a0";

export function WaveLetters({ parts }: WaveLettersProps) {
  return (
    <>
      <span className="visually-hidden">{parts.map((part) => part.text).join("")}</span>
      <span aria-hidden="true" className={styles.letters}>
        {parts.map((part, partIndex) => (
          <span key={partIndex} className={part.className}>
            {[...part.text].map((letter, letterIndex) => (
              <span key={letterIndex} className={styles.letter} data-wave-letter="">
                {letter === " " ? nonBreakingSpace : letter}
              </span>
            ))}
          </span>
        ))}
      </span>
    </>
  );
}
