import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

/**
 * A Zustand store to manage the globally selected AI model.
 * Persists the selection to localStorage.
 */
const useModelStore = create(
  persist(
    (set) => ({
      selectedModel: "gemini",

      setModel: (model) => set({ selectedModel: model }),
    }),
    {
      name: "model-selection-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useModelStore;
