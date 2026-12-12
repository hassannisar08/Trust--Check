
import type {
  RiskLevel,
  UrlFinding,
  UrlScanResult,
} from './types';

const SHORTENED_DOMAINS = [
  'bit.ly',
  'tinyurl.com',
  't.co',
  'is.gd',
  'cutt.ly',
  'shorturl.at',
  'rb.gy',
];

const SUSPICIOUS_KEYWORDS = [
  'login',
  'verify',
  'verification',
  'password',
  'account',
  'secure',
  'update',
  'free',
  'prize',
  'winner',
  'claim',
  'banking',
  'wallet',
];

function normalizeUrl(input: string): URL | null {
  try {
    const value = input.trim();

    if (!value) {
      return null;
    }

    const withProtocol = /^https?:\/\//i.test(value)
      ? value
      : `https://${value}`;

    return new URL(withProtocol);
  } catch {
    return null;
  }
}

function isIpAddress(hostname: string): boolean {
  const parts = hostname.split('.');

  if (parts.length !== 4) {
    return false;
  }

  return parts.every((part) => {
    if (!/^\d+$/.test(part)) {
      return false;
    }

    const number = Number(part);
    return number >= 0 && number <= 255;
  });
}

function getRiskLevel(score: number): RiskLevel {
  if (score >= 60) {
    return 'High';
  }

  if (score >= 30) {
    return 'Medium';
  }

  return 'Low';
}

export function scanUrl(input: string): UrlScanResult {
  const parsedUrl = normalizeUrl(input);

  if (!parsedUrl) {
    throw new Error('Please enter a valid website URL.');
  }

  if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
    throw new Error('Only HTTP and HTTPS website URLs are supported.');
  }

  const findings: UrlFinding[] = [];
  let score = 0;

  const hostname = parsedUrl.hostname.toLowerCase();
  const fullUrl = input.trim().toLowerCase();

  // Check 1: HTTPS
  if (parsedUrl.protocol === 'http:') {
    score += 20;

    findings.push({
      title: 'Insecure HTTP connection',
      description:
        'This website uses HTTP instead of HTTPS. Data may not be encrypted in transit.',
      severity: 'warning',
    });
  } else {
    findings.push({
      title: 'HTTPS connection detected',
      description:
        'The URL uses HTTPS. This protects data in transit but does not guarantee that the website is trustworthy.',
      severity: 'info',
    });
  }

  // Check 2: IP address
  if (isIpAddress(hostname)) {
    score += 25;

    findings.push({
      title: 'IP address used as hostname',
      description:
        'The website uses a direct IP address instead of a normal domain name.',
      severity: 'warning',
    });
  }

  // Check 3: URL shortener
  if (SHORTENED_DOMAINS.includes(hostname)) {
    score += 25;

    findings.push({
      title: 'URL shortener detected',
      description:
        'Shortened links hide their final destination. Verify the destination before opening.',
      severity: 'warning',
    });
  }

  // Check 4: Suspicious keywords
  const matchedKeywords = SUSPICIOUS_KEYWORDS.filter((keyword) =>
    fullUrl.includes(keyword),
  );

  if (matchedKeywords.length > 0) {
    score += Math.min(matchedKeywords.length * 10, 30);

    findings.push({
      title: 'Suspicious keywords detected',
      description:
        `The URL contains these words: ${matchedKeywords.join(', ')}.`,
      severity: 'warning',
    });
  }

  // Check 5: Unusual hostname structure
  if (hostname.length > 50 || hostname.split('.').length > 4) {
    score += 15;

    findings.push({
      title: 'Unusual domain structure',
      description:
        'The hostname is unusually long or contains many subdomains.',
      severity: 'warning',
    });
  }

  // Check 6: @ symbol
  if (parsedUrl.username || parsedUrl.password || fullUrl.includes('@')) {
    score += 20;

    findings.push({
      title: 'Potential URL deception',
      description:
        'The URL contains an @ symbol or embedded credentials, which can be used to disguise a destination.',
      severity: 'danger',
    });
  }

  // Keep score between 0 and 100
  score = Math.min(score, 100);

  if (findings.length === 1) {
    findings.push({
      title: 'No other configured warning indicators found',
      description:
        'The local checks did not identify additional warning patterns. This is not proof that the website is safe.',
      severity: 'info',
    });
  }

  const riskLevel = getRiskLevel(score);

  let recommendation: string;

  if (riskLevel === 'High') {
    recommendation =
      'Avoid opening this link or entering personal information until you independently verify its destination.';
  } else if (riskLevel === 'Medium') {
    recommendation =
      'Be cautious. Verify the domain through an official source before using this website.';
  } else {
    recommendation =
      'No major configured warning indicators were found. Still verify the website before sharing sensitive information.';
  }

  return {
    url: parsedUrl.toString(),
    riskScore: score,
    riskLevel,
    findings,
    recommendation,
  };
}
