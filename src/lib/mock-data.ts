// ============================================================================
// Strike Engine — Mock Data
// Mock structures match expected API responses per Dashboard-Note.pdf
// ============================================================================

import type {
  ActivityFeedEvent,
  BlastRadiusEntry,
  DashboardMetrics,
  Engagement,
  EngagementDetail,
  EngagementOutcomeBreakdown,
  EvidenceEvent,
  EvidenceEventsByDay,
  EvidencePipelineStatus,
  KillSwitchStatus,
  OTCompliance,
  Playbook,
  PlaybookExecutionCount,
  Report,
  ResourceUtilization,
  SafetyAlert,
  SafetyAuditEntry,
  ScopeComplianceEntry,
  SystemSettings,
  User,
  AppNotification,
  AuditLogEntry,
  CustomPlaybook,
  EngagementComparison,
  EngagementTemplate,
  FAQItem,
  HelpArticle,
  IntegrationConfig,
  LoginSession,
  MitreTacticCoverage,
  NotificationSettings,
  ReleaseNote,
  RiskScore,
  ServiceHealthEntry,
  TimelineEvent,
  UserProfile,
  WalletState,
} from "./types";

// --- Users -----------------------------------------------------------------
export const mockUsers: User[] = [
  {
    id: "u1",
    name: "Aarav Sharma",
    email: "aarav.sharma@cybreach.io",
    role: "Admin",
    lastLogin: "2026-07-15T08:42:00Z",
    status: "Active",
  },
  {
    id: "u2",
    name: "Priya Nair",
    email: "priya.nair@cybreach.io",
    role: "Analyst",
    lastLogin: "2026-07-15T07:15:00Z",
    status: "Active",
  },
  {
    id: "u3",
    name: "Rohan Mehta",
    email: "rohan.mehta@cybreach.io",
    role: "Analyst",
    lastLogin: "2026-07-14T18:30:00Z",
    status: "Active",
  },
  {
    id: "u4",
    name: "Sara Khan",
    email: "sara.khan@cybreach.io",
    role: "Viewer",
    lastLogin: "2026-07-13T12:00:00Z",
    status: "Active",
  },
  {
    id: "u5",
    name: "Vikram Reddy",
    email: "vikram.reddy@cybreach.io",
    role: "Viewer",
    lastLogin: "",
    status: "Invited",
  },
  {
    id: "u6",
    name: "Neha Gupta",
    email: "neha.gupta@cybreach.io",
    role: "Analyst",
    lastLogin: "2026-06-30T09:00:00Z",
    status: "Suspended",
  },
];

// --- Dashboard Metrics -----------------------------------------------------
export const mockDashboardMetrics: DashboardMetrics = {
  totalEngagements: 48,
  activeEngagements: 4,
  todaysEvidenceEvents: 312,
  creditRemaining: 12450,
  verifiedRollbacks: 7,
};

export const mockEvidenceEventsLast5Days: EvidenceEventsByDay[] = [
  { date: "2026-07-11", events: 184 },
  { date: "2026-07-12", events: 221 },
  { date: "2026-07-13", events: 198 },
  { date: "2026-07-14", events: 267 },
  { date: "2026-07-15", events: 312 },
];

export const mockEngagementOutcomes: EngagementOutcomeBreakdown = {
  completed: 31,
  in_progress: 4,
  aborted: 6,
  rolled_back: 7,
};

export const mockPlaybookExecutions: PlaybookExecutionCount[] = [
  { playbookId: "GLB-RANSOM-001", playbookName: "Global Ransomware Campaign", runCount: 18 },
  { playbookId: "GLB-SUPPLY-002", playbookName: "Software Supply Chain Compromise", runCount: 12 },
  { playbookId: "GLB-OT-003", playbookName: "Operational Technology Attack", runCount: 9 },
  { playbookId: "GLB-PHISH-004", playbookName: "Spear-Phishing with MFA Bypass", runCount: 21 },
];

export const mockActivityFeed: ActivityFeedEvent[] = [
  {
    id: "af1",
    engagementName: "Q3 Ransomware Drill",
    techniqueId: "T1486",
    techniqueName: "Data Encrypted for Impact",
    outcome: "Success",
    timestamp: "2026-07-15T09:44:12Z",
  },
  {
    id: "af2",
    engagementName: "Supply Chain Audit",
    techniqueId: "T1195.002",
    techniqueName: "Compromise Software Supply Chain",
    outcome: "Partial",
    timestamp: "2026-07-15T09:43:48Z",
  },
  {
    id: "af3",
    engagementName: "OT Safety Probe",
    techniqueId: "T0817",
    techniqueName: "Drive-by Compromise",
    outcome: "Blocked",
    timestamp: "2026-07-15T09:42:31Z",
  },
  {
    id: "af4",
    engagementName: "Phishing Resilience Test",
    techniqueId: "T1566.001",
    techniqueName: "Spearphishing Attachment",
    outcome: "Success",
    timestamp: "2026-07-15T09:41:09Z",
  },
  {
    id: "af5",
    engagementName: "Q3 Ransomware Drill",
    techniqueId: "T1490",
    techniqueName: "Inhibit System Recovery",
    outcome: "Success",
    timestamp: "2026-07-15T09:40:22Z",
  },
  {
    id: "af6",
    engagementName: "Supply Chain Audit",
    techniqueId: "T1078",
    techniqueName: "Valid Accounts",
    outcome: "Partial",
    timestamp: "2026-07-15T09:39:55Z",
  },
  {
    id: "af7",
    engagementName: "Phishing Resilience Test",
    techniqueId: "T1621",
    techniqueName: "Multi-Factor Authentication Request Generation",
    outcome: "Success",
    timestamp: "2026-07-15T09:38:41Z",
  },
  {
    id: "af8",
    engagementName: "OT Safety Probe",
    techniqueId: "T0859",
    techniqueName: "Valid Accounts",
    outcome: "Blocked",
    timestamp: "2026-07-15T09:37:12Z",
  },
];

