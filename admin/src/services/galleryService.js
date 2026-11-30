
import api from "./api";

// Get all Gallery Images
export const getGallery = async (params = {}) => {
    const response = await api.get("/gallery/admin", { params });
    return response.data;
};

// Get single Gallery Image
export const getGalleryById = async (galleryId) => {
    const response = await api.get(`/gallery/admin/${galleryId}`);
    return response.data;
};

// Create Gallery Image
export const createGallery = async (formData) => {
    const response = await api.post("/gallery/admin", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return response.data;
};

// Update Gallery Image
export const updateGallery = async (galleryId, formData) => {
    const response = await api.patch(
        `/gallery/admin/${galleryId}`,
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};

// Delete Gallery Image
export const deleteGallery = async (galleryId) => {
    const response = await api.delete(`/gallery/admin/${galleryId}`);
    return response.data;
};
