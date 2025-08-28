interface TimelineSvgProps {
  color: string;
}

function TimeLine({ color }: TimelineSvgProps) {
  return (
    <svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M9.25 1.25H1.75V3.75H9.25V1.25ZM1.75 0C1.05965 0 0.5 0.55965 0.5 1.25V3.75C0.5 4.44035 1.05965 5 1.75 5H9.25C9.94035 5 10.5 4.44035 10.5 3.75V1.25C10.5 0.55965 9.94035 0 9.25 0H1.75ZM6.75 7.5V10H14.25V7.5H6.75ZM6.75 6.25C6.05965 6.25 5.5 6.80965 5.5 7.5V10C5.5 10.6904 6.05965 11.25 6.75 11.25H14.25C14.9404 11.25 15.5 10.6904 15.5 10V7.5C15.5 6.80965 14.9404 6.25 14.25 6.25H6.75ZM15.5 13.75H0.5V15H15.5V13.75Z"
        fill={color}
      />
    </svg>
  );
}
export default TimeLine;
