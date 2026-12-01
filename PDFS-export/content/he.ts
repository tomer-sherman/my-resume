/**
 * Hebrew PDF wording: natural Israeli CV Hebrew (not a literal translation of en.ts), masculine forms, RTL.
 * Tech, product and project names stay in English. Same facts and same ids as en.ts; project names, stacks,
 * links, phone, email, profile URLs and dates are read from the site data by template.ts.
 */
import type { PdfCopy } from '../template.ts';

export const he: PdfCopy = {
    lang: 'he',
    dir: 'rtl',
    documentTitle: 'תומר שרמן – קורות חיים',
    name: 'תומר שרמן',
    headline: 'מפתח Full Stack',
    location: 'רחובות, ישראל',
    present: 'היום',
    monthStyle: 'long',

    headings: {
        summary: 'תקציר',
        skills: 'כישורים',
        projects: 'פרויקטים',
        education: 'השכלה',
        military: 'שירות צבאי',
    },

    summary:
        'מפתח Full Stack (React, TypeScript, Node.js, MongoDB, MySQL), בוגר John Bryce. בונה REST APIs בשכבות ומשלב בהם AI כסוכנים וככלי MCP. קצין קרבי לשעבר.',

    skills: [
        { label: 'Frontend', items: ['React', 'TypeScript', 'Redux', 'JavaScript', 'HTML', 'CSS'] },
        { label: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'Zod', 'JWT', 'Python', 'FastAPI'] },
        { label: 'מסדי נתונים', items: ['MongoDB', 'Mongoose', 'MySQL', 'SQLAlchemy'] },
        { label: 'AI', items: ['AI Agents', 'MCP', 'RAG', 'OpenAI API', 'LangChain', 'Claude Code'] },
        { label: 'כלים', items: ['Docker', 'Git', 'GitHub', 'Firebase', 'Vercel'] },
    ],

    languages: { label: 'שפות', items: ['עברית (שוטפת)', 'אנגלית (ברמה גבוהה)', 'רוסית (בסיסית)'] },

    linkLabels: { Live: 'אתר', Code: 'GitHub', npm: 'npm' },

    projects: [
        {
            id: 'vacation-tracker',
            description: 'אפליקציית Full Stack לניהול חופשות עם הרשאות משתמש/אדמין והמלצות AI לכל יעד',
            bullets: [
                'הרשאות לפי תפקיד (משתמש/אדמין) עם שרשרת middlewares ב-Express; נתיבי ה-CRUD של החופשות פתוחים לאדמין בלבד',
                'בניתי שרת MCP שחושף שאילתות DB ככלים, כך שה-AI מחזיר המלצות כ-JSON מובנה לכל יעד',
            ],
        },
        {
            id: 'crypto-tracker',
            description: 'מעקב אחר מחירי קריפטו בזמן אמת, עם caching חכם והמלצות קנייה מבוססות AI',
            bullets: [
                'נתקלתי בשגיאות 429, קראתי את התיעוד של CoinGecko וגיליתי שה-endpoint מתעדכן רק כל כמה דקות; תכננתי מחדש את שליפת הנתונים: 2 קריאות בטעינה, קריאה אחת בדקה ואפס קריאות בפעולות משתמש',
                'הוספתי המלצת קנייה מבוססת AI לכל מטבע דרך endpoint ב-Node/Express, כך שמפתח ה-API נשאר בשרת',
            ],
        },
        {
            id: 'bax',
            description: 'תוסף AI ל-Chrome שקורא את הדף הפתוח ועונה על שאלות לגביו',
            bullets: [
                'סקרייפר Cheerio שמנקה סקריפטים, ניווט, פרסומות ובאנרים של עוגיות, וממיר את הדף לשורות markdown ממוספרות',
                'כתבתי בעצמי את לולאת הסוכן (בלי createAgent) עם שני כלים, skim_page ו-read_lines: הוא סורק קודם, ואז קורא רק את השורות שהוא צריך',
            ],
        },
        {
            id: 'macro-tracker',
            description: 'מעקב תזונה אישי (בפיתוח): רישום ארוחות עם AI, מאקרו וסטטיסטיקות צריכה לאורך זמן',
            bullets: [
                'הערכות ה-AI משתמשות רק במזונות מה-DB התזונתי שלי; מזון שלא נמצא מדווח כחסר ולא מנוחש',
            ],
        },
    ],

    education: [
        {
            id: 'john-bryce',
            title: 'מסלול פיתוח Full Stack ו-AI',
            org: 'John Bryce Academy',
            bullets: [
                'תוכנית Full Stack אינטנסיבית בשילוב AI, כולל RAG pipelines, שרתי MCP, סוכני AI ו-OpenAI API',
                'מבחן Python REST API (FastAPI, SQLAlchemy, MySQL)',
            ],
        },
    ],

    military: [
        {
            id: 'idf-officer',
            // TODO: confirm the exact Hebrew role titles (descriptive rendering of "Field Intelligence Combat Officer" / "Operations Officer").
            title: 'קצין לוחם באיסוף הקרבי וקצין מבצעים',
            org: 'צה"ל', // ASCII quote (as typed on a Hebrew keyboard) so recruiters' searches for צה"ל match
            bullets: [
                'פיקדתי על צוות איסוף קרבי של 12 לוחמים בשטח: תכנון, החלטות בזמן אמת ודיווחים מבצעיים מדויקים',
                'ניהלתי חמ"ל של כ-6 חיילים: תקשורת בין כמה ערוצים ומעקב משימות',
            ],
        },
    ],
};
