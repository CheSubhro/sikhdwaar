
import { useEffect, useState } from "react";
import {
    FileInput,
    Image,
    Paper,
    Select,
    Stack,
    Switch,
    Text,
    TextInput,
    Textarea,
    Title,
    Group,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { notifications } from "@mantine/notifications";
import {
    IconArrowLeft,
    IconDeviceFloppy,
} from "@tabler/icons-react";
import { useNavigate, useParams } from "react-router-dom";

import { Button, Spinner } from "../components/common";
import {
    createGallery,
    getGalleryById,
    updateGallery,
} from "../services/galleryService";

const GalleryForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = Boolean(id);

    const [loading, setLoading] = useState(isEdit);
    const [saving, setSaving] = useState(false);
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState("");

    const form = useForm({
        initialValues: {
            title: "",
            caption: "",
            description: "",
            altText: "",
            category: "",
            album: "",
            tags: "",
            displayOrder: 0,
            status: "draft",
            isFeatured: false,
        },
        validate: {
            title: (value) =>
                value.trim().length < 2
                    ? "Title must be at least 2 characters"
                    : null,
            category: (value) =>
                !value.trim()
                    ? "Category is required"
                    : null,
        },
    });

    useEffect(() => {
        if (!isEdit) return;

        const fetchGalleryItem = async () => {
            try {
                setLoading(true);

                const response = await getGalleryById(id);

                const item =
                    response?.data?.galleryItem ||
                    response?.data?.gallery ||
                    response?.data ||
                    response?.gallery ||
                    response;

                form.setValues({
                    title: item.title || "",
                    caption: item.caption || "",
                    description: item.description || "",
                    altText: item.altText || "",
                    category: item.category || "",
                    album: item.album || "",
                    tags: Array.isArray(item.tags)
                        ? item.tags.join(", ")
                        : item.tags || "",
                    displayOrder: item.displayOrder ?? 0,
                    status: item.status || "draft",
                    isFeatured: Boolean(item.isFeatured),
                });

                setImagePreview(item.image?.url || "");
            } catch (error) {
                notifications.show({
                    title: "Error",
                    message:
                        error?.response?.data?.message ||
                        "Failed to load gallery image.",
                    color: "red",
                });
            } finally {
                setLoading(false);
            }
        };

        fetchGalleryItem();
    }, [id]);

    useEffect(() => {
        if (!imageFile) return;

        const previewUrl = URL.createObjectURL(imageFile);
        setImagePreview(previewUrl);

        return () => URL.revokeObjectURL(previewUrl);
    }, [imageFile]);

    const handleSubmit = async (values) => {
        if (!isEdit && !imageFile) {
            notifications.show({
                title: "Image Required",
                message: "Please select a gallery image.",
                color: "red",
            });
            return;
        }

        try {
            setSaving(true);

            const formData = new FormData();

            formData.append("title", values.title.trim());
            formData.append("caption", values.caption);
            formData.append("description", values.description);
            formData.append("altText", values.altText);
            formData.append("category", values.category.trim());
            formData.append("album", values.album.trim());

            const tags = values.tags
                .split(",")
                .map((tag) => tag.trim())
                .filter(Boolean);

            formData.append("tags", JSON.stringify(tags));
            formData.append(
                "displayOrder",
                String(values.displayOrder)
            );
            formData.append("status", values.status);
            formData.append(
                "isFeatured",
                String(values.isFeatured)
            );

            if (imageFile) {
                formData.append("image", imageFile);
            }

            if (isEdit) {
                await updateGallery(id, formData);
            } else {
                await createGallery(formData);
            }

            notifications.show({
                title: "Success",
                message: isEdit
                    ? "Gallery image updated successfully."
                    : "Gallery image added successfully.",
                color: "green",
            });

            navigate("/gallery");
        } catch (error) {
            notifications.show({
                title: "Error",
                message:
                    error?.response?.data?.message ||
                    "Failed to save gallery image.",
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
                        {isEdit
                            ? "Edit Gallery Image"
                            : "Add Gallery Image"}
                    </Title>

                    <Text size="sm" c="dimmed" mt={4}>
                        Manage image details and publishing settings.
                    </Text>
                </div>

                <Button
                    variant="outline"
                    leftSection={<IconArrowLeft size={16} />}
                    onClick={() => navigate("/gallery")}
                >
                    Back to Gallery
                </Button>
            </Group>

            <form onSubmit={form.onSubmit(handleSubmit)}>
                <Stack gap="lg">
                    {/* Image Upload */}
                    <Paper withBorder p="lg" radius="md">
                        <Stack gap="md">
                            <Title order={4}>Gallery Image</Title>

                            {imagePreview && (
                                <Image
                                    src={imagePreview}
                                    alt="Gallery preview"
                                    h={280}
                                    radius="md"
                                    fit="contain"
                                    bg="gray.1"
                                />
                            )}

                            <FileInput
                                label="Upload Image"
                                placeholder="Choose an image"
                                accept="image/png,image/jpeg,image/webp"
                                clearable
                                value={imageFile}
                                onChange={setImageFile}
                                required={!isEdit}
                            />

                            <Text size="xs" c="dimmed">
                                Supported formats: JPG, PNG and WEBP.
                                {isEdit &&
                                    " Leave empty to keep the existing image."}
                            </Text>
                        </Stack>
                    </Paper>

                    {/* Image Information */}
                    <Paper withBorder p="lg" radius="md">
                        <Stack gap="md">
                            <Title order={4}>Image Information</Title>

                            <TextInput
                                label="Title"
                                placeholder="Enter image title"
                                required
                                {...form.getInputProps("title")}
                            />

                            <TextInput
                                label="Caption"
                                placeholder="Enter image caption"
                                {...form.getInputProps("caption")}
                            />

                            <Textarea
                                label="Description"
                                placeholder="Write image description..."
                                minRows={4}
                                autosize
                                {...form.getInputProps("description")}
                            />

                            <TextInput
                                label="Alt Text"
                                placeholder="Describe the image for accessibility"
                                {...form.getInputProps("altText")}
                            />

                            <Group grow>
                                <TextInput
                                    label="Category"
                                    placeholder="e.g. Gurudwara, Events, Festivals"
                                    required
                                    {...form.getInputProps("category")}
                                />

                                <TextInput
                                    label="Album"
                                    placeholder="e.g. Gurpurab 2027"
                                    {...form.getInputProps("album")}
                                />
                            </Group>

                            <TextInput
                                label="Tags"
                                placeholder="gurudwara, sikhism, gurpurab"
                                description="Separate multiple tags with commas."
                                {...form.getInputProps("tags")}
                            />
                        </Stack>
                    </Paper>

                    {/* Display Settings */}
                    <Paper withBorder p="lg" radius="md">
                        <Stack gap="md">
                            <Title order={4}>Display Settings</Title>

                            <TextInput
                                label="Display Order"
                                type="number"
                                {...form.getInputProps("displayOrder")}
                            />

                            <Select
                                label="Publication Status"
                                data={[
                                    {
                                        value: "draft",
                                        label: "Draft",
                                    },
                                    {
                                        value: "published",
                                        label: "Published",
                                    },
                                ]}
                                {...form.getInputProps("status")}
                            />

                            <Switch
                                label="Featured Image"
                                description="Highlight this image in featured gallery sections."
                                color="brand"
                                {...form.getInputProps("isFeatured", {
                                    type: "checkbox",
                                })}
                            />
                        </Stack>
                    </Paper>

                    <Group justify="flex-end">
                        <Button
                            variant="outline"
                            onClick={() => navigate("/gallery")}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            loading={saving}
                            leftSection={
                                <IconDeviceFloppy size={16} />
                            }
                        >
                            {isEdit ? "Update Image" : "Save Image"}
                        </Button>
                    </Group>
                </Stack>
            </form>
        </Stack>
    );
};

export default GalleryForm;
