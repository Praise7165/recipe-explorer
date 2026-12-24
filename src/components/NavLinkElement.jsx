import { NavLink } from "react-router";

export default function NavLinkElement({
  pageName,
  pageLink,
  color = "blue",
  replace = false,
}) {
  return (
    <li>
      <NavLink
        to={pageLink}
        style={({ isActive }) => ({
          color: isActive ? `${color}` : "black",
        })}
        replace={replace}
      >
        {pageName}
      </NavLink>
    </li>
  );
}
