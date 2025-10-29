"use client";

import { useCallback } from "react";
// CORREGIDO: Uso el alias de ruta que vimos antes
import { ChatKitPanel, type FactAction } from "@/components/ChatKitPanel";
// ELIMINADO: Ya no necesitamos este hook
// import { useColorScheme } from "@/hooks/useColorScheme";

export default function ChatApp() {
  // 1. Eliminamos el hook que detecta el tema
  // const { scheme, setScheme } = useColorScheme();

  const handleWidgetAction = useCallback(async (action: FactAction) => {
    if (process.env.NODE_ENV !== "production") {
      console.info("[ChatKitPanel] widget action", action);
    }
  }, []);

  const handleResponseEnd = useCallback(() => {
    if (process.env.NODE_ENV !== "production") {
      console.debug("[ChatKitPanel] response end");
    }
  }, []);

  return (
    <div className="mx-auto w-full h-full">
      <ChatKitPanel
        theme="light" // 2. Forzamos el tema a "light"
        onWidgetAction={handleWidgetAction}
        onResponseEnd={handleResponseEnd}
        onThemeRequest={() => {}} // Add empty callback since we're using fixed theme
      />
    </div>
  );
}