
import api from "./api";

// Get all Admin Users
export const getAdmins = async (params = {}) => {
    const response = await api.get("/admin/users", { params });
    return response.data;
};

// Get Admin by ID
export const getAdminById = async (userId) => {
    const response = await api.get(`/admin/users/${userId}`);
    return response.data;
};

// Create Admin
export const createAdmin = async (data) => {
    const response = await api.post("/admin/users", data);
    return response.data;
};

// Update Admin
export const updateAdmin = async (userId, data) => {
    const response = await api.patch(`/admin/users/${userId}`, data);
    return response.data;
};

// Update Admin Role
export const updateAdminRole = async (userId, role) => {
    const response = await api.patch(
        `/admin/users/${userId}/role`,
        { role }
    );
    return response.data;
};

// Update Admin Status
export const updateAdminStatus = async (userId, isActive) => {
    const response = await api.patch(
        `/admin/users/${userId}/status`,
        { isActive }
    );
    return response.data;
};

// Delete Admin
export const deleteAdmin = async (userId) => {
    const response = await api.delete(`/admin/users/${userId}`);
    return response.data;
};
