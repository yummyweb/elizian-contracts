import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("EZTokenModule", (m) => {
  const ezt = m.contract("EZToken", [500000000]);

  return { ezt };
});
