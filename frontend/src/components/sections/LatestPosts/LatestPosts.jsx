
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
import { getLatestPosts } from "../../../services/postService";
import classes from "./LatestPosts.module.css";

const getPostImage = (post) =>
    post?.coverImage?.url ||
    post?.coverImage ||
    post?.image?.url ||
    post?.imageUrl ||
    "";

const getPostId = (post) => post?._id || post?.id || post?.slug;

const getPostDescription = (post) =>
    post?.shortDescription ||
    post?.excerpt ||
    post?.description ||
    "";

const formatDate = (date) => {
    if (!date) return "";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "";

    return parsedDate.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
};

const getPostType = (type) => {
    const normalized = (type || "article").toLowerCase();

    if (normalized === "news") return "News";
    if (normalized === "event") return "Event";

    return "Article";
};

const LatestPosts = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchPosts = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getLatestPosts();

            const payload =
                response?.data?.data ||
                response?.data ||
                response;

            const list = Array.isArray(payload)
                ? payload
                : payload?.posts ||
                payload?.items ||
                payload?.results ||
                [];

            const publishedPosts = list
                .filter((post) => post?.published === true)
                .slice(0, 3);

            setPosts(publishedPosts);
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Unable to load latest articles and news."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchPosts();
    }, [fetchPosts]);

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
                                STORIES & UPDATES
                            </Badge>

                            <Title order={2} className={classes.sectionTitle}>
                                Latest Articles <span>& News</span>
                            </Title>

                            <Text className={classes.sectionDescription}>
                                Stay connected with Sikh heritage through
                                inspiring stories, historical insights,
                                community updates and upcoming events.
                            </Text>
                        </Stack>

                        <Button
                            component={Link}
                            to="/posts"
                            variant="outline"
                            rightSection={<IconArrowRight size={17} />}
                            className={classes.viewAllButton}
                        >
                            View All Posts
                        </Button>
                    </Group>

                    {loading && (
                        <SimpleGrid
                            cols={{ base: 1, sm: 2, md: 3 }}
                            spacing="xl"
                        >
                            {[1, 2, 3].map((item) => (
                                <Card key={item} padding={0} className={classes.card}>
                                    <Skeleton height={220} />
                                    <Stack gap="sm" p="md">
                                        <Skeleton height={16} width="35%" />
                                        <Skeleton height={22} width="85%" />
                                        <Skeleton height={50} />
                                        <Skeleton height={18} width="40%" />
                                    </Stack>
                                </Card>
                            ))}
                        </SimpleGrid>
                    )}

                    {!loading && error && (
                        <Alert
                            color="red"
                            title="Unable to load latest posts"
                            icon={<IconRefresh size={18} />}
                        >
                            <Stack gap="sm">
                                <Text size="sm">{error}</Text>
                                <Button
                                    size="xs"
                                    variant="light"
                                    color="red"
                                    onClick={fetchPosts}
                                    w="fit-content"
                                >
                                    Try Again
                                </Button>
                            </Stack>
                        </Alert>
                    )}

                    {!loading && !error && posts.length === 0 && (
                        <Box className={classes.emptyState}>
                            <Title order={3}>No Published Posts Yet</Title>
                            <Text>
                                Articles, news and events will appear here
                                once they are published from the Admin Panel.
                            </Text>
                            <Button
                                component={Link}
                                to="/posts"
                                className={classes.primaryButton}
                            >
                                Explore All Posts
                            </Button>
                        </Box>
                    )}

                    {!loading && !error && posts.length > 0 && (
                        <SimpleGrid
                            cols={{ base: 1, sm: 2, md: 3 }}
                            spacing="xl"
                        >
                            {posts.map((post) => {
                                const id = getPostId(post);
                                const image = getPostImage(post);
                                const date = formatDate(
                                    post?.publishedAt || post?.createdAt
                                );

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
                                                    alt={post?.title || "SikhDwaar article"}
                                                    className={classes.postImage}
                                                />
                                            ) : (
                                                <Box className={classes.imagePlaceholder}>
                                                    <Text>
                                                        SikhDwaar
                                                    </Text>
                                                </Box>
                                            )}

                                            <Badge className={classes.typeBadge}>
                                                {getPostType(post?.type)}
                                            </Badge>
                                        </Box>

                                        <Stack gap="sm" className={classes.cardBody}>
                                            <Group
                                                gap={7}
                                                className={classes.dateInfo}
                                            >
                                                <IconCalendar size={15} />
                                                <Text>
                                                    {date || "Recently published"}
                                                </Text>
                                            </Group>

                                            <Title
                                                order={3}
                                                className={classes.cardTitle}
                                                lineClamp={2}
                                            >
                                                {post?.title || "Untitled Post"}
                                            </Title>

                                            <Text
                                                className={classes.cardDescription}
                                                lineClamp={3}
                                            >
                                                {getPostDescription(post) ||
                                                    "Explore this story and learn more about Sikh heritage, history and traditions."}
                                            </Text>

                                            <Button
                                                component={Link}
                                                to={`/posts/${id}`}
                                                variant="subtle"
                                                rightSection={
                                                    <IconArrowRight size={17} />
                                                }
                                                className={classes.readMoreButton}
                                                disabled={!id}
                                            >
                                                Read More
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

export default LatestPosts;
