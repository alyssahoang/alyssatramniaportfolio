export const METADATA = {
	// The site name: browser tab, search results, og:site_name, and the suffix
	// on every per-page title ("Notebook — Alyssa Tramnia").
	title: "Alyssa Tramnia",
	description: "I help teams uncover the story behind their data and turn it into action. Data analyst with four years in e-commerce and consulting and two master's degrees in data science.",
	siteUrl: "https://alyssatramnia.com",
};

// Official site / definition page for each tech. Keys are lowercased so the
// varied casing across the data ("dbt"/"Dbt", "Github", "PowerBI", "alteryx")
// all resolve. Icons render in 3 places — the Skills grid, the project modal,
// and the pipeline DAG — and all look up their link here via getTechUrl().
// Concept-only names (ssh, tcp/ip, dns, normalDis, shell, kmeans) are omitted
// on purpose so they fall back to a plain, non-clickable icon.
export const TECH_LINKS: Record<string, string> = {
	r: "https://www.r-project.org/",
	"scikit-learn": "https://scikit-learn.org/",
	claude: "https://claude.com/product/claude-code",
	"alibaba cloud": "https://www.alibabacloud.com/product/maxcompute",
	"google cloud": "https://cloud.google.com/",
	salesforce: "https://www.salesforce.com/",
	"google bigquery": "https://cloud.google.com/bigquery",
	// Business Intelligence
	powerbi: "https://powerbi.microsoft.com/",
	tableau: "https://www.tableau.com/",
	mode: "https://mode.com/",
	hex: "https://hex.tech/",
	looker: "https://cloud.google.com/looker",
	omni: "https://omni.co/",
	// Warehouse and Lakehouse
	snowflake: "https://www.snowflake.com/",
	"aws redshift": "https://aws.amazon.com/redshift/",
	databricks: "https://www.databricks.com/",
	"apache iceberg": "https://iceberg.apache.org/",
	"delta lake": "https://delta.io/",
	// Data Integration
	airbyte: "https://airbyte.com/",
	dlt: "https://dlthub.com/",
	fivetran: "https://www.fivetran.com/",
	stitch: "https://www.stitchdata.com/",
	alteryx: "https://www.alteryx.com/",
	// Orchestration
	"apache airflow": "https://airflow.apache.org/",
	dagster: "https://dagster.io/",
	mageai: "https://www.mage.ai/",
	orchestra: "https://www.getorchestra.io/",
	astronomer: "https://www.astronomer.io/",
	// Data Processing
	dbt: "https://www.getdbt.com/",
	trino: "https://trino.io/",
	spark: "https://spark.apache.org/",
	hive: "https://hive.apache.org/",
	hadoop: "https://hadoop.apache.org/",
	beam: "https://beam.apache.org/",
	// Streaming
	kafka: "https://kafka.apache.org/",
	flink: "https://flink.apache.org/",
	"spark streaming": "https://spark.apache.org/streaming/",
	"kinesis firehose": "https://aws.amazon.com/firehose/",
	pubsub: "https://cloud.google.com/pubsub",
	pulsar: "https://pulsar.apache.org/",
	// Cloud (AWS)
	s3: "https://aws.amazon.com/s3/",
	ec2: "https://aws.amazon.com/ec2/",
	lambda: "https://aws.amazon.com/lambda/",
	mwaa: "https://aws.amazon.com/managed-workflows-for-apache-airflow/",
	vpc: "https://aws.amazon.com/vpc/",
	iam: "https://aws.amazon.com/iam/",
	// DevOps
	docker: "https://www.docker.com/",
	kubernetes: "https://kubernetes.io/",
	github: "https://github.com/",
	terraform: "https://www.terraform.io/",
	aws: "https://aws.amazon.com/",
	gitlab: "https://about.gitlab.com/",
	// Project-only tech
	python: "https://www.python.org/",
	prefect: "https://www.prefect.io/",
	duckdb: "https://duckdb.org/",
	clickhouse: "https://clickhouse.com/",
	fastapi: "https://fastapi.tiangolo.com/",
	minio: "https://min.io/",
	streamlit: "https://streamlit.io/",
	pandas: "https://pandas.pydata.org/",
	matplotlib: "https://matplotlib.org/",
	numpy: "https://numpy.org/",
	excel: "https://www.microsoft.com/en-us/microsoft-365/excel",
	powerquery: "https://learn.microsoft.com/power-query/",
	"microsoft sql server": "https://www.microsoft.com/en-us/sql-server",
	postgresql: "https://www.postgresql.org/",
	"docker compose": "https://docs.docker.com/compose/",
	git: "https://git-scm.com/",
	azure: "https://azure.microsoft.com/",
	langchain: "https://www.langchain.com/",
	openai: "https://openai.com/",
	// Pipeline-only
	hightouch: "https://hightouch.com/",
	snowplow: "https://snowplow.io/",
};

/** Official site for a tech name, or undefined when it has no link. */
export const getTechUrl = (name: string): string | undefined =>
	TECH_LINKS[name.trim().toLowerCase()];

export const NAVBARITEMS = [
	{
		name: "Home",
		ref: "home",
	},
	{
		name: "Works",
		ref: "works",
	},
	{
		name: "Skills",
		ref: "skills",
	},
	{
		name: "Timeline",
		ref: "timeline",
	},
	// A leading "/" marks a route rather than a homepage hash anchor — the
	// header and mobile menu both branch on that.
	{
		name: "Notebook",
		ref: "/notebook",
	},
	{
		name: "Tools",
		ref: "/tools",
	},
	{
		name: "Contact",
		ref: "contact",
	},
];

