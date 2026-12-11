import React, { useEffect } from "react";
import { Helmet } from "react-helmet";
import { Link, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faArrowRight,
	faArrowUpRightFromSquare,
	faCertificate,
	faEnvelope,
	faGraduationCap,
	faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";

import Layout from "../components/common/layout";
import SocialLinks from "../components/common/socialLinks";
import HeroArt from "../components/homepage/heroArt";

import INFO from "../data/user";
import SEO from "../data/seo";
import myArticles from "../data/articles";

import "./styles/homepage.css";

const SectionHeading = ({ eyebrow, title }) => (
	<div className="section-heading">
		<span className="section-eyebrow">{eyebrow}</span>
		<h2 className="section-title">{title}</h2>
	</div>
);

const Homepage = () => {
	const location = useLocation();
	const currentSEO = SEO.find((item) => item.page === "home");

	// Scroll to the section named in the URL (#about, #projects…).
	useEffect(() => {
		if (!location.hash) {
			window.scrollTo(0, 0);
			return;
		}
		// Wait until the page has laid out before scrolling.
		const timer = setTimeout(() => {
			const el = document.getElementById(location.hash.slice(1));
			if (el) el.scrollIntoView({ block: "start", behavior: "instant" });
		}, 0);
		return () => clearTimeout(timer);
	}, [location]);

	// Fade sections in as they scroll into view.
	useEffect(() => {
		const items = document.querySelectorAll(".reveal");
		if (!("IntersectionObserver" in window)) {
			items.forEach((el) => el.classList.add("revealed"));
			return;
		}
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add("revealed");
						observer.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.12 }
		);
		items.forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	}, []);

	return (
		<React.Fragment>
			<Helmet>
				<title>{INFO.main.title}</title>
				<meta name="description" content={currentSEO.description} />
				<meta name="keywords" content={currentSEO.keywords.join(", ")} />
			</Helmet>

			<Layout>
				{/* ---------- Hero ---------- */}
				<section className="hero content-wrapper">
					<div className="hero-left">
						<span className="hero-rule" />
						<h1 className="hero-title">
							{INFO.homepage.greeting}
							<br />
							<span className="hero-role">{INFO.homepage.role}</span>
						</h1>
						<p className="hero-tagline">{INFO.homepage.tagline}</p>

						<div className="hero-actions">
							<a href="#contact" className="btn btn-primary">
								Get in touch
							</a>
							<a href="#projects" className="btn btn-ghost">
								View my work
								<FontAwesomeIcon icon={faArrowRight} />
							</a>
						</div>

						<div className="hero-connect">
							<span className="hero-connect-label">Let's connect</span>
							<span className="hero-connect-line" />
							<SocialLinks />
						</div>
					</div>

					<div className="hero-right">
						<HeroArt />
					</div>
				</section>

				{/* ---------- Stats ---------- */}
				<section className="content-wrapper">
					<div className="stats reveal">
						{INFO.stats.map((stat) => (
							<div className="stat" key={stat.label}>
								<div className="stat-value">{stat.value}</div>
								<div className="stat-label">{stat.label}</div>
							</div>
						))}
						<div className="stat stat-status">
							<span className="status-dot" />
							<div>
								<div className="stat-label-strong">Open to opportunities</div>
								<div className="stat-label">
									<FontAwesomeIcon icon={faLocationDot} />{" "}
									{INFO.main.location}
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* ---------- About ---------- */}
				<section id="about" className="section content-wrapper">
					<div className="about reveal">
						<div className="about-photo">
							<img src={INFO.main.logo} alt={INFO.main.name} />
						</div>
						<div className="about-text">
							<SectionHeading eyebrow="About me" title={INFO.about.title} />
							{INFO.about.paragraphs.map((p, i) => (
								<p key={i} className="about-paragraph">
									{p}
								</p>
							))}
							<div className="about-actions">
								<a
									href={INFO.socials.linkedin}
									target="_blank"
									rel="noreferrer"
									className="btn btn-ghost"
								>
									<FontAwesomeIcon icon={faLinkedinIn} />
									LinkedIn
								</a>
								<a
									href={INFO.socials.github}
									target="_blank"
									rel="noreferrer"
									className="btn btn-ghost"
								>
									<FontAwesomeIcon icon={faGithub} />
									GitHub
								</a>
							</div>
						</div>
					</div>
				</section>

				{/* ---------- Experience ---------- */}
				<section id="experience" className="section content-wrapper">
					<SectionHeading eyebrow="Experience" title="Where I've worked" />
					<div className="timeline reveal">
						{INFO.experience.map((job) => (
							<div className="timeline-item" key={job.company}>
								<div className="timeline-marker" />
								<div className="job-card">
									<div className="job-header">
										<div className="job-logo">
											<img src={job.logo} alt={job.company} />
										</div>
										<div className="job-info">
											<div className="job-role">{job.role}</div>
											<div className="job-company">
												{job.company} · {job.place}
											</div>
										</div>
										<div className="job-period">{job.period}</div>
									</div>
									{job.highlights && (
										<ul className="job-highlights">
											{job.highlights.map((item, i) => (
												<li key={i}>{item}</li>
											))}
										</ul>
									)}
								</div>
							</div>
						))}
					</div>
				</section>

				{/* ---------- Projects ---------- */}
				<section id="projects" className="section content-wrapper">
					<SectionHeading
						eyebrow="Projects"
						title="Things I've built"
					/>
					<div className="projects-grid reveal">
						{INFO.projects.map((project, i) => (
							<a
								className="project-card"
								key={project.title}
								href={project.link}
								target="_blank"
								rel="noreferrer"
							>
								<div className="project-top">
									<span className="project-index">
										{String(i + 1).padStart(2, "0")}
									</span>
									<FontAwesomeIcon
										icon={faArrowUpRightFromSquare}
										className="project-arrow"
									/>
								</div>
								<h3 className="project-title">{project.title}</h3>
								<p className="project-description">{project.description}</p>
								<div className="project-tags">
									{project.tags.map((tag) => (
										<span className="tag" key={tag}>
											{tag}
										</span>
									))}
								</div>
								<span className="project-link">
									<FontAwesomeIcon icon={faGithub} /> View on GitHub
								</span>
							</a>
						))}
						<a
							className="project-card project-card-more"
							href={INFO.socials.github}
							target="_blank"
							rel="noreferrer"
						>
							<FontAwesomeIcon icon={faGithub} className="project-more-icon" />
							<h3 className="project-title">More on GitHub</h3>
							<p className="project-description">
								See all my repositories and open-source work.
							</p>
							<span className="project-link">
								github.com/munal0803 <FontAwesomeIcon icon={faArrowRight} />
							</span>
						</a>
					</div>
				</section>

				{/* ---------- Skills ---------- */}
				<section id="skills" className="section content-wrapper">
					<SectionHeading eyebrow="Skills" title="What I work with" />
					<div className="skills-grid reveal">
						{INFO.skills.map((group) => (
							<div className="skill-group" key={group.group}>
								<div className="skill-group-title">{group.group}</div>
								<div className="skill-items">
									{group.items.map((item) => (
										<span className="skill" key={item}>
											{item}
										</span>
									))}
								</div>
							</div>
						))}
					</div>
				</section>

				{/* ---------- Education & certifications ---------- */}
				<section id="education" className="section content-wrapper">
					<SectionHeading eyebrow="Education" title="Learning & certifications" />
					<div className="edu-grid reveal">
						<div className="edu-card">
							<FontAwesomeIcon icon={faGraduationCap} className="edu-icon" />
							<div className="edu-title">{INFO.education.degree}</div>
							<div className="edu-school">{INFO.education.school}</div>
							<div className="edu-meta">
								<span>{INFO.education.period}</span>
								<span className="edu-dot">·</span>
								<span>{INFO.education.detail}</span>
							</div>
						</div>
						<div className="edu-card">
							<FontAwesomeIcon icon={faCertificate} className="edu-icon" />
							<div className="edu-title">Certifications</div>
							<ul className="cert-list">
								{INFO.certifications.map((cert) => (
									<li className="cert" key={cert.name}>
										<div>
											<div className="cert-name">{cert.name}</div>
											<div className="cert-issuer">{cert.issuer}</div>
										</div>
										{cert.date && <span className="cert-date">{cert.date}</span>}
									</li>
								))}
							</ul>
						</div>
					</div>
				</section>

				{/* ---------- Articles ---------- */}
				{myArticles.length > 0 && (
					<section className="section content-wrapper">
						<SectionHeading eyebrow="Writing" title="Latest articles" />
						<div className="articles-list reveal">
							{myArticles.map((article, index) => (
								<Link
									to={`/article/${index + 1}`}
									className="article-row"
									key={index}
								>
									<span className="article-row-date">{article().date}</span>
									<span className="article-row-title">{article().title}</span>
									<FontAwesomeIcon icon={faArrowRight} className="article-row-arrow" />
								</Link>
							))}
						</div>
					</section>
				)}

				{/* ---------- Contact ---------- */}
				<section id="contact" className="section content-wrapper">
					<div className="contact-card reveal">
						<span className="section-eyebrow">Contact</span>
						<h2 className="contact-title">
							Have a project in mind?
							<br />
							Let's build it together.
						</h2>
						<p className="contact-text">
							I'm open to roles in AI, backend and cloud engineering, and to
							collaborations. I usually reply within a day.
						</p>
						<div className="hero-actions contact-actions">
							<a href={`mailto:${INFO.main.email}`} className="btn btn-primary">
								<FontAwesomeIcon icon={faEnvelope} />
								{INFO.main.email}
							</a>
							<a
								href={INFO.socials.linkedin}
								target="_blank"
								rel="noreferrer"
								className="btn btn-ghost"
							>
								<FontAwesomeIcon icon={faLinkedinIn} />
								Message on LinkedIn
							</a>
						</div>
					</div>
				</section>
			</Layout>
		</React.Fragment>
	);
};

export default Homepage;
