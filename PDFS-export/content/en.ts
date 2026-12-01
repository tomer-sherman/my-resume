/**
 * English PDF wording, condensed from src/data/resume.data.ts.
 * Only wording lives here: project names, stacks, links, phone, email, profile URLs and dates are read from the site data
 * by template.ts. Ids must match the site's project / timeline entry ids.
 */
import type { PdfCopy } from '../template.ts';

export const en: PdfCopy = {
    lang: 'en',
    dir: 'ltr',
    documentTitle: 'Tomer Sherman – Resume',
    name: 'Tomer Sherman',
    headline: 'Full Stack Developer',
    location: 'Rehovot, Israel',
    present: 'Present',
    monthStyle: 'short',

    headings: {
        summary: 'Summary',
        skills: 'Skills',
        projects: 'Projects',
        education: 'Education',
        military: 'Military Service',
    },

    summary:
        'Full Stack developer (React, TypeScript, Node.js, MongoDB, MySQL) and John Bryce graduate. Builds layered REST APIs and wires AI into them as agents and MCP tools. Former IDF combat officer.',

    skills: [
        { label: 'Frontend', items: ['React', 'TypeScript', 'Redux', 'JavaScript', 'HTML', 'CSS'] },
        { label: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'Zod', 'JWT', 'Python', 'FastAPI'] },
        { label: 'Database', items: ['MongoDB', 'Mongoose', 'MySQL', 'SQLAlchemy'] },
        { label: 'AI', items: ['AI Agents', 'MCP', 'RAG', 'OpenAI API', 'LangChain', 'Claude Code'] },
        { label: 'Tools', items: ['Docker', 'Git', 'GitHub', 'Firebase', 'Vercel'] },
    ],

    languages: { label: 'Languages', items: ['Hebrew (fluent)', 'English (high level)', 'Russian (basic)'] },

    linkLabels: { Live: 'Live', Code: 'GitHub', npm: 'npm' },

    projects: [
        {
            id: 'vacation-tracker',
            description: 'Full Stack vacation app with user/admin roles and AI recommendations per destination',
            bullets: [
                'Role-based auth (user/admin) with chained Express middlewares; vacation CRUD routes are admin-only',
                'Built an MCP server that exposes DB queries as tools, so the AI returns structured JSON recommendations per destination',
            ],
        },
        {
            id: 'crypto-tracker',
            description: 'Live crypto price tracker with smart caching and AI buy recommendations',
            bullets: [
                'Hit 429 rate-limit errors, read the CoinGecko docs and found the endpoint only refreshes every few minutes; redesigned fetching to 2 calls at boot, 1 poll/min, zero calls on user interaction',
                'Added an AI buy recommendation per coin through a Node/Express endpoint, so the API key stays on the server',
            ],
        },
        {
            id: 'bax',
            description: "AI Chrome extension that reads the page you're on and answers questions about it",
            bullets: [
                'Cheerio scraper strips scripts, nav, ads and cookie banners and turns the page into numbered markdown lines',
                'Hand-wrote the agent loop (no createAgent) with two tools, skim_page and read_lines: it skims first, then reads only the lines it needs',
            ],
        },
        {
            id: 'macro-tracker',
            description: 'Personal nutrition tracker (in progress): AI meal logging, macros and intake stats',
            bullets: [
                'AI estimates use only foods in my own nutrition DB; a food not found is reported as missing, not guessed',
            ],
        },
    ],

    education: [
        {
            id: 'john-bryce',
            title: 'Full Stack & AI Development Track',
            org: 'John Bryce Academy',
            bullets: [
                'Intensive full-stack program integrated with AI: RAG pipelines, MCP servers, AI agents, OpenAI API',
                'Python REST API exam (FastAPI, SQLAlchemy, MySQL)',
            ],
        },
    ],

    military: [
        {
            id: 'idf-officer',
            title: 'Field Intelligence Combat Officer & Operations Officer',
            org: 'Israel Defense Forces (IDF)',
            bullets: [
                'Led a 12-soldier combat intelligence team in the field: planning, real-time decisions and accurate operational reports',
                'Ran an operations room of about 6 soldiers: multi-channel communication and task tracking',
            ],
        },
    ],
};
