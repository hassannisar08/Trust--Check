
import type {
  EmailFinding,
  EmailScanResult,
} from './types';

const SCAM_PATTERNS = [
  {
    pattern: /\b(won a prize|you have won|lottery winner|claim your prize|free reward)\b/i,
    title: 'Fake Prize or Reward',
    description: 'Email contains suspicious prize or reward claims.',
    severity: 'warning' as const,
    score: 25,
  },
  {
    pattern: /\b(account suspended|account blocked|account will be closed|unusual activity|verify your account immediately)\b/i,
    title: 'Account Threat',
    description: 'Email uses account warnings to create urgency.',
    severity: 'danger' as const,
    score: 25,
  },
  {
    pattern: /\b(send password|share your password|confirm your password|enter your password)\b/i,
    title: 'Password Request',
    description: 'Email appears to request sensitive login information.',
    severity: 'danger' as const,
    score: 30,
  },
  {
    pattern: /\b(otp|one.time password|verification code|security code)\b/i,
    title: 'Verification Code Mention',
    description: 'Email mentions a verification code. Never share OTPs with anyone.',
    severity: 'warning' as const,
    score: 15,
  },
  {
    pattern: /\b(send money|wire transfer|payment required|pay immediately|bank details)\b/i,
    title: 'Suspicious Payment Request',
    description: 'Email contains suspicious payment-related language.',
    severity: 'danger' as const,
    score: 25,
  },
  {
    pattern: /\b(act now|urgent action|required immediately|within 24 hours|limited time)\b/i,
    title: 'Urgent Language',
    description: 'Email pressures the recipient to act quickly.',
    severity: 'warning' as const,
    score: 15,
  },
  {
    pattern: /\b(click here|open attachment|download immediately)\b/i,
    title: 'Suspicious Action Request',
    description: 'Email encourages clicking or downloading something.',
    severity: 'warning' as const,
    score: 10,
  },
];

const URL_PATTERN = /(?:https?:\/\/|www\.)[^\s<>"']+/gi;

const SHORTENED_DOMAINS = [
  'bit.ly',
  'tinyurl.com',
  't.co',
  'is.gd',
  'cutt.ly',
  'rb.gy',
];

function getDomain(link: string): string {
  try {
    const normalized = link.startsWith('www.')
      ? `https://${link}`
      : link;

    return new URL(normalized).hostname.toLowerCase();
  } catch {
    return '';
  }
}

export function scanEmail(email: string): EmailScanResult {
  const text = email.trim();

  if (!text) {
    throw new Error('Please paste an email message first.');
  }

  const findings: EmailFinding[] = [];
  let riskScore = 0;

  for (const item of SCAM_PATTERNS) {
    if (item.pattern.test(text)) {
      riskScore += item.score;

      findings.push({
        title: item.title,
        description: item.description,
        severity: item.severity,
      });
    }
  }

  const links = text.match(URL_PATTERN) || [];

  if (links.length > 0) {
    riskScore += 15;

    findings.push({
      title: 'Email Contains Links',
      description: 'Check links carefully before opening them.',
      severity: 'warning',
    });
  }

  const hasShortenedLink = links.some(link => {
    const domain = getDomain(link);

    return SHORTENED_DOMAINS.some(
      shortDomain =>
        domain === shortDomain ||
        domain.endsWith(`.${shortDomain}`),
    );
  });

  if (hasShortenedLink) {
    riskScore += 20;

    findings.push({
      title: 'Shortened URL Detected',
      description: 'Shortened links hide their final destination.',
      severity: 'danger',
    });
  }

  riskScore = Math.min(riskScore, 100);

  let riskLevel: EmailScanResult['riskLevel'];

  if (riskScore >= 60) {
    riskLevel = 'High';
  } else if (riskScore >= 30) {
    riskLevel = 'Medium';
  } else {
    riskLevel = 'Low';
  }

  if (findings.length === 0) {
    findings.push({
      title: 'No Known Scam Indicators Found',
      description: 'No configured suspicious patterns were detected.',
      severity: 'info',
    });
  }

  let recommendation: string;

  if (riskLevel === 'High') {
    recommendation =
      'This email contains multiple suspicious indicators. Do not click links, download attachments, send money, or share personal information. Verify the sender through an official channel.';
  } else if (riskLevel === 'Medium') {
    recommendation =
      'This email contains some suspicious indicators. Check the sender address and verify all links before taking any action.';
  } else {
    recommendation =
      'No major configured scam indicators were detected. Still verify the sender and avoid sharing sensitive information.';
  }

  return {
    riskScore,
    riskLevel,
    findings,
    recommendation,
  };
}
