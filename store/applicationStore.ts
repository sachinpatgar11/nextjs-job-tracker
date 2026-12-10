import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import {
  applications as initialApplications,
  type Application,
} from "@/data/applications";

interface ApplicationStore {
  applications: Application[];

  addApplication: (application: Omit<Application, "id">) => void;

  updateApplication: (
    id: number,
    updatedData: Partial<Omit<Application, "id">>,
  ) => void;

  deleteApplication: (id: number) => void;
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

      updateApplication: (id, updatedData) =>
        set((state) => ({
          applications: state.applications.map((application) =>
            application.id === id
              ? { ...application, ...updatedData }
              : application,
          ),
        })),

      deleteApplication: (id) =>
        set((state) => ({
          applications: state.applications.filter(
            (application) => application.id !== id,
          ),
        })),
    }),
    {
      name: "job-tracker-applications",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
