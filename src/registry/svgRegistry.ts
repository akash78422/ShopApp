import React from 'react';
import { SvgProps } from 'react-native-svg';

// Import existing SVGs
import ArrowSvg from '../assets/svg/arrow.svg';
import CartSvg from '../assets/svg/cart.svg';
import CycleSvg from '../assets/svg/cycle.svg';
import DocsSvg from '../assets/svg/docs.svg';
import FilledHeartSvg from '../assets/svg/filledHeart.svg';
import HeartSvg from '../assets/svg/heart.svg';
import HelmetSvg from '../assets/svg/helmet.svg';
import MapSvg from '../assets/svg/map.svg';
import MinusSvg from '../assets/svg/minus.svg';
import MountainSvg from '../assets/svg/mountain.svg';
import PersonSvg from '../assets/svg/person.svg';
import PlusSvg from '../assets/svg/plus.svg';
import RoadSvg from '../assets/svg/road.svg';
import SearchSvg from '../assets/svg/search.svg';

export type SvgName =
    | 'arrow'
    | 'cart'
    | 'cycle'
    | 'docs'
    | 'filledHeart'
    | 'heart'
    | 'helmet'
    | 'map'
    | 'minus'
    | 'mountain'
    | 'person'
    | 'plus'
    | 'road'
    | 'search';

export const svgRegistry: Record<SvgName, React.FC<SvgProps>> = {
    arrow: ArrowSvg,
    cart: CartSvg,
    cycle: CycleSvg,
    docs: DocsSvg,
    filledHeart: FilledHeartSvg,
    heart: HeartSvg,
    helmet: HelmetSvg,
    map: MapSvg,
    minus: MinusSvg,
    mountain: MountainSvg,
    person: PersonSvg,
    plus: PlusSvg,
    road: RoadSvg,
    search: SearchSvg,
};
