import { Link } from "react-router";
/**
 * Used for navigation
 */
const links = [
  { label: "Home", path: "/" },
  { label: "Women", path: "/women" },
  { label: "Men", path: "/men" },
  { label: "Browse", path: "/browse" },
  { label: "About", path: "/about" },
];

const NavLinks = () => {
  return (
    <>
      {links.map((l) => (
        <li key={l.label}>
          <Link to={l.path}>{l.label}</Link>
        </li>
      ))}
    </>
  );
};

export default NavLinks;