// NOTE: home sections read their DOM ids from this array BY INDEX
// (hero=0, skills=1, projects=3, timeline=4) — append new entries at the
// END, never insert in the middle, or every section id shifts.
export const MENULINKS = [
	{
		name: "Home",
		ref: "home",
	},
	{
		name: "Skillset",
		ref: "skills",
	},
	{
		name: "Articles",
		ref: "articles",
	},
	{
		name: "Projects",
		ref: "works",
	},
	{
		name: "Experience",
		ref: "timeline",
	},
	{
		name: "Query Me",
		ref: "sql",
	},
];

// Recommendations (LinkedIn) — add with each author's permission.
export interface IComment {
	comment: string;
	author: string; // "First, Last" — join key used by ide-testimonials
	position: string;
	company: string; // folder name in the testimonials explorer
	recomendationType: string; // work | college | mentee
	avatar: string; // /person/<file>
}
export const COMMENTS: IComment[] = [];

export interface ITestimonialTheme {
	label: string;
	blurb: string;
	// Values must match COMMENTS[].author exactly — the section derives
	// counts, avatar stacks, and carousel jumps from this lookup.
	authors: string[];
}

export const TESTIMONIAL_THEMES: ITestimonialTheme[] = [];

export const TYPED_STRINGS = [
	'<span style="color:#219190">Data Analyst</span>',
	'<span style="color:#219190">Analytics Engineer</span>',
	'<span style="color:#219190">Data Viz Consultant</span>',
	'<span style="color:#219190">Customer Insights Analyst</span>',
	'<span style="color:#219190">Customer Experience Specialist</span>',
];

export interface IJourneyStop {
	year: string;
	place: string;
	role: string;
}

// Checkpoints on the hero journey map, oldest first. Mirrors TIMELINE, so
// update both together. Each stop's spot on the map (and the scenery around
// it) lives in components/home/hero-journey.tsx, matched by index.
export const HERO_JOURNEY: IJourneyStop[] = [
	{ year: "2011", place: "Hanoi", role: "BA English for Finance & Banking" },
	{ year: "2018", place: "Accenture", role: "Project Quality Lead" },
	{ year: "2020", place: "Lazada", role: "Vendor Performance Supervisor" },
	{ year: "2022", place: "Lazada", role: "Customer Experience Analyst" },
	{ year: "2023", place: "Lazada", role: "Data Analyst, Regional CX" },
	{ year: "2024", place: "Vero", role: "Senior Data & Insights Analyst" },
	{ year: "2024", place: "Warsaw", role: "MSc Data Science & Business Analytics" },
	{ year: "2025", place: "Milan", role: "MSc Data Science in Economics & Health" },
];

// Label on the signpost at the foggy edge of the map.
export const HERO_JOURNEY_NEXT = "Next: coming soon";

export const QUOTE_STRINGS = [
	'I help teams uncover the <span style="color:#219190">story behind their data</span> and turn it into <span style="color:#219190">action</span>',
	'A good dashboard answers the question <span style="color:#219190">before anyone asks it</span>',
	'One screen, <span style="color:#219190">one decision</span>. Everything else is noise',
	'If a number needs a footnote, it needs a <span style="color:#219190">better chart</span>',
	'Good analysis starts with a <span style="color:#219190">good question</span>',
	'<span style="color:#219190">Clarity</span> over cleverness, every time',
];

export const SOCIAL_LINKS = {
	linkedin: "https://www.linkedin.com/in/alyssahoang/",
	github: "https://github.com/alyssahoang",
	email: "mailto:tramanh.hoang0607@gmail.com",
};

export interface IProject {
	name: string;
	/** First entry is the primary topic shown on the tile badge; the rest are extra filter tabs. */
	categories: string[];
	image: string;
	description: string;
	gradient: [string, string];
	url: string;
	/** Power BI "Publish to web" link; when set, the modal shows the live report instead of the hero image. */
	embedUrl?: string;
	tech: string[];
	fullDescription?: string;
	impact?: string[];
	featured?: boolean;
}

export const ProjectTypes = {
	FEATURED: "Featured",
	CUSTOMER: "Customer & Marketing",
	RISK: "Risk & Credit",
	OPS: "Retail & Operations",
	MARKETS: "Markets & Media",
	BI: "BI & Dashboards",
	PIPELINE: "Data Pipeline",
	HEALTH: "Health",
	WEBAPP: "Web App",
}

