type LocationIconProps = {
  className?: string;
  color?: string;
};

export const LocationIcon = ({
  className,
  color = "#FDFEFF",
}: LocationIconProps) => {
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
        d="M11 19.2503C11 19.2503 4.58334 13.567 4.58334 8.70866C4.58334 7.00685 5.25938 5.37475 6.46274 4.17139C7.6661 2.96803 9.2982 2.29199 11 2.29199C12.7018 2.29199 14.3339 2.96803 15.5373 4.17139C16.7406 5.37475 17.4167 7.00685 17.4167 8.70866C17.4167 13.567 11 19.2503 11 19.2503Z"
        stroke-width="1.60417"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke="#164ADE"
        fill={color}
      />
      <path
        d="M13.2917 8.70866C13.2917 9.97431 12.2657 11.0003 11 11.0003C9.73436 11.0003 8.70834 9.97431 8.70834 8.70866C8.70834 7.44301 9.73436 6.41699 11 6.41699C12.2657 6.41699 13.2917 7.44301 13.2917 8.70866Z"
        stroke-width="1.60417"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke="#164ADE"
        fill={color}
      />
    </svg>
  );
};
