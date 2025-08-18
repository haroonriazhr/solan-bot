import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Info, ChevronDown, X } from "lucide-react";
import { useLocation } from "wouter";
interface SidebarProps {
  onClose?: () => void;
}

export default function Sidebar({ onClose }: SidebarProps) {
  const [loading, setLoading] = useState(false);
 const [, navigate] = useLocation();
  

  const handleStart = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/bot"); // redirect after loading
    }, 2000); // 2s fake loading
  };
  const [walletInfoOpen, setWalletInfoOpen] = useState(false);

  return (
    <div className="w-full lg:w-80 p-3 sm:p-4 lg:p-6 crypto-card m-1 sm:m-2 lg:m-4 lg:h-fit h-screen overflow-y-auto scrollbar-hide">
      <div className="mb-6">
        {/* Connection Status */}
        <div className="flex items-center space-x-2 mb-4 border-b-[1px] border-white/20">
          <span className="text-sm animate-pulse bg-cyan-primary text-dark-start px-2 py-1 rounded font-medium">
            ●
          </span>
          <span className="text-cyan-primary text-sm font-medium">
            Connected to Solana Mainnet
          </span>
        </div>

        <h3 className="text-white text-[14px] font-medium mb-4">
          Customize your sniper bot parameters
        </h3>

        {/* Transaction Executor */}
        <div className="mb-4">
          <Label className="flex items-center space-x-1 text-sm text-gray-300 mb-2">
            <span>Transaction Executor</span>
            <Info className="w-3 h-3" />
          </Label>
          <Select defaultValue="jito">
            <SelectTrigger
              data-testid="select-transaction-executor"
              className="w-full bg-gray-800 border-gray-600 text-white"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-gray-800">
              <SelectItem value="jito">Jito (Recommended)</SelectItem>
              <SelectItem value="standard">Standard</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Purchase Amount Range */}
        <div className="mb-4">
          <Label className="flex items-center space-x-1 text-xs sm:text-sm text-gray-300 mb-2">
            <span>Purchase Amount Range (SOL)</span>
            <Info className="w-3 h-3" />
          </Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Input
              data-testid="input-purchase-min"
              type="number"
              placeholder="0.1"
              className="bg-gray-800 border-gray-600 text-white text-xs sm:text-sm"
            />
            <Input
              data-testid="input-purchase-max"
              type="number"
              placeholder="2.5"
              className="bg-gray-800 border-gray-600 text-white text-xs sm:text-sm"
            />
          </div>
        </div>

        {/* Purchase Interval */}
        <div className="mb-4">
          <Label className="flex items-center space-x-1 text-xs sm:text-sm text-gray-300 mb-2">
            <span>Purchase Interval (seconds)</span>
            <Info className="w-3 h-3" />
          </Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Input
              data-testid="input-interval-min"
              type="number"
              placeholder="0.1"
              className="bg-gray-800 border-gray-600 text-white text-xs sm:text-sm"
            />
            <Input
              data-testid="input-interval-max"
              type="number"
              placeholder="0.5"
              className="bg-gray-800 border-gray-600 text-white text-xs sm:text-sm"
            />
          </div>
        </div>

        {/* Buy Slippage */}
        <div className="mb-4">
          <Label className="flex items-center space-x-1 text-sm text-gray-300 mb-2">
            <span>Buy Slippage (%)</span>
            <Info className="w-3 h-3" />
          </Label>
          <Input
            data-testid="input-slippage"
            type="number"
            placeholder="5"
            className="w-full bg-gray-800 border-gray-600 text-white"
          />
        </div>

        {/* Advanced Settings */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 mb-4">
          <div>
            <Label className="flex items-center space-x-1 text-xs sm:text-sm text-gray-300 mb-2">
              <span>Take Profit (%)</span>
              <Info className="w-3 h-3" />
            </Label>
            <Input
              data-testid="input-take-profit"
              type="number"
              placeholder="50"
              className="w-full bg-gray-800 border-gray-600 text-white text-xs sm:text-sm"
            />
          </div>
          <div>
            <Label className="flex items-center space-x-1 text-xs sm:text-sm text-gray-300 mb-2">
              <span>Stop Loss (%)</span>
              <Info className="w-3 h-3" />
            </Label>
            <Input
              data-testid="input-stop-loss"
              type="number"
              placeholder="15"
              className="w-full bg-gray-800 border-gray-600 text-white text-xs sm:text-sm"
            />
          </div>
        </div>

        {/* More Advanced Settings */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 mb-4">
          <div>
            <Label className="flex items-center space-x-1 text-xs sm:text-sm text-gray-300 mb-2">
              <span>Max Dev Allocation (%)</span>
              <Info className="w-4 h-4" />
            </Label>
            <Select defaultValue="30">
              <SelectTrigger
                data-testid="select-max-dev-allocation"
                className="w-full bg-gray-800 border-gray-600 text-white text-xs sm:text-sm"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-800">
                <SelectItem value="30">30%</SelectItem>
                <SelectItem value="50">50%</SelectItem>
                <SelectItem value="70">70%</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="flex items-center space-x-1 text-xs sm:text-sm text-gray-300 mb-2">
              <span>Purchase Speed</span>
              <Info className="w-3 h-3" />
            </Label>
            <Select defaultValue="instant">
              <SelectTrigger
                data-testid="select-purchase-speed"
                className="w-full bg-gray-800 border-gray-600 text-white text-xs sm:text-sm"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-800">
                <SelectItem value="instant">Instant (0.1s)</SelectItem>
                <SelectItem value="fast">Fast (0.5s)</SelectItem>
                <SelectItem value="normal">Normal (1s)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Auto-Sell Toggle */}
        <div className="mb-6">
          <div className="flex items-center space-x-3">
            <Checkbox
              data-testid="checkbox-auto-sell"
              id="auto-sell"
              className="h-5 w-5 text-cyan-primary"
            />
            <Label htmlFor="auto-sell" className="text-sm text-gray-300">
              Enable Advanced Auto-Sell
            </Label>
          </div>
        </div>

        {/* Launch Button */}
        <button
      onClick={handleStart}
      disabled={loading}
      data-testid="button-launch-bot"
      className="w-full gradient-button text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
    >
      {loading ? (
        <>
          <svg
            className="animate-spin h-5 w-5 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            ></path>
          </svg>
          Initializing Trading Engine..
        </>
      ) : (
        "🚀 Launch Trading Bot"
      )}
    </button>

        {/* Wallet Information */}
        <div className="mt-6">
          <button
            data-testid="button-wallet-info"
            onClick={() => setWalletInfoOpen(!walletInfoOpen)}
            className="w-full text-left text-cyan-primary text-sm border-b border-gray-600 pb-2 flex items-center justify-between"
          >
            <span>Wallet Information</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                walletInfoOpen ? "rotate-180" : ""
              }`}
            />
          </button>
          {walletInfoOpen && (
            <div className="mt-2 p-3 bg-gray-800/50 rounded-lg text-sm text-gray-300">
              <p>
                Connect your Solana wallet to view balance and transaction
                history.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
