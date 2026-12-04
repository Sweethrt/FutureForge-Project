type PediatricIconProps = {
  className?: string;
  color?: string;
};

export const PediatricIcon = ({
  className,
  color = "#FDFEFF",
}: PediatricIconProps) => {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="44" height="44" rx="22" fill="#EAF1FF" />
      <path
        d="M31 22C31 26.9706 26.9706 31 22 31C17.0294 31 13 26.9706 13 22C13 17.0294 17.0294 13 22 13C26.9706 13 31 17.0294 31 22Z"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke="#1D4ED8"
        fill={color}
      />
      <path
        d="M19 20H19.01M25 20H25.01M19.5 25C19.8259 25.3326 20.2148 25.5968 20.6441 25.7772C21.0734 25.9576 21.5344 26.0505 22 26.0505C22.4656 26.0505 22.9266 25.9576 23.3559 25.7772C23.7852 25.5968 24.1741 25.3326 24.5 25"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke="#1D4ED8"
        fill={color}
      />
    </svg>
  );
};
