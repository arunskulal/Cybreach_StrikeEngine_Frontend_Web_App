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
