import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const faqItems: FAQItem[] = [
    {
  question: "What is Best Sniper Sol Bot?",
  answer: "Best Sniper Sol Bot is a powerful decentralized application (dApp) designed to help users trade newly launched tokens on Best Sniper Sol. It provides advanced strategies for buying and selling shares on market, risk changes, and boosting new tokens in the Solana community. No coding experience is required - just fill comes with an easy-to-use interface."
    },
    {
      question: "What Do I Need to Get Started?",
  answer: "To use Best Sniper Sol Bot, you'll need the following:\n• Wallet Connection: This requires you to connect your wallet and set balances on your behalf.\n• Minimum 1 SOL on wallet: For optimal performance, we recommend using at least 2 SOL. All your SOL are used to your account, with 0.1 SOL held in your account to cover gas fees and to maintain functionality.\n• Function Fees: If you have pro SOL, its even better."
    },
    {
      question: "Pro Tip: Keep your browser tab active while using the bot. Brave switching tabs, minimizing the browser, or moving to a different window will interfere with the bot's operations.",
      answer: "For best performance, keep the bot tab active and avoid switching to other applications or closing the browser."
    },
    {
  question: "Is Best Sniper Sol Bot Safe to Use?",
      answer: "Yes, absolutely! However, trading cryptocurrencies involve without capital as to requires any available. However, for added safety, we recommend using a secondary wallet for trading and transferring profits to your secure wallet. Never store money you don't want to risk in your configured strategy."
    },
    {
  question: "How Much Does it Cost to Use Best Sniper Sol Bot?",
  answer: "Using Best Sniper Sol Bot costs 1 SOL for a 24-hour session and 4 SOL for 30 days. All profits you can keep to yourself. Cost more than 24h."
    },
    {
      question: "How Much Can I Expect?",
      answer: "Profits from trading tokens vary widely and depend on several factors, including:\n• The BOT strategies you use (spread is optional)\n• Comprehension from other snipers and final RPG spreads\n• The market cap of tokens you are targeting most\n• The volume of tokens launched that meet your filter criteria"
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="crypto-card p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 lg:mb-8 text-center">FAQ</h1>
      
      <div className="space-y-4">
        {faqItems.map((item, index) => (
          <div key={index} className="faq-item">
            <button
              data-testid={`faq-question-${index}`}
              onClick={() => toggleFAQ(index)}
              className="w-full text-left py-3 lg:py-4 text-base lg:text-lg font-semibold text-cyan-primary hover:text-cyan-secondary transition-colors flex items-center justify-between"
            >
              <span className="pr-2">{item.question}</span>
              <ChevronDown 
                className={`w-4 h-4 lg:w-5 lg:h-5 transition-transform flex-shrink-0 ${
                  openItems.includes(index) ? 'rotate-180' : ''
                }`} 
              />
            </button>
            <div 
              className={`overflow-hidden transition-all duration-300 ${
                openItems.includes(index) ? 'max-h-96 pb-3 lg:pb-4' : 'max-h-0'
              }`}
            >
              <div className="px-2 lg:px-4 text-gray-300 whitespace-pre-line text-sm sm:text-base">
                {item.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
