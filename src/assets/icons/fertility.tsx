type FertilityIconProps = {
  className?: string;
  color?: string;
};

export const FertilityIcon = ({
  className,
  color = "#FDFEFF",
}: FertilityIconProps) => {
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
        d="M22 29.9997C22 29.9997 14 25.3997 14 19.4997C14.0633 18.5967 14.3975 17.7338 14.9589 17.0237C15.5202 16.3136 16.2827 15.7893 17.1467 15.5193C18.0107 15.2493 18.9361 15.2461 19.8019 15.5102C20.6677 15.7744 21.4338 16.2934 22 16.9997C22.5662 16.2934 23.3323 15.7744 24.1981 15.5102C25.0639 15.2461 25.9893 15.2493 26.8533 15.5193C27.7173 15.7893 28.4798 16.3136 29.0411 17.0237C29.6025 17.7338 29.9367 18.5967 30 19.4997C30 25.3997 22 29.9997 22 29.9997Z"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke="#1D4ED8"
        fill={color}
      />
    </svg>
  );
};
