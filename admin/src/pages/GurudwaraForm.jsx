
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "@mantine/form";

import {
    Alert,
    Button,
    FileInput,
    Grid,
    Group,
    Image,
    Paper,
    Select,
    SimpleGrid,
    Stack,
    Switch,
    Text,
    TextInput,
    Textarea,
    Title,
    Divider,
    NumberInput,
    MultiSelect,
} from "@mantine/core";

import {
    IconAlertCircle,
    IconArrowLeft,
    IconBuildingMosque,
    IconDeviceFloppy,
    IconPhoto,
} from "@tabler/icons-react";

import {
    createGurudwara,
    updateGurudwara,
} from "../services/gurudwaraService";

const DAYS = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
];

const FACILITIES = [
    "Parking",
    "Accommodation",
    "Langar",
    "Library",
    "Shoe Storage",
    "Wheelchair Accessible",
    "Washroom",
    "Drinking Water",
];

const getInitialValues = (data) => ({
    name: data?.name || "",
    slug: data?.slug || "",
    shortDescription: data?.shortDescription || "",
    description: data?.description || "",
    history: data?.history || "",
    religiousSignificance: data?.religiousSignificance || "",
    architecture: data?.architecture || "",

    address: {
        addressLine: data?.address?.addressLine || "",
        village: data?.address?.village || "",
        city: data?.address?.city || "",
        district: data?.address?.district || "",
        state: data?.address?.state || "",
        country: data?.address?.country || "India",
        pincode: data?.address?.pincode || "",
    },

    contact: {
        phone: data?.contact?.phone || "",
        email: data?.contact?.email || "",
        website: data?.contact?.website || "",
    },

    latitude: data?.location?.coordinates?.[1] ?? "",
    longitude: data?.location?.coordinates?.[0] ?? "",

    visitingHours: DAYS.map((day) => {
        const existing = data?.visitingHours?.find(
            (item) => item.day === day
        );

        return {
            day,
            openingTime: existing?.openingTime || "",
            closingTime: existing?.closingTime || "",
            isClosed: existing?.isClosed || false,
        };
    }),

    facilities: data?.facilities || [],
    status: data?.status || "draft",
    isFeatured: data?.isFeatured || false,
});

