import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';

import '../styles/layouts.css'
import FacebookPng from "../assets/image/links/Facebook.png";
import InstagramPng from "../assets/image/links/Instagram.png";
import TwitterPng from "../assets/image/links/twitter.png";
import TelegramPng from "../assets/image/links/telegram.png";
import { Wallet } from './wallet';

export default function Header() {
    const location = useLocation();
    const isHome = (location.pathname === '/');

    return (
        <div className="w-full px-2 md:px-14 py-5 flex justify-between items-center relative">
            <div className='w-[140px] sm:w-[200px] md:w-[240px] lg:w-[336px] h-[45px] sm:h-[65px] md:h-[85px] bg-[#D9D9D9] flex items-center justify-center text-3xl'>Logo</div>
            {!isHome && <Wallet />}
            <div className='flex gap-2'>
                <Link to='/'><img src={FacebookPng} alt="facebook" className='w-7 md:w-full' /></Link>
                <Link to='/'><img src={InstagramPng} alt="instagram " className='w-7 md:w-full' /></Link>
                <Link to='/'><img src={TwitterPng} alt="twitter " className='w-7 md:w-full' /></Link>
                <Link to='/'><img src={TelegramPng} alt="telegram " className='w-7 md:w-full' /></Link>
            </div>
        </div>
    )
}