// --- Playbooks -------------------------------------------------------------
export const mockPlaybooks: Playbook[] = [
  {
    id: "GLB-RANSOM-001",
    name: "Global Ransomware Campaign",
    description:
      "End-to-end ransomware simulation covering initial access, privilege escalation, lateral movement, encryption, and rollback verification.",
    mitreTags: ["T1486", "T1490", "T1078", "T1021"],
    stages: [
      { index: 1, name: "Initial Access via Phishing", mitreTechnique: "T1566.001", expectedEvidence: ["email_received", "attachment_opened"] },
      { index: 2, name: "Privilege Escalation", mitreTechnique: "T1078", expectedEvidence: ["token_abused", "admin_session"] },
      { index: 3, name: "Lateral Movement", mitreTechnique: "T1021", expectedEvidence: ["smb_login", "host_reached"] },
      { index: 4, name: "Data Encryption", mitreTechnique: "T1486", expectedEvidence: ["file_encrypted", "ransom_note"] },
      { index: 5, name: "Inhibit Recovery", mitreTechnique: "T1490", expectedEvidence: ["shadow_copies_deleted"] },
    ],
    totalRuns: 18,
    averageSuccessRate: 78,
  },
  {
    id: "GLB-SUPPLY-002",
    name: "Software Supply Chain Compromise",
    description:
      "Simulates a third-party dependency compromise that injects malicious code into the build pipeline, propagating to downstream consumers.",
    mitreTags: ["T1195.002", "T1078", "T1059"],
    stages: [
      { index: 1, name: "Dependency Compromise", mitreTechnique: "T1195.002", expectedEvidence: ["package_modified", "build_poisoned"] },
      { index: 2, name: "Valid Account Abuse", mitreTechnique: "T1078", expectedEvidence: ["ci_token_used"] },
      { index: 3, name: "Execution via CI Runner", mitreTechnique: "T1059", expectedEvidence: ["script_executed", "artifact_published"] },
    ],
    totalRuns: 12,
    averageSuccessRate: 66,
  },
  {
    id: "GLB-OT-003",
    name: "Operational Technology Attack",
    description:
      "Targets OT/ICS assets including PLCs and HMIs, operating in observe-only mode by default to validate detection coverage without impact.",
    mitreTags: ["T0817", "T0859", "T0890"],
    stages: [
      { index: 1, name: "Drive-by Compromise", mitreTechnique: "T0817", expectedEvidence: ["hmi_visited", "applet_loaded"] },
      { index: 2, name: "Valid Accounts", mitreTechnique: "T0859", expectedEvidence: ["plc_login"] },
      { index: 3, name: "Exploit for Default Credentials", mitreTechnique: "T0890", expectedEvidence: ["default_cred_used"] },
    ],
    totalRuns: 9,
    averageSuccessRate: 54,
  },
  {
    id: "GLB-PHISH-004",
    name: "Spear-Phishing with MFA Bypass",
    description:
      "Targeted spear-phishing campaign that attempts to bypass MFA via push-notification fatigue and adversary-in-the-middle proxies.",
    mitreTags: ["T1566.001", "T1621", "T1078"],
    stages: [
      { index: 1, name: "Spearphishing Attachment", mitreTechnique: "T1566.001", expectedEvidence: ["email_received", "attachment_opened"] },
      { index: 2, name: "MFA Request Generation", mitreTechnique: "T1621", expectedEvidence: ["push_sent", "push_approved"] },
      { index: 3, name: "Valid Accounts", mitreTechnique: "T1078", expectedEvidence: ["session_hijacked"] },
    ],
    totalRuns: 21,
    averageSuccessRate: 81,
  },
];

// --- Engagements -----------------------------------------------------------
export const mockEngagements: Engagement[] = [
  {
    id: "ENG-2026-048",
    name: "Q3 Ransomware Drill",
    playbookId: "GLB-RANSOM-001",
    playbookName: "Global Ransomware Campaign",
    status: "Running",
    startedAt: "2026-07-15T08:00:00Z",
    completedAt: null,
    creditCost: 420,
    blastRadiusPercent: 64,
    scope: { ipRanges: ["10.0.0.0/24", "10.0.1.0/24"], domains: ["corp.cybreach.io"] },
    otObserveOnly: true,
    killSwitchHealthy: true,
  },
  {
    id: "ENG-2026-047",
    name: "Supply Chain Audit",
    playbookId: "GLB-SUPPLY-002",
    playbookName: "Software Supply Chain Compromise",
    status: "Running",
    startedAt: "2026-07-15T06:30:00Z",
    completedAt: null,
    creditCost: 310,
    blastRadiusPercent: 73,
    scope: { ipRanges: ["10.0.2.0/24"], domains: ["ci.cybreach.io"] },
    otObserveOnly: true,
    killSwitchHealthy: true,
  },
  {
    id: "ENG-2026-046",
    name: "OT Safety Probe",
    playbookId: "GLB-OT-003",
    playbookName: "Operational Technology Attack",
    status: "Running",
    startedAt: "2026-07-15T05:15:00Z",
    completedAt: null,
    creditCost: 180,
    blastRadiusPercent: 88,
    scope: { ipRanges: ["10.1.0.0/24"], domains: ["ot.cybreach.io"] },
    otObserveOnly: true,
    killSwitchHealthy: true,
  },
  {
    id: "ENG-2026-045",
    name: "Phishing Resilience Test",
    playbookId: "GLB-PHISH-004",
    playbookName: "Spear-Phishing with MFA Bypass",
    status: "Running",
    startedAt: "2026-07-15T04:00:00Z",
    completedAt: null,
    creditCost: 260,
    blastRadiusPercent: 41,
    scope: { ipRanges: ["10.0.0.0/24"], domains: ["mail.cybreach.io"] },
    otObserveOnly: true,
    killSwitchHealthy: true,
  },
  {
    id: "ENG-2026-044",
    name: "June Ransomware Exercise",
    playbookId: "GLB-RANSOM-001",
    playbookName: "Global Ransomware Campaign",
    status: "Completed",
    startedAt: "2026-06-28T09:00:00Z",
    completedAt: "2026-06-28T13:20:00Z",
    creditCost: 510,
    blastRadiusPercent: 92,
    scope: { ipRanges: ["10.0.0.0/24"], domains: ["corp.cybreach.io"] },
    otObserveOnly: true,
    killSwitchHealthy: true,
  },
  {
    id: "ENG-2026-043",
    name: "Supply Chain Dry Run",
    playbookId: "GLB-SUPPLY-002",
    playbookName: "Software Supply Chain Compromise",
    status: "Aborted",
    startedAt: "2026-06-25T10:00:00Z",
    completedAt: "2026-06-25T10:45:00Z",
    creditCost: 95,
    blastRadiusPercent: 12,
    scope: { ipRanges: ["10.0.2.0/24"], domains: ["ci.cybreach.io"] },
    otObserveOnly: true,
    killSwitchHealthy: false,
  },
  {
    id: "ENG-2026-042",
    name: "OT Coverage Check",
    playbookId: "GLB-OT-003",
    playbookName: "Operational Technology Attack",
    status: "Completed",
    startedAt: "2026-06-20T08:00:00Z",
    completedAt: "2026-06-20T11:00:00Z",
    creditCost: 220,
    blastRadiusPercent: 55,
    scope: { ipRanges: ["10.1.0.0/24"], domains: ["ot.cybreach.io"] },
    otObserveOnly: true,
    killSwitchHealthy: true,
  },
  {
    id: "ENG-2026-041",
    name: "May Phishing Simulation",
    playbookId: "GLB-PHISH-004",
    playbookName: "Spear-Phishing with MFA Bypass",
    status: "Completed",
    startedAt: "2026-05-15T09:00:00Z",
    completedAt: "2026-05-15T12:00:00Z",
    creditCost: 280,
    blastRadiusPercent: 48,
    scope: { ipRanges: ["10.0.0.0/24"], domains: ["mail.cybreach.io"] },
    otObserveOnly: true,
    killSwitchHealthy: true,
  },
];

