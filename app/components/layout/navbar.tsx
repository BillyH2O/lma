"use client";

import { useState, useEffect } from "react";
import { MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Image from "next/image";
import Link from "next/link";
import { navbarData } from "./data/navbar";

type NavbarProps = {
  solid?: boolean
}

export const Navbar = ({ solid = false }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLElement>, href: string) => {
    // Si c'est un lien d'ancre (commence par #)
    if (href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        // Fermer le menu mobile si ouvert
        setIsSheetOpen(false);
        
        // Petit délai pour laisser le menu se fermer avant de scroller
        setTimeout(() => {
          const navbarHeight = 80; // Hauteur approximative de la navbar
          const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  };

  const isSolid = solid || isScrolled;

  return (
    <section
      className={`py-4 px-4 md:px-10 xl:px-20 w-full fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSolid ? "bg-black/70 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto">
        <nav className="relative flex items-center max-w-7xl mx-auto">
          {/* Logo à gauche sur mobile, centré sur desktop */}
          <div className="lg:absolute lg:left-1/2 lg:transform lg:-translate-x-1/2">
            <a
              href={navbarData.logo.href}
              className="flex items-center gap-2"
            >
              <Image 
                src={navbarData.logo.src} 
                alt={navbarData.logo.alt} 
                width={navbarData.logo.width} 
                height={navbarData.logo.height} 
              />
            </a>
          </div>

          {/* Éléments texte à gauche (desktop seulement) */}
          <div className="hidden lg:flex items-center gap-6 flex-1">
            <NavigationMenu>
              <NavigationMenuList>
                {navbarData.menuItems.map((item, index) => (
                  <NavigationMenuItem key={index}>
                    {item.hasDropdown ? (
                      <>
                        <NavigationMenuTrigger className={`text-lg! bg-transparent hover:bg-transparent focus:bg-transparent data-active:bg-transparent data-[state=open]:bg-transparent transition-colors duration-300 ${
                          isSolid ? "text-foreground" : "text-white"
                        }`}>
                          {item.label}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent className="bg-popover border shadow-md">
                          <div className="grid w-[600px] grid-cols-2 p-3">
                            
                          </div>
                        </NavigationMenuContent>
                      </>
                    ) : (
                      <NavigationMenuLink
                        href={item.href}
                        onClick={(e) => handleSmoothScroll(e, item.href)}
                        className={`${navigationMenuTriggerStyle()} text-lg! bg-transparent hover:bg-transparent focus:bg-transparent data-active:bg-transparent transition-colors duration-300 ${
                          isSolid ? "text-foreground" : "text-white"
                        }`}
                      >
                        {item.label}
                      </NavigationMenuLink>
                    )}
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Boutons à droite (desktop seulement) */}
          <div className="hidden lg:flex items-center gap-4">
            {navbarData.buttons.CTA1.href.startsWith('#') ? (
              <a 
                href={navbarData.buttons.CTA1.href}
                onClick={(e) => handleSmoothScroll(e, navbarData.buttons.CTA1.href)}
              >
                <Button variant={navbarData.buttons.CTA1.variant as "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"} className="bg-white text-black hover:bg-white/80 hover:cursor-pointer">
                  {navbarData.buttons.CTA1.label}
                </Button>
              </a>
            ) : (
              <Link href={navbarData.buttons.CTA1.href}>
                <Button variant={navbarData.buttons.CTA1.variant as "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"} className="bg-white text-black hover:bg-white/80 hover:cursor-pointer">
                  {navbarData.buttons.CTA1.label}
                </Button>
              </Link>
            )}
            {navbarData.buttons.CTA2.href.startsWith('#') ? (
              <a 
                href={navbarData.buttons.CTA2.href}
                onClick={(e) => handleSmoothScroll(e, navbarData.buttons.CTA2.href)}
              >
                <Button variant={navbarData.buttons.CTA2.variant as "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"} className="bg-primary text-white hover:bg-primary/80 hover:cursor-pointer">
                  {navbarData.buttons.CTA2.label}
                </Button>
              </a>
            ) : (
              <Link href={navbarData.buttons.CTA2.href}>
                <Button variant={navbarData.buttons.CTA2.variant as "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"} className="bg-primary text-white hover:bg-primary/80 hover:cursor-pointer">
                  {navbarData.buttons.CTA2.label}
                </Button>
              </Link>
            )}
          </div>

          {/* Menu hamburger à droite (mobile seulement) */}
          <div className="ml-auto  lg:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MenuIcon className="h-4 w-4" />
                </Button>
              </SheetTrigger>
            <SheetContent side="top" className="max-h-screen overflow-auto">
              <SheetHeader>
                <SheetTitle>
                  <a
                    href={navbarData.logo.href}
                    className="flex items-center gap-2"
                  >
                    <Image
                      src={navbarData.logo.src}
                      alt={navbarData.logo.alt}
                      width={navbarData.logo.width}
                      height={navbarData.logo.height}
                      className="h-12 w-auto"
                    />
                  </a>
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col p-4">
                
                <div className="flex flex-col gap-6">
                  {navbarData.mobileMenuItems.map((item, index) => (
                    <a 
                      key={index} 
                      href={item.href} 
                      onClick={(e) => handleSmoothScroll(e, item.href)}
                      className="font-medium"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
                <div className="mt-6 flex flex-col gap-4">
                  {navbarData.buttons.CTA1.href.startsWith('#') ? (
                    <a 
                      href={navbarData.buttons.CTA1.href}
                      onClick={(e) => handleSmoothScroll(e, navbarData.buttons.CTA1.href)}
                    >
                      <Button variant={navbarData.buttons.CTA1.variant as "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"} className="w-full hover:cursor-pointer">
                        {navbarData.buttons.CTA1.label}
                      </Button>
                    </a>
                  ) : (
                    <Link href={navbarData.buttons.CTA1.href}>
                      <Button variant={navbarData.buttons.CTA1.variant as "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"} className="w-full hover:cursor-pointer">
                        {navbarData.buttons.CTA1.label}
                      </Button>
                    </Link>
                  )}
                  {navbarData.buttons.CTA2.href.startsWith('#') ? (
                    <a 
                      href={navbarData.buttons.CTA2.href}
                      onClick={(e) => handleSmoothScroll(e, navbarData.buttons.CTA2.href)}
                    >
                      <Button variant={navbarData.buttons.CTA2.variant as "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"} className="w-full text-white hover:cursor-pointer">
                        {navbarData.buttons.CTA2.label}
                      </Button>
                    </a>
                  ) : (
                    <Link href={navbarData.buttons.CTA2.href}>
                      <Button variant={navbarData.buttons.CTA2.variant as "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"} className="w-full text-white hover:cursor-pointer">
                        {navbarData.buttons.CTA2.label}
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </section>
  );
};