export const PROJECTS: IProject[] = [
	{
		name: "Marketing Channel Intelligence – End-to-End Analytics & AI Solution",
		categories: [ProjectTypes.PIPELINE, ProjectTypes.BI],
		image: "/projects/marketing-channels.gif",
		description: "Transforming fragmented marketing and sales data into actionable intelligence through a Microsoft Fabric pipeline, multi-touch attribution, investment scenario modelling and AI-powered decision support.",
		gradient: ["#172554", "#1d4ed8"],
		url: "https://github.com/alyssahoang/marketing-channel-intelligence",
		embedUrl: "https://app.fabric.microsoft.com/view?r=eyJrIjoiN2Y3ZDY2ZjEtZmM3MS00NGYzLTkwOGUtOTZiYjJjNGZiNmM0IiwidCI6IjYwNGJiNDE0LTgyYmItNDk5ZS1iMWRkLWNmYTNiYWZkM2E1YyIsImMiOjEwfQ%3D%3D",
		tech: ["python", "PostgreSQL", "duckdb", "PowerBI"],
		fullDescription: "An end-to-end marketing analytics solution designed to evaluate channel effectiveness, measure marketing ROI and support budget allocation decisions for a B2B life sciences business, built on synthetic data. The project integrates five disparate source systems through a Microsoft Fabric medallion architecture, transforming fragmented marketing and sales data into a reporting-ready star schema. It combines multi-touch attribution, interactive Power BI dashboards, investment scenario modelling and a Claude-powered Insights Assistant to help decision-makers understand performance, identify inefficiencies and explore marketing investment opportunities. Analytical reliability is backed by 28 automated data quality gates and 36 SQL reconciliation checks that rebuild every published figure.",
		impact: ["Five source systems integrated; 99.4% of billed customers matched", "28 data quality gates and 36 SQL reconciliation checks", "Attribution, scenario modelling and an AI Insights Assistant"],
		featured: true,
	},
	{
		name: "E-commerce Reviews – What frustrates customers most?",
		categories: [ProjectTypes.CUSTOMER, ProjectTypes.WEBAPP],
		image: "/projects/review-map.png",
		description: "I read 36K+ e-commerce reviews so nobody else has to. The result is an interactive map of where customers get frustrated, and what to fix first.",
		gradient: ["#1B2A4A", "#219190"],
		url: "https://interactive-customer-review-map.streamlit.app/",
		tech: ["python", "streamlit", "Pandas"],
		fullDescription: "Unstructured feedback is where the real customer voice lives, but no team has time to read 36,000 reviews. I cleaned and clustered them with NLP, then built a Streamlit app that lets a CX team browse the recurring pain points by theme, product and severity, and decide what to fix first.",
		impact: ["36K+ reviews, one clear map", "Python, NLP and Streamlit", "Built for CX teams, not data teams"],
		featured: true,
	},
	{
		name: "E-commerce Profitability – Where does the business make money, and where does it leak?",
		categories: [ProjectTypes.BI, ProjectTypes.CUSTOMER],
		image: "/projects/ecommerce-profitability.gif",
		description: "My entry for the ZoomCharts 4U Report E-commerce Challenge: three pages, three business questions, built with drill-down charts in a few days.",
		gradient: ["#134e4a", "#0e7490"],
		url: "https://app.powerbi.com/view?r=eyJrIjoiM2QxNjE5NTItZTM2Ny00YWQ1LWFjYmUtZmQ1YzA5ZGYwZTJiIiwidCI6IjQ2NTRiNmYxLTBlNDctNDU3OS1hOGExLTAyZmU5ZDk0M2M3YiIsImMiOjl9",
		embedUrl: "https://app.powerbi.com/view?r=eyJrIjoiM2QxNjE5NTItZTM2Ny00YWQ1LWFjYmUtZmQ1YzA5ZGYwZTJiIiwidCI6IjQ2NTRiNmYxLTBlNDctNDU3OS1hOGExLTAyZmU5ZDk0M2M3YiIsImMiOjl9",
		tech: ["PowerBI"],
		fullDescription: "I joined the ZoomCharts 4U Report E-commerce Challenge late, with only a few days to learn drill-down charts and build the report. Rather than fitting everything onto one page, I organised it around three questions. The Executive Overview shows how the business is performing overall. The Profitability page looks at where value is created across products, channels and customer groups. The Drivers page shows where margin is lost to promotions, returns, stockouts, delivery and operating costs. The part I enjoyed most was the cohort analysis, which follows customer groups after their first purchase and shows where retention holds and where it weakens. Filters and metric switches let a reader move from the overall picture down to the categories, channels or customers behind it.",
		impact: ["Growth is becoming more profitable", "The best-selling category is not the most profitable", "Discounting does not always deliver profitable sales"],
		featured: true,
	},
	{
		name: "Furniture Store Performance – Which branch performs best, and why?",
		categories: [ProjectTypes.BI],
		image: "/projects/furniture-store.gif",
		description: "Three branches, 18 monthly Excel files, one answer: the revenue gap comes from transaction volume, not from what people buy. Weekends bring in 46% of revenue.",
		gradient: ["#3f2a14", "#d97706"],
		url: "https://app.fabric.microsoft.com/view?r=eyJrIjoiM2Y0MjBiOWQtNWZjNS00MGQwLTg5YzEtNzY5ZjRlNDBkMjM0IiwidCI6IjYwNGJiNDE0LTgyYmItNDk5ZS1iMWRkLWNmYTNiYWZkM2E1YyIsImMiOjEwfQ%3D%3D",
		embedUrl: "https://app.fabric.microsoft.com/view?r=eyJrIjoiM2Y0MjBiOWQtNWZjNS00MGQwLTg5YzEtNzY5ZjRlNDBkMjM0IiwidCI6IjYwNGJiNDE0LTgyYmItNDk5ZS1iMWRkLWNmYTNiYWZkM2E1YyIsImMiOjEwfQ%3D%3D",
		tech: ["PowerBI", "excel", "python"],
		fullDescription: "A furniture retailer with branches in Long Island City, Paramus and Red Hook supplied 18 monthly transaction files. I consolidated them into a three-page Power BI report: Executive Overview, Product Intelligence, and Store & Demand. Average order value is almost identical across branches, so the revenue gap is the number of transactions each branch handles. Saturday and Sunday produce 46.3% of revenue, 19 of 80 products make half of it, and H1 2026 closed up 7.0%. The dataset had no product images, so I generated a consistent catalogue with a Python script, seeded by product id so the set is reproducible.",
		impact: ["Revenue gap explained by transaction volume", "Weekends 46.3% of revenue", "19 of 80 products = half of revenue"],
		featured: true,
	},
	{
		name: "Insurance Claims – Which policies are most likely to claim?",
		categories: [ProjectTypes.RISK],
		image: "/projects/insurance.png",
		description: "57K travel insurance policies, 834 with a claim. One agent brings 59% of them, and a simple product rule finds almost as many claims as a model.",
		gradient: ["#052e16", "#22c55e"],
		url: "https://github.com/alyssahoang/insurance-approval-model-credit-risk",
		tech: ["python", "scikit-learn", "Pandas"],
		fullDescription: "Only 1.5% of policies are marked with a claim, so I measured how many claims a team finds by reviewing 20% of policies. Sorting policies by the claim rate of their product finds 67% of claims, and logistic regression finds 70%. Rebuilding the test also corrected my first version: the score falls from 0.83 to 0.82 once the bins are learned on training policies only, resampling adds nothing, and the cost rule I had used is cheapest when nobody is flagged.",
		impact: ["One of 16 agents: 13% of policies, 59% of claims", "Product rule finds 67% of claims, a model 70%", "Corrected an inflated score in my first version"],
		featured: true,
	},
	{
		name: "Customer Retention – Who is about to churn?",
		categories: [ProjectTypes.CUSTOMER],
		image: "/projects/churn.png",
		description: "Which customers a retention team should contact first, and how hidden duplicates in the data made the first model look far better than it was.",
		gradient: ["#1e1b4b", "#6366f1"],
		url: "https://github.com/alyssahoang/Churn-Prediction",
		tech: ["python", "scikit-learn", "Pandas"],
		fullDescription: "The file has 5,630 rows but only about 1,470 customers: half of it repeats the other half with 1 added to each number, and most rows are near-copies. Testing on those copies gave an F1 score of 0.97. With one row per customer, the same model scores 0.55. On the corrected data, new customers are 20% of customers but 58% of those who leave, and 69% of new customers who complain leave. A logistic regression finds 70% of churners by contacting 20% of customers, against 58% for a simple rule and 20% at random.",
		impact: ["Found duplicated customers that inflated F1 from 0.55 to 0.97", "Contacting 20% of customers finds 70% of churners", "New customers who complain: 69% leave"],
	},
	{
		name: "Marketing Budget Allocation – Where should the next dollar go?",
		categories: [ProjectTypes.CUSTOMER],
		image: "/projects/budget.png",
		description: "Where $60K of marketing budget should go, based on what 300,000 SMS and email messages earned.",
		gradient: ["#422006", "#eab308"],
		url: "https://github.com/alyssahoang/MKT-Budget-Allocation",
		tech: ["python", "Pandas", "numpy"],
		fullDescription: "300,000 messages sent by SMS or email, with three coupon values, to four age groups. I worked out the profit of each of the 24 message types and shared next quarter's $60K according to what each one earns. SMS earns more in the 18–30 and 46–60 age groups, and email in the 31–45 age group; campaigns to the 60+ age group lose money and should be paused; a bigger coupon pays off only in some age groups.",
		impact: ["Every $1 of marketing: $1.30 of profit with the current plan, $1.56 with the new plan (tested on unused data)", "SMS to the 46–60 age group: from 11% to 25% of the budget", "Pause campaigns to the 60+ age group, which lose money"],
	},
	{
		name: "Weather Shocks & Online Demand – Does heavy rain reduce orders?",
		categories: [ProjectTypes.OPS],
		image: "/projects/thesis.png",
		description: "My master's thesis: Brazilian e-commerce orders matched to daily weather. Heavy-rain days have about 8% fewer orders, but the timing tests do not prove that rain is the cause.",
		gradient: ["#0c4a6e", "#38bdf8"],
		url: "https://github.com/alyssahoang/weather-shocks-ecommerce-thesis",
		tech: ["R"],
		fullDescription: "I built a 2017 panel of 121 cities and 365 days from Olist orders, Open-Meteo weather and IBGE population, and estimated Poisson models with city and date effects. Heavy-rain days have about 8% fewer orders (95% range: 2% to 14%), with a clear drop only in the South and Southeast. Orders were already unusual four and five days before the rain, and no loss is visible over the following week, so I report an association. After the thesis, a check of the rain history found 16 cities with a faulty download. The main result does not depend on it.",
		impact: ["Heavy-rain days: −8% orders (−14% to −2%)", "Clear drop only in the South and Southeast", "Tested the timing and reported an association"],
		featured: true,
	},
	{
		name: "Delivery Lead Time – What makes a marketplace order slow?",
		categories: [ProjectTypes.OPS],
		image: "/projects/delivery.png",
		description: "Where do delivery days go? Across 93,854 marketplace orders, transport takes 74% of the time, and a missed dispatch deadline makes a late delivery about four times as likely.",
		gradient: ["#1B2A4A", "#57C785"],
		url: "https://github.com/alyssahoang/olist-delivery-lead-time-multilevel",
		tech: ["R"],
		fullDescription: "I split the delivery time of 93,854 Olist orders into stages. Sellers take about three days on every route, so transport makes the difference between routes. When a seller misses the dispatch deadline, 21% of orders arrive late, against 5.5% when the seller is on time. A mixed model with sellers and states shows that same-state orders are 35% shorter than orders from another region, and 18% shorter once distance is included. The second version corrects the first, which left out distance and quoted the effect of one group of orders.",
		impact: ["Transport: 74% of delivery time", "Missed dispatch deadline: 21% late, against 5.5%", "Same state: 35% shorter, 18% at equal distance"],
	},
	{
		name: "Weather & Running – Does heat raise heart rate?",
		categories: [ProjectTypes.HEALTH],
		image: "/projects/running.png",
		description: "148 of my own runs, matched to the weather. Heat seemed to raise heart rate, until I compared runs in the same place.",
		gradient: ["#7c2d12", "#fb923c"],
		url: "https://github.com/alyssahoang/weather-running-dynamics-fda",
		tech: ["R", "python"],
		fullDescription: "I pulled my Strava runs through the API and matched each one to the hour's weather from Open-Meteo. Across 133 runs, each extra degree goes with 0.61 more heartbeats per minute at the same speed, distance and climb. Warm runs were almost all in Asia and cool runs almost all in Europe. Within the same place the effect is 0.02, with a range from -0.20 to 0.23, so the data cannot separate heat from place. The second version withdraws the conclusion of the first one.",
		impact: ["0.61 bpm per degree across all runs", "0.02 within the same place", "Withdrew my own headline after finding a confounder"],
	},
	{
		name: "VN Stock Market Pipeline – One dataset from scattered web pages",
		categories: [ProjectTypes.MARKETS, ProjectTypes.PIPELINE, ProjectTypes.WEBAPP],
		image: "/projects/vn-stock.png",
		description: "Fundamentals for Vietnamese stocks are scattered across web portals. A Selenium + BeautifulSoup pipeline pulled ratios and dividend history for 1,567 of 1,572 listed companies, plus a screener app to explore them.",
		gradient: ["#14532d", "#4ade80"],
		url: "https://vn-stock-screener.streamlit.app/",
		tech: ["python", "Pandas", "streamlit"],
		fullDescription: "The symbol universe comes from CafeF's JavaScript-rendered screener, company financials and dividend events from Cophieu68's tabbed pages. Selenium renders, BeautifulSoup parses, a five-thread pool with randomised delays keeps the load polite, and retry lists make the run resumable. Units and separators are normalised into clean CSVs, and an automated audit checks coverage, parsing and units. A Streamlit screener on the snapshot lets you filter by exchange, market cap, P/E, P/B, ROE and cash yield and drill into any company's 2019–2024 trend.",
		impact: ["1,567 of 1,572 listed companies covered", "Audit found and fixed wrong debt ratios for 20 of 30 banks", "Live Streamlit screener"],
	},
	{
		name: "Kitchen Inventory – What should I cook first?",
		categories: [ProjectTypes.HEALTH, ProjectTypes.WEBAPP],
		image: "/projects/fridge.png",
		description: "A Shiny app that turns up to five fridge ingredients into recipe matches and builds a calorie-targeted meal plan. Coursework that I still use at home.",
		gradient: ["#134e4a", "#2dd4bf"],
		url: "https://oo4voo-alyssa-hoang.shinyapps.io/myfridgebuddy/",
		tech: ["R"],
		fullDescription: "Pick what is in the fridge and the app ranks recipes by association rules mined over 20K Epicurious recipes, so it suggests what goes with what you have rather than exact matches only. Enter age, height, weight, activity and goal and it builds a 3-, 5- or 7-day plan with every meal within 10% of its calorie target, filtered by diet tags, then exports the plan as a PDF and the grocery list as CSV. Shipped with a companion R data package.",
		impact: ["Recipe matching by Apriori rules", "Meal plan within ±10% of calorie target", "PDF plan and grocery list export"],
	},
];

