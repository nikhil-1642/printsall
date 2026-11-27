import { useState } from "react";
import { BUSINESS, callLink } from "../config.js";
import { CloseIcon, MenuIcon, PhoneIcon } from "./Icons.jsx";

const LINKS = [
  ["Products", "#products"],
  ["Services", "#services"],
  ["How it works", "#process"],
  ["Order", "#order"],
  ["Visit", "#contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="container header__row">
        <a href="#top" className="logo" aria-label={`${BUSINESS.name} home`}>
          <span className="logo__dots" aria-hidden="true"><i /><i /><i /><i /></span>
          {BUSINESS.name}
        </a>
        <nav className={`nav ${open ? "is-open" : ""}`} aria-label="Main">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="header__right">
          <a className="btn btn--ink btn--sm header__call" href={callLink()}><PhoneIcon /> <span>Call</span></a>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
