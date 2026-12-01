
import React, { useCallback, useEffect, useState } from "react";
import {
    Alert,
    Badge,
    Box,
    Button,
    Card,
    Container,
    Group,
    Image,
    SimpleGrid,
    Skeleton,
    Stack,
    Text,
    Title,
} from "@mantine/core";
import {
    IconArrowRight,
    IconMapPin,
    IconRefresh,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { getFeaturedGurudwaras } from "../../../services/gurudwaraService";
import classes from "./FeaturedGurudwaras.module.css";

const getImage = (item) =>
    item?.coverImage?.url ||
    item?.coverImage ||
    item?.image?.url ||
    item?.imageUrl ||
    item?.thumbnail?.url ||
    "";

const getLocation = (item) => {
    const address = item?.address || {};
    const city = address?.city || item?.city || "";
    const state = address?.state || item?.state || "";

    return [city, state].filter(Boolean).join(", ") || "India";
};

const getDescription = (item) =>
    item?.shortDescription ||
    item?.description ||
    "Explore the history and spiritual significance of this sacred Gurudwara.";

const getId = (item) => item?._id || item?.id || item?.slug;

const FeaturedGurudwaras = () => {
    const [gurudwaras, setGurudwaras] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchGurudwaras = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getFeaturedGurudwaras();

            const payload =
                response?.data?.data ||
                response?.data ||
                response;

            const list = Array.isArray(payload)
                ? payload
                : payload?.gurudwaras ||
                payload?.items ||
                payload?.results ||
                [];

            const featured = list.filter(
                (item) => item?.isFeatured === true
            );

            setGurudwaras(featured.slice(0, 3));
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Unable to load featured Gurudwaras."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchGurudwaras();
    }, [fetchGurudwaras]);

    return (
        <Box component="section" className={classes.section}>
            <Container size="xl">
                <Stack gap="xl">
                    <Group
                        justify="space-between"
                        align="flex-end"
                        className={classes.sectionHeader}
                    >
                        <Stack gap={9} className={classes.headingContent}>
                            <Badge className={classes.eyebrow}>
                                SACRED PLACES
                            </Badge>

                            <Title order={2} className={classes.sectionTitle}>
                                Explore Sacred <span>Gurudwaras</span>
                            </Title>

                            <Text className={classes.sectionDescription}>
                                Discover the beauty, history and spiritual
                                significance of Sikhism's most remarkable
                                Gurudwaras.
                            </Text>
                        </Stack>

                        <Button
                            component={Link}
                            to="/gurudwaras"
                            variant="outline"
                            rightSection={<IconArrowRight size={17} />}
                            className={classes.viewAllButton}
                        >
                            Explore All
                        </Button>
                    </Group>

                    {loading && (
                        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="xl">
                            {[1, 2, 3].map((item) => (
                                <Card key={item} className={classes.card}>
                                    <Skeleton height={220} />
                                    <Stack gap="sm" p="md">
                                        <Skeleton height={20} width="65%" />
                                        <Skeleton height={14} width="45%" />
                                        <Skeleton height={45} />
                                        <Skeleton height={38} />
                                    </Stack>
                                </Card>
                            ))}
                        </SimpleGrid>
                    )}

                    {!loading && error && (
                        <Alert
                            color="red"
                            title="Unable to load Gurudwaras"
                            icon={<IconRefresh size={18} />}
                        >
                            <Stack gap="sm">
                                <Text size="sm">{error}</Text>
                                <Button
                                    size="xs"
                                    variant="light"
                                    color="red"
                                    onClick={fetchGurudwaras}
                                    w="fit-content"
                                >
                                    Try Again
                                </Button>
                            </Stack>
                        </Alert>
                    )}

                    {!loading && !error && gurudwaras.length === 0 && (
                        <Box className={classes.emptyState}>
                            <Title order={3}>No Featured Gurudwaras Yet</Title>
                            <Text>
                                Featured Gurudwaras will appear here once
                                they are published from the Admin Panel.
                            </Text>
                            <Button
                                component={Link}
                                to="/gurudwaras"
                                className={classes.primaryButton}
                            >
                                Browse Gurudwaras
                            </Button>
                        </Box>
                    )}

                    {!loading && !error && gurudwaras.length > 0 && (
                        <SimpleGrid
                            cols={{ base: 1, sm: 2, md: 3 }}
                            spacing="xl"
                        >
                            {gurudwaras.map((item) => {
                                const id = getId(item);
                                const image = getImage(item);

                                return (
                                    <Card
                                        key={id}
                                        className={classes.card}
                                        padding={0}
                                    >
                                        <Box className={classes.imageWrapper}>
                                            {image ? (
                                                <Image
                                                    src={image}
                                                    alt={item?.name || "Gurudwara"}
                                                    className={classes.cardImage}
                                                />
                                            ) : (
                                                <Box className={classes.imagePlaceholder}>
                                                    <Text>Gurudwara</Text>
                                                </Box>
                                            )}

                                            <Badge className={classes.featuredBadge}>
                                                Featured
                                            </Badge>
                                        </Box>

                                        <Stack gap="sm" className={classes.cardBody}>
                                            <Title
                                                order={3}
                                                className={classes.cardTitle}
                                                lineClamp={1}
                                            >
                                                {item?.name || "Gurudwara"}
                                            </Title>

                                            <Group
                                                gap={6}
                                                wrap="nowrap"
                                                className={classes.location}
                                            >
                                                <IconMapPin size={16} />
                                                <Text lineClamp={1}>
                                                    {getLocation(item)}
                                                </Text>
                                            </Group>

                                            <Text
                                                className={classes.cardDescription}
                                                lineClamp={3}
                                            >
                                                {getDescription(item)}
                                            </Text>

                                            <Button
                                                component={Link}
                                                to={`/gurudwaras/${id}`}
                                                variant="subtle"
                                                rightSection={<IconArrowRight size={17} />}
                                                className={classes.detailsButton}
                                                disabled={!id}
                                            >
                                                View Details
                                            </Button>
                                        </Stack>
                                    </Card>
                                );
                            })}
                        </SimpleGrid>
                    )}
                </Stack>
            </Container>
        </Box>
    );
};

export default FeaturedGurudwaras;