export const SKILLS = {
	"BI & Visualization": ["PowerBI", "Tableau", "Looker", "streamlit", "excel", "powerquery"],
	"Warehouse & Cloud": ["Google Bigquery", "Alibaba Cloud", "Google Cloud", "PostgreSQL", "Microsoft SQL Server", "Github"],
	"Programming & Data": ["python", "R", "Pandas", "numpy", "scikit-learn"],
	"Enterprise & AI tools": ["Salesforce", "Claude", "openai"],
};

export interface ICertificate {
	name: string;
	issuer: string;
	image: string; // file name under /public/skills/3rd/ (webp)
}

export const CERTIFICATES: ICertificate[] = [];

export const SQLCode = { code: "" };

export const COURSES = {};

export enum Branch {
	LEFT = "leftSide",
	RIGHT = "rightSide",
}

export enum NodeTypes {
	CONVERGE = "converge",
	DIVERGE = "diverge",
	CHECKPOINT = "checkpoint",
}

export enum ItemSize {
	SMALL = "small",
	LARGE = "large",
}

export const TIMELINE: Array<TimelineNodeV2> = [
	{
		type: NodeTypes.CHECKPOINT,
		title: "Sep 2025",
		size: ItemSize.LARGE,
		shouldDrawLine: false,
		alignment: Branch.LEFT,
	},
	{
		type: NodeTypes.CHECKPOINT,
		title: "MSc Data Science in Economics & Health - <a class='underline underline-offset-2' href='https://www.unimi.it/en' target='_blank' rel='noopener noreferrer'><u>University of Milan</u></a>",
		size: ItemSize.SMALL,
		subtitle: "Second year of my dual-degree master's · Università degli Studi di Milano Statale · GPA 27/30",
		location: "Milan, Italy",
		image: "/timeline/milan.jpg",
		slideImage: "/timeline/milan.jpg",
		shouldDrawLine: true,
		alignment: Branch.LEFT,
		companyUrl: "https://www.unimi.it/en",
		techStack: [
			{ name: "Python", icon: "/projects/tech/python.svg" },
			{ name: "R", icon: "/skills/1st/R.svg" },
			{ name: "scikit-learn", icon: "/skills/1st/scikit-learn.svg" },
		],
	},
	{
		type: NodeTypes.CHECKPOINT,
		title: "Oct 2024",
		size: ItemSize.LARGE,
		shouldDrawLine: false,
		alignment: Branch.LEFT,
	},
	{
		type: NodeTypes.CHECKPOINT,
		title: "MSc Data Science & Business Analytics - <a class='underline underline-offset-2' href='https://www.uw.edu.pl/en/' target='_blank' rel='noopener noreferrer'><u>University of Warsaw</u></a>",
		size: ItemSize.SMALL,
		subtitle: "First year of my dual-degree master's · Uniwersytet Warszawski · GPA 4.5/5",
		location: "Warsaw, Poland",
		image: "/timeline/warsaw.jpg",
		slideImage: "/timeline/warsaw.jpg",
		shouldDrawLine: true,
		alignment: Branch.LEFT,
		companyUrl: "https://www.uw.edu.pl/en/",
		techStack: [
			{ name: "Python", icon: "/projects/tech/python.svg" },
			{ name: "R", icon: "/skills/1st/R.svg" },
			{ name: "SQL", icon: "/projects/tech/PostgreSQL.svg" },
		],
	},
	{
		type: NodeTypes.CHECKPOINT,
		title: "Mar 2024",
		size: ItemSize.LARGE,
		shouldDrawLine: false,
		alignment: Branch.LEFT,
	},
	{
		type: NodeTypes.CHECKPOINT,
		title: "Senior Data & Insights Analyst - <a class='underline underline-offset-2' href='https://vero-asean.com/' target='_blank' rel='noopener noreferrer'><u>Vero ASEAN</u></a>",
		size: ItemSize.SMALL,
		subtitle: "Social listening pipelines, KOL scoring and brand reputation dashboards for a top-100 PR agency",
		location: "Ho Chi Minh City",
		image: "/timeline/vero.jpg",
		slideImage: "/timeline/vero.jpg",
		shouldDrawLine: true,
		alignment: Branch.LEFT,
		companyUrl: "https://vero-asean.com/",
		techStack: [
			{ name: "Python", icon: "/projects/tech/python.svg" },
			{ name: "Google Cloud", icon: "/skills/1st/Google Cloud.svg" },
			{ name: "BigQuery", icon: "/skills/1st/Google Bigquery.svg" },
			{ name: "Power BI", icon: "/skills/1st/PowerBI.svg" },
			{ name: "Tableau", icon: "/skills/1st/Tableau.svg" },
			{ name: "Looker Studio", icon: "/skills/1st/Looker.webp" },
		],
	},
	{
		type: NodeTypes.CHECKPOINT,
		title: "Oct 2023",
		size: ItemSize.LARGE,
		shouldDrawLine: false,
		alignment: Branch.LEFT,
	},
	{
		type: NodeTypes.CHECKPOINT,
		title: "Data Analyst, Regional Customer Experience - <a class='underline underline-offset-2' href='https://www.lazada.com/' target='_blank' rel='noopener noreferrer'><u>Lazada Group</u></a>",
		size: ItemSize.SMALL,
		subtitle: "Regional customer experience for 65M+ users; one source of truth behind 60+ dashboards",
		location: "Ho Chi Minh City",
		image: "/timeline/lazada-data-analyst.jpg",
		slideImage: "/timeline/lazada-data-analyst.jpg",
		shouldDrawLine: true,
		alignment: Branch.LEFT,
		companyUrl: "https://www.lazada.com/",
		techStack: [
			{ name: "SQL", icon: "/projects/tech/PostgreSQL.svg" },
			{ name: "Python", icon: "/projects/tech/python.svg" },
			{ name: "Pandas", icon: "/projects/tech/Pandas.svg" },
			{ name: "MaxCompute", icon: "/skills/1st/Alibaba Cloud.svg" },
			{ name: "Power BI", icon: "/skills/1st/PowerBI.svg" },
		],
	},
	{
		type: NodeTypes.CHECKPOINT,
		title: "Aug 2022",
		size: ItemSize.LARGE,
		shouldDrawLine: false,
		alignment: Branch.LEFT,
	},
	{
		type: NodeTypes.CHECKPOINT,
		title: "Customer Experience Analyst - <a class='underline underline-offset-2' href='https://www.lazada.com/' target='_blank' rel='noopener noreferrer'><u>Lazada Group</u></a>",
		size: ItemSize.SMALL,
		subtitle: "Mapped customer journeys and turned friction into product fixes; 4x checkout rate, 15% fewer cancellations",
		location: "Ho Chi Minh City",
		image: "/timeline/lazada-customer-experience.jpg",
		slideImage: "/timeline/lazada-customer-experience.jpg",
		shouldDrawLine: true,
		alignment: Branch.LEFT,
		companyUrl: "https://www.lazada.com/",
		techStack: [
			{ name: "SQL", icon: "/projects/tech/PostgreSQL.svg" },
			{ name: "MaxCompute", icon: "/skills/1st/Alibaba Cloud.svg" },
			{ name: "Power BI", icon: "/skills/1st/PowerBI.svg" },
			{ name: "Excel", icon: "/projects/tech/excel.svg" },
		],
	},
	{
		type: NodeTypes.CHECKPOINT,
		title: "Oct 2020",
		size: ItemSize.LARGE,
		shouldDrawLine: false,
		alignment: Branch.LEFT,
	},
	{
		type: NodeTypes.CHECKPOINT,
		title: "Vendor Performance Supervisor - <a class='underline underline-offset-2' href='https://www.lazada.com/' target='_blank' rel='noopener noreferrer'><u>Lazada Group</u></a>",
		size: ItemSize.SMALL,
		subtitle: "Forecasting, SLA dashboards and smarter chatbot routing for the customer-care vendors",
		location: "Ho Chi Minh City",
		image: "/timeline/lazada-vendor-supervisor.jpg",
		slideImage: "/timeline/lazada-vendor-supervisor.jpg",
		shouldDrawLine: true,
		alignment: Branch.LEFT,
		companyUrl: "https://www.lazada.com/",
		techStack: [
			{ name: "Power Query", icon: "/projects/tech/powerquery.svg" },
			{ name: "Excel", icon: "/projects/tech/excel.svg" },
			{ name: "Power BI", icon: "/skills/1st/PowerBI.svg" },
		],
	},
	{
		type: NodeTypes.CHECKPOINT,
		title: "Jun 2018",
		size: ItemSize.LARGE,
		shouldDrawLine: false,
		alignment: Branch.LEFT,
	},
	{
		type: NodeTypes.CHECKPOINT,
		title: "Project Quality Lead - <a class='underline underline-offset-2' href='https://www.accenture.com/' target='_blank' rel='noopener noreferrer'><u>Accenture Operations</u></a>",
		size: ItemSize.SMALL,
		subtitle: "Led a 12-person team across APAC and EMEA on data-driven quality",
		location: "Kuala Lumpur, Malaysia",
		image: "/timeline/accenture.jpg",
		slideImage: "/timeline/accenture.jpg",
		shouldDrawLine: true,
		alignment: Branch.LEFT,
		companyUrl: "https://www.accenture.com/",
		techStack: [
			{ name: "Salesforce", icon: "/skills/1st/Salesforce.svg" },
			{ name: "Excel", icon: "/projects/tech/excel.svg" },
		],
	},
	{
		type: NodeTypes.CHECKPOINT,
		title: "Sep 2011",
		size: ItemSize.LARGE,
		shouldDrawLine: false,
		alignment: Branch.LEFT,
	},
	{
		type: NodeTypes.CHECKPOINT,
		title: "BA English for Finance & Banking - <a class='underline underline-offset-2' href='https://hvnh.edu.vn/' target='_blank' rel='noopener noreferrer'><u>Banking Academy of Vietnam</u></a>",
		size: ItemSize.SMALL,
		subtitle: "Where it all started · 2011-2015",
		location: "Hanoi",
		image: "/timeline/bav.jpg",
		slideImage: "/timeline/bav.jpg",
		shouldDrawLine: true,
		alignment: Branch.LEFT,
		companyUrl: "https://hvnh.edu.vn/",
	},
];

