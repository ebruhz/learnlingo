import { useEffect, useState } from "react";
import TeacherCard from "../components/TeacherCard";
import { getTeachers } from "../services/teacherService";
import "./TeachersPage.css";

function TeachersPage() {
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [lastKey, setLastKey] = useState(null);

    useEffect(() => {
        async function fetchTeachers() {
            try {
                const data = await getTeachers();

                setTeachers(data.teachers);
                setLastKey(data.lastKey);
            } catch (error) {
                console.error("Öğretmenler yüklenemedi:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchTeachers();
    }, []);

    return (
        <main className="teachers-page">
            <h1>Teachers</h1>

            {loading && <p>Loading teachers...</p>}

            {!loading && teachers.length === 0 && (
                <p>No teachers found.</p>
            )}

            <section className="teachers-list">
                {teachers.map((teacher) => (
                    <TeacherCard
                        key={teacher.id}
                        teacher={teacher}
                    />
                ))}
            </section>
        </main>
    );
}

export default TeachersPage;