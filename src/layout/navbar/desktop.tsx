import { Link } from "react-router-dom";
import { NavConfig } from "./nav-data";
import { NavItem } from "./nav-item";

export const DesktopNav = () => {
  return (
    <nav
      className="hidden md:flex w-full items-center mx-auto justify-between h-16 bg-transparent"
      aria-label="Desktop navigation"
    >
      <div className="flex items-center gap-12">
        <Link
          to="/"
          className="shrink-0 transition-premium hover:opacity-80 focus-visible:outline-2 focus-visible:outline-text"
        >
          <img
            src="/src/assets/misuko-logo_x320.webp"
            alt="misuko logo"
            className="h-12 w-auto object-contain"
            width={100}
            height={28}
            loading="eager"
          />
        </Link>

        <ul className="flex items-center gap-8">
          {NavConfig.mainLinks.map((link) => (
            <NavItem key={link.href} {...link} />
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-8">
        <button className="text-sm font-medium text-text/50 hover:text-text transition-premium cursor-pointer focus-visible:outline-2 focus-visible:outline-text rounded-none px-1">
          EN
        </button>

        <ul className="flex items-center gap-8">
          {NavConfig.utilityLinks.map((link) => (
            <NavItem key={link.href} {...link} />
          ))}
        </ul>

        <Link
          to="/cart"
          className="text-sm font-medium text-text/50 hover:text-text transition-premium focus-visible:outline-2 focus-visible:outline-text rounded-none px-1"
        >
          Cart
        </Link>
      </div>
    </nav>
  );
};