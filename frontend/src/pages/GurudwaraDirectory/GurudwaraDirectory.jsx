
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
    Alert,
    Badge,
    Box,
    Button,
    Card,
    Container,
    Image,
    Select,
    SimpleGrid,
    Skeleton,
    Stack,
    Text,
    TextInput,
    Title,
} from "@mantine/core";
import {
    IconBuildingMosque,
    IconMapPin,
    IconSearch,
    IconRefresh,
    IconArrowRight,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { getGurudwaras } from "../../services/gurudwaraService";
import classes from "./GurudwaraDirectory.module.css";

const getList = (response) => {
    const payload =
        response?.data?.data ||
        response?.data ||
        response;

    if (Array.isArray(payload)) return payload;

    return (
        payload?.gurudwaras ||
        payload?.items ||
        payload?.results ||
        []
    );
};

const getName = (item) =>
    item?.name || item?.gurudwaraName || "Gurudwara";

const getImage = (item) =>
    item?.coverImage?.url ||
    item?.coverImage ||
    item?.image?.url ||
    item?.imageUrl ||
    item?.thumbnail?.url ||
    "";

const getCity = (item) =>
    item?.address?.city ||
    item?.city ||
    "";

const getState = (item) =>
    item?.address?.state ||
    item?.state ||
    "";

const getLocation = (item) =>
    [getCity(item), getState(item)].filter(Boolean).join(", ") ||
    item?.location ||
    "Location not available";

const getId = (item) => item?._id || item?.id || item?.slug;

const GurudwaraDirectory = () => {
    const [gurudwaras, setGurudwaras] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedState, setSelectedState] = useState(null);
    const [selectedCity, setSelectedCity] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchGurudwaras = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getGurudwaras();
            setGurudwaras(getList(response));
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Unable to load Gurudwaras."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchGurudwaras();
    }, [fetchGurudwaras]);

    const states = useMemo(() => {
        return [...new Set(
            gurudwaras.map(getState).filter(Boolean)
        )].sort();
    }, [gurudwaras]);

    const cities = useMemo(() => {
        const filtered = selectedState
            ? gurudwaras.filter(
                (item) => getState(item) === selectedState
            )
            : gurudwaras;

        return [...new Set(
            filtered.map(getCity).filter(Boolean)
        )].sort();
    }, [gurudwaras, selectedState]);

    const filteredGurudwaras = useMemo(() => {
        const keyword = search.trim().toLowerCase();

        return gurudwaras.filter((item) => {
            const searchableText = [
                getName(item),
                getCity(item),
                getState(item),
                item?.description,
                item?.address?.addressLine,
                item?.address?.street,
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();

            const matchesSearch =
                !keyword || searchableText.includes(keyword);

            const matchesState =
                !selectedState || getState(item) === selectedState;

            const matchesCity =
                !selectedCity || getCity(item) === selectedCity;

            return matchesSearch && matchesState && matchesCity;
        });
    }, [gurudwaras, search, selectedState, selectedCity]);

    const clearFilters = () => {
        setSearch("");
        setSelectedState(null);
        setSelectedCity(null);
    };

    return (
        <Box className={classes.page}>
            <Box className={classes.hero}>
                <Container size="xl">
                    <Stack align="center" gap="md" className={classes.heroContent}>
                        <Badge className={classes.heroBadge}>
                            EXPLORE SIKH HERITAGE
                        </Badge>

                        <Title order={1} className={classes.heroTitle}>
                            Discover <span>Gurudwaras</span>
                        </Title>

                        <Text className={classes.heroDescription}>
                            Explore sacred Sikh places, discover their history
                            and learn about the spiritual heritage of each
                            Gurudwara.
                        </Text>
                    </Stack>
                </Container>
            </Box>

            <Container size="xl" className={classes.directoryContainer}>
                <Box className={classes.filterPanel}>
                    <TextInput
                        placeholder="Search by Gurudwara name or location..."
                        leftSection={<IconSearch size={18} />}
                        value={search}
                        onChange={(event) => setSearch(event.currentTarget.value)}
                        className={classes.searchInput}
                    />

                    <Select
                        placeholder="All States"
                        data={states}
                        value={selectedState}
                        onChange={(value) => {
                            setSelectedState(value);
                            setSelectedCity(null);
                        }}
                        clearable
                        searchable
                        className={classes.filterSelect}
                    />

                    <Select
                        placeholder="All Cities"
                        data={cities}
                        value={selectedCity}
                        onChange={setSelectedCity}
                        clearable
                        searchable
                        className={classes.filterSelect}
                    />

                    <Button
                        variant="subtle"
                        color="gray"
                        onClick={clearFilters}
                        className={classes.clearButton}
                    >
                        Clear Filters
                    </Button>
                </Box>

                <Box className={classes.resultsHeader}>
                    <Box>
                        <Title order={2} className={classes.resultsTitle}>
                            Gurudwara Directory
                        </Title>
                        <Text className={classes.resultsDescription}>
                            Explore sacred places across the Sikh community.
                        </Text>
                    </Box>

                    {!loading && !error && (
                        <Badge className={classes.countBadge}>
                            {filteredGurudwaras.length} Places Found
                        </Badge>
                    )}
                </Box>

                {loading && (
                    <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <Card key={index} radius="lg" padding="md">
                                <Skeleton height={210} radius="md" />
                                <Skeleton height={20} mt="md" width="70%" />
                                <Skeleton height={14} mt="sm" width="45%" />
                                <Skeleton height={40} mt="md" />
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
                                color="red"
                                variant="light"
                                onClick={fetchGurudwaras}
                                w="fit-content"
                            >
                                Try Again
                            </Button>
                        </Stack>
                    </Alert>
                )}

                {!loading && !error && filteredGurudwaras.length === 0 && (
                    <Box className={classes.emptyState}>
                        <IconBuildingMosque size={42} stroke={1.4} />
                        <Title order={3}>No Gurudwaras Found</Title>
                        <Text>
                            Try changing your search or location filters.
                        </Text>
                        <Button
                            variant="outline"
                            color="orange"
                            onClick={clearFilters}
                        >
                            Clear Filters
                        </Button>
                    </Box>
                )}

                {!loading && !error && filteredGurudwaras.length > 0 && (
                    <SimpleGrid
                        cols={{ base: 1, sm: 2, lg: 3 }}
                        spacing="lg"
                        verticalSpacing="xl"
                    >
                        {filteredGurudwaras.map((item, index) => {
                            const id = getId(item);
                            const image = getImage(item);

                            return (
                                <Card
                                    key={id || index}
                                    className={classes.gurudwaraCard}
                                    padding={0}
                                    radius="lg"
                                >
                                    <Box className={classes.imageWrapper}>
                                        {image ? (
                                            <Image
                                                src={image}
                                                alt={getName(item)}
                                                className={classes.cardImage}
                                            />
                                        ) : (
                                            <Box className={classes.imagePlaceholder}>
                                                <IconBuildingMosque
                                                    size={48}
                                                    stroke={1.3}
                                                />
                                            </Box>
                                        )}

                                        {item?.isFeatured && (
                                            <Badge className={classes.featuredBadge}>
                                                Featured
                                            </Badge>
                                        )}
                                    </Box>

                                    <Stack gap="sm" className={classes.cardContent}>
                                        <Title
                                            order={3}
                                            className={classes.cardTitle}
                                            lineClamp={2}
                                        >
                                            {getName(item)}
                                        </Title>

                                        <Text className={classes.location}>
                                            <IconMapPin size={16} />
                                            <span>{getLocation(item)}</span>
                                        </Text>

                                        <Text
                                            className={classes.cardDescription}
                                            lineClamp={3}
                                        >
                                            {item?.shortDescription ||
                                                item?.description ||
                                                "Explore this sacred place and discover its history and significance in Sikh heritage."}
                                        </Text>

                                        <Button
                                            component={Link}
                                            to={
                                                id
                                                    ? `/gurudwaras/${id}`
                                                    : "/gurudwaras"
                                            }
                                            rightSection={
                                                <IconArrowRight size={17} />
                                            }
                                            className={classes.detailsButton}
                                            fullWidth
                                        >
                                            View Details
                                        </Button>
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

export default GurudwaraDirectory;
