import React from "react";

import INFO from "../../data/user";

import "./styles/heroArt.css";

// A code window with the tech stack floating around it, joined by dashed lines.
const CHIPS = [
	{ label: "React", className: "chip-react", x: 4, y: 14 },
	{ label: "Flutter", className: "chip-flutter", x: 76, y: 6 },
	{ label: "Node.js", className: "chip-node", x: 86, y: 46 },
	{ label: "Python", className: "chip-python", x: 0, y: 62 },
	{ label: "GCP", className: "chip-gcp", x: 78, y: 84 },
	{ label: "Firebase", className: "chip-firebase", x: 14, y: 92 },
];

const HeroArt = () => (
	<div className="hero-art" aria-hidden="true">
		<svg className="hero-art-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
			<path d="M14 18 C 24 18, 26 30, 34 32" />
			<path d="M82 10 C 82 22, 74 24, 68 28" />
			<path d="M90 50 L 70 50" />
			<path d="M10 66 C 20 66, 22 58, 32 58" />
			<path d="M84 88 C 84 78, 76 76, 68 72" />
			<path d="M24 94 C 30 84, 36 82, 40 76" />
		</svg>

		<div className="hero-art-glow" />

		<div className="code-window">
			<div className="code-window-bar">
				<span className="dot dot-red" />
				<span className="dot dot-yellow" />
				<span className="dot dot-green" />
				<span className="code-window-file">munal.js</span>
			</div>
			<pre className="code-window-body">
				<code>
					<span className="tok-key">const</span>{" "}
					<span className="tok-var">developer</span> = {"{"}
					{"\n"}
					{"  "}name: <span className="tok-str">"{INFO.main.name}"</span>,
					{"\n"}
					{"  "}role: <span className="tok-str">"Full-stack"</span>,
					{"\n"}
					{"  "}stack: [<span className="tok-str">"React"</span>,{" "}
					<span className="tok-str">"Flutter"</span>,
					{"\n"}
					{"          "}
					<span className="tok-str">"Node"</span>,{" "}
					<span className="tok-str">"GCP"</span>],
					{"\n"}
					{"  "}shipsTo: [<span className="tok-str">"web"</span>,{" "}
					<span className="tok-str">"mobile"</span>],
					{"\n"}
					{"  "}openToWork: <span className="tok-bool">true</span>,
					{"\n"}
					{"}"};<span className="caret" />
				</code>
			</pre>
		</div>

		<img className="hero-art-avatar" src={INFO.main.logo} alt="" />

		{CHIPS.map((chip, i) => (
			<span
				key={chip.label}
				className={`chip ${chip.className}`}
				style={{
					left: `${chip.x}%`,
					top: `${chip.y}%`,
					animationDelay: `${i * 0.6}s`,
				}}
			>
				{chip.label}
			</span>
		))}

		<span className="gear gear-1" />
		<span className="gear gear-2" />
	</div>
);

export default HeroArt;
