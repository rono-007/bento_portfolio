import type { ImageMetadata } from "astro";
import mandi from "../assets/works/design/multilingual-mandi.webp";
import planzo from "../assets/works/design/planzo.webp";
import shiuli from "../assets/works/design/shiuli.webp";
import { SITE } from "../site-config";

interface Project {
  repo: string;
  title?: string;
  description?: string;
  caseStudy?: string;
  preview?: { image: ImageMetadata; alt: string };
}

interface ProjectGroup {
  id: string;
  title: string;
  projects: Project[];
}

export const projectGroups: ProjectGroup[] = [
  {
    id: "projects",
    title: "Projects",
    projects: [
      {
        repo: "Shiuli",
        caseStudy: "shiuli",
        preview: {
          image: shiuli,
          alt: "Shiuli banner with its Bengali logo and a Kolkata skyline",
        },
      },
      { repo: "Akkhor", caseStudy: "akkhor" },
      {
        repo: "Planzo",
        description:
          "A developer workspace with an AI chat, inline editor, and project knowledge map.",
        preview: {
          image: planzo,
          alt: "Planzo workspace with its chat and project knowledge map",
        },
      },
      { repo: "Stock-Wise", caseStudy: "stock-wise" },
      {
        repo: "ECG-analysis",
        title: "CardioScan AI",
        caseStudy: "cardioscan-ai",
      },
      {
        repo: "MultilingualMandi",
        title: "Multilingual Mandi",
        description:
          "A multilingual progressive web app for checking produce prices at local markets.",
        preview: {
          image: mandi,
          alt: "Multilingual Mandi’s desktop price checker",
        },
      },
      {
        repo: "CareerFlow",
        description:
          "A career platform with a React interface, FastAPI backend, and AI analysis services.",
      },
      {
        repo: "JobSense",
        description:
          "A PyTorch Transformer that generates job roles and predicts salary ranges.",
      },
      {
        repo: "KOLKATA-CCU",
        title: "Kolkata CCU",
        description: "A digital guide to Kolkata.",
      },
      {
        repo: "Ats-Score-Checker",
        title: "ATS Score Checker",
        description:
          "A Streamlit tool for reviewing and improving résumés for applicant tracking systems.",
      },
      {
        repo: "MoodSense",
        description:
          "A music recommender that uses facial emotion detection to suggest tracks.",
      },
      {
        repo: "-Mini-Copilot-HR-Coding-Assistant",
        title: "Mini Copilot",
        description:
          "A Streamlit assistant for HR questions and Python coding help.",
      },
      {
        repo: "disaster_management",
        title: "Disaster Management",
        description:
          "A Python web app for estimating and visualizing earthquake and fire risk.",
      },
      {
        repo: "IoT-Driven-Battery-Health-Monitoring-Framework-for-ICE-Two-Wheelers",
        title: "IoT Battery Health Monitoring",
        description:
          "An Arduino and ESP8266 framework for monitoring 12 V batteries in two-wheelers.",
      },
      {
        repo: "AI_based_unsupervised_clustering_of_deep_sea_eDNA",
        title: "Deep Sea eDNA Clustering",
        description:
          "A notebook exploring unsupervised clustering of deep sea environmental DNA data.",
      },
      { repo: "Movie-recommendation", title: "Movie Recommendation" },
      {
        repo: "SpotifyToYoutubeMusic",
        title: "Spotify to YouTube Music",
        description:
          "A Python app that transfers Spotify playlists to YouTube Music.",
      },
      { repo: "youtube-downloader", title: "YouTube Downloader" },
      { repo: "NexVult" },
      {
        repo: "Pixdevs",
        title: "Pixdevs",
        description: "A website for Pixdevs.",
      },
      {
        repo: "InfinitUs2.0",
        title: "InfinitUs 2.0",
        description: "A Next.js project initialized with Firebase Studio.",
      },
      {
        repo: "studio",
        title: "Studio",
        description: "A Next.js project initialized with Firebase Studio.",
      },
    ],
  },
  {
    id: "portfolio-repositories",
    title: "Portfolios and supporting repositories",
    projects: [
      {
        repo: "bento_portfolio",
        title: "Astro Bento Portfolio",
        description: "The source code for this portfolio.",
      },
      { repo: "portfolio", title: "Portfolio" },
      { repo: "Portfolio_new", title: "Portfolio New" },
      {
        repo: "portfolio_updated",
        title: "Portfolio Updated",
        description: "A Vue portfolio for AI and full-stack projects.",
      },
      { repo: "my_portfolio.github.io", title: "My Portfolio on GitHub Pages" },
      { repo: "rono-007.github.io", title: "Personal GitHub Pages site" },
      {
        repo: "shiuli_assests",
        title: "Shiuli Assets",
        description: "An asset repository for Shiuli.",
      },
    ],
  },
  {
    id: "forks",
    title: "Forks",
    projects: [
      {
        repo: "9router",
        title: "9Router",
        description: "An AI model routing tool.",
      },
      {
        repo: "new_portfolio",
        title: "New Portfolio",
        description: "A fork of Ebraheem Alhetari’s portfolio.",
      },
      {
        repo: "swot",
        title: "SWOT",
        description: "A database of academic email domains.",
      },
      { repo: "TBCPL" },
      {
        repo: "TMDB-Embed-API",
        title: "TMDB Embed API",
        description: "A media metadata and embed API.",
      },
    ],
  },
];

export const projectRepoUrl = (repo: string) => `${SITE.links.github}/${repo}`;
