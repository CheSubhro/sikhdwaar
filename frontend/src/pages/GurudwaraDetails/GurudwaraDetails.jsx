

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
    IconMapPin,
    IconPhone,
    IconMail,
    IconWorld,
    IconClock,
    IconCar,
    IconBuildingCommunity,
    IconCalendar,
    IconArrowLeft,
    IconExternalLink,
    IconHeartHandshake,
} from "@tabler/icons-react";

import { getGurudwaraById } from "../../services/gurudwaraService";

const sectionStyle = {
    padding: "28px",
    border: "1px solid #eee5dd",
    borderRadius: "14px",
    background: "#fff",
};

const SectionTitle = ({ children }) => (
    <Title order={3} mb="lg" c="#172033" fw={700}>
        {children}
    </Title>
);

const InfoItem = ({ icon: Icon, label, value, href }) => {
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

                {href ? (
                    <Anchor
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        c="#C65329"
                        fw={500}
                        style={{ overflowWrap: "anywhere" }}
                    >
                        {value}
                    </Anchor>
                ) : (
                    <Text fw={500} c="#263244" style={{ overflowWrap: "anywhere" }}>
                        {value}
                    </Text>
                )}
            </Box>
        </Group>
    );
};

const GurudwaraDetails = () => {
    const { id } = useParams();

    const [gurudwara, setGurudwara] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchGurudwara = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getGurudwaraById(id);
                setGurudwara(data);
            } catch (err) {
                setError(
                    err?.message || "Unable to load Gurudwara details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchGurudwara();
    }, [id]);

    if (loading) {
        return (
            <Container size="lg" py={80}>
                <Stack align="center" gap="md">
                    <Loader color="orange" size="lg" />
                    <Text c="dimmed">Loading Gurudwara details...</Text>
                </Stack>
            </Container>
        );
    }

    if (error || !gurudwara) {
        return (
            <Container size="lg" py={80}>
                <Paper p="xl" radius="lg" ta="center">
                    <Title order={3} mb="sm">
                        Unable to load Gurudwara
                    </Title>
                    <Text c="dimmed" mb="lg">
                        {error || "Gurudwara not found."}
                    </Text>
                    <Anchor component={Link} to="/gurudwaras" c="#C65329">
                        <Group justify="center" gap={6}>
                            <IconArrowLeft size={17} />
                            Back to Gurudwara Directory
                        </Group>
                    </Anchor>
                </Paper>
            </Container>
        );
    }

    const {
        name,
        slug,
        shortDescription,
        description,
        history,
        religiousSignificance,
        architecture,
        address = {},
        contact = {},
        visitingHours = [],
        facilities = [],
        coverImage = {},
        images = [],
        isFeatured,
        createdAt,
        location = {},
    } = gurudwara;

    const fullAddress = [
        address.addressLine,
        address.village,
        address.city,
        address.district,
        address.state,
        address.pincode,
        address.country,
    ]
        .filter(Boolean)
        .join(", ");

    const mapQuery =
        location.coordinates?.length === 2
            ? `${location.coordinates[1]},${location.coordinates[0]}`
            : fullAddress;

    const mapUrl = mapQuery
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`
        : null;

    const galleryImages = [
        coverImage?.url,
        ...images.map((image) => image?.url),
    ].filter(Boolean);

    const days = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
    ];

    const formatTime = (time) => {
        if (!time) return "Not specified";

        const [hours, minutes] = time.split(":");
        const date = new Date();
        date.setHours(Number(hours), Number(minutes), 0);

        return date.toLocaleTimeString("en-IN", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
        });
    };

    return (
        <Box bg="#FCFAF7" pb={70}>
            <Container size="lg" pt={25}>
                <Breadcrumbs mb="lg">
                    <Anchor component={Link} to="/" c="dimmed" size="sm">
                        Home
                    </Anchor>
                    <Anchor
                        component={Link}
                        to="/gurudwaras"
                        c="dimmed"
                        size="sm"
                    >
                        Gurudwaras
                    </Anchor>
                    <Text size="sm" c="#C65329" fw={600}>
                        {name}
                    </Text>
                </Breadcrumbs>

                <Anchor
                    component={Link}
                    to="/gurudwaras"
                    c="#C65329"
                    underline="never"
                >
                    <Group gap={6} mb="lg">
                        <IconArrowLeft size={17} />
                        <Text size="sm" fw={600}>
                            Back to Directory
                        </Text>
                    </Group>
                </Anchor>

                {/* Hero */}
                <Paper radius="lg" p={0} style={{ overflow: "hidden" }}>
                    {coverImage?.url && (
                        <Image
                            src={coverImage.url}
                            alt={coverImage.altText || name}
                            h={{ base: 230, sm: 360 }}
                            w="100%"
                            fit="cover"
                        />
                    )}

                    <Box p={{ base: "lg", md: 30 }}>
                        <Group mb="sm" gap="xs">
                            {isFeatured && (
                                <Badge color="orange" variant="light">
                                    Featured Gurudwara
                                </Badge>
                            )}

                            <Badge color="green" variant="light">
                                Published
                            </Badge>
                        </Group>

                        <Title
                            order={1}
                            c="#172033"
                            fw={800}
                            size="h1"
                            style={{
                                fontSize: "clamp(26px, 4vw, 42px)",
                                lineHeight: 1.25,
                                overflowWrap: "anywhere",
                            }}
                        >
                            {name}
                        </Title>

                        {shortDescription && (
                            <Text
                                mt="md"
                                size="lg"
                                c="#475569"
                                maw={850}
                                lh={1.7}
                            >
                                {shortDescription}
                            </Text>
                        )}

                        {fullAddress && (
                            <Group mt="lg" gap={7} align="flex-start">
                                <IconMapPin size={19} color="#C65329" />
                                <Text size="sm" c="dimmed" style={{ flex: 1 }}>
                                    {fullAddress}
                                </Text>
                            </Group>
                        )}
                    </Box>
                </Paper>

                {/* Main Information */}
                <Grid mt={35} gutter="lg">
                    <Grid.Col span={{ base: 12, md: 8 }}>
                        <Stack gap="lg">
                            {description && (
                                <Paper style={sectionStyle}>
                                    <SectionTitle>About Gurudwara</SectionTitle>
                                    <Text c="#475569" lh={1.9}>
                                        {description}
                                    </Text>
                                </Paper>
                            )}

                            {history && (
                                <Paper style={sectionStyle}>
                                    <SectionTitle>History</SectionTitle>
                                    <Text c="#475569" lh={1.9}>
                                        {history}
                                    </Text>
                                </Paper>
                            )}

                            {religiousSignificance && (
                                <Paper style={sectionStyle}>
                                    <SectionTitle>
                                        Religious Significance
                                    </SectionTitle>
                                    <Text c="#475569" lh={1.9}>
                                        {religiousSignificance}
                                    </Text>
                                </Paper>
                            )}

                            {architecture && (
                                <Paper style={sectionStyle}>
                                    <SectionTitle>Architecture</SectionTitle>
                                    <Text c="#475569" lh={1.9}>
                                        {architecture}
                                    </Text>
                                </Paper>
                            )}

                            {/* Facilities */}
                            {facilities.length > 0 && (
                                <Paper style={sectionStyle}>
                                    <SectionTitle>Facilities</SectionTitle>

                                    <SimpleGrid
                                        cols={{ base: 1, sm: 2 }}
                                        spacing="md"
                                    >
                                        {facilities.map((facility, index) => (
                                            <Group key={index} gap="sm">
                                                <ThemeIcon
                                                    color="orange"
                                                    variant="light"
                                                    radius="xl"
                                                >
                                                    <IconHeartHandshake size={17} />
                                                </ThemeIcon>
                                                <Text fw={500} c="#334155">
                                                    {facility}
                                                </Text>
                                            </Group>
                                        ))}
                                    </SimpleGrid>
                                </Paper>
                            )}

                            {/* Gallery */}
                            {galleryImages.length > 0 && (
                                <Paper style={sectionStyle}>
                                    <SectionTitle>Photo Gallery</SectionTitle>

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
                                <SectionTitle>Contact Information</SectionTitle>

                                <Stack gap="lg">
                                    <InfoItem
                                        icon={IconMapPin}
                                        label="Address"
                                        value={fullAddress}
                                    />

                                    <InfoItem
                                        icon={IconPhone}
                                        label="Phone"
                                        value={contact.phone}
                                        href={
                                            contact.phone
                                                ? `tel:${contact.phone}`
                                                : null
                                        }
                                    />

                                    <InfoItem
                                        icon={IconMail}
                                        label="Email"
                                        value={contact.email}
                                        href={
                                            contact.email
                                                ? `mailto:${contact.email}`
                                                : null
                                        }
                                    />

                                    <InfoItem
                                        icon={IconWorld}
                                        label="Website"
                                        value={contact.website}
                                        href={contact.website || null}
                                    />

                                    {mapUrl && (
                                        <Anchor
                                            href={mapUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            c="#C65329"
                                            fw={600}
                                        >
                                            <Group gap={7}>
                                                <IconMapPin size={18} />
                                                View on Google Maps
                                                <IconExternalLink size={15} />
                                            </Group>
                                        </Anchor>
                                    )}
                                </Stack>
                            </Paper>

                            {/* Visiting Hours */}
                            {visitingHours.length > 0 && (
                                <Paper style={sectionStyle}>
                                    <Group gap="xs" mb="lg">
                                        <ThemeIcon
                                            color="orange"
                                            variant="light"
                                        >
                                            <IconClock size={18} />
                                        </ThemeIcon>
                                        <Title order={3} c="#172033">
                                            Visiting Hours
                                        </Title>
                                    </Group>

                                    <Stack gap="sm">
                                        {days.map((day) => {
                                            const schedule =
                                                visitingHours.find(
                                                    (item) => item.day === day
                                                );

                                            return (
                                                <Box key={day}>
                                                    <Group
                                                        justify="space-between"
                                                        align="center"
                                                        gap="xs"
                                                        wrap="nowrap"
                                                    >
                                                        <Text
                                                            size="sm"
                                                            fw={600}
                                                            c="#334155"
                                                        >
                                                            {day}
                                                        </Text>

                                                        <Text
                                                            size="sm"
                                                            c={
                                                                !schedule ||
                                                                    schedule.isClosed
                                                                    ? "red"
                                                                    : "#475569"
                                                            }
                                                            ta="right"
                                                        >
                                                            {!schedule
                                                                ? "Not specified"
                                                                : schedule.isClosed
                                                                    ? "Closed"
                                                                    : schedule.openingTime &&
                                                                        schedule.closingTime
                                                                        ? `${formatTime(schedule.openingTime)} - ${formatTime(schedule.closingTime)}`
                                                                        : "Not specified"}
                                                        </Text>
                                                    </Group>
                                                    <Divider mt="sm" color="#eee5dd" />
                                                </Box>
                                            );
                                        })}
                                    </Stack>
                                </Paper>
                            )}

                            {createdAt && (
                                <Paper style={sectionStyle}>
                                    <Group gap="sm">
                                        <ThemeIcon
                                            color="orange"
                                            variant="light"
                                        >
                                            <IconCalendar size={18} />
                                        </ThemeIcon>
                                        <Box>
                                            <Text size="xs" c="dimmed">
                                                Added to SikhDwaar
                                            </Text>
                                            <Text fw={600} size="sm">
                                                {new Date(createdAt).toLocaleDateString(
                                                    "en-IN",
                                                    {
                                                        day: "numeric",
                                                        month: "long",
                                                        year: "numeric",
                                                    }
                                                )}
                                            </Text>
                                        </Box>
                                    </Group>
                                </Paper>
                            )}
                        </Stack>
                    </Grid.Col>
                </Grid>
            </Container>
        </Box>
    );
};

export default GurudwaraDetails;
