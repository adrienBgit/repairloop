import { Category, Quote, RepairerProfile, RepairRequest, User } from "../models/types.js";

export const store = {
  categories: [
    { id: "electromenager", name: "Électroménager" },
    { id: "informatique", name: "Informatique" },
    { id: "mobilier", name: "Mobilier" },
  ] as Category[],

  users: [
    { id: "u-admin", email: "admin@repairloop.local", passwordHash: "", name: "Admin", role: "admin", isActive: true },
    { id: "u-owner", email: "alice@repairloop.local", passwordHash: "", name: "Alice", role: "proprietere", isActive: true },
    { id: "u-rep", email: "bruno@repairloop.local", passwordHash: "", name: "Bruno", role: "reparateur", isActive: true },
  ] as User[],

  repairerProfiles: [] as RepairerProfile[],
  requests: [] as RepairRequest[],
  quotes: [] as Quote[],
};