const BotPage = () => {
  return (
    <>
    <div className="h-screen w-full bg-[#1a0f2b] text-white flex flex-col">
      {/* Top Bar */}
      <div className="flex justify-between items-center px-4 py-2 bg-[#201638]">
        <span className="text-green-400 font-semibold">Working...</span>
        <button className="bg-red-500 hover:bg-red-600 px-4 py-1 rounded-lg font-semibold">
          STOP
        </button>
      </div>

      <div className="flex flex-1">
        {/* Sidebar */}
        <div className="w-72 bg-[#22163c] p-4 flex flex-col space-y-4">
          <button className="w-full bg-green-500 hover:bg-green-600 py-2 rounded-lg font-semibold">
            Connect Wallet
          </button>

          {/* System Info */}
          <div className="text-sm space-y-1">
            <p>CPU: <span className="text-gray-300">45.0%</span></p>
            <p>Memory: <span className="text-gray-300">154MB</span></p>
            <p>Network Latency: <span className="text-gray-300">12.1ms</span></p>
            <p>Buy time: <span className="text-gray-300">0.01s - 0.09s</span></p>
            <p>Wallet: <span className="text-yellow-400">0.00 SOL</span></p>
            <p>Address: <span className="text-green-400">******</span></p>
          </div>

          {/* Theme Selector */}
          <select className="w-full bg-[#2b1d4d] p-2 rounded-md text-sm">
            <option>Theme 1 - Cyber Blue</option>
          </select>

          {/* Guest User */}
          <div className="bg-gradient-to-r from-gray-800 to-black py-6 rounded-lg text-center">
            <div className="text-2xl">👤</div>
            <p className="mt-2 font-medium">Guest User</p>
          </div>

          {/* Stats */}
          <div className="text-sm space-y-1">
            <p>Win: <span className="text-green-400">0.00%</span> | 
               Lose: <span className="text-red-400">0.00%</span></p>
            <p>Losing: <span className="text-red-400">0.00 SOL</span> / 
               Win: <span className="text-green-400">0.00 SOL</span></p>
            <p>Profit: <span className="text-green-400">0.00 SOL</span></p>
            <p>Fee: <span className="text-gray-300">0.00 SOL</span></p>
            <p>Bought/Sold: <span className="text-yellow-400">36/36</span></p>
          </div>
        </div>

        {/* Main Table */}
        <div className="flex-1 p-4">
          <div className="bg-[#2b1d4d] rounded-lg overflow-hidden">
            <div className="bg-[#3a255c] text-center py-2 text-sm text-gray-300">
              Not enough privileges. Slow mode ON
            </div>

            <table className="w-full text-sm text-left">
              <thead className="bg-[#3a255c]">
                <tr>
                  <th className="px-3 py-2">Name / Symbol / Address</th>
                  <th className="px-3 py-2">Launch</th>
                  <th className="px-3 py-2">Bought Speed/Amount</th>
                  <th className="px-3 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {[...Array(10)].map((_, i) => (
                  <tr key={i} className="border-b border-[#412d66]">
                    <td className="px-3 py-2 text-blue-400">Connect Wallet</td>
                    <td className="px-3 py-2 text-gray-300">1:58:{14 + i} PM</td>
                    <td className="px-3 py-2 text-gray-300">Seen (0.{i}s)</td>
                    <td className="px-3 py-2 text-red-400">PLEASE CONNECT</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default BotPage;
