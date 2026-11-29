// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Pausable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Permit.sol";

/**
 * @title BachKhoaCoin
 * @dev Implementation of the BachKhoaCoin (BKC) ERC-20 Token
 * 
 * Features:
 * - ERC20 standard token with 18 decimals
 * - Burnable: Token holders can burn their tokens
 * - Pausable: Owner can pause/unpause all token transfers in emergency
 * - Permit: Gasless approvals using EIP-2612
 * - Fixed supply: No minting after initial deployment
 * - Ownership: Initial owner has pause/unpause capabilities
 * 
 * Token Details:
 * - Name: BachKhoaCoin
 * - Symbol: BKC
 * - Decimals: 18
 * - Initial Supply: Set during deployment
 */
contract BachKhoaCoin is ERC20, ERC20Burnable, ERC20Pausable, Ownable, ERC20Permit {
    
    // Maximum supply cap (if needed for future reference)
    uint256 private immutable _maxSupply;
    
    // Event emitted when contract is deployed
    event BachKhoaCoinDeployed(address indexed owner, uint256 initialSupply);
    
    /**
     * @dev Constructor that mints initial supply to the deployer
     * @param initialSupply The initial supply of tokens (in smallest unit, with 18 decimals)
     */
    constructor(uint256 initialSupply) 
        ERC20("BachKhoaCoin", "BKC") 
        Ownable(msg.sender)
        ERC20Permit("BachKhoaCoin")
    {
        require(initialSupply > 0, "BKC: Initial supply must be greater than 0");
        
        _maxSupply = initialSupply;
        _mint(msg.sender, initialSupply);
        
        emit BachKhoaCoinDeployed(msg.sender, initialSupply);
    }
    
    /**
     * @dev Returns the maximum supply of the token
     */
    function maxSupply() public view returns (uint256) {
        return _maxSupply;
    }
    
    /**
     * @dev Pause all token transfers
     * Can only be called by the owner
     */
    function pause() public onlyOwner {
        _pause();
    }
    
    /**
     * @dev Unpause all token transfers
     * Can only be called by the owner
     */
    function unpause() public onlyOwner {
        _unpause();
    }
    
    /**
     * @dev Hook that is called before any transfer of tokens
     * This includes minting and burning
     */
    function _update(address from, address to, uint256 value)
        internal
        override(ERC20, ERC20Pausable)
    {
        super._update(from, to, value);
    }
    
    /**
     * @dev Returns the number of decimals used for token amounts
     */
    function decimals() public pure override returns (uint8) {
        return 18;
    }
    
    /**
     * @dev Allows the current owner to transfer control of the contract to a newOwner
     * @param newOwner The address to transfer ownership to
     */
    function transferOwnership(address newOwner) public override onlyOwner {
        require(newOwner != address(0), "BKC: new owner is the zero address");
        super.transferOwnership(newOwner);
    }
    
    /**
     * @dev Returns token information
     */
    function getTokenInfo() public view returns (
        string memory tokenName,
        string memory tokenSymbol,
        uint8 tokenDecimals,
        uint256 totalTokenSupply,
        uint256 maxTokenSupply,
        bool isPaused
    ) {
        return (
            name(),
            symbol(),
            decimals(),
            totalSupply(),
            maxSupply(),
            paused()
        );
    }
}

