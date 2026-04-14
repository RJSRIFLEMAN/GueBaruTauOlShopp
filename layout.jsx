import './globals.css';

export const metadata = {
  title: 'GueBaruTauOlShop',
  description: 'Modern purple-first e-commerce experience',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
