import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import TeacherCard from "../components/TeacherCard";
import { getAllTeachers } from "../services/teacherService";
import {
    getFavorites,
    toggleFavorite,
} from "../services/favoritesService";

function FavoritesPage() {
    const { user, loading: authLoading } = useAuth();

    const [teachers, setTeachers] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchFavorites() {
            if (!user) {
                setFavorites([]);
                setTeachers([]);
                setLoading(false);
                return;
            }

            try {
                setFavorites(getFavorites());

                const data = await getAllTeachers();
                setTeachers(data);
            } catch (error) {
                console.error("Failed to load favorites:", error);
            } finally {
                setLoading(false);
            }
        }

        if (!authLoading) {
            setLoading(true);
            fetchFavorites();
        }
    }, [user, authLoading]);

    function handleFavorite(teacherId) {
        const updatedFavorites = toggleFavorite(teacherId);

        if (updatedFavorites !== null) {
            setFavorites(updatedFavorites);
        }
    }

    const favoriteTeachers = teachers.filter((teacher) =>
        favorites.includes(teacher.id)
    );

    if (authLoading || loading) {
        return <p>Loading favorites...</p>;
    }

    if (!user) {
        return (
            <main className="favorites-page">
                <h1>Favorites</h1>
                <p>Please log in to see your favorite teachers.</p>
            </main>
        );
    }

    return (
        <main className="favorites-page">
            <h1>Favorites</h1>

            {favoriteTeachers.length === 0 ? (
                <p>You haven't added any teachers to your favorites yet.</p>
            ) : (
                <section className="teachers-list">
                    {favoriteTeachers.map((teacher) => (
                        <TeacherCard
                            key={teacher.id}
                            teacher={teacher}
                            isFavorite={true}
                            onFavorite={() => handleFavorite(teacher.id)}
                        />
                    ))}
                </section>
            )}
        </main>
    );
}

export default FavoritesPage;