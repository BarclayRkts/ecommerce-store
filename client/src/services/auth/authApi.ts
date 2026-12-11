
import { getCookie } from "../../utils/helper";

const API_BASE_URL = "http://localhost:8000";


const getCsrfToken = async () => {
try {
    const response = await fetch(`${API_BASE_URL}/users/csrf/`, {
    method: "GET",
    credentials: "include",
    });
    return response.ok;
} catch (error) {
    console.error("Error fetching CSRF token:", error);
    return false;
}
}

const login = async (username: string, password: string) => {
try {
    const response = await fetch(`${API_BASE_URL}/users/login/`, {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": getCookie("csrftoken") || "",
    },
    credentials: "include",
    body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
    const data = await response.json();
    throw new Error(data.error || "Login failed");
    }

    return { ok: true };
} catch (error) {
    console.error("Login error:", error);
    throw error;
}
}

const logout = async () => {
try {
    const response = await fetch(`${API_BASE_URL}/users/logout/`, {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": getCookie("csrftoken") || "",
    },
    credentials: "include",
    });

    return response.ok;
} catch (error) {
    console.error("Logout error:", error);
    throw error;
}
}

export { getCsrfToken, login, logout };