export type TimelineNodeV2 = CheckpointNode | BranchNode;

export interface CheckpointNode {
	type: NodeTypes.CHECKPOINT;
	title: string;
	subtitle?: string;
	location?: string;
	size: ItemSize;
	image?: string;
	slideImage?: string;
	shouldDrawLine: boolean;
	alignment: Branch;
	companyLogo?: string;
	companyUrl?: string;
	techStack?: Array<{ name: string; icon: string }>;
}

export interface BranchNode {
	type: NodeTypes.CONVERGE | NodeTypes.DIVERGE;
}

export interface IArticle {
	title: string;
	excerpt: string;
	thumbnail: string;
	url: string;
	date: string;
	readingTime: string;
	tag: string;
}

export const ARTICLES: IArticle[] = [];

// "reading" gets a pulsing purple dot ("Currently reading"), "must-read" a
// star pill. Leave undefined for the steady-state majority of items.
export type ReadStatus = "reading" | "must-read";

export interface IFavoriteRead {
	title: string;
	author: string;
	description: string;
	url: string;
	domain: string; // used to build the favicon URL + shown as a pill
	category: string;
	image?: string; // optional local avatar in /public; overrides the favicon
	date?: string; // optional publish date, shown in the article list meta row
	cover?: string; // optional article cover art (list layout); falls back to image
	take?: string; // optional first-person one-liner — my take, in my voice
	status?: ReadStatus;
}

