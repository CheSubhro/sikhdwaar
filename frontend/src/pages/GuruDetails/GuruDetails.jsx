
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    Anchor,
    Badge,
    Box,
    Breadcrumbs,
    Container,
    Divider,
    Grid,
    Group,
    Image,
    Loader,
    Paper,
    SimpleGrid,
    Stack,
    Text,
    ThemeIcon,
    Title,
} from "@mantine/core";
import {
    IconArrowLeft,
    IconBook,
    IconCalendar,
    IconHeartHandshake,
    IconMapPin,
    IconUser,
    IconUsers,
    IconFlag,
} from "@tabler/icons-react";

import { getGuruById } from "../../services/guruService";
import classes from "./GuruDetails.module.css";

const sectionStyle = {
    padding: "28px",
    border: "1px solid #eee5dd",
    borderRadius: "14px",
    background: "#fff",
};

const formatDate = (value) => {
    if (!value) return "";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
};

const InfoItem = ({ icon: Icon, label, value }) => {
    if (!value) return null;

    return (
        <Group align="flex-start" wrap="nowrap" gap="sm">
            <ThemeIcon
                size={38}
                radius="md"
                variant="light"
                color="orange"
            >
                <Icon size={19} />
            </ThemeIcon>

            <Box style={{ minWidth: 0, flex: 1 }}>
                <Text size="xs" c="dimmed" fw={600}>
                    {label}
                </Text>
                <Text
                    fw={500}
                    c="#263244"
                    style={{ overflowWrap: "anywhere" }}
                >
                    {value}
                </Text>
            </Box>
        </Group>
    );
};

const DetailSection = ({ title, content, icon: Icon = IconBook }) => {
    if (
        !content ||
        (Array.isArray(content) && content.length === 0)
    ) {
        return null;
    }

    return (
        <Paper style={sectionStyle}>
            <Group gap="sm" mb="lg">
                <ThemeIcon color="orange" variant="light" radius="md" size={38}>
                    <Icon size={19} />
                </ThemeIcon>

                <Title order={3} c="#172033" fw={700}>
                    {title}
                </Title>
            </Group>

            {Array.isArray(content) ? (
                <Stack gap="sm">
                    {content.map((item, index) => (
                        <Group key={index} align="flex-start" gap="sm">
                            <ThemeIcon
                                size={25}
                                radius="xl"
                                color="orange"
                                variant="light"
                            >
                                <IconHeartHandshake size={14} />
                            </ThemeIcon>

                            <Text c="#475569" lh={1.7} style={{ flex: 1 }}>
                                {item}
                            </Text>
                        </Group>
                    ))}
                </Stack>
            ) : (
                <Text c="#475569" lh={1.9} style={{ whiteSpace: "pre-line" }}>
                    {content}
                </Text>
            )}
        </Paper>
    );
};

