import { Network as BitcoinJsLibNetwork, networks } from "bitcoinjs-lib";

export interface Network {
  name: string;
  coinType: string;
  isTestnet: boolean;
}

export interface BitcoinNetwork extends Network, BitcoinJsLibNetwork {}

const bitcoin: BitcoinNetwork = {
  name: "bitcoin",
  ...networks.bitcoin,
  coinType: "0",
  isTestnet: false,
};

const bitcoin_testnet: BitcoinNetwork = {
  name: "bitcoin_testnet",
  ...networks.testnet,
  coinType: "1",
  isTestnet: true,
};

const bitcoin_regtest: BitcoinNetwork = {
  name: "bitcoin_regtest",
  ...networks.regtest,
  coinType: "1",
  isTestnet: true,
};

const BitcoinNetworks = {
  bitcoin,
  bitcoin_testnet,
  bitcoin_regtest,
};

export { BitcoinNetworks };

/**
 * Human-friendly network name type for API/config purposes.
 */
export type NetworkName = "mainnet" | "testnet" | "regtest";

/**
 * Get a BitcoinNetwork object from a human-friendly network name.
 */
export function getNetwork(name: NetworkName): BitcoinNetwork {
  switch (name) {
    case "mainnet":
      return BitcoinNetworks.bitcoin;
    case "testnet":
      return BitcoinNetworks.bitcoin_testnet;
    case "regtest":
      return BitcoinNetworks.bitcoin_regtest;
  }
}

/**
 * Chain type for identifying specific Bitcoin blockchains.
 * Separate from network config since multiple chains share the same address encoding.
 */
export type ChainType = "bitcoin" | "testnet3" | "testnet4" | "signet" | "regtest";

/**
 * Genesis block hashes (little-endian) for each chain.
 */
export const CHAIN_HASHES: Record<ChainType, Buffer> = {
  bitcoin: Buffer.from("6fe28c0ab6f1b372c1a6a246ae63f74f931e8365e15a089c68d6190000000000", "hex"),
  testnet3: Buffer.from("43497fd7f826957108f4a30fd9cec3aeba79972084e90ead01ea330900000000", "hex"),
  testnet4: Buffer.from("00000000da84f2bafbbc53dee25a72ae507ff4914b867c565be350b0da8bf043", "hex"),
  signet: Buffer.from("00000008819873e925422c1ff0f99f7cc9bbb232af63a077a480a3633bee1ef6", "hex"),
  regtest: Buffer.from("06226e46111a0b59caaf126043eb5bbf28c34f3a5e332a1fc7b2b73cf188910f", "hex"),
};

/**
 * Get chain hash from chain type.
 */
export function chainHashFromChainType(chain: ChainType): Buffer {
  return CHAIN_HASHES[chain];
}

/**
 * @deprecated Use chainHashFromChainType instead. This function assumes testnet3
 * but most users now use testnet4 or signet.
 */
export const chainHashFromNetwork = (network: BitcoinNetwork): Buffer => {
  switch (network.name) {
    case "bitcoin":
      return CHAIN_HASHES.bitcoin;
    case "bitcoin_testnet":
      return CHAIN_HASHES.testnet4;
    case "bitcoin_regtest":
      return CHAIN_HASHES.regtest;
    default:
      throw Error("Provided network not supported");
  }
};
