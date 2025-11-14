const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Letter of Recommendation (LoR) DApp", function () {
  let LOR, lor, owner, approver, student1;

  beforeEach(async function () {
    [owner, approver, student1] = await ethers.getSigners();
    LOR = await ethers.getContractFactory("LOR");
    lor = await LOR.deploy(); // Ethers v6 auto-deploys, no need lor.deployed()
  });

  it("Should set deployer as owner", async function () {
    expect(await lor.owner()).to.equal(owner.address);
  });

  it("Should add a student", async function () {
    const tx = await lor.addStudent("Alice", "alice@email.com", "Blockchain");

    const student = await lor.getStudent(0);
    expect(student[0]).to.equal("Alice");
    expect(student[1]).to.equal("alice@email.com");
    expect(student[2]).to.equal("Blockchain");
    expect(student[3]).to.equal(false); // requested
    expect(student[4]).to.equal(false); // approved
  });

  it("Should request a recommendation", async function () {
    await lor.addStudent("Bob", "bob@email.com", "Solidity");
    await lor.requestRecommendation(0);
    const student = await lor.getStudent(0);
    expect(student[3]).to.equal(true); // requested = true
  });

  it("Owner should authorize an approver", async function () {
    await lor.authorizeApprover(approver.address);
    expect(await lor.approvers(approver.address)).to.equal(true);
  });

  it("Authorized approver can approve recommendation", async function () {
    await lor.addStudent("Charlie", "charlie@email.com", "Ethereum");
    await lor.requestRecommendation(0);

    await lor.authorizeApprover(approver.address);
    await lor.connect(approver).approveRecommendation(0);

    const student = await lor.getStudent(0);
    expect(student[4]).to.equal(true); // approved = true
  });

  it("Non-authorized user cannot approve recommendation", async function () {
    await lor.addStudent("David", "david@email.com", "Web3");
    await lor.requestRecommendation(0);

    await expect(
      lor.connect(student1).approveRecommendation(0)
    ).to.be.revertedWith("Not an authorized approver");
  });

});
