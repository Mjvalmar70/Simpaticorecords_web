import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PlayerProvider from "@/components/player/PlayerProvider";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <PlayerProvider>
      <Header />
      <main>{children}</main>
      <Footer />
    </PlayerProvider>
  );
}
