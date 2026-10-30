const Logo = ({ collapsed = false, light = false }) => (
  <span title="MP State Energy Calculator" className={"font-bold tracking-tight " + (collapsed ? "text-xs whitespace-normal leading-tight " : "text-[17px] ") + (light ? "text-gray-900" : "text-white")}>
    {collapsed ? <>MP State Energy Calculator</> : "MP State Energy Calculator"}
  </span>
);
export default Logo;
