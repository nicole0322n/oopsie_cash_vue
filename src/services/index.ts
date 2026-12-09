import { LocalStorageService } from "./localStorageService";
import type { StorageService } from "./storage";

export const storage: StorageService = new LocalStorageService();
