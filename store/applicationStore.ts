import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import {
  applications as initialApplications,
  type Application,
} from "@/data/applications";

interface ApplicationStore {
  applications: Application[];

  addApplication: (application: Omit<Application, "id">) => void;
}

export const useApplicationStore = create<ApplicationStore>()(
  persist(
    (set) => ({
      applications: initialApplications,

      addApplication: (newApplication) =>
        set((state) => ({
          applications: [
            {
              id: Date.now(),
              ...newApplication,
            },
            ...state.applications,
          ],
        })),
    }),
    {
      name: "job-tracker-applications",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
