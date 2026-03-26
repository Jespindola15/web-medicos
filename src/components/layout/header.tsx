
"use client";

import { useState, useEffect } from "react";
import { Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const NAV_LINKS = [
  { href: "#about", label: "Sobre mí" },
  { href: "#specialties", label: "Especialidades" },
  { href: "#experience", label: "Experiencia" },
  { href: "#locations", label: "Lugares de atención" },
  { href: "#contact", label: "Contacto" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // Altura aproximada del header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "bg-white/90 backdrop-blur-md border-b py-3 shadow-sm"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a 
          href="#home" 
          onClick={handleScrollTo('#home')}
          className="text-xl font-bold tracking-tight text-primary flex items-center gap-2 group"
        >
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center transition-transform group-hover:scale-110">
            <span className="text-white text-lg font-bold">JP</span>
          </div>
          <span className="text-foreground transition-colors">Dr. Juan Pérez</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleScrollTo(link.href)}
              className="text-sm font-medium text-foreground/70 transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <Button onClick={handleScrollTo('#contact')} size="sm" className="gap-2 rounded-full">
            <Phone className="w-4 h-4" />
            Turnos
          </Button>
        </nav>

        {/* Mobile Nav via Sheet */}
        <div className="lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-foreground hover:bg-primary/10">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] border-l-primary/10">
              <SheetHeader className="border-b pb-4">
                <SheetTitle className="text-left flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                    <span className="text-white text-lg font-bold">JP</span>
                  </div>
                  Dr. Juan Pérez
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-4 mt-8">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleScrollTo(link.href)}
                    className="text-lg font-semibold text-foreground/70 hover:text-primary transition-colors border-b border-slate-50 pb-3"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-4 flex flex-col gap-4">
                  <Button onClick={handleScrollTo('#contact')} className="w-full h-12 gap-2 rounded-xl text-base">
                    <Phone className="w-4 h-4" />
                    Solicitar Turno
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    Atención personalizada y profesional
                  </p>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
