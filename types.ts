
export type RiskLevel = 'Low' | 'Medium' | 'High';

export type UrlFinding = {
  title: string;
  description: string;
  severity: 'info' | 'warning' | 'danger';
};

export type UrlScanResult = {
  url: string;
  riskScore: number;
  riskLevel: RiskLevel;
  findings: UrlFinding[];
  recommendation: string;
};
