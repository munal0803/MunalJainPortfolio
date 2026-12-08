import React from "react";

import NavBar from "./navBar";
import Footer from "./footer";

const Layout = ({ children }) => (
	<div className="page-shell">
		<div className="page-content">
			<NavBar />
			<main>{children}</main>
			<Footer />
		</div>
	</div>
);

export default Layout;
