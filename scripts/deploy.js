const {ethers} = require("hardhat");

async function main() {

    const LORContractFactory = await ethers.getContractFactory("LOR");
    console.log("Deploying contract...");
    const LORContract = await LORContractFactory.deploy();
   
    console.log(`Contract deployed to: ${LORContract.target}`);

}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });