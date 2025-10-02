import React, {useRef, useState} from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from "swiper";
import cn from 'classnames';
import { gsap } from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';
import "swiper/css";
import {Data} from "../../types";
import {useMediaQuery} from "react-responsive";
import styles from './HistorySliderSmall.module.scss';

gsap?.registerPlugin?.(TextPlugin);

interface HistorySliderSmallProps {
    slides: Data[number]['slides'];
    label: Data[number]['label'];
}

export const HistorySliderSmall: React.FC<HistorySliderSmallProps> = ({slides, label}) => {
    const isMobile = useMediaQuery({ maxWidth: 767 });
    const swiperRef = useRef<SwiperType | null>(null);
    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);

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
        <div className={styles.root}>
            {isMobile && (<div className={styles.label}>{label}</div>)}
            {!isMobile && (<div
                className={cn(styles.arrow, styles.prev, isBeginning && styles.disabled)}
                onClick={handlePrev}
            >
                <svg width="8" height="12" viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1L6 6L1 11" stroke="#3877EE" strokeWidth="2"/>
                </svg>
            </div>)}
            {!isMobile && (<div
                className={cn(styles.arrow, styles.next, isEnd && styles.disabled)}
                onClick={handleNext}
            >
                <svg width="8" height="12" viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1L6 6L1 11" stroke="#3877EE" strokeWidth="2"/>
                </svg>
            </div>)}


            <Swiper
                className={styles.smallSlider}
                slidesPerView={'auto'}
                spaceBetween={25}
                onSwiper={(swiper: SwiperType) => {
                    swiperRef.current = swiper;
                    updateNavigationState(swiper);
                }}
                freeMode
                onSlideChange={(swiper: SwiperType) => {
                    updateNavigationState(swiper);
                }}
                breakpoints={{
                    767: {
                        spaceBetween: 80
                    }
                }}
            >
                {slides.map((item) => (
                    <SwiperSlide className={styles.slide} key={item.text}>
                        <div className={styles.year}>{item.year}</div>
                        <div className={styles.text}>{item.text}</div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};