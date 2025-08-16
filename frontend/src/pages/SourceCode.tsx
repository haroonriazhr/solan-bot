export default function SourceCode() {
  const sellJsCode = `const Jupiter = require('@jup-ag/api');
const { Connection, PublicKey, Keypair } = require('@solana/web3.js');
const { getAssociatedTokenAddress } = require('@solana/spl-token');

const connection = new Connection('https://api.mainnet-beta.solana.com');
const wallet = Keypair.fromSecretKey(/* your wallet key */);

async function sellToken(tokenMint, amount) {
    try {
        const jupiter = await Jupiter.load({
            connection,
            cluster: 'mainnet-beta',
            user: wallet,
        });
        
        const routes = await jupiter.computeRoutes({
            inputMint: new PublicKey(tokenMint),
            outputMint: new PublicKey('So11111111111111111111111111111111111111112'), // SOL
            amount: amount,
            slippageBps: 300, // 3%
        });
        
        const { execute } = await jupiter.exchange({
            route: routes.routesInfos[0],
        });
        
        const result = await execute();
        console.log('Transaction signature:', result);
        return result;
    } catch (error) {
        console.error('Error selling token:', error);
    }
}`;

  const scriptMjsCode = `import WebSocket from 'ws';
import { Connection, PublicKey } from '@solana/web3.js';
import { TOKEN_PROGRAM_ID, getAssociatedTokenAddress, createTransferInstruction, createAssociatedTokenAccountInstruction } from '@solana/spl-token';

const connection = new Connection('https://api.mainnet-beta.solana.com');
const ws = new WebSocket('wss://api.mainnet-beta.solana.com');

// Monitor new token launches
ws.on('open', function open() {
    ws.send(JSON.stringify({
        "jsonrpc": "2.0",
        "id": 1,
        "method": "programSubscribe",
        "params": [
            TOKEN_PROGRAM_ID.toString(),
            {
                "encoding": "jsonParsed",
                "commitment": "finalized"
            }
        ]
    }));
});

ws.on('message', async function message(data) {
    const notification = JSON.parse(data);
    if (notification.method === 'programNotification') {
        // Process new token detection
        await processNewToken(notification.params.result);
    }
});

async function processNewToken(tokenData) {
    // Implement token analysis and buying logic
    console.log('New token detected:', tokenData);
}`;

  const envCode = `SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
PRIVATE_KEY=your_wallet_private_key_here
SLIPPAGE_BPS=300`;

  const configCode = `solana config set --url https://api.mainnet-beta.solana.com`;

  const runCode = `node script.mjs`;

  return (
    <div className="crypto-card p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 lg:mb-8">💻 Source Code</h1>
      <p className="text-gray-300 mb-6 lg:mb-8 text-sm sm:text-base">
        We provide the source code for the bot, sell.js and sell.js that you can use to train. Below, you'll find the source code along with usage
        instructions. For advanced users you will need a VPS and are comfortable with JavaScript, this is a perfect solution.
      </p>
      
      {/* sell.js Code Block */}
      <div className="mb-6 lg:mb-8">
        <h2 className="text-lg sm:text-xl font-bold text-cyan-primary mb-3 lg:mb-4">sell.js</h2>
        <div className="code-block p-3 lg:p-4">
          <pre className="text-xs sm:text-sm text-gray-300 font-mono overflow-x-auto">
            <code>{sellJsCode}</code>
          </pre>
        </div>
      </div>
      
      {/* /script.mjs Code Block */}
      <div className="mb-6 lg:mb-8">
        <h2 className="text-lg sm:text-xl font-bold text-cyan-primary mb-3 lg:mb-4">/script.mjs</h2>
        <div className="code-block p-3 lg:p-4">
          <pre className="text-xs sm:text-sm text-gray-300 font-mono overflow-x-auto">
            <code>{scriptMjsCode}</code>
          </pre>
        </div>
      </div>
      
      {/* Requirements Section */}
      <div className="mb-6 lg:mb-8">
        <h2 className="text-lg sm:text-xl font-bold text-cyan-primary mb-3 lg:mb-4">Requirements</h2>
        <div className="space-y-3 lg:space-y-4 text-gray-300 text-sm sm:text-base">
          <p><strong>Node.js:</strong> JavaScript runtime built on Chrome V8 JavaScript engine.</p>
          <p><strong>Solana CLI:</strong> Command-line interface for interacting with the Solana blockchain.</p>
          <p><strong>Jupiter API:</strong> DEX aggregator for optimal trading routes on Solana.</p>
          <p><strong>Install dependencies:</strong> Run yarn install before development or pm2/supervisor before starting production to install all packages.</p>
          <p><strong>Set up your environment variables:</strong> Create a .env file in the root directory and add the following:</p>
          
          <div className="code-block p-3 lg:p-4 mt-3 lg:mt-4">
            <pre className="text-xs sm:text-sm text-gray-300 font-mono">
              <code>{envCode}</code>
            </pre>
          </div>
          
          <p><strong>Configure Solana CLI:</strong></p>
          <div className="code-block p-3 lg:p-4 mt-2">
            <pre className="text-xs sm:text-sm text-gray-300 font-mono">
              <code>{configCode}</code>
            </pre>
          </div>
          
          <p><strong>Run the Solana:</strong></p>
          <div className="code-block p-3 lg:p-4 mt-2">
            <pre className="text-xs sm:text-sm text-gray-300 font-mono">
              <code>{runCode}</code>
            </pre>
          </div>
        </div>
      </div>
      
  {/* Auto Best Sniper Sol Sniper Bot Section */}
      <div className="bg-gradient-to-r from-purple-start/20 to-cyan-primary/20 p-4 sm:p-6 rounded-lg">
  <h2 className="text-lg sm:text-xl font-bold text-cyan-primary mb-3 lg:mb-4">🎯 Auto Best Sniper Sol Sniper Bot</h2>
        <p className="text-gray-300 mb-3 lg:mb-4 text-sm sm:text-base">
          We bring cutting-edge Solana, whether you are a beginner or an experienced trader, our Best Sniper Sol Sniper Bot is designed 
          specifically for you. Leveraging our automated technology, this advanced algorithm to identify new tokens in the Solana 
          ecosystem so that you don't have a super-advanced automatic trading on the most likely opportunity.
        </p>
        <p className="text-gray-300 text-sm sm:text-base">
          When it comes to safely, you can trade with ease of mind. Our Best Sniper Sol Sniper Bot is 100% secure, and we don't store your 
          private keys in our back-end. All you need to do is link a wallet that can support up. Many of our users reported their rewards 
          now we are in closed beta, and this is your chance to reap the best rewards too much. Offering new tokens with the benefit of 
          front-running transactions in the network. Finding the best setup for millions of the three-thousand transactions happening 
          every second. "Trading to you to be confident that there's fast execution."
        </p>
      </div>
    </div>
  );
}
