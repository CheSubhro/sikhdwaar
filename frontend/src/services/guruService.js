
import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1",
});

export const getFeaturedGurus = async () => {
    const response = await api.get("/gurus", {
        params: {
            isFeatured: true,
            limit: 3,
            page: 1,
        },
    });

    return response.data;
};

export const getGurus = async (params = {}) => {
    const response = await api.get("/gurus", { params });
    return response.data;
};


