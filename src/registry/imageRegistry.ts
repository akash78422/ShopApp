import promotionCyclePng from '../assets/images/promotionCycle.png';
import blackCyclePng from '../assets/images/blackCycle.png';
import whiteCyclePng from '../assets/images/whiteCycle.png';
import helmetPng from '../assets/images/helmet.png';

export type ImageName =
    | 'promotionCycle'
    | 'blackCycle'
    | 'whiteCycle'
    | 'helmet';

export const imageRegistry: Record<ImageName, any> = {
    promotionCycle: promotionCyclePng,
    blackCycle: blackCyclePng,
    whiteCycle: whiteCyclePng,
    helmet: helmetPng,
};

export const getImageSource = (name: ImageName): any => {
    return imageRegistry[name];
};
