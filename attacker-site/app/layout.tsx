import "./globals.css";

export const metadata = {
  title: "Attacker Site - Web Security Workshop",
  description: "Malicious site for demonstration purposes",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