// Per-category accent (same spirit as FOLDER_COLORS in the IDE testimonials):
// pill border/text pick up the category's color; card chrome stays purple.
export const READ_CATEGORY_COLORS: Record<string, string> = {
	"Data Science": "#5eead4",
	"Data Engineering": "#38bdf8",
	"Career & Ops": "#fbbf24",
	"Life & Reflection": "#f472b6",
	Psychology: "#fb7185",
	Philosophy: "#fb923c",
};

export const readCategoryColor = (category: string): string =>
	READ_CATEGORY_COLORS[category] ?? "#57C785";

// Shown in the reads hero — bump manually when the lists change, same
// discipline as VERSION.md.
export const READS_LAST_UPDATED = "Sep 2026";

export const FAVORITE_READS: IFavoriteRead[] = [];

// Individual posts worth reading in full (vs FAVORITE_READS, which are whole
// publications). Reuses IFavoriteRead — `author` is the publication and
// `domain` is the article's host.
export const FAV_ARTICLES: IFavoriteRead[] = [];

// ---------------------------------------------------------------------------
// Notebook — my own notes from learning data science (vs FAVORITE_READS and
// FAV_ARTICLES, which point at other people's writing). One entry is one
// lesson worth keeping: the takeaway as the title, the reasoning underneath.
// ---------------------------------------------------------------------------

