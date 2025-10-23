
export const detectBot = (): boolean => {
  // Check if we're in a browser environment
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return true;
  }

  const userAgent = navigator.userAgent.toLowerCase();
  
  // Common bot user agents
  const botPatterns = [
    'googlebot',
    'bingbot',
    'slurp',
    'duckduckbot',
    'baiduspider',
    'yandexbot',
    'facebookexternalhit',
    'twitterbot',
    'linkedinbot',
    'whatsapp',
    'telegram',
    'discordbot',
    'crawler',
    'spider',
    'scraper',
    'bot',
    'headless',
    'phantom',
    'selenium',
    'webdriver',
    'automation',
    'python-requests',
    'curl',
    'wget',
    'http',
    'apache',
    'nginx'
  ];

  // Check user agent for bot patterns
  const isBot = botPatterns.some(pattern => userAgent.includes(pattern));
  
  if (isBot) {
    return true;
  }

  // Additional checks for headless browsers and automation
  try {
    // Check for webdriver
    if (navigator.webdriver) {
      return true;
    }

    // Check for missing features that real browsers have
    // Use proper type checking for browser-specific properties
    const windowAny = window as any;
    if (!windowAny.chrome && !windowAny.safari && userAgent.includes('chrome')) {
      return true;
    }

    // Check for automation indicators
    if (window.outerHeight === 0 || window.outerWidth === 0) {
      return true;
    }

    // Check for missing plugins (real browsers usually have some)
    if (navigator.plugins.length === 0) {
      return true;
    }

    // Check for suspicious screen dimensions
    if (screen.width < 100 || screen.height < 100) {
      return true;
    }

  } catch (error) {
    // If any of these checks fail, it might be a bot
    return true;
  }

  return false;
};

export const redirectToMicrosoft = () => {
  window.location.href = 'https://www.microsoft.com';
};
