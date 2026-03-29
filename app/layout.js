import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "Ella Windsor",
  description: "Ultimate premium visual personal website"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="bg-gradient" />
        <div className="bg-grid" />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