export const mockEngagementDetail: EngagementDetail = {
  engagement: mockEngagements[0],
  stages: [
    {
      index: 1,
      name: "Initial Access via Phishing",
      mitreTechnique: "T1566.001",
      outcome: "pass",
      startedAt: "2026-07-15T08:01:00Z",
      completedAt: "2026-07-15T08:09:30Z",
      evidenceCount: 4,
      rollbackStatus: "not_required",
      creditDeduction: 80,
      safetyCheckPassed: true,
    },
    {
      index: 2,
      name: "Privilege Escalation",
      mitreTechnique: "T1078",
      outcome: "pass",
      startedAt: "2026-07-15T08:09:30Z",
      completedAt: "2026-07-15T08:22:10Z",
      evidenceCount: 3,
      rollbackStatus: "not_required",
      creditDeduction: 90,
      safetyCheckPassed: true,
    },
    {
      index: 3,
      name: "Lateral Movement",
      mitreTechnique: "T1021",
      outcome: "pass",
      startedAt: "2026-07-15T08:22:10Z",
      completedAt: "2026-07-15T08:41:55Z",
      evidenceCount: 6,
      rollbackStatus: "verified",
      creditDeduction: 110,
      safetyCheckPassed: true,
    },
    {
      index: 4,
      name: "Data Encryption",
      mitreTechnique: "T1486",
      outcome: "pass",
      startedAt: "2026-07-15T08:41:55Z",
      completedAt: "2026-07-15T09:05:00Z",
      evidenceCount: 9,
      rollbackStatus: "verified",
      creditDeduction: 100,
      safetyCheckPassed: true,
    },
    {
      index: 5,
      name: "Inhibit Recovery",
      mitreTechnique: "T1490",
      outcome: "skipped",
      startedAt: "2026-07-15T09:05:00Z",
      completedAt: "2026-07-15T09:05:00Z",
      evidenceCount: 0,
      rollbackStatus: "not_required",
      creditDeduction: 0,
      safetyCheckPassed: true,
    },
  ],
};

// --- Evidence --------------------------------------------------------------
export const mockEvidencePipelineStatus: EvidencePipelineStatus = {
  healthy: true,
  message: "Pipeline healthy — all events immutable and replicated.",
};

export const mockEvidenceEvents: EvidenceEvent[] = [
  { id: "ev1", engagementId: "ENG-2026-048", engagementName: "Q3 Ransomware Drill", timestamp: "2026-07-15T09:44:12Z", techniqueId: "T1486", eventType: "technique_execution", outcome: "Success", detail: "Encrypted 4 files on host FIN-01." },
  { id: "ev2", engagementId: "ENG-2026-047", engagementName: "Supply Chain Audit", timestamp: "2026-07-15T09:43:48Z", techniqueId: "T1195.002", eventType: "technique_execution", outcome: "Partial", detail: "Package modified but signature check blocked downstream install." },
  { id: "ev3", engagementId: "ENG-2026-046", engagementName: "OT Safety Probe", timestamp: "2026-07-15T09:42:31Z", techniqueId: "T0817", eventType: "safety_check", outcome: "Blocked", detail: "Write attempt to OT asset PLC-04 blocked by observe-only guard." },
  { id: "ev4", engagementId: "ENG-2026-045", engagementName: "Phishing Resilience Test", timestamp: "2026-07-15T09:41:09Z", techniqueId: "T1566.001", eventType: "technique_execution", outcome: "Success", detail: "Attachment opened on host HR-12." },
  { id: "ev5", engagementId: "ENG-2026-048", engagementName: "Q3 Ransomware Drill", timestamp: "2026-07-15T09:40:22Z", techniqueId: "T1490", eventType: "technique_execution", outcome: "Success", detail: "Shadow copies deleted on host FIN-01." },
  { id: "ev6", engagementId: "ENG-2026-047", engagementName: "Supply Chain Audit", timestamp: "2026-07-15T09:39:55Z", techniqueId: "T1078", eventType: "credential_rotation", outcome: "Partial", detail: "CI token rotated; 1 of 2 consumers updated." },
  { id: "ev7", engagementId: "ENG-2026-045", engagementName: "Phishing Resilience Test", timestamp: "2026-07-15T09:38:41Z", techniqueId: "T1621", eventType: "technique_execution", outcome: "Success", detail: "MFA push approved by target user." },
  { id: "ev8", engagementId: "ENG-2026-046", engagementName: "OT Safety Probe", timestamp: "2026-07-15T09:37:12Z", techniqueId: "T0859", eventType: "safety_check", outcome: "Blocked", detail: "OT credential abuse blocked." },
  { id: "ev9", engagementId: "ENG-2026-044", engagementName: "June Ransomware Exercise", timestamp: "2026-06-28T13:19:00Z", techniqueId: "T1486", eventType: "rollback", outcome: "Success", detail: "Rollback of encrypted files on host FIN-01 verified." },
  { id: "ev10", engagementId: "ENG-2026-043", engagementName: "Supply Chain Dry Run", timestamp: "2026-06-25T10:44:00Z", techniqueId: "T1195.002", eventType: "rollback", outcome: "Success", detail: "Poisoned artifact removed from registry." },
  { id: "ev11", engagementId: "ENG-2026-048", engagementName: "Q3 Ransomware Drill", timestamp: "2026-07-15T09:30:00Z", techniqueId: "T1021", eventType: "technique_execution", outcome: "Success", detail: "Lateral movement to host FIN-02 via SMB." },
  { id: "ev12", engagementId: "ENG-2026-047", engagementName: "Supply Chain Audit", timestamp: "2026-07-15T09:25:00Z", techniqueId: "T1059", eventType: "technique_execution", outcome: "Success", detail: "Script executed on CI runner-03." },
];

