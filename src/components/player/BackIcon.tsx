import Svg, { Path, SvgProps } from 'react-native-svg';
import { scaledPixels } from '../../utils/scaled-pixels';

export function BackIcon(props: SvgProps) {
  return (
    <Svg
      width={scaledPixels(67)}
      height={scaledPixels(67)}
      viewBox={`0 0 ${scaledPixels(67)} ${scaledPixels(67)}`}
      fill="none"
      {...props}
    >
      <Path
        d="M33.5 0C15 0 0 15 0 33.5S15 67 33.5 67 67 52 67 33.5 52 0 33.5 0zm-4.2 46.2L16.6 33.5l12.7-12.7c1.1-1.1 2.9-1.1 4 0s1.1 2.9 0 4l-8.7 8.7 8.7 8.7c1.1 1.1 1.1 2.9 0 4s-2.9 1.1-4 0z"
        fill="#fff"
      />
    </Svg>
  );
}
