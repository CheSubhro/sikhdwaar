
import React, { useCallback, useEffect, useState } from "react";
import {
    Alert,
    Badge,
    Box,
    Button,
    Container,
    Image,
    Skeleton,
    Stack,
    Text,
    Title,
} from "@mantine/core";
import {
    IconArrowRight,
    IconPhoto,
    IconRefresh,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { getGalleryPreview } from "../../../services/galleryService";
import classes from "./GalleryPreview.module.css";

const getImage = (item) =>
    item?.image?.url ||
    item?.image ||
    item?.coverImage?.url ||
    item?.coverImage ||
    item?.imageUrl ||
    "";

const getId = (item) => item?._id || item?.id || item?.slug;

const getImageTitle = (item) =>
    item?.title || item?.caption || "Sikh Heritage";

const getImageAlt = (item) =>
    item?.altText || item?.title || "SikhDwaar Gallery Image";

const GalleryPreview = () => {
    const [gallery, setGallery] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchGallery = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getGalleryPreview();

            const payload =
                response?.data?.data ||
                response?.data ||
                response;

            const list = Array.isArray(payload)
                ? payload
                : payload?.gallery ||
                payload?.galleries ||
                payload?.items ||
                payload?.results ||
                [];

            setGallery(list.filter((item) => getImage(item)).slice(0, 5));
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Unable to load gallery images."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchGallery();
    }, [fetchGallery]);

    return (
        <Box component="section" className={classes.section}>
            <Container size="xl">
                <Stack gap="xl">
                    <Box className={classes.sectionHeader}>
                        <Stack gap={9} className={classes.headingContent}>
                            <Badge
                                leftSection={<IconPhoto size={14} />}
                                className={classes.eyebrow}
                            >
                                MOMENTS & MEMORIES
                            </Badge>

                            <Title order={2} className={classes.sectionTitle}>
                                A Glimpse of <span>Sikh Heritage</span>
                            </Title>

                            <Text className={classes.sectionDescription}>
                                Explore beautiful moments, sacred places,
                                community gatherings and celebrations through
                                our photo gallery.
                            </Text>
                        </Stack>

                        <Button
                            component={Link}
                            to="/gallery"
                            rightSection={<IconArrowRight size={17} />}
                            className={classes.viewAllButton}
                        >
                            Explore Full Gallery
                        </Button>
                    </Box>

                    {loading && (
                        <Box className={classes.loadingGrid}>
                            {[1, 2, 3, 4, 5].map((item) => (
                                <Skeleton
                                    key={item}
                                    height={item === 1 ? 420 : 200}
                                    radius="md"
                                />
                            ))}
                        </Box>
                    )}

                    {!loading && error && (
                        <Alert
                            color="red"
                            title="Unable to load gallery"
                            icon={<IconRefresh size={18} />}
                        >
                            <Stack gap="sm">
                                <Text size="sm">{error}</Text>
                                <Button
                                    size="xs"
                                    variant="light"
                                    color="red"
                                    onClick={fetchGallery}
                                    w="fit-content"
                                >
                                    Try Again
                                </Button>
                            </Stack>
                        </Alert>
                    )}

                    {!loading && !error && gallery.length === 0 && (
                        <Box className={classes.emptyState}>
                            <IconPhoto size={38} stroke={1.5} />
                            <Title order={3}>Gallery Coming Soon</Title>
                            <Text>
                                Beautiful moments from Sikh heritage and
                                community life will be showcased here.
                            </Text>
                            <Button
                                component={Link}
                                to="/gallery"
                                className={classes.viewAllButton}
                            >
                                Visit Gallery
                            </Button>
                        </Box>
                    )}

                    {!loading && !error && gallery.length > 0 && (
                        <Box className={classes.galleryGrid}>
                            {gallery.map((item, index) => {
                                const id = getId(item);
                                const image = getImage(item);

                                return (
                                    <Link
                                        key={id || index}
                                        to={id ? `/gallery/${id}` : "/gallery"}
                                        className={`${classes.galleryItem} ${index === 0 ? classes.featuredItem : ""
                                            }`}
                                    >
                                        <Image
                                            src={image}
                                            alt={getImageAlt(item)}
                                            className={classes.galleryImage}
                                        />

                                        <Box className={classes.imageOverlay}>
                                            <Box>
                                                {item?.category && (
                                                    <Text className={classes.imageCategory}>
                                                        {item.category}
                                                    </Text>
                                                )}
                                                <Title
                                                    order={3}
                                                    className={classes.imageTitle}
                                                    lineClamp={2}
                                                >
                                                    {getImageTitle(item)}
                                                </Title>
                                            </Box>

                                            <Box className={classes.imageArrow}>
                                                <IconArrowRight size={19} />
                                            </Box>
                                        </Box>
                                    </Link>
                                );
                            })}
                        </Box>
                    )}

                    {!loading && !error && gallery.length > 0 && (
                        <Button
                            component={Link}
                            to="/gallery"
                            variant="outline"
                            rightSection={<IconArrowRight size={17} />}
                            className={classes.mobileViewAll}
                        >
                            View All Gallery Images
                        </Button>
                    )}
                </Stack>
            </Container>
        </Box>
    );
};

export default GalleryPreview;
