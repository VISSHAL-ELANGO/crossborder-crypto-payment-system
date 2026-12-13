// require("@nomicfoundation/hardhat-verify");
require("@nomicfoundation/hardhat-ethers");
// You need to export an object to set up your config
// Go to https://hardhat.org/config/ to learn more
/**
 * @type import('hardhat/config').HardhatUserConfig
 */
const developmentChains = ["ganache"];
const DECIMALS = 8;
const INITIAL_ANSWER = 200000000000;
module.exports = {
  developmentChains,
  DECIMALS,
  INITIAL_ANSWER,
  defaultNetwork: "ganache",
  networks: {
    ganache: {
      url:"http://127.0.0.1:7545",
      accounts:[
        "0x4503d1649da6463210e917c90a03503c3e57ea2b6fb80651516db50eb5264d30",
        "0xbeca7dd557cf71ee325e831ad29267817e8c62d1920ade43438399f86c16aeda",
      ],
    }
  },
  solidity: {
    compilers: [
      {
        version: "0.8.18",
      },
      {
        version: "0.6.6",
      },
    ],
  },
  etherscan: {
    apiKey: process.env.ETHERSCAN_API_KEY,
    // customChains: [], // uncomment this line if you are getting a TypeError: customChains is not iterable
  },
  gasReporter: {
    enabled: false,
    currency: "USD",
    outputFile: "gas-report.txt",
    noColors: true,
  },
  namedAccounts: {
    deployer: {
      default: 0,
    },
    user: {
      default: 1,
    },
  },
};