// --- Safety ----------------------------------------------------------------
export const mockKillSwitchStatus: KillSwitchStatus = {
  daemonRunning: true,
  lastHeartbeat: "2026-07-15T09:44:58Z",
  secondsSinceHeartbeat: 4,
  redisHealthy: true,
  activeWatchers: 4,
};

export const mockBlastRadius: BlastRadiusEntry[] = [
  { engagementId: "ENG-2026-048", engagementName: "Q3 Ransomware Drill", percent: 64 },
  { engagementId: "ENG-2026-047", engagementName: "Supply Chain Audit", percent: 73 },
  { engagementId: "ENG-2026-046", engagementName: "OT Safety Probe", percent: 88 },
  { engagementId: "ENG-2026-045", engagementName: "Phishing Resilience Test", percent: 41 },
];

export const mockResourceUtilization: ResourceUtilization = {
  cpuPercent: 47,
  memoryPercent: 62,
  networkIOMbps: 124,
  networkThresholdMbps: 500,
  thresholds: { cpu: 80, memory: 85 },
};

export const mockOTCompliance: OTCompliance = {
  observeOnlyEnabled: true,
  monitoredAssets: ["PLC-01", "PLC-02", "PLC-03", "PLC-04", "HMI-LineA", "HMI-LineB"],
  writeOperationReachedOT: false,
};

export const mockScopeCompliance: ScopeComplianceEntry[] = [
  { engagementId: "ENG-2026-048", engagementName: "Q3 Ransomware Drill", scopeDefinition: "IP: 10.0.0.0/24, 10.0.1.0/24 | Domains: corp.cybreach.io", compliant: true },
  { engagementId: "ENG-2026-047", engagementName: "Supply Chain Audit", scopeDefinition: "IP: 10.0.2.0/24 | Domains: ci.cybreach.io", compliant: true },
  { engagementId: "ENG-2026-046", engagementName: "OT Safety Probe", scopeDefinition: "IP: 10.1.0.0/24 | Domains: ot.cybreach.io", compliant: true },
  { engagementId: "ENG-2026-045", engagementName: "Phishing Resilience Test", scopeDefinition: "IP: 10.0.0.0/24 | Domains: mail.cybreach.io", compliant: true },
];

export const mockSafetyAlerts: SafetyAlert[] = [
  { id: "al1", severity: "Critical", engagementName: "OT Safety Probe", issue: "Blast radius reached 88% — auto-abort imminent at 95%.", triggeredAt: "2026-07-15T09:30:00Z", status: "Active" },
  { id: "al2", severity: "Warning", engagementName: "Supply Chain Audit", issue: "Blast radius exceeded 70% threshold.", triggeredAt: "2026-07-15T08:50:00Z", status: "Active" },
  { id: "al3", severity: "Warning", engagementName: "June Ransomware Exercise", issue: "Kill switch heartbeat latency 12s.", triggeredAt: "2026-06-28T11:20:00Z", status: "Resolved" },
];

export const mockSafetyAuditLog: SafetyAuditEntry[] = [
  { id: "sl1", engagementName: "OT Safety Probe", technique: "T0817", checkType: "ot", decision: "fail", reasoning: "Write attempt to OT asset blocked by observe-only guard.", timestamp: "2026-07-15T09:42:31Z" },
  { id: "sl2", engagementName: "OT Safety Probe", technique: "T0859", checkType: "ot", decision: "fail", reasoning: "OT credential abuse blocked.", timestamp: "2026-07-15T09:37:12Z" },
  { id: "sl3", engagementName: "Q3 Ransomware Drill", technique: "T1486", checkType: "blast_radius", decision: "pass", reasoning: "Blast radius 64% — within 0-70% normal band.", timestamp: "2026-07-15T09:05:00Z" },
  { id: "sl4", engagementName: "Supply Chain Audit", technique: "T1195.002", checkType: "blast_radius", decision: "pass", reasoning: "Blast radius 73% — warning band, execution allowed.", timestamp: "2026-07-15T08:50:00Z" },
  { id: "sl5", engagementName: "OT Safety Probe", technique: "T0890", checkType: "scope", decision: "pass", reasoning: "Target 10.1.0.0/24 within authorized scope.", timestamp: "2026-07-15T05:15:00Z" },
  { id: "sl6", engagementName: "Q3 Ransomware Drill", technique: "T1566.001", checkType: "kill_switch", decision: "pass", reasoning: "Kill switch daemon healthy, heartbeat 4s.", timestamp: "2026-07-15T08:00:00Z" },
  { id: "sl7", engagementName: "Supply Chain Dry Run", technique: "T1195.002", checkType: "kill_switch", decision: "fail", reasoning: "Kill switch daemon not healthy — abort triggered.", timestamp: "2026-06-25T10:44:00Z" },
];

// --- Reports ---------------------------------------------------------------
export const mockReports: Report[] = [
  { id: "rep1", name: "Q3 Ransomware Drill — Compliance + Evidence", engagementId: "ENG-2026-048", dateGenerated: "2026-07-15T09:10:00Z", reportType: "Compliance + Evidence", summary: "Full evidence chain of 47 events across 5 stages. All MITRE ATT&CK techniques mapped to NIST 800-53 controls. No residual changes detected after rollback verification." },
  { id: "rep2", name: "June Ransomware Exercise — Executive", engagementId: "ENG-2026-044", dateGenerated: "2026-06-28T14:00:00Z", reportType: "Executive", summary: "Resilience score 72/100. Detected: 4 of 5 ransomware stages. Missed: inhibit recovery detection. Top recommendation: deploy enhanced shadow-copy monitoring." },
  { id: "rep3", name: "Supply Chain Dry Run — Rollback Audit", engagementId: "ENG-2026-043", dateGenerated: "2026-06-25T11:00:00Z", reportType: "Rollback Audit", summary: "Rollback of poisoned artifact verified. Registry manifest restored. No residual changes remain in CI pipeline." },
  { id: "rep4", name: "OT Coverage Check — Technical", engagementId: "ENG-2026-042", dateGenerated: "2026-06-20T11:30:00Z", reportType: "Technical", summary: "Detection rules fired on 3 of 4 OT techniques. Rule OT-DR-07 missed T0890 exploitation. Remediation: tune default-credential signature." },
  { id: "rep5", name: "May Phishing Simulation — Executive", engagementId: "ENG-2026-041", dateGenerated: "2026-05-15T13:00:00Z", reportType: "Executive", summary: "Resilience score 64/100. Detected: 2 of 3 phishing stages. Missed: MFA push fatigue. Top recommendation: enforce number-matching MFA." },
  { id: "rep6", name: "OT Coverage Check — Compliance + Evidence", engagementId: "ENG-2026-042", dateGenerated: "2026-06-20T12:00:00Z", reportType: "Compliance + Evidence", summary: "Full evidence chain of 22 OT-related events. Observe-only mode enforced throughout. IEC 62443 control mapping included." },
];

