type ExclaimIconProps = {
  className?: string;
  color?: string;
};

export const ExclaimIcon = ({ className, color = "#FDFEFF" }: ExclaimIconProps) => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="20" height="20" rx="10" fill="#B26A00" />
      <path
        d="M10 7.08301V10.583M10 12.6247V12.9163"
        stroke-width="1.3125"
        stroke-linecap="round"
        stroke="#FDFEFF"
        fill={color}
      />
    </svg>
  );
};
