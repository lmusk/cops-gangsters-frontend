import { CountdownCircleTimer } from 'react-countdown-circle-timer'
import { AnimateOnChange } from 'react-animation'
import { useEffect, useState } from 'react'


export default function Trade() {
    const [timerSize, setTimerSize] = useState(220);
    const [strokeWidth, setStrokeWidth] = useState(8);
    const [selectedBetAmount, setSelectedBetAmount] = useState<number>(1);

    console.log(timerSize, 'timer')
    const handleResize = () => {
        let width = window.innerWidth;
        if (width > 1500) { setTimerSize(220); setStrokeWidth(8) }
        else if (width > 1000) { setTimerSize(150); setStrokeWidth(6) }
        else { setTimerSize(110); setStrokeWidth(4) }
    }
    window.addEventListener('resize', handleResize);

    useEffect(() => {
        handleResize();
    }, [])

    return (
        < div >
            <div className="flex flex-col relative w-[100vw] sm:w-[96vw] h-[85vh] px-[2vw]">
                <div className="sm:absolute flex flex-col top-0 left-1/2 sm:-translate-x-1/2 w-full sm:ml-[2vw] sm:w-[54%] h-[88%] xl:h-[90%] 2xl:h-[91]">
                    <div className="grid grid-cols-2">
                        <div className="p-3 text-[#f7c365]">
                            <p className='text-[#b9b9b9] font-bold'>Your Investment</p>
                            <p className='font-bold text-xl md:text-3xl'><span className='text-xl font-bold'>$</span>12.23423</p>
                            <p className='text-[#b4b4b4] font-bold'>Potential Return</p>
                            <p className='font-bold text-xl md:text-3xl'><span className='text-xl font-bold'>$</span>3324.235</p>
                        </div>
                        <div className='absolute top-[10px] z-10 bg-[#8f8f8f85] rounded-full left-1/2 -translate-x-1/2'>
                            <CountdownCircleTimer
                                strokeWidth={strokeWidth}
                                size={timerSize}
                                isPlaying
                                duration={7}
                                colors={['#004777', '#F7B801', '#A30000', '#A30000']}
                                colorsTime={[7, 5, 2, 0]}
                            >
                                {({ remainingTime }) => (
                                    <p className='text-white font-bold text-[50px] animate-infinite-timer'>
                                        <AnimateOnChange
                                            animationIn="bounceIn"
                                            animationOut="bounceOut"
                                            durationOut={500}
                                        >
                                            {remainingTime}
                                        </AnimateOnChange>
                                    </p>
                                )}
                            </CountdownCircleTimer>
                        </div>
                        <div className="p-3 text-[#f7c365] text-right">
                            <p className='text-[#b9b9b9] font-bold'>Your Investment</p>
                            <p className='font-bold text-xl md:text-3xl'><span className='text-xl font-bold'>$</span>12.23423</p>
                            <p className='text-[#b4b4b4] font-bold'>Potential Return</p>
                            <p className='font-bold text-xl md:text-3xl'><span className='text-xl font-bold'>$</span>3324.235</p>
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
                                    <p className="text-black text-center hidden sm:block sm:text-xl md:text-2xl lg:text-3xl">COPS</p>
                                    <div className="grid grid-cols-2">
                                        <div className="">
                                            <p className="text-black text-xl sm:text-[3vw]"><span className="text-xl sm:text-4xl mr-2">$</span>900</p>
                                        </div>
                                        <div className="text-black text-end pr-3">
                                            <p>players</p>
                                            <p className="sm:text-2xl">12</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full h-full relative pb-[60px] sm:pb-14">
                                    <div className="flex flex-wrap w-full">
                                        {
                                            [1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6].map((_, index: number) => (
                                                <div key={index + 'time'} className="flex flex-col w-[16.66%] sm:w-[33.3%] gap-2 p-2 items-center text-center ">
                                                    <div className="flex w-[30px] h-[30px] sm:w-[35px] sm:h-[35px] md:w-[50px] md:h-[50px] lg:w-[70px] lg:h-[70px] rounded-full justify-center items-center text-black bg-blue-600">
                                                        BB
                                                    </div>
                                                    <p className=" font-bold hidden sm:block">10.000</p>
                                                </div>
                                            ))
                                        }
                                    </div>
                                    <button className="absolute bottom-3 w-[80%] left-1/2 -translate-x-1/2 bg-[blue] border-b-[15px] border-[#19196452] px-6 py-3 sm:px-7 sm:py-5 text-white text-[15px] xl:text-5xl md:text-2xl rounded-3xl ">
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
                                    <p className="text-black text-center hidden sm:block sm:text-xl md:text-2xl lg:text-3xl">COPS</p>
                                    <div className="grid grid-cols-2">
                                        <div className="">
                                            <p className="text-black text-xl sm:text-[3vw]"><span className="text-xl sm:text-4xl mr-2">$</span>900</p>
                                        </div>
                                        <div className="text-black text-end pr-3">
                                            <p>players</p>
                                            <p className="sm:text-2xl">12</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full h-full relative pb-[60px] sm:pb-14">
                                    <div className="flex flex-wrap w-full">
                                        {
                                            [1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6].map((_, index: number) => (
                                                <div key={index + 'player'} className="flex flex-col w-[16.66%] sm:w-[33.3%] gap-2 p-2 items-center text-center ">
                                                    <div className="flex w-[30px] h-[30px] sm:w-[35px] sm:h-[35px] md:w-[50px] md:h-[50px] lg:w-[70px] lg:h-[70px] rounded-full justify-center items-center text-black bg-red-600">
                                                        BB
                                                    </div>
                                                    <p className=" font-bold hidden sm:block">10.000</p>
                                                </div>
                                            ))
                                        }
                                    </div>

                                    <button className="absolute bottom-3 w-[80%] left-1/2 -translate-x-1/2 bg-[#bd2d2d] border-b-[15px] border-[#642727] px-6 py-3 sm:px-7 sm:py-5 text-white text-[15px] xl:text-5xl md:text-2xl rounded-3xl ">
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
                                    <button onClick={() => setSelectedBetAmount(i)} className={`w-full sm:p-1 md:p-2 border-4 border-[#7fb326] rounded-xl font-bold text-lg sm:text-xl lg:text-2xl ${selectedBetAmount === i ? 'bg-[#7fb326] text-white' : 'text-[#7fb326]'} `}>
                                        <span className='text-base'>$</span>{i}
                                    </button>
                                </div>
                            ))
                        }

                    </div>
                </div>
            </div>
        </div >
    )
}