import { ref, get, query, orderByKey, limitToFirst, startAfter } from "firebase/database";
import { database } from "../firebase/firebase";

const TEACHERS_PER_PAGE = 4;

export async function getTeachers(lastKey = null) {
    const teachersRef = ref(database, "teachers");

    const teachersQuery = query(
        teachersRef,
        orderByKey(),
        ...(lastKey ? [startAfter(lastKey)] : []),
        limitToFirst(TEACHERS_PER_PAGE)
    );

    const snapshot = await get(teachersQuery);

    if (!snapshot.exists()) {
        return {
            teachers: [],
            lastKey: null,
        };
    }

    const data = snapshot.val();
    const keys = Object.keys(data);

    const teachers = keys.map((key) => ({
        id: key,
        ...data[key],
    }));

    return {
        teachers,
        lastKey: keys[keys.length - 1],
    };
}