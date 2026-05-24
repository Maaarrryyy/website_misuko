import { Link } from "react-router-dom";
import { footerSections } from "./footer-data";

export const Footer = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <footer className="w-full bg-base text-text border-t border-text/10 px-safe-x pt-safe-y pb-8">
      <div className="mx-auto max-w-7xl">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-8 pb-16">
          
          <div className="flex flex-col md:col-span-5 max-w-md w-full">
            <h3 className="font-display font-medium text-sm tracking-tight mb-4 text-text uppercase md:normal-case">
              Stay up to date
            </h3>
            
            <form onSubmit={handleSubmit} className="relative w-full mb-3">
              <div className="flex border border-text/30 focus-within:border-text transition-premium bg-transparent rounded-(--radius-sharp)">
                <input
                  type="email"
                  placeholder="Your email address"
                  required
                  className="w-full bg-transparent px-4 py-3 text-sm tracking-tight placeholder:text-text/30 outline-none rounded-none"
                />
                <button
                  type="submit"
                  className="px-6 py-3 text-sm font-medium tracking-tight border-l border-text/10 hover:bg-text hover:text-base transition-premium cursor-pointer rounded-none"
                >
                  Subscribe
                </button>
              </div>
            </form>
            
            <p className="text-xs leading-relaxed tracking-tight text-text/60 font-normal">
              Subscribe to receive communications about our latest products, discount offerings and stories.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:col-span-6 md:col-start-7">
            {footerSections.map((section) => (
              <div key={section.title} className="flex flex-col gap-4">
                <h3 className="font-display font-medium text-sm tracking-tight text-text">
                  {section.title}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {section.links.map((link) => {
                    const isExternal = link.href.startsWith("http");
                    const linkClasses = "text-sm text-text/60 hover:text-text tracking-tight transition-premium inline-block py-0.5";
                    
                    return (
                      <li key={link.label}>
                        {isExternal ? (
                          <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClasses}>
                            {link.label}
                          </a>
                        ) : (
                          <Link to={link.href} className={linkClasses}>
                            {link.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-text/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-text/40 tracking-tight font-medium">
          <div>
            <span>© Misuko 2026</span>
          </div>
          
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-text transition-premium">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-text transition-premium">
              Terms
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};