
import api from "./api";

// Get all Posts with search, type, status and pagination
export const getPosts = async (params = {}) => {
    const response = await api.get("/posts/admin", { params });
    return response.data;
};

// Get single Post
export const getPostById = async (postId) => {
    const response = await api.get(`/posts/admin/${postId}`);
    return response.data;
};

// Create Post
export const createPost = async (formData) => {
    const response = await api.post("/posts/admin", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return response.data;
};

// Update Post
export const updatePost = async (postId, formData) => {
    const response = await api.patch(
        `/posts/admin/${postId}`,
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};

// Delete Post
export const deletePost = async (postId) => {
    const response = await api.delete(`/posts/admin/${postId}`);
    return response.data;
};
