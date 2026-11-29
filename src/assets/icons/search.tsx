type SearchIconProps = {
  className?: string;
  color?: string;
};

export const SearchIcon = ({ className, color = "#FDFEFF" }: SearchIconProps) => {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M16.5 10.0837C16.5 13.6275 13.6272 16.5003 10.0834 16.5003C6.53953 16.5003 3.66669 13.6275 3.66669 10.0837C3.66669 6.53983 6.53953 3.66699 10.0834 3.66699C13.6272 3.66699 16.5 6.53983 16.5 10.0837Z"
        stroke-width="1.60417"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke="#164ADE"
        fill={color}
      />
      <path
        d="M18.3333 18.3333L15.125 15.125"
        stroke-width="1.60417"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke="#164ADE"
        fill={color}
      />
    </svg>
  );
};
