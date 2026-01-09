import { useCallback, useEffect, useRef } from "react";
import { NwWrldBridge } from "../../../types/bridge";

const getMessaging = () => window.nwWrldBridge?.messaging;

export const useIPCSend = (channel: "dashboard-to-projector" | "projector-to-dashboard" = "dashboard-to-projector") => {
  return useCallback(
    (type: string, props: any = {}) => {
      const messaging = getMessaging();
      if (!messaging) return;
      if (channel === "dashboard-to-projector") {
        if (typeof messaging.sendToProjector !== "function") return;
        // @ts-ignore - dynamic type check is hard here without specific payload types for every message
        messaging.sendToProjector(type, props);
        return;
      }
      if (channel === "projector-to-dashboard") {
        if (typeof messaging.sendToDashboard !== "function") return;
        // @ts-ignore
        messaging.sendToDashboard(type, props);
      }
    },
    [channel]
  );
};

export const useIPCInvoke = () => {
  return useCallback(async (channel: string, ...args: any[]) => {
    const messaging = getMessaging();
    if (!messaging) return null;
    if (channel === "input:configure") {
      return typeof messaging.configureInput === "function"
        ? await messaging.configureInput(args[0])
        : null;
    }
    if (channel === "input:get-midi-devices") {
      return typeof messaging.getMidiDevices === "function"
        ? await messaging.getMidiDevices()
        : null;
    }
    if (channel === "workspace:select") {
      return typeof messaging.selectWorkspace === "function"
        ? await messaging.selectWorkspace()
        : null;
    }
    return null;
  }, []);
};

export const useIPCListener = (channel: string, handler: (event: any, ...args: any[]) => void, deps: any[] = []) => {
  useEffect(() => {
    const messaging = getMessaging();
    if (!messaging) return;
    let cleanup: (() => void) | void;
    
    // We wrap the handler to match the signature expected by bridge if necessary
    // or just pass it directly if it matches.
    // The bridge types expect (event: unknown, payload: Payload) => void.
    
    if (channel === "from-projector") {
      cleanup = messaging.onFromProjector?.(handler);
    } else if (channel === "from-dashboard") {
      cleanup = messaging.onFromDashboard?.(handler);
    } else if (channel === "input-event") {
      cleanup = messaging.onInputEvent?.(handler);
    } else if (channel === "input-status") {
      cleanup = messaging.onInputStatus?.(handler);
    } else if (channel === "workspace:modulesChanged") {
      cleanup = messaging.onWorkspaceModulesChanged?.(handler);
    } else if (channel === "workspace:lostSync") {
      cleanup = messaging.onWorkspaceLostSync?.(handler);
    } else {
      return;
    }
    return () => {
      if (typeof cleanup === "function") cleanup();
    };
  }, [channel, handler, ...deps]);
};
