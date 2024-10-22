import { useEffect, useState } from 'react'
import { Connection, PublicKey, clusterApiUrl } from '@solana/web3.js';

import { useContext } from "react";

import { GameContext } from '../context/gameContext';

export const Wallet = () => {
    const [walletAddress, setWalletAddress] = useState<string>('');
    const context = useContext(GameContext);
    const checkIfWalletIsConnected = async () => {
        try {
            const { solana }: any = window;
            if (solana && solana.isPhantom) {
                const response = await solana.connect({ onlyIfTrusted: true });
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
            if (context?.authorized) {
                setWalletAddress('');
                context?.setWalletAddress('');
            } else {
                context?.setOpenModal(true);
            }
        } else {
            if (solana) {
                const response = await solana.connect();
                setWalletAddress(response.publicKey.toString());
            }
        }
    };

    useEffect(() => {
        if (walletAddress && walletAddress !== "")
            context?.setWalletAddress(walletAddress);
    }, [walletAddress])

    useEffect(() => {
        const onLoad = async () => {
            await checkIfWalletIsConnected();
        };
        window.addEventListener('load', onLoad);
        return () => window.removeEventListener('load', onLoad);
    }, []);
    return (
        <button className='wallet-btn' onClick={connectWallet} >{walletAddress !== '' ? context?.authorized ? `${walletAddress.slice(0, 4)}...${walletAddress.slice(-4)}` : 'Registration' : 'Connect'}</button>
    )
}