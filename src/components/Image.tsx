import React, { memo } from 'react';
import {
    Image as RNImage,
    ImageProps as RNImageProps,
    ImageStyle,
    StyleSheet,
    ImageResizeMode,
    DimensionValue,
} from 'react-native';
import { getImageSource, ImageName } from '../registry/imageRegistry';
import { SvgName } from '../registry/svgRegistry';
import SvgImage from './SvgImage';

type ImageType = 'png' | 'jpg' | 'jpeg' | 'webp' | 'svg';

interface BaseImageProps {
    name: ImageName | SvgName;
    type?: ImageType;
    width?: DimensionValue;
    height?: DimensionValue;
    size?: DimensionValue;
    resizeMode?: ImageResizeMode;
    style?: ImageStyle;
    className?: string; // Add className prop for NativeWind
    color?: string;
}

type ImageProps = BaseImageProps & Omit<RNImageProps, 'source' | 'style' | 'resizeMode'>;

export const Image: React.FC<ImageProps> = ({
    name,
    type = 'png',
    width,
    height,
    size,
    resizeMode = 'contain',
    style,
    className,
    color,
    ...props
}) => {
    const finalStyle = [
        width && { width },
        height && { height },
        size && { width: size, height: size },
        color && { tintColor: color },
        style,
    ];

    if (type === 'svg') {
        const svgSize = size || width || height || 24;
        return (
            <SvgImage
                name={name as SvgName}
                size={svgSize as number | string}
                style={finalStyle as any}
                className={className}
                color={color}
                {...(props as any)}
            />
        );
    }

    const imageSource = getImageSource(name as ImageName);

    return (
        <RNImage
            source={imageSource}
            style={[styles.image, finalStyle]}
            resizeMode={resizeMode}
            className={className}
            {...props}
        />
    );
};

const styles = StyleSheet.create({
    image: {
    },
});

export default memo(Image);
