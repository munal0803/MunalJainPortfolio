import React, { useEffect } from "react";
import { Link } from "react-router-dom";

import Layout from "../components/common/layout";

import INFO from "../data/user";

import "./styles/404.css";

const Notfound = () => {
	useEffect(() => {
		document.title = `404 | ${INFO.main.title}`;
	}, []);

	return (
		<Layout>
			<div className="content-wrapper notfound">
				<div className="notfound-code">404</div>
				<h1 className="notfound-title">This page doesn't exist.</h1>
				<p className="notfound-text">
					The link may be broken, or the page may have moved.
				</p>
				<Link to="/" className="btn btn-primary">
					Back to home
				</Link>
			</div>
		</Layout>
	);
};

export default Notfound;