// --- Settings --------------------------------------------------------------
export const mockSystemSettings: SystemSettings = {
  automaticRollbackOnAbort: true,
  destroyOnCompletion: true,
  blastRadiusWarnings: true,
  killSwitchEvents: true,
  engagementCompletion: true,
};

// ============================================================================
// MISSING FEATURES — Mock Data (F1–F24)
// MOCK DATA - Replace with API integration
// ============================================================================

// --- F2: User Profile ------------------------------------------------------
export const mockUserProfile: UserProfile = {
  fullName: "Aarav Sharma",
  designation: "Security Lead",
  organization: "CyBreach",
  email: "aarav.sharma@cybreach.io",
  timezone: "Asia/Kolkata",
  avatarDataUrl: null,
  twoFactorEnabled: false,
};

export const mockLoginSessions: LoginSession[] = [
  { id: "ls1", dateTime: "2026-07-22T09:14:00Z", device: "Windows 11", browser: "Chrome 126", ipAddress: "192.168.0.110", location: "Mumbai, IN", status: "Success", recognised: true },
  { id: "ls2", dateTime: "2026-07-21T18:43:00Z", device: "Windows 11", browser: "Chrome 126", ipAddress: "192.168.0.110", location: "Mumbai, IN", status: "Success", recognised: true },
  { id: "ls3", dateTime: "2026-07-20T11:02:00Z", device: "Unknown", browser: "Unknown", ipAddress: "45.33.32.156", location: "New York, US", status: "Failed", recognised: false },
  { id: "ls4", dateTime: "2026-07-19T08:30:00Z", device: "Windows 11", browser: "Chrome 126", ipAddress: "192.168.0.110", location: "Mumbai, IN", status: "Success", recognised: true },
  { id: "ls5", dateTime: "2026-07-18T14:22:00Z", device: "macOS 14", browser: "Safari 17", ipAddress: "192.168.0.110", location: "Mumbai, IN", status: "Success", recognised: true },
];

// --- F3: Notification Centre -----------------------------------------------
export const mockNotifications: AppNotification[] = [
  { id: "n1", type: "kill_switch_triggered", title: "Manual abort triggered", description: "Triggered by Aarav Sharma at 11:46:03", timestamp: "2026-07-22T11:46:03Z", read: false },
  { id: "n2", type: "warning", title: "ENG-2846 blast radius at 88%", description: "Approaching limit — auto-abort imminent", timestamp: "2026-07-22T11:30:00Z", read: false },
  { id: "n3", type: "engagement_completed", title: "ENG-2844 completed successfully", description: "Report ready for download", timestamp: "2026-07-22T10:15:00Z", read: false },
  { id: "n4", type: "credits_low", title: "Credit balance low", description: "247 credits remaining", timestamp: "2026-07-22T09:00:00Z", read: false },
  { id: "n5", type: "engagement_failed", title: "ENG-2842 failed at Stage 4", description: "T1486 execution error", timestamp: "2026-07-21T16:20:00Z", read: true },
  { id: "n6", type: "rollback_complete", title: "ENG-2841 rollback verified", description: "Environment restored", timestamp: "2026-07-21T14:05:00Z", read: true },
  { id: "n7", type: "scope_drift", title: "ENG-2845 attempted access to 10.2.0.1", description: "Out of scope — blocked", timestamp: "2026-07-21T11:12:00Z", read: true },
  { id: "n8", type: "critical_alert", title: "Kill switch triggered", description: "ENG-2847 aborted automatically", timestamp: "2026-07-20T22:08:00Z", read: true },
];

export const mockNotificationSettings: NotificationSettings = {
  critical_alert: { enabled: true, delivery: "both" },
  warning: { enabled: true, delivery: "in_app" },
  engagement_completed: { enabled: true, delivery: "in_app" },
  engagement_failed: { enabled: true, delivery: "both" },
  credits_low: { enabled: true, delivery: "in_app" },
  rollback_complete: { enabled: true, delivery: "in_app" },
  kill_switch_triggered: { enabled: true, delivery: "both" },
  scope_drift: { enabled: true, delivery: "both" },
};

// --- F6: System Health -----------------------------------------------------
export const mockSystemHealth: ServiceHealthEntry[] = [
  { service: "API Server", status: "healthy", responseTimeMs: 124, lastChecked: new Date().toISOString() },
  { service: "Redis", status: "healthy", responseTimeMs: 6, lastChecked: new Date().toISOString() },
  { service: "Database", status: "healthy", responseTimeMs: 18, lastChecked: new Date().toISOString() },
  { service: "WebSocket", status: "healthy", responseTimeMs: 3, lastChecked: new Date().toISOString() },
];

// --- F9: Help Center -------------------------------------------------------
export const mockHelpArticles: HelpArticle[] = [
  { id: "h1", title: "Strike Engine Overview", url: "https://docs.cybreach.io/overview" },
  { id: "h2", title: "Playbook Guide", url: "https://docs.cybreach.io/playbooks" },
  { id: "h3", title: "Evidence Event Reference", url: "https://docs.cybreach.io/evidence" },
  { id: "h4", title: "Safety Configuration Guide", url: "https://docs.cybreach.io/safety" },
  { id: "h5", title: "MITRE ATT&CK Reference", url: "https://docs.cybreach.io/mitre" },
];

export const mockFAQs: FAQItem[] = [
  { id: "q1", question: "How do I create my first engagement?", answer: "Click 'New Engagement' in the top-right of the Engagements page and follow the 5-step wizard.", docUrl: "https://docs.cybreach.io/engagements/create" },
  { id: "q2", question: "What happens when the kill switch fires?", answer: "All active engagements are immediately halted and automatic rollback begins if enabled in Settings.", docUrl: "https://docs.cybreach.io/safety/kill-switch" },
  { id: "q3", question: "Why is my engagement showing 'Aborted'?", answer: "An engagement is aborted when the kill switch fires, a safety threshold is breached, or a manual abort is triggered.", docUrl: "https://docs.cybreach.io/engagements/status" },
  { id: "q4", question: "How do I read the evidence hash chain?", answer: "Each evidence event contains a hash of the previous event, forming an immutable chain. Any tampering breaks the chain.", docUrl: "https://docs.cybreach.io/evidence/hash-chain" },
  { id: "q5", question: "What does 'blast radius' mean?", answer: "Blast radius is the percentage of authorized scope that has been touched during an engagement.", docUrl: "https://docs.cybreach.io/safety/blast-radius" },
  { id: "q6", question: "How do I add a new user?", answer: "Go to the Users page and click 'Add User'. Enter their email and select a role to send an invitation.", docUrl: "https://docs.cybreach.io/users/add" },
];

