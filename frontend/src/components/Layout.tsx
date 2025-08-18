// import { useState } from "react";
// // import { useLocation } from "wouter";
// import Sidebar from "./Sidebar";
// import Header from "./Header";
// import Footer from "./Footer";
// import { Menu, X } from "lucide-react";

// interface LayoutProps {
//   children: React.ReactNode;
// }

// export default function Layout({ children }: LayoutProps) {
//   const [mobileNavOpen, setMobileNavOpen] = useState(false);
//   // const [location] = useLocation();
//   // const isHomePage = location === "/";

//   return (
//     <div className="flex flex-col min-h-screen p-2 sm:p-4 lg:p-4">
//       {/* HEADER - mobile and desktop */}
//       <div className="relative ">
//         {/* Mobile Header */}
//         <div className="lg:hidden bg-card-bg border-b border-card-border  flex items-center justify-between">
//           <div className="flex items-center space-x-1 sm:space-x-2">
//             <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-r from-purple-start to-purple-end"></div>
//             <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-r from-cyan-primary to-cyan-secondary"></div>
//             <span className="text-sm sm:text-lg font-bold text-cyan-primary truncate max-w-[140px] sm:max-w-none">
//               PUMPFUNSNIPER
//             </span>
//           </div>
//           <button
//             data-testid="button-mobile-menu"
//             onClick={() => setMobileNavOpen(!mobileNavOpen)}
//             className="text-white p-1.5 sm:p-2 hover:bg-gray-700 rounded touch-manipulation"
//           >
//             {mobileNavOpen ? (
//               <X className="w-5 h-5 sm:w-6 sm:h-6" />
//             ) : (
//               <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
//             )}
//           </button>
//         </div>

//         {/* Desktop Header */}
//         <div className="hidden lg:block">
//           <Header />
//         </div>
//       </div>

//       {/* Mobile Nav Overlay */}
//       {mobileNavOpen && (
//         <div
//           className="mobile-nav-overlay lg:hidden"
//           onClick={() => setMobileNavOpen(false)}
//         >
//           <div
//             className="mobile-nav-panel"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <Header isMobileNav={true} onClose={() => setMobileNavOpen(false)} />
//           </div>
//         </div>
//       )}

//       {/* MAIN CONTENT (Sidebar + page content) */}
//       <div className="flex flex-1 it flex-col gap-1 lg:flex-row">
//         {/* Sidebar for desktop */}
//           <div className="hidden lg:block lg:w-85 lg:flex-shrink-0">
//             <Sidebar />
//           </div>

//         {/* Page content */}
//         <div className="flex-1 flex flex-col min-w-0 p-2 sm:p-4 lg:p-4">
//           {/* Mobile Sidebar (above content) */}
          
//             <div className="lg:hidden mb-4 sm:mb-6">
//               <Sidebar />
//             </div>

//           <main className="flex-1 mb-6 sm:mb-8 lg:mb-16">{children}</main>
//         </div>
//       </div>

//       {/* FOOTER - always outside */}
//       <Footer />
//     </div>
//   );
// }

import { useState } from "react";
import { useLocation } from "wouter";   // ✅ enable this
import Sidebar from "./Sidebar";
import Header from "./Header";
import Footer from "./Footer";
import { Menu, X } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [location] = useLocation();   // ✅ current route
  const hideSidebar = location === "/bot";  // ✅ condition

  return (
    <div className="flex flex-col min-h-screen p-2 sm:p-4 lg:p-4">
      {/* HEADER */}
      <div className="relative ">
        {/* Mobile Header */}
        <div className="lg:hidden bg-card-bg border-b border-card-border flex items-center justify-between">
          <div className="flex items-center space-x-1 sm:space-x-2">
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-r from-purple-start to-purple-end"></div>
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-r from-cyan-primary to-cyan-secondary"></div>
            <span className="text-sm sm:text-lg font-bold text-cyan-primary truncate max-w-[140px] sm:max-w-none">
              PUMPFUNSNIPER
            </span>
          </div>
          <button
            data-testid="button-mobile-menu"
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            className="text-white p-1.5 sm:p-2 hover:bg-gray-700 rounded touch-manipulation"
          >
            {mobileNavOpen ? (
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            ) : (
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            )}
          </button>
        </div>

        {/* Desktop Header */}
        <div className="hidden lg:block">
          <Header />
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      {mobileNavOpen && (
        <div
          className="mobile-nav-overlay lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        >
          <div
            className="mobile-nav-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <Header isMobileNav={true} onClose={() => setMobileNavOpen(false)} />
          </div>
        </div>
      )}

      {/* MAIN CONTENT (Sidebar + page content) */}
      <div className="flex flex-1 flex-col gap-1 lg:flex-row">
        {/* Sidebar only if not /bot */}
        {!hideSidebar && (
          <>
            {/* Desktop Sidebar */}
            <div className="hidden lg:block lg:w-85 lg:flex-shrink-0">
              <Sidebar />
            </div>

            {/* Mobile Sidebar */}
            <div className="lg:hidden mb-4 sm:mb-6">
              <Sidebar />
            </div>
          </>
        )}

        {/* Page content */}
        <div className="flex-1 flex flex-col min-w-0 p-2 sm:p-4 lg:p-4">
          <main className="flex-1 mb-6 sm:mb-8 lg:mb-16">{children}</main>
        </div>
      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
