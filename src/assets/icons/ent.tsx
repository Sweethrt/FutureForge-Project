type EntIconProps = {
  className?: string;
  color?: string;
};

export const EntIcon = ({
  className,
  color = "#FDFEFF",
}: EntIconProps) => {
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
        d="M17 19C17 17.6739 17.5268 16.4021 18.4645 15.4645C19.4021 14.5268 20.6739 14 22 14C23.3261 14 24.5979 14.5268 25.5355 15.4645C26.4732 16.4021 27 17.6739 27 19C27 22 25 23 24 24.5C23 26 23 28 21 29.5C19 31 17 29 17 27"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke="#1D4ED8"
        fill={color}
      />
      <path
        d="M20 19C20 18.4696 20.2107 17.9609 20.5858 17.5858C20.9609 17.2107 21.4696 17 22 17C22.5304 17 23.0391 17.2107 23.4142 17.5858C23.7893 17.9609 24 18.4696 24 19C24 20.5 22 21 22 22.5"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke="#1D4ED8"
        fill={color}
      />
    </svg>
  );
};
