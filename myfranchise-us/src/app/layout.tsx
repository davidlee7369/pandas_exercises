import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "MyFranchise US",
  description: "Search and compare US franchises with FDD-backed data",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <header className="border-b">
          <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link href="/" className="font-medium">MyFranchise US</Link>
            <nav className="text-sm flex gap-4">
              <Link href="/compare" className="hover:underline">Compare</Link>
              <Link href="/franchises/new" className="hover:underline">Add</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
