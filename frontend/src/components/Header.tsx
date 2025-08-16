import { Link, useLocation } from "wouter";
import { Home, DollarSign, HelpCircle, Code, Phone, X } from "lucide-react";

interface HeaderProps {
  isMobileNav?: boolean;
  onClose?: () => void;
}

export default function Header({ isMobileNav = false, onClose }: HeaderProps) {
  const [location] = useLocation();

  const navItems = [
    { path: "/", icon: Home, label: "Home", shortLabel: "Home" },
    { path: "/prices", icon: DollarSign, label: "Prices", shortLabel: "Prices" },
    { path: "/faq", icon: HelpCircle, label: "FAQ", shortLabel: "FAQ" },
    { path: "/source-code", icon: Code, label: "Source Code", shortLabel: "Code" },
    { path: "/contact", icon: Phone, label: "Contact", shortLabel: "Contact" },
  ];

  if (isMobileNav) {
    return (
      <div className="p-4">
        {/* Mobile Nav Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-start to-purple-end"></div>
            <div className="w-6 h-6 rounded-full bg-gradient-to-r from-cyan-primary to-cyan-secondary"></div>
            <span className="text-lg font-bold text-cyan-primary">PUMPFUNSNIPER</span>
          </div>
          <button
            data-testid="button-close-mobile-nav"
            onClick={onClose}
            className="text-gray-400 hover:text-white p-1"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        {/* Vertical Navigation */}
        <nav className="space-y-2">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <button
                data-testid={`nav-mobile-${item.path === "/" ? "home" : item.path.substring(1)}`}
                onClick={onClose}
                className={`nav-link w-full text-left px-4 py-3 rounded text-base transition-all duration-200 flex items-center space-x-3 ${
                  location === item.path ? "active" : ""
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.shortLabel}</span>
              </button>
            </Link>
          ))}
        </nav>
      </div>
    );
  }

  return (
    <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 lg:mb-8 space-y-4 sm:space-y-0">
      {/* Logo - Hidden on mobile since it's in mobile header */}
      <div className="hidden lg:flex items-center justify-self-start space-x-2">
        <span className="text-xl font-bold text-cyan-primary ml-2">PUMPFUNSNIPER</span>
      </div>
      
      {/* Navigation */}
      <nav className="flex flex-wrap gap-1 sm:gap-2">
        {navItems.map((item) => (
          <Link key={item.path} href={item.path}>
            <button
              data-testid={`nav-${item.path === "/" ? "home" : item.path.substring(1)}`}
              className={`nav-link px-1.5 sm:px-2 md:px-4 py-1.5 sm:py-2 rounded text-xs sm:text-sm transition-all duration-200 whitespace-nowrap ${
                location === item.path ? "active" : ""
              }`}
            >
              <span className="sm:hidden text-xs">{item.shortLabel}</span>
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          </Link>
        ))}
      </nav>
    </header>
  );
}
