type GenmedIconProps = {
  className?: string;
  color?: string;
};

export const GenmedIcon = ({
  className,
  color = "#FDFEFF",
}: GenmedIconProps) => {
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
        d="M16 13V19C16 20.0609 16.4214 21.0783 17.1716 21.8284C17.9217 22.5786 18.9391 23 20 23M20 23C21.0609 23 22.0783 22.5786 22.8284 21.8284C23.5786 21.0783 24 20.0609 24 19V13M20 23V25C20 26.3261 20.5268 27.5979 21.4645 28.5355C22.4021 29.4732 23.6739 30 25 30C26.3261 30 27.5979 29.4732 28.5355 28.5355C29.4732 27.5979 30 26.3261 30 25V23"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke="#1D4ED8"
        fill={color}
      />
      <path
        d="M32 21C32 22.1046 31.1046 23 30 23C28.8954 23 28 22.1046 28 21C28 19.8954 28.8954 19 30 19C31.1046 19 32 19.8954 32 21Z"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke="#1D4ED8"
        fill={color}
      />
    </svg>
  );
};
