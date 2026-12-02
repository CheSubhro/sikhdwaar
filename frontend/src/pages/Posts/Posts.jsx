
import React, { useEffect, useMemo, useState } from "react";
import {
    Alert,
    Badge,
    Box,
    Button,
    Card,
    Container,
    Group,
    Image,
    Loader,
    Select,
    SimpleGrid,
    Stack,
    Text,
    TextInput,
    Title,
} from "@mantine/core";
import {
    IconArrowRight,
    IconCalendar,
    IconNews,
    IconSearch,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";

import { getPosts } from "../../services/postService";
import classes from "./Posts.module.css";

const getPostList = (response) => {
    const payload =
        response?.data?.data ||
        response?.data ||
        response;

    if (Array.isArray(payload)) return payload;

    return (
        payload?.posts ||
        payload?.items ||
        payload?.results ||
        []
    );
};

const getImage = (post) => {
    return (
        post?.featuredImage?.url ||
        post?.featuredImage ||
        post?.coverImage?.url ||
        post?.coverImage ||
        post?.image?.url ||
        post?.imageUrl ||
        post?.images?.[0]?.url ||
        post?.images?.[0] ||
        ""
    );
};
const getPostId = (post) => {
    return post?._id || post?.id || post?.slug;
};

const getPostDescription = (post) => {
    return (
        post?.shortDescription ||
        post?.excerpt ||
        post?.description ||
        "Explore this story from SikhDwaar."
    );
};

const formatDate = (date) => {
    if (!date) return "";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "";

    return parsedDate.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
};

const getCategoryLabel = (type) => {
    const categories = {
        article: "Article",
        news: "News",
        event: "Event",
    };

    return categories[type?.toLowerCase()] || "Article";
};

const Posts = () => {
    const [posts, setPosts] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getPosts();
                const postList = getPostList(response);

                const publishedPosts = postList.filter(
                    (post) => post.status === "published" || post.published === true
                );

                setPosts(publishedPosts);
            } catch (err) {
                setError(
                    err?.response?.data?.message ||
                    err?.message ||
                    "Unable to load articles and news."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    const filteredPosts = useMemo(() => {
        return posts.filter((post) => {
            const matchesCategory =
                category === "all" ||
                post.type?.toLowerCase() === category;

            const searchText = search.trim().toLowerCase();

            const matchesSearch =
                !searchText ||
                post.title?.toLowerCase().includes(searchText) ||
                post.shortDescription?.toLowerCase().includes(searchText) ||
                post.excerpt?.toLowerCase().includes(searchText) ||
                post.description?.toLowerCase().includes(searchText);

            return matchesCategory && matchesSearch;
        });
    }, [posts, search, category]);

    return (
        <Box className={classes.page}>
            {/* Heritage Banner */}
            <Box className={classes.banner}>
                <Container size="xl" className={classes.bannerContainer}>
                    <div className={classes.bannerContent}>
                        <Group gap={8} className={classes.breadcrumb}>
                            <Link to="/">Home</Link>
                            <span>/</span>
                            <Text component="span">Articles & News</Text>
                        </Group>

                        <Badge
                            className={classes.bannerBadge}
                            leftSection={<IconNews size={13} />}
                        >
                            Stories & Updates
                        </Badge>

                        <Title order={1} className={classes.bannerTitle}>
                            Articles & News
                        </Title>

                        <Text className={classes.bannerDescription}>
                            Discover stories, insights, historical knowledge
                            and the latest updates from the Sikh community.
                        </Text>

                        <div className={classes.bannerDecoration}>
                            <span />
                            <span />
                            <span />
                        </div>
                    </div>
                </Container>
            </Box>

            {/* Posts Section */}
            <Container size="xl" className={classes.content}>
                <Stack gap="xl">
                    <div className={classes.sectionHeading}>
                        <Text className={classes.eyebrow}>
                            EXPLORE & DISCOVER
                        </Text>

                        <Title order={2} className={classes.sectionTitle}>
                            Stories That Inspire
                        </Title>

                        <Text className={classes.sectionDescription}>
                            Explore articles, community news and upcoming events.
                        </Text>
                    </div>

                    {/* Search and Filters */}
                    <div className={classes.filterBar}>
                        <TextInput
                            className={classes.searchInput}
                            placeholder="Search articles, news..."
                            leftSection={<IconSearch size={18} />}
                            value={search}
                            onChange={(event) =>
                                setSearch(event.currentTarget.value)
                            }
                            size="md"
                        />

                        <Select
                            className={classes.categorySelect}
                            placeholder="Select category"
                            value={category}
                            onChange={setCategory}
                            data={[
                                { value: "all", label: "All Categories" },
                                { value: "article", label: "Articles" },
                                { value: "news", label: "News" },
                                { value: "event", label: "Events" },
                            ]}
                            allowDeselect={false}
                            size="md"
                        />
                    </div>

                    {loading && (
                        <Box className={classes.loading}>
                            <Loader color="#E06538" size="lg" />
                            <Text c="dimmed" size="sm">
                                Loading articles and news...
                            </Text>
                        </Box>
                    )}

                    {!loading && error && (
                        <Alert color="red" title="Something went wrong">
                            {error}
                        </Alert>
                    )}

                    {!loading && !error && filteredPosts.length > 0 && (
                        <>
                            <Group justify="space-between">
                                <Text className={classes.resultCount}>
                                    Showing {filteredPosts.length}{" "}
                                    {filteredPosts.length === 1
                                        ? "story"
                                        : "stories"}
                                </Text>
                            </Group>

                            <SimpleGrid
                                cols={{ base: 1, sm: 2, lg: 3 }}
                                spacing="xl"
                            >
                                {filteredPosts.map((post) => {
                                    const postId = getPostId(post);
                                    const image = getImage(post);

                                    return (
                                        <Card
                                            key={postId}
                                            className={classes.postCard}
                                            padding={0}
                                            radius="lg"
                                        >
                                            <Box className={classes.imageWrapper}>
                                                {image ? (
                                                    <Image
                                                        src={image}
                                                        alt={post.title || "SikhDwaar story"}
                                                        className={classes.postImage}
                                                    />
                                                ) : (
                                                    <Box className={classes.imagePlaceholder}>
                                                        <IconNews size={42} stroke={1.3} />
                                                    </Box>
                                                )}

                                                <Badge className={classes.categoryBadge}>
                                                    {getCategoryLabel(post.type)}
                                                </Badge>
                                            </Box>

                                            <Stack
                                                gap="sm"
                                                className={classes.cardBody}
                                            >
                                                <Group
                                                    gap={7}
                                                    className={classes.date}
                                                >
                                                    <IconCalendar size={15} />
                                                    <Text size="xs">
                                                        {formatDate(
                                                            post.publishedAt ||
                                                            post.createdAt
                                                        )}
                                                    </Text>
                                                </Group>

                                                <Title
                                                    order={3}
                                                    className={classes.postTitle}
                                                >
                                                    {post.title}
                                                </Title>

                                                <Text
                                                    className={classes.postDescription}
                                                    lineClamp={3}
                                                >
                                                    {getPostDescription(post)}
                                                </Text>

                                                <Button
                                                    component={Link}
                                                    to={`/posts/${postId}`}
                                                    variant="subtle"
                                                    color="dark"
                                                    rightSection={
                                                        <IconArrowRight size={17} />
                                                    }
                                                    className={classes.readMore}
                                                >
                                                    Read More
                                                </Button>
                                            </Stack>
                                        </Card>
                                    );
                                })}
                            </SimpleGrid>
                        </>
                    )}

                    {!loading &&
                        !error &&
                        filteredPosts.length === 0 && (
                            <Box className={classes.emptyState}>
                                <IconNews size={42} stroke={1.3} />
                                <Title order={3}>
                                    No stories found
                                </Title>
                                <Text c="dimmed" ta="center">
                                    {search || category !== "all"
                                        ? "Try changing your search or category filter."
                                        : "Articles and news will appear here once published."}
                                </Text>

                                {(search || category !== "all") && (
                                    <Button
                                        variant="light"
                                        color="dark"
                                        onClick={() => {
                                            setSearch("");
                                            setCategory("all");
                                        }}
                                    >
                                        Clear Filters
                                    </Button>
                                )}
                            </Box>
                        )}
                </Stack>
            </Container>
        </Box>
    );
};

export default Posts;