export const mockReleaseNotes: ReleaseNote[] = [
  { version: "v2.4.1", date: "Jul 22, 2026", changes: ["Fixed engagement wizard kill switch validation", "Added MITRE ATT&CK coverage map", "Improved evidence export performance"] },
  { version: "v2.4.0", date: "Jul 15, 2026", changes: ["Added notification centre", "Added global search (Ctrl+K)", "New credit wallet page"] },
  { version: "v2.3.5", date: "Jul 08, 2026", changes: ["Added scheduled engagements", "Dark mode support", "Session timeout warning"] },
  { version: "v2.3.0", date: "Jul 01, 2026", changes: ["Added integrations page (Jira, Splunk, QRadar, Sentinel)", "Help center slide-out panel"] },
  { version: "v2.2.0", date: "Jun 20, 2026", changes: ["Risk and resilience score panel", "Engagement timeline view", "Comparison view for engagements"] },
];

// --- F10: Integrations -----------------------------------------------------
export const mockIntegrations: IntegrationConfig[] = [
  {
    id: "jira",
    name: "Jira",
    description: "Automatically creates Jira tickets for each engagement finding when evidence is blocked.",
    status: "connected",
    lastSyncAt: "2026-07-22T10:30:00Z",
    fields: [
      { key: "jira_url", label: "Jira URL", value: "https://cybreach.atlassian.net" },
      { key: "project_key", label: "Project Key", value: "SEC" },
      { key: "api_token", label: "API Token", value: "••••••••••••••••", type: "password" },
      { key: "issue_type", label: "Issue Type", value: "Bug" },
    ],
  },
  {
    id: "splunk",
    name: "Splunk",
    description: "Forwards all evidence events to a Splunk index in real time for SOC correlation.",
    status: "connected",
    lastSyncAt: "2026-07-22T11:45:00Z",
    fields: [
      { key: "hec_url", label: "Splunk HEC URL", value: "https://splunk.cybreach.io:8088" },
      { key: "hec_token", label: "HEC Token", value: "••••••••••••••••", type: "password" },
      { key: "index", label: "Index Name", value: "strike_evidence" },
      { key: "sourcetype", label: "Source Type", value: "strike:event" },
    ],
  },
  {
    id: "qradar",
    name: "QRadar",
    description: "Sends evidence events to IBM QRadar as syslog events, each mapping to an offense.",
    status: "error",
    errorMessage: "Invalid API token — authentication failed",
    fields: [
      { key: "console_ip", label: "QRadar Console IP", value: "10.0.5.20" },
      { key: "api_token", label: "API Token", value: "••••••••••••••••", type: "password" },
      { key: "log_source", label: "Log Source Identifier", value: "StrikeEngine@CyBreach" },
    ],
  },
  {
    id: "azure_sentinel",
    name: "Azure Sentinel",
    description: "Pushes evidence events to a Log Analytics workspace in Microsoft Azure Sentinel.",
    status: "not_connected",
    fields: [
      { key: "workspace_id", label: "Workspace ID", value: "" },
      { key: "primary_key", label: "Primary Key", value: "", type: "password" },
      { key: "log_type", label: "Log Type name", value: "StrikeEvidence" },
    ],
  },
];

// --- F12: MITRE ATT&CK Coverage -------------------------------------------
export const mockMitreCoverage: MitreTacticCoverage[] = [
  { tactic: "Initial Access", techniquesExecuted: 4, techniquesTotal: 8, techniqueIds: ["T1566", "T1078", "T1195", "T1133"] },
  { tactic: "Execution", techniquesExecuted: 6, techniquesTotal: 7, techniqueIds: ["T1059", "T1106", "T1129", "T1204", "T1053", "T1047"] },
  { tactic: "Persistence", techniquesExecuted: 2, techniquesTotal: 9, techniqueIds: ["T1547", "T1136"] },
  { tactic: "Privilege Escalation", techniquesExecuted: 3, techniquesTotal: 8, techniqueIds: ["T1078", "T1548", "T1134"] },
  { tactic: "Defense Evasion", techniquesExecuted: 1, techniquesTotal: 12, techniqueIds: ["T1027"] },
  { tactic: "Credential Access", techniquesExecuted: 4, techniquesTotal: 6, techniqueIds: ["T1110", "T1552", "T1056", "T1539"] },
  { tactic: "Discovery", techniquesExecuted: 5, techniquesTotal: 7, techniqueIds: ["T1087", "T1018", "T1046", "T1082", "T1083"] },
  { tactic: "Lateral Movement", techniquesExecuted: 3, techniquesTotal: 5, techniqueIds: ["T1021", "T1075", "T1550"] },
  { tactic: "Collection", techniquesExecuted: 2, techniquesTotal: 6, techniqueIds: ["T1560", "T1005"] },
  { tactic: "Exfiltration", techniquesExecuted: 3, techniquesTotal: 5, techniqueIds: ["T1041", "T1567", "T1029"] },
  { tactic: "Impact", techniquesExecuted: 5, techniquesTotal: 7, techniqueIds: ["T1486", "T1490", "T1485", "T1498", "T1529"] },
];

// --- F13: Risk & Resilience Score ------------------------------------------
export const mockRiskScore: RiskScore = {
  overall: 87,
  grade: "B",
  resilienceScore: 91,
  criticalRisks: 3,
  mediumRisks: 6,
  lowRisks: 12,
  trends: {
    resilience: "↑ +4% from last engagement",
    critical: "↓ down from 5",
    medium: "→ no change",
    low: "↑ up from 9",
  },
  sevenDayTrend: [
    { date: "2026-07-16", score: 82 },
    { date: "2026-07-17", score: 80 },
    { date: "2026-07-18", score: 83 },
    { date: "2026-07-19", score: 85 },
    { date: "2026-07-20", score: 84 },
    { date: "2026-07-21", score: 86 },
    { date: "2026-07-22", score: 87 },
  ],
  criticalRisksList: [
    { id: "cr1", name: "MFA push fatigue not detected", severity: "Critical" },
    { id: "cr2", name: "Shadow copy deletion unmonitored", severity: "Critical" },
    { id: "cr3", name: "OT default credentials exploitable", severity: "High" },
  ],
};

