
import axios from "axios";

const api = axios.create({
    baseURL:
        import.meta.env.VITE_API_BASE_URL ||
        "http://localhost:8000/api/v1",
});

// Home Page: Latest 3 Posts
export const getLatestPosts = async () => {
    const response = await api.get("/posts", {
        params: {
            limit: 3,
            page: 1,
        },
    });

    return response.data;
};

// Articles & News Page: Posts Listing
export const getPosts = async (params = {}) => {
    const response = await api.get("/posts", {
        params: {
            limit: 100,
            page: 1,
            ...params,
        },
    });

    return response.data;
};

export const getPostById = async (id) => {
    const response = await getPosts({ page: 1, limit: 100 });

    const payload =
        response?.data?.data ||
        response?.data ||
        response;

    const posts = Array.isArray(payload)
        ? payload
        : payload?.posts ||
          payload?.items ||
          payload?.results ||
          [];

    const post = posts.find(
        (item) =>
            String(item._id || item.id || item.slug) === String(id)
    );

    if (!post) {
        throw new Error("Article not found.");
    }

    return post;
};

