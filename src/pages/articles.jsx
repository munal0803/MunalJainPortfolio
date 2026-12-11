import React, { useEffect } from "react";
import { Helmet } from "react-helmet";

import Layout from "../components/common/layout";
import Article from "../components/articles/article";

import INFO from "../data/user";
import SEO from "../data/seo";
import myArticles from "../data/articles";

import "./styles/articles.css";

const Articles = () => {
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	const currentSEO = SEO.find((item) => item.page === "articles");

	return (
		<React.Fragment>
			<Helmet>
				<title>{`Articles | ${INFO.main.title}`}</title>
				<meta name="description" content={currentSEO.description} />
				<meta name="keywords" content={currentSEO.keywords.join(", ")} />
			</Helmet>

			<Layout>
				<div className="content-wrapper articles-page">
					<h1 className="title">{INFO.articles.title}</h1>
					<p className="subtitle">{INFO.articles.description}</p>

					<div className="articles-wrapper">
						{myArticles.map((article, index) => (
							<Article
								key={index}
								date={article().date}
								title={article().title}
								description={article().description}
								link={"/article/" + (index + 1)}
							/>
						))}
					</div>
				</div>
			</Layout>
		</React.Fragment>
	);
};

export default Articles;
