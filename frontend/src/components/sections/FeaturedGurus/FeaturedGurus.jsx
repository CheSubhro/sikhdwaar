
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
    IconCalendar,
    IconRefresh,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { getFeaturedGurus } from "../../../services/guruService";
import classes from "./FeaturedGurus.module.css";

const getImage = (item) =>
    item?.coverImage?.url ||
    item?.coverImage ||
    item?.image?.url ||
    item?.imageUrl ||
    item?.avatar?.url ||
    "";

const getId = (item) => item?._id || item?.id || item?.slug;

const getDescription = (item) =>
    item?.shortDescription ||
    item?.biography ||
    item?.description ||
    "Discover the life, teachings and contributions of this Sikh Guru.";

const formatDate = (date) => {
    if (!date) return null;

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return null;

    return parsedDate.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
};

const FeaturedGurus = () => {
    const [gurus, setGurus] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchGurus = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getFeaturedGurus();

            const payload =
                response?.data?.data ||
                response?.data ||
                response;

            const list = Array.isArray(payload)
                ? payload
                : payload?.gurus ||
                payload?.items ||
                payload?.results ||
                [];

            const featured = list.filter(
                (item) => item?.isFeatured === true
            );

            setGurus(featured.slice(0, 3));
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Unable to load featured Sikh Gurus."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchGurus();
    }, [fetchGurus]);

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
                                THE TEN SIKH GURUS
                            </Badge>

                            <Title order={2} className={classes.sectionTitle}>
                                Learn About Sikh <span>Gurus</span>
                            </Title>

                            <Text className={classes.sectionDescription}>
                                Discover the lives, teachings and remarkable
                                contributions of the ten Sikh Gurus who shaped
                                Sikh faith and inspired generations.
                            </Text>
                        </Stack>

                        <Button
                            component={Link}
                            to="/gurus"
                            variant="outline"
                            rightSection={<IconArrowRight size={17} />}
                            className={classes.viewAllButton}
                        >
                            Explore All Gurus
                        </Button>
                    </Group>

                    {loading && (
                        <SimpleGrid
                            cols={{ base: 1, sm: 2, md: 3 }}
                            spacing="xl"
                        >
                            {[1, 2, 3].map((item) => (
                                <Card key={item} className={classes.card}>
                                    <Skeleton height={250} />
                                    <Stack gap="sm" p="md">
                                        <Skeleton height={20} width="65%" />
                                        <Skeleton height={14} width="45%" />
                                        <Skeleton height={50} />
                                        <Skeleton height={35} />
                                    </Stack>
                                </Card>
                            ))}
                        </SimpleGrid>
                    )}

                    {!loading && error && (
                        <Alert
                            color="red"
                            title="Unable to load Sikh Gurus"
                            icon={<IconRefresh size={18} />}
                        >
                            <Stack gap="sm">
                                <Text size="sm">{error}</Text>
                                <Button
                                    size="xs"
                                    variant="light"
                                    color="red"
                                    onClick={fetchGurus}
                                    w="fit-content"
                                >
                                    Try Again
                                </Button>
                            </Stack>
                        </Alert>
                    )}

                    {!loading && !error && gurus.length === 0 && (
                        <Box className={classes.emptyState}>
                            <Title order={3}>No Featured Gurus Yet</Title>
                            <Text>
                                Featured Sikh Gurus will appear here once
                                they are marked as featured from the Admin Panel.
                            </Text>
                            <Button
                                component={Link}
                                to="/gurus"
                                className={classes.primaryButton}
                            >
                                Explore Sikh Gurus
                            </Button>
                        </Box>
                    )}

                    {!loading && !error && gurus.length > 0 && (
                        <SimpleGrid
                            cols={{ base: 1, sm: 2, md: 3 }}
                            spacing="xl"
                        >
                            {gurus.map((guru) => {
                                const id = getId(guru);
                                const image = getImage(guru);
                                const birthDate = formatDate(guru?.birthDate);
                                const deathDate = formatDate(guru?.deathDate);

                                return (
                                    <Card
                                        key={id}
                                        padding={0}
                                        className={classes.card}
                                    >
                                        <Box className={classes.imageWrapper}>
                                            {image ? (
                                                <Image
                                                    src={image}
                                                    alt={guru?.name || "Sikh Guru"}
                                                    className={classes.guruImage}
                                                />
                                            ) : (
                                                <Box className={classes.imagePlaceholder}>
                                                    <Text>
                                                        {guru?.name?.charAt(0) || "G"}
                                                    </Text>
                                                </Box>
                                            )}

                                            <Badge className={classes.guruBadge}>
                                                {guru?.guruNumber
                                                    ? `GURU ${guru.guruNumber}`
                                                    : "SIKH GURU"}
                                            </Badge>
                                        </Box>

                                        <Stack gap="sm" className={classes.cardBody}>
                                            <Box>
                                                <Title
                                                    order={3}
                                                    className={classes.cardTitle}
                                                    lineClamp={1}
                                                >
                                                    {guru?.name || "Sikh Guru"}
                                                </Title>

                                                {guru?.title && (
                                                    <Text className={classes.guruTitle}>
                                                        {guru.title}
                                                    </Text>
                                                )}
                                            </Box>

                                            {(birthDate || deathDate) && (
                                                <Group
                                                    gap={7}
                                                    wrap="nowrap"
                                                    className={classes.dateInfo}
                                                >
                                                    <IconCalendar size={16} />
                                                    <Text>
                                                        {birthDate || "—"}
                                                        {" – "}
                                                        {deathDate || "—"}
                                                    </Text>
                                                </Group>
                                            )}

                                            <Text
                                                className={classes.cardDescription}
                                                lineClamp={3}
                                            >
                                                {getDescription(guru)}
                                            </Text>

                                            <Button
                                                component={Link}
                                                to={`/gurus/${id}`}
                                                variant="subtle"
                                                rightSection={
                                                    <IconArrowRight size={17} />
                                                }
                                                className={classes.detailsButton}
                                                disabled={!id}
                                            >
                                                View Biography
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

export default FeaturedGurus;
