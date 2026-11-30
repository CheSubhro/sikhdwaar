
import { useEffect, useState } from "react";
import {
    Badge,
    Divider,
    Grid,
    Group,
    Image,
    Paper,
    Stack,
    Text,
    Title,
} from "@mantine/core";
import {
    IconArrowLeft,
    IconCalendar,
    IconEdit,
    IconFileText,
    IconStar,
} from "@tabler/icons-react";
import { useNavigate, useParams } from "react-router-dom";

import { Button, Spinner } from "../components/common";
import { getPostById } from "../services/postService";

const ViewPost = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPost = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getPostById(id);

                const postData =
                    response?.data?.post ||
                    response?.data ||
                    response?.post ||
                    response;

                setPost(postData);
            } catch (err) {
                setError(
                    err?.response?.data?.message ||
                    "Failed to load post details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [id]);

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };

    const getTypeColor = (type) => {
        const colors = {
            article: "blue",
            news: "orange",
            event: "grape",
        };

        return colors[type] || "gray";
    };

    if (loading) {
        return <Spinner />;
    }

    if (error || !post) {
        return (
            <Stack gap="md">
                <Button
                    variant="outline"
                    leftSection={<IconArrowLeft size={16} />}
                    onClick={() => navigate("/posts")}
                >
                    Back to Posts
                </Button>

                <Paper withBorder p="xl" radius="md">
                    <Text c="red">
                        {error || "Post not found."}
                    </Text>
                </Paper>
            </Stack>
        );
    }

    return (
        <Stack gap="lg">
            <Group justify="space-between" align="center">
                <div>
                    <Title order={2}>Post Details</Title>
                    <Text size="sm" c="dimmed" mt={4}>
                        View complete post information.
                    </Text>
                </div>

                <Group>
                    <Button
                        variant="outline"
                        leftSection={<IconArrowLeft size={16} />}
                        onClick={() => navigate("/posts")}
                    >
                        Back
                    </Button>

                    <Button
                        leftSection={<IconEdit size={16} />}
                        onClick={() => navigate(`/posts/${id}/edit`)}
                    >
                        Edit Post
                    </Button>
                </Group>
            </Group>

            <Paper withBorder radius="md" p="lg">
                <Stack gap="md">
                    {post.coverImage?.url && (
                        <Image
                            src={post.coverImage.url}
                            alt={post.title}
                            radius="md"
                            h={320}
                            fit="cover"
                        />
                    )}

                    <Group gap="xs">
                        <Badge
                            color={getTypeColor(post.type)}
                            variant="light"
                            size="lg"
                        >
                            {post.type || "Post"}
                        </Badge>

                        <Badge
                            color={post.published ? "green" : "gray"}
                            variant="light"
                            size="lg"
                        >
                            {post.published ? "Published" : "Draft"}
                        </Badge>

                        {post.isFeatured && (
                            <Badge
                                color="yellow"
                                variant="light"
                                leftSection={<IconStar size={12} />}
                            >
                                Featured
                            </Badge>
                        )}
                    </Group>

                    <Title order={2}>
                        {post.title || "Untitled Post"}
                    </Title>

                    <Text size="sm" c="dimmed">
                        Slug: {post.slug || "—"}
                    </Text>

                    {post.shortDescription && (
                        <Text size="md" c="dimmed">
                            {post.shortDescription}
                        </Text>
                    )}

                    <Divider />

                    <Grid>
                        <Grid.Col span={{ base: 12, sm: 6 }}>
                            <Group gap="xs">
                                <IconFileText size={18} />
                                <Text size="sm" fw={500}>
                                    Post Type
                                </Text>
                            </Group>
                            <Text size="sm" c="dimmed" mt={4}>
                                {post.type || "—"}
                            </Text>
                        </Grid.Col>

                        <Grid.Col span={{ base: 12, sm: 6 }}>
                            <Group gap="xs">
                                <IconCalendar size={18} />
                                <Text size="sm" fw={500}>
                                    Event Date
                                </Text>
                            </Group>
                            <Text size="sm" c="dimmed" mt={4}>
                                {post.type === "event"
                                    ? formatDate(post.eventDate)
                                    : "Not applicable"}
                            </Text>
                        </Grid.Col>

                        <Grid.Col span={{ base: 12, sm: 6 }}>
                            <Text size="sm" fw={500}>
                                Created At
                            </Text>
                            <Text size="sm" c="dimmed" mt={4}>
                                {formatDate(post.createdAt)}
                            </Text>
                        </Grid.Col>

                        <Grid.Col span={{ base: 12, sm: 6 }}>
                            <Text size="sm" fw={500}>
                                Last Updated
                            </Text>
                            <Text size="sm" c="dimmed" mt={4}>
                                {formatDate(post.updatedAt)}
                            </Text>
                        </Grid.Col>
                    </Grid>
                </Stack>
            </Paper>

            <Paper withBorder radius="md" p="lg">
                <Stack gap="md">
                    <Title order={4}>Post Content</Title>

                    <Text
                        size="sm"
                        style={{
                            whiteSpace: "pre-wrap",
                            lineHeight: 1.8,
                        }}
                    >
                        {post.content || "No content available."}
                    </Text>
                </Stack>
            </Paper>

            <Group justify="flex-end">
                <Button
                    variant="outline"
                    onClick={() => navigate("/posts")}
                >
                    Back to Posts
                </Button>

                <Button
                    leftSection={<IconEdit size={16} />}
                    onClick={() => navigate(`/posts/${id}/edit`)}
                >
                    Edit Post
                </Button>
            </Group>
        </Stack>
    );
};

export default ViewPost;
