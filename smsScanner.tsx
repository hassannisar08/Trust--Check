
import type {
  SmsScanResult,
  SmsFinding,
  SmsRiskLevel,
} from './types';

const SCAM_PATTERNS = [
  {
    title: 'Prize or Lottery Claim',
    description: 'Message contains prize or lottery-related language.',
    pattern: /\b(prize|lottery|won|winner|reward|jackpot|claim your reward)\b/i,
    score: 25,
  },
  {
    title: 'Urgent Account Warning',
    description: 'Message uses urgent account verification language.',
    pattern: /\b(urgent|immediately|account suspended|account blocked|verify your account|limited time)\b/i,
    score: 20,
  },
  {
    title: 'Suspicious Payment Request',
    description: 'Message requests money or payment through suspicious language.',
    pattern: /\b(send money|transfer money|pay now|payment required|processing fee|bank transfer)\b/i,
    score: 25,
  },
  {
    title: 'OTP or PIN Request',
    description: 'Message appears to request a confidential OTP or PIN.',
    pattern: /\b(share your otp|send otp|provide otp|share pin|send pin|tell us your code)\b/i,
    score: 30,
  },
  {
    title: 'Threatening Language',
    description: 'Message uses threatening or fear-based language.',
    pattern: /\b(account will be closed|legal action|police case|arrest warrant|penalty|fine immediately)\b/i,
    score: 20,
  },
];

const URL_PATTERN = /(?:https?:\/\/|www\.)[^\s]+/gi;

const SHORTENED_DOMAINS = [
  'bit.ly',
  'tinyurl.com',
  't.co',
  'is.gd',
  'cutt.ly',
  'rb.gy',
];

export function scanSms(message: string): SmsScanResult {
  const input = message.trim();

  if (!input) {
    throw new Error('Please enter an SMS message.');
  }

  const findings: SmsFinding[] = [];
  let score = 0;

  for (const item of SCAM_PATTERNS) {
    if (item.pattern.test(input)) {
      score += item.score;

      findings.push({
        title: item.title,
        description: item.description,
        severity: 'danger',
      });
    }
  }

  const links = input.match(URL_PATTERN) || [];

  if (links.length > 0) {
    findings.push({
      title: 'Message Contains a Link',
      description: 'Avoid opening unexpected links in SMS messages.',
      severity: 'warning',
    });

    score += 15;

    for (const link of links) {
      try {
        const hostname = new URL(
          link.startsWith('www.') ? `https://${link}` : link,
        ).hostname.toLowerCase();

        if (SHORTENED_DOMAINS.includes(hostname)) {
          score += 15;

          findings.push({
            title: 'Shortened URL Detected',
            description: 'The actual destination of this shortened link is hidden.',
            severity: 'danger',
          });

          break;
        }
      } catch {
        // Invalid links are not treated as confirmed malicious.
      }
    }
  }

  const phonePattern = /\b(?:\+?\d[\d\s-]{8,}\d)\b/;

  if (phonePattern.test(input)) {
    findings.push({
      title: 'Phone Number Found',
      description: 'Verify the sender independently before responding.',
      severity: 'info',
    });
  }

  score = Math.min(score, 100);

  let riskLevel: SmsRiskLevel;

  if (score >= 60) {
    riskLevel = 'High';
  } else if (score >= 30) {
    riskLevel = 'Medium';
  } else {
    riskLevel = 'Low';
  }

  if (findings.length === 0) {
    findings.push({
      title: 'No Known Scam Indicators Found',
      description: 'The message did not match the basic suspicious patterns checked.',
      severity: 'info',
    });
  }

  let recommendation = '';

  if (riskLevel === 'High') {
    recommendation =
      'This message contains multiple suspicious indicators. Do not click links, share OTPs, or send money. Verify the sender through an official channel.';
  } else if (riskLevel === 'Medium') {
    recommendation =
      'Be cautious with this message. Check the sender and verify any requests independently before taking action.';
  } else {
    recommendation =
      'No major suspicious indicators were detected by this basic scanner. This does not guarantee that the message is genuine.';
  }

  return {
    message: input,
    riskScore: score,
    riskLevel,
    findings,
    recommendation,
  };
}
