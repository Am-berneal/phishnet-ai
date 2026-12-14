export type Verdict = 'dangerous' | 'suspicious' | 'safe';

export interface ScanRecord {
  id: string;
  subject: string;
  sender: string;
  verdict: Verdict;
  time: string;
  domainAge?: string;
  agentsFailed: Array<'sender' | 'url' | 'content'>;
  status: string;
  confidence?: number;
  agentsAgreed?: string;
}

export const queue: ScanRecord[] = [
  {
    id: 'pn-4821',
    subject: 'Urgent: Verify your workspace credentials',
    sender: 'support@micros0ft-auth.com',
    verdict: 'dangerous',
    time: '10:42 AM',
    domainAge: '3d',
    agentsFailed: ['sender', 'content'],
    status: 'Auto-remediated',
    confidence: 97,
    agentsAgreed: '3/3 agents agreed',
  },
  {
    id: 'pn-4820',
    subject: 'Invoice #INV-9042 Overdue Notice',
    sender: 'billing@quickb00ks-pay.net',
    verdict: 'suspicious',
    time: '9:54 AM',
    domainAge: '11d',
    agentsFailed: ['url'],
    status: 'Archived',
    confidence: 81,
    agentsAgreed: '1/3 agents agreed',
  },
  {
    id: 'pn-4819',
    subject: 'Shared file: Salary_Adjustments_2026.pdf',
    sender: 'drive-share@docs-preview.co',
    verdict: 'dangerous',
    time: '9:31 AM',
    domainAge: '2d',
    agentsFailed: ['sender', 'url', 'content'],
    status: 'Auto-blocked',
    confidence: 99,
    agentsAgreed: '3/3 agents agreed',
  },
  {
    id: 'pn-4818',
    subject: 'Q4 Security Compliance Training',
    sender: 'hr-portal@acme-corp.io',
    verdict: 'safe',
    time: '9:18 AM',
    domainAge: '8y',
    agentsFailed: [],
    status: 'Marked Safe',
    confidence: 3,
    agentsAgreed: '0/3 agents agreed',
  },
  {
    id: 'pn-4817',
    subject: 'New SSH key added to your account',
    sender: 'noreply@github.com',
    verdict: 'safe',
    time: 'Yesterday',
    domainAge: '18y',
    agentsFailed: [],
    status: 'Marked Safe',
    confidence: 2,
    agentsAgreed: '0/3 agents agreed',
  },
];

export const historyRows: ScanRecord[] = [
  { id: '1', subject: 'Urgent: Verify your workspace credentials', sender: 'support@micros0ft-auth.com', verdict: 'dangerous', time: '10:42 AM', domainAge: '3d', agentsFailed: ['sender', 'url', 'content'], status: 'Auto-remediated' },
  { id: '2', subject: 'Invoice #INV-9042 Overdue Notice', sender: 'billing@quickb00ks-pay.net', verdict: 'suspicious', time: '9:54 AM', domainAge: '11d', agentsFailed: ['url'], status: 'Archived' },
  { id: '3', subject: 'Shared file: Salary_Adjustments_2026.pdf', sender: 'drive-share@docs-preview.co', verdict: 'dangerous', time: '9:31 AM', domainAge: '2d', agentsFailed: ['sender', 'url', 'content'], status: 'Blocked' },
  { id: '4', subject: 'Q4 Security Compliance Training', sender: 'hr-portal@acme-corp.io', verdict: 'safe', time: '9:18 AM', domainAge: '8y', agentsFailed: [], status: 'Marked Safe' },
  { id: '5', subject: 'Action Required: Update Direct Deposit', sender: 'payroll@workday-hr-portal.org', verdict: 'dangerous', time: '8:17 AM', domainAge: '5d', agentsFailed: ['sender', 'url'], status: 'Auto-remediated' },
  { id: '6', subject: 'New SSH key added to your account', sender: 'noreply@github.com', verdict: 'safe', time: 'Yesterday', domainAge: '18y', agentsFailed: [], status: 'Marked Safe' },
  { id: '7', subject: 'DocuSign: NDA Signature Expiring Today', sender: 'sign@docusign-verify.info', verdict: 'suspicious', time: 'Yesterday', domainAge: '14d', agentsFailed: ['url', 'content'], status: 'Archived' },
  { id: '8', subject: 'MFA Reset Request — Confirm Within 1 Hour', sender: 'security@okta-sso-help.com', verdict: 'dangerous', time: 'Dec 12', domainAge: '1d', agentsFailed: ['sender', 'url', 'content'], status: 'Auto-remediated' },
  { id: '9', subject: 'Weekly Engineering Digest #48', sender: 'digest@linear.app', verdict: 'safe', time: 'Dec 12', domainAge: '7y', agentsFailed: [], status: 'Marked Safe' },
  { id: '10', subject: 'Unusual Sign-in from Frankfurt, DE', sender: 'alerts@aws-cloudguard.net', verdict: 'suspicious', time: 'Dec 11', domainAge: '19d', agentsFailed: ['sender'], status: 'Blocked' },
  { id: '11', subject: 'Stripe Payout #PO-88312 Completed', sender: 'notifications@stripe.com', verdict: 'safe', time: 'Dec 11', domainAge: '16y', agentsFailed: [], status: 'Marked Safe' },
  { id: '12', subject: 'Wire Transfer Approval Needed (CEO)', sender: 'exec@acme-corp-mail.com', verdict: 'dangerous', time: 'Dec 10', domainAge: '4d', agentsFailed: ['sender', 'content'], status: 'Blocked' },
  { id: '13', subject: 'Figma: Design System Review Comments', sender: 'no-reply@figma.com', verdict: 'safe', time: 'Dec 10', domainAge: '14y', agentsFailed: [], status: 'Marked Safe' },
  { id: '14', subject: 'FedEx Delivery Exception #FX-4491', sender: 'tracking@fedex-parcel-alert.com', verdict: 'suspicious', time: 'Dec 9', domainAge: '8d', agentsFailed: ['url'], status: 'Archived' },
  { id: '15', subject: 'Google Workspace Storage Quota Exceeded', sender: 'admin@g00gle-drive-quota.com', verdict: 'dangerous', time: 'Dec 8', domainAge: '2d', agentsFailed: ['sender', 'url', 'content'], status: 'Auto-remediated' },
];

