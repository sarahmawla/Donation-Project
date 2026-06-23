import type { Campaign } from "@/types/campaign";
import type { Donation } from "@/types/donation";
import type { Report } from "@/types/report";

export type AppStoreState = {
  campaigns: Campaign[];
  donations: Donation[];
  reports: Report[];
};

type Listener = () => void;

class AppStore {
  private state: AppStoreState = { campaigns: [], donations: [], reports: [] };
  private listeners = new Set<Listener>();

  getSnapshot(): AppStoreState {
    return this.state;
  }

  setState(updater: (prev: AppStoreState) => AppStoreState): void {
    this.state = updater(this.state);
    this.listeners.forEach((listener) => listener());
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  reset(initial: AppStoreState): void {
    this.state = initial;
    this.listeners.forEach((listener) => listener());
  }
}

export const appStore = new AppStore();
