import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";

import INFO from "../../data/user";

import "./styles/navBar.css";

const LINKS = [
	{ label: "About", to: "/#about" },
	{ label: "Experience", to: "/#experience" },
	{ label: "Projects", to: "/#projects" },
	{ label: "Skills", to: "/#skills" },
	{ label: "Articles", to: "/articles" },
];

const NavBar = () => {
	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 40);
		onScroll();
		window.addEventListener("scroll", onScroll);
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return (
		<header className={scrolled ? "nav nav-scrolled" : "nav"}>
			<div className="nav-inner">
				<Link to="/" className="nav-brand" onClick={() => setOpen(false)}>
					Munal<span className="nav-brand-dot">.</span>
				</Link>

				<nav className={open ? "nav-links nav-links-open" : "nav-links"}>
					{LINKS.map((link) => (
						<Link
							key={link.label}
							to={link.to}
							className="nav-link"
							onClick={() => setOpen(false)}
						>
							{link.label}
						</Link>
					))}
					<a
						href={`mailto:${INFO.main.email}`}
						className="btn btn-primary nav-cta nav-cta-mobile"
					>
						Hire me!
					</a>
				</nav>

				<a
					href={`mailto:${INFO.main.email}`}
					className="btn btn-primary nav-cta"
				>
					Hire me!
				</a>

				<button
					className="nav-toggle"
					aria-label={open ? "Close menu" : "Open menu"}
					onClick={() => setOpen(!open)}
				>
					<FontAwesomeIcon icon={open ? faXmark : faBars} />
				</button>
			</div>
		</header>
	);
};

export default NavBar;
