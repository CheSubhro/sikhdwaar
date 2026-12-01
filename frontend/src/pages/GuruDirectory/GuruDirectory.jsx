
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    Anchor,
    Badge,
    Box,
    Button,
    Card,
    Container,
    Group,
    Image,
    Loader,
    Paper,
    SimpleGrid,
    Stack,
    Text,
    TextInput,
    ThemeIcon,
    Title,
} from "@mantine/core";
import {
    IconArrowRight,
    IconBook,
    IconSearch,
    IconUser,
} from "@tabler/icons-react";

import { getGurus } from "../../services/guruService";
import classes from "./GuruDirectory.module.css";

const getList = (response) => {
    const payload = response?.data?.data || response?.data || response;

    if (Array.isArray(payload)) return payload;

    return (
        payload?.gurus ||
        payload?.items ||
        payload?.results ||
        []
    );
};

const getGuruImage = (guru) => {
    return (
        guru?.coverImage?.url ||
        guru?.image?.url ||
        guru?.profileImage?.url ||
        guru?.imageUrl ||
        (typeof guru?.image === "string" ? guru.image : "") ||
        ""
    );
};

const GuruDirectory = () => {
    const [gurus, setGurus] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchGurus = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getGurus({
                    page: 1,
                    limit: 100,
                });

                const data = getList(response);

                setGurus(
                    [...data].sort(
                        (a, b) =>
                            Number(Boolean(b.isFeatured)) -
                            Number(Boolean(a.isFeatured))
                    )
                );
            } catch (err) {
                setError(
                    err?.response?.data?.message ||
                    err?.message ||
                    "Unable to load Sikh Gurus."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchGurus();
    }, []);

    const filteredGurus = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return gurus;

        return gurus.filter((guru) => {
            const searchableText = [
                guru.name,
                guru.title,
                guru.shortDescription,
                guru.description,
                guru.birthPlace,
                guru.birthDate,
                guru.deathDate,
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();

            return searchableText.includes(query);
        });
    }, [gurus, search]);

    return (
        <Box className={classes.page}>
            {/* Page Header */}

            {/* Medium Heritage Banner */}
            <Box className={classes.banner}>
                <Box className={classes.bannerDecoration} />

                <Container size="lg" className={classes.bannerContainer}>
                    <Box className={classes.bannerContent}>
                        <Group gap={8} className={classes.breadcrumb}>
                            <Anchor component={Link} to="/" c="white">
                                Home
                            </Anchor>
                            <Text c="rgba(255,255,255,0.65)">/</Text>
                            <Text c="white" fw={600}>Sikh Gurus</Text>
                        </Group>

                        <Badge
                            size="lg"
                            variant="light"
                            color="orange"
                            radius="xl"
                            className={classes.bannerBadge}
                        >
                            Sikh Heritage & History
                        </Badge>

                        <Title className={classes.bannerTitle}>
                            The Ten Sikh Gurus
                        </Title>

                        <Text className={classes.bannerDescription}>
                            Discover the lives, teachings and timeless legacy
                            of the ten Sikh Gurus who shaped Sikhism and
                            inspired generations through faith, equality and seva.
                        </Text>

                        <Group className={classes.bannerMeta} gap="sm">
                            <ThemeIcon
                                color="orange"
                                variant="light"
                                radius="xl"
                                size={34}
                            >
                                <IconBook size={18} />
                            </ThemeIcon>
                            <Text size="sm" c="white" fw={500}>
                                Explore their lives, teachings and contributions
                            </Text>
                        </Group>
                    </Box>
                </Container>
            </Box>

            <Container size="lg" py={{ base: 35, md: 55 }}>
                {/* Search and count */}
                <Group
                    justify="space-between"
                    align="center"
                    mb="xl"
                    gap="md"
                >
                    <Box>
                        <Title order={2} c="#172033" size="h2">
                            Sikh Gurus
                        </Title>
                        <Text size="sm" c="dimmed" mt={4}>
                            {loading
                                ? "Loading Gurus..."
                                : `${filteredGurus.length} Gurus found`}
                        </Text>
                    </Box>

                    <TextInput
                        className={classes.searchInput}
                        placeholder="Search by Guru name..."
                        leftSection={<IconSearch size={18} />}
                        value={search}
                        onChange={(event) =>
                            setSearch(event.currentTarget.value)
                        }
                        radius="md"
                        size="md"
                    />
                </Group>

                {/* Loading */}
                {loading && (
                    <Stack align="center" py={70}>
                        <Loader color="orange" size="lg" />
                        <Text c="dimmed" size="sm">
                            Loading Sikh Gurus...
                        </Text>
                    </Stack>
                )}

                {/* Error */}
                {!loading && error && (
                    <Paper className={classes.stateCard}>
                        <ThemeIcon
                            size={50}
                            radius="xl"
                            color="red"
                            variant="light"
                        >
                            <IconBook size={25} />
                        </ThemeIcon>
                        <Title order={3} mt="md">
                            Unable to load Sikh Gurus
                        </Title>
                        <Text c="dimmed" mt="xs">
                            {error}
                        </Text>
                        <Button
                            mt="lg"
                            color="orange"
                            onClick={() => window.location.reload()}
                        >
                            Try Again
                        </Button>
                    </Paper>
                )}

                {/* Empty */}
                {!loading && !error && filteredGurus.length === 0 && (
                    <Paper className={classes.stateCard}>
                        <ThemeIcon
                            size={50}
                            radius="xl"
                            color="orange"
                            variant="light"
                        >
                            <IconSearch size={25} />
                        </ThemeIcon>
                        <Title order={3} mt="md">
                            No Gurus Found
                        </Title>
                        <Text c="dimmed" mt="xs">
                            {search
                                ? "Try searching with another name."
                                : "No Sikh Gurus are available at the moment."}
                        </Text>
                    </Paper>
                )}

                {/* Guru Cards */}
                {!loading && !error && filteredGurus.length > 0 && (
                    <SimpleGrid
                        cols={{ base: 1, xs: 2, md: 3 }}
                        spacing={{ base: "md", md: "xl" }}
                        verticalSpacing="xl"
                    >
                        {filteredGurus.map((guru, index) => {
                            const guruId =
                                guru._id || guru.id || guru.slug;

                            const image = getGuruImage(guru);

                            const name =
                                guru.name || guru.title || "Sikh Guru";

                            const period = [
                                guru.birthDate,
                                guru.deathDate,
                            ]
                                .filter(Boolean)
                                .join(" – ");

                            const description =
                                guru.shortDescription ||
                                guru.description ||
                                guru.biography ||
                                "Explore the life and teachings of this Sikh Guru.";

                            return (
                                <Card
                                    key={guruId || index}
                                    className={classes.guruCard}
                                    padding={0}
                                    radius="lg"
                                >
                                    <Box className={classes.imageWrapper}>
                                        {image ? (
                                            <Image
                                                src={image}
                                                alt={name}
                                                className={classes.guruImage}
                                            />
                                        ) : (
                                            <Box className={classes.imageFallback}>
                                                <IconUser
                                                    size={65}
                                                    stroke={1.2}
                                                />
                                            </Box>
                                        )}

                                        {guru.isFeatured && (
                                            <Badge
                                                className={classes.featuredBadge}
                                                color="orange"
                                            >
                                                Featured
                                            </Badge>
                                        )}
                                    </Box>

                                    <Stack
                                        className={classes.cardContent}
                                        gap="sm"
                                    >
                                        <Box>
                                            {period && (
                                                <Text
                                                    size="xs"
                                                    c="#C65329"
                                                    fw={700}
                                                    mb={7}
                                                >
                                                    {period}
                                                </Text>
                                            )}

                                            <Title
                                                order={3}
                                                className={classes.guruName}
                                            >
                                                {name}
                                            </Title>
                                        </Box>

                                        <Text
                                            className={classes.description}
                                            lineClamp={3}
                                        >
                                            {description}
                                        </Text>

                                        <Box mt="auto" pt="sm">
                                            <Anchor
                                                component={Link}
                                                to={`/gurus/${guruId}`}
                                                className={classes.detailsLink}
                                                underline="never"
                                            >
                                                <Group gap={7}>
                                                    Explore Guru
                                                    <IconArrowRight size={17} />
                                                </Group>
                                            </Anchor>
                                        </Box>
                                    </Stack>
                                </Card>
                            );
                        })}
                    </SimpleGrid>
                )}
            </Container>
        </Box>
    );
};

export default GuruDirectory;
