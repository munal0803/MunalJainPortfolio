import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

import "./style/article.css";

const Article = ({ date, title, description, link }) => (
	<Link to={link} className="article-card">
		<div className="article-date">{date}</div>
		<div className="article-title">{title}</div>
		<div className="article-description">{description}</div>
		<div className="article-link">
			Read article <FontAwesomeIcon icon={faArrowRight} />
		</div>
	</Link>
);

export default Article;
