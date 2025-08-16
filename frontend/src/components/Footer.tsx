import { CheckCircle, Shield, Settings } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-8 lg:mt-16">
      <div className="crypto-card p-4 sm:p-6 lg:p-8">
        <h2 className="text-xl sm:text-2xl font-bold text-center mb-6 lg:mb-8">FAQ</h2>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* FAQ Item 1 */}
          <div className="text-center">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-cyan-primary to-cyan-secondary rounded-full flex items-center justify-center mx-auto mb-3 lg:mb-4">
              <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-dark-start" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold mb-2">How fast can the bot detect new tokens?</h3>
            <p className="text-gray-300 text-xs sm:text-sm">
              Our bot can detect new token launches in as little as 0.01 seconds, giving you a significant advantage over 
              manual traders who typically take new listings after 60+ seconds.
            </p>
          </div>
          
          {/* FAQ Item 2 */}
          <div className="text-center">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-cyan-primary to-cyan-secondary rounded-full flex items-center justify-center mx-auto mb-3 lg:mb-4">
              <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-dark-start" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold mb-2">Is my wallet safe?</h3>
            <p className="text-gray-300 text-xs sm:text-sm">
              Yes, your wallet is never stored on our servers. It's only used locally in your browser to sign transactions 
              and is never transmitted to us or any third parties.
            </p>
          </div>
          
          {/* FAQ Item 3 */}
          <div className="text-center sm:col-span-2 lg:col-span-1">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-cyan-primary to-cyan-secondary rounded-full flex items-center justify-center mx-auto mb-3 lg:mb-4">
              <Settings className="w-6 h-6 sm:w-8 sm:h-8 text-dark-start" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold mb-2">Can I customize the trading strategy?</h3>
            <p className="text-gray-300 text-xs sm:text-sm">
              Yes, you can customize take profit percentages, stop loss levels, buying amounts, and many other parameters 
              to match your trading style and risk tolerance.
            </p>
          </div>
        </div>
        
        <div className="text-center mt-6 lg:mt-8 pt-6 lg:pt-8 border-t border-gray-600">
          <p className="text-gray-400 text-xs sm:text-sm">Copyright © 2025 Best Sniper Sol Sniper Bot | MEV BOT.</p>
        </div>
      </div>
    </footer>
  );
}
