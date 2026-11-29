type KlinqIconProps = {
  className?: string;
  color?: string;
};

export const KlinqIcon = ({ className, color = "#FDFEFF" }: KlinqIconProps) => {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M15.5 2H12.5C10.8431 2 9.5 3.34315 9.5 5V23C9.5 24.6569 10.8431 26 12.5 26H15.5C17.1569 26 18.5 24.6569 18.5 23V5C18.5 3.34315 17.1569 2 15.5 2Z"
        fill={color}
      />
      <path
        d="M23 9.5H5C3.34315 9.5 2 10.8431 2 12.5V15.5C2 17.1569 3.34315 18.5 5 18.5H23C24.6569 18.5 26 17.1569 26 15.5V12.5C26 10.8431 24.6569 9.5 23 9.5Z"
        fill={color}
      />
    </svg>
  );
};








