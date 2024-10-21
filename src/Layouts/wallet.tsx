import { useEffect, useState } from 'react'
import { Connection, PublicKey, clusterApiUrl } from '@solana/web3.js';

export const Wallet = () => {
    const [walletAddress, setWalletAddress] = useState<string>('');

    const checkIfWalletIsConnected = async () => {
        try {
            const { solana }: any = window;
            if (solana && solana.isPhantom) {
                console.log("Phantom wallet found!");
                const response = await solana.connect({ onlyIfTrusted: true });
                console.log('Connected with Public Key:', response.publicKey.toString());
                setWalletAddress(response.publicKey.toString());
            } else {
                alert('Solana wallet not found! Get a Phantom Wallet 👻');
            }
        } catch (error: any) {
            console.log(error);
        }
    }

    const connectWallet = async () => {
        const { solana }: any = window;

        if (walletAddress) {
            setWalletAddress('');
        } else {
            if (solana) {
                const response = await solana.connect();
                console.log('Connected with Public Key:', response.publicKey.toString());
                setWalletAddress(response.publicKey.toString());
            }
        }

    };

    useEffect(() => {
        const onLoad = async () => {
            await checkIfWalletIsConnected();
        };
        window.addEventListener('load', onLoad);
        return () => window.removeEventListener('load', onLoad);
    }, []);
    return (
        <button className='wallet-btn' onClick={connectWallet} >{walletAddress !== '' ? `${walletAddress.slice(0,4)}...${walletAddress.slice(-4)}` : 'Connect'}</button>
    )
}