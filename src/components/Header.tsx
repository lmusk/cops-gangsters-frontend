import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { ethers } from 'ethers';
import { CoinbaseWalletSDK } from "@coinbase/wallet-sdk";

import { WalletContext } from '../context/walletContext';
import { ThemeContext } from '../context/themeContext';
import "./header.css";
// wallet logos
import metamask from "../assets/image/wallets/metamask.png";
import walletconnect from "../assets/image/wallets/walletconnect.png";
import coinbase from "../assets/image/wallets/coinbase.png";

const coinbaseWallet = new CoinbaseWalletSDK({
    appName: "My App",
    appLogoUrl: "https://example.com/logo.png",
});

const Header = () => {
    const [openMenu, setOpenMenu] = useState(false);
    const [hamburger, setHamburger] = useState(false);
    const theme = useContext(ThemeContext);
    const wallet = useContext(WalletContext);
    const toggleMenu = () => {
        setOpenMenu(!openMenu);
    }

    const toggleHamburger = () => {
        setHamburger(!hamburger);
    }

    const connectMetamask = async () => {
        try {
            if (!window.ethereum) {
                console.error('MetaMask is not installed');
                return;
            }
            await window.ethereum.request({ method: 'eth_requestAccounts' });
            const provider = new ethers.BrowserProvider(window.ethereum);

            const accounts = await provider.listAccounts();
            const userAccount = accounts[0];
            wallet?.setAddress(userAccount.address);
            setOpenMenu(false);
        } catch (error) {
            setOpenMenu(false);
        }
    }

    const disconnectMetamask = async () => {
        wallet?.setAddress("");
        setOpenMenu(false);
    }

    return (
        <header className='header'>
            <div className='h-container'>
                <Link to='/' className='logo hidden md:block'>NFT Marketplace</Link>
                <Link to='/' className='logo md:hidden'>NFT</Link>
                <div className='search-wrap'>
                    <input
                        type='text'
                        placeholder='Search by art name, creator or collection'
                        className='search-input'
                    />
                </div>
                <nav className='des-menu'>
                    <Link to="/explore" className='menu-item'>Explore</Link>
                    <Link to="/staking" className='menu-item'>Staking</Link>
                    <Link to="/collection" className='menu-item'>Collection</Link>
                </nav>
                <nav className={`menu ${hamburger ? 'active' : 'deactive'}`}>
                    <div className='absolute top-4 flex justify-end cursor-pointer text-2xl right-4' onClick={toggleHamburger}>&times;</div>
                    <Link to="/explore" className='menu-item'>Explore</Link>
                    <Link to="/staking" className='menu-item'>Staking</Link>
                    <Link to="/collection" className='menu-item'>Collection</Link>
                </nav>
                <div className='flex items-center'>
                    <nav className='mob-menu'>
                        <button className='mob-menu-btn' onClick={toggleHamburger}>☰</button>
                    </nav>
                    {wallet?.address === "" ?
                        <button className='wallet-btn' onClick={toggleMenu} >
                            Connect
                        </button> :
                        <button className='wallet-btn' onClick={disconnectMetamask} >
                            {wallet?.address.slice(0, 6)}...{wallet?.address.slice(-4)}
                        </button>
                    }

                    <button onClick={theme?.toggleTheme} className='theme-btn'>
                        {theme?.theme === 'dark' ? '☀️' : '🌙'}
                    </button>
                </div>
                {openMenu &&
                    <div className='wallet-connect-modal'>
                        <div className='wallet-connect-modal-bg' onClick={() => setOpenMenu(false)}></div>
                        <div className='wallet-connect-modal-content'>
                            <div className='wallet-title'>Connect to a wallet</div>
                            <div className='wallet-items'>
                                <div className='wallet-item' onClick={connectMetamask} ><img width='30px' src={metamask} alt='metamask' />Connect with Metamask</div>
                                <div className='wallet-item'><img width='30px' src={walletconnect} alt='walletconnect' />Connect with WalletConnect</div>
                                <div className='wallet-item p-2'><img width='50px' src={coinbase} alt='coinbase' />Connect with Coinbase</div>
                            </div>
                        </div>
                    </div>
                }
            </div>
        </header>
    )
}

export default Header;