// components/Navbar.js
import React from 'react';
import { Nav, NavMenu, NavLink } from './NavbarElements';
import Link from 'next/link';

//My navigation bar with links to my other pages
export default function Navbar() {
  return (
    <Nav>
      <h2 style={{ color: '#111', fontSize: '1.5rem', fontWeight: 'bold' }}>Jessica's App</h2>
      <NavMenu>
        <Link href="/" passHref>
          <NavLink>Home</NavLink>
        </Link>
        <Link href="/about" passHref>
          <NavLink>About</NavLink>
        </Link>
        <Link href="/contact" passHref>
          <NavLink>Contact</NavLink>
        </Link>
      </NavMenu>
    </Nav>
  );
}
