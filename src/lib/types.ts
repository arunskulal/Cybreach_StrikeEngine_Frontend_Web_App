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
  | "settings"
  | "profile"
  | "integrations"
  | "wallet"
  | "audit-log";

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
export type EngagementStatus = "Running" | "Completed" | "Aborted" | "Paused" | "Scheduled";

export interface Engagement {
  id: string;
  name: string;
  playbookId: string;
  playbookName: string;
  status: EngagementStatus;
  startedAt: string;
  completedAt: string | null;
  scheduledFor: string | null; // ISO timestamp for scheduled engagements (F20)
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

// ============================================================================
// MISSING FEATURES — Type Definitions (F1–F24)
// ============================================================================

// --- F1: Forgot Password ---------------------------------------------------
export type ForgotPasswordStep = "email" | "reset" | "success" | "expired";

// --- F2: User Profile ------------------------------------------------------
export interface UserProfile {
  fullName: string;
  designation: string;
  organization: string;
  email: string;
  timezone: string;
  avatarDataUrl: string | null;
  twoFactorEnabled: boolean;
}

export interface LoginSession {
  id: string;
  dateTime: string; // ISO
  device: string;
  browser: string;
  ipAddress: string;
  location: string;
  status: "Success" | "Failed";
  recognised: boolean;
}

// --- F3: Notification Centre -----------------------------------------------
export type NotificationType =
  | "critical_alert"
  | "warning"
  | "engagement_completed"
  | "engagement_failed"
  | "credits_low"
  | "rollback_complete"
  | "kill_switch_triggered"
  | "scope_drift";

export type NotificationDelivery = "in_app" | "email" | "both";

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  timestamp: string; // ISO
  read: boolean;
}

export interface NotificationSettings {
  // Per-type enabled + delivery option
  [key: string]: { enabled: boolean; delivery: NotificationDelivery };
}

// --- F4: Global Search -----------------------------------------------------
export type SearchCategory =
  | "engagements"
  | "playbooks"
  | "mitre_techniques"
  | "evidence_events"
  | "users"
  | "reports"
  | "alerts";

export interface SearchResult {
  category: SearchCategory;
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  badgeColor?: "blue" | "green" | "orange" | "red" | "purple" | "grey";
}

// --- F5: Dashboard Quick Actions -------------------------------------------
// No new types — uses existing wizard/nav.

// --- F6: System Health -----------------------------------------------------
export type ServiceHealth = "healthy" | "degraded" | "down";

export interface ServiceHealthEntry {
  service: "API Server" | "Redis" | "Database" | "WebSocket";
  status: ServiceHealth;
  responseTimeMs: number;
  lastChecked: string; // ISO
}

// --- F7: Theme -------------------------------------------------------------
export type ThemePreference = "light" | "dark" | "system";

// --- F8: Session Timeout ---------------------------------------------------
export interface SessionConfig {
  durationMinutes: number; // configurable in Settings
  warningMinutes: number; // show warning N minutes before expiry
}

// --- F9: Help Center -------------------------------------------------------
export interface HelpArticle {
  id: string;
  title: string;
  url: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  docUrl: string;
}

export interface SupportTicket {
  subject: "Bug Report" | "Feature Request" | "Account Issue" | "General Question";
  description: string;
  screenshotFileName?: string;
}

export interface ReleaseNote {
  version: string;
  date: string;
  changes: string[];
}

// --- F10: Integrations -----------------------------------------------------
export type IntegrationStatus = "connected" | "not_connected" | "error";

export interface IntegrationConfig {
  id: "jira" | "splunk" | "qradar" | "azure_sentinel";
  name: string;
  description: string;
  status: IntegrationStatus;
  errorMessage?: string;
  lastSyncAt?: string;
  fields: { key: string; label: string; value: string; type?: "text" | "password" }[];
}

// --- F11: Export Dashboard -------------------------------------------------
export type ExportFormat = "pdf" | "png" | "share";

// --- F12: MITRE ATT&CK Coverage -------------------------------------------
export interface MitreTacticCoverage {
  tactic: string;
  techniquesExecuted: number;
  techniquesTotal: number;
  techniqueIds: string[];
}

