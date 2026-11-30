
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "@mantine/form";

import {
    Alert,
    Badge,
    Button,
    Divider,
    FileInput,
    Group,
    Image,
    Loader,
    Paper,
    SimpleGrid,
    Stack,
    Switch,
    TagsInput,
    Text,
    TextInput,
    Textarea,
    Title,
} from "@mantine/core";

import {
    IconArrowLeft,
    IconDeviceFloppy,
    IconPhoto,
    IconPlus,
    IconTrash,
} from "@tabler/icons-react";

import {
    createGuru,
    updateGuru,
    getGuruById,
} from "../services/guruService";

const initialValues = {
    name: "",
    slug: "",
    guruNumber: "",
    title: "",
    shortDescription: "",
    biography: "",
    teachings: [],
    contributions: [],
    birthDate: "",
    deathDate: "",
    birthPlace: "",
    family: {
        father: "",
        mother: "",
        spouse: "",
        children: [],
    },
    gurushipStartDate: "",
    gurushipEndDate: "",
    importantEvents: [],
    status: "draft",
    isFeatured: false,
};

const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toISOString().slice(0, 10);
};

const GuruForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    const isEdit = Boolean(id);

    const [loading, setLoading] = useState(isEdit);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const [coverImage, setCoverImage] = useState(null);
    const [galleryImages, setGalleryImages] = useState([]);
    const [existingCover, setExistingCover] = useState(null);
    const [existingImages, setExistingImages] = useState([]);

    const [coverPreview, setCoverPreview] = useState(null);
    const [galleryPreviews, setGalleryPreviews] = useState([]);

    const form = useForm({
        initialValues,
        validate: {
            name: (value) =>
                value.trim().length < 2
                    ? "Guru name must contain at least 2 characters."
                    : null,
            slug: (value) =>
                value.trim().length < 2
                    ? "Slug is required."
                    : null,
            biography: (value) =>
                value.trim().length < 10
                    ? "Biography must contain at least 10 characters."
                    : null,
        },
    });

    // Load existing Guru details
    useEffect(() => {
        if (!isEdit) {
            setLoading(false);
            return;
        }

        let active = true;

        const fetchGuru = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getGuruById(id);

                const guru =
                    response?.data?.guru ||
                    response?.data ||
                    response?.guru ||
                    response;

                if (!guru?._id) {
                    throw new Error("Guru information not found.");
                }

                if (!active) return;

                form.setValues({
                    name: guru.name || "",
                    slug: guru.slug || "",
                    guruNumber: guru.guruNumber || "",
                    title: guru.title || "",
                    shortDescription: guru.shortDescription || "",
                    biography: guru.biography || "",
                    teachings: guru.teachings || [],
                    contributions: guru.contributions || [],
                    birthDate: formatDate(guru.birthDate),
                    deathDate: formatDate(guru.deathDate),
                    birthPlace: guru.birthPlace || "",
                    family: {
                        father: guru.family?.father || "",
                        mother: guru.family?.mother || "",
                        spouse: guru.family?.spouse || "",
                        children: guru.family?.children || [],
                    },
                    gurushipStartDate: formatDate(
                        guru.gurushipStartDate
                    ),
                    gurushipEndDate: formatDate(
                        guru.gurushipEndDate
                    ),
                    importantEvents: (guru.importantEvents || []).map(
                        (event) => ({
                            title: event.title || "",
                            date: formatDate(event.date),
                            description: event.description || "",
                        })
                    ),
                    status: guru.status || "draft",
                    isFeatured: Boolean(guru.isFeatured),
                });

                setExistingCover(guru.coverImage || null);
                setExistingImages(guru.images || []);
            } catch (err) {
                if (active) {
                    setError(
                        err?.response?.data?.message ||
                        err?.message ||
                        "Failed to load Guru information."
                    );
                }
            } finally {
                if (active) setLoading(false);
            }
        };

        fetchGuru();

        return () => {
            active = false;
        };
    }, [id]);

    // Cover image preview
    useEffect(() => {
        if (!coverImage) {
            setCoverPreview(null);
            return;
        }

        const objectUrl = URL.createObjectURL(coverImage);
        setCoverPreview(objectUrl);

        return () => URL.revokeObjectURL(objectUrl);
    }, [coverImage]);

    // Gallery image previews
    useEffect(() => {
        const urls = galleryImages.map((file) =>
            URL.createObjectURL(file)
        );

        setGalleryPreviews(urls);

        return () => {
            urls.forEach((url) => URL.revokeObjectURL(url));
        };
    }, [galleryImages]);

    // Generate slug from Guru name
    const handleNameChange = (event) => {
        const name = event.currentTarget.value;

        form.setFieldValue("name", name);

        if (!isEdit || !form.values.slug) {
            form.setFieldValue(
                "slug",
                name
                    .toLowerCase()
                    .trim()
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/^-|-$/g, "")
            );
        }
    };

    // Add an important event
    const addEvent = () => {
        form.insertListItem("importantEvents", {
            title: "",
            date: "",
            description: "",
        });
    };

    // Remove an important event
    const removeEvent = (index) => {
        form.removeListItem("importantEvents", index);
    };

    // Submit Guru form
    const handleSubmit = async (values) => {
        try {
            setSubmitting(true);
            setError("");

            const formData = new FormData();

            // Basic information
            formData.append("name", values.name.trim());
            formData.append("slug", values.slug.trim());
            formData.append("guruNumber", values.guruNumber);
            formData.append("title", values.title);
            formData.append(
                "shortDescription",
                values.shortDescription
            );
            formData.append("biography", values.biography);
            formData.append("birthPlace", values.birthPlace);

            // Dates
            formData.append("birthDate", values.birthDate);
            formData.append("deathDate", values.deathDate);
            formData.append(
                "gurushipStartDate",
                values.gurushipStartDate
            );
            formData.append(
                "gurushipEndDate",
                values.gurushipEndDate
            );

            // Array and nested fields
            formData.append(
                "teachings",
                JSON.stringify(values.teachings)
            );

            formData.append(
                "contributions",
                JSON.stringify(values.contributions)
            );

            formData.append(
                "family",
                JSON.stringify(values.family)
            );

            const importantEvents = values.importantEvents.filter(
                (event) => event.title.trim()
            );

            formData.append(
                "importantEvents",
                JSON.stringify(importantEvents)
            );

            // Publishing settings
            formData.append("status", values.status);
            formData.append(
                "isFeatured",
                String(values.isFeatured)
            );

            // Optional cover image
            if (coverImage) {
                formData.append("coverImage", coverImage);
            }

            // Optional new gallery images
            galleryImages.forEach((image) => {
                formData.append("images", image);
            });

            if (isEdit) {
                await updateGuru(id, formData);
            } else {
                await createGuru(formData);
            }

            navigate("/gurus");
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.message ||
                `Failed to ${isEdit ? "update" : "create"} Guru.`
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <Stack align="center" justify="center" py={80}>
                <Loader color="brand" />
                <Text size="sm" c="dimmed">
                    Loading Guru information...
                </Text>
            </Stack>
        );
    }

    return (
        <Stack gap="lg">
            {/* Header */}
            <Group justify="space-between">
                <Group gap="sm">
                    <Button
                        variant="subtle"
                        color="gray"
                        leftSection={<IconArrowLeft size={17} />}
                        onClick={() => navigate("/gurus")}
                    >
                        Back
                    </Button>

                    <Stack gap={2}>
                        <Title order={2}>
                            {isEdit ? "Edit Guru" : "Add New Guru"}
                        </Title>

                        <Text size="sm" c="dimmed">
                            {isEdit
                                ? "Update Guru information and images."
                                : "Add a new Sikh Guru to the portal."}
                        </Text>
                    </Stack>
                </Group>

                {isEdit && (
                    <Badge color="orange" variant="light">
                        Editing
                    </Badge>
                )}
            </Group>

            {error && (
                <Alert color="red" title="Error">
                    {error}
                </Alert>
            )}

            <form onSubmit={form.onSubmit(handleSubmit)}>
                <Stack gap="lg">

                    {/* Basic Information */}
                    <Paper withBorder radius="md" p="lg">
                        <Stack gap="md">
                            <Title order={4}>
                                Basic Information
                            </Title>

                            <SimpleGrid cols={{ base: 1, sm: 2 }}>
                                <TextInput
                                    label="Guru Name"
                                    placeholder="Enter Guru name"
                                    required
                                    {...form.getInputProps("name")}
                                    onChange={handleNameChange}
                                />

                                <TextInput
                                    label="Slug"
                                    placeholder="guru-name"
                                    required
                                    {...form.getInputProps("slug")}
                                />

                                <TextInput
                                    label="Guru Number"
                                    placeholder="e.g. 1"
                                    {...form.getInputProps("guruNumber")}
                                />

                                <TextInput
                                    label="Title"
                                    placeholder="e.g. Founder of Sikhism"
                                    {...form.getInputProps("title")}
                                />

                                <TextInput
                                    label="Birth Place"
                                    placeholder="Enter birth place"
                                    {...form.getInputProps("birthPlace")}
                                />
                            </SimpleGrid>

                            <Textarea
                                label="Short Description"
                                placeholder="Enter a short introduction..."
                                minRows={3}
                                {...form.getInputProps("shortDescription")}
                            />

                            <Textarea
                                label="Biography"
                                placeholder="Write detailed Guru biography..."
                                minRows={7}
                                required
                                {...form.getInputProps("biography")}
                            />
                        </Stack>
                    </Paper>

                    {/* Teachings and Contributions */}
                    <Paper withBorder radius="md" p="lg">
                        <Stack gap="md">
                            <Title order={4}>
                                Teachings & Contributions
                            </Title>

                            <TagsInput
                                label="Teachings"
                                placeholder="Type a teaching and press Enter"
                                clearable
                                {...form.getInputProps("teachings")}
                            />

                            <TagsInput
                                label="Contributions"
                                placeholder="Type a contribution and press Enter"
                                clearable
                                {...form.getInputProps("contributions")}
                            />
                        </Stack>
                    </Paper>

                    {/* Dates */}
                    <Paper withBorder radius="md" p="lg">
                        <Stack gap="md">
                            <Title order={4}>
                                Important Dates
                            </Title>

                            <SimpleGrid cols={{ base: 1, sm: 2 }}>
                                <TextInput
                                    type="date"
                                    label="Birth Date"
                                    {...form.getInputProps("birthDate")}
                                />

                                <TextInput
                                    type="date"
                                    label="Death Date"
                                    {...form.getInputProps("deathDate")}
                                />

                                <TextInput
                                    type="date"
                                    label="Guruship Start Date"
                                    {...form.getInputProps(
                                        "gurushipStartDate"
                                    )}
                                />

                                <TextInput
                                    type="date"
                                    label="Guruship End Date"
                                    {...form.getInputProps(
                                        "gurushipEndDate"
                                    )}
                                />
                            </SimpleGrid>
                        </Stack>
                    </Paper>

                    {/* Family */}
                    <Paper withBorder radius="md" p="lg">
                        <Stack gap="md">
                            <Title order={4}>
                                Family Information
                            </Title>

                            <SimpleGrid cols={{ base: 1, sm: 2 }}>
                                <TextInput
                                    label="Father"
                                    placeholder="Father's name"
                                    {...form.getInputProps("family.father")}
                                />

                                <TextInput
                                    label="Mother"
                                    placeholder="Mother's name"
                                    {...form.getInputProps("family.mother")}
                                />

                                <TextInput
                                    label="Spouse"
                                    placeholder="Spouse's name"
                                    {...form.getInputProps("family.spouse")}
                                />
                            </SimpleGrid>

                            <TagsInput
                                label="Children"
                                placeholder="Enter a name and press Enter"
                                clearable
                                {...form.getInputProps("family.children")}
                            />
                        </Stack>
                    </Paper>

                    {/* Important Events */}
                    <Paper withBorder radius="md" p="lg">
                        <Stack gap="md">
                            <Group justify="space-between">
                                <Title order={4}>
                                    Important Events
                                </Title>

                                <Button
                                    size="xs"
                                    variant="light"
                                    leftSection={<IconPlus size={15} />}
                                    onClick={addEvent}
                                    type="button"
                                >
                                    Add Event
                                </Button>
                            </Group>

                            {form.values.importantEvents.length === 0 && (
                                <Text size="sm" c="dimmed">
                                    No important events added yet.
                                </Text>
                            )}

                            {form.values.importantEvents.map(
                                (event, index) => (
                                    <Paper
                                        key={index}
                                        withBorder
                                        radius="md"
                                        p="md"
                                    >
                                        <Stack gap="sm">
                                            <Group justify="space-between">
                                                <Text fw={600} size="sm">
                                                    Event {index + 1}
                                                </Text>

                                                <Button
                                                    size="xs"
                                                    color="red"
                                                    variant="subtle"
                                                    leftSection={
                                                        <IconTrash size={14} />
                                                    }
                                                    type="button"
                                                    onClick={() =>
                                                        removeEvent(index)
                                                    }
                                                >
                                                    Remove
                                                </Button>
                                            </Group>

                                            <TextInput
                                                label="Event Title"
                                                placeholder="Enter event title"
                                                {...form.getInputProps(
                                                    `importantEvents.${index}.title`
                                                )}
                                            />

                                            <TextInput
                                                type="date"
                                                label="Event Date"
                                                {...form.getInputProps(
                                                    `importantEvents.${index}.date`
                                                )}
                                            />

                                            <Textarea
                                                label="Description"
                                                placeholder="Describe this event..."
                                                minRows={2}
                                                {...form.getInputProps(
                                                    `importantEvents.${index}.description`
                                                )}
                                            />
                                        </Stack>
                                    </Paper>
                                )
                            )}
                        </Stack>
                    </Paper>

                    {/* Images */}
                    <Paper withBorder radius="md" p="lg">
                        <Stack gap="md">
                            <Title order={4}>
                                Guru Images
                            </Title>

                            <Divider />

                            {/* Existing Cover */}
                            {existingCover?.url && !coverPreview && (
                                <Stack gap="xs">
                                    <Text size="sm" fw={600}>
                                        Current Cover Image
                                    </Text>

                                    <Image
                                        src={existingCover.url}
                                        alt={existingCover.altText || "Guru cover"}
                                        h={180}
                                        w="100%"
                                        fit="cover"
                                        radius="md"
                                    />
                                </Stack>
                            )}

                            {/* New Cover Preview */}
                            {coverPreview && (
                                <Stack gap="xs">
                                    <Text size="sm" fw={600}>
                                        New Cover Preview
                                    </Text>

                                    <Image
                                        src={coverPreview}
                                        h={180}
                                        w="100%"
                                        fit="cover"
                                        radius="md"
                                    />
                                </Stack>
                            )}

                            <FileInput
                                label="Cover Image"
                                placeholder="Choose cover image"
                                accept="image/*"
                                clearable
                                leftSection={<IconPhoto size={16} />}
                                value={coverImage}
                                onChange={setCoverImage}
                            />

                            <Divider />

                            {/* Existing Gallery */}
                            {existingImages.length > 0 && (
                                <Stack gap="sm">
                                    <Text size="sm" fw={600}>
                                        Existing Gallery Images ({existingImages.length})
                                    </Text>

                                    <SimpleGrid cols={{ base: 2, sm: 3, md: 4 }}>
                                        {existingImages.map((image, index) => (
                                            <Paper
                                                key={image.publicId || index}
                                                withBorder
                                                radius="md"
                                                p="xs"
                                            >
                                                <Image
                                                    src={image.url}
                                                    alt={
                                                        image.altText ||
                                                        "Guru gallery image"
                                                    }
                                                    h={110}
                                                    fit="cover"
                                                    radius="sm"
                                                />
                                            </Paper>
                                        ))}
                                    </SimpleGrid>
                                </Stack>
                            )}

                            {/* New Gallery */}
                            <FileInput
                                label="Add Gallery Images"
                                placeholder="Choose one or more images"
                                accept="image/*"
                                multiple
                                clearable
                                leftSection={<IconPhoto size={16} />}
                                value={galleryImages}
                                onChange={setGalleryImages}
                            />

                            {galleryPreviews.length > 0 && (
                                <Stack gap="xs">
                                    <Text size="sm" fw={600}>
                                        New Images Preview ({galleryPreviews.length})
                                    </Text>

                                    <SimpleGrid cols={{ base: 2, sm: 3, md: 4 }}>
                                        {galleryPreviews.map((url, index) => (
                                            <Image
                                                key={url}
                                                src={url}
                                                alt={`New gallery image ${index + 1}`}
                                                h={110}
                                                fit="cover"
                                                radius="md"
                                            />
                                        ))}
                                    </SimpleGrid>
                                </Stack>
                            )}

                            <Text size="xs" c="dimmed">
                                Existing gallery images will be retained when
                                you upload new images.
                            </Text>
                        </Stack>
                    </Paper>

                    {/* Publishing Settings */}
                    <Paper withBorder radius="md" p="lg">
                        <Stack gap="md">
                            <Title order={4}>
                                Publishing Settings
                            </Title>

                            <SimpleGrid cols={{ base: 1, sm: 2 }}>
                                <TextInput
                                    label="Status"
                                    description="Choose Draft or Published."
                                    {...form.getInputProps("status")}
                                    disabled
                                />

                                <Switch
                                    label="Featured Guru"
                                    description="Display this Guru as featured."
                                    mt="xl"
                                    {...form.getInputProps("isFeatured", {
                                        type: "checkbox",
                                    })}
                                />
                            </SimpleGrid>

                            <Group>
                                <Button
                                    type="button"
                                    variant={
                                        form.values.status === "draft"
                                            ? "filled"
                                            : "outline"
                                    }
                                    color="gray"
                                    onClick={() =>
                                        form.setFieldValue("status", "draft")
                                    }
                                >
                                    Save as Draft
                                </Button>

                                <Button
                                    type="button"
                                    variant={
                                        form.values.status === "published"
                                            ? "filled"
                                            : "outline"
                                    }
                                    color="green"
                                    onClick={() =>
                                        form.setFieldValue(
                                            "status",
                                            "published"
                                        )
                                    }
                                >
                                    Publish
                                </Button>
                            </Group>
                        </Stack>
                    </Paper>

                    {/* Submit */}
                    <Group justify="flex-end">
                        <Button
                            variant="default"
                            type="button"
                            onClick={() => navigate("/gurus")}
                            disabled={submitting}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            loading={submitting}
                            leftSection={
                                <IconDeviceFloppy size={17} />
                            }
                        >
                            {isEdit ? "Update Guru" : "Create Guru"}
                        </Button>
                    </Group>
                </Stack>
            </form>
        </Stack>
    );
};

export default GuruForm;
