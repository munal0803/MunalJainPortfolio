import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

import Layout from "../components/common/layout";
import Notfound from "./404";

import INFO from "../data/user";
import myArticles from "../data/articles";

import "./styles/readArticle.css";

const ReadArticle = () => {
	const { slug } = useParams();
	const article = myArticles[Number(slug) - 1];

	useEffect(() => {
		window.scrollTo(0, 0);
	}, [slug]);

	if (!article) {
		return <Notfound />;
	}

	const data = article();
	const ArticleStyle = styled.div`
		${data.style}
	`;

	return (
		<React.Fragment>
			<Helmet>
				<title>{`${data.title} | ${INFO.main.title}`}</title>
				<meta name="description" content={data.description} />
				<meta name="keywords" content={data.keywords.join(", ")} />
			</Helmet>

			<Layout>
				<article className="content-wrapper read-article">
					<Link to="/articles" className="read-article-back">
						<FontAwesomeIcon icon={faArrowLeft} /> All articles
					</Link>
					<div className="read-article-date">{data.date}</div>
					<h1 className="title read-article-title">{data.title}</h1>
					<div className="read-article-body">
						<ArticleStyle>{data.body}</ArticleStyle>
					</div>
				</article>
			</Layout>
		</React.Fragment>
	);
};

export default ReadArticle;
