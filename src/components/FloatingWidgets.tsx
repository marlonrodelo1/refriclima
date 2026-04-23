import Image from "next/image";
import { WhatsAppIcon } from "@/components/icons";

export function FloatingWidgets() {
  return (
    <>
      {/* Language switcher mock (Spanish flag) */}
      <div className="fixed bottom-4 left-4 z-40 flex h-8 w-12 items-center justify-center overflow-hidden rounded-sm shadow-md ring-1 ring-black/10">
        <Image
          src="/images/es.svg"
          alt="Español"
          width={48}
          height={32}
          className="h-full w-full object-cover"
        />
      </div>

      {/* WhatsApp floating button */}
      <a
        href="https://wa.me/34634330740"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat por WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  );
}
