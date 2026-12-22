
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { saveTrialRequest } from "../services/trialService";
import "./TrialLessonModal.css";

const schema = yup.object({
    reason: yup.string().required("Please select a reason"),
    name: yup.string().trim().required("Name is required"),
    email: yup
        .string()
        .trim()
        .email("Enter a valid email")
        .required("Email is required"),
    phone: yup
        .string()
        .trim()
        .required("Phone number is required")
        .matches(/^[+]?[\d\s()-]{7,20}$/, "Enter a valid phone number"),
});

function TrialLessonModal({ teacher, onClose }) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            reason: "Career and business",
            name: "",
            email: "",
            phone: "",
        },
    });

    useEffect(() => {
        function handleKeyDown(event) {
            if (event.key === "Escape") {
                onClose();
            }
        }

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [onClose]);

    async function onSubmit(data) {
        try {
            await saveTrialRequest(data, teacher);
            alert("Your trial lesson request has been submitted!");
            onClose();
        } catch (error) {
            console.error("Failed to submit trial lesson request:", error);
            alert("Something went wrong. Please try again.");
        }
    }

    const reasons = [
        "Career and business",
        "Lesson for kids",
        "Living abroad",
        "Exams and coursework",
        "Culture, travel or hobby",
    ];

    return (
        <div className="trial-backdrop" onClick={onClose}>
            <div
                className="trial-modal"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    type="button"
                    className="trial-close"
                    onClick={onClose}
                    aria-label="Close modal"
                >
                    &times;
                </button>

                <h2>Book trial lesson</h2>

                <p className="trial-description">
                    Our experienced tutor will assess your current language
                    level, discuss your learning goals, and tailor the lesson
                    to your specific needs.
                </p>

                <div className="trial-teacher">
                    <img
                        src={teacher.avatar_url}
                        alt={`${teacher.name} ${teacher.surname}`}
                    />

                    <div>
                        <span>Your teacher</span>
                        <h3>
                            {teacher.name} {teacher.surname}
                        </h3>
                    </div>
                </div>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <fieldset className="reason-fieldset">
                        <legend>
                            What is your main reason for learning English?
                        </legend>

                        <div className="reason-options">
                            {reasons.map((reason) => (
                                <label key={reason} className="reason-option">
                                    <input
                                        type="radio"
                                        value={reason}
                                        {...register("reason")}
                                    />
                                    <span>{reason}</span>
                                </label>
                            ))}
                        </div>

                        {errors.reason && (
                            <span className="form-error">
                                {errors.reason.message}
                            </span>
                        )}
                    </fieldset>

                    <div className="trial-inputs">
                        <input
                            type="text"
                            placeholder="Full Name"
                            aria-label="Full Name"
                            autoComplete="name"
                            {...register("name")}
                        />

                        {errors.name && (
                            <span className="form-error">
                                {errors.name.message}
                            </span>
                        )}

                        <input
                            type="email"
                            placeholder="Email"
                            aria-label="Email"
                            autoComplete="email"
                            {...register("email")}
                        />

                        {errors.email && (
                            <span className="form-error">
                                {errors.email.message}
                            </span>
                        )}

                        <input
                            type="tel"
                            placeholder="Phone number"
                            aria-label="Phone number"
                            autoComplete="tel"
                            {...register("phone")}
                        />

                        {errors.phone && (
                            <span className="form-error">
                                {errors.phone.message}
                            </span>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="trial-submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Please wait..." : "Book"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default TrialLessonModal;
