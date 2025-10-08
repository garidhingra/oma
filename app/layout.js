import "./globals.css";
import AuthProvider from "../components/AuthProvider";

export const metadata = {
  title: "OMA Platform",
  description: "One Meal Apart – Clinician Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
