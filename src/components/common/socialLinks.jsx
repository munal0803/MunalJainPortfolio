import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import {
	faGithub,
	faLinkedinIn,
	faXTwitter,
	faInstagram,
} from "@fortawesome/free-brands-svg-icons";

import INFO from "../../data/user";

import "./styles/socialLinks.css";

const SocialLinks = () => {
	const links = [
		{ href: INFO.socials.linkedin, icon: faLinkedinIn, label: "LinkedIn" },
		{ href: INFO.socials.github, icon: faGithub, label: "GitHub" },
		{ href: INFO.socials.twitter, icon: faXTwitter, label: "X (Twitter)" },
		{ href: INFO.socials.instagram, icon: faInstagram, label: "Instagram" },
		{ href: `mailto:${INFO.main.email}`, icon: faEnvelope, label: "Email" },
	].filter((link) => link.href);

	return (
		<div className="social-links">
			{links.map((link) => (
				<a
					key={link.label}
					href={link.href}
					target="_blank"
					rel="noreferrer"
					aria-label={link.label}
					title={link.label}
					className="social-link"
				>
					<FontAwesomeIcon icon={link.icon} />
				</a>
			))}
		</div>
	);
};

export default SocialLinks;
