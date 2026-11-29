const { expect } = require("chai");
const { ethers } = require("hardhat");
const { loadFixture } = require("@nomicfoundation/hardhat-network-helpers");

describe("BachKhoaCoin", function () {
  // Fixture to deploy the contract
  async function deployBachKhoaCoinFixture() {
    const [owner, addr1, addr2] = await ethers.getSigners();
    
    const initialSupply = ethers.parseUnits("1000000000", 18); // 1 billion tokens
    const BachKhoaCoin = await ethers.getContractFactory("BachKhoaCoin");
    const bkc = await BachKhoaCoin.deploy(initialSupply);
    await bkc.waitForDeployment();

    return { bkc, owner, addr1, addr2, initialSupply };
  }

  describe("Deployment", function () {
    it("Should deploy with correct name and symbol", async function () {
      const { bkc } = await loadFixture(deployBachKhoaCoinFixture);
      
      expect(await bkc.name()).to.equal("BachKhoaCoin");
      expect(await bkc.symbol()).to.equal("BKC");
    });

    it("Should have 18 decimals", async function () {
      const { bkc } = await loadFixture(deployBachKhoaCoinFixture);
      
      expect(await bkc.decimals()).to.equal(18);
    });

    it("Should mint initial supply to deployer", async function () {
      const { bkc, owner, initialSupply } = await loadFixture(deployBachKhoaCoinFixture);
      
      const ownerBalance = await bkc.balanceOf(owner.address);
      expect(ownerBalance).to.equal(initialSupply);
    });

    it("Should set the correct total supply", async function () {
      const { bkc, initialSupply } = await loadFixture(deployBachKhoaCoinFixture);
      
      expect(await bkc.totalSupply()).to.equal(initialSupply);
    });

    it("Should set the correct max supply", async function () {
      const { bkc, initialSupply } = await loadFixture(deployBachKhoaCoinFixture);
      
      expect(await bkc.maxSupply()).to.equal(initialSupply);
    });

    it("Should set the deployer as owner", async function () {
      const { bkc, owner } = await loadFixture(deployBachKhoaCoinFixture);
      
      expect(await bkc.owner()).to.equal(owner.address);
    });

    it("Should emit BachKhoaCoinDeployed event", async function () {
      const [owner] = await ethers.getSigners();
      const initialSupply = ethers.parseUnits("1000000000", 18);
      
      const BachKhoaCoin = await ethers.getContractFactory("BachKhoaCoin");
      const bkc = await BachKhoaCoin.deploy(initialSupply);
      
      await expect(bkc.deploymentTransaction())
        .to.emit(bkc, "BachKhoaCoinDeployed")
        .withArgs(owner.address, initialSupply);
    });

    it("Should fail if initial supply is zero", async function () {
      const BachKhoaCoin = await ethers.getContractFactory("BachKhoaCoin");
      
      await expect(BachKhoaCoin.deploy(0)).to.be.revertedWith(
        "BKC: Initial supply must be greater than 0"
      );
    });
  });

  describe("Transfers", function () {
    it("Should transfer tokens between accounts", async function () {
      const { bkc, owner, addr1, addr2 } = await loadFixture(deployBachKhoaCoinFixture);
      
      const transferAmount = ethers.parseUnits("100", 18);
      
      // Transfer from owner to addr1
      await expect(bkc.transfer(addr1.address, transferAmount))
        .to.changeTokenBalances(bkc, [owner, addr1], [-transferAmount, transferAmount]);
      
      // Transfer from addr1 to addr2
      await expect(bkc.connect(addr1).transfer(addr2.address, transferAmount))
        .to.changeTokenBalances(bkc, [addr1, addr2], [-transferAmount, transferAmount]);
    });

    it("Should fail if sender doesn't have enough tokens", async function () {
      const { bkc, owner, addr1 } = await loadFixture(deployBachKhoaCoinFixture);
      
      const initialOwnerBalance = await bkc.balanceOf(owner.address);
      
      await expect(
        bkc.connect(addr1).transfer(owner.address, 1)
      ).to.be.reverted;
      
      expect(await bkc.balanceOf(owner.address)).to.equal(initialOwnerBalance);
    });

    it("Should update balances after transfers", async function () {
      const { bkc, owner, addr1, addr2 } = await loadFixture(deployBachKhoaCoinFixture);
      
      const amount1 = ethers.parseUnits("100", 18);
      const amount2 = ethers.parseUnits("50", 18);
      
      await bkc.transfer(addr1.address, amount1);
      expect(await bkc.balanceOf(addr1.address)).to.equal(amount1);
      
      await bkc.transfer(addr2.address, amount2);
      expect(await bkc.balanceOf(addr2.address)).to.equal(amount2);
    });
  });

  describe("Allowance and Approval", function () {
    it("Should approve tokens for delegated transfer", async function () {
      const { bkc, owner, addr1 } = await loadFixture(deployBachKhoaCoinFixture);
      
      const approveAmount = ethers.parseUnits("100", 18);
      
      await expect(bkc.approve(addr1.address, approveAmount))
        .to.emit(bkc, "Approval")
        .withArgs(owner.address, addr1.address, approveAmount);
      
      expect(await bkc.allowance(owner.address, addr1.address)).to.equal(approveAmount);
    });

    it("Should allow transferFrom after approval", async function () {
      const { bkc, owner, addr1, addr2 } = await loadFixture(deployBachKhoaCoinFixture);
      
      const amount = ethers.parseUnits("100", 18);
      
      await bkc.approve(addr1.address, amount);
      
      await expect(
        bkc.connect(addr1).transferFrom(owner.address, addr2.address, amount)
      ).to.changeTokenBalances(bkc, [owner, addr2], [-amount, amount]);
      
      expect(await bkc.allowance(owner.address, addr1.address)).to.equal(0);
    });

    it("Should fail transferFrom without approval", async function () {
      const { bkc, owner, addr1, addr2 } = await loadFixture(deployBachKhoaCoinFixture);
      
      await expect(
        bkc.connect(addr1).transferFrom(owner.address, addr2.address, 1)
      ).to.be.reverted;
    });
  });

  describe("Burning", function () {
    it("Should allow token holders to burn their tokens", async function () {
      const { bkc, owner, initialSupply } = await loadFixture(deployBachKhoaCoinFixture);
      
      const burnAmount = ethers.parseUnits("100", 18);
      
      await expect(bkc.burn(burnAmount))
        .to.emit(bkc, "Transfer")
        .withArgs(owner.address, ethers.ZeroAddress, burnAmount);
      
      expect(await bkc.totalSupply()).to.equal(initialSupply - burnAmount);
      expect(await bkc.balanceOf(owner.address)).to.equal(initialSupply - burnAmount);
    });

    it("Should fail if trying to burn more than balance", async function () {
      const { bkc, addr1 } = await loadFixture(deployBachKhoaCoinFixture);
      
      await expect(
        bkc.connect(addr1).burn(ethers.parseUnits("1", 18))
      ).to.be.reverted;
    });
  });

  describe("Pausable", function () {
    it("Should allow owner to pause", async function () {
      const { bkc, owner } = await loadFixture(deployBachKhoaCoinFixture);
      
      await expect(bkc.pause())
        .to.emit(bkc, "Paused")
        .withArgs(owner.address);
      
      expect(await bkc.paused()).to.equal(true);
    });

    it("Should allow owner to unpause", async function () {
      const { bkc, owner } = await loadFixture(deployBachKhoaCoinFixture);
      
      await bkc.pause();
      
      await expect(bkc.unpause())
        .to.emit(bkc, "Unpaused")
        .withArgs(owner.address);
      
      expect(await bkc.paused()).to.equal(false);
    });

    it("Should prevent transfers when paused", async function () {
      const { bkc, owner, addr1 } = await loadFixture(deployBachKhoaCoinFixture);
      
      await bkc.pause();
      
      await expect(
        bkc.transfer(addr1.address, ethers.parseUnits("100", 18))
      ).to.be.revertedWithCustomError(bkc, "EnforcedPause");
    });

    it("Should allow transfers after unpause", async function () {
      const { bkc, owner, addr1 } = await loadFixture(deployBachKhoaCoinFixture);
      
      await bkc.pause();
      await bkc.unpause();
      
      const amount = ethers.parseUnits("100", 18);
      await expect(bkc.transfer(addr1.address, amount))
        .to.changeTokenBalances(bkc, [owner, addr1], [-amount, amount]);
    });

    it("Should fail if non-owner tries to pause", async function () {
      const { bkc, addr1 } = await loadFixture(deployBachKhoaCoinFixture);
      
      await expect(
        bkc.connect(addr1).pause()
      ).to.be.revertedWithCustomError(bkc, "OwnableUnauthorizedAccount");
    });

    it("Should fail if non-owner tries to unpause", async function () {
      const { bkc, owner, addr1 } = await loadFixture(deployBachKhoaCoinFixture);
      
      await bkc.pause();
      
      await expect(
        bkc.connect(addr1).unpause()
      ).to.be.revertedWithCustomError(bkc, "OwnableUnauthorizedAccount");
    });
  });

  describe("Ownership", function () {
    it("Should transfer ownership", async function () {
      const { bkc, owner, addr1 } = await loadFixture(deployBachKhoaCoinFixture);
      
      await expect(bkc.transferOwnership(addr1.address))
        .to.emit(bkc, "OwnershipTransferred")
        .withArgs(owner.address, addr1.address);
      
      expect(await bkc.owner()).to.equal(addr1.address);
    });

    it("Should fail to transfer ownership to zero address", async function () {
      const { bkc } = await loadFixture(deployBachKhoaCoinFixture);
      
      await expect(
        bkc.transferOwnership(ethers.ZeroAddress)
      ).to.be.revertedWith("BKC: new owner is the zero address");
    });

    it("Should fail if non-owner tries to transfer ownership", async function () {
      const { bkc, addr1, addr2 } = await loadFixture(deployBachKhoaCoinFixture);
      
      await expect(
        bkc.connect(addr1).transferOwnership(addr2.address)
      ).to.be.revertedWithCustomError(bkc, "OwnableUnauthorizedAccount");
    });
  });

  describe("Token Information", function () {
    it("Should return correct token information", async function () {
      const { bkc, initialSupply } = await loadFixture(deployBachKhoaCoinFixture);
      
      const info = await bkc.getTokenInfo();
      
      expect(info.tokenName).to.equal("BachKhoaCoin");
      expect(info.tokenSymbol).to.equal("BKC");
      expect(info.tokenDecimals).to.equal(18);
      expect(info.totalTokenSupply).to.equal(initialSupply);
      expect(info.maxTokenSupply).to.equal(initialSupply);
      expect(info.isPaused).to.equal(false);
    });
  });

  describe("EIP-2612 Permit", function () {
    it("Should have correct domain separator", async function () {
      const { bkc } = await loadFixture(deployBachKhoaCoinFixture);
      
      const domain = await bkc.eip712Domain();
      expect(domain.name).to.equal("BachKhoaCoin");
    });
  });
});

