
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    Alert,
    Avatar,
    Badge,
    Button,
    Divider,
    Grid,
    Group,
    Image,
    Loader,
    Paper,
    SimpleGrid,
    Stack,
    Text,
    Title,
    Center,
} from "@mantine/core";

import {
    IconAlertCircle,
    IconArrowLeft,
    IconBuildingMosque,
    IconEdit,
    IconExternalLink,
    IconMapPin,
    IconPhone,
    IconMail,
    IconWorld,
} from "@tabler/icons-react";

import { getGurudwaraById } from "../services/gurudwaraService";

const DetailItem = ({ label, value }) => (
    <Stack gap={4}>
        <Text size="xs" c="dimmed" fw={500}>
            {label}
        </Text>
        <Text size="sm" fw={500}>
            {value || "Not provided"}
        </Text>
    </Stack>
);

const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    });
};

function ViewGurudwara() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [gurudwara, setGurudwara] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchGurudwara = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getGurudwaraById(id);

            const result =
                response?.data?.gurudwara ||
                response?.data ||
                response?.gurudwara ||
                response;

            if (!result?._id) {
                throw new Error("Gurudwara information not found.");
            }

            setGurudwara(result);
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Failed to load Gurudwara details."
            );
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchGurudwara();
    }, [fetchGurudwara]);

    if (loading) {
        return (
            <Center py={100}>
                <Stack align="center" gap="sm">
                    <Loader color="brand" />
                    <Text size="sm" c="dimmed">
                        Loading Gurudwara details...
                    </Text>
                </Stack>
            </Center>
        );
    }

    if (error || !gurudwara) {
        return (
            <Stack gap="md">
                <Alert
                    color="red"
                    icon={<IconAlertCircle size={18} />}
                >
                    {error || "Gurudwara not found."}
                </Alert>

                <Button
                    variant="default"
                    leftSection={<IconArrowLeft size={17} />}
                    onClick={() => navigate("/gurudwaras")}
                    w="fit-content"
                >
                    Back to Gurudwaras
                </Button>
            </Stack>
        );
    }

    const address = gurudwara.address || {};
    const contact = gurudwara.contact || {};
    const coordinates = gurudwara.location?.coordinates || [];

    const galleryImages = Array.isArray(gurudwara.images)
        ? gurudwara.images
        : [];

    return (
        <Stack gap="lg">
            {/* Header */}
            <Group justify="space-between" align="center">
                <Stack gap={4}>
                    <Button
                        variant="subtle"
                        color="gray"
                        leftSection={<IconArrowLeft size={17} />}
                        onClick={() => navigate("/gurudwaras")}
                        w="fit-content"
                    >
                        Back to Gurudwaras
                    </Button>

                    <Title order={2}>Gurudwara Details</Title>

                    <Text size="sm" c="dimmed">
                        View complete Gurudwara information.
                    </Text>
                </Stack>

                <Button
                    leftSection={<IconEdit size={17} />}
                    onClick={() =>
                        navigate(`/gurudwaras/${gurudwara._id}/edit`)
                    }
                >
                    Edit Gurudwara
                </Button>
            </Group>

            {/* Cover and Basic Information */}
            <Paper withBorder radius="md" p="lg">
                <Grid align="center">
                    <Grid.Col span={{ base: 12, md: 4 }}>
                        {gurudwara.coverImage?.url ? (
                            <Image
                                src={gurudwara.coverImage.url}
                                alt={gurudwara.name}
                                radius="md"
                                h={220}
                                fit="cover"
                            />
                        ) : (
                            <Center
                                h={220}
                                bg="gray.0"
                                style={{ borderRadius: 8 }}
                            >
                                <Stack align="center" gap="xs">
                                    <IconBuildingMosque
                                        size={48}
                                        color="gray"
                                    />
                                    <Text size="xs" c="dimmed">
                                        No cover image
                                    </Text>
                                </Stack>
                            </Center>
                        )}
                    </Grid.Col>

                    <Grid.Col span={{ base: 12, md: 8 }}>
                        <Stack gap="sm">
                            <Title order={2}>
                                {gurudwara.name}
                            </Title>

                            <Text size="sm" c="dimmed">
                                {gurudwara.slug || "No slug"}
                            </Text>

                            <Group gap="xs">
                                <Badge
                                    color={
                                        gurudwara.status === "published"
                                            ? "green"
                                            : "yellow"
                                    }
                                    variant="light"
                                >
                                    {gurudwara.status || "draft"}
                                </Badge>

                                <Badge
                                    color={
                                        gurudwara.isFeatured
                                            ? "orange"
                                            : "gray"
                                    }
                                    variant="light"
                                >
                                    {gurudwara.isFeatured
                                        ? "Featured"
                                        : "Regular"}
                                </Badge>
                            </Group>

                            <Text size="sm">
                                {gurudwara.shortDescription ||
                                    "No short description available."}
                            </Text>

                            <Text size="xs" c="dimmed">
                                Created: {formatDate(gurudwara.createdAt)}
                            </Text>
                        </Stack>
                    </Grid.Col>
                </Grid>
            </Paper>

            {/* Description */}
            <Paper withBorder radius="md" p="lg">
                <Title order={4} mb="md">
                    About Gurudwara
                </Title>

                <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
                    {gurudwara.description || "No description available."}
                </Text>
            </Paper>

            {/* Historical Information */}
            <Paper withBorder radius="md" p="lg">
                <Title order={4} mb="md">
                    History & Heritage
                </Title>

                <Stack gap="md">
                    <DetailItem
                        label="History"
                        value={gurudwara.history}
                    />

                    <Divider />

                    <DetailItem
                        label="Religious Significance"
                        value={gurudwara.religiousSignificance}
                    />

                    <Divider />

                    <DetailItem
                        label="Architecture"
                        value={gurudwara.architecture}
                    />
                </Stack>
            </Paper>

            {/* Address */}
            <Paper withBorder radius="md" p="lg">
                <Group gap="sm" mb="md">
                    <IconMapPin size={20} />
                    <Title order={4}>Address & Location</Title>
                </Group>

                <Grid>
                    <Grid.Col span={{ base: 12, md: 6 }}>
                        <DetailItem
                            label="Address"
                            value={address.addressLine}
                        />
                    </Grid.Col>

                    <Grid.Col span={{ base: 12, md: 6 }}>
                        <DetailItem
                            label="Village"
                            value={address.village}
                        />
                    </Grid.Col>

                    <Grid.Col span={{ base: 12, md: 6 }}>
                        <DetailItem
                            label="City"
                            value={address.city}
                        />
                    </Grid.Col>

                    <Grid.Col span={{ base: 12, md: 6 }}>
                        <DetailItem
                            label="District"
                            value={address.district}
                        />
                    </Grid.Col>

                    <Grid.Col span={{ base: 12, md: 6 }}>
                        <DetailItem
                            label="State"
                            value={address.state}
                        />
                    </Grid.Col>

                    <Grid.Col span={{ base: 12, md: 6 }}>
                        <DetailItem
                            label="Country"
                            value={address.country}
                        />
                    </Grid.Col>

                    <Grid.Col span={{ base: 12, md: 6 }}>
                        <DetailItem
                            label="PIN Code"
                            value={address.pincode}
                        />
                    </Grid.Col>

                    <Grid.Col span={12}>
                        <Divider my="xs" />

                        <DetailItem
                            label="Coordinates (Longitude, Latitude)"
                            value={
                                coordinates.length === 2
                                    ? `${coordinates[0]}, ${coordinates[1]}`
                                    : null
                            }
                        />
                    </Grid.Col>
                </Grid>
            </Paper>

            {/* Contact */}
            <Paper withBorder radius="md" p="lg">
                <Title order={4} mb="md">
                    Contact Information
                </Title>

                <SimpleGrid cols={{ base: 1, sm: 3 }}>
                    <Group gap="xs" align="flex-start">
                        <IconPhone size={18} />
                        <DetailItem
                            label="Phone"
                            value={contact.phone}
                        />
                    </Group>

                    <Group gap="xs" align="flex-start">
                        <IconMail size={18} />
                        <DetailItem
                            label="Email"
                            value={contact.email}
                        />
                    </Group>

                    <Group gap="xs" align="flex-start">
                        <IconWorld size={18} />
                        <Stack gap={4}>
                            <Text size="xs" c="dimmed" fw={500}>
                                Website
                            </Text>

                            {contact.website ? (
                                <Text
                                    component="a"
                                    href={contact.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    size="sm"
                                    c="brand"
                                >
                                    Visit Website <IconExternalLink size={13} />
                                </Text>
                            ) : (
                                <Text size="sm">Not provided</Text>
                            )}
                        </Stack>
                    </Group>
                </SimpleGrid>
            </Paper>

            {/* Visiting Hours */}
            <Paper withBorder radius="md" p="lg">
                <Title order={4} mb="md">
                    Visiting Hours
                </Title>

                {gurudwara.visitingHours?.length > 0 ? (
                    <Stack gap="sm">
                        {gurudwara.visitingHours.map((item, index) => (
                            <Group
                                key={`${item.day}-${index}`}
                                justify="space-between"
                            >
                                <Text size="sm" fw={500}>
                                    {item.day}
                                </Text>

                                {item.isClosed ? (
                                    <Badge color="red" variant="light">
                                        Closed
                                    </Badge>
                                ) : (
                                    <Text size="sm" c="dimmed">
                                        {item.openingTime || "—"} -{" "}
                                        {item.closingTime || "—"}
                                    </Text>
                                )}
                            </Group>
                        ))}
                    </Stack>
                ) : (
                    <Text size="sm" c="dimmed">
                        Visiting hours not provided.
                    </Text>
                )}
            </Paper>

            {/* Facilities */}
            <Paper withBorder radius="md" p="lg">
                <Title order={4} mb="md">
                    Facilities
                </Title>

                {gurudwara.facilities?.length > 0 ? (
                    <Group gap="xs">
                        {gurudwara.facilities.map((facility, index) => (
                            <Badge
                                key={`${facility}-${index}`}
                                variant="light"
                                color="blue"
                                size="lg"
                            >
                                {facility}
                            </Badge>
                        ))}
                    </Group>
                ) : (
                    <Text size="sm" c="dimmed">
                        No facilities information available.
                    </Text>
                )}
            </Paper>

            {/* Gallery */}
            <Paper withBorder radius="md" p="lg">
                <Title order={4} mb="md">
                    Image Gallery
                </Title>

                {galleryImages.length > 0 ? (
                    <SimpleGrid cols={{ base: 2, sm: 3, md: 4 }}>
                        {galleryImages.map((image, index) => (
                            <Image
                                key={image._id || index}
                                src={image.url || image}
                                alt={`${gurudwara.name} image ${index + 1}`}
                                h={150}
                                fit="cover"
                                radius="md"
                            />
                        ))}
                    </SimpleGrid>
                ) : (
                    <Text size="sm" c="dimmed">
                        No gallery images available.
                    </Text>
                )}
            </Paper>
        </Stack>
    );
}

export default ViewGurudwara;
