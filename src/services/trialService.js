
import { ref, push, set } from "firebase/database";
import { database } from "../firebase/firebase";

export async function saveTrialRequest(data, teacher) {
    const requestRef = push(ref(database, "trialRequests"));

    await set(requestRef, {
        ...data,
        teacherId: teacher.id,
        teacherName: `${teacher.name} ${teacher.surname}`,
        createdAt: Date.now(),
    });
}
