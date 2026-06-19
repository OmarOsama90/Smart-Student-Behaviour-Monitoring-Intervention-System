/**
 * Dashboard Mock Data
 * Provides fallback data structure for the dashboard and behavior management pages
 */

export function useDashboardMockData() {
  return {
    latestAnalysisResult: {
      followUpStatus: "Pending",
      classification: "At Risk",
      riskLevel: "High",
      cluster: "Cluster A",
      latestIncident: "Disruption in class",
      suggestedIntervention: "One-on-one counseling recommended",
    },
  };
}

export const dashboardMockData = {
  latestAnalysisResult: {
    followUpStatus: "Pending",
    classification: "At Risk",
    riskLevel: "High",
    cluster: "Cluster A",
    latestIncident: "Disruption in class",
    suggestedIntervention: "One-on-one counseling recommended",
  },
};
