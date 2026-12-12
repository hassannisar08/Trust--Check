
import type {
  PasswordScanResult,
  PasswordFinding,
} from './types';

const COMMON_PASSWORDS = [
  'password',
  'password123',
  '123456',
  '12345678',
  '123456789',
  'qwerty',
  'admin',
  'admin123',
  'letmein',
  'iloveyou',
];

export function scanPassword(
  password: string,
): PasswordScanResult {
  const findings: PasswordFinding[] = [];

  const checks = {
    length: password.length >= 12,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  findings.push({
    title: 'Password Length',
    description: 'Use at least 12 characters.',
    passed: checks.length,
  });

  findings.push({
    title: 'Uppercase Letters',
    description: 'Contains uppercase letters (A-Z).',
    passed: checks.uppercase,
  });

  findings.push({
    title: 'Lowercase Letters',
    description: 'Contains lowercase letters (a-z).',
    passed: checks.lowercase,
  });

  findings.push({
    title: 'Numbers',
    description: 'Contains numbers (0-9).',
    passed: checks.number,
  });

  findings.push({
    title: 'Special Characters',
    description: 'Contains symbols such as @, #, or !.',
    passed: checks.special,
  });

  const normalized = password.toLowerCase();
  const isCommon = COMMON_PASSWORDS.includes(normalized);

  findings.push({
    title: 'Common Password Check',
    description: 'Avoid commonly used passwords.',
    passed: !isCommon,
  });

  let score = 0;

  if (checks.length) score += 25;
  if (checks.uppercase) score += 15;
  if (checks.lowercase) score += 15;
  if (checks.number) score += 15;
  if (checks.special) score += 15;
  if (!isCommon) score += 15;

  if (isCommon) {
    score = Math.min(score, 25);
  }

  let strength: PasswordScanResult['strength'];

  if (score < 40) {
    strength = 'Weak';
  } else if (score < 75) {
    strength = 'Medium';
  } else {
    strength = 'Strong';
  }

  let recommendation = '';

  if (strength === 'Weak') {
    recommendation =
      'Your password needs improvement. Use a longer and less predictable password.';
  } else if (strength === 'Medium') {
    recommendation =
      'Your password has some good features. Improve the missing security checks.';
  } else {
    recommendation =
      'Your password meets these basic checks. Consider using a unique passphrase and a password manager.';
  }

  return {
    score,
    strength,
    findings,
    recommendation,
  };
}
