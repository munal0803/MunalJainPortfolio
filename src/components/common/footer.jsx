import React from "react";

import INFO from "../../data/user";
import SocialLinks from "./socialLinks";

import "./styles/footer.css";

const Footer = () => {
	return (
		<footer className="footer">
			<div className="footer-inner">
				<div className="footer-credits">
					© {new Date().getFullYear()} {INFO.main.name}. Built with
					React.
				</div>
				<SocialLinks />
			</div>
		</footer>
	);
};

export default Footer;
