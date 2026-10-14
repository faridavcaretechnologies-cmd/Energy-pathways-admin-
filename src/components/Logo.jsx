import React from "react";

export const LogoIcon = ({ className = "w-8 h-8", size = 32 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Bottom Layer */}
    <path
      d="M18 31L6 24.5L18 18L30 24.5L18 31Z"
      fill="#1E40AF"
    />
    <path
      d="M6 24.5L18 31V33.5L6 27V24.5Z"
      fill="#1E3A8A"
    />
    <path
      d="M30 24.5L18 31V33.5L30 27V24.5Z"
      fill="#172554"
    />

    {/* Middle Layer */}
    <path
      d="M18 22.5L6 16L18 9.5L30 16L18 22.5Z"
      fill="#2563EB"
    />
    <path
      d="M6 16L18 22.5V25L6 18.5V16Z"
      fill="#1D4ED8"
    />
    <path
      d="M30 16L18 22.5V25L30 18.5V16Z"
      fill="#1E40AF"
    />

    {/* Top Layer */}
    <path
      d="M18 14L6 7.5L18 1L30 7.5L18 14Z"
      fill="#60A5FA"
    />
    <path
      d="M6 7.5L18 14V16.5L6 10V7.5Z"
      fill="#3B82F6"
    />
    <path
      d="M30 7.5L18 14V16.5L30 10V7.5Z"
      fill="#2563EB"
    />
  </svg>
);

const Logo = ({ collapsed = false, light = false }) => {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-shrink-0 flex items-center justify-center">
        <LogoIcon size={34} className="w-[34px] h-[34px]" />
      </div>
      {!collapsed && (
        <div className="flex flex-col leading-tight select-none">
          <span className={`text-[17px] font-bold tracking-tight ${light ? "text-gray-900" : "text-white"}`}>
            Data Admin
          </span>
          <span className={`text-[11px] font-normal tracking-wide ${light ? "text-gray-500" : "text-slate-400"}`}>
            Management Portal
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
