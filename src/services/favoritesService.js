import { auth } from "../firebase/firebase";

function getFavoritesKey() {
    const user = auth.currentUser;

    return user ? `learnlingo-favorites-${user.uid}` : null;
}

export function getFavorites() {
    const key = getFavoritesKey();

    if (!key) return [];

    return JSON.parse(localStorage.getItem(key)) || [];
}

export function toggleFavorite(teacherId) {
    const key = getFavoritesKey();

    if (!key) return null;

    const favorites = getFavorites();

    const updatedFavorites = favorites.includes(teacherId)
        ? favorites.filter((id) => id !== teacherId)
        : [...favorites, teacherId];

    localStorage.setItem(key, JSON.stringify(updatedFavorites));

    return updatedFavorites;
}