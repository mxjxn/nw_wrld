export const getProjectDir = (): string | null => {
  const sdk = (globalThis as any).nwWrldSdk;
  if (sdk && typeof sdk.getWorkspaceDir === "function") {
    return sdk.getWorkspaceDir();
  }
  const bridge = (globalThis as any).nwWrldBridge;
  if (
    !bridge ||
    !bridge.project ||
    typeof bridge.project.getDir !== "function"
  ) {
    return null;
  }
  return bridge.project.getDir();
};