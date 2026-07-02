import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
          ? "bg-slate-950/80 backdrop-blur-lg border-b border-slate-800"
          : "bg-slate-950/20 backdrop-blur-sm"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-1 group cursor-pointer">
            <img
              src="/logo.png"
              alt="CodeFlow"
              className="w-6 h-6 sm:w-8 sm:h-8"
            />
            <span className="text-lg sm:text-xl md:text-2xl font-medium">
              <span className="text-white">Code</span>
              <span className="text-blue-400">Flow</span>
            </span>
          </div>

          {/* Desktop NavLinks */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-5">
            <a href="#features" className="text-gray-300 hover:text-white text-sm lg:text-base">
              ฟีเจอร์
            </a>
            <a href="#pricing" className="text-gray-300 hover:text-white text-sm lg:text-base">
              ราคา
            </a>
            <a href="#testimonials" className="text-gray-300 hover:text-white text-sm lg:text-base">
              รีวิว
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-gray-300 hover:text-white"
            aria-label="Toggle menu"
            onClick={() => setMobileMenuIsOpen((prev) => !prev)}
          >
            {mobileMenuIsOpen ? (
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            ) : (
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuIsOpen && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 animate-in slide-in-from-top">
          <div className="px-4 py-4 sm:py-6 space-y-3 sm:space-y-4 flex flex-col">
            <a
              href="#features"
              className="text-gray-300 hover:text-white text-sm lg:text-base"
              onClick={() => setMobileMenuIsOpen(false)}
            >
              ฟีเจอร์
            </a>
            <a
              href="#pricing"
              className="text-gray-300 hover:text-white text-sm lg:text-base"
              onClick={() => setMobileMenuIsOpen(false)}
            >
              ราคา
            </a>
            <a
              href="#testimonials"
              className="text-gray-300 hover:text-white text-sm lg:text-base"
              onClick={() => setMobileMenuIsOpen(false)}
            >
              รีวิว
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
