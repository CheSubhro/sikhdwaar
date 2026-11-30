
import api from "./api";

// Get all Contact Submissions
export const getContacts = async (params = {}) => {
    const response = await api.get("/contacts/admin", { params });
    return response.data;
};

// Get Contact by ID
export const getContactById = async (contactId) => {
    const response = await api.get(`/contacts/admin/${contactId}`);
    return response.data;
};

// Update Contact Status
export const updateContact = async (contactId, data) => {
    const response = await api.patch(
        `/contacts/admin/${contactId}`,
        data
    );
    return response.data;
};

// Delete Contact
export const deleteContact = async (contactId) => {
    const response = await api.delete(`/contacts/admin/${contactId}`);
    return response.data;
};
