window.addEventListener("DOMContentLoaded", async () => {
  const contractAddress = "0x453890995E53C26D4B46F82Bf5C7268A5862b713"; 

  const abi = [
    "function deposit() payable",
    "function withdraw(uint256 amount)",
    "function getBalance() view returns (uint256)",
    "function owner() view returns (address)"
  ];

  const connectBtn = document.getElementById("connectBtn");
  const depositBtn = document.getElementById("depositBtn");
  const withdrawBtn = document.getElementById("withdrawBtn");
  const balanceEl = document.getElementById("balance");
  const depositInput = document.getElementById("depositAmount");
  const withdrawInput = document.getElementById("withdrawAmount");
  const contractAddrEl = document.getElementById("contractAddress");

  contractAddrEl.textContent = contractAddress;

  let provider, signer, contract;

  connectBtn.onclick = async () => {
    if (!window.ethereum) {
      alert("Установите MetaMask!");
      return;
    }

    try {
      provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      signer = await provider.getSigner();
      contract = new ethers.Contract(contractAddress, abi, signer);
      loadBalance();
      connectBtn.textContent = "Подключено ";
    } catch (err) {
      console.error(err);
      alert("Ошибка подключения: " + err.message);
    }
  };

  async function loadBalance() {
    if (!contract) return;
    const balance = await contract.getBalance();
    balanceEl.textContent = ethers.formatEther(balance);
  }

  depositBtn.onclick = async () => {
    if (!contract) return alert("Сначала подключите кошелёк!");
    const amount = depositInput.value;
    if (!amount || parseFloat(amount) <= 0) return alert("Введите сумму > 0");
    try {
      const tx = await contract.deposit({ value: ethers.parseEther(amount) });
      await tx.wait();
      loadBalance();
      depositInput.value = "";
    } catch (err) {
      console.error(err);
      alert("Ошибка депозита: " + err.message);
    }
  };

  withdrawBtn.onclick = async () => {
    if (!contract) return alert("Сначала подключите кошелёк!");
    const amount = withdrawInput.value;
    if (!amount || parseFloat(amount) <= 0) return alert("Введите сумму > 0");
    try {
      const tx = await contract.withdraw(ethers.parseEther(amount));
      await tx.wait();
      loadBalance();
      withdrawInput.value = "";
    } catch (err) {
      console.error(err);
      alert("Ошибка вывода: " + err.message);
    }
  };
});