// Per-topic accent, same spirit as READ_CATEGORY_COLORS: the pill picks up the
// topic color while the card chrome stays the site blue.
export const NOTEBOOK_TOPIC_COLORS: Record<string, string> = {
	SQL: "#38bdf8",
	Python: "#5eead4",
	Statistics: "#fbbf24",
	"Machine Learning": "#f472b6",
	"Data Engineering": "#a78bfa",
	"Power BI": "#fb923c",
	"Data Viz": "#22d3ee",
	Craft: "#94a3b8",
};

export const notebookTopicColor = (topic: string): string =>
	NOTEBOOK_TOPIC_COLORS[topic] ?? "#57C785";

export interface INote {
	/** Stable anchor id — deep-linkable as /notebook/#note-<slug>. */
	slug: string;
	/** The lesson itself, phrased as the takeaway. */
	title: string;
	topic: string;
	/** When I learned it — free text, shown in the card meta row. */
	date: string;
	/** One or two sentences: the core idea, in my own words. */
	summary: string;
	/** Reasoning and caveats, revealed when the card expands. */
	points?: string[];
	/** Optional snippet. `language` must be a Prism language loaded in prism-setup. */
	code?: { language: string; snippet: string };
	tags?: string[];
	/** Where it came from, when it came from somewhere specific. */
	source?: { label: string; url: string };
}

