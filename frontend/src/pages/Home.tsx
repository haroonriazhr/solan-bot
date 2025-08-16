import { Play } from "lucide-react";
// import VideoPlayer from "../components/Youtube";

export default function Home() {
  return (
    <div className="crypto-card p-3 sm:p-4 md:p-6 lg:p-8 mb-4 sm:mb-6 lg:mb-8">
  <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 leading-tight">Welcome to the Best Sniper Sol Solana Trading Bot!</h1>
      <p className="text-gray-300 text-xs text-center sm:text-sm md:text-base lg:text-lg mb-4 sm:mb-6 lg:mb-8 leading-relaxed">
  This bot is designed for trading and buying new token launches on Best Sniper Sol. It includes advanced 
        strategies for buying and selling shares on market, risk changes, and boosting new tokens in the Solana community.
      </p>
      
      {/* Video placeholder with play button */}
      <div className="relative mb-4 sm:mb-6 lg:mb-8 rounded-lg sm:rounded-xl overflow-hidden bg-gradient-to-r from-purple-start to-purple-end p-0.5 sm:p-1">
        <div className="bg-gray-900 rounded-md sm:rounded-lg relative h-32 sm:h-48 md:h-64 lg:h-96 flex items-center justify-center">
          {/* Mock trading interface background */}
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 opacity-80"></div>
          <div className="absolute top-2 sm:top-4 left-2 sm:left-4 text-cyan-primary font-mono text-xs sm:text-sm">TRADING BOT</div>
          <div className="absolute top-2 sm:top-4 right-2 sm:right-4 text-green-400 font-mono text-sm sm:text-lg">+927$</div>
          <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 text-white font-mono text-xs">PER 3 MINUTES</div>
          
          {/* Play button */}
          <button 
            data-testid="button-play-video"
            className="relative z-10 w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors touch-manipulation"
          >
            <Play className="w-4 h-4 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-white ml-0.5 sm:ml-1" fill="white" />
          </button>
          
          {/* Mock chart lines */}
          <div className="absolute bottom-0 left-0 right-0 h-10 sm:h-20 opacity-30">
            <div className="h-full bg-gradient-to-t from-cyan-primary to-transparent"></div>
          </div>
        </div>
      </div>
      {/* <VideoPlayer videoId="2-947UhLRW4"/> */}
  

      
      {/* Features Section */}
        <div className="mb-6 lg:mb-8">
        <h2 className="text-xl sm:text-2xl font-bold text-cyan-primary mb-4 lg:mb-6">🔍 Overview</h2>
        <p className="text-gray-300 mb-4 lg:mb-6 text-sm sm:text-base">
          Introducing the token auto-buy feature on the Best Sniper Sol platform! By leveraging this smart engine and 
          market buy strategies, the bot analyses new in-coming tokens and executes advantageous buys. Furthermore, 
          it ensures optimal profit taking, and makes tremendous outcomes for you to make money regardless of the token's size, ensuring efficient strategies for the biggest volume and the best profit.
        </p>
        
        <h3 className="text-lg sm:text-xl font-bold text-cyan-primary mb-3 lg:mb-4">📊 Trading Strategy</h3>
        <p className="text-gray-300 mb-4 lg:mb-6 text-sm sm:text-base">
          Our bot implements sophisticated trading strategy to ensure optimal performance.
        </p>
        
        <div className="space-y-3 lg:space-y-4">
          <div className="flex items-start space-x-2 lg:space-x-3">
            <span className="text-cyan-primary font-bold text-sm sm:text-base">Sniper Bot:</span>
            <span className="text-gray-300 text-sm sm:text-base">The bot snipe Best Sniper Sol to instantly new token pairs with favorable trading curves and execrations.</span>
          </div>
          
          <div className="flex items-start space-x-2 lg:space-x-3">
            <span className="text-cyan-primary font-bold text-sm sm:text-base">Monitoring:</span>
            <span className="text-gray-300 text-sm sm:text-base">Once a token is purchased, the bot continuously monitors the market cap and trading curve indicators to determine the optimal buying moments.</span>
          </div>
          
          <div className="flex items-start space-x-2 lg:space-x-3">
            <span className="text-cyan-primary font-bold text-sm sm:text-base">Stop Loss:</span>
            <span className="text-gray-300 text-sm sm:text-base">The bot will cut off 15% of trades if the market cap falls by 15% to minimize losses.</span>
          </div>
          
          <div className="flex items-start space-x-2 lg:space-x-3">
            <span className="text-cyan-primary font-bold text-sm sm:text-base">Monitoring Circle:</span>
            <span className="text-gray-300 text-sm sm:text-base">The bot will cut off 75% of the tokens if the bonding reached a critical level, keeping 25% as a booking spot for potential higher gains.</span>
          </div>
        </div>
      </div>
      
      {/* Security Features */}
      <div className="mb-6 lg:mb-8">
        <h3 className="text-lg sm:text-xl font-bold text-cyan-primary mb-3 lg:mb-4">🔒 Security Features</h3>
        <div className="space-y-2 lg:space-y-3">
          <div className="flex items-start space-x-2 lg:space-x-3">
            <span className="text-cyan-primary">•</span>
            <span className="text-gray-300 text-sm sm:text-base">Encrypted Connections: All communications between your browser and our servers are encrypted.</span>
          </div>
          <div className="flex items-start space-x-2 lg:space-x-3">
            <span className="text-cyan-primary">•</span>
            <span className="text-gray-300 text-sm sm:text-base">Secure Transactions: We never store or your wallet details to any brain.</span>
          </div>
          <div className="flex items-start space-x-2 lg:space-x-3">
            <span className="text-cyan-primary">•</span>
            <span className="text-gray-300 text-sm sm:text-base">Open Source: Our code is open for review to ensure transparency and security.</span>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="mb-6 lg:mb-8">
        <h3 className="text-lg sm:text-xl font-bold text-cyan-primary mb-3 lg:mb-4">🛠️ How It Works</h3>
        <div className="space-y-2 lg:space-y-3">
          <p className="text-gray-300 text-sm sm:text-base">1. Configure your buying parameters (amount, interval, slippage).</p>
          <p className="text-gray-300 text-sm sm:text-base">2. Set your profit-taking and stop-loss levels.</p>
          <p className="text-gray-300 text-sm sm:text-base">3. Submit the bot and let it scan for new tokens.</p>
          <p className="text-gray-300 text-sm sm:text-base">4. The bot will automatically buy when it detects favorable tokens.</p>
          <p className="text-gray-300 text-sm sm:text-base">5. It will monitor and sell according to your configured strategy.</p>
          <p className="text-gray-300 text-sm sm:text-base bg-gray-900 p-4 border-l-4 rounded-2xl border-cyan-300">With these strategies, the Best Sniper Sol Trading Bot ensures you stay ahead in the fast-paced world of Solana trading, maximizing profits while minimizing risks.</p>
        </div>
      </div>

      {/* High-Speed Sniper Bot */}
      <div className="mb-6 lg:mb-8">
        <h3 className="text-lg sm:text-xl font-bold text-cyan-primary mb-3 lg:mb-4">🚀 High-Speed Sniper Bot</h3>
        <p className="text-gray-300 mb-4 lg:mb-6 text-sm sm:text-base">
          If you are looking for a fast and reliable way to capitalize on trending tokens on Best Sniper Sol, our Sniper Bot is the ultimate tool for you. Designed for both beginners and experienced traders, our bot offers a seamless and user-friendly experience, allowing you to customize your trading strategy and start sniping tokens in just a few clicks.
        </p>
        <p className="text-gray-300 mb-4 lg:mb-6 text-sm sm:text-base">
          With our High-Speed Best Sniper Sol Sniper Bot, you don’t need to be a crypto expert to stay ahead of the game. Whether you are looking to snipe new launches or ride the wave of trending tokens, our bot ensures you never miss an opportunity. Plus, we prioritize your security and privacy—every transaction is protected by advanced encryption, so you can trade with confidence knowing your assets are safe.
        </p>
      </div>
    </div>
  );
}
