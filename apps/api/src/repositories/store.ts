import { store } from "../config/store.js";
import { Category, Quote, RepairerProfile, RepairRequest, User } from "../models/types.js";

// Catégories
export function getCategories(): Category[] {
  return store.categories.map((category) => ({ ...category }));
}

export function addCategory(category: Category): Category {
  const copy: Category = { ...category };
  store.categories.push(copy);
  return { ...copy };
}

// Utilisateurs
export function getUsers(): User[] {
  return store.users.map((user) => ({ ...user }));
}

export function findUserByEmail(email: string): User | undefined {
  const target = email.toLowerCase();
  const found = store.users.find((user) => user.email.toLowerCase() === target);
  return found ? { ...found } : undefined;
}

export function addUser(user: User): User {
  const copy: User = { ...user };
  store.users.push(copy);
  return { ...copy };
}

export function setUserActive(id: string, isActive: boolean): User | undefined {
  const index = store.users.findIndex((user) => user.id === id);
  if (index === -1) {
    return undefined;
  }
  const updated: User = {
    ...store.users[index],
    isActive: isActive,
  };
  store.users[index] = updated;
  return { ...updated };
}

// Profils réparateurs
export function getRepairerProfiles(): RepairerProfile[] {
  return store.repairerProfiles.map((profile) => ({
    ...profile,
    categoryIds: [...profile.categoryIds],
  }));
}

export function upsertRepairerProfile(profile: RepairerProfile): RepairerProfile {
  const copy: RepairerProfile = {
    ...profile,
    categoryIds: [...profile.categoryIds],
  };
  const index = store.repairerProfiles.findIndex((item) => item.userId === profile.userId);
  if (index === -1) {
    store.repairerProfiles.push(copy);
  } else {
    store.repairerProfiles[index] = copy;
  }
  return { ...copy, categoryIds: [...copy.categoryIds] };
}

// Demandes de réparation
export function getRequests(): RepairRequest[] {
  return store.requests.map((request) => ({ ...request }));
}

export function findRequestById(id: string): RepairRequest | undefined {
  const found = store.requests.find((request) => request.id === id);
  return found ? { ...found } : undefined;
}

export function addRequest(request: RepairRequest): RepairRequest {
  const copy: RepairRequest = { ...request };
  store.requests.push(copy);
  return { ...copy };
}

export function updateRequest(id: string, patch: Partial<RepairRequest>): RepairRequest | undefined {
  const index = store.requests.findIndex((request) => request.id === id);
  if (index === -1) {
    return undefined;
  }
  const updated: RepairRequest = {
    ...store.requests[index],
    ...patch,
  };
  store.requests[index] = updated;
  return { ...updated };
}

// Devis
export function getQuotesByRequest(requestId: string): Quote[] {
  return store.quotes
    .filter((quote) => quote.requestId === requestId)
    .map((quote) => ({ ...quote }));
}

export function findQuoteById(id: string): Quote | undefined {
  const found = store.quotes.find((quote) => quote.id === id);
  return found ? { ...found } : undefined;
}

export function addQuote(quote: Quote): Quote {
  const copy: Quote = { ...quote };
  store.quotes.push(copy);
  return { ...copy };
}

export function updateQuote(id: string, patch: Partial<Quote>): Quote | undefined {
  const index = store.quotes.findIndex((quote) => quote.id === id);
  if (index === -1) {
    return undefined;
  }
  const updated: Quote = {
    ...store.quotes[index],
    ...patch,
  };
  store.quotes[index] = updated;
  return { ...updated };
}