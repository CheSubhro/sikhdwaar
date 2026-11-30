
import api from "./api";

// Get all Gurus with search, status and pagination
export const getGurus = async (params = {}) => {
    const response = await api.get("/gurus/admin", { params });
    return response.data;
};

// Get single Guru
export const getGuruById = async (guruId) => {
    const response = await api.get(`/gurus/admin/${guruId}`);
    return response.data;
};

// Create Guru
export const createGuru = async (formData) => {
    const response = await api.post("/gurus/admin", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return response.data;
};

// Update Guru
export const updateGuru = async (guruId, formData) => {
    const response = await api.patch(
        `/gurus/admin/${guruId}`,
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};

// Delete Guru
export const deleteGuru = async (guruId) => {
    const response = await api.delete(`/gurus/admin/${guruId}`);
    return response.data;
};
