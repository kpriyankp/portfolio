export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  details: string;
  technologies: string[];
  category: 'data-analytics' | 'automation' | 'web-development' | 'trading';
  icon: string;
  color: 'cyan' | 'magenta' | 'orange' | 'purple' | 'green';
}

export const projects: Project[] = [
  {
    id: 'stock-analysis',
    title: 'Stock Market Live Data & Option Chain Analysis Tool',
    shortTitle: 'Stock Analysis Tool',
    description: 'Real-time stock market data analysis with option chain visualization',
    details: 'Built a comprehensive stock market analysis tool using Python and Excel integration with Kite Connect API. Features include real-time data streaming, option chain analysis, Greeks calculation, and visual dashboards for trading decisions.',
    technologies: ['Python', 'Excel', 'Kite Connect API', 'Pandas', 'Data Visualization'],
    category: 'trading',
    icon: '📈',
    color: 'cyan',
  },
  {
    id: 'algo-trading',
    title: 'Automated Multi-Trade Stock Algo',
    shortTitle: 'Trading Algorithm',
    description: 'Multi-leg automated trading system with risk management',
    details: 'Developed an automated trading algorithm using Python and Zerodha Kite API. Implements multi-leg order strategies, real-time position tracking, automated risk exits, and comprehensive trade logging for performance analysis.',
    technologies: ['Python', 'Zerodha Kite API', 'Algorithmic Trading', 'Risk Management'],
    category: 'trading',
    icon: '🤖',
    color: 'magenta',
  },
  {
    id: 'hr-dashboard',
    title: 'HR Analytics Dashboard',
    shortTitle: 'HR Dashboard',
    description: 'Interactive Power BI dashboard for HR metrics analysis',
    details: 'Created an interactive HR Analytics Dashboard in Power BI featuring employee demographics, attrition analysis, performance metrics, and predictive insights. Enables HR teams to make data-driven decisions about workforce management.',
    technologies: ['Power BI', 'DAX', 'Data Modeling', 'HR Analytics'],
    category: 'data-analytics',
    icon: '👥',
    color: 'purple',
  },
  {
    id: 'zomato-dashboard',
    title: 'Zomato Sales Dashboard',
    shortTitle: 'Zomato Dashboard',
    description: 'Comprehensive sales analytics for food delivery insights',
    details: 'Built a comprehensive Zomato Sales Dashboard in Power BI analyzing order trends, revenue patterns, customer behavior, and restaurant performance. Includes geographic analysis and time-series forecasting.',
    technologies: ['Power BI', 'SQL', 'Data Visualization', 'Business Intelligence'],
    category: 'data-analytics',
    icon: '🍔',
    color: 'orange',
  },
  {
    id: 'python-excel-api',
    title: 'Python API → Excel Automation Tool',
    shortTitle: 'Excel Automation',
    description: 'Automated API data extraction and Excel reporting',
    details: 'Developed a Python-based automation tool that fetches data from various APIs and automatically formats and updates Excel reports. Includes scheduled execution, error handling, and email notifications for completed reports.',
    technologies: ['Python', 'REST APIs', 'Excel', 'Automation', 'openpyxl'],
    category: 'automation',
    icon: '⚙️',
    color: 'green',
  },
  {
    id: 'web-scraper',
    title: 'Amazon & Flipkart Web Scraper',
    shortTitle: 'E-commerce Scraper',
    description: 'Market data collection from major e-commerce platforms',
    details: 'Built robust web scrapers for Amazon and Flipkart to collect product pricing, reviews, and market data for competitive analysis. Features anti-detection mechanisms, proxy rotation, and structured data export.',
    technologies: ['Python', 'BeautifulSoup', 'Selenium', 'Proxy Management', 'Data Collection'],
    category: 'automation',
    icon: '🕷️',
    color: 'cyan',
  },
  {
    id: 'pim-system',
    title: 'PIM System',
    shortTitle: 'PIM Module',
    description: 'Product Information Management system built with Laravel',
    details: 'Developed a full-featured Product Information Management (PIM) system using PHP Laravel and MySQL. Includes product catalog management, attribute handling, media management, and multi-channel publishing capabilities.',
    technologies: ['PHP', 'Laravel', 'MySQL', 'REST API', 'Product Management'],
    category: 'web-development',
    icon: '📦',
    color: 'magenta',
  },
  {
    id: 'inventory-system',
    title: 'Inventory Management & Forecasting Software',
    shortTitle: 'Inventory System',
    description: 'Smart inventory management with demand forecasting',
    details: 'Built an intelligent inventory management system with demand forecasting capabilities. Features include stock level monitoring, automated reorder suggestions, sales trend analysis, and integration with existing ERP systems.',
    technologies: ['Python', 'SQL', 'Machine Learning', 'Forecasting', 'Inventory Management'],
    category: 'automation',
    icon: '📊',
    color: 'purple',
  },
  {
    id: 'bigquery-integration',
    title: 'BigQuery Data Integration + Python Automation',
    shortTitle: 'BigQuery Pipeline',
    description: 'Automated data pipelines to Google BigQuery',
    details: 'Integrated company datasets with Google BigQuery and built automated data pipelines using Python. Includes ETL processes, data transformation, scheduled jobs, and monitoring dashboards for pipeline health.',
    technologies: ['Google BigQuery', 'Python', 'ETL', 'Google Cloud', 'Data Engineering'],
    category: 'data-analytics',
    icon: '☁️',
    color: 'orange',
  },
];

export const projectCategories = [
  { id: 'all', label: 'All Projects', color: 'cyan' },
  { id: 'data-analytics', label: 'Data Analytics', color: 'purple' },
  { id: 'automation', label: 'Automation', color: 'green' },
  { id: 'web-development', label: 'Web Development', color: 'magenta' },
  { id: 'trading', label: 'Trading Systems', color: 'orange' },
] as const;
