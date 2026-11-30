
import { useEffect, useState } from "react";
import {
    Button as MantineButton,
    FileInput,
    Group,
    Image,
    Paper,
    Select,
    Stack,
    Switch,
    Text,
    TextInput,
    Textarea,
    Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { notifications } from "@mantine/notifications";
import { IconArrowLeft, IconDeviceFloppy } from "@tabler/icons-react";
import { useNavigate, useParams } from "react-router-dom";

import { Button, Spinner } from "../components/common";
import {
    createPost,
    getPostById,
    updatePost,
} from "../services/postService";

const PostForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = Boolean(id);

    const [loading, setLoading] = useState(isEdit);
    const [saving, setSaving] = useState(false);
    const [coverFile, setCoverFile] = useState(null);
    const [coverPreview, setCoverPreview] = useState("");

    const form = useForm({
        initialValues: {
            title: "",
            slug: "",
            type: "article",
            shortDescription: "",
            content: "",
            eventDate: null,
            published: false,
            isFeatured: false,
        },
        validate: {
            title: (value) =>
                value.trim().length < 3
                    ? "Title must be at least 3 characters"
                    : null,
            slug: (value) =>
                value.trim().length < 3
                    ? "Slug must be at least 3 characters"
                    : null,
            type: (value) =>
                !value ? "Please select a post type" : null,
            content: (value) =>
                value.trim().length < 10
                    ? "Content must be at least 10 characters"
                    : null,
        },
    });

    useEffect(() => {
        if (!isEdit) return;

        const fetchPost = async () => {
            try {
                setLoading(true);

                const response = await getPostById(id);
                const post =
                    response?.data?.post ||
                    response?.data ||
                    response?.post ||
                    response;

                form.setValues({
                    title: post.title || "",
                    slug: post.slug || "",
                    type: post.type || "article",
                    shortDescription: post.shortDescription || "",
                    content: post.content || "",
                    eventDate: post.eventDate
                        ? new Date(post.eventDate)
                        : null,
                    published: Boolean(post.published),
                    isFeatured: Boolean(post.isFeatured),
                });

                setCoverPreview(post.coverImage?.url || "");
            } catch (error) {
                notifications.show({
                    title: "Error",
                    message:
                        error?.response?.data?.message ||
                        "Failed to load post.",
                    color: "red",
                });
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [id]);

    useEffect(() => {
        if (!coverFile) return;

        const previewUrl = URL.createObjectURL(coverFile);
        setCoverPreview(previewUrl);

        return () => URL.revokeObjectURL(previewUrl);
    }, [coverFile]);

    const handleTitleChange = (value) => {
        form.setFieldValue("title", value);

        if (!isEdit) {
            const slug = value
                .toLowerCase()
                .trim()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, "");

            form.setFieldValue("slug", slug);
        }
    };

    const handleSubmit = async (values) => {
        try {
            setSaving(true);

            const formData = new FormData();

            formData.append("title", values.title.trim());
            formData.append("slug", values.slug.trim());
            formData.append("type", values.type);
            formData.append(
                "shortDescription",
                values.shortDescription
            );
            formData.append("content", values.content);
            formData.append("published", String(values.published));
            formData.append("isFeatured", String(values.isFeatured));

            if (values.type === "event" && values.eventDate) {
                formData.append(
                    "eventDate",
                    values.eventDate.toISOString()
                );
            }

            if (coverFile) {
                formData.append("coverImage", coverFile);
            }

            if (isEdit) {
                await updatePost(id, formData);
            } else {
                await createPost(formData);
            }

            notifications.show({
                title: "Success",
                message: isEdit
                    ? "Post updated successfully."
                    : "Post created successfully.",
                color: "green",
            });

            navigate("/posts");
        } catch (error) {
            notifications.show({
                title: "Error",
                message:
                    error?.response?.data?.message ||
                    "Failed to save post.",
                color: "red",
            });
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <Spinner />;
    }

    return (
        <Stack gap="lg">
            <Group justify="space-between">
                <div>
                    <Title order={2}>
                        {isEdit ? "Edit Post" : "Create New Post"}
                    </Title>
                    <Text size="sm" c="dimmed" mt={4}>
                        Create and manage articles, news and events.
                    </Text>
                </div>

                <Button
                    variant="outline"
                    leftSection={<IconArrowLeft size={16} />}
                    onClick={() => navigate("/posts")}
                >
                    Back to Posts
                </Button>
            </Group>

            <form onSubmit={form.onSubmit(handleSubmit)}>
                <Stack gap="lg">
                    <Paper withBorder p="lg" radius="md">
                        <Stack gap="md">
                            <Title order={4}>Post Information</Title>

                            <Select
                                label="Post Type"
                                placeholder="Select post type"
                                data={[
                                    { value: "article", label: "Article" },
                                    { value: "news", label: "News" },
                                    { value: "event", label: "Event" },
                                ]}
                                {...form.getInputProps("type")}
                            />

                            <TextInput
                                label="Post Title"
                                placeholder="Enter post title"
                                required
                                value={form.values.title}
                                onChange={(event) =>
                                    handleTitleChange(
                                        event.currentTarget.value
                                    )
                                }
                                error={form.errors.title}
                            />

                            <TextInput
                                label="Slug"
                                placeholder="post-url-slug"
                                required
                                {...form.getInputProps("slug")}
                            />

                            <Textarea
                                label="Short Description"
                                placeholder="Write a short description..."
                                minRows={3}
                                autosize
                                {...form.getInputProps("shortDescription")}
                            />

                            <Textarea
                                label="Post Content"
                                placeholder="Write your post content..."
                                minRows={10}
                                autosize
                                required
                                {...form.getInputProps("content")}
                            />

                            {form.values.type === "event" && (
                                <TextInput
                                    type="date"
                                    label="Event Date"
                                    value={
                                        form.values.eventDate
                                            ? new Date(form.values.eventDate)
                                                .toISOString()
                                                .slice(0, 10)
                                            : ""
                                    }
                                    onChange={(event) =>
                                        form.setFieldValue(
                                            "eventDate",
                                            event.currentTarget.value
                                                ? new Date(`${event.currentTarget.value}T00:00:00`)
                                                : null
                                        )
                                    }
                                />
                            )}
                        </Stack>
                    </Paper>

                    <Paper withBorder p="lg" radius="md">
                        <Stack gap="md">
                            <Title order={4}>Cover Image</Title>

                            {coverPreview && (
                                <Image
                                    src={coverPreview}
                                    alt="Post cover"
                                    radius="md"
                                    h={220}
                                    fit="cover"
                                />
                            )}

                            <FileInput
                                label="Upload Cover Image"
                                placeholder="Choose an image (optional)"
                                accept="image/png,image/jpeg,image/webp"
                                clearable
                                value={coverFile}
                                onChange={setCoverFile}
                            />

                            <Text size="xs" c="dimmed">
                                Cover image is optional. Supported formats:
                                JPG, PNG and WEBP.
                            </Text>
                        </Stack>
                    </Paper>

                    <Paper withBorder p="lg" radius="md">
                        <Stack gap="md">
                            <Title order={4}>Publishing Settings</Title>

                            <Switch
                                label="Published"
                                description="Enable this to publish the post."
                                color="brand"
                                {...form.getInputProps("published", {
                                    type: "checkbox",
                                })}
                            />

                            <Switch
                                label="Featured Post"
                                description="Mark this post as featured."
                                color="brand"
                                {...form.getInputProps("isFeatured", {
                                    type: "checkbox",
                                })}
                            />
                        </Stack>
                    </Paper>

                    <Group justify="flex-end">
                        <MantineButton
                            variant="default"
                            onClick={() => navigate("/posts")}
                            type="button"
                        >
                            Cancel
                        </MantineButton>

                        <Button
                            type="submit"
                            loading={saving}
                            leftSection={<IconDeviceFloppy size={16} />}
                        >
                            {isEdit ? "Update Post" : "Create Post"}
                        </Button>
                    </Group>
                </Stack>
            </form>
        </Stack>
    );
};

export default PostForm;