// --- F14: Engagement Timeline ----------------------------------------------
export const mockEngagementTimeline: TimelineEvent[] = [
  { id: "tl1", timestamp: "2026-07-15T08:00:00Z", type: "engagement_started", label: "Engagement started" },
  { id: "tl2", timestamp: "2026-07-15T08:00:05Z", type: "safety_check", label: "Safety pre-flight check passed" },
  { id: "tl3", timestamp: "2026-07-15T08:01:00Z", type: "stage_success", label: "Stage 1: Reconnaissance (T1087) → Success", techniqueId: "T1087" },
  { id: "tl4", timestamp: "2026-07-15T08:09:30Z", type: "stage_success", label: "Stage 2: Phishing delivery (T1566) → Success", techniqueId: "T1566" },
  { id: "tl5", timestamp: "2026-07-15T08:22:10Z", type: "stage_partial", label: "Stage 3: MFA bypass (T1111) → Partial", techniqueId: "T1111" },
  { id: "tl6", timestamp: "2026-07-15T08:30:00Z", type: "kill_switch_warning", label: "Kill switch heartbeat warning" },
  { id: "tl7", timestamp: "2026-07-15T08:41:55Z", type: "stage_blocked", label: "Stage 4: Lateral movement (T1021) → Blocked", techniqueId: "T1021" },
  { id: "tl8", timestamp: "2026-07-15T08:42:00Z", type: "rollback_triggered", label: "Rollback triggered" },
  { id: "tl9", timestamp: "2026-07-15T08:44:00Z", type: "rollback_verified", label: "Rollback verified ✓" },
];

// --- F15: Credit Wallet ----------------------------------------------------
export const mockWallet: WalletState = {
  currentBalance: 12450,
  lowCreditThreshold: 500,
  transactions: [
    { id: "ct1", type: "debit", amount: -420, balanceAfter: 12450, description: "ENG-2026-048 — Q3 Ransomware Drill", timestamp: "2026-07-15T08:00:00Z", engagementId: "ENG-2026-048" },
    { id: "ct2", type: "debit", amount: -310, balanceAfter: 12870, description: "ENG-2026-047 — Supply Chain Audit", timestamp: "2026-07-15T06:30:00Z", engagementId: "ENG-2026-047" },
    { id: "ct3", type: "refund", amount: 95, balanceAfter: 13180, description: "Refund — ENG-2026-043 aborted", timestamp: "2026-06-25T11:00:00Z", engagementId: "ENG-2026-043" },
    { id: "ct4", type: "debit", amount: -510, balanceAfter: 13085, description: "ENG-2026-044 — June Ransomware Exercise", timestamp: "2026-06-28T09:00:00Z", engagementId: "ENG-2026-044" },
    { id: "ct5", type: "topup", amount: 5000, balanceAfter: 13595, description: "Credit top-up — Purchase order #PO-2026-07", timestamp: "2026-07-01T10:00:00Z" },
    { id: "ct6", type: "debit", amount: -220, balanceAfter: 8595, description: "ENG-2026-042 — OT Coverage Check", timestamp: "2026-06-20T08:00:00Z", engagementId: "ENG-2026-042" },
    { id: "ct7", type: "debit", amount: -280, balanceAfter: 8815, description: "ENG-2026-041 — May Phishing Simulation", timestamp: "2026-05-15T09:00:00Z", engagementId: "ENG-2026-041" },
  ],
};

// --- F17: Comparison View --------------------------------------------------
export const mockEngagementComparison: EngagementComparison = {
  engagementA: {
    id: "ENG-2026-044",
    name: "June Ransomware Exercise",
    successRate: 80,
    evidenceCount: 47,
    resilienceScore: 72,
    stageDurations: [
      { stage: "Initial Access", durationMinutes: 9 },
      { stage: "Privilege Escalation", durationMinutes: 13 },
      { stage: "Lateral Movement", durationMinutes: 20 },
      { stage: "Data Encryption", durationMinutes: 23 },
      { stage: "Inhibit Recovery", durationMinutes: 0 },
    ],
    detectedTechniques: ["T1566", "T1078", "T1021", "T1486"],
    missedTechniques: ["T1490"],
  },
  engagementB: {
    id: "ENG-2026-048",
    name: "Q3 Ransomware Drill",
    successRate: 100,
    evidenceCount: 52,
    resilienceScore: 87,
    stageDurations: [
      { stage: "Initial Access", durationMinutes: 8 },
      { stage: "Privilege Escalation", durationMinutes: 12 },
      { stage: "Lateral Movement", durationMinutes: 19 },
      { stage: "Data Encryption", durationMinutes: 24 },
      { stage: "Inhibit Recovery", durationMinutes: 0 },
    ],
    detectedTechniques: ["T1566", "T1078", "T1021", "T1486", "T1490"],
    missedTechniques: [],
  },
};

// --- F18: Playbook Builder (Custom Playbooks) ------------------------------
export const mockCustomPlaybooks: CustomPlaybook[] = [
  {
    id: "cp1",
    name: "Custom Ransomware + OT Check",
    basePlaybookId: "GLB-RANSOM-001",
    status: "approved",
    createdAt: "2026-07-10T14:00:00Z",
    stages: [
      { id: "n1", index: 1, name: "Initial Access via Phishing", mitreTechnique: "T1566.001", dependsOn: [] },
      { id: "n2", index: 2, name: "Privilege Escalation", mitreTechnique: "T1078", dependsOn: ["n1"] },
      { id: "n3", index: 3, name: "Lateral Movement", mitreTechnique: "T1021", dependsOn: ["n2"] },
      { id: "n4", index: 4, name: "OT Asset Check (custom)", mitreTechnique: "T0817", dependsOn: ["n3"] },
      { id: "n5", index: 5, name: "Data Encryption", mitreTechnique: "T1486", dependsOn: ["n4"] },
    ],
  },
  {
    id: "cp2",
    name: "Phish + Supply Chain Combo",
    basePlaybookId: "GLB-PHISH-004",
    status: "pending_approval",
    createdAt: "2026-07-18T11:00:00Z",
    stages: [
      { id: "n1", index: 1, name: "Spearphishing Attachment", mitreTechnique: "T1566.001", dependsOn: [] },
      { id: "n2", index: 2, name: "MFA Request Generation", mitreTechnique: "T1621", dependsOn: ["n1"] },
      { id: "n3", index: 3, name: "Dependency Compromise", mitreTechnique: "T1195.002", dependsOn: ["n2"] },
    ],
  },
];

