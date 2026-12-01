
import React, { useEffect, useMemo, useState } from "react";
import {
    Alert,
    Badge,
    Box,
    Button,
    Container,
    Image,
    Loader,
    Modal,
    SimpleGrid,
    Stack,
    Text,
    TextInput,
    Title,
} from "@mantine/core";
import {
    IconArrowRight,
    IconCamera,
    IconSearch,
    IconX,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";

import { getGalleryItems } from "../../services/galleryService";
import classes from "./Gallery.module.css";

const getGalleryList = (response) => {
    const payload =
        response?.data?.data ||
        response?.data ||
        response;

    if (Array.isArray(payload)) return payload;

    return (
        payload?.gallery ||
        payload?.galleries ||
        payload?.items ||
        payload?.results ||
        []
    );
};

const getImageUrl = (item) => (
    item?.image?.url ||
    item?.imageUrl ||
    item?.coverImage?.url ||
    ""
);

const Gallery = () => {
    const [items, setItems] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [selectedImage, setSelectedImage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchGallery = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getGalleryItems({
                    page: 1,
                    limit: 100,
                });

                const galleryItems = getGalleryList(response);

                setItems(
                    galleryItems.filter(
                        (item) =>
                            item.status === "published" &&
                            getImageUrl(item)
                    )
                );
            } catch (err) {
                setError(
                    err?.response?.data?.message ||
                    err?.message ||
                    "Unable to load gallery images."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchGallery();
    }, []);

    const categories = useMemo(() => {
        const values = items
            .map((item) => item.category)
            .filter(Boolean);

        return ["All", ...new Set(values)];
    }, [items]);

    const filteredItems = useMemo(() => {
        const searchText = search.trim().toLowerCase();

        return items.filter((item) => {
            const matchesCategory =
                category === "All" ||
                item.category === category;

            const searchableText = [
                item.title,
                item.caption,
                item.description,
                item.category,
                item.album,
                ...(Array.isArray(item.tags) ? item.tags : []),
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();

            const matchesSearch =
                !searchText ||
                searchableText.includes(searchText);

            return matchesCategory && matchesSearch;
        });
    }, [items, category, search]);

    return (
        <Box className={classes.page}>
            {/* Heritage Banner */}
            <Box className={classes.banner}>
                <Container size="xl" className={classes.bannerContainer}>
                    <div className={classes.bannerContent}>
                        <div className={classes.breadcrumb}>
                            <Link to="/">Home</Link>
                            <span>/</span>
                            <span>Gallery</span>
                        </div>

                        <Badge
                            className={classes.bannerBadge}
                            leftSection={<IconCamera size={14} />}
                        >
                            Visual Heritage
                        </Badge>

                        <Title order={1} className={classes.bannerTitle}>
                            SikhDwaar Gallery
                        </Title>

                        <Text className={classes.bannerDescription}>
                            Explore the beauty of Sikh heritage, sacred
                            places, community celebrations and moments
                            of devotion through photographs.
                        </Text>

                        <div className={classes.decoration}>
                            <span />
                            <span />
                            <span />
                        </div>
                    </div>
                </Container>
            </Box>

            {/* Gallery Content */}
            <Container size="xl" className={classes.content}>
                <Stack gap="xl">
                    <div className={classes.sectionHeading}>
                        <Text className={classes.eyebrow}>
                            MOMENTS & MEMORIES
                        </Text>

                        <Title order={2} className={classes.sectionTitle}>
                            Explore Our Collection
                        </Title>

                        <Text className={classes.sectionDescription}>
                            A visual journey through Sikh history,
                            spirituality, architecture and community life.
                        </Text>
                    </div>

                    {/* Search */}
                    <div className={classes.filterBar}>
                        <TextInput
                            className={classes.searchInput}
                            placeholder="Search photos, places or events..."
                            leftSection={<IconSearch size={18} />}
                            value={search}
                            onChange={(event) =>
                                setSearch(event.currentTarget.value)
                            }
                            size="md"
                        />
                    </div>

                    {/* Category Filters */}
                    {!loading && !error && categories.length > 1 && (
                        <div className={classes.categoryList}>
                            {categories.map((item) => (
                                <Button
                                    key={item}
                                    size="sm"
                                    radius="xl"
                                    variant={
                                        category === item
                                            ? "filled"
                                            : "light"
                                    }
                                    color={
                                        category === item
                                            ? "dark"
                                            : "gray"
                                    }
                                    onClick={() => setCategory(item)}
                                    className={
                                        category === item
                                            ? classes.activeCategory
                                            : classes.categoryButton
                                    }
                                >
                                    {item}
                                </Button>
                            ))}
                        </div>
                    )}

                    {loading && (
                        <Box className={classes.loading}>
                            <Loader color="#E06538" size="lg" />
                            <Text size="sm" c="dimmed">
                                Loading gallery...
                            </Text>
                        </Box>
                    )}

                    {!loading && error && (
                        <Alert color="red" title="Gallery unavailable">
                            {error}
                        </Alert>
                    )}

                    {!loading && !error && filteredItems.length > 0 && (
                        <>
                            <Text className={classes.resultCount}>
                                Showing {filteredItems.length}{" "}
                                {filteredItems.length === 1
                                    ? "photograph"
                                    : "photographs"}
                            </Text>

                            <div className={classes.galleryGrid}>
                                {filteredItems.map((item) => {
                                    const imageUrl = getImageUrl(item);

                                    return (
                                        <button
                                            type="button"
                                            key={item._id || item.id}
                                            className={classes.galleryItem}
                                            onClick={() =>
                                                setSelectedImage(item)
                                            }
                                        >
                                            <Image
                                                src={imageUrl}
                                                alt={
                                                    item.altText ||
                                                    item.title ||
                                                    "SikhDwaar Gallery"
                                                }
                                                className={classes.galleryImage}
                                            />

                                            <div className={classes.imageOverlay}>
                                                <div>
                                                    {item.category && (
                                                        <Text className={classes.imageCategory}>
                                                            {item.category}
                                                        </Text>
                                                    )}

                                                    <Text className={classes.imageTitle}>
                                                        {item.title || item.caption || "SikhDwaar Gallery"}
                                                    </Text>
                                                </div>

                                                <span className={classes.viewIcon}>
                                                    <IconArrowRight size={19} />
                                                </span>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </>
                    )}

                    {!loading &&
                        !error &&
                        filteredItems.length === 0 && (
                            <Box className={classes.emptyState}>
                                <IconCamera size={44} stroke={1.3} />

                                <Title order={3}>
                                    No photographs found
                                </Title>

                                <Text c="dimmed" ta="center">
                                    {search || category !== "All"
                                        ? "Try changing your search or category."
                                        : "Published gallery photographs will appear here."}
                                </Text>

                                {(search || category !== "All") && (
                                    <Button
                                        variant="light"
                                        color="dark"
                                        onClick={() => {
                                            setSearch("");
                                            setCategory("All");
                                        }}
                                    >
                                        Clear Filters
                                    </Button>
                                )}
                            </Box>
                        )}
                </Stack>
            </Container>

            {/* Image Lightbox */}
            <Modal
                opened={Boolean(selectedImage)}
                onClose={() => setSelectedImage(null)}
                centered
                size="xl"
                padding="md"
                radius="lg"
                withCloseButton={false}
                overlayProps={{ backgroundOpacity: 0.8, blur: 3 }}
                classNames={{
                    content: classes.lightboxContent,
                    body: classes.lightboxBody,
                }}
            >
                {selectedImage && (
                    <Stack gap="md">
                        <div className={classes.lightboxToolbar}>
                            <Text className={classes.lightboxHeading}>
                                {selectedImage.title || "Gallery Photograph"}
                            </Text>

                            <button
                                type="button"
                                className={classes.closeButton}
                                onClick={() => setSelectedImage(null)}
                                aria-label="Close image"
                            >
                                <IconX size={21} />
                            </button>
                        </div>

                        <Image
                            src={getImageUrl(selectedImage)}
                            alt={
                                selectedImage.image?.altText ||
                                selectedImage.title ||
                                "Gallery photograph"
                            }
                            className={classes.lightboxImage}
                        />

                        {(selectedImage.caption ||
                            selectedImage.description ||
                            selectedImage.category) && (
                                <Stack gap={5}>
                                    {selectedImage.category && (
                                        <Text className={classes.lightboxCategory}>
                                            {selectedImage.category}
                                        </Text>
                                    )}

                                    {selectedImage.caption && (
                                        <Text className={classes.lightboxCaption}>
                                            {selectedImage.caption}
                                        </Text>
                                    )}

                                    {selectedImage.description && (
                                        <Text className={classes.lightboxDescription}>
                                            {selectedImage.description}
                                        </Text>
                                    )}
                                </Stack>
                            )}
                    </Stack>
                )}
            </Modal>
        </Box>
    );
};

export default Gallery;
