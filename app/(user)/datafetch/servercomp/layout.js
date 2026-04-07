import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html className="bg-black">
      <body>{children}</body>
    </html>
  );
}
