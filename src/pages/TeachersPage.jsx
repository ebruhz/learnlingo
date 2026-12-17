import { useEffect, useState } from "react";
import TeacherCard from "../components/TeacherCard";
import {
    getTeachers,
    getAllTeachers,
} from "../services/teacherService";
import {
    getFavorites,
    toggleFavorite,
} from "../services/favoritesService";
import "./TeachersPage.css";

function TeachersPage() {
    const [teachers, setTeachers] = useState([]);
    const [allTeachers, setAllTeachers] = useState([]);
    const [lastKey, setLastKey] = useState(null);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [favorites, setFavorites] = useState(() => getFavorites());

    const [selectedLanguage, setSelectedLanguage] = useState("");
    const [selectedLevel, setSelectedLevel] = useState("");
    const [selectedPrice, setSelectedPrice] = useState("");

    useEffect(() => {
        async function fetchInitialTeachers() {
            try {
                const [pageData, allData] = await Promise.all([
                    getTeachers(),
                    getAllTeachers(),
                ]);

                setTeachers(pageData.teachers);
                setAllTeachers(allData);
                setLastKey(pageData.lastKey);
                setHasMore(pageData.lastKey !== null);
            } catch (error) {
                console.error("Failed to load teachers:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchInitialTeachers();
    }, []);

    async function handleLoadMore() {
        if (lastKey === null || loadingMore) return;

        setLoadingMore(true);

        try {
            const data = await getTeachers(lastKey);

            setTeachers((prevTeachers) => [
                ...prevTeachers,
                ...data.teachers,
            ]);

            setLastKey(data.lastKey);
            setHasMore(data.lastKey !== null);
        } catch (error) {
            console.error("Failed to load more teachers:", error);
        } finally {
            setLoadingMore(false);
        }
    }

    const languages = [
        ...new Set(
            allTeachers.flatMap((teacher) => teacher.languages || [])
        ),
    ];

    const levels = [
        ...new Set(
            allTeachers.flatMap((teacher) => teacher.levels || [])
        ),
    ];

    const filteredTeachers = teachers.filter((teacher) => {
        const matchesLanguage =
            !selectedLanguage ||
            teacher.languages.includes(selectedLanguage);

        const matchesLevel =
            !selectedLevel ||
            teacher.levels.includes(selectedLevel);

        const matchesPrice =
            !selectedPrice ||
            teacher.price_per_hour <= Number(selectedPrice);

        return matchesLanguage && matchesLevel && matchesPrice;
    });

    function handleFavorite(teacherId) {
        const updatedFavorites = toggleFavorite(teacherId);

        if (updatedFavorites === null) {
            alert("Please log in to add teachers to your favorites.");
            return;
        }

        setFavorites(updatedFavorites);
    }

    return (
        <main className="teachers-page">
            <h1>Teachers</h1>

            <div className="teachers-filters">
                <label>
                    <span>Languages</span>
                    <select
                        value={selectedLanguage}
                        onChange={(e) => setSelectedLanguage(e.target.value)}
                    >
                        <option value="">All languages</option>
                        {languages.map((language) => (
                            <option key={language} value={language}>
                                {language}
                            </option>
                        ))}
                    </select>
                </label>

                <label>
                    <span>Level of knowledge</span>
                    <select
                        value={selectedLevel}
                        onChange={(e) => setSelectedLevel(e.target.value)}
                    >
                        <option value="">All levels</option>
                        {levels.map((level) => (
                            <option key={level} value={level}>
                                {level}
                            </option>
                        ))}
                    </select>
                </label>

                <label>
                    <span>Price</span>
                    <select
                        value={selectedPrice}
                        onChange={(e) => setSelectedPrice(e.target.value)}
                    >
                        <option value="">Any price</option>
                        <option value="10">Up to $10</option>
                        <option value="20">Up to $20</option>
                        <option value="30">Up to $30</option>
                        <option value="40">Up to $40</option>
                        <option value="50">Up to $50</option>
                    </select>
                </label>
            </div>

            {loading && <p>Loading teachers...</p>}

            {!loading && teachers.length === 0 && (
                <p>No teachers found.</p>
            )}

            {!loading && filteredTeachers.length === 0 && teachers.length > 0 && (
                <p className="no-teachers-message">
                    No teachers match your filters.
                </p>
            )}

            <section className="teachers-list">
                {filteredTeachers.map((teacher) => (
                    <TeacherCard
                        key={teacher.id}
                        teacher={teacher}
                        isFavorite={favorites.includes(teacher.id)}
                        onFavorite={() => handleFavorite(teacher.id)}
                    />
                ))}
            </section>

            {hasMore && !loading && (
                <button
                    type="button"
                    className="load-more-button"
                    onClick={handleLoadMore}
                    disabled={loadingMore}
                >
                    {loadingMore ? "Loading..." : "Load more"}
                </button>
            )}
        </main>
    );
}

export default TeachersPage;