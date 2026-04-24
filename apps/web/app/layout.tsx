import './globals.css';
import { Nav } from '@/components/Nav';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main className="mx-auto grid max-w-6xl gap-4 p-4 md:p-8">{children}</main>
      </body>
    </html>
  );
}
