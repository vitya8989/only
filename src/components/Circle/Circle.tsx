import React from "react";
import { dataSlide } from "../../types";
import { useMediaQuery } from 'react-responsive';
import styles from './Circle.module.scss'

interface CircleProps {
    data: dataSlide[];
    handleDotClick: (index: number) => void;
    currentSlide: number;
}

export const Circle: React.FC<CircleProps> = ({data, handleDotClick, currentSlide}) => {
    const isTablet = useMediaQuery({ maxWidth: 1023 })
    const radius = isTablet ? 160 : 265;
    const center = isTablet ? 160 : 265;
    const angleStep = 360 / data.length;
    const rotation = -60 - currentSlide * angleStep;

    return (
        <div
            className={styles.circle}
            style={{ transform: `rotate(${rotation}deg)` }}
        >
            {data.map((item, i) => {
                const angle = (2 * Math.PI * i) / data.length;
                const x = center + radius * Math.cos(angle);
                const y = center + radius * Math.sin(angle);

                return (
                    <div
                        key={item.id}
                        className={`${styles.dot} ${i === currentSlide ? styles.active : ""}`}
                        style={{
                            left: `${x}px`,
                            top: `${y}px`,
                            transform: `translate(-50%, -50%) rotate(${-rotation}deg)`
                        }}
                        onClick={() => handleDotClick(i)}
                    >
                        {i + 1}
                        <span className={styles.label}>{item.label}</span>
                    </div>
                );
            })}
        </div>
    );
};