// Shown in the notebook hero — bump manually when NOTES changes, same
// discipline as READS_LAST_UPDATED.
export const NOTEBOOK_LAST_UPDATED = "Sep 2026";

// Notes render in array order — newest first means newest at the top of the
// array. `date` is display text only; nothing is sorted by it.
//
// A minimal note needs slug / title / topic / date / summary. Add `points`,
// `code`, `tags` or `source` when they apply:
//
// {
//     slug: "cte-vs-subquery",                       // unique; the #note-<slug> anchor
//     title: "The takeaway, phrased as the lesson",
//     topic: "SQL",                                  // new topics get a color in
//     date: "Oct 2026",                              //   NOTEBOOK_TOPIC_COLORS
//     summary: "One or two sentences — the part always visible on the card.",
//     points: ["The reasoning, revealed when the card opens."],
//     code: { language: "sql", snippet: `SELECT 1;` },   // sql or python
//     tags: ["cte", "query planning"],
//     source: { label: "Where I read it", url: "https://…" },
// },
export const NOTES: INote[] = [];

// Long-form reference pages that live at /notebook/<slug>/. A note is a card;
// a guide is a page of its own, because a palette table or a decision tree
// does not fit in a summary and three bullets.
export interface IGuide {
	/** Route segment under /notebook/ — must match the file in pages/notebook/. */
	slug: string;
	title: string;
	description: string;
	topic: string;
	date: string;
	/** Scale of the thing, e.g. "27 palettes · 19 industries". */
	meta?: string;
}

export const NOTEBOOK_GUIDES: IGuide[] = [
	{
		slug: "color-cheat-sheet",
		title: "Color Cheat Sheet for Data Viz and Dashboard Design",
		description:
			"When color earns its place on a dashboard and when gray does the job better — plus copy-and-paste palettes for 19 industries and 8 moods, each shown in a sample dashboard.",
		topic: "Data Viz",
		date: "Sep 2026",
		meta: "27 palettes · 19 industries · 8 moods",
	},
];

// Blog posts — long reads at /notebook/<slug>/, same shape as a guide. Newest
// first; each slug must match a file in pages/notebook/.
export const NOTEBOOK_POSTS: IGuide[] = [
	{
		slug: "how-to-fix-a-spaghetti-chart",
		title: "How Do You Fix a Spaghetti Chart?",
		description:
			"A client's revenue chart had 18 lines. The usual fix is a filter, but the right fix depends on the questions the chart has to answer. Five ways to redraw it, and a free Power BI file to try on your own data.",
		topic: "Data Viz",
		date: "Nov 2026",
		meta: "3 min read · 5 fixes · free Power BI file",
	},
	{
		slug: "hidden-trap-of-being-data-driven",
		title: "The Hidden Trap of Being Data-Driven",
		description:
			"Being data-driven does not automatically mean being objective. The data can be real, the query can run, and the conclusion can still be wrong — here is where it happens.",
		topic: "Craft",
		date: "Sep 2026",
		meta: "7 min read · 6 traps · 7 figures",
	},
];

// Browser tools listed on /tools/. Each one is a self-contained static page in
// public/tools/<slug>/ (its own HTML, no React), linked with a plain <a>.
export interface ITool {
	/** Folder name under public/tools/ and the analytics id. */
	slug: string;
	name: string;
	/** One line under the name: what you get. */
	tagline: string;
	description: string;
	topic: string;
	date: string;
	/** Scale of the thing, e.g. "12 frames · 27 palettes". */
	meta?: string;
	/** Static page path, with the trailing slash GitHub Pages serves. */
	href: string;
	/** Screenshot shown on the card, 1600 × 840. */
	image: string;
	imageAlt: string;
	features?: string[];
}

// Shown in the tools hero — bump manually when a tool ships or changes.
export const TOOLS_LAST_UPDATED = "Dec 2026";

export const TOOLS: ITool[] = [
	{
		slug: "power-bi-layout-generator",
		name: "Free Power BI Layout Generator",
		tagline: "Report backgrounds, a matching theme and a .pbip project in a few clicks",
		description:
			"Stop rebuilding the same report shell in PowerPoint or Figma. Pick a navigation frame, a main menu and a palette, mark where your visuals go, then export canvas backgrounds, a matching theme file and a Power BI project with the pages already wired up.",
		topic: "Power BI",
		date: "Sep 2026",
		meta: "12 frames · 6 main menus · 27 palettes",
		href: "/tools/power-bi-layout-generator/",
		image: "/tools/power-bi-layout-generator/preview.png",
		imageAlt:
			"Free Power BI Layout Generator: a report background with a sidebar, next to palette, navigation and export controls",
		features: [
			"Navigation that follows your real Power BI page names",
			"Theme colors in Power BI's own slot order, in light or dark mode",
			"Exports PNG, SVG, a theme JSON and a .pbip project with placeholder visuals",
		],
	},
	{
		slug: "dp-600",
		name: "DP-600 Guide and Practice Tests",
		tagline: "An introduction to the Microsoft Fabric analytics exam, with three timed tests",
		description:
			"Read what the exam covers, how to book it and where to study for free, then sit the practice tests. The questions are original, not real exam questions, and the site is not affiliated with Microsoft.",
		topic: "Microsoft Fabric",
		date: "Dec 2026",
		meta: "3 tests · 51 questions each · 100 minutes",
		href: "/tools/dp-600/",
		image: "/tools/dp-600/preview.png",
		imageAlt:
			"DP-600 practice test results: a wrong answer highlighted in orange next to the correct answer in teal",
		features: [
			"Skill areas, booking, price in Poland and renewal, checked against Microsoft Learn",
			"Timer, flags and a review screen, with answers hidden until you submit",
			"A score for each skill area, with explanations and links to Microsoft Learn",
		],
	},
];