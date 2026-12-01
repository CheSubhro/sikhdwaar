
import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1",
});

export const getGalleryPreview = async () => {
    const response = await api.get("/gallery", {
        params: {
            limit: 5,
            page: 1,
        },
    });

    return response.data;
};


export const getGalleryItems = async (params = {}) => {
    const response = await api.get("/gallery", {
        params: {
            limit: 100,
            page: 1,
            ...params,
        },
    });

    return response.data;
};

