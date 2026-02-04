import Svg, { Path, SvgProps } from 'react-native-svg';

export function PlayIcon(props: SvgProps) {
  return (
    <Svg width={67} height={67} viewBox="0 0 67 67" fill="none" {...props}>
      <Path
        d="M33.333 0C14.933 0 0 14.933 0 33.333s14.933 33.334 33.333 33.334 33.334-14.934 33.334-33.334C66.667 14.933 51.733 0 33.333 0zm-6.666 45V21.667c0-1.367 1.566-2.167 2.666-1.334L44.9 32c.9.667.9 2 0 2.667L29.333 46.333c-1.1.834-2.666.034-2.666-1.333z"
        fill="#fff"
      />
    </Svg>
  );
}
