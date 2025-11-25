// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SimpleWallet {
    address public owner;
    uint256 public balance;

    event Deposited(address indexed sender, uint256 amount);
    event Withdrawn(address indexed to, uint256 amount);

    constructor() {
        owner = msg.sender;
    }

    receive() external payable {
        deposit();
    }

    fallback() external payable {
        deposit();
    }

    function deposit() public payable {
        require(msg.value > 0, "Must send more than 0 ETH");
        balance += msg.value;
        emit Deposited(msg.sender, msg.value);
    }

  
    function withdraw(uint256 amount) public {
        require(msg.sender == owner, "Only owner can withdraw");
        require(amount > 0 && amount <= balance, "Invalid amount");
        balance -= amount;
        (bool sent, ) = payable(owner).call{value: amount}("");
        require(sent, "Failed to send ETH");
        emit Withdrawn(owner, amount);
    }

   
    function getBalance() public view returns (uint256) {
        return address(this).balance;
    }
}