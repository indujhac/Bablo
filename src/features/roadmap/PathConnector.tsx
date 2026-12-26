import Svg, { Path } from "react-native-svg";

type PathConnectorProps = {
  isLeft: boolean;
};
export default function PathConnector({ isLeft }: PathConnectorProps) {
  return (
    <Svg
      width="100%"
      height={40}
      viewBox="0 0 300 60"
      preserveAspectRatio="none"
    >
      <Path
        d={
          isLeft
            ? "M 65 0 C 65 60, 235 0, 235 60"
            : "M 235 0 C 235 60, 65 0, 65 60"
        }
        stroke="#B8CBE8"
        strokeWidth={3}
        strokeDasharray="6 7"
        strokeLinecap="round"
        fill="none"
      />
    </Svg>
  );
}
