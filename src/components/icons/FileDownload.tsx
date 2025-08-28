import { SVGProps, memo } from 'react';

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
  color?: string;
};

const FileDownload = memo(({ size = 16, color = '#005EB8', ...props }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <path
      d="M12.0001 10V12H4.00008V10H2.66675V12C2.66675 12.7334 3.26675 13.3334 4.00008 13.3334H12.0001C12.7334 13.3334 13.3334 12.7334 13.3334 12V10H12.0001ZM11.3334 7.33335L10.3934 6.39335L8.66675 8.11335V2.66669H7.33341V8.11335L5.60675 6.39335L4.66675 7.33335L8.00008 10.6667L11.3334 7.33335Z"
      fill={color}
    />
  </svg>
));

FileDownload.displayName = 'FileDownload';

export default FileDownload;
