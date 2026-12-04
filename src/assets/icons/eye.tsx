type EyeIconProps = {
  className?: string;
  color?: string;
};

export const EyeIcon = ({
  className,
  color = "#FDFEFF",
}: EyeIconProps) => {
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
        d="M12 22C12 22 15.5 15 22 15C28.5 15 32 22 32 22C32 22 28.5 29 22 29C15.5 29 12 22 12 22Z"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke="#1D4ED8"
        fill={color}
      />
      <path
        d="M25 22C25 23.6569 23.6569 25 22 25C20.3431 25 19 23.6569 19 22C19 20.3431 20.3431 19 22 19C23.6569 19 25 20.3431 25 22Z"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke="#1D4ED8"
        fill={color}
      />
    </svg>
  );
};
