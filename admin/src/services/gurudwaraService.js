
import api from "./api";

// Get all Gurudwaras with search, status and pagination
export const getGurudwaras = async (params = {}) => {
    const response = await api.get("/gurudwaras/admin", {
        params,
    });

    return response.data;
};

// Get single Gurudwara
export const getGurudwaraById = async (gurudwaraId) => {
    const response = await api.get(
        `/gurudwaras/admin/${gurudwaraId}`
    );

    return response.data;
};

// Create Gurudwara
export const createGurudwara = async (formData) => {
    const response = await api.post(
        "/gurudwaras/admin",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};

// Update Gurudwara
export const updateGurudwara = async (gurudwaraId, formData) => {
    const response = await api.patch(
        `/gurudwaras/admin/${gurudwaraId}`,
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};

// Delete Gurudwara
export const deleteGurudwara = async (gurudwaraId) => {
    const response = await api.delete(
        `/gurudwaras/admin/${gurudwaraId}`
    );

    return response.data;
};