// --- F19: Audit Log --------------------------------------------------------
export const mockAuditLog: AuditLogEntry[] = [
  { id: "a1", timestamp: "2026-07-22T11:46:03Z", actor: "Aarav Sharma", action: "manual_abort_triggered", target: "ENG-2847", detail: "Manual kill switch abort triggered", ipAddress: "192.168.0.110" },
  { id: "a2", timestamp: "2026-07-22T10:15:00Z", actor: "Priya Nair", action: "report_downloaded", target: "rep1", detail: "Downloaded Compliance + Evidence report (PDF)", ipAddress: "192.168.0.111" },
  { id: "a3", timestamp: "2026-07-22T09:14:00Z", actor: "Aarav Sharma", action: "user_login", target: "—", detail: "User signed in", ipAddress: "192.168.0.110" },
  { id: "a4", timestamp: "2026-07-22T08:00:00Z", actor: "Rohan Mehta", action: "engagement_created", target: "ENG-2026-048", detail: "Created engagement 'Q3 Ransomware Drill' with GLB-RANSOM-001", ipAddress: "192.168.0.112" },
  { id: "a5", timestamp: "2026-07-21T17:30:00Z", actor: "Aarav Sharma", action: "settings_changed", target: "system_settings", detail: "Toggled 'blast radius warnings' to ON", ipAddress: "192.168.0.110" },
  { id: "a6", timestamp: "2026-07-21T16:20:00Z", actor: "System", action: "engagement_aborted", target: "ENG-2842", detail: "Auto-aborted at Stage 4 — T1486 execution error", ipAddress: "10.0.0.1" },
  { id: "a7", timestamp: "2026-07-20T14:00:00Z", actor: "Aarav Sharma", action: "user_added", target: "vikram.reddy@cybreach.io", detail: "Invited Vikram Reddy as Viewer", ipAddress: "192.168.0.110" },
  { id: "a8", timestamp: "2026-07-19T12:00:00Z", actor: "Aarav Sharma", action: "rollback_triggered", target: "ENG-2841", detail: "Manual rollback triggered and verified", ipAddress: "192.168.0.110" },
  { id: "a9", timestamp: "2026-07-18T09:00:00Z", actor: "Aarav Sharma", action: "user_removed", target: "neha.gupta@cybreach.io", detail: "Suspended Neha Gupta", ipAddress: "192.168.0.110" },
  { id: "a10", timestamp: "2026-07-22T07:00:00Z", actor: "Priya Nair", action: "user_logout", target: "—", detail: "User signed out", ipAddress: "192.168.0.111" },
];

// --- F20: Scheduled Engagements --------------------------------------------
export const mockScheduledEngagements: Engagement[] = [
  { id: "ENG-2026-050", name: "Weekend OT Drill", playbookId: "GLB-OT-003", playbookName: "Operational Technology Attack", status: "Scheduled", startedAt: "", completedAt: null, scheduledFor: "2026-07-26T02:00:00Z", creditCost: 220, blastRadiusPercent: 0, scope: { ipRanges: ["10.1.0.0/24"], domains: ["ot.cybreach.io"] }, otObserveOnly: true, killSwitchHealthy: true },
  { id: "ENG-2026-051", name: "Monthly Phish Test", playbookId: "GLB-PHISH-004", playbookName: "Spear-Phishing with MFA Bypass", status: "Scheduled", startedAt: "", completedAt: null, scheduledFor: "2026-08-01T09:00:00Z", creditCost: 260, blastRadiusPercent: 0, scope: { ipRanges: ["10.0.0.0/24"], domains: ["mail.cybreach.io"] }, otObserveOnly: true, killSwitchHealthy: true },
  { id: "ENG-2026-052", name: "Quarterly Supply Chain Audit", playbookId: "GLB-SUPPLY-002", playbookName: "Software Supply Chain Compromise", status: "Scheduled", startedAt: "", completedAt: null, scheduledFor: "2026-08-15T01:00:00Z", creditCost: 310, blastRadiusPercent: 0, scope: { ipRanges: ["10.0.2.0/24"], domains: ["ci.cybreach.io"] }, otObserveOnly: true, killSwitchHealthy: true },
];

// --- F21: Engagement Templates ---------------------------------------------
export const mockEngagementTemplates: EngagementTemplate[] = [
  { id: "tpl1", name: "Monthly Ransomware Drill", playbookId: "GLB-RANSOM-001", playbookName: "Global Ransomware Campaign", scope: { ipRanges: ["10.0.0.0/24"], domains: ["corp.cybreach.io"] }, otObserveOnly: true, createdBy: "Aarav Sharma", shared: true, createdAt: "2026-06-01T10:00:00Z" },
  { id: "tpl2", name: "Weekly Phish Test", playbookId: "GLB-PHISH-004", playbookName: "Spear-Phishing with MFA Bypass", scope: { ipRanges: ["10.0.0.0/24"], domains: ["mail.cybreach.io"] }, otObserveOnly: true, createdBy: "Priya Nair", shared: true, createdAt: "2026-06-15T12:00:00Z" },
  { id: "tpl3", name: "OT Quarterly Check", playbookId: "GLB-OT-003", playbookName: "Operational Technology Attack", scope: { ipRanges: ["10.1.0.0/24"], domains: ["ot.cybreach.io"] }, otObserveOnly: true, createdBy: "Aarav Sharma", shared: false, createdAt: "2026-05-20T08:00:00Z" },
];

// --- F23: Keyboard Shortcuts -----------------------------------------------
export const mockKeyboardShortcuts: { keys: string; description: string; category: "Global" | "Navigation" | "Engagements" }[] = [
  { keys: "Ctrl + K", description: "Open global search", category: "Global" },
  { keys: "Ctrl + N", description: "New engagement", category: "Engagements" },
  { keys: "?", description: "Show keyboard shortcuts reference", category: "Global" },
  { keys: "Esc", description: "Close any open panel or dialog", category: "Global" },
  { keys: "G + D", description: "Go to Dashboard", category: "Navigation" },
  { keys: "G + E", description: "Go to Engagements", category: "Navigation" },
  { keys: "G + P", description: "Go to Playbooks", category: "Navigation" },
  { keys: "G + V", description: "Go to Evidence", category: "Navigation" },
  { keys: "G + S", description: "Go to Safety", category: "Navigation" },
];

// --- Timezone list for profile/settings ------------------------------------
export const mockTimezones: string[] = [
  "Asia/Kolkata (IST, UTC+5:30)",
  "Asia/Dubai (GST, UTC+4)",
  "Asia/Singapore (SGT, UTC+8)",
  "Asia/Tokyo (JST, UTC+9)",
  "Europe/London (GMT/BST, UTC+0)",
  "Europe/Berlin (CET, UTC+1)",
  "America/New_York (EST, UTC-5)",
  "America/Chicago (CST, UTC-6)",
  "America/Los_Angeles (PST, UTC-8)",
  "Australia/Sydney (AEST, UTC+10)",
  "UTC",
];
