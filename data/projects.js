/* ==========================================================================
   Structured Portfolio Project Data — Jubayir Haider (@JUBAYIR69)
   Edit this file to add, reorder, or update projects and case studies.
   ========================================================================== */

window.PORTFOLIO_PROJECTS = [
  {
    id: "fairbatch",
    title: "FairBatch",
    tagline: "MEV-resistant uniform-clearing batch exchange on Ethereum Sepolia",
    category: "web3",
    categories: ["web3"],
    status: "Featured · Live",
    badgeType: "featured",
    featured: true,
    domain: "app.fairbatch.xyz",
    liveUrl: "https://app.fairbatch.xyz/",
    githubUrl: "https://github.com/jubayir-hub-69/FairBatch",
    year: "Nov 2026",
    chain: "Ethereum Sepolia",
    stack: ["Fe 26.5", "React", "TypeScript", "viem", "CoW + FM-AMM", "Node Keeper"],
    summary:
      "Groups Direct, Sealed Commit-Reveal, and EIP-712 signed orders into discrete auction rounds and clears every fill at one uniform price — eliminating intra-round sandwich attacks ($0.00 MEV).",
    outcome: "Live on a custom domain with an interactive MEV simulator, Pro terminal, and permissionless keeper.",
    media: {
      type: "ui-fairbatch"
    },
    caseStudy: {
      role: "Protocol & Full-Stack Engineer",
      problem:
        "Standard sequential AMM swaps leak value to front-running and sandwich attacks whenever orders execute in block-arrival order.",
      solution:
        "Implemented a Hybrid Coincidence-of-Wants (CoW) + Function-Maximizing AMM in Fe 26.5 with a compiler-enforced zero-effect pricing engine (src/clearing.fe), paired with a zero-backend React/viem frontend and an optional permissionless relayer.",
      highlights: [
        "Uniform clearing price p* across all filled orders in a round, yielding $0.00 intra-round sandwich profit.",
        "Supports Direct, Sealed Commit-Reveal, and EIP-712 / ERC-1271 signed batch orders.",
        "Dual-mode interface: beginner-friendly Simple swap, Pro clearing terminal, interactive MEV simulator, and in-app /docs.",
        "Automated bytecode verification, Fe unit test suite, and Render/Railway keeper deployment."
      ]
    }
  },
  {
    id: "dspaces",
    title: "dSpaces",
    tagline: "Decentralized WebRTC meetings with Solana wallet auth & Gemini AI",
    category: "web3",
    categories: ["web3", "ai"],
    status: "Live",
    badgeType: "live",
    featured: false,
    domain: "dspaces.vercel.app",
    liveUrl: "https://dspaces.vercel.app/",
    githubUrl: "https://github.com/jubayir-hub-69/dspaces",
    year: "Sep 2026",
    chain: "Solana · dTelecom",
    stack: ["Next.js", "TypeScript", "dTelecom WebRTC", "Solana", "Gemini AI", "Vercel KV"],
    summary:
      "Decentralized video conferencing over dTelecom's SFU network. Join with Phantom, Solflare, Backpack, or passwordless Email OTP, with server-side Gemini transcription and AI call recaps.",
    outcome: "Production WebRTC rooms with host moderation, stage-mode controls, and live AI Q&A.",
    media: {
      type: "image",
      src: "assets/images/project-dspaces.webp",
      width: 1280,
      height: 613,
      alt: "dSpaces decentralized video meeting dashboard showing instant room creation and wallet sign-in"
    },
    caseStudy: {
      role: "Full-Stack Web3 Builder",
      problem:
        "Web3 teams coordinate in wallets and Discord, yet rely on centralized video tools with no native wallet identity or built-in meeting memory.",
      solution:
        "Built a full Next.js conferencing app on dTelecom's decentralized SFU network supporting both Solana wallets and HMAC-signed Email OTP, backed by Vercel KV and a Gemini transcription agent.",
      highlights: [
        "Multi-wallet login (Phantom, Solflare, Backpack on Solana mainnet-beta) plus passwordless Email OTP.",
        "Host moderation via RoomServiceClient with roomAdmin tokens, raise-hand stage rooms, and co-hosts.",
        "Server-side Gemini AI agent transcribes rooms in real time and powers post-call Ask AI summaries."
      ]
    }
  },
  {
    id: "nexio",
    title: "Nexio Protocol",
    tagline: "Stablecoin banking, automated yield vaults & .nex identity on Arc Mainnet",
    category: "web3",
    categories: ["web3"],
    status: "Live",
    badgeType: "live",
    featured: false,
    domain: "nexio-protocol.vercel.app",
    liveUrl: "https://nexio-protocol.vercel.app/",
    githubUrl: "https://github.com/jubayir-hub-69/nexio-app",
    year: "Nov 2026",
    chain: "Arc Mainnet (5042)",
    stack: ["Next.js 16", "TypeScript", "Solidity 0.8.24", "Arc Mainnet", "USDC / EURC"],
    summary:
      "Enterprise stablecoin banking dashboard on Arc Mainnet for unified USDC/EURC balances, batch transfers, automated yield vaults, and permanent .nex names.",
    outcome: "Handles Arc's dual-decimal native/ERC-20 USDC precompile and live 5-second spot quotes.",
    media: {
      type: "image",
      src: "assets/images/project-nexio.webp",
      width: 1200,
      height: 577,
      alt: "Nexio Protocol stablecoin dashboard on Arc L1 showing USDC and EURC balances and transfer controls"
    },
    caseStudy: {
      role: "Smart Contract & Frontend Developer",
      problem:
        "Arc L1 exposes native gas USDC (18 decimals) and the ERC-20 USDC precompile (6 decimals) over one shared balance, making standard wallets miscount net worth and fail batch gas reserves.",
      solution:
        "Engineered accurate dual-decimal balance accounting, sequential batch transfers with scaled gas reserves, on-chain NLP yield vaults, and .nex identity management in Next.js 16 + Solidity 0.8.24.",
      highlights: [
        "Single-count accounting across Arc's shared 18-dec native gas and 6-dec ERC-20 USDC precompile.",
        "Multi-RPC failover support with AbortController-safe 5-second live swap quote refresh loop.",
        "On-chain automated yield vault claiming and 24h/48h daily check-in streak mechanics."
      ]
    }
  },
  {
    id: "workvault",
    title: "WorkVault Pro",
    tagline: "Local-first freelance task, campaign & cent-accurate multi-currency ledger",
    category: "fullstack",
    categories: ["fullstack"],
    status: "Live",
    badgeType: "live",
    featured: false,
    domain: "work-vault-pro.vercel.app",
    liveUrl: "https://work-vault-pro.vercel.app/",
    githubUrl: "https://github.com/jubayir-hub-69/-WorkVault-Pro",
    year: "Oct 2026",
    chain: "Web App · Local-First",
    stack: ["React 19", "TypeScript", "Vite 8", "Tailwind 4", "IndexedDB", "Recharts", "Vitest"],
    summary:
      "Privacy-first freelance operations workspace built in React 19. Tracks tasks, campaign rewards, multi-currency payments (USD/BDT/EUR+), and net profit entirely in IndexedDB with zero floating-point drift.",
    outcome: "Integer-cent financial engine backed by Vitest unit tests, JSON backups, and CSV financial reports.",
    media: {
      type: "ui-workvault"
    },
    caseStudy: {
      role: "Product & Full-Stack Engineer",
      problem:
        "Freelancers and Web3 contributors juggling mixed USD/BDT retainers and campaign rewards struggle with spreadsheet float errors, pending vs. realized income confusion, and cloud lock-in.",
      solution:
        "Designed a local-first React 19 + TypeScript workspace storing all data in IndexedDB with a localStorage mirror, strict integer-cent accounting, and one-click JSON/CSV financial exports.",
      highlights: [
        "Integer-cent accounting with half-up rounding and per-line FX conversion across 11+ currencies.",
        "Separates realized income from pending receivables and campaign win/loss pipelines.",
        "Interactive Recharts analytics dashboard and deterministic Vitest test coverage for money, ledger, and backup logic."
      ]
    }
  },
  {
    id: "kratonos",
    title: "KratonOS",
    tagline: "Hardware-attested autonomous treasury & policy vault on NEAR Protocol",
    category: "web3",
    categories: ["web3", "ai"],
    status: "Live",
    badgeType: "live",
    featured: false,
    domain: "kraton-os-taupe.vercel.app",
    liveUrl: "https://kraton-os-taupe.vercel.app/",
    githubUrl: "https://github.com/jubayir-hub-69/KratonOS",
    year: "Nov 2026",
    chain: "NEAR Protocol v88",
    stack: ["TypeScript", "NEAR Protocol", "Policy Vault", "Multi-Agent", "Cross-Chain"],
    summary:
      "Self-custodial autonomous treasury, programmable policy vault, and cross-chain multi-agent coordination platform on NEAR Protocol with standalone documentation.",
    outcome: "Combines hardware-attested execution policies with multi-agent treasury guardrails.",
    media: {
      type: "ui-kratonos"
    },
    caseStudy: {
      role: "Web3 & Systems Developer",
      problem:
        "Giving autonomous agents access to on-chain treasuries creates catastrophic risk without strict, self-custodial policy enforcement.",
      solution:
        "Built KratonOS on NEAR Protocol v88 to enforce spend limits, hardware attestation checks, and coordinated multi-agent approval flows before cross-chain execution.",
      highlights: [
        "Self-custodial treasury policy vault with programmable spending caps and quorum controls.",
        "Multi-agent coordination dashboard with live status telemetry and standalone /docs portal.",
        "Open-source MIT release deployed live on Vercel."
      ]
    }
  },
  {
    id: "nixswap",
    title: "NixSwap",
    tagline: "Omnichain encrypted-intent DEX, bridge & token launchpad",
    category: "web3",
    categories: ["web3"],
    status: "Live",
    badgeType: "live",
    featured: false,
    domain: "nix-swap.vercel.app",
    liveUrl: "https://nix-swap.vercel.app/swap",
    githubUrl: "https://github.com/jubayir-hub-69/NixSwap",
    year: "Oct 2026",
    chain: "Arbitrum · Base · ETH Sepolia",
    stack: ["Next.js", "TypeScript", "wagmi", "CoFHE", "LayerZero V2", "Solidity"],
    summary:
      "Omnichain exchange across Arbitrum, Base, and Ethereum Sepolia. Swap amounts and limits stay encrypted via CoFHE until solver execution, paired with LayerZero V2 bridging and 1-tx token launches.",
    outcome: "Full multi-chain DeFi suite: Encrypted Swap, Bridge, Launchpad, Liquidity Pools, and Faucet.",
    media: {
      type: "ui-nixswap"
    },
    caseStudy: {
      role: "DeFi & Full-Stack Engineer",
      problem:
        "Public mempool orders expose trade intent, while launching and bridging liquidity across multiple L2 testnets normally takes fragmented contracts.",
      solution:
        "Integrated client-side CoFHE order encryption with an on-chain IntentRegistry, LayerZero V2 cross-chain relays, and a single-transaction omnichain token launchpad.",
      highlights: [
        "Browser-side CoFHE encryption keeps swap sizes and limit prices private until whitelisted solver fill.",
        "LayerZero V2 bridge locks/releases NIX and burns/mints launched tokens across 3 chains.",
        "One-transaction token launch automatically seeds liquidity pools and propagates permanent on-chain logos."
      ]
    }
  },
  {
    id: "shelby-workshop",
    title: "Shelby Asset Workshop",
    tagline: "On-chain media watermarking & integrity scanner on Aptos / Shelby",
    category: "web3",
    categories: ["web3"],
    status: "Live",
    badgeType: "live",
    featured: false,
    domain: "my-shelby-uploader.vercel.app",
    liveUrl: "https://my-shelby-uploader.vercel.app/",
    githubUrl: "https://github.com/jubayir-hub-69/my-shelby-uploader",
    year: "Aug 2026",
    chain: "Aptos L1 · Shelby Testnet",
    stack: ["Next.js", "React", "TypeScript", "Aptos SDK", "Shelby Testnet"],
    summary:
      "Decentralized asset studio on Shelby testnet (Aptos L1) for uploading digital media, embedding encrypted creator watermarks, testing node latency, and verifying asset integrity on-chain.",
    outcome: "Top-starred community repository (8 stars) with sub-second testnet uploads and scanner tools.",
    media: {
      type: "image",
      src: "assets/images/project-shelby.webp",
      width: 1200,
      height: 694,
      alt: "Shelby Asset Workshop dashboard on Aptos testnet showing workshop studio, latency metrics, and integrity pipeline"
    },
    caseStudy: {
      role: "Web3 Frontend Developer",
      problem:
        "Digital creators minting on-chain media lack an accessible workflow to sign, watermark, and prove asset integrity before storage.",
      solution:
        "Created a React + Aptos SDK studio combining wallet connection, testnet faucet access, encrypted watermarking, network speed benchmarking, and an asset integrity scanner.",
      highlights: [
        "End-to-end upload, watermark customization, and on-chain hash verification flow.",
        "Built-in Network Speed Test and Asset Integrity Scanner tabs in one cohesive studio UI.",
        "Adopted by community builders with 8 GitHub stars."
      ]
    }
  },
  {
    id: "genwork",
    title: "GenWork",
    tagline: "AI-adjudicated Web3 freelance escrow marketplace on GenLayer",
    category: "web3",
    categories: ["web3", "ai"],
    status: "Live",
    badgeType: "live",
    featured: false,
    domain: "genwork-seven.vercel.app",
    liveUrl: "https://genwork-seven.vercel.app/",
    githubUrl: "https://github.com/jubayir-hub-69/genwork",
    year: "Aug 2026",
    chain: "GenLayer",
    stack: ["Next.js", "TypeScript", "GenLayer", "Python Contracts", "Escrow"],
    summary:
      "Decentralized freelance marketplace powered by GenLayer's Optimistic Democracy. Jobs, GEN token escrow, and delivery disputes are settled on-chain by AI validator consensus.",
    outcome: "Replaces centralized freelance arbitration with verifiable on-chain escrow and AI dispute resolution.",
    media: {
      type: "image",
      src: "assets/images/project-genwork.webp",
      width: 1200,
      height: 579,
      alt: "GenWork Web3 job posting and GEN token escrow interface on GenLayer"
    },
    caseStudy: {
      role: "Full-Stack & Intelligent Contract Builder",
      problem:
        "Freelance marketplaces charge heavy fees and rely on slow, opaque human mediators whenever deliverable disputes happen.",
      solution:
        "Built a Next.js marketplace wired to GenLayer Python Intelligent Contracts so clients lock GEN tokens into escrow and LLM validators objectively verify completed work.",
      highlights: [
        "Direct wallet-connected job posting, escrow locking, and job board history.",
        "Autonomous dispute settlement using GenLayer's Optimistic Democracy consensus.",
        "Clean full-cycle marketplace UI from posting to payout."
      ]
    }
  },
  {
    id: "leash-protocol",
    title: "LEASH Protocol",
    tagline: "On-chain mandate jury & emergency kill switch for AI agents",
    category: "hackathon",
    categories: ["hackathon", "ai", "web3"],
    status: "Hackathon · Public",
    badgeType: "hackathon",
    featured: false,
    domain: "github.com/.../LEASH-Protocol",
    liveUrl: null,
    githubUrl: "https://github.com/jubayir-hub-69/LEASH-Protocol",
    year: "Nov 2026",
    chain: "GenLayer Studio Next",
    stack: ["Next.js 16", "Python Contracts", "Solidity 0.8.24", "Hardhat", "genlayer-js"],
    summary:
      "Built for the GenLayer Agent Tank Hackathon. Evaluates whether an autonomous AI agent stays inside its spending and policy mandate — automatically revoking authority when a threat or overspend occurs.",
    outcome: "Live Studio Next contract (15-method schema) + 33/33 passing Hardhat tests + Command Center UI.",
    media: {
      type: "ui-leash"
    },
    caseStudy: {
      role: "Solo Hackathon Engineer",
      problem:
        "Once an autonomous AI agent holds signing keys, prompt injections or rogue tool calls can drain funds before a human reacts.",
      solution:
        "Engineered a GenLayer Intelligent Contract mandate jury (leash.py) paired with a Next.js 16 Command Center and a Solidity/Hardhat reference suite that adjudicates actions, scores risk, and trips an on-chain kill switch.",
      highlights: [
        "Deployed live on GenLayer Studio Next (chain ID 61997) with automated v1 regression verification.",
        "33 / 33 passing Hardhat tests for the Solidity reference protocol (LEASH.sol).",
        "Detects overspend and prompt-injection cases with audit history and appeal/unfreeze workflow."
      ]
    }
  },
  {
    id: "sentinelos",
    title: "SentinelOS",
    tagline: "Fail-closed MCP trading guard with mandatory human-in-the-loop approval",
    category: "hackathon",
    categories: ["hackathon", "ai"],
    status: "Hackathon · Public",
    badgeType: "hackathon",
    featured: false,
    domain: "github.com/.../sentinel_os",
    liveUrl: null,
    githubUrl: "https://github.com/jubayir-hub-69/sentinel_os",
    year: "Sep 2026",
    chain: "Binance Agent OS · Track A",
    stack: ["Python", "MCP Server", "Gemini Flash", "Binance Testnet", "HITL"],
    summary:
      "Built for the Binance Agent OS Mini Hackathon (Track A). Pairs a local Model Context Protocol (MCP) server with fail-closed Testnet pinning, notional caps, dry-run previews, and strict human confirmation.",
    outcome: "Production hosts are unreachable by design; irreversible orders require exact human 'Y' confirmation.",
    media: {
      type: "ui-sentinel"
    },
    caseStudy: {
      role: "AI Agent & Python Developer",
      problem:
        "Unconstrained trading agents connected to exchange APIs can misinterpret prompts and execute irreversible leveraged trades.",
      solution:
        "Built a CLI MCP host (agent.py) and local MCP server (mcp_server.py) enforcing fail-closed Testnet routing, $1,000 / 10% notional ceilings, and mandatory human-in-the-loop approval before execution.",
      highlights: [
        "Implements both official Track A workflows: Data & Analysis and Gated Trading Workflows.",
        "Live Testnet market reports + Gemini Flash analysis + Spot/Futures uPnL inspection.",
        "Dry-run preview pipeline before any MARKET + Stop-Loss / Take-Profit placement."
      ]
    }
  },
  {
    id: "chronos-nexus",
    title: "CHRONOS-NEXUS",
    tagline: "Autonomous multi-agent crypto trading bot with on-chain attestation",
    category: "hackathon",
    categories: ["hackathon", "ai", "web3"],
    status: "Hackathon · Public",
    badgeType: "hackathon",
    featured: false,
    domain: "github.com/.../Chronos-Nexus",
    liveUrl: null,
    githubUrl: "https://github.com/jubayir-hub-69/Chronos-Nexus",
    year: "Oct 2026",
    chain: "Arbitrum Sepolia · Bitget",
    stack: ["Python", "Qwen LLM", "Bitget Paper API", "Arbitrum Sepolia", "Telegram Bot"],
    summary:
      "24/7 cloud-ready multi-agent crypto trading system powered by Qwen LLM (QwenCortex), executing USDT-M paper trades on Bitget with Arbitrum Sepolia on-chain attestations and a Telegram desk interface.",
    outcome: "Hourly autonomous analysis loop with built-in risk rails, compliance checks, and Telegram control.",
    media: {
      type: "ui-chronos",
      logo: "assets/images/project-chronos-nexus.webp"
    },
    caseStudy: {
      role: "AI & Web3 Automation Builder",
      problem:
        "Autonomous trading bots typically run as black boxes with no verifiable audit trail of their reasoning or risk checks.",
      solution:
        "Combined a Qwen LLM thesis-evaluation cortex, Bitget USDT-M paper execution, volatility & compliance guards, a Telegram command desk, and Arbitrum Sepolia on-chain decision attestations.",
      highlights: [
        "Hourly automated loop with market thesis evaluation, risk notes, and strict safety rails.",
        "On-chain attestation records on Arbitrum Sepolia for verifiable execution history.",
        "Lightweight HTTP keep-alive server + Telegram desk notifications for 24/7 cloud operation."
      ]
    }
  }
];
