import 'bootstrap/dist/css/bootstrap.min.css';

export const metadata = {
  title: "Zayka Recipe Finder",
  description: "Crafted by Hira Malik",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ backgroundColor: "#fdfdfd" }}>{children}</body>
    </html>
  );
}