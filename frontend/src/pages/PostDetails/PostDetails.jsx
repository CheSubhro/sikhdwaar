
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    Alert,
    Badge,
    Box,
    Button,
    Card,
    Container,
    Divider,
    Group,
    Image,
    Loader,
    Paper,
    SimpleGrid,
    Stack,
    Text,
    Title,
} from "@mantine/core";
import {
    IconArrowLeft,
    IconArrowRight,
    IconCalendar,
    IconNews,
    IconUser,
} from "@tabler/icons-react";

import { getPostById, getPosts } from "../../services/postService";
import classes from "./PostDetails.module.css";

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

const getPostId = (post) => post?._id || post?.id || post?.slug;

const getImage = (post) => (
    post?.coverImage?.url ||
    post?.coverImage ||
    post?.image?.url ||
    post?.imageUrl ||
    ""
);

const getCategoryLabel = (post) => {
    const type =
        typeof post?.type === "string"
            ? post.type
            : post?.category?.name || post?.category;

    const categories = {
        article: "Article",
        news: "News",
        event: "Event",
    };

    return categories[type?.toLowerCase()] || type || "Article";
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

const getContent = (post) => {
    const content =
        post?.content ||
        post?.body ||
        post?.articleContent ||
        post?.fullContent ||
        post?.description ||
        post?.shortDescription ||
        post?.excerpt ||
        "";

    return typeof content === "string" ? content : "";
};

const PostDetails = () => {
    const { id } = useParams();

    const [post, setPost] = useState(null);
    const [relatedPosts, setRelatedPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPostDetails = async () => {
            try {
                setLoading(true);
                setError("");

                const [postData, postsResponse] = await Promise.all([
                    getPostById(id),
                    getPosts({ page: 1, limit: 100 }),
                ]);

                setPost(postData);

                const allPosts = getPostList(postsResponse);

                const related = allPosts
                    .filter(
                        (item) =>
                            item.published === true &&
                            String(getPostId(item)) !== String(id)
                    )
                    .slice(0, 3);

                setRelatedPosts(related);
            } catch (err) {
                setError(
                    err?.response?.data?.message ||
                    err?.message ||
                    "Unable to load this article."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchPostDetails();
    }, [id]);

    if (loading) {
        return (
            <Box className={classes.loading}>
                <Loader color="#E06538" size="lg" />
                <Text c="dimmed" size="sm">
                    Loading article...
                </Text>
            </Box>
        );
    }

    if (error || !post) {
        return (
            <Container size="lg" py={80}>
                <Alert color="red" title="Article unavailable">
                    {error || "The requested article could not be found."}
                </Alert>

                <Button
                    component={Link}
                    to="/posts"
                    mt="lg"
                    color="dark"
                    variant="light"
                    leftSection={<IconArrowLeft size={17} />}
                >
                    Back to Articles
                </Button>
            </Container>
        );
    }

    const image = getImage(post);
    const content = getContent(post);
    const authorName =
        post?.author?.name ||
        post?.createdBy?.name ||
        post?.authorName ||
        "";

    return (
        <Box className={classes.page}>
            {/* Article Header */}
            <Box className={classes.header}>
                <Container size="lg" className={classes.headerContainer}>
                    <Group gap={8} className={classes.breadcrumb}>
                        <Link to="/">Home</Link>
                        <span>/</span>
                        <Link to="/posts">Articles & News</Link>
                        <span>/</span>
                        <Text component="span">Article Details</Text>
                    </Group>

                    <Badge className={classes.categoryBadge}>
                        {getCategoryLabel(post)}
                    </Badge>

                    <Title order={1} className={classes.title}>
                        {post.title}
                    </Title>

                    {(post.shortDescription || post.excerpt) && (
                        <Text className={classes.subtitle}>
                            {post.shortDescription || post.excerpt}
                        </Text>
                    )}

                    <Group className={classes.meta} gap="lg">
                        {(post.publishedAt || post.createdAt) && (
                            <Group gap={7}>
                                <IconCalendar size={16} />
                                <Text size="sm">
                                    {formatDate(
                                        post.publishedAt || post.createdAt
                                    )}
                                </Text>
                            </Group>
                        )}

                        {authorName && (
                            <Group gap={7}>
                                <IconUser size={16} />
                                <Text size="sm">{authorName}</Text>
                            </Group>
                        )}
                    </Group>
                </Container>
            </Box>

            {/* Article Content */}
            <Container size="lg" className={classes.contentContainer}>
                <Button
                    component={Link}
                    to="/posts"
                    variant="subtle"
                    color="dark"
                    leftSection={<IconArrowLeft size={17} />}
                    className={classes.backButton}
                >
                    Back to Articles
                </Button>

                {image && (
                    <div className={classes.coverWrapper}>
                        <Image
                            src={image}
                            alt={post.title || "Article cover"}
                            className={classes.coverImage}
                        />
                    </div>
                )}

                <Paper className={classes.articleBody} radius="lg">
                    <Text className={classes.articleContent}>
                        {content || "Article content is not available."}
                    </Text>

                    {Array.isArray(post.tags) && post.tags.length > 0 && (
                        <>
                            <Divider my="xl" color="#eee7e0" />

                            <Group gap={8}>
                                {post.tags.map((tag, index) => (
                                    <Badge
                                        key={`${tag}-${index}`}
                                        variant="light"
                                        color="orange"
                                    >
                                        {typeof tag === "string"
                                            ? tag
                                            : tag?.name}
                                    </Badge>
                                ))}
                            </Group>
                        </>
                    )}
                </Paper>

                {/* Related Articles */}
                {relatedPosts.length > 0 && (
                    <Box className={classes.relatedSection}>
                        <Text className={classes.eyebrow}>
                            KEEP EXPLORING
                        </Text>

                        <Title order={2} className={classes.relatedTitle}>
                            Related Stories
                        </Title>

                        <SimpleGrid
                            cols={{ base: 1, sm: 2, md: 3 }}
                            spacing="lg"
                            mt="xl"
                        >
                            {relatedPosts.map((item) => {
                                const relatedId = getPostId(item);
                                const relatedImage = getImage(item);

                                return (
                                    <Card
                                        key={relatedId}
                                        padding={0}
                                        radius="lg"
                                        className={classes.relatedCard}
                                    >
                                        {relatedImage ? (
                                            <Image
                                                src={relatedImage}
                                                alt={item.title || "Related story"}
                                                h={170}
                                                fit="cover"
                                            />
                                        ) : (
                                            <Box className={classes.relatedPlaceholder}>
                                                <IconNews size={34} />
                                            </Box>
                                        )}

                                        <Stack gap="sm" p="md">
                                            <Text className={classes.relatedCategory}>
                                                {getCategoryLabel(item)}
                                            </Text>

                                            <Title
                                                order={4}
                                                className={classes.relatedCardTitle}
                                                lineClamp={2}
                                            >
                                                {item.title}
                                            </Title>

                                            <Button
                                                component={Link}
                                                to={`/posts/${relatedId}`}
                                                variant="subtle"
                                                color="dark"
                                                rightSection={
                                                    <IconArrowRight size={16} />
                                                }
                                                className={classes.relatedLink}
                                            >
                                                Read More
                                            </Button>
                                        </Stack>
                                    </Card>
                                );
                            })}
                        </SimpleGrid>
                    </Box>
                )}
            </Container>
        </Box>
    );
};

export default PostDetails;
