import { NavLink } from "react-router-dom";
import type { NavLinkProps } from "./nav-data";
import { cn } from "../../lib/utils";

export const NavItem = ({ label, href }: NavLinkProps) => {
  return (
    <li>
      <NavLink
        to={href}
        className={({ isActive }) =>
          cn(
            "relative inline-block py-2 text-sm font-medium tracking-tight transition-premium",
            "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text focus-visible:rounded-none",
            
            isActive 
              ? "text-text font-semibold" 
              : "text-text/50 hover:text-text"
          )
        }
      >
        {({ isActive }) => (
          <>
            <span className="relative z-10">{label}</span>
            
            <span
              className={cn(
                "absolute bottom-0 left-0 h-[1.5px] w-full bg-text scale-x-0 origin-left",
                "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                isActive ? "scale-x-100" : "scale-x-0"
              )}
            />
          </>
        )}
      </NavLink>
    </li>
  );
};