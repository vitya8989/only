import React, {useRef, useState, useEffect, useCallback} from "react";
import { EffectFade, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from "swiper";
import cn from 'classnames';
import { gsap } from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import {Circle} from "../Circle/Circle";
import {dataSlide} from "../../types";
import {HistorySliderSmall} from "../HistorySliderSmall/HistorySliderSmall";

gsap?.registerPlugin?.(TextPlugin);

import styles from './HistorySlider.module.scss'
import {useMediaQuery} from "react-responsive";

interface HistorySliderProps {
    data: dataSlide[];
}

export const HistorySlider: React.FC<HistorySliderProps> = ({data}) => {
    const isMobile = useMediaQuery({ maxWidth: 767 });
    const swiperRef = useRef<SwiperType | null>(null);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);
    const startDateRef = useRef<HTMLDivElement | null>(null);
    const endDateRef = useRef<HTMLDivElement | null>(null);
    const timelineRef = useRef<any>(null);

    useEffect(() => {
        const startCurrent = startDateRef.current;
        const endCurrent = endDateRef.current;

        if (startCurrent && endCurrent) {
            startCurrent.textContent = data[0].dates[0].toString();
            endCurrent.textContent = data[0].dates[1].toString();
        }
    }, []);

    useEffect(() => {
        if (timelineRef.current) {
            timelineRef.current.kill();
        }

        const targetDates = data[currentSlide].dates;
        const startCurrent = startDateRef.current;
        const endCurrent = endDateRef.current;

        const timeline = gsap.timeline();
        timelineRef.current = timeline;

        if (startCurrent) {
            timeline.to(startCurrent, {
                duration: 0.8,
                innerText: targetDates[0],
                snap: { innerText: 1 },
                ease: "power2.out"
            }, 0);
        }

        if (endCurrent) {
            timeline.to(endCurrent, {
                duration: 0.8,
                innerText: targetDates[1],
                snap: { innerText: 1 },
                ease: "power2.out"
            }, 0.1);
        }
    }, [currentSlide]);

    const handleDotClick = useCallback((index: number) => {
        if (swiperRef.current) {
            swiperRef.current!.slideTo(index);
            setCurrentSlide(index);
        }
    },[swiperRef.current]);

    const handlePrev = () => {
        if (swiperRef.current && !isBeginning) {
            swiperRef.current!.slidePrev();
        }
    };

    const handleNext = () => {
        if (swiperRef.current && !isEnd) {
            swiperRef.current!.slideNext();
        }
    };

    const updateNavigationState = (swiper: SwiperType) => {
        setIsBeginning(swiper.isBeginning);
        setIsEnd(swiper.isEnd);
    };

    return (
        <div>
            <div className={styles.dates}>
                <div ref={startDateRef} className={styles.date} />
                <div ref={endDateRef} className={cn(styles.date, styles.endDate)} />

                {!isMobile && <Circle data={data} handleDotClick={handleDotClick} currentSlide={currentSlide}/>}
            </div>

            <div className={styles.counter}>
                {String(currentSlide + 1).padStart(2, "0")}/{String(data.length).padStart(2, "0")}
            </div>

            <div className={styles.arrows}>
                <div
                    className={cn(styles.arrow, isBeginning && styles.disabled)}
                    onClick={handlePrev}
                >
                    {isMobile ? (<svg width="6" height="8" viewBox="0 0 6 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4.74902 1.04181L1.62402 4.16681L4.74902 7.29181" stroke="#42567A" stroke-width="2"/>
                    </svg>) : (<svg width="10" height="14" viewBox="0 0 10 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.49988 0.750001L2.24988 7L8.49988 13.25" stroke="#42567A" strokeWidth="2"/>
                    </svg>)}
                </div>
                <div
                    className={cn(styles.arrow, styles.next, isEnd && styles.disabled)}
                    onClick={handleNext}
                >
                    {isMobile ? (<svg width="6" height="8" viewBox="0 0 6 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4.74902 1.04181L1.62402 4.16681L4.74902 7.29181" stroke="#42567A" stroke-width="2"/>
                    </svg>) : (<svg width="10" height="14" viewBox="0 0 10 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.49988 0.750001L2.24988 7L8.49988 13.25" stroke="#42567A" strokeWidth="2"/>
                    </svg>)}
                </div>
            </div>

            <Swiper
                className={styles.fadeSwiper}
                modules={[EffectFade, Pagination]}
                slidesPerView={1}
                effect="fade"
                pagination={{
                    enabled: isMobile,
                    clickable: true,
                }}
                onSwiper={(swiper: SwiperType) => {
                    swiperRef.current = swiper;
                    updateNavigationState(swiper);
                }}
                onSlideChange={(swiper: SwiperType) => {
                    setCurrentSlide(swiper.realIndex);
                    updateNavigationState(swiper);
                }}
                allowTouchMove={false}
            >
                {data.map((item) => (
                    <SwiperSlide className={styles.slide} key={item.id}>
                        <HistorySliderSmall slides={item.slides} label={item.label}/>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};