const GuruDetails = () => {
    const { id } = useParams();

    const [guru, setGuru] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchGuru = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getGuruById(id);
                setGuru(data);
            } catch (err) {
                setError(
                    err?.response?.data?.message ||
                    err?.message ||
                    "Unable to load Guru details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchGuru();
    }, [id]);

    if (loading) {
        return (
            <Container size="lg" py={80}>
                <Stack align="center" gap="md">
                    <Loader color="orange" size="lg" />
                    <Text c="dimmed">Loading Guru details...</Text>
                </Stack>
            </Container>
        );
    }

    if (error || !guru) {
        return (
            <Container size="lg" py={80}>
                <Paper p="xl" radius="lg" ta="center">
                    <Title order={3} mb="sm">
                        Unable to load Sikh Guru
                    </Title>

                    <Text c="dimmed" mb="lg">
                        {error || "Guru not found."}
                    </Text>

                    <Anchor component={Link} to="/gurus" c="#C65329">
                        <Group justify="center" gap={6}>
                            <IconArrowLeft size={17} />
                            Back to Sikh Gurus
                        </Group>
                    </Anchor>
                </Paper>
            </Container>
        );
    }

    const {
        name,
        guruNumber,
        title,
        shortDescription,
        biography,
        teachings = [],
        contributions = [],
        birthDate,
        deathDate,
        birthPlace,
        family = {},
        gurushipStartDate,
        gurushipEndDate,
        importantEvents = [],
        coverImage,
        images = [],
        isFeatured,
    } = guru;

    const galleryImages = [
        coverImage?.url,
        ...images.map((image) => image?.url),
    ].filter(Boolean);

    const familyMembers = [
        { label: "Father", value: family.father },
        { label: "Mother", value: family.mother },
        { label: "Spouse", value: family.spouse },
    ].filter((item) => item.value);

    return (
        <Box className={classes.page}>
            <Container size="lg" pt={25}>
                <Breadcrumbs mb="lg">
                    <Anchor component={Link} to="/" c="dimmed" size="sm">
                        Home
                    </Anchor>

                    <Anchor
                        component={Link}
                        to="/gurus"
                        c="dimmed"
                        size="sm"
                    >
                        Sikh Gurus
                    </Anchor>

                    <Text size="sm" c="#C65329" fw={600}>
                        {name}
                    </Text>
                </Breadcrumbs>

                <Anchor
                    component={Link}
                    to="/gurus"
                    c="#C65329"
                    underline="never"
                >
                    <Group gap={6} mb="lg">
                        <IconArrowLeft size={17} />
                        <Text size="sm" fw={600}>
                            Back to Sikh Gurus
                        </Text>
                    </Group>
                </Anchor>

                {/* Guru Hero */}
                <Paper radius="lg" p={0} className={classes.hero}>
                    <Grid gutter={0} align="stretch">
                        {coverImage?.url && (
                            <Grid.Col span={{ base: 12, sm: 5 }}>
                                <Image
                                    src={coverImage.url}
                                    alt={coverImage.altText || name}
                                    className={classes.heroImage}
                                />
                            </Grid.Col>
                        )}

                        <Grid.Col span={{ base: 12, sm: coverImage?.url ? 7 : 12 }}>
                            <Stack
                                justify="center"
                                className={classes.heroContent}
                            >
                                <Group gap="xs">
                                    {guruNumber && (
                                        <Badge color="orange" variant="light">
                                            {`Sikh Guru ${guruNumber}`}
                                        </Badge>
                                    )}

                                    {isFeatured && (
                                        <Badge color="green" variant="light">
                                            Featured Guru
                                        </Badge>
                                    )}
                                </Group>

                                <Title className={classes.guruTitle}>
                                    {name}
                                </Title>

                                {title && (
                                    <Text
                                        fw={700}
                                        c="#C65329"
                                        size="lg"
                                    >
                                        {title}
                                    </Text>
                                )}

                                {shortDescription && (
                                    <Text c="#475569" size="md" lh={1.8}>
                                        {shortDescription}
                                    </Text>
                                )}

                                {(birthDate || deathDate) && (
                                    <Group gap="xs">
                                        <IconCalendar
                                            size={19}
                                            color="#C65329"
                                        />

                                        <Text size="sm" c="dimmed">
                                            {formatDate(birthDate) || "Birth date unavailable"}
                                            {" — "}
                                            {formatDate(deathDate) || "Death date unavailable"}
                                        </Text>
                                    </Group>
                                )}
                            </Stack>
                        </Grid.Col>
                    </Grid>
                </Paper>

                {/* Main Content */}
                <Grid mt={35} gutter="lg">
                    <Grid.Col span={{ base: 12, md: 8 }}>
                        <Stack gap="lg">
                            <DetailSection
                                title="Biography & Life History"
                                content={biography}
                                icon={IconBook}
                            />

                            <DetailSection
                                title="Teachings & Philosophy"
                                content={teachings}
                                icon={IconHeartHandshake}
                            />

                            <DetailSection
                                title="Contributions & Achievements"
                                content={contributions}
                                icon={IconFlag}
                            />

                            {/* Important Events */}
                            {importantEvents.length > 0 && (
                                <Paper style={sectionStyle}>
                                    <Group gap="sm" mb="xl">
                                        <ThemeIcon
                                            color="orange"
                                            variant="light"
                                            size={38}
                                        >
                                            <IconCalendar size={19} />
                                        </ThemeIcon>

                                        <Title order={3} c="#172033">
                                            Important Events
                                        </Title>
                                    </Group>

                                    <Stack gap="lg">
                                        {importantEvents.map((event, index) => (
                                            <Box
                                                key={index}
                                                className={classes.timelineItem}
                                            >
                                                <Text
                                                    size="xs"
                                                    fw={700}
                                                    c="#C65329"
                                                    mb={5}
                                                >
                                                    {formatDate(event.date)}
                                                </Text>

                                                <Title
                                                    order={4}
                                                    c="#172033"
                                                    mb={5}
                                                >
                                                    {event.title}
                                                </Title>

                                                {event.description && (
                                                    <Text
                                                        size="sm"
                                                        c="#475569"
                                                        lh={1.8}
                                                    >
                                                        {event.description}
                                                    </Text>
                                                )}
                                            </Box>
                                        ))}
                                    </Stack>
                                </Paper>
                            )}

                            {/* Family */}
                            {familyMembers.length > 0 && (
                                <Paper style={sectionStyle}>
                                    <Group gap="sm" mb="lg">
                                        <ThemeIcon
                                            color="orange"
                                            variant="light"
                                            size={38}
                                        >
                                            <IconUsers size={19} />
                                        </ThemeIcon>

                                        <Title order={3} c="#172033">
                                            Family Information
                                        </Title>
                                    </Group>

                                    <SimpleGrid
                                        cols={{ base: 1, sm: 2 }}
                                        spacing="lg"
                                    >
                                        {familyMembers.map((member) => (
                                            <InfoItem
                                                key={member.label}
                                                icon={IconUser}
                                                label={member.label}
                                                value={member.value}
                                            />
                                        ))}
                                    </SimpleGrid>

                                    {family.children?.length > 0 && (
                                        <Box mt="xl">
                                            <Text
                                                size="sm"
                                                c="dimmed"
                                                fw={600}
                                                mb="sm"
                                            >
                                                Children
                                            </Text>

                                            <Group gap="xs">
                                                {family.children.map((child, index) => (
                                                    <Badge
                                                        key={index}
                                                        size="lg"
                                                        variant="light"
                                                        color="orange"
                                                    >
                                                        {child}
                                                    </Badge>
                                                ))}
                                            </Group>
                                        </Box>
                                    )}
                                </Paper>
                            )}

                            {/* Gallery */}
                            {galleryImages.length > 0 && (
                                <Paper style={sectionStyle}>
                                    <Title order={3} mb="lg" c="#172033">
                                        Photo Gallery
                                    </Title>

                                    <SimpleGrid
                                        cols={{ base: 1, xs: 2 }}
                                        spacing="md"
                                    >
                                        {galleryImages.map((image, index) => (
                                            <Image
                                                key={index}
                                                src={image}
                                                alt={`${name} - Photo ${index + 1}`}
                                                radius="md"
                                                h={220}
                                                fit="cover"
                                            />
                                        ))}
                                    </SimpleGrid>
                                </Paper>
                            )}
                        </Stack>
                    </Grid.Col>

                    {/* Sidebar */}
                    <Grid.Col span={{ base: 12, md: 4 }}>
                        <Stack gap="lg">
                            <Paper style={sectionStyle}>
                                <Title order={3} mb="lg" c="#172033">
                                    Personal Information
                                </Title>

                                <Stack gap="lg">
                                    <InfoItem
                                        icon={IconCalendar}
                                        label="Date of Birth"
                                        value={formatDate(birthDate)}
                                    />

                                    <InfoItem
                                        icon={IconCalendar}
                                        label="Date of Passing"
                                        value={formatDate(deathDate)}
                                    />

                                    <InfoItem
                                        icon={IconMapPin}
                                        label="Birth Place"
                                        value={birthPlace}
                                    />
                                </Stack>
                            </Paper>

                            {(gurushipStartDate || gurushipEndDate) && (
                                <Paper style={sectionStyle}>
                                    <Title order={3} mb="lg" c="#172033">
                                        Guruship Period
                                    </Title>

                                    <Stack gap="lg">
                                        <InfoItem
                                            icon={IconCalendar}
                                            label="Guruship Started"
                                            value={formatDate(gurushipStartDate)}
                                        />

                                        <InfoItem
                                            icon={IconCalendar}
                                            label="Guruship Ended"
                                            value={formatDate(gurushipEndDate)}
                                        />
                                    </Stack>
                                </Paper>
                            )}
                        </Stack>
                    </Grid.Col>
                </Grid>
            </Container>
        </Box>
    );
};

export default GuruDetails;
