export const useMockData = process.env.NEXT_PUBLIC_USE_MOCK_DATA === "true";

export const productionEmptyMessage =
  "Fixture data is not available yet from the configured data provider.";

export const mockWarning =
  "Mock data active. Production pages must use provider data or show empty states.";