export const auditLog = [
  { time: 'Dec 14 · 10:42:18 AM', action: 'Archived', icon: 'archive', subject: 'Urgent: Verify your workspace credentials', sender: 'support@micros0ft-auth.com', confidence: 97, agreed: '3/3 agents agreed', tone: 'primary' },
  { time: 'Dec 14 · 09:31:04 AM', action: 'Sender Blocked', icon: 'block', subject: 'Shared file: Salary_Adjustments_2026.pdf', sender: 'drive-share@docs-preview.co', confidence: 99, agreed: '3/3 agents agreed', tone: 'dangerous' },
  { time: 'Dec 14 · 08:17:42 AM', action: 'Credential Rotation Flagged', icon: 'key_off', subject: 'Action Required: Update Direct Deposit', sender: 'payroll@workday-hr-portal.org', confidence: 95, agreed: '2/3 agents agreed', tone: 'suspicious' },
  { time: 'Dec 13 · 04:12:09 PM', action: 'Archived', icon: 'archive', subject: 'DocuSign: NDA Signature Expiring Today', sender: 'sign@docusign-verify.info', confidence: 93, agreed: '2/3 agents agreed', tone: 'primary' },
  { time: 'Dec 12 · 06:48:55 PM', action: 'Sender Blocked', icon: 'block', subject: 'MFA Reset Request — Confirm Within 1 Hour', sender: 'security@okta-sso-help.com', confidence: 98, agreed: '3/3 agents agreed', tone: 'dangerous' },
  { time: 'Dec 10 · 02:23:12 PM', action: 'Credential Rotation Flagged', icon: 'key_off', subject: 'Wire Transfer Approval Needed (CEO)', sender: 'exec@acme-corp-mail.com', confidence: 96, agreed: '2/3 agents agreed', tone: 'suspicious' },
  { time: 'Dec 08 · 09:14:47 AM', action: 'Archived', icon: 'archive', subject: 'Google Workspace Storage Quota Exceeded', sender: 'admin@g00gle-drive-quota.com', confidence: 99, agreed: '3/3 agents agreed', tone: 'primary' },
];

export const trendingDomains = [
  { domain: 'micros0ft-auth.com', users: 40, firstSeen: '3 days ago', similarity: 97, brand: 'microsoft.com', trend: 'rising' },
  { domain: 'quickb00ks-pay.net', users: 27, firstSeen: '5 days ago', similarity: 94, brand: 'quickbooks.com', trend: 'rising' },
  { domain: 'okta-sso-help.com', users: 22, firstSeen: '2 days ago', similarity: 92, brand: 'okta.com', trend: 'spike' },
  { domain: 'docusign-verify.info', users: 18, firstSeen: '6 days ago', similarity: 91, brand: 'docusign.com', trend: 'moderate' },
  { domain: 'g00gle-drive-quota.com', users: 15, firstSeen: '4 days ago', similarity: 96, brand: 'google.com', trend: 'taper' },
  { domain: 'workday-hr-portal.org', users: 11, firstSeen: '6 days ago', similarity: 89, brand: 'workday.com', trend: 'flat' },
];

export const weeklyVolume = [
  { day: 'Dec 8', value: 12 },
  { day: 'Dec 9', value: 15 },
  { day: 'Dec 10', value: 14 },
  { day: 'Dec 11', value: 19 },
  { day: 'Dec 12', value: 21 },
  { day: 'Dec 13', value: 28, spike: true },
  { day: 'Dec 14', value: 24 },
];
