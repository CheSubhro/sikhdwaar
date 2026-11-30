
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    ActionIcon,
    Alert,
    Badge,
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
    Tooltip,
} from "@mantine/core";

import {
    IconArrowLeft,
    IconCalendar,
    IconEdit,
    IconMapPin,
    IconRefresh,
    IconUser,
} from "@tabler/icons-react";

import { getGuruById } from "../services/guruService";
import { Button } from "../components/common";

const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    });
};

const InfoItem = ({ label, value }) => (
    <Stack gap={4}>
        <Text size="xs" c="dimmed" fw={600}>
            {label}
        </Text>
        <Text size="sm" fw={500}>
            {value || "—"}
        </Text>
    </Stack>
);

const GuruSection = ({ title, children }) => (
    <Paper withBorder radius="md" p="lg">
        <Stack gap="md">
            <Title order={4}>{title}</Title>
            <Divider />
            {children}
        </Stack>
    </Paper>
);

const GuruTags = ({ items, color = "brand" }) => {
    if (!items?.length) {
        return (
            <Text size="sm" c="dimmed">
                No information available.
            </Text>
        );
    }

    return (
        <Group gap="xs">
            {items.map((item, index) => (
                <Badge
                    key={`${item}-${index}`}
                    color={color}
                    variant="light"
                    size="lg"
                    style={{
                        whiteSpace: "normal",
                        height: "auto",
                        padding: "7px 12px",
                    }}
                >
                    {item}
                </Badge>
            ))}
        </Group>
    );
};

