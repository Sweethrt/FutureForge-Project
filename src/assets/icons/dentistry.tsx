type DentistryIconProps = {
  className?: string;
  color?: string;
};

export const DentistryIcon = ({
  className,
  color = "#FDFEFF",
}: DentistryIconProps) => {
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
        d="M17 13C14.5 13 13 15 13 17.5C13 20.5 14.5 22 15 25C15.5 28 16 31 17.5 31C19 31 19.3 27 20 25C20.4 24 21.6 24 22 25C22.7 27 23 31 24.5 31C26 31 26.5 28 27 25C27.5 22 29 20.5 29 17.5C31 15 29.5 13 27 13C25 13 24 14 22 14C20 14 19 13 17 13Z"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke="#1D4ED8"
        fill={color}
      />
    </svg>
  );
};
