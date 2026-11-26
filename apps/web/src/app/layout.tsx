import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Win2Droid Atlas",
  description: "PC game compatibility and benchmark database for Android frontends.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
