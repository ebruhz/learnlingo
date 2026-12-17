import { ref, get } from "firebase/database";
import { database } from "../firebase/firebase";

const TEACHERS_PER_PAGE = 4;

function normalizeArray(value) {
    if (Array.isArray(value)) return value;
    if (value && typeof value === "object") {
        return Object.values(value);
    }
    return [];
}

export async function getTeachers(lastIndex = 0) {
    const teachersRef = ref(database);
    const snapshot = await get(teachersRef);

    if (!snapshot.exists()) {
        return { teachers: [], lastKey: null };
    }

    const data = snapshot.val();
    const allTeachers = Object.values(data).map((teacher, index) => ({
        ...teacher,
        id: index,
        languages: normalizeArray(teacher.languages),
        levels: normalizeArray(teacher.levels),
        conditions: normalizeArray(teacher.conditions),
        reviews: normalizeArray(teacher.reviews),
    }));

    const teachers = allTeachers.slice(
        lastIndex,
        lastIndex + TEACHERS_PER_PAGE
    );

    const nextIndex = lastIndex + teachers.length;

    return {
        teachers,
        lastKey: nextIndex < allTeachers.length ? nextIndex : null,
    };


}

export async function getAllTeachers() {
    const teachersRef = ref(database);
    const snapshot = await get(teachersRef);

    if (!snapshot.exists()) return [];

    const data = snapshot.val();

    return Object.values(data).map((teacher, index) => ({
        ...teacher,
        id: index,
        languages: normalizeArray(teacher.languages),
        levels: normalizeArray(teacher.levels),
        conditions: normalizeArray(teacher.conditions),
        reviews: normalizeArray(teacher.reviews),
    }));
}