import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ShoppingBag } from "lucide-react";
import { NavConfig } from "./nav-data";
import { cn } from "../../lib/utils";

export const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const cartItemsCount = 0;

  return (
    <div className="flex md:hidden w-full items-center justify-between h-16 bg-transparent z-50 relative">
      
      <Link to="/" onClick={() => setIsOpen(false)} className="shrink-0">
        <img 
          src="/src/assets/misuko-logo_x320.webp" 
          alt="misuko logo" 
          className="h-5 w-auto object-contain"
          width={85}
          height={20}
        />
      </Link>

      <div className="flex items-center gap-2">
        <Link 
          to="/cart" 
          onClick={() => setIsOpen(false)}
          className="relative p-2 text-text hover:opacity-75 transition-premium"
        >
          <ShoppingBag className="h-6 w-6 stroke-[1.2]" />
          <span className="absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-bold tracking-tighter text-text">
            {cartItemsCount}
          </span>
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-text focus:outline-none cursor-pointer z-50 relative"
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? (
            <X className="h-6 w-6 stroke-[1.2] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] rotate-0" />
          ) : (
            <Menu className="h-6 w-6 stroke-[1.2] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
          )}
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-40 bg-base px-4 flex flex-col justify-between pb-8 pt-16 animate-in fade-in slide-in-from-top duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
          
          <div className="absolute top-0 inset-x-0 h-16 px-4 flex items-center justify-between pointer-events-none">
            <div className="pointer-events-auto">
              <img 
                src="/src/assets/misuko-logo_x320.webp" 
                alt="misuko logo" 
                className="h-5 w-auto object-contain"
                width={85}
                height={20}
              />
            </div>
          </div>

          <nav className="w-full mt-4">
            <ul className="flex flex-col divide-y divide-text/10 border-y border-text/10">
              {[...NavConfig.mainLinks, ...NavConfig.utilityLinks].map((link) => (
                <li key={link.href} className="w-full">
                  <NavLink
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "flex w-full py-5 text-xl font-medium tracking-tight transition-premium active:bg-text/5",
                        isActive ? "text-text font-semibold" : "text-text/80"
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-between border-t border-text/10 pt-6">
            <span className="text-sm font-medium text-text/40 tracking-tight">Language</span>
            <button className="text-sm font-bold text-text bg-text/5 px-4 py-2 rounded-none border border-text/10 cursor-pointer hover:bg-text/10 transition-premium">
              EN
            </button>
          </div>
        </div>
      )}
    </div>
  );
};