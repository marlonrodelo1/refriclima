import { Header } from "@/components/Header";
import { Footer, CopyrightBar } from "@/components/Footer";
import { FloatingWidgets } from "@/components/FloatingWidgets";
import { SubpageHero } from "@/components/SubpageHero";

type Props = {
  title: string;
  children: React.ReactNode;
  showHero?: boolean;
};

export function SubpageLayout({ title, children, showHero = true }: Props) {
  return (
    <>
      <Header />
      <main className="flex-1">
        {showHero ? <SubpageHero title={title} /> : null}
        {children}
        <Footer />
        <CopyrightBar />
      </main>
      <FloatingWidgets />
    </>
  );
}
