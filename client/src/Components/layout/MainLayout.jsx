
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#fbf8f1]">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
