import { useEffect, useState, useContext } from 'react'

import { GameContext } from '../../context/gameContext';
import { socket } from '../../context/gameContext';
import { getTimeData } from '../../apis/bettingApis';
import Timer from './Timer';
import { AuthModal } from '../../components/AuthModal';

export default function Trade() {
    const context = useContext(GameContext);
    const [openModal, setOpenModal] = useState<boolean>(!context?.authorized || false);
    const toggleModal = () => {
        setOpenModal(!openModal);
    };
    useEffect(() => {
        console.log(openModal, "openModal");
        setOpenModal(!context?.authorized);
    }, [context?.authorized])

    const [selectedBetAmount, setSelectedBetAmount] = useState<number>(5);
    useEffect(() => {

        getTimeData().then(result => {
            console.log(result.data, 'result')
        })
        socket.emit('join_bet_room');
    }, []);

    const placeBet = (choice: boolean) => {
        if (context?.timeController.canBet) {
            socket.emit('place_bet', {
                wallet_address: context.walletAddress,
                user_name: context.userName,
                choice,
                bet_amount: selectedBetAmount
            });
        }
    }

    return (
        < div >
            <div className="flex flex-col relative w-[100vw] sm:w-[96vw] h-[85vh] px-[2vw]">
                <div className="sm:absolute flex flex-col top-0 left-1/2 sm:-translate-x-1/2 w-full sm:ml-[2vw] sm:w-[54%] h-[88%] xl:h-[90%] 2xl:h-[91]">
                    <div className="grid grid-cols-2">
                        <div className="p-3 text-[#f7c365]">
                            <p className='text-[#b9b9b9] font-bold'>Your Investment</p>
                            <p className='font-bold text-xl md:text-3xl'><span className='text-xl font-bold'>$</span>{selectedBetAmount}</p>
                            <p className='text-[#b4b4b4] font-bold'>Potential Return</p>
                            <p className='font-bold text-xl md:text-3xl'><span className='text-xl font-bold'>$</span>{!context?.totalAmounts || context.totalAmounts.totalCopsAmount === 0 ? 0 : context?.totalAmounts.totalBetAmount / context?.totalAmounts.totalCopsAmount * 95 / 100}</p>
                        </div>
                        <div className='absolute top-[10px] z-10 bg-[#8f8f8f85] rounded-full left-1/2 -translate-x-1/2'>
                            <Timer />
                        </div>
                        <div className="p-3 text-[#f7c365] text-right">
                            <p className='text-[#b9b9b9] font-bold'>Your Investment</p>
                            <p className='font-bold text-xl md:text-3xl'><span className='text-xl font-bold'>$</span>{selectedBetAmount}</p>
                            <p className='text-[#b4b4b4] font-bold'>Potential Return</p>
                            <p className='font-bold text-xl md:text-3xl'><span className='text-xl font-bold'>$</span>{!context?.totalAmounts || context.totalAmounts.totalGangAmount === 0 ? 0 : context?.totalAmounts.totalBetAmount / context?.totalAmounts.totalGangAmount * 95 / 100}</p>
                        </div>
                    </div>
                    <div className='relative h-full rounded-xl'>

                    </div>
                </div>
                <div className="sm:absolute flex flex-row top-0 justify-center space-x-0 sm:space-x-[54%] w-full sm:h-full">
                    <div className="w-[50%] sm:w-[23%] h-18 bg-[#D9D9D9]">
                        <div className="p-2 w-full h-full">
                            <div className="flex flex-col w-full h-full rounded-2xl">
                                <div className="w-full p-1 ">
                                    <p className="text-black text-center hidden sm:block sm:text-xl md:text-2xl lg:text-3xl font-bold">COPS</p>
                                    <div className="grid grid-cols-2">
                                        <div className="">
                                            <p>Total Stake</p>
                                            <p className="text-black text-xl sm:text-[3vw] font-bold"><span className="text-xl sm:text-4xl mr-2 font-bold">$</span>{context?.totalAmounts.totalCopsAmount}</p>
                                        </div>
                                        <div className="text-black text-end pr-3">
                                            <p>players</p>
                                            <p className="sm:text-2xl">{context?.copsUsers.length}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full h-full relative pb-[60px] sm:pb-14 border-t border-black">
                                    <div className="flex flex-wrap w-full">
                                        {
                                            context?.copsUsers.map((user: BettedUserProps, index: number) => (
                                                <div key={index + 'time'} className="flex flex-col w-[16.66%] sm:w-[33.3%] gap-2 p-2 items-center text-center ">
                                                    <div className="bet-icon bg-[#2F40F7]">
                                                        {user.userName.slice(0, 1)}
                                                    </div>
                                                    <p className=" font-bold hidden sm:block">{user.betAmount}</p>
                                                </div>
                                            ))
                                        }
                                    </div>
                                    <button onClick={() => placeBet(true)} className="absolute bottom-3 w-[80%] left-1/2 -translate-x-1/2 bg-[blue] border-b-[15px] border-[#19196452] px-6 py-3 sm:px-7 sm:py-5 text-white text-[15px] xl:text-5xl md:text-2xl rounded-3xl ">
                                        COPS
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-[50%] sm:w-[23%] h-18 bg-[#D9D9D9]">
                        <div className="p-2 w-full h-full">
                            <div className="flex flex-col w-full h-full rounded-2xl">
                                <div className="w-full p-1">
                                    <p className="text-black text-center hidden sm:block sm:text-xl md:text-2xl lg:text-3xl font-bold">Gansters</p>
                                    <div className="grid grid-cols-2">
                                        <div className="">
                                            <p>Total Stake</p>
                                            <p className="text-black text-xl sm:text-[3vw] font-bold"><span className="text-xl sm:text-4xl mr-2 font-bold">$</span>{context?.totalAmounts.totalGangAmount}</p>
                                        </div>
                                        <div className="text-black text-end pr-3">
                                            <p>players</p>
                                            <p className="sm:text-2xl">{context?.gangUsers.length}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full h-full relative pb-[60px] sm:pb-14 border-black border-t">
                                    <div className="flex flex-wrap w-full">
                                        {
                                            context?.gangUsers.map((user, index: number) => (
                                                <div key={index + 'player'} className="flex flex-col w-[16.66%] sm:w-[33.3%] gap-2 p-2 items-center text-center ">
                                                    <div className="bet-icon bg-[#F76E2F]">
                                                        {user.userName.slice(0, 1)}
                                                    </div>
                                                    <p className=" font-bold hidden sm:block">{user.betAmount}</p>
                                                </div>
                                            ))
                                        }
                                    </div>

                                    <button onClick={() => placeBet(false)} className="absolute bottom-3 w-[80%] left-1/2 -translate-x-1/2 bg-[#bd2d2d] border-b-[15px] border-[#642727] px-6 py-3 sm:px-7 sm:py-5 text-white text-[15px] xl:text-5xl md:text-2xl rounded-3xl ">
                                        Gangster
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="sm:absolute bottom-0 left-1/2 sm:-translate-x-1/2 w-full sm:ml-[2vw] sm:w-[54%]">
                    <div className="grid grid-cols-7">
                        {
                            [1, 3, 5, 7, 10, 15, 25].map((i) => (
                                <div key={i} className="p-1 hover:scale-110">
                                    <button onClick={() => setSelectedBetAmount(i)} className={`bet-amount-btn ${selectedBetAmount === i ? 'bg-[#7fb326] text-white' : 'text-[#7fb326]'} `}>
                                        <span className='text-base'>$</span>{i}
                                    </button>
                                </div>
                            ))
                        }

                    </div>
                </div>
            </div>
            <AuthModal openModal={openModal} toggleModal={toggleModal} />
        </div>
    )
}