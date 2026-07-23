"use client";

// ============================================================================
// SafetyPage — Monitors all safety constraints in real time.
// Sections: Kill Switch Status, Blast Radius Utilization, Resource Utilization,
// OT Compliance, Scope Compliance Table, Active Alerts, Safety Audit Log.
//
// SURGICAL ADDITION (F6): System Health Panel as a dedicated section.
// ============================================================================

import { KillSwitchStatus } from "./KillSwitchStatus";
import { BlastRadiusUtilization } from "./BlastRadiusUtilization";
import { ResourceUtilization } from "./ResourceUtilization";
import { OTCompliance } from "./OTCompliance";
import { ScopeComplianceTable } from "./ScopeComplianceTable";
import { ActiveAlerts } from "./ActiveAlerts";
import { SafetyAuditLog } from "./SafetyAuditLog";
import { SystemHealthPanel } from "../SystemHealthPanel";

export function SafetyPage() {
  return (
    <div className="space-y-4">
      {/* Top: Kill switch (full width) */}
      <KillSwitchStatus />

      {/* Blast radius + Resource utilization */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <BlastRadiusUtilization />
        <ResourceUtilization />
      </div>

      {/* F6: System Health Panel — dedicated section inside Safety page */}
      <SystemHealthPanel />

      {/* OT compliance + Active alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <OTCompliance />
        <ActiveAlerts />
      </div>

      {/* Scope compliance */}
      <ScopeComplianceTable />

      {/* Audit log */}
      <SafetyAuditLog />
    </div>
  );
}