// --- F13: Risk & Resilience Score ------------------------------------------
export interface RiskScore {
  overall: number; // 0-100
  grade: "A" | "B" | "C" | "D" | "F";
  resilienceScore: number;
  criticalRisks: number;
  mediumRisks: number;
  lowRisks: number;
  trends: {
    resilience: string;
    critical: string;
    medium: string;
    low: string;
  };
  sevenDayTrend: { date: string; score: number }[];
  criticalRisksList: { id: string; name: string; severity: "Critical" | "High" }[];
}

// --- F14: Engagement Timeline ----------------------------------------------
export type TimelineEventType =
  | "engagement_started"
  | "safety_check"
  | "stage_success"
  | "stage_partial"
  | "stage_blocked"
  | "kill_switch_warning"
  | "rollback_triggered"
  | "rollback_verified";

export interface TimelineEvent {
  id: string;
  timestamp: string; // ISO
  type: TimelineEventType;
  label: string;
  detail?: string;
  techniqueId?: string;
}

// --- F15: Credit Wallet ----------------------------------------------------
export type CreditTransactionType = "debit" | "refund" | "topup";

export interface CreditTransaction {
  id: string;
  type: CreditTransactionType;
  amount: number; // positive for topup/refund, negative for debit
  balanceAfter: number;
  description: string;
  timestamp: string; // ISO
  engagementId?: string;
}

export interface WalletState {
  currentBalance: number;
  lowCreditThreshold: number;
  transactions: CreditTransaction[];
}

// --- F16: Onboarding -------------------------------------------------------
export type OnboardingStep = 0 | 1 | 2 | 3 | 4; // 0 = not started, 1-4 = steps

// --- F17: Comparison View --------------------------------------------------
export interface EngagementComparison {
  engagementA: {
    id: string;
    name: string;
    successRate: number;
    evidenceCount: number;
    resilienceScore: number;
    stageDurations: { stage: string; durationMinutes: number }[];
    detectedTechniques: string[];
    missedTechniques: string[];
  };
  engagementB: {
    id: string;
    name: string;
    successRate: number;
    evidenceCount: number;
    resilienceScore: number;
    stageDurations: { stage: string; durationMinutes: number }[];
    detectedTechniques: string[];
    missedTechniques: string[];
  };
}

// --- F18: Playbook Builder -------------------------------------------------
export interface PlaybookStageNode {
  id: string;
  index: number;
  name: string;
  mitreTechnique: string;
  dependsOn: string[]; // ids of stages this depends on
}

export interface CustomPlaybook {
  id: string;
  name: string;
  basePlaybookId: string; // cloned from
  stages: PlaybookStageNode[];
  status: "draft" | "pending_approval" | "approved";
  createdAt: string;
}

// --- F19: Audit Log --------------------------------------------------------
export type AuditAction =
  | "user_login"
  | "user_logout"
  | "engagement_created"
  | "engagement_aborted"
  | "settings_changed"
  | "user_added"
  | "user_removed"
  | "manual_abort_triggered"
  | "report_downloaded"
  | "rollback_triggered";

export interface AuditLogEntry {
  id: string;
  timestamp: string; // ISO
  actor: string;
  action: AuditAction;
  target: string;
  detail: string;
  ipAddress: string;
}

// --- F20: Scheduled Engagements --------------------------------------------
// Uses Engagement.scheduledFor + EngagementStatus "Scheduled".

// --- F21: Engagement Templates ---------------------------------------------
export interface EngagementTemplate {
  id: string;
  name: string;
  playbookId: string;
  playbookName: string;
  scope: EngagementScope;
  otObserveOnly: boolean;
  createdBy: string;
  shared: boolean;
  createdAt: string;
}

// --- F22: Empty States -----------------------------------------------------
// No new types — UI-only.

// --- F23: Keyboard Shortcuts -----------------------------------------------
export interface KeyboardShortcut {
  keys: string;
  description: string;
  category: "Global" | "Navigation" | "Engagements";
}

// --- F24: Error Boundaries -------------------------------------------------
// No new types — React error boundary component.
