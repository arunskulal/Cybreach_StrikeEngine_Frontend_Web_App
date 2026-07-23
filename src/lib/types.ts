// ============================================================================
// Strike Engine — Type Definitions
// All types map to expected API responses documented in Dashboard-Note.pdf
// ============================================================================

// --- Auth & Users ----------------------------------------------------------
export type UserRole = "Admin" | "Analyst" | "Viewer";
export type UserStatus = "Active" | "Invited" | "Suspended";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  lastLogin: string; // ISO timestamp
  status: UserStatus;
}

export interface AuthSession {
  user: User;
  authenticatedAt: string;
}

// --- Navigation ------------------------------------------------------------
export type NavSection =
  | "dashboard"
  | "engagements"
  | "playbooks"
  | "evidence"
  | "safety"
  | "reports"
  | "users"
  | "settings";

// --- Dashboard Metrics -----------------------------------------------------
export interface DashboardMetrics {
  totalEngagements: number;
  activeEngagements: number;
  todaysEvidenceEvents: number;
  creditRemaining: number;
  verifiedRollbacks: number;
}

export interface EvidenceEventsByDay {
  date: string; // e.g. "2026-07-11"
  events: number;
}

export type EngagementOutcome = "completed" | "in_progress" | "aborted" | "rolled_back";

export interface EngagementOutcomeBreakdown {
  completed: number;
  in_progress: number;
  aborted: number;
  rolled_back: number;
}

export interface PlaybookExecutionCount {
  playbookId: string;
  playbookName: string;
  runCount: number;
}

export interface ActivityFeedEvent {
  id: string;
  engagementName: string;
  techniqueId: string;
  techniqueName: string;
  outcome: "Success" | "Partial" | "Blocked";
  timestamp: string; // ISO
}

// --- Engagements -----------------------------------------------------------
export type EngagementStatus = "Running" | "Completed" | "Aborted" | "Paused";

export interface Engagement {
  id: string;
  name: string;
  playbookId: string;
  playbookName: string;
  status: EngagementStatus;
  startedAt: string;
  completedAt: string | null;
  creditCost: number;
  blastRadiusPercent: number;
  scope: EngagementScope;
  otObserveOnly: boolean;
  killSwitchHealthy: boolean;
}

export interface EngagementScope {
  ipRanges: string[];
  domains: string[];
}

export interface EngagementStage {
  index: number;
  name: string;
  mitreTechnique: string;
  outcome: "pass" | "fail" | "skipped";
  startedAt: string;
  completedAt: string;
  evidenceCount: number;
  rollbackStatus: "not_required" | "verified" | "failed";
  creditDeduction: number;
  safetyCheckPassed: boolean;
}

export interface EngagementDetail {
  engagement: Engagement;
  stages: EngagementStage[];
}

// --- Playbooks -------------------------------------------------------------
export interface PlaybookStage {
  index: number;
  name: string;
  mitreTechnique: string;
  expectedEvidence: string[];
}

export interface Playbook {
  id: string; // e.g. GLB-RANSOM-001
  name: string;
  description: string;
  mitreTags: string[];
  stages: PlaybookStage[];
  totalRuns: number;
  averageSuccessRate: number; // 0-100
}

// --- Evidence --------------------------------------------------------------
export type EvidenceEventType =
  | "technique_execution"
  | "safety_check"
  | "rollback"
  | "credential_rotation";

export type EvidenceOutcome = "Success" | "Partial" | "Blocked";

export interface EvidenceEvent {
  id: string;
  engagementId: string;
  engagementName: string;
  timestamp: string; // ISO
  techniqueId: string; // MITRE ID
  eventType: EvidenceEventType;
  outcome: EvidenceOutcome;
  detail: string;
}

export interface EvidencePipelineStatus {
  healthy: boolean;
  message: string;
}

// --- Safety ----------------------------------------------------------------
export interface KillSwitchStatus {
  daemonRunning: boolean;
  lastHeartbeat: string; // ISO
  secondsSinceHeartbeat: number;
  redisHealthy: boolean;
  activeWatchers: number;
}

export interface BlastRadiusEntry {
  engagementId: string;
  engagementName: string;
  percent: number; // 0-100
}

export interface ResourceUtilization {
  cpuPercent: number;
  memoryPercent: number;
  networkIOMbps: number;
  networkThresholdMbps: number;
  thresholds: { cpu: number; memory: number };
}

export interface OTCompliance {
  observeOnlyEnabled: boolean;
  monitoredAssets: string[];
  writeOperationReachedOT: boolean;
}

export interface ScopeComplianceEntry {
  engagementId: string;
  engagementName: string;
  scopeDefinition: string;
  compliant: boolean;
}

export type AlertSeverity = "Warning" | "Critical";
export type AlertStatus = "Active" | "Resolved";

export interface SafetyAlert {
  id: string;
  severity: AlertSeverity;
  engagementName: string;
  issue: string;
  triggeredAt: string;
  status: AlertStatus;
}

export interface SafetyAuditEntry {
  id: string;
  engagementName: string;
  technique: string;
  checkType: "blast_radius" | "ot" | "scope" | "kill_switch";
  decision: "pass" | "fail";
  reasoning: string;
  timestamp: string;
}

// --- Reports ---------------------------------------------------------------
export type ReportType =
  | "Compliance + Evidence"
  | "Executive"
  | "Technical"
  | "Rollback Audit";

export interface Report {
  id: string;
  name: string;
  engagementId: string;
  dateGenerated: string; // ISO
  reportType: ReportType;
  summary: string;
}

// --- Settings --------------------------------------------------------------
export interface SystemSettings {
  automaticRollbackOnAbort: boolean;
  destroyOnCompletion: boolean;
  blastRadiusWarnings: boolean;
  killSwitchEvents: boolean;
  engagementCompletion: boolean;
}
