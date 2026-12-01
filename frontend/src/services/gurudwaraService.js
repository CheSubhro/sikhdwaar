
import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1",
});

// Home Page - Featured Gurudwaras
export const getFeaturedGurudwaras = async () => {
    const response = await api.get("/gurudwaras", {
        params: {
            isFeatured: true,
            limit: 3,
            page: 1,
        },
    });

    return response.data;
};

// Gurudwara Directory - All Gurudwaras
export const getGurudwaras = async () => {
    const response = await api.get("/gurudwaras", {
        params: {
            page: 1,
            limit: 100,
        },
    });

    return response.data;
};

// Gurudwara Details
export const getGurudwaraById = async (id) => {
    const response = await getGurudwaras({
        page: 1,
        limit: 100,
    });

    const payload =
        response?.data?.data ||
        response?.data ||
        response;

    const gurudwaras = Array.isArray(payload)
        ? payload
        : payload?.gurudwaras ||
          payload?.items ||
          payload?.results ||
          [];

    const gurudwara = gurudwaras.find(
        (item) => String(item._id || item.id) === String(id)
    );

    if (!gurudwara) {
        throw new Error("Gurudwara not found.");
    }

    return gurudwara;
};