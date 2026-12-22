
import {
    ref,
    get,
    query,
    orderByKey,
    limitToFirst,
    startAfter,
} from "firebase/database";

import { database } from "../firebase/firebase";

const TEACHERS_PER_PAGE = 4;

function normalizeArray(value) {
    if (Array.isArray(value)) return value;

    if (value && typeof value === "object") {
        return Object.values(value);
    }

    return [];
}

function normalizeTeacher(teacher, key) {
    return {
        ...teacher,
        id: Number.isNaN(Number(key)) ? key : Number(key),
        languages: normalizeArray(teacher.languages),
        levels: normalizeArray(teacher.levels),
        conditions: normalizeArray(teacher.conditions),
        reviews: normalizeArray(teacher.reviews),
    };
}

export async function getTeachers(lastKey = null) {
    const teachersRef = ref(database, "teachers");

    const teachersQuery = query(
        teachersRef,
        orderByKey(),
        ...(lastKey !== null ? [startAfter(String(lastKey))] : []),
        limitToFirst(TEACHERS_PER_PAGE + 1)
    );

    const snapshot = await get(teachersQuery);

    if (!snapshot.exists()) {
        return { teachers: [], lastKey: null };
    }

    const allTeachers = [];

    snapshot.forEach((childSnapshot) => {
        allTeachers.push(
            normalizeTeacher(childSnapshot.val(), childSnapshot.key)
        );
    });

    const hasMore = allTeachers.length > TEACHERS_PER_PAGE;
    const teachers = allTeachers.slice(0, TEACHERS_PER_PAGE);

    return {
        teachers,
        lastKey: hasMore
            ? String(teachers[teachers.length - 1].id)
            : null,
    };
}

export async function getAllTeachers() {
    const teachersRef = ref(database, "teachers");
    const snapshot = await get(teachersRef);

    if (!snapshot.exists()) return [];

    const data = snapshot.val();

    return Object.entries(data).map(([key, teacher]) =>
        normalizeTeacher(teacher, key)
    );
}