function GurudwaraForm({ initialData = null, onSuccess }) {
    const navigate = useNavigate();

    const isEdit = Boolean(initialData?._id);

    const [coverImage, setCoverImage] = useState(null);
    const [galleryImages, setGalleryImages] = useState([]);

    const [coverPreview, setCoverPreview] = useState(
        initialData?.coverImage?.url || null
    );

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const form = useForm({
        mode: "controlled",

        initialValues: getInitialValues(initialData),

        validate: {
            name: (value) =>
                value.trim().length < 3
                    ? "Name must be at least 3 characters."
                    : null,

            shortDescription: (value) =>
                value.length > 500
                    ? "Maximum 500 characters allowed."
                    : null,

            "contact.email": (value) =>
                value && !/^\S+@\S+\.\S+$/.test(value)
                    ? "Enter a valid email address."
                    : null,
        },
    });

    useEffect(() => {
        form.setValues(getInitialValues(initialData));

        setCoverImage(null);
        setGalleryImages([]);

        setCoverPreview(initialData?.coverImage?.url || null);
    }, [initialData]);

    useEffect(() => {
        if (!coverImage) return;

        const preview = URL.createObjectURL(coverImage);
        setCoverPreview(preview);

        return () => URL.revokeObjectURL(preview);
    }, [coverImage]);

    const handleCoverChange = (file) => {
        setCoverImage(file);
    };

    const handleGalleryChange = (files) => {
        setGalleryImages((files || []).slice(0, 10));
    };

    const handleSubmit = async (values) => {
        try {
            setSubmitting(true);
            setError("");

            const formData = new FormData();

            formData.append("name", values.name.trim());
            formData.append("slug", values.slug.trim());
            formData.append(
                "shortDescription",
                values.shortDescription.trim()
            );
            formData.append("description", values.description);
            formData.append("history", values.history);
            formData.append(
                "religiousSignificance",
                values.religiousSignificance
            );
            formData.append("architecture", values.architecture);

            formData.append(
                "address",
                JSON.stringify(values.address)
            );

            formData.append(
                "contact",
                JSON.stringify(values.contact)
            );

            const latitude =
                values.latitude === "" ? null : Number(values.latitude);

            const longitude =
                values.longitude === "" ? null : Number(values.longitude);

            const location = {
                type: "Point",
                coordinates:
                    latitude !== null && longitude !== null
                        ? [longitude, latitude]
                        : [],
            };

            formData.append("location", JSON.stringify(location));

            formData.append(
                "visitingHours",
                JSON.stringify(values.visitingHours)
            );

            formData.append(
                "facilities",
                JSON.stringify(values.facilities)
            );

            formData.append("status", values.status);
            formData.append(
                "isFeatured",
                String(values.isFeatured)
            );

            if (coverImage) {
                formData.append("coverImage", coverImage);
            }

            galleryImages.forEach((image) => {
                formData.append("images", image);
            });

            let response;

            if (isEdit) {
                response = await updateGurudwara(
                    initialData._id,
                    formData
                );
            } else {
                response = await createGurudwara(formData);
            }

            if (onSuccess) {
                onSuccess(response);
            } else {
                navigate("/gurudwaras");
            }
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Stack gap="lg">
            <Group justify="space-between">
                <Group gap="sm">
                    <Button
                        variant="subtle"
                        color="gray"
                        leftSection={<IconArrowLeft size={17} />}
                        onClick={() => navigate("/gurudwaras")}
                    >
                        Back
                    </Button>

                    <Stack gap={2}>
                        <Title order={2}>
                            {isEdit ? "Edit Gurudwara" : "Add Gurudwara"}
                        </Title>

                        <Text size="sm" c="dimmed">
                            {isEdit
                                ? "Update Gurudwara information."
                                : "Add a new Gurudwara to SikhDwaar."}
                        </Text>
                    </Stack>
                </Group>
            </Group>

            {error && (
                <Alert
                    color="red"
                    icon={<IconAlertCircle size={18} />}
                    withCloseButton
                    onClose={() => setError("")}
                >
                    {error}
                </Alert>
            )}

            <form onSubmit={form.onSubmit(handleSubmit)}>
                <Stack gap="lg">
                    {/* Basic Information */}
                    <Paper withBorder radius="md" p="lg">
                        <Stack gap="md">
                            <Group gap="sm">
                                <IconBuildingMosque size={21} />
                                <Title order={4}>
                                    Basic Information
                                </Title>
                            </Group>

                            <Divider />

                            <Grid>
                                <Grid.Col span={{ base: 12, md: 6 }}>
                                    <TextInput
                                        label="Gurudwara Name"
                                        placeholder="Enter Gurudwara name"
                                        withAsterisk
                                        {...form.getInputProps("name")}
                                    />
                                </Grid.Col>

                                <Grid.Col span={{ base: 12, md: 6 }}>
                                    <TextInput
                                        label="Slug"
                                        placeholder="gurudwara-name"
                                        description="Optional URL-friendly name"
                                        {...form.getInputProps("slug")}
                                    />
                                </Grid.Col>

                                <Grid.Col span={12}>
                                    <Textarea
                                        label="Short Description"
                                        placeholder="Write a short introduction..."
                                        maxLength={500}
                                        autosize
                                        minRows={2}
                                        {...form.getInputProps(
                                            "shortDescription"
                                        )}
                                    />
                                </Grid.Col>

                                <Grid.Col span={12}>
                                    <Textarea
                                        label="Full Description"
                                        placeholder="Write detailed information..."
                                        autosize
                                        minRows={4}
                                        {...form.getInputProps("description")}
                                    />
                                </Grid.Col>

                                <Grid.Col span={12}>
                                    <Textarea
                                        label="History"
                                        placeholder="Historical background..."
                                        autosize
                                        minRows={3}
                                        {...form.getInputProps("history")}
                                    />
                                </Grid.Col>

                                <Grid.Col span={12}>
                                    <Textarea
                                        label="Religious Significance"
                                        placeholder="Religious importance..."
                                        autosize
                                        minRows={3}
                                        {...form.getInputProps(
                                            "religiousSignificance"
                                        )}
                                    />
                                </Grid.Col>

                                <Grid.Col span={12}>
                                    <Textarea
                                        label="Architecture"
                                        placeholder="Describe architecture..."
                                        autosize
                                        minRows={3}
                                        {...form.getInputProps("architecture")}
                                    />
                                </Grid.Col>
                            </Grid>
                        </Stack>
                    </Paper>

                    {/* Address */}
                    <Paper withBorder radius="md" p="lg">
                        <Stack gap="md">
                            <Title order={4}>Address & Location</Title>
                            <Divider />

                            <Grid>
                                <Grid.Col span={12}>
                                    <TextInput
                                        label="Address Line"
                                        placeholder="Street, area, landmark"
                                        {...form.getInputProps(
                                            "address.addressLine"
                                        )}
                                    />
                                </Grid.Col>

                                <Grid.Col span={{ base: 12, md: 6 }}>
                                    <TextInput
                                        label="Village"
                                        {...form.getInputProps(
                                            "address.village"
                                        )}
                                    />
                                </Grid.Col>

                                <Grid.Col span={{ base: 12, md: 6 }}>
                                    <TextInput
                                        label="City"
                                        {...form.getInputProps(
                                            "address.city"
                                        )}
                                    />
                                </Grid.Col>

                                <Grid.Col span={{ base: 12, md: 6 }}>
                                    <TextInput
                                        label="District"
                                        {...form.getInputProps(
                                            "address.district"
                                        )}
                                    />
                                </Grid.Col>

                                <Grid.Col span={{ base: 12, md: 6 }}>
                                    <TextInput
                                        label="State"
                                        {...form.getInputProps(
                                            "address.state"
                                        )}
                                    />
                                </Grid.Col>

                                <Grid.Col span={{ base: 12, md: 6 }}>
                                    <TextInput
                                        label="Country"
                                        {...form.getInputProps(
                                            "address.country"
                                        )}
                                    />
                                </Grid.Col>

                                <Grid.Col span={{ base: 12, md: 6 }}>
                                    <TextInput
                                        label="PIN Code"
                                        {...form.getInputProps(
                                            "address.pincode"
                                        )}
                                    />
                                </Grid.Col>
                            </Grid>

                            <Divider label="Map Coordinates" />

                            <Text size="xs" c="dimmed">
                                Coordinates are optional. Longitude and
                                latitude will be stored in GeoJSON format.
                            </Text>

                            <Grid>
                                <Grid.Col span={{ base: 12, md: 6 }}>
                                    <NumberInput
                                        label="Latitude"
                                        placeholder="e.g. 22.5726"
                                        decimalScale={7}
                                        value={form.values.latitude}
                                        onChange={(value) =>
                                            form.setFieldValue(
                                                "latitude",
                                                value
                                            )
                                        }
                                    />
                                </Grid.Col>

                                <Grid.Col span={{ base: 12, md: 6 }}>
                                    <NumberInput
                                        label="Longitude"
                                        placeholder="e.g. 88.3639"
                                        decimalScale={7}
                                        value={form.values.longitude}
                                        onChange={(value) =>
                                            form.setFieldValue(
                                                "longitude",
                                                value
                                            )
                                        }
                                    />
                                </Grid.Col>
                            </Grid>
                        </Stack>
                    </Paper>

                    {/* Contact */}
                    <Paper withBorder radius="md" p="lg">
                        <Stack gap="md">
                            <Title order={4}>Contact Information</Title>
                            <Divider />

                            <Grid>
                                <Grid.Col span={{ base: 12, md: 4 }}>
                                    <TextInput
                                        label="Phone"
                                        placeholder="+91..."
                                        {...form.getInputProps(
                                            "contact.phone"
                                        )}
                                    />
                                </Grid.Col>

                                <Grid.Col span={{ base: 12, md: 4 }}>
                                    <TextInput
                                        label="Email"
                                        placeholder="example@email.com"
                                        {...form.getInputProps(
                                            "contact.email"
                                        )}
                                    />
                                </Grid.Col>

                                <Grid.Col span={{ base: 12, md: 4 }}>
                                    <TextInput
                                        label="Website"
                                        placeholder="https://example.com"
                                        {...form.getInputProps(
                                            "contact.website"
                                        )}
                                    />
                                </Grid.Col>
                            </Grid>
                        </Stack>
                    </Paper>

                    {/* Visiting Hours */}
                    <Paper withBorder radius="md" p="lg">
                        <Stack gap="md">
                            <Title order={4}>Visiting Hours</Title>
                            <Divider />

                            {form.values.visitingHours.map((item, index) => (
                                <Grid
                                    key={item.day}
                                    align="center"
                                >
                                    <Grid.Col span={{ base: 12, md: 2 }}>
                                        <Text fw={500} size="sm">
                                            {item.day}
                                        </Text>
                                    </Grid.Col>

                                    <Grid.Col span={{ base: 6, md: 3 }}>
                                        <TextInput
                                            type="time"
                                            label="Opening"
                                            disabled={item.isClosed}
                                            {...form.getInputProps(
                                                `visitingHours.${index}.openingTime`
                                            )}
                                        />
                                    </Grid.Col>

                                    <Grid.Col span={{ base: 6, md: 3 }}>
                                        <TextInput
                                            type="time"
                                            label="Closing"
                                            disabled={item.isClosed}
                                            {...form.getInputProps(
                                                `visitingHours.${index}.closingTime`
                                            )}
                                        />
                                    </Grid.Col>

                                    <Grid.Col span={{ base: 12, md: 4 }}>
                                        <Switch
                                            mt="lg"
                                            label="Closed"
                                            checked={item.isClosed}
                                            onChange={(event) =>
                                                form.setFieldValue(
                                                    `visitingHours.${index}.isClosed`,
                                                    event.currentTarget.checked
                                                )
                                            }
                                        />
                                    </Grid.Col>
                                </Grid>
                            ))}
                        </Stack>
                    </Paper>

                    {/* Facilities */}
                    <Paper withBorder radius="md" p="lg">
                        <Stack gap="md">
                            <Title order={4}>Facilities</Title>
                            <Divider />

                            <MultiSelect
                                label="Available Facilities"
                                placeholder="Select facilities"
                                data={FACILITIES}
                                searchable
                                clearable
                                value={form.values.facilities}
                                onChange={(value) =>
                                    form.setFieldValue("facilities", value)
                                }
                            />
                        </Stack>
                    </Paper>

                    {/* Images */}
                    <Paper withBorder radius="md" p="lg">
                        <Stack gap="md">
                            <Group gap="sm">
                                <IconPhoto size={21} />
                                <Title order={4}>Images</Title>
                            </Group>

                            <Divider />

                            <FileInput
                                label="Cover Image"
                                description="Optional. Upload one cover image."
                                placeholder="Choose cover image"
                                accept="image/png,image/jpeg,image/webp"
                                clearable
                                value={coverImage}
                                onChange={handleCoverChange}
                            />

                            {coverPreview && (
                                <Image
                                    src={coverPreview}
                                    alt="Cover preview"
                                    h={190}
                                    fit="cover"
                                    radius="md"
                                />
                            )}

                            <FileInput
                                label="Gallery Images"
                                description="Optional. Select up to 10 images."
                                placeholder="Choose gallery images"
                                accept="image/png,image/jpeg,image/webp"
                                multiple
                                clearable
                                value={galleryImages}
                                onChange={handleGalleryChange}
                            />

                            {galleryImages.length > 0 && (
                                <SimpleGrid cols={{ base: 2, sm: 4 }}>
                                    {galleryImages.map((file, index) => (
                                        <Image
                                            key={`${file.name}-${index}`}
                                            src={URL.createObjectURL(file)}
                                            alt={file.name}
                                            h={100}
                                            fit="cover"
                                            radius="md"
                                        />
                                    ))}
                                </SimpleGrid>
                            )}

                            {galleryImages.length > 10 && (
                                <Text size="xs" c="red">
                                    Maximum 10 gallery images allowed.
                                </Text>
                            )}
                        </Stack>
                    </Paper>

                    {/* Publishing */}
                    <Paper withBorder radius="md" p="lg">
                        <Stack gap="md">
                            <Title order={4}>Publishing Settings</Title>
                            <Divider />

                            <Select
                                label="Status"
                                data={[
                                    { value: "draft", label: "Draft" },
                                    {
                                        value: "published",
                                        label: "Published",
                                    },
                                ]}
                                allowDeselect={false}
                                {...form.getInputProps("status")}
                            />

                            <Switch
                                label="Featured Gurudwara"
                                description="Display this Gurudwara as featured content."
                                checked={form.values.isFeatured}
                                onChange={(event) =>
                                    form.setFieldValue(
                                        "isFeatured",
                                        event.currentTarget.checked
                                    )
                                }
                            />
                        </Stack>
                    </Paper>

                    {/* Actions */}
                    <Group justify="flex-end">
                        <Button
                            variant="default"
                            onClick={() => navigate("/gurudwaras")}
                            disabled={submitting}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            leftSection={<IconDeviceFloppy size={17} />}
                            loading={submitting}
                        >
                            {isEdit ? "Update Gurudwara" : "Save Gurudwara"}
                        </Button>
                    </Group>
                </Stack>
            </form>
        </Stack>
    );
}

export default GurudwaraForm;
