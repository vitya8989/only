import React from "react";
import styles from './HistorySliderBlock.module.scss'
import {HistorySlider} from "../HistorySlider/HistorySlider";
import historicalData from '../../historical-data.json';
import {Data} from "../../types";

export const HistorySliderBlock: React.FC = () => {
    const data: Data = historicalData;

    return (
        <section class={styles.root}>
            <div className="container">
                <div className={styles.content}>
                    <h2 className="h2_title">Исторические<br/>даты</h2>
                    <HistorySlider data={data.data}/>
                </div>
            </div>
        </section>
    );
};
