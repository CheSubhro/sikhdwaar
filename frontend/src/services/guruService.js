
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

export const getGuruById = async (id) => {
    const response = await getGurus({
        page: 1,
        limit: 100,
    });

    const payload =
        response?.data?.data ||
        response?.data ||
        response;

    const gurus = Array.isArray(payload)
        ? payload
        : payload?.gurus ||
          payload?.items ||
          payload?.results ||
          [];

    const guru = gurus.find(
        (item) => String(item._id || item.id) === String(id)
    );

    if (!guru) {
        throw new Error("Sikh Guru not found.");
    }

    return guru;
};



