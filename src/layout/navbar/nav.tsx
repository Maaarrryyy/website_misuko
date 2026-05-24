import { useState, useEffect } from "react";

import { cn } from "../../lib/utils";
import { DesktopNav } from "./desktop";
import { MobileNav } from "./mobile";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 ease-in-out",
        
        "bg-transparent border-b border-transparent",
        
        isScrolled && "bg-[#FAF9F5]/80 backdrop-blur-md border-b border-black/5 shadow-sm"
      )}
    >
    
      <div className="mx-auto max-w-7xl w-full">
        <DesktopNav />

        <MobileNav />
      </div>
    </header>
  );
};