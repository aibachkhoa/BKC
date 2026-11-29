import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';

// Component React để swap BKC
const BKCSwap = () => {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [address, setAddress] = useState('');
  const [balance, setBalance] = useState('0');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const BKC_CONTRACT = '0x7418fF4300262A8439C06901824e72a846Ef544c';
  const BKC_ABI = [
    "function transfer(address to, uint256 amount) returns (bool)",
    "function balanceOf(address account) view returns (uint256)",
    "function decimals() view returns (uint8)",
    "function name() view returns (string)",
    "function symbol() view returns (string)"
  ];

  // Connect Wallet
  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert('Vui lòng cài đặt MetaMask!');
        return;
      }

      const accounts = await window.ethereum.request({ 
        method: 'eth_requestAccounts' 
      });

      const web3Provider = new ethers.providers.Web3Provider(window.ethereum);
      const web3Signer = web3Provider.getSigner();
      
      setProvider(web3Provider);
      setSigner(web3Signer);
      setAddress(accounts[0]);

      // Get balance
      await updateBalance(accounts[0], web3Signer);
      
      setStatus('✅ Đã kết nối thành công!');
    } catch (error) {
      console.error(error);
      setStatus('❌ Lỗi kết nối: ' + error.message);
    }
  };

  // Update balance
  const updateBalance = async (addr, sig) => {
    try {
      const contract = new ethers.Contract(BKC_CONTRACT, BKC_ABI, sig);
      const bal = await contract.balanceOf(addr);
      const formatted = ethers.utils.formatUnits(bal, 18);
      setBalance(parseFloat(formatted).toFixed(2));
    } catch (error) {
      console.error('Error getting balance:', error);
    }
  };

  // Transfer BKC
  const transfer = async (toAddress, amount) => {
    try {
      if (!signer) {
        setStatus('❌ Vui lòng connect wallet!');
        return;
      }

      setLoading(true);
      setStatus('🔄 Đang gửi transaction...');

      const contract = new ethers.Contract(BKC_CONTRACT, BKC_ABI, signer);
      const amountInWei = ethers.utils.parseUnits(amount.toString(), 18);

      const tx = await contract.transfer(toAddress, amountInWei);
      setStatus(`⏳ Transaction sent: ${tx.hash.slice(0, 10)}...`);

      const receipt = await tx.wait();
      
      if (receipt.status === 1) {
        setStatus(`✅ Transfer thành công!`);
        await updateBalance(address, signer);
        setAmount('');
      } else {
        setStatus('❌ Transaction thất bại!');
      }
    } catch (error) {
      console.error(error);
      if (error.code === 4001) {
        setStatus('❌ Bạn đã từ chối transaction');
      } else {
        setStatus('❌ Lỗi: ' + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  // Handle buy (example: buy product for 1000 BKC)
  const handleBuy = () => {
    const merchantAddress = '0xa6896D17549113365c46F70cAfEc2Eb66d90aD3d';
    transfer(merchantAddress, amount);
  };

  // Listen for account changes
  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length > 0) {
          setAddress(accounts[0]);
          if (signer) {
            updateBalance(accounts[0], signer);
          }
        } else {
          setAddress('');
          setBalance('0');
        }
      });

      window.ethereum.on('chainChanged', () => {
        window.location.reload();
      });
    }
  }, [signer]);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🪙 BachKhoaCoin Swap</h1>
      
      {!address ? (
        <button style={styles.button} onClick={connectWallet}>
          🦊 Connect MetaMask
        </button>
      ) : (
        <div style={styles.walletInfo}>
          <p><strong>Địa chỉ:</strong> {address.slice(0, 6)}...{address.slice(-4)}</p>
          <p><strong>Số dư BKC:</strong> {balance} BKC</p>
        </div>
      )}

      {address && (
        <div style={styles.swapBox}>
          <h3>Transfer BKC</h3>
          <input
            type="number"
            placeholder="Số lượng BKC"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={styles.input}
            disabled={loading}
          />
          <button
            style={styles.button}
            onClick={handleBuy}
            disabled={loading || !amount}
          >
            {loading ? '⏳ Đang xử lý...' : '💸 Thanh Toán'}
          </button>
        </div>
      )}

      {status && (
        <div style={styles.status}>
          {status}
        </div>
      )}

      <div style={styles.info}>
        <h4>ℹ️ Thông Tin Token</h4>
        <p><strong>Contract:</strong> {BKC_CONTRACT}</p>
        <p><strong>Network:</strong> Sepolia Testnet</p>
        <a 
          href={`https://sepolia.etherscan.io/address/${BKC_CONTRACT}`}
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
        >
          📊 Xem trên Etherscan
        </a>
      </div>
    </div>
  );
};

// Styles
const styles = {
  container: {
    maxWidth: '600px',
    margin: '40px auto',
    padding: '30px',
    background: 'white',
    borderRadius: '20px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
    fontFamily: 'Arial, sans-serif',
  },
  title: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '30px',
  },
  button: {
    width: '100%',
    padding: '15px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '10px',
  },
  walletInfo: {
    background: '#f8f9fa',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '20px',
  },
  swapBox: {
    background: '#f8f9fa',
    padding: '20px',
    borderRadius: '10px',
    marginTop: '20px',
  },
  input: {
    width: '100%',
    padding: '12px',
    fontSize: '16px',
    border: '2px solid #e9ecef',
    borderRadius: '8px',
    marginBottom: '10px',
    boxSizing: 'border-box',
  },
  status: {
    padding: '15px',
    background: '#d1ecf1',
    borderRadius: '8px',
    marginTop: '20px',
    textAlign: 'center',
  },
  info: {
    marginTop: '30px',
    padding: '20px',
    background: '#f8f9fa',
    borderRadius: '10px',
    fontSize: '14px',
  },
  link: {
    color: '#667eea',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
};

export default BKCSwap;
