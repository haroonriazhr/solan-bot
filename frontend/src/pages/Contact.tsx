import { Mail } from "lucide-react";

export default function Contact() {
  return (
    <div className="crypto-card p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 lg:mb-8">🎧 Support</h1>
      
      <div className="mb-6 lg:mb-8">
        <h2 className="text-lg sm:text-xl font-semibold mb-3 lg:mb-4">Need help? Contact support!</h2>
        <p className="text-gray-300 mb-4 text-sm sm:text-base">
          If you have paid and your account has not been automatically upgraded, please contact us!
        </p>
        
        <div className="mb-4 lg:mb-6">
          <h3 className="text-cyan-primary font-semibold mb-2 flex items-center space-x-2 text-sm sm:text-base">
            <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>E-mail:</span>
          </h3>
          <a 
            href="mailto:support@bestsnipersol.com" 
            data-testid="link-support-email"
            className="text-cyan-primary hover:text-cyan-secondary transition-colors text-sm sm:text-base break-all"
          >
            support@bestsnipersol.com
          </a>
        </div>
        
        <div>
          <h3 className="text-cyan-primary font-semibold mb-2 text-sm sm:text-base">24/7 Support</h3>
          <p className="text-gray-300 text-sm sm:text-base">We provide round-the-clock support for all our users.</p>
        </div>
      </div>
    </div>
  );
}
