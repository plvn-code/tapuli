import type { ReactNode } from "react";

/**
 * Admin lives outside the [lang] tree (its own root layout), so the storefront
 * header/footer and the language machinery never wrap the panel.
 */
export const metadata = { robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
