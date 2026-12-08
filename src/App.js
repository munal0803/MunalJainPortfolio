import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import ReactGA from "react-ga4";

import Homepage from "./pages/homepage";
import Articles from "./pages/articles";
import ReadArticle from "./pages/readArticle";
import Notfound from "./pages/404";

import { TRACKING_ID } from "./data/tracking";
import "./app.css";

function App() {
	useEffect(() => {
		if (TRACKING_ID !== "") {
			ReactGA.initialize(TRACKING_ID);
		}
	}, []);

	return (
		<div className="App">
			<Routes>
				<Route path="/" element={<Homepage />} />
				{/* Old pages now live as sections of the homepage */}
				<Route path="/about" element={<Navigate to="/#about" replace />} />
				<Route path="/projects" element={<Navigate to="/#projects" replace />} />
				<Route path="/contact" element={<Navigate to="/#contact" replace />} />
				<Route path="/articles" element={<Articles />} />
				<Route path="/article/:slug" element={<ReadArticle />} />
				<Route path="*" element={<Notfound />} />
			</Routes>
		</div>
	);
}

export default App;
