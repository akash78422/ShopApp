import React, { memo } from 'react';
import { SvgProps } from 'react-native-svg';
import { svgRegistry, SvgName } from '../registry/svgRegistry';
import { cssInterop } from "nativewind";
import Svg from "react-native-svg";

// Enable className on Svg if not already global
cssInterop(Svg, {
    className: {
        target: "style",
    },
});

interface SvgImageProps extends SvgProps {
    name: SvgName;
    size?: number | string;
    className?: string;
}

const SvgImage: React.FC<SvgImageProps> = ({ name, size = 24, className, style, ...props }) => {
    const Comp = svgRegistry[name];

    if (!Comp) {
        if (__DEV__) {
            console.warn(`SVG with name "${name}" not found in registry`);
        }
        return null;
    }

    // Pass className and style explicitly. 
    // 'Comp' is the transformer component which renders an Svg.
    // We pass properties to it, assuming it spreads them to the underlying Svg.
    return <Comp width={size} height={size} style={style} className={className} {...props} />;
};

export default memo(SvgImage);
