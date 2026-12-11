// Files in /public, resolved against the site's base path so they load on every page.
const asset = (file) => `${process.env.PUBLIC_URL}/${file}`;

const INFO = {
	main: {
		title: "Munal Jain | Full-stack & Mobile Developer",
		name: "Munal Jain",
		email: "munaljain@gmail.com",
		logo: asset("logo.png"),
		location: "India",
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
		role: "Full-stack & Mobile Developer",
		tagline:
			"I build scalable web and mobile apps, from clean React and Flutter interfaces to secure cloud backends on GCP.",
	},

	stats: [
		{ value: "2+", label: "Years in industry" },
		{ value: "5+", label: "Open-source projects" },
		{ value: "15+", label: "Tools & technologies" },
	],

	about: {
		title: "I build software that is scalable, secure and easy to use.",
		paragraphs: [
			"I'm a full-stack web and mobile developer based in India, working across React, Flutter, Node.js and Python, with cloud infrastructure on GCP managed through Terraform. I care about code that stays clean and maintainable as a product grows.",
			"I've built gamified learning platforms, assistive technology apps and real-time tracking systems with Firebase and Firestore. Many of my projects are open source and open for collaboration.",
			"Outside of work I enjoy painting and art, and exploring new ideas through hackathons and competitions.",
		],
	},

	experience: [
		{
			company: "Deutsche Bank",
			place: "India",
			role: "Software Engineer",
			period: "2023 – Present",
			logo: asset("db.png"),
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
		{ group: "Frontend", items: ["React", "JavaScript", "HTML", "CSS"] },
		{ group: "Mobile", items: ["Flutter", "Dart", "Firebase"] },
		{ group: "Backend", items: ["Node.js", "Python", "REST APIs", "Firestore"] },
		{ group: "Cloud & DevOps", items: ["GCP", "Terraform", "CI/CD"] },
		{ group: "AI", items: ["OpenAI", "Gemini", "Prompt engineering", "Computer vision"] },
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
				"An assistive mobile app that helps visually impaired users recognize and locate everyday objects with the phone camera, with real-time guidance and guardian alerts.",
			tags: ["Flutter", "Computer vision"],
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
