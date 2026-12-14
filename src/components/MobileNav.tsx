"use client";

import {
  LocaleSwitcher,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components";
import { RiMenu3Fill } from "react-icons/ri";
import { Link, usePathname } from "@/i18n/navigation";

import { useState } from "react";

export const MobileNav = ({locale}:{locale:'es' |'en'}) => {
  const [toggle, setToggle] = useState<boolean>(false);
  const pathname = usePathname();
  const links = [
    { name_es: "Home" ,name_en: "home", path: "/" },
    { name_es: "Servicios" ,name_en: "services", path: "/services" },
    { name_es: "Resumen" ,name_en: "resume", path: "/resume" },
    { name_es: "Trabajos" ,name_en: "work", path: "/work" },
    { name_es: "Contacto" ,name_en: "contact", path: "/contact" },
  ] as const;
  return (
    <Sheet open={toggle} onOpenChange={(open) => setToggle(open)}>
      <SheetTrigger className="flex justify-center items-center">
        <RiMenu3Fill className="text-[2rem] text-accent" />
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetTitle className="my-28 text-center text-2xl">
          <Link href="/" onClick={() => setToggle(false)}>
            <h1 className="text-4xl font-semibold text-white">
              Fer <span className="text-accent">A.</span>
            </h1>
          </Link>
        </SheetTitle>
        <SheetDescription aria-label="hidden"></SheetDescription>
        <nav className="flex flex-col items-center gap-4 h-sreen">
          <LocaleSwitcher mobile={true} />
          {links.map((link, index) => (
            <Link
              onClick={() => setToggle(false)}
              key={index}
              href={link.path}
              className={`${
                link.path === pathname && "text-accent border-b-2 border-accent"
              }text-xl capitalize hover:text-accent transition-all`}
            >
              {locale === "es" ? link.name_es : link.name_en}
            </Link>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
};
