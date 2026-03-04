const hre = require("hardhat");

async function main() {
  const Transactions = await hre.ethers.getContractFactory("Transactions");
  const transactionsContract = await Transactions.deploy(); // deploys contract
  await transactionsContract.waitForDeployment(); // FOR HARDHAT 2.17.0+

  console.log("Transactions address:", await transactionsContract.getAddress());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
