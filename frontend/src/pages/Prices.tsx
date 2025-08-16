import { Button } from "@/components/ui/button";

export default function Prices() {
  const pricingPlans = [
    { duration: "1 hour", price: "Temporarily free", fee: "4%", disabled: false },
    { duration: "6 hours", price: "0.5 SOL", fee: "3%", disabled: false },
    { duration: "1 Day", price: "1 SOL", fee: "2%", disabled: false },
    { duration: "7 Days", price: "2 SOL", fee: "1%", disabled: false },
    { duration: "15 Days", price: "3 SOL", fee: "0.5%", disabled: false },
    { duration: "30 Days", price: "4 SOL", fee: "0.0%", disabled: false },
  ];

  return (
    <div className="crypto-card p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 lg:mb-8 text-center">Pricing Plans</h1>
      
      {/* Mobile Card Layout */}
      <div className="sm:hidden space-y-4 mb-6">
        {pricingPlans.map((plan, index) => (
          <div key={index} className="bg-gray-800/50 rounded-lg p-4 border border-gray-600">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-semibold text-white">{plan.duration}</h3>
                <p className="text-cyan-primary font-semibold">{plan.price}</p>
              </div>
              <Button 
                data-testid={`button-buy-${plan.duration.toLowerCase().replace(/\s+/g, '-')}`}
                className="buy-button px-4 py-2 rounded font-semibold text-sm"
                disabled={plan.disabled}
              >
                BUY
              </Button>
            </div>
            <p className="text-gray-300 text-sm">Transaction Fee: {plan.fee}</p>
          </div>
        ))}
      </div>

      {/* Desktop Table Layout */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-cyan-primary/30">
              <th className="py-3 lg:py-4 px-3 lg:px-6 font-semibold text-gray-300 text-sm lg:text-base">Duration</th>
              <th className="py-3 lg:py-4 px-3 lg:px-6 font-semibold text-gray-300 text-sm lg:text-base">Price</th>
              <th className="py-3 lg:py-4 px-3 lg:px-6 font-semibold text-gray-300 text-sm lg:text-base">Transaction Fee</th>
              <th className="py-3 lg:py-4 px-3 lg:px-6 font-semibold text-gray-300 text-sm lg:text-base">Action</th>
            </tr>
          </thead>
          <tbody className="text-white">
            {pricingPlans.map((plan, index) => (
              <tr key={index} className="border-b border-gray-600">
                <td className="py-3 lg:py-4 px-3 lg:px-6 text-sm lg:text-base">{plan.duration}</td>
                <td className="py-3 lg:py-4 px-3 lg:px-6 text-sm lg:text-base">{plan.price}</td>
                <td className="py-3 lg:py-4 px-3 lg:px-6 text-sm lg:text-base">{plan.fee}</td>
                <td className="py-3 lg:py-4 px-3 lg:px-6">
                  <Button 
                    data-testid={`button-buy-${plan.duration.toLowerCase().replace(/\s+/g, '-')}`}
                    className="buy-button px-4 lg:px-6 py-2 rounded font-semibold text-sm lg:text-base"
                    disabled={plan.disabled}
                  >
                    BUY
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-6 lg:mt-8 p-4 sm:p-6 bg-gray-800/50 rounded-lg">
        <h3 className="text-cyan-primary font-bold mb-4 text-sm sm:text-base">Before you pay, read the information below.</h3>
        <div className="space-y-3 text-sm text-gray-300">
          <div className="flex items-start space-x-2">
            <span className="text-green-400">✓</span>
            <span>After you pay, your SOL address will be upgraded automatically in 1-5 minutes and you need to REFRESH THE PAGE BEFORE TRYING AGAIN.</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-green-400">✓</span>
            <span>We will upgrade the SOL address within which you've paid to access all payments.</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-green-400">✓</span>
            <span>When you start the bot, use your Solana address from which you made the payment.</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-green-400">✓</span>
            <span>Send the EXACT amount as listed in the prices. For example, if the package costs 1.00 SOL, do not send 1.08 SOL or 2.01 SOL.</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-red-400">✗</span>
            <span>If you accidentally send the wrong amount, contact us.</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-red-400">✗</span>
            <span>Do not pay from someone else's account or from an exchange account.</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-red-400">✗</span>
            <span>Pay from your own account.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
