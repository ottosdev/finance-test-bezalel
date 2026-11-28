import type { ReactNode } from "react";
import "./globals.css";

// App shell (T-16): one dark theme, content centered as in the prototype.
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <main className="mx-auto w-full max-w-[760px] px-4 py-8 sm:px-8">{children}</main>
      </body>
    </html>
  );
}
