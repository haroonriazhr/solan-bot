import { QueryClient } from "@tanstack/react-query";

// Frontend-only query client (no backend required)
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
      enabled: false, // Disable queries since this is frontend-only
    },
    mutations: {
      retry: false,
    },
  },
});

// Mock data for frontend demo
export const mockTradingData = {
  stats: {
    totalTrades: 1247,
    successRate: 87.3,
    totalProfit: 2340.75,
    avgProfitPerTrade: 15.2
  },
  recentTrades: [
    { token: 'BONK', profit: 127.45, timestamp: Date.now() - 120000 },
    { token: 'PEPE', profit: 89.32, timestamp: Date.now() - 300000 },
    { token: 'DOGE', profit: 234.67, timestamp: Date.now() - 480000 }
  ]
};
