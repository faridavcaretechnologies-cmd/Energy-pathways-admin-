const Logo = ({ collapsed = false, light = false }) => (
  <span title="MP Energy Pathways" className={"font-bold tracking-tight " + (collapsed ? "text-xs whitespace-normal leading-tight " : "text-[17px] ") + (light ? "text-gray-900" : "text-white")}>
    {collapsed ? <>MP Energy<br />Pathways</> : "MP Energy Pathways"}
  </span>
);
export default Logo;
