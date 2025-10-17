import "./globals.css";
import { AuthProvider } from "../components/AuthProvider";

export const metadata = {
  title: "One Meal Apart",
  description: "Wellness Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[var(--oma-cream)] text-[var(--oma-sage)]">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
