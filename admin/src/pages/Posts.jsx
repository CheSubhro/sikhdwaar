
import { useCallback, useEffect, useState } from "react";
import {
    ActionIcon,
    Badge,
    Group,
    Paper,
    Select,
    Stack,
    Table,
    Text,
    TextInput,
    Title,
    Tooltip,
} from "@mantine/core";
import {
    IconEdit,
    IconEye,
    IconPlus,
    IconRefresh,
    IconSearch,
    IconTrash,
    IconNews,
} from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";

import { Button, ConfirmModal, EmptyState, Spinner } from "../components/common";
import {
    deletePost,
    getPosts,
} from "../services/postService";

const Posts = () => {
    const navigate = useNavigate();

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [type, setType] = useState(null);
    const [status, setStatus] = useState(null);
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({
        total: 0,
        totalPages: 1,
    });

    const [deleteModal, setDeleteModal] = useState(false);
    const [selectedPost, setSelectedPost] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const fetchPosts = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const params = {
                page,
                limit: 10,
                ...(search.trim() && { search: search.trim() }),
                ...(type && { type }),
                ...(status && { status }),
            };

            const response = await getPosts(params);
            const data = response?.data || response;

            setPosts(data?.posts || []);
            setPagination({
                total: data?.pagination?.total || 0,
                totalPages: data?.pagination?.totalPages || 1,
            });
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                "Failed to load posts. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }, [page, search, type, status]);

    useEffect(() => {
        fetchPosts();
    }, [fetchPosts]);

    const handleDelete = async () => {
        if (!selectedPost?._id) return;

        try {
            setDeleting(true);
            await deletePost(selectedPost._id);
            setDeleteModal(false);
            setSelectedPost(null);
            fetchPosts();
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                "Failed to delete post."
            );
        } finally {
            setDeleting(false);
        }
    };


    const getStatusColor = (post) => {
        return post.status === "published" ? "green" : "gray";
    };

    const getStatusLabel = (post) => {
        return post.status === "published" ? "Published" : "Draft";
    };

    const getTypeColor = (postType) => {
        const colors = {
            article: "blue",
            news: "orange",
            event: "grape",
        };

        return colors[postType] || "gray";
    };

    return (
        <Stack gap="lg">
            <Group justify="space-between" align="center">
                <div>
                    <Title order={2}>Posts Management</Title>
                    <Text size="sm" c="dimmed" mt={4}>
                        Manage articles, news and events.
                    </Text>
                </div>

                <Group>
                    <Button
                        variant="outline"
                        leftSection={<IconRefresh size={16} />}
                        onClick={fetchPosts}
                    >
                        Refresh
                    </Button>

                    <Button
                        leftSection={<IconPlus size={16} />}
                        onClick={() => navigate("/posts/create")}
                    >
                        Add Post
                    </Button>
                </Group>
            </Group>

            <Paper withBorder p="md" radius="md">
                <Group grow align="end">
                    <TextInput
                        label="Search Posts"
                        placeholder="Search by title..."
                        leftSection={<IconSearch size={16} />}
                        value={search}
                        onChange={(event) => {
                            setSearch(event.currentTarget.value);
                            setPage(1);
                        }}
                    />

                    <Select
                        label="Post Type"
                        placeholder="All Types"
                        clearable
                        value={type}
                        onChange={(value) => {
                            setType(value);
                            setPage(1);
                        }}
                        data={[
                            { value: "article", label: "Article" },
                            { value: "news", label: "News" },
                            { value: "event", label: "Event" },
                        ]}
                    />

                    <Select
                        label="Publication Status"
                        placeholder="All Status"
                        clearable
                        value={status}
                        onChange={(value) => {
                            setStatus(value);
                            setPage(1);
                        }}
                        data={[
                            { value: "published", label: "Published" },
                            { value: "draft", label: "Draft" },
                        ]}
                    />
                </Group>
            </Paper>

            <Paper withBorder radius="md" p="md">
                <Group justify="space-between" mb="md">
                    <Title order={4}>All Posts</Title>
                    <Badge variant="light">
                        {pagination.total} Posts
                    </Badge>
                </Group>

                {loading ? (
                    <Spinner />
                ) : error ? (
                    <EmptyState
                        title="Unable to load posts"
                        description={error}
                    />
                ) : posts.length === 0 ? (
                    <EmptyState
                        icon={<IconNews size={36} />}
                        title="No posts found"
                        description="There are no posts matching your filters."
                    />
                ) : (
                    <>
                        <Table.ScrollContainer minWidth={850}>
                            <Table verticalSpacing="md" highlightOnHover>
                                <Table.Thead>
                                    <Table.Tr>
                                        <Table.Th>Post</Table.Th>
                                        <Table.Th>Type</Table.Th>
                                        <Table.Th>Status</Table.Th>
                                        <Table.Th>Event Date</Table.Th>
                                        <Table.Th>Created</Table.Th>
                                        <Table.Th ta="right">Actions</Table.Th>
                                    </Table.Tr>
                                </Table.Thead>

                                <Table.Tbody>
                                    {posts.map((post) => (
                                        <Table.Tr key={post._id}>
                                            <Table.Td>
                                                <Text fw={600} size="sm">
                                                    {post.title || "Untitled"}
                                                </Text>
                                                <Text size="xs" c="dimmed">
                                                    {post.slug || "—"}
                                                </Text>
                                            </Table.Td>

                                            <Table.Td>
                                                <Badge
                                                    color={getTypeColor(post.type)}
                                                    variant="light"
                                                >
                                                    {post.type || "—"}
                                                </Badge>
                                            </Table.Td>

                                            <Table.Td>
                                                <Badge
                                                    color={getStatusColor(post)}
                                                    variant="light"
                                                >
                                                    {getStatusLabel(post)}
                                                </Badge>
                                            </Table.Td>

                                            <Table.Td>
                                                <Text size="sm">
                                                    {post.eventDate
                                                        ? new Date(post.eventDate).toLocaleDateString("en-IN")
                                                        : "—"}
                                                </Text>
                                            </Table.Td>

                                            <Table.Td>
                                                <Text size="sm">
                                                    {post.createdAt
                                                        ? new Date(post.createdAt).toLocaleDateString("en-IN")
                                                        : "—"}
                                                </Text>
                                            </Table.Td>

                                            <Table.Td>
                                                <Group justify="flex-end" gap="xs">
                                                    <Tooltip label="View">
                                                        <ActionIcon
                                                            variant="light"
                                                            color="blue"
                                                            onClick={() =>
                                                                navigate(`/posts/${post._id}`)
                                                            }
                                                        >
                                                            <IconEye size={17} />
                                                        </ActionIcon>
                                                    </Tooltip>

                                                    <Tooltip label="Edit">
                                                        <ActionIcon
                                                            variant="light"
                                                            color="orange"
                                                            onClick={() =>
                                                                navigate(`/posts/${post._id}/edit`)
                                                            }
                                                        >
                                                            <IconEdit size={17} />
                                                        </ActionIcon>
                                                    </Tooltip>

                                                    <Tooltip label="Delete">
                                                        <ActionIcon
                                                            variant="light"
                                                            color="red"
                                                            onClick={() => {
                                                                setSelectedPost(post);
                                                                setDeleteModal(true);
                                                            }}
                                                        >
                                                            <IconTrash size={17} />
                                                        </ActionIcon>
                                                    </Tooltip>
                                                </Group>
                                            </Table.Td>
                                        </Table.Tr>
                                    ))}
                                </Table.Tbody>
                            </Table>
                        </Table.ScrollContainer>

                        <Group justify="space-between" mt="lg">
                            <Text size="sm" c="dimmed">
                                Total: {pagination.total} posts
                            </Text>

                            <Group gap="xs">
                                <Button
                                    size="sm"
                                    variant="outline"
                                    disabled={page <= 1}
                                    onClick={() => setPage((prev) => prev - 1)}
                                >
                                    Previous
                                </Button>

                                <Text size="sm">
                                    Page {page} of {pagination.totalPages}
                                </Text>

                                <Button
                                    size="sm"
                                    variant="outline"
                                    disabled={page >= pagination.totalPages}
                                    onClick={() => setPage((prev) => prev + 1)}
                                >
                                    Next
                                </Button>
                            </Group>
                        </Group>
                    </>
                )}
            </Paper>

            <ConfirmModal
                opened={deleteModal}
                onClose={() => {
                    setDeleteModal(false);
                    setSelectedPost(null);
                }}
                title="Delete Post"
                message={`Are you sure you want to delete "${selectedPost?.title || "this post"}"? This action cannot be undone.`}
                onConfirm={handleDelete}
                loading={deleting}
            />
        </Stack>
    );
};

export default Posts;
