import { CHAIN } from "../helpers/chains";
import { uniV2Exports } from "../helpers/uniswap";

export default uniV2Exports({
  [CHAIN.CHILIZ]: {
    factory: '0xbdd9c322ecf401e09c9d2dca3be46a7e45d48bb1',
    start: '2024-08-08',
    revenueRatio: 0.3,
    protocolRevenueRatio: 0.3,
    holdersRevenueRatio: 0,
  },
});
