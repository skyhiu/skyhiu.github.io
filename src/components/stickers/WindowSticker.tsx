import type { ReactNode } from "react";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { classNames } from "@/lib/css";
import styles from "./WindowSticker.module.css";

const layerWidths = [560, 1067] as const;
const frameHeight = 1170;
const risingLayerHeight = 1199;
const layerSizes = "(min-width: 64rem) 36rem, 100vw";

interface WindowStickerProps {
  alt: string;
  accent?: ReactNode;
  className?: string;
}

export function WindowSticker({ alt, accent, className }: WindowStickerProps) {
  return (
    <div className={classNames(styles.sticker, className)} data-toy="konata">
      <div className={styles.art}>
        <ResponsiveImage
          name="konata-jendela-frame"
          widths={layerWidths}
          width={1067}
          height={frameHeight}
          sizes={layerSizes}
          alt=""
          className={styles.frame}
          isPriority
        />
        <div className={styles.outlineWindow}>
          <div className={styles.lift}>
            <ResponsiveImage
              name="konata-jendela-outline"
              widths={layerWidths}
              width={1067}
              height={risingLayerHeight}
              sizes={layerSizes}
              alt=""
              className={styles.rising}
              isPriority
            />
          </div>
        </div>
        <div className={styles.figureWindow}>
          <div className={styles.lift}>
            <ResponsiveImage
              name="konata-jendela-figure"
              widths={layerWidths}
              width={1067}
              height={risingLayerHeight}
              sizes={layerSizes}
              alt={alt}
              className={styles.rising}
              isPriority
            />
          </div>
        </div>
      </div>
      {accent && (
        <div className={styles.accentLayer}>
          <div className={styles.lift}>{accent}</div>
        </div>
      )}
    </div>
  );
}
