/**
 * LocalStorage Favorites Persistence Service
 */

const STORAGE_KEY = 'beachsafe_favorite_beaches';

export function getFavorites() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : ['marina-beach', 'elliots-beach']; // default initial favorites
  } catch (e) {
    console.error('Failed to load favorites from localStorage', e);
    return ['marina-beach', 'elliots-beach'];
  }
}

export function saveFavorites(favorites) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch (e) {
    console.error('Failed to save favorites to localStorage', e);
  }
}

export function isFavorite(beachId) {
  const favorites = getFavorites();
  return favorites.includes(beachId);
}

export function toggleFavorite(beachId) {
  const favorites = getFavorites();
  let updated;
  if (favorites.includes(beachId)) {
    updated = favorites.filter(id => id !== beachId);
  } else {
    updated = [...favorites, beachId];
  }
  saveFavorites(updated);
  return updated;
}
