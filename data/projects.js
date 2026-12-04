/* ==========================================================================
   Portfolio Project Data — Jubayir Haider (@JUBAYIR69)
   Plain, accurate descriptions matched directly to each repository & live app.
   ========================================================================== */

window.PORTFOLIO_PROJECTS = [
  {
    id: "fairbatch",
    title: "FairBatch",
    tagline: "Batch swap exchange on Ethereum Sepolia written in Fe and React",
    kind: "live",
    categories: ["web3"],
    status: "Featured · Live",
    badgeType: "featured",
    featured: true,
    domain: "app.fairbatch.xyz",
    liveUrl: "https://app.fairbatch.xyz/",
    githubUrl: "https://github.com/jubayir-hub-69/FairBatch",
    chain: "Ethereum Sepolia (Testnet)",
    stack: ["Fe 26.5", "React", "TypeScript", "viem", "CoW + FM-AMM", "Node Keeper"],
    summary:
      "Collects Direct, Commit-Reveal, and EIP-712 signed swap orders into short rounds on Ethereum Sepolia and settles every filled trade in the round at the same clearing price, preventing sandwich front-running inside a batch.",
    outcome: "Includes a Simple swap mode, a Pro clearing terminal, an MEV simulator, in-app docs, and an optional keeper.",
    media: {
      type: "image",
      src: "assets/images/project-fairbatch.webp",
      width: 1008,
      height: 640,
      alt: "FairBatch Pro terminal on Ethereum Sepolia showing live batch pool reserves, order slip, and auction clock"
    },
    caseStudy: {
      role: "Smart Contract & Frontend Developer",
      problem:
        "On standard AMMs, swaps execute one by one in block order, which lets bots front-run and sandwich regular trades.",
      solution:
        "Wrote a batch-clearing exchange contract in Fe 26.5 on Ethereum Sepolia paired with a React + viem web interface and an optional Node.js keeper that settles rounds.",
      highlights: [
        "Settles all filled orders in a batch at one shared clearing price instead of arrival order.",
        "Supports Direct limit orders, Sealed Commit-Reveal orders, and EIP-712 / ERC-1271 signed intents.",
        "Ships both a Simple mode for quick test swaps and a Pro view with pool reserves, round audit, and MEV simulator.",
        "Includes Fe contract tests and bytecode verification scripts."
      ]
    }
  },
  {
    id: "dspaces",
    title: "dSpaces",
    tagline: "Group video meetings on dTelecom with Solana wallet or email sign-in",
    kind: "live",
    categories: ["web3", "ai"],
    status: "Featured · Live",
    badgeType: "featured",
    featured: true,
    domain: "dspaces.vercel.app",
    liveUrl: "https://dspaces.vercel.app/",
    githubUrl: "https://github.com/jubayir-hub-69/dspaces",
    chain: "Solana · dTelecom WebRTC",
    stack: ["Next.js", "TypeScript", "dTelecom", "Solana Wallets", "Gemini API", "Vercel KV"],
    summary:
      "Browser video calls running over dTelecom's decentralized WebRTC network. Users can sign in with Phantom, Solflare, Backpack, or an email one-time code, create or join rooms, and generate call transcripts with Gemini.",
    outcome: "Supports instant rooms, host mute/remove controls, raise-hand stage rooms, and AI call summaries.",
    media: {
      type: "image",
      src: "assets/images/project-dspaces.webp",
      width: 1280,
      height: 613,
      alt: "dSpaces dashboard showing display name setup, Create New Room, and Join Existing Room controls"
    },
    caseStudy: {
      role: "Full-Stack Developer",
      problem:
        "Web3 communities coordinate with wallets and handles, while standard video apps require separate accounts and don't save call notes.",
      solution:
        "Built a Next.js conferencing app on dTelecom's SFU network with Solana wallet login, passwordless email OTP, Vercel KV profile storage, and a Gemini transcription helper.",
      highlights: [
        "Sign in with Phantom, Solflare, or Backpack on Solana, or use a 6-digit email OTP code.",
        "Host moderation tools (mute, remove, stage speakers, raise-hand) wired through dTelecom RoomServiceClient.",
        "Live room transcription and post-call summary Q&A powered by Google Gemini."
      ]
    }
  },
  {
    id: "nexio",
    title: "Nexio Protocol",
    tagline: "Stablecoin dashboard, vaults, and .nex names on Arc Network",
    kind: "live",
    categories: ["web3"],
    status: "Live",
    badgeType: "live",
    featured: false,
    domain: "nexio-protocol.vercel.app",
    liveUrl: "https://nexio-protocol.vercel.app/",
    githubUrl: "https://github.com/jubayir-hub-69/nexio-app",
    chain: "Arc Network (Chain 5042)",
    stack: ["Next.js 16", "TypeScript", "Solidity 0.8.24", "Arc Network", "USDC / EURC"],
    summary:
      "Web app on Arc Network for viewing USDC and EURC balances, sending single or batch transfers, staking into yield vaults, claiming faucet test funds, and registering .nex names.",
    outcome: "Handles Arc's shared 18-decimal native gas and 6-decimal ERC-20 USDC balance without double-counting.",
    media: {
      type: "image",
      src: "assets/images/project-nexio.webp",
      width: 1200,
      height: 577,
      alt: "Nexio Protocol dashboard on Arc Network showing USDC and EURC balances with Send, Request, Receive, and Faucet buttons"
    },
    caseStudy: {
      role: "Smart Contract & Frontend Developer",
      problem:
        "On Arc Network, native gas USDC (18 decimals) and the ERC-20 USDC precompile (6 decimals) point to the same underlying balance, which causes naive wallet UIs to misread totals.",
      solution:
        "Built a Next.js 16 + Solidity 0.8.24 web app that normalizes Arc's dual-decimal USDC balance, reserves gas safely during batch transfers, and connects swaps, vaults, and .nex naming.",
      highlights: [
        "Accurate single-balance math across native 18-decimal gas USDC and 6-decimal ERC-20 USDC.",
        "Sequential batch transfer flow, 5-second swap quote polling, and RPC fallback list.",
        "On-chain vault reward claiming and daily check-in streak contract."
      ]
    }
  },
  {
    id: "workvault",
    title: "WorkVault Pro",
    tagline: "Local-first tracker for freelance tasks, campaigns, and USD/BDT income",
    kind: "live",
    categories: ["fullstack"],
    status: "Live",
    badgeType: "live",
    featured: false,
    domain: "work-vault-pro.vercel.app",
    liveUrl: "https://work-vault-pro.vercel.app/",
    githubUrl: "https://github.com/jubayir-hub-69/-WorkVault-Pro",
    chain: "Web App · IndexedDB",
    stack: ["React 19", "TypeScript", "Vite 8", "Tailwind 4", "IndexedDB", "Recharts", "Vitest"],
    summary:
      "Browser-based workspace for keeping track of freelance tasks, campaign payouts, expenses, and multi-currency income (USD, BDT, and more). Everything stays in your own browser storage with JSON and CSV backup.",
    outcome: "Stores money in integer cents to avoid rounding bugs, backed by Vitest unit tests.",
    media: {
      type: "image",
      src: "assets/images/project-workvault.webp",
      width: 1008,
      height: 640,
      alt: "WorkVault Pro dashboard displaying realized USD and BDT income, pending receivables, active tasks, and monthly chart"
    },
    caseStudy: {
      role: "Frontend & Product Developer",
      problem:
        "Tracking mixed USD and BDT freelance payments alongside pending campaign rewards in spreadsheets often mixes expected money with money actually received.",
      solution:
        "Built a local-first React 19 + TypeScript app that saves all records in IndexedDB (with a localStorage backup), separates realized income from pending amounts, and exports full JSON/CSV reports.",
      highlights: [
        "Integer-cent money calculations with manual per-currency exchange rates across 11+ currencies.",
        "Counts campaign rewards as income only after they are marked Won with a recorded receipt.",
        "Unit tests in Vitest covering cent math, currency conversion, search, and backup exports."
      ]
    }
  },
  {
    id: "kratonos",
    title: "KratonOS",
    tagline: "NEAR testnet policy vault prototype for setting AI agent spending limits",
    kind: "live",
    categories: ["web3", "ai"],
    status: "Live",
    badgeType: "live",
    featured: false,
    domain: "kraton-os-taupe.vercel.app",
    liveUrl: "https://kraton-os-taupe.vercel.app/",
    githubUrl: "https://github.com/jubayir-hub-69/KratonOS",
    chain: "NEAR Testnet",
    stack: ["TypeScript", "NEAR Protocol", "Policy Vault", "Cross-Chain", "Kill-Switch"],
    summary:
      "A NEAR testnet treasury and policy vault prototype designed to give an AI agent a capped spending limit and emergency kill-switch instead of direct access to a master private key.",
    outcome: "Includes a judge sandbox vault mode, YAML policy rules, cross-chain swap view, and /docs page.",
    media: {
      type: "image",
      src: "assets/images/project-kratonos.webp",
      width: 1004,
      height: 829,
      panOnHover: true,
      alt: "KratonOS overview on NEAR testnet showing sandbox vault mode, kill-switch status, and autonomous loop controls"
    },
    caseStudy: {
      role: "Web3 Developer",
      problem:
        "Handing a raw wallet private key to an automated agent means a bad prompt or bug can drain the whole wallet.",
      solution:
        "Built KratonOS on NEAR testnet to enforce configurable spending caps, an armable kill-switch, and policy checks around automated swaps and payouts.",
      highlights: [
        "Interactive Judge Sandbox mode on NEAR testnet so visitors can explore without connecting a wallet first.",
        "Configurable policy limits, emergency kill-switch bar, and 5-stage execution walkthrough.",
        "Open-source MIT repository with a standalone /docs portal."
      ]
    }
  },
  {
    id: "nixswap",
    title: "NixSwap",
    tagline: "Omnichain testnet DEX, LayerZero V2 bridge, and token launchpad",
    kind: "live",
    categories: ["web3"],
    status: "Live",
    badgeType: "live",
    featured: false,
    domain: "nix-swap.vercel.app",
    liveUrl: "https://nix-swap.vercel.app/swap",
    githubUrl: "https://github.com/jubayir-hub-69/NixSwap",
    chain: "Arbitrum · Base · ETH Sepolia",
    stack: ["Next.js", "TypeScript", "wagmi", "CoFHE", "LayerZero V2", "Solidity"],
    summary:
      "Testnet exchange running across Arbitrum Sepolia, Base Sepolia, and Ethereum Sepolia. Swap amounts stay encrypted in the browser with CoFHE until a solver fills the order, alongside a LayerZero V2 bridge and token launchpad.",
    outcome: "Combines shielded swaps, cross-chain bridging, liquidity pools, token launches, and a daily NIX faucet.",
    media: {
      type: "image",
      src: "assets/images/project-nixswap.webp",
      width: 1008,
      height: 640,
      alt: "NixSwap shielded swap interface on Arbitrum Sepolia with Swap, Bridge, Portfolio, Markets, Launch, and Pool tabs"
    },
    caseStudy: {
      role: "Smart Contract & Frontend Developer",
      problem:
        "Public swap orders on testnets expose order size and slippage before execution, and launching a token across multiple testnets usually takes separate manual deployments.",
      solution:
        "Connected a Next.js + wagmi interface to Solidity contracts using CoFHE encrypted swap intents and LayerZero V2 cross-chain messaging across three Sepolia networks.",
      highlights: [
        "Shielded swap form encrypts trade size and minimum output before submitting to IntentRegistry.",
        "LayerZero V2 bridge moves NIX and launched tokens between Arbitrum, Base, and Ethereum Sepolia.",
        "Single-transaction token launch seeds opening liquidity and syncs token metadata across peer chains."
      ]
    }
  },
  {
    id: "shelby-workshop",
    title: "Shelby Asset Workshop",
    tagline: "Media captioning, speed test, and file hash scanner on Shelby testnet",
    kind: "live",
    categories: ["web3"],
    status: "Live",
    badgeType: "live",
    featured: false,
    domain: "my-shelby-uploader.vercel.app",
    liveUrl: "https://my-shelby-uploader.vercel.app/",
    githubUrl: "https://github.com/jubayir-hub-69/my-shelby-uploader",
    chain: "Shelbynet · Aptos Testnet",
    stack: ["Next.js", "React", "TypeScript", "Aptos SDK", "Shelbynet"],
    summary:
      "Web app built for the Shelby testnet (Aptos ecosystem). Lets users connect a wallet, customize text overlays and watermarks on an image canvas, run a network latency test, and check asset integrity.",
    outcome: "Brings Workshop Studio, Network Speed Test, Faucet link, and Asset Integrity Scanner into one interface.",
    media: {
      type: "image",
      src: "assets/images/project-shelby.webp",
      width: 1200,
      height: 750,
      panOnHover: true,
      alt: "Shelby Decentralized Asset Workshop live interface showing Workshop Studio, Network Speed Test, and canvas controls"
    },
    caseStudy: {
      role: "Frontend Web3 Developer",
      problem:
        "Early Shelby testnet users needed a simple browser tool to test media preparation, check node latency, and interact with Shelbynet wallet state.",
      solution:
        "Built a Next.js and Aptos SDK web app with an interactive media caption/watermark canvas, latency checker, and asset integrity scanner.",
      highlights: [
        "Interactive canvas for positioning top/bottom captions and watermarks before upload.",
        "Dedicated tabs for Workshop Studio, Network Speed Test, and Asset Integrity Scanner.",
        "Direct Shelbynet wallet connection and testnet faucet access."
      ]
    }
  },
  {
    id: "genwork",
    title: "GenWork",
    tagline: "Freelance job board and GEN token escrow on GenLayer testnet",
    kind: "live",
    categories: ["web3", "ai"],
    status: "Live",
    badgeType: "live",
    featured: false,
    domain: "genwork-seven.vercel.app",
    liveUrl: "https://genwork-seven.vercel.app/",
    githubUrl: "https://github.com/jubayir-hub-69/genwork",
    chain: "GenLayer Testnet",
    stack: ["Next.js", "TypeScript", "GenLayer", "Python Contracts", "Escrow"],
    summary:
      "Freelance marketplace prototype on GenLayer where clients post a job, lock GEN tokens in escrow, and rely on a Python Intelligent Contract to evaluate work if a dispute comes up.",
    outcome: "Working wallet flow for posting jobs, locking GEN escrow, and browsing job history.",
    media: {
      type: "image",
      src: "assets/images/project-genwork.webp",
      width: 1200,
      height: 579,
      alt: "GenWork interface showing Post a New Job form, wallet GEN balance, and Lock GEN & Post Job button"
    },
    caseStudy: {
      role: "Full-Stack Developer",
      problem:
        "Small online freelance jobs either require trusting a stranger upfront or paying high middleman platform fees for escrow.",
      solution:
        "Built a Next.js job board connected to GenLayer Python contracts so GEN tokens stay locked on-chain until work is accepted or checked by validators.",
      highlights: [
        "Simple job creation flow with category, work description, and on-chain GEN token escrow.",
        "Uses GenLayer Python Intelligent Contracts for automated dispute evaluation.",
        "Includes Dashboard, Job Board, and History views."
      ]
    }
  },
  {
    id: "leash-protocol",
    title: "LEASH Protocol",
    tagline: "Mandate jury contract and kill-switch for AI agents on GenLayer",
    kind: "hackathon",
    categories: ["hackathon", "ai", "web3"],
    status: "Hackathon · Code",
    badgeType: "hackathon",
    featured: false,
    domain: "github.com/.../LEASH-Protocol",
    liveUrl: null,
    githubUrl: "https://github.com/jubayir-hub-69/LEASH-Protocol",
    chain: "GenLayer Studio Next",
    stack: ["Next.js 16", "Python Contract", "Solidity 0.8.24", "Hardhat", "genlayer-js"],
    summary:
      "Built for the GenLayer Agent Tank Hackathon. Checks whether an AI agent's requested action stays within its spending and policy rules, and freezes the agent if it tries to overspend or follow a prompt injection.",
    outcome: "Deployed on GenLayer Studio Next with a local Next.js Command Center and 33 passing Hardhat tests.",
    media: {
      type: "ui-leash"
    },
    caseStudy: {
      role: "Hackathon Builder",
      problem:
        "An AI agent given permission to spend funds can misread instructions or hit a prompt injection and make unauthorized transactions.",
      solution:
        "Wrote a Python Intelligent Contract (leash.py) deployed on GenLayer Studio Next, along with a local Solidity Hardhat test suite and a Next.js dashboard for testing verdicts.",
      highlights: [
        "Deployed contract on Studio Next (chain ID 61997) with verification scripts.",
        "33 / 33 passing Hardhat tests for the Solidity prototype (LEASH.sol).",
        "Supports policy updates, risk scoring, kill-switch freeze, and appeal/unfreeze."
      ]
    }
  },
  {
    id: "sentinelos",
    title: "SentinelOS",
    tagline: "Local MCP trading assistant for Binance Testnet with human confirmation",
    kind: "hackathon",
    categories: ["hackathon", "ai"],
    status: "Hackathon · Code",
    badgeType: "hackathon",
    featured: false,
    domain: "github.com/.../sentinel_os",
    liveUrl: null,
    githubUrl: "https://github.com/jubayir-hub-69/sentinel_os",
    chain: "Binance Agent OS · Track A",
    stack: ["Python", "MCP Server", "Gemini Flash", "Binance Testnet", "CLI"],
    summary:
      "Built for the Binance Agent OS Mini Hackathon (Track A). Runs a local Python MCP server pinned strictly to Binance Testnet, previews trade plans first, and waits for you to type 'Y' before placing any order.",
    outcome: "Blocks live mainnet endpoints in code and enforces notional size limits on test trades.",
    media: {
      type: "ui-sentinel"
    },
    caseStudy: {
      role: "Python Developer",
      problem:
        "Letting an LLM place exchange trades directly from natural language is risky without strict size caps and a human review step.",
      solution:
        "Built a Python CLI agent and local Model Context Protocol (MCP) server locked to Binance Testnet with dry-run previews, position caps, and manual confirmation.",
      highlights: [
        "Covers Track A Data & Analysis (live Testnet tickers + Gemini summary) and gated trade execution.",
        "Hard-pins Testnet URLs and caps order size at $1,000 or 10% notional.",
        "Shows a full dry-run order summary and requires exact 'Y' input before submitting."
      ]
    }
  },
  {
    id: "chronos-nexus",
    title: "CHRONOS-NEXUS",
    tagline: "Automated Qwen LLM paper-trading bot with Arbitrum Sepolia logs",
    kind: "hackathon",
    categories: ["hackathon", "ai", "web3"],
    status: "Hackathon · Code",
    badgeType: "hackathon",
    featured: false,
    domain: "github.com/.../Chronos-Nexus",
    liveUrl: null,
    githubUrl: "https://github.com/jubayir-hub-69/Chronos-Nexus",
    chain: "Arbitrum Sepolia · Bitget Paper",
    stack: ["Python", "Qwen LLM", "Bitget Paper API", "Arbitrum Sepolia", "Telegram Bot"],
    summary:
      "Python crypto paper-trading bot that uses Qwen LLM to review market data on an hourly loop, places simulated USDT-M paper orders on Bitget, logs attestations on Arbitrum Sepolia, and sends updates to Telegram.",
    outcome: "Combines LLM market notes, volatility/risk checks, Telegram alerts, and testnet attestation hashes.",
    media: {
      type: "ui-chronos",
      logo: "assets/images/project-chronos-nexus.webp"
    },
    caseStudy: {
      role: "Python & Web3 Developer",
      problem:
        "Most experimental LLM trading scripts have no risk guardrails and leave no verifiable log of why a trade decision was made.",
      solution:
        "Built a modular Python bot pairing Qwen LLM analysis with Bitget paper-trading execution, safety checks, Telegram status commands, and Arbitrum Sepolia attestation transactions.",
      highlights: [
        "Runs an hourly evaluation loop with volatility filters and risk checks before paper order placement.",
        "Writes decision hashes to Arbitrum Sepolia for a public timestamped trail.",
        "Includes a Telegram bot interface for checking bot status and trade alerts."
      ]
    }
  }
];
