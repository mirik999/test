import { SVGProps, memo } from 'react';

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
  color?: string;
};

const ExpandMore = memo(({ size = 20, color = '#272727', ...props }: IconProps) => (
  <svg
    style={{ flexShrink: 0 }}
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    {...props}
  >
    <path
      d="M13.2287 7.49961L9.99535 10.7329L6.76201 7.49961C6.43701 7.17461 5.91201 7.17461 5.58701 7.49961C5.26201 7.82461 5.26201 8.34961 5.58701 8.67461L9.41201 12.4996C9.73701 12.8246 10.262 12.8246 10.587 12.4996L14.412 8.67461C14.737 8.34961 14.737 7.82461 14.412 7.49961C14.087 7.18294 13.5537 7.17461 13.2287 7.49961Z"
      fill={color}
    />
  </svg>
));

export default ExpandMore;
