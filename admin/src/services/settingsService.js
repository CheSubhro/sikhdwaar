
import api from "./api";

// Get Website Settings
export const getWebsiteSettings = async () => {
    const response = await api.get("/settings/admin");
    return response.data;
};

// Update text and other settings
export const updateWebsiteSettings = async (data) => {
    const response = await api.patch("/settings/admin", data);
    return response.data;
};

// Upload Logo and Favicon
export const uploadSettingsAssets = async ({ logo, favicon }) => {
    const formData = new FormData();

    if (logo) {
        formData.append("logo", logo);
    }

    if (favicon) {
        formData.append("favicon", favicon);
    }

    const response = await api.patch("/settings/admin", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return response.data;
};
