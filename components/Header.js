import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/philosophy", label: "Philosophy" },
  { href: "/career", label: "Career" },
  { href: "/education", label: "Education" },
  { href: "/charity", label: "Charity" },
  { href: "/contact", label: "Contact" }
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="shell nav-wrap">
        <Link href="/" className="brand">Ella Windsor</Link>
        <nav className="nav">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
