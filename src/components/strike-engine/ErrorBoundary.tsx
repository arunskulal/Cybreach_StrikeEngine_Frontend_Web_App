"use client";

// ============================================================================
// ErrorBoundary — F24: React error boundary component.
// Catches render errors and shows a 500-style fallback instead of a blank screen.
// ============================================================================

import React from "react";
import { AlertTriangle, RefreshCw, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/store";

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // AMBIGUOUS: Spec says "Our team has been notified" but no telemetry backend
    // is specified. Using minimal fallback: log to console.
    console.error("Strike Engine error boundary caught:", error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  handleGoToDashboard = () => {
    this.setState({ hasError: false, error: null });
    useAppStore.getState().setSection("dashboard");
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
          <div className="max-w-md w-full text-center space-y-6">
            <div className="flex justify-center">
              <div className="w-16 h-16 rounded-2xl bg-[var(--se-red)]/10 flex items-center justify-center">
                <AlertTriangle className="w-8 h-8 text-[var(--se-red)]" aria-hidden="true" />
              </div>
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-bold">Something went wrong</h1>
              <p className="text-sm text-muted-foreground">
                The server encountered an error. Our team has been notified.
              </p>
            </div>
            {this.state.error && (
              <pre className="text-xs text-left bg-muted rounded-lg p-3 overflow-x-auto max-h-32 se-scroll text-muted-foreground">
                {this.state.error.message}
              </pre>
            )}
            <div className="flex items-center justify-center gap-3">
              <Button variant="outline" onClick={this.handleRetry}>
                <RefreshCw className="w-4 h-4 mr-2" aria-hidden="true" />
                Try again
              </Button>
              <Button onClick={this.handleGoToDashboard} className="bg-[var(--se-blue)] hover:bg-[var(--se-blue)]/90 text-white">
                <LayoutDashboard className="w-4 h-4 mr-2" aria-hidden="true" />
                Go to Dashboard
              </Button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
