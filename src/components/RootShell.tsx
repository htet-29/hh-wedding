import "@/app/globals.css";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { fontVariables } from "@/lib/fonts";
import type { Locale } from "@/types/wedding";

interface RootShellProps {
  readonly locale: Locale;
  readonly children: ReactNode;
}

export function RootShell({ locale, children }: RootShellProps) {
  return (
    <html lang={locale} className={fontVariables}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
