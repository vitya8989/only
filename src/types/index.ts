interface slide {
    year: number;
    text: string;
}
export interface dataSlide {
    id: number;
    dates: [number, number];
    label: string;
    slides: slide[];
}

export interface Data {
    data: dataSlide[];
};
