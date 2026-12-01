
import axios from "axios";

const api = axios.create({
    baseURL:
        import.meta.env.VITE_API_BASE_URL ||
        "http://localhost:8000/api/v1",
});

export const submitContactMessage = async (formData) => {
    const response = await api.post("/contacts", formData);
    return response.data;
};
