import React, { useEffect, useState } from 'react';

interface TimerProps {
    duration: number;
}

const Timer: React.FC<TimerProps> = ({ duration }) => {
    const [timeLeft, setTimeLeft] = useState(duration);
    const [circleValues, setCircleValues] = useState({ l: 100, k: 0 });

    useEffect(() => {
        let i = 1;
        setCircleValues({
            k: (i / duration) * 100,
            l: 100 - (i / duration) * 100,
        });

        const intervalId = setInterval(() => {
            if (i > duration) {
                clearInterval(intervalId);
                return;
            }
            const k = (i / duration) * 100;
            const l = 100 - k;
            setCircleValues({ l, k });
            setTimeLeft(duration - i);
            i++;
        }, 1000);

        return () => clearInterval(intervalId);
    }, [duration]);

    return (
        <svg width="100px" height="100px" viewBox="0 0 42 42" className="donut">
            <circle
                cx="21"
                cy="21"
                r="15.91549430918954"
                strokeDasharray={`${circleValues.l} ${circleValues.k}`}
                strokeDashoffset={circleValues.l}
                style={{
                    stroke: '#DDDEDF',
                    strokeWidth: 3,
                    strokeLinecap: 'round',
                    fill: 'transparent',
                    transition: 'all 1s linear',
                }}
            />
            <circle
                cx="21"
                cy="21"
                r="15.91549430918954"
                strokeDasharray={`${circleValues.k} ${circleValues.l}`}
                strokeDashoffset={circleValues.l}
                style={{
                    stroke: '#545557',
                    strokeWidth: 3,
                    strokeLinecap: 'round',
                    fill: 'transparent',
                    transition: 'all 1s linear',
                }}
            />
            <g className="chart-text">
                <text
                    x="50%"
                    y="50%"
                    dominantBaseline="middle"
                    textAnchor="middle"
                    id="counterText"
                    style={{
                        animation: 'heartBeat 1s infinite',
                        opacity: 1,
                    }}
                >
                    {timeLeft}
                </text>
            </g>
        </svg>
    );
};

export default Timer;