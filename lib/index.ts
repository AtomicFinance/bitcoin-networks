import { Network as BitcoinJsLibNetwork, networks } from "bitcoinjs-lib";

export interface Network {
  name: string;
  coinType: string;
  isTestnet: boolean;
}

export interface BitcoinNetwork extends Network, BitcoinJsLibNetwork {}

/**
 * DDK-compatible network string identifiers
 */
export type DdkNetworkString = "bitcoin" | "testnet" | "regtest";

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

export const chainHashFromNetwork = (network: BitcoinNetwork): Buffer => {
  switch (network.name) {
    case "bitcoin":
      return Buffer.from("6fe28c0ab6f1b372c1a6a246ae63f74f931e8365e15a089c68d6190000000000", "hex");
    case "bitcoin_testnet":
      return Buffer.from("43497fd7f826957108f4a30fd9cec3aeba79972084e90ead01ea330900000000", "hex");
    case "bitcoin_regtest":
      return Buffer.from("06226e46111a0b59caaf126043eb5bbf28c34f3a5e332a1fc7b2b73cf188910f", "hex");
    default:
      throw Error("Provided network not supported");
  }
};

/**
 * Convert BitcoinNetwork object to DDK-compatible network string
 * @param network - BitcoinNetwork object or string
 * @returns DDK-compatible network string
 * @throws Error if network is not supported
 */
export function bitcoinNetworkToDdkString(network: BitcoinNetwork | string): DdkNetworkString {
  if (typeof network === "string") {
    if (isDdkNetworkString(network)) {
      return network;
    }
    throw new Error(`Invalid network string: ${network}. ` + `Expected one of: bitcoin, testnet, regtest`);
  }

  const mapping: Record<string, DdkNetworkString> = {
    bitcoin: "bitcoin",
    bitcoin_testnet: "testnet",
    bitcoin_regtest: "regtest",
  };

  const result = mapping[network.name];
  if (!result) {
    throw new Error(
      `Unsupported network: ${network.name}. ` + `Expected one of: bitcoin, bitcoin_testnet, bitcoin_regtest`
    );
  }

  return result;
}

/**
 * Type guard to check if a network string is valid for DDK
 * @param value - String to check
 * @returns True if the string is a valid DDK network identifier
 */
export function isDdkNetworkString(value: string): value is DdkNetworkString {
  return ["bitcoin", "testnet", "regtest"].includes(value);
}

/**
 * Convert DDK network string to BitcoinNetwork object
 * @param ddkNetwork - DDK network string
 * @returns Corresponding BitcoinNetwork object
 * @throws Error if DDK network string is not supported
 */
export function ddkStringToBitcoinNetwork(ddkNetwork: DdkNetworkString): BitcoinNetwork {
  const mapping: Record<DdkNetworkString, BitcoinNetwork> = {
    bitcoin: BitcoinNetworks.bitcoin,
    testnet: BitcoinNetworks.bitcoin_testnet,
    regtest: BitcoinNetworks.bitcoin_regtest,
  };

  const result = mapping[ddkNetwork];
  if (!result) {
    throw new Error(`Unsupported DDK network: ${ddkNetwork}`);
  }

  return result;
}
