import type { SVGProps } from "react";

interface RestoFlowLogoProps extends SVGProps<SVGSVGElement> {
  /** Kích thước cạnh vuông tính theo px (mặc định 40px) */
  size?: number;
}

/**
 * Biểu trưng thương hiệu RestoFlow:
 * Nắp chuông phục vụ kết hợp dòng chảy vận hành & lá xanh tươi mới
 * theo bảng màu chuẩn (#166534 & #F59E0B).
 */
export function RestoFlowLogo({
  size = 40,
  className = "",
  ...props
}: RestoFlowLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="RestoFlow Logo"
      className={`shrink-0 ${className}`}
      {...props}
    >
      <defs>
        <linearGradient
          id="rf-bg-grad"
          x1="4"
          y1="4"
          x2="44"
          y2="44"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#166534" />
          <stop offset="100%" stopColor="#114A27" />
        </linearGradient>
      </defs>

      {/* Rounded Brand Tile */}
      <rect width="48" height="48" rx="12" fill="url(#rf-bg-grad)" />

      {/* Amber Cloche Finial Knob */}
      <circle cx="24" cy="12.5" r="2.7" fill="#F59E0B" />

      {/* Stylized Fresh Leaf Accent on Top-Right of Dome */}
      <path
        d="M27.8 11.8C30.8 10.2 34.4 10.8 35.6 13.4C33.1 14.9 29.7 14.3 27.8 11.8Z"
        fill="#86EFAC"
      />

      {/* Serving Cloche Dome */}
      <path
        d="M11 28.5C11 21.3 16.8 16 24 16C31.2 16 37 21.3 37 28.5H11Z"
        fill="#FFFFFF"
      />

      {/* Subtle Highlight Arc Inside Dome */}
      <path
        d="M15.8 25.5C16.9 21.8 19.9 19.6 23.6 19.3"
        stroke="#DCFCE7"
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {/* Serving Platter Base */}
      <rect x="9" y="29.8" width="30" height="2.8" rx="1.4" fill="#FFFFFF" />

      {/* Smooth Golden Flow Ribbon Underneath */}
      <path
        d="M11.5 36.6C15.5 34.1 19.8 34.1 24 36.2C28.2 38.3 32.5 38.1 36.5 35.4"
        stroke="#F59E0B"
        strokeWidth="3.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
