# BachKhoaCoin (BKC)

**English** | [Tiếng Việt](./README.vi.md)

![BachKhoaCoin Logo](./BKC.png)

BachKhoaCoin (BKC) is an ERC-20 token for Ethereum, built on audited OpenZeppelin contracts with a Hardhat toolchain for testing, deployment and verification.

## Contents

- [Features](#features)
- [Token details](#token-details)
- [Requirements](#requirements)
- [Installation](#installation)
- [Configuration](#configuration)
- [Compile and test](#compile-and-test)
- [Deployment](#deployment)
- [Contract verification](#contract-verification)
- [Interacting with the contract](#interacting-with-the-contract)
- [Project structure](#project-structure)
- [Security](#security)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [License](#license)
- [About AIBachKhoa](#about-aibachkhoa)
- [Disclaimer](#disclaimer)

## Features

- **ERC-20**: fully compliant with the ERC-20 standard.
- **Burnable**: holders can burn their own tokens to reduce total supply.
- **Pausable**: the owner can pause all transfers in an emergency.
- **EIP-2612 Permit**: gasless approvals through signed messages.
- **Fixed supply**: the whole supply is minted at deployment; there is no mint function afterwards.
- **Ownable**: single-owner access control with ownership transfer.
- **Tested**: 27 test cases covering deployment, transfers, allowances, burning, pausing, ownership and permit.

## Token details

| Property | Value |
|----------|-------|
| Name | BachKhoaCoin |
| Symbol | BKC |
| Decimals | 18 |
| Initial supply | 1,000,000,000 BKC (configurable) |
| Standard | ERC-20 |
| Compiler | Solidity ^0.8.24 |
| License | Apache-2.0 |

## Requirements

- Node.js 18 or later
- npm
- Git

## Installation

```bash
git clone https://github.com/aibachkhoa/BKC.git
cd BKC
npm install
```

## Configuration

Local testing needs no configuration. To deploy to a testnet or mainnet, copy the sample environment file and fill it in:

```bash
cp .env.example .env
```

| Variable | Purpose |
|----------|---------|
| `PRIVATE_KEY` | Private key of the deployer wallet |
| `SEPOLIA_RPC_URL` | Sepolia RPC endpoint (Alchemy, Infura or QuickNode) |
| `MAINNET_RPC_URL` | Mainnet RPC endpoint |
| `ETHERSCAN_API_KEY` | Used to verify the contract on Etherscan |
| `COINMARKETCAP_API_KEY` | Optional, for gas cost reporting in USD |
| `REPORT_GAS` | Set to `true` to enable the gas reporter |
| `INITIAL_SUPPLY` | Initial supply in whole tokens (not multiplied by 10^18) |

Never commit `.env` or share your private key. The file is already listed in `.gitignore`.

API keys are free from [Alchemy](https://www.alchemy.com/) or [Infura](https://infura.io/), [Etherscan](https://etherscan.io/apis) and [CoinMarketCap](https://coinmarketcap.com/api/).

## Compile and test

```bash
npm run compile      # compile contracts into artifacts/
npm test             # run the test suite
npm run coverage     # generate a coverage report in coverage/
```

To include gas usage in the test output:

```bash
REPORT_GAS=true npm test
```

## Deployment

### Local network

Start a Hardhat node in one terminal, then deploy from another:

```bash
npm run node
npm run deploy:localhost
```

### Sepolia testnet

The deployer wallet needs Sepolia ETH, available from a faucet such as [sepoliafaucet.com](https://sepoliafaucet.com/).

```bash
npm run deploy:sepolia
```

### Ethereum mainnet

This deploys a real contract and spends real ETH. Before running it, test thoroughly on Sepolia, review the contract, and make sure the deployer wallet holds enough ETH for gas.

```bash
npm run deploy:mainnet
```

Each deployment writes its details (address, deployer, transaction) to `deployments/<network>.json`.

## Contract verification

After deploying to Sepolia or mainnet, verify the source on Etherscan:

```bash
npx hardhat verify --network sepolia <CONTRACT_ADDRESS> "<INITIAL_SUPPLY_IN_WEI>"
```

`INITIAL_SUPPLY_IN_WEI` is the token amount multiplied by 10^18. For a supply of one billion tokens:

```bash
npx hardhat verify --network sepolia 0x1234567890123456789012345678901234567890 "1000000000000000000000000000"
```

## Interacting with the contract

Helper scripts:

```bash
npm run info -- --network sepolia        # show deployed contract information
npm run interact -- --network sepolia    # run sample interactions
```

Or use the Hardhat console:

```bash
npx hardhat console --network sepolia
```

```javascript
const BKC = await ethers.getContractFactory("BachKhoaCoin");
const bkc = await BKC.attach("CONTRACT_ADDRESS");

await bkc.name();
await bkc.totalSupply();
await bkc.balanceOf("ADDRESS");

await bkc.transfer("RECIPIENT_ADDRESS", ethers.parseUnits("100", 18));

// Owner only
await bkc.pause();
await bkc.unpause();
```

Once the contract is verified, the same functions are available on Etherscan under the contract's "Read Contract" and "Write Contract" tabs.

## Project structure

```
BKC/
├── contracts/
│   └── BachKhoaCoin.sol        # Token contract
├── scripts/
│   ├── deploy.js               # Deployment
│   ├── verify.js               # Etherscan verification
│   ├── info.js                 # Show deployed contract information
│   ├── interact.js             # Sample interactions
│   ├── demo-transfer.js        # Transfer demo between local accounts
│   ├── transfer-simple.js      # Minimal transfer script
│   └── check-setup.js          # Check the local setup
├── test/
│   └── BachKhoaCoin.test.js    # Test suite
├── website/                    # Token landing page
├── website-examples/           # Swap widget and payment integration examples
├── hardhat.config.js
├── .env.example
├── LICENSE
└── NOTICE
```

`artifacts/`, `cache/`, `coverage/` and `deployments/` are generated and not committed.

## Security

- Never commit `.env` or share the private key. Use a dedicated deployer wallet, and a hardware wallet for mainnet.
- The contract builds on OpenZeppelin Contracts 5.x. This project itself has not been audited by a third party.
- The owner can pause all transfers. Protect the owner key accordingly, and consider transferring ownership to a multisig on mainnet.

Before a mainnet deployment:

- [ ] All tests pass
- [ ] Coverage reviewed
- [ ] Deployed and exercised on Sepolia
- [ ] Code reviewed
- [ ] Gas costs checked
- [ ] Third-party audit considered

See [SECURITY.md](./SECURITY.md) for details and for how to report a vulnerability.

## Documentation

The guides below are currently written in Vietnamese.

| File | Content |
|------|---------|
| [QUICKSTART.md](./QUICKSTART.md) | Short setup and command reference |
| [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) | Step-by-step deployment to testnet and mainnet |
| [SECURITY.md](./SECURITY.md) | Security notes and vulnerability reporting |
| [TOKENOMICS.md](./TOKENOMICS.md) | Example token distribution model |
| [FAQ.md](./FAQ.md) | Frequently asked questions |

## Contributing

Contributions are welcome. Fork the repository, create a feature branch, and open a pull request. Please run `npm test` before submitting.

## License

Copyright 2025 [AIBachKhoa](https://aibachkhoa.com).

Licensed under the Apache License, Version 2.0. See [LICENSE](./LICENSE) and [NOTICE](./NOTICE).

## About AIBachKhoa

BachKhoaCoin is developed and owned by **[AIBachKhoa](https://aibachkhoa.com)**, which builds practical AI tools for developers and businesses.

- **AI products**: CrewAI Platform (runs AI agents), BKSafe (macOS security and monitoring), GenVideo (AI video generation), MelodiAI (AI music studio).
- **Apps and games**: mobile apps such as BVoice (Vietnamese meeting transcription) and LocalLex (offline Vietnamese legal reference), plus a range of games.
- **Services**: custom software development, AI integration, support and maintenance.

See the full catalogue or get in touch at **[aibachkhoa.com](https://aibachkhoa.com)**.

## Disclaimer

This software is provided "as is", without warranty of any kind. Nothing in this repository is financial or investment advice. The developers are not liable for any loss arising from the use of this token or code.
