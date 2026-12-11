// Files in /public, resolved against the site's base path so they load on every page.
const asset = (file) => `${process.env.PUBLIC_URL}/${file}`;

const INFO = {
	main: {
		title: "Munal Jain | Software Engineer II – AI, Backend & Cloud",
		name: "Munal Jain",
		email: "munaljain@gmail.com",
		logo: asset("logo.png"),
		location: "Pune, India",
	},

	// Only filled-in links are shown on the site. Add a Twitter or
	// Instagram URL here to make its icon appear.
	socials: {
		github: "https://github.com/munal0803",
		linkedin: "https://www.linkedin.com/in/munal-jain/",
		twitter: "",
		instagram: "",
	},

	homepage: {
		greeting: "I'm Munal Jain, a",
		role: "Software Engineer building AI, Backend & Cloud systems",
		tagline:
			"I build production AI agents, MCP servers and event-driven pipelines on Google Cloud, with Python, Go, Kubernetes and Terraform.",
	},

	stats: [
		{ value: "3+", label: "Years at Deutsche Bank" },
		{ value: "10+", label: "GCP projects automated" },
		{ value: "70%", label: "Less manual deployment effort" },
	],

	about: {
		title: "I build secure, reliable systems for AI agents and the cloud.",
		paragraphs: [
			"I'm a Software Engineer II (Associate) at Deutsche Bank in Pune, where I work on the bank's platform for production AI agents and build MCP servers, RAG pipelines and the cloud infrastructure behind them on Google Cloud.",
			"Most of my work sits where backend, cloud and security meet: event-driven pipelines in Go on GKE, CI/CD and Terraform across 10+ GCP projects, and governance tooling that catches policy violations in minutes instead of days.",
			"Outside work I build mobile and web apps like DrishtiMate, an assistive app for visually impaired users, and I enjoy painting, art and hackathons.",
		],
	},

	experience: [
		{
			company: "Deutsche Bank",
			place: "Pune, India",
			role: "Associate (SDE II)",
			period: "Jul 2023 – Present",
			logo: asset("db.png"),
			highlights: [
				"Built MCP servers that let an AI agent review ServiceNow change tickets for Change Advisory Board approvals: they validate a ticket, pull context from related tickets and return a confidence score or the changes needed. Did the agent's prompt engineering.",
				"Worked on ADA, the bank's secure, governed platform for production AI agents, where teams build agents, MCP servers and RAG pipelines with built-in guardrails and centralized monitoring.",
				"Built an event-driven pipeline in Go on GKE (Cloud Logging → Pub/Sub) that checks new resources against security policies, raises SCC findings and alerts teams, cutting violation detection from days to minutes.",
				"Created the SDLC deployment pipeline used by every team in the organization, and built GitHub Actions CI/CD and Terraform for Docker workloads across 10+ GCP projects, reducing manual deployment effort by 70%.",
				"Led an access-control audit that cut inappropriate privilege escalations by 40%, and improved Sentinel policy rules.",
				"Mentor junior developers, run code reviews and root-cause analysis on production incidents in a globally distributed Agile team.",
			],
		},
		{
			company: "Rakuten",
			place: "India",
			role: "Software Engineer Intern",
			period: "Feb 2023 – Jun 2023",
			logo: asset("rakuten.webp"),
		},
	],

	skills: [
		{ group: "Languages", items: ["Python", "Go", "C++", "Java", "TypeScript", "SQL"] },
		{ group: "Backend", items: ["REST APIs", "Microservices", "FastAPI", "Django"] },
		{ group: "Cloud & Data", items: ["GCP", "AWS", "BigQuery", "GCS", "PostgreSQL", "MongoDB", "Redis", "Firebase"] },
		{ group: "DevOps", items: ["Kubernetes", "Docker", "Terraform", "GitHub Actions", "Git", "Linux", "Bash"] },
		{ group: "AI", items: ["Agentic AI", "MCP", "RAG", "LangChain", "OpenAI", "Claude", "GitHub Copilot"] },
		{ group: "Frontend", items: ["React", "Flutter"] },
	],

	education: {
		degree: "Bachelor of Engineering, Information Technology",
		school: "Shri G.S. Institute of Technology and Science, Indore",
		period: "2019 – 2023",
		detail: "CGPA 8.47 · First Division",
	},

	certifications: [
		{ name: "Generative AI Leader", issuer: "Google", date: "Jun 2026" },
		{ name: "AI Essentials", issuer: "Google", date: "Nov 2026" },
		{ name: "Google Cloud Engineer", issuer: "Deutsche Bank certified", date: "" },
	],

	articles: {
		title: "Sharing knowledge, experiences, and ideas that drive innovation.",
		description:
			"Long-form thoughts on software engineering, cloud platforms, problem-solving, and personal growth.",
	},

	projects: [
		{
			title: "DrishtiMate",
			description:
				"A cross-platform Flutter app that recognizes objects in real time with YOLOv9 and speaks them aloud for visually impaired users. A Django backend handles accounts, data and emergency services, and Firebase sends real-time guardian alerts.",
			tags: ["Flutter", "Django", "YOLOv9", "Firebase"],
			link: "https://github.com/munal0803/DrishtiMate",
		},
		{
			title: "PromoGen",
			description:
				"AI brochure generator with a React frontend and Python backend. Uses one-shot prompting and context optimization, benchmarks OpenAI, Gemini and Claude, and ships through CI/CD.",
			tags: ["React", "Python", "LLMs"],
			link: "https://github.com/munal0803/AI-Template-generator",
		},
		{
			title: "Be Synced",
			description:
				"A school app with real-time bus tracking, student attendance, a background location service and chat, built with Flutter and Firebase.",
			tags: ["Flutter", "Firebase"],
			link: "https://github.com/munal0803/be_synced_main",
		},
		{
			title: "FunLearn",
			description:
				"A gamified platform for learning Data Structures and Algorithms, designed to make problem-solving engaging and interactive.",
			tags: ["JavaScript", "Web"],
			link: "https://github.com/munal0803/funwithdsa",
		},
		{
			title: "Mask & Plate Detection",
			description:
				"An AI project that detects face masks and recognizes vehicle number plates in real time.",
			tags: ["Python", "Computer vision"],
			link: "https://github.com/munal0803/covid_smasher",
		},
	],
};

export default INFO;
