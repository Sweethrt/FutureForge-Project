type RightarrowIconProps = {
  className?: string;
  color?: string;
};

export const RightarrowIcon = ({
  className,
  color = "#FDFEFF",
}: RightarrowIconProps) => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M7.5 15L12.5 10L7.5 5"
        stroke-width="1.45833"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke="#1D4ED8"
        fill={color}
      />
    </svg>
  );
};
