
import { useCallback, useEffect, useState } from "react";

import {
    Alert,
    Avatar,
    Badge,
    Button,
    Center,
    Grid,
    Group,
    Loader,
    Paper,
    ScrollArea,
    SimpleGrid,
    Stack,
    Table,
    Text,
    ThemeIcon,
    Title,
} from "@mantine/core";

import {
    IconAlertCircle,
    IconBuilding,
    IconBook2,
    IconNews,
    IconPhoto,
    IconMessageCircle,
    IconRefresh,
    IconUsers,
} from "@tabler/icons-react";

import { getDashboardStats } from "../services/dashboardService";

const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

const getStatusColor = (status) => {
    const colors = {
        published: "green",
        draft: "gray",
        unread: "red",
        read: "blue",
        replied: "teal",
        archived: "gray",
    };

    return colors[String(status || "").toLowerCase()] || "gray";
};

function StatCard({ title, value, description, icon: Icon, color }) {
    return (
        <Paper
            withBorder
            radius="lg"
            p="lg"
            style={{ height: "100%" }}
        >
            <Group justify="space-between" align="flex-start">
                <Stack gap={6}>
                    <Text size="sm" c="dimmed" fw={500}>
                        {title}
                    </Text>

                    <Title order={2} fw={700} c="#1e293b">
                        {value ?? 0}
                    </Title>

                    <Text size="xs" c="dimmed">
                        {description}
                    </Text>
                </Stack>

                <ThemeIcon
                    size={46}
                    radius="md"
                    color={color}
                    variant="light"
                >
                    <Icon size={23} stroke={1.8} />
                </ThemeIcon>
            </Group>
        </Paper>
    );
}

function ContentSummary({ title, total, published, draft }) {
    return (
        <Paper withBorder radius="lg" p="md">
            <Stack gap="sm">
                <Group justify="space-between">
                    <Text fw={600}>{title}</Text>
                    <Badge color="brand" variant="light">
                        {total ?? 0} Total
                    </Badge>
                </Group>

                <Group gap="xs">
                    <Badge color="green" variant="light">
                        Published: {published ?? 0}
                    </Badge>

                    <Badge color="gray" variant="light">
                        Draft: {draft ?? 0}
                    </Badge>
                </Group>
            </Stack>
        </Paper>
    );
}

function Dashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");

    const fetchDashboard = useCallback(async (isRefresh = false) => {
        if (isRefresh) {
            setRefreshing(true);
        } else {
            setLoading(true);
        }

        try {
            const response = await getDashboardStats();

            setDashboard(response?.data || null);
            setError("");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load dashboard statistics."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchDashboard();
    }, [fetchDashboard]);

    if (loading) {
        return (
            <Center mih={350}>
                <Stack align="center" gap="sm">
                    <Loader color="brand" size="lg" />
                    <Text size="sm" c="dimmed">
                        Loading dashboard...
                    </Text>
                </Stack>
            </Center>
        );
    }

    const stats = [
        {
            title: "Total Admins",
            value: dashboard?.admins?.total,
            description: "Registered admin accounts",
            icon: IconUsers,
            color: "blue",
        },
        {
            title: "Total Gurudwaras",
            value: dashboard?.gurudwaras?.total,
            description: `${dashboard?.gurudwaras?.published ?? 0} published`,
            icon: IconBuilding,
            color: "orange",
        },
        {
            title: "Total Gurus",
            value: dashboard?.gurus?.total,
            description: `${dashboard?.gurus?.published ?? 0} published`,
            icon: IconBook2,
            color: "violet",
        },
        {
            title: "Total Posts",
            value: dashboard?.posts?.total,
            description: `${dashboard?.posts?.published ?? 0} published`,
            icon: IconNews,
            color: "teal",
        },
        {
            title: "Gallery Items",
            value: dashboard?.gallery?.total,
            description: `${dashboard?.gallery?.published ?? 0} published`,
            icon: IconPhoto,
            color: "pink",
        },
        {
            title: "Total Contacts",
            value: dashboard?.contacts?.total,
            description: `${dashboard?.contacts?.unread ?? 0} unread messages`,
            icon: IconMessageCircle,
            color: "red",
        },
    ];

    const contacts = dashboard?.recentContacts || [];
    const posts = dashboard?.recentPosts || [];

    return (
        <Stack gap="xl">
            {/* Page Header */}
            <Group justify="space-between" align="center">
                <Stack gap={5}>
                    <Title order={2}>Dashboard</Title>
                    <Text size="sm" c="dimmed">
                        Manage your SikhDwaar website from here.
                    </Text>
                </Stack>

                <Button
                    variant="outline"
                    color="brand"
                    leftSection={<IconRefresh size={17} />}
                    onClick={() => fetchDashboard(true)}
                    loading={refreshing}
                >
                    Refresh
                </Button>
            </Group>

            {error && (
                <Alert
                    icon={<IconAlertCircle size={18} />}
                    color="red"
                    variant="light"
                    radius="md"
                    title="Dashboard loading failed"
                >
                    <Stack gap="xs">
                        <Text size="sm">{error}</Text>
                        <Group>
                            <Button
                                size="xs"
                                variant="light"
                                color="red"
                                onClick={() => fetchDashboard(true)}
                            >
                                Try Again
                            </Button>
                        </Group>
                    </Stack>
                </Alert>
            )}

            {/* Statistics Cards */}
            <SimpleGrid cols={{ base: 1, xs: 2, lg: 3 }} spacing="md">
                {stats.map((item) => (
                    <StatCard key={item.title} {...item} />
                ))}
            </SimpleGrid>

            {/* Content Status */}
            <Stack gap="sm">
                <Title order={4}>Content Overview</Title>

                <SimpleGrid cols={{ base: 1, md: 3 }} spacing="md">
                    <ContentSummary
                        title="Gurudwaras"
                        total={dashboard?.gurudwaras?.total}
                        published={dashboard?.gurudwaras?.published}
                        draft={dashboard?.gurudwaras?.draft}
                    />

                    <ContentSummary
                        title="Gurus"
                        total={dashboard?.gurus?.total}
                        published={dashboard?.gurus?.published}
                        draft={dashboard?.gurus?.draft}
                    />

                    <ContentSummary
                        title="Posts"
                        total={dashboard?.posts?.total}
                        published={dashboard?.posts?.published}
                        draft={dashboard?.posts?.draft}
                    />
                </SimpleGrid>
            </Stack>

            {/* Contact Overview */}
            <Paper withBorder radius="lg" p="md">
                <Stack gap="sm">
                    <Title order={4}>Contact Overview</Title>

                    <Group gap="sm">
                        <Badge color="red" variant="light" size="lg">
                            Unread: {dashboard?.contacts?.unread ?? 0}
                        </Badge>

                        <Badge color="blue" variant="light" size="lg">
                            Read: {dashboard?.contacts?.read ?? 0}
                        </Badge>

                        <Badge color="teal" variant="light" size="lg">
                            Replied: {dashboard?.contacts?.replied ?? 0}
                        </Badge>
                    </Group>
                </Stack>
            </Paper>

            {/* Recent Tables */}
            <Grid>
                <Grid.Col span={{ base: 12, xl: 6 }}>
                    <Paper withBorder radius="lg" p="md">
                        <Stack gap="md">
                            <Group justify="space-between">
                                <Title order={4}>Recent Contacts</Title>
                                <Badge color="brand" variant="light">
                                    Latest 5
                                </Badge>
                            </Group>

                            <ScrollArea>
                                <Table
                                    highlightOnHover
                                    verticalSpacing="sm"
                                    horizontalSpacing="sm"
                                    miw={480}
                                >
                                    <Table.Thead>
                                        <Table.Tr>
                                            <Table.Th>Name</Table.Th>
                                            <Table.Th>Subject</Table.Th>
                                            <Table.Th>Status</Table.Th>
                                            <Table.Th>Date</Table.Th>
                                        </Table.Tr>
                                    </Table.Thead>

                                    <Table.Tbody>
                                        {contacts.length > 0 ? (
                                            contacts.map((contact) => (
                                                <Table.Tr key={contact._id}>
                                                    <Table.Td>
                                                        <Stack gap={2}>
                                                            <Text size="sm" fw={600}>
                                                                {contact.name}
                                                            </Text>
                                                            <Text
                                                                size="xs"
                                                                c="dimmed"
                                                            >
                                                                {contact.email}
                                                            </Text>
                                                        </Stack>
                                                    </Table.Td>

                                                    <Table.Td>
                                                        <Text size="sm" lineClamp={1}>
                                                            {contact.subject || "—"}
                                                        </Text>
                                                    </Table.Td>

                                                    <Table.Td>
                                                        <Badge
                                                            color={getStatusColor(contact.status)}
                                                            variant="light"
                                                        >
                                                            {contact.status || "Unknown"}
                                                        </Badge>
                                                    </Table.Td>

                                                    <Table.Td>
                                                        <Text size="xs" c="dimmed">
                                                            {formatDate(contact.createdAt)}
                                                        </Text>
                                                    </Table.Td>
                                                </Table.Tr>
                                            ))
                                        ) : (
                                            <Table.Tr>
                                                <Table.Td colSpan={4}>
                                                    <Text
                                                        ta="center"
                                                        size="sm"
                                                        c="dimmed"
                                                        py="lg"
                                                    >
                                                        No contacts found.
                                                    </Text>
                                                </Table.Td>
                                            </Table.Tr>
                                        )}
                                    </Table.Tbody>
                                </Table>
                            </ScrollArea>
                        </Stack>
                    </Paper>
                </Grid.Col>

                <Grid.Col span={{ base: 12, xl: 6 }}>
                    <Paper withBorder radius="lg" p="md">
                        <Stack gap="md">
                            <Group justify="space-between">
                                <Title order={4}>Recent Posts</Title>
                                <Badge color="brand" variant="light">
                                    Latest 5
                                </Badge>
                            </Group>

                            <ScrollArea>
                                <Table
                                    highlightOnHover
                                    verticalSpacing="sm"
                                    horizontalSpacing="sm"
                                    miw={440}
                                >
                                    <Table.Thead>
                                        <Table.Tr>
                                            <Table.Th>Post</Table.Th>
                                            <Table.Th>Type</Table.Th>
                                            <Table.Th>Status</Table.Th>
                                            <Table.Th>Date</Table.Th>
                                        </Table.Tr>
                                    </Table.Thead>

                                    <Table.Tbody>
                                        {posts.length > 0 ? (
                                            posts.map((post) => (
                                                <Table.Tr key={post._id}>
                                                    <Table.Td>
                                                        <Group gap="xs" wrap="nowrap">
                                                            <Avatar
                                                                src={post.featuredImage || null}
                                                                color="brand"
                                                                radius="sm"
                                                                size={34}
                                                            >
                                                                {(post.title || "P")
                                                                    .charAt(0)
                                                                    .toUpperCase()}
                                                            </Avatar>

                                                            <Stack gap={2}>
                                                                <Text
                                                                    size="sm"
                                                                    fw={600}
                                                                    lineClamp={1}
                                                                    maw={150}
                                                                >
                                                                    {post.title}
                                                                </Text>

                                                                <Text
                                                                    size="xs"
                                                                    c="dimmed"
                                                                >
                                                                    {post.author?.fullName ||
                                                                        post.author?.username ||
                                                                        "Admin"}
                                                                </Text>
                                                            </Stack>
                                                        </Group>
                                                    </Table.Td>

                                                    <Table.Td>
                                                        <Badge
                                                            variant="outline"
                                                            color="gray"
                                                        >
                                                            {post.type || "—"}
                                                        </Badge>
                                                    </Table.Td>

                                                    <Table.Td>
                                                        <Badge
                                                            color={getStatusColor(post.status)}
                                                            variant="light"
                                                        >
                                                            {post.status || "Unknown"}
                                                        </Badge>
                                                    </Table.Td>

                                                    <Table.Td>
                                                        <Text size="xs" c="dimmed">
                                                            {formatDate(post.createdAt)}
                                                        </Text>
                                                    </Table.Td>
                                                </Table.Tr>
                                            ))
                                        ) : (
                                            <Table.Tr>
                                                <Table.Td colSpan={4}>
                                                    <Text
                                                        ta="center"
                                                        size="sm"
                                                        c="dimmed"
                                                        py="lg"
                                                    >
                                                        No posts found.
                                                    </Text>
                                                </Table.Td>
                                            </Table.Tr>
                                        )}
                                    </Table.Tbody>
                                </Table>
                            </ScrollArea>
                        </Stack>
                    </Paper>
                </Grid.Col>
            </Grid>
        </Stack>
    );
}

export default Dashboard;