const ViewGuru = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [guru, setGuru] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchGuru = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getGuruById(id);

            const result =
                response?.data?.guru ||
                response?.data ||
                response?.guru ||
                response;

            if (!result?._id) {
                throw new Error("Guru information not found.");
            }

            setGuru(result);
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Failed to load Guru details."
            );
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchGuru();
    }, [fetchGuru]);

    if (loading) {
        return (
            <Stack align="center" justify="center" py={80}>
                <Loader color="brand" />
                <Text size="sm" c="dimmed">
                    Loading Guru details...
                </Text>
            </Stack>
        );
    }

    if (error) {
        return (
            <Stack gap="md">
                <Button
                    variant="subtle"
                    color="gray"
                    leftSection={<IconArrowLeft size={16} />}
                    onClick={() => navigate("/gurus")}
                >
                    Back to Gurus
                </Button>

                <Alert color="red" title="Unable to load Guru">
                    {error}
                </Alert>

                <Group>
                    <Button
                        leftSection={<IconRefresh size={16} />}
                        onClick={fetchGuru}
                    >
                        Retry
                    </Button>
                </Group>
            </Stack>
        );
    }

    if (!guru) return null;

    const coverUrl =
        typeof guru.coverImage === "string"
            ? guru.coverImage
            : guru.coverImage?.url;

    return (
        <Stack gap="lg">
            {/* Header */}
            <Group justify="space-between" align="center">
                <Group gap="sm">
                    <Button
                        variant="subtle"
                        color="gray"
                        leftSection={<IconArrowLeft size={16} />}
                        onClick={() => navigate("/gurus")}
                    >
                        Back
                    </Button>

                    <Stack gap={2}>
                        <Title order={2}>Guru Details</Title>
                        <Text size="sm" c="dimmed">
                            View complete Guru information.
                        </Text>
                    </Stack>
                </Group>

                <Group>
                    <Button
                        variant="outline"
                        leftSection={<IconRefresh size={16} />}
                        onClick={fetchGuru}
                    >
                        Refresh
                    </Button>

                    <Button
                        leftSection={<IconEdit size={16} />}
                        onClick={() =>
                            navigate(`/gurus/${guru._id}/edit`)
                        }
                    >
                        Edit Guru
                    </Button>
                </Group>
            </Group>

            {/* Profile Overview */}
            <Paper withBorder radius="md" p="lg">
                <Grid align="center">
                    <Grid.Col span={{ base: 12, sm: 4, md: 3 }}>
                        <Image
                            src={coverUrl || null}
                            alt={guru.name}
                            radius="md"
                            h={210}
                            w="100%"
                            fit="cover"
                            fallbackSrc="https://placehold.co/400x300?text=Guru"
                        />
                    </Grid.Col>

                    <Grid.Col span={{ base: 12, sm: 8, md: 9 }}>
                        <Stack gap="sm">
                            <Title order={2}>
                                {guru.name}
                            </Title>

                            {guru.title && (
                                <Text c="dimmed" size="md">
                                    {guru.title}
                                </Text>
                            )}

                            <Group gap="xs">
                                <Badge color="blue" variant="light">
                                    Guru #{guru.guruNumber || "—"}
                                </Badge>

                                <Badge
                                    color={
                                        guru.status === "published"
                                            ? "green"
                                            : "gray"
                                    }
                                    variant="light"
                                    tt="capitalize"
                                >
                                    {guru.status || "Unknown"}
                                </Badge>

                                {guru.isFeatured && (
                                    <Badge color="orange" variant="light">
                                        Featured
                                    </Badge>
                                )}
                            </Group>

                            <Text size="sm" c="dimmed">
                                {guru.shortDescription || "No short description available."}
                            </Text>

                            <Group gap="xs">
                                <IconCalendar size={16} color="gray" />
                                <Text size="sm" c="dimmed">
                                    {formatDate(guru.birthDate)}
                                    {" — "}
                                    {formatDate(guru.deathDate)}
                                </Text>
                            </Group>

                            {guru.birthPlace && (
                                <Group gap="xs">
                                    <IconMapPin size={16} color="gray" />
                                    <Text size="sm" c="dimmed">
                                        {guru.birthPlace}
                                    </Text>
                                </Group>
                            )}
                        </Stack>
                    </Grid.Col>
                </Grid>
            </Paper>

            {/* Biography */}
            <GuruSection title="Biography">
                <Text
                    size="sm"
                    style={{
                        lineHeight: 1.9,
                        whiteSpace: "pre-wrap",
                    }}
                >
                    {guru.biography || "No biography available."}
                </Text>
            </GuruSection>

            {/* Teachings */}
            <GuruSection title="Teachings">
                <GuruTags items={guru.teachings} color="orange" />
            </GuruSection>

            {/* Contributions */}
            <GuruSection title="Contributions">
                <GuruTags items={guru.contributions} color="blue" />
            </GuruSection>

            {/* Important Dates */}
            <GuruSection title="Important Dates">
                <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }}>
                    <InfoItem
                        label="Birth Date"
                        value={formatDate(guru.birthDate)}
                    />

                    <InfoItem
                        label="Death Date"
                        value={formatDate(guru.deathDate)}
                    />

                    <InfoItem
                        label="Guruship Start"
                        value={formatDate(guru.gurushipStartDate)}
                    />

                    <InfoItem
                        label="Guruship End"
                        value={formatDate(guru.gurushipEndDate)}
                    />
                </SimpleGrid>
            </GuruSection>

            {/* Family */}
            <GuruSection title="Family Information">
                <SimpleGrid cols={{ base: 1, sm: 2 }}>
                    <InfoItem
                        label="Father"
                        value={guru.family?.father}
                    />

                    <InfoItem
                        label="Mother"
                        value={guru.family?.mother}
                    />

                    <InfoItem
                        label="Spouse"
                        value={guru.family?.spouse}
                    />

                    <Stack gap={4}>
                        <Text size="xs" c="dimmed" fw={600}>
                            Children
                        </Text>

                        <GuruTags
                            items={guru.family?.children}
                            color="gray"
                        />
                    </Stack>
                </SimpleGrid>
            </GuruSection>

            {/* Important Events */}
            <GuruSection title="Important Events">
                {guru.importantEvents?.length ? (
                    <Stack gap="md">
                        {guru.importantEvents.map((event, index) => (
                            <Group
                                key={index}
                                align="flex-start"
                                wrap="nowrap"
                            >
                                <Paper
                                    bg="var(--mantine-color-brand-light)"
                                    p="sm"
                                    radius="md"
                                >
                                    <IconCalendar
                                        size={20}
                                        color="var(--mantine-color-brand-filled)"
                                    />
                                </Paper>

                                <Stack gap={4} style={{ flex: 1 }}>
                                    <Text fw={600} size="sm">
                                        {event.title}
                                    </Text>

                                    <Text size="xs" c="dimmed">
                                        {formatDate(event.date)}
                                    </Text>

                                    <Text size="sm">
                                        {event.description || "No description available."}
                                    </Text>
                                </Stack>
                            </Group>
                        ))}
                    </Stack>
                ) : (
                    <Text size="sm" c="dimmed">
                        No important events available.
                    </Text>
                )}
            </GuruSection>

            {/* Gallery */}
            <GuruSection title="Gallery">
                {guru.images?.length ? (
                    <SimpleGrid cols={{ base: 2, sm: 3, md: 4 }}>
                        {guru.images.map((image, index) => {
                            const imageUrl =
                                typeof image === "string"
                                    ? image
                                    : image.url;

                            return (
                                <Image
                                    key={image.publicId || index}
                                    src={imageUrl}
                                    alt={
                                        image.altText ||
                                        `${guru.name} gallery image`
                                    }
                                    h={160}
                                    radius="md"
                                    fit="cover"
                                />
                            );
                        })}
                    </SimpleGrid>
                ) : (
                    <Text size="sm" c="dimmed">
                        No gallery images available.
                    </Text>
                )}
            </GuruSection>

            {/* Record Information */}
            <GuruSection title="Record Information">
                <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }}>
                    <InfoItem
                        label="Guru ID"
                        value={guru._id}
                    />

                    <InfoItem
                        label="Slug"
                        value={guru.slug}
                    />

                    <InfoItem
                        label="Created At"
                        value={formatDate(guru.createdAt)}
                    />

                    <InfoItem
                        label="Last Updated"
                        value={formatDate(guru.updatedAt)}
                    />
                </SimpleGrid>
            </GuruSection>
        </Stack>
    );
};

export default ViewGuru;
