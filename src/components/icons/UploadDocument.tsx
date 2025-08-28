import { SVGProps, memo } from 'react';

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
  color?: string;
};

const UploadDocument = memo(({ size = 16, color = '#005EB8', ...props }: IconProps) => (
  <svg
    style={{ flexShrink: 0 }}
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0)">
      <mask
        id="mask0"
        style={{ maskType: 'luminance' }}
        maskUnits="userSpaceOnUse"
        x={0}
        y={0}
        width={16}
        height={16}
      >
        <path d="M16 0H0V16H16V0Z" fill="white" />
      </mask>
      <g mask="url(#mask0)">
        <path
          d="M13.2068 4.56534H9.71956C9.298 4.56534 8.95644 4.22377 8.95644 3.80221V0.344116H1.50244C0.915566 0.344116 0.439941 0.819741 0.439941 1.40659V10.3462V11.225V14.3833C0.439941 15.0862 0.915566 15.6565 1.50244 15.6565H12.1552C12.7421 15.6565 13.2177 15.0862 13.2177 14.3833V11.225V10.3462V4.56502C13.2143 4.56534 13.2105 4.56534 13.2068 4.56534Z"
          fill="white"
        />
        <path
          d="M13.2068 4.56534H9.71956C9.298 4.56534 8.95644 4.22377 8.95644 3.80221V0.344116H1.50244C0.915566 0.344116 0.439941 0.819741 0.439941 1.40659V10.3462V11.225V14.3833C0.439941 15.0862 0.915566 15.6565 1.50244 15.6565H12.1552C12.7421 15.6565 13.2177 15.0862 13.2177 14.3833V11.225V10.3462V4.56502C13.2143 4.56534 13.2105 4.56534 13.2068 4.56534Z"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.9563 0.34375V3.80212C8.9563 4.22356 9.29783 4.56512 9.71927 4.56512H13.2066C13.2101 4.56512 13.214 4.56512 13.2175 4.56491L8.9563 0.34375Z"
          fill="white"
        />
        <path
          d="M8.9563 0.34375V3.80212C8.9563 4.22356 9.29783 4.56512 9.71927 4.56512H13.2066C13.2101 4.56512 13.214 4.56512 13.2175 4.56491L8.9563 0.34375Z"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.83395 8.84662C6.22933 8.84662 5.3193 8.84662 5.3193 8.84662H3.85155H2.54102"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M2.54092 7.00757H3.90139H5.26186H8.33817H9.80592H11.1165"
          stroke={color}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
    <defs>
      <clipPath id="clip0">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
));

UploadDocument.displayName = 'UploadDocument';

export default UploadDocument;
