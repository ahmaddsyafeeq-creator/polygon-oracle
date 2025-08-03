const hre = require("hardhat");

async function main() {
  console.log("Deploying SocialMediaOracle contract...");

  const SocialMediaOracle = await hre.ethers.getContractFactory("SocialMediaOracle");
  const oracle = await SocialMediaOracle.deploy();

  // ✅ In Ethers v6, use waitForDeployment instead of deployed()
  await oracle.waitForDeployment();

  console.log(`✅ SocialMediaOracle deployed to: ${oracle.target}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
