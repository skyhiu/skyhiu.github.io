import type { ReactNode } from "react";
import { SvgSymbols } from "@/components/stickers/SvgSymbols";
import { IdleMotion } from "@/components/interactions/IdleMotion";
import { PageRest } from "@/components/interactions/PageRest";
import { PlayfulPointer } from "@/components/interactions/PlayfulPointer";
import type { Locale } from "@/i18n/locales";
import { displayFont, textFont } from "@/lib/fonts";
import { restBootScript } from "@/lib/page-rest";
import { themeBootScript } from "@/lib/theme";
import "@/styles/tokens.css";
import "@/styles/themes.css";
import "@/styles/base.css";
import "@/styles/toys.css";
import "@/styles/sheet.css";

interface RootDocumentProps {
  locale: Locale;
  children: ReactNode;
}

export function RootDocument({ locale, children }: RootDocumentProps) {
  return (
    <html
      lang={locale}
      className={`${displayFont.variable} ${textFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <script dangerouslySetInnerHTML={{ __html: restBootScript }} />
      </head>
      <body>
        <SvgSymbols />
        <PageRest />
        <PlayfulPointer />
        <IdleMotion />
        {children}
      </body>
    </html>
  );
}
