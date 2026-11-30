
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Alert,
    Badge,
    Button,
    Center,
    Group,
    Loader,
    Paper,
    Pagination,
    Select,
    Stack,
    Table,
    Text,
    TextInput,
    Title,
} from "@mantine/core";

import {
    IconEye,
    IconInbox,
    IconRefresh,
    IconSearch,
} from "@tabler/icons-react";

import { getContacts } from "../services/contactService";

const PAGE_LIMIT = 10;

const statusOptions = [
    { value: "all", label: "All Status" },
    { value: "unread", label: "Unread" },
    { value: "read", label: "Read" },
    { value: "replied", label: "Replied" },
];

const getStatusColor = (status) => {
    switch (status) {
        case "unread":
            return "orange";
        case "read":
            return "blue";
        case "replied":
            return "green";
        default:
            return "gray";
    }
};

const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

const Contacts = () => {
    const navigate = useNavigate();

    const [contacts, setContacts] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalContacts, setTotalContacts] = useState(0);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        let active = true;

        const loadContacts = async () => {
            try {
                setLoading(true);
                setError("");

                const params = {
                    page,
                    limit: PAGE_LIMIT,
                };

                if (search.trim()) {
                    params.search = search.trim();
                }

                if (status !== "all") {
                    params.status = status;
                }

                const response = await getContacts(params);

                // Supports both direct and nested API response formats.
                const result =
                    response?.data?.contacts
                        ? response.data
                        : response?.data?.data?.contacts
                            ? response.data.data
                            : response?.data || response;

                if (!active) return;

                setContacts(result?.contacts || []);
                setUnreadCount(result?.unreadCount || 0);

                const pagination = result?.pagination || {};

                setTotalContacts(pagination.total || 0);
                setTotalPages(
                    Math.max(1, pagination.totalPages || 1)
                );
            } catch (err) {
                if (!active) return;

                setError(
                    err.response?.data?.message ||
                    err.message ||
                    "Unable to load contacts."
                );
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        const timeout = setTimeout(loadContacts, 350);

        return () => {
            active = false;
            clearTimeout(timeout);
        };
    }, [page, search, status, refreshKey]);

    const handleSearchChange = (value) => {
        setSearch(value);
        setPage(1);
    };

    const handleStatusChange = (value) => {
        setStatus(value || "all");
        setPage(1);
    };

    const handleRefresh = () => {
        setRefreshKey((previous) => previous + 1);
    };

    const rows = contacts.map((contact) => (
        <Table.Tr key={contact._id}>
            <Table.Td>
                <Stack gap={2}>
                    <Text
                        fw={600}
                        size="sm"
                        c={contact.status === "unread" ? "dark" : "dimmed"}
                    >
                        {contact.name || "Unknown"}
                    </Text>

                    <Text size="xs" c="dimmed">
                        {contact.email || "—"}
                    </Text>
                </Stack>
            </Table.Td>

            <Table.Td>
                <Text size="sm">
                    {contact.phone || "—"}
                </Text>
            </Table.Td>

            <Table.Td>
                <Text size="sm" lineClamp={1}>
                    {contact.subject || "No subject"}
                </Text>
            </Table.Td>

            <Table.Td>
                <Badge
                    color={getStatusColor(contact.status)}
                    variant="light"
                    tt="capitalize"
                >
                    {contact.status || "unknown"}
                </Badge>
            </Table.Td>

            <Table.Td>
                <Text size="xs" c="dimmed">
                    {formatDate(contact.createdAt)}
                </Text>
            </Table.Td>

            <Table.Td>
                <Button
                    variant="subtle"
                    color="brand"
                    size="xs"
                    leftSection={<IconEye size={15} />}
                    onClick={() =>
                        navigate(`/contacts/${contact._id}`)
                    }
                >
                    View
                </Button>
            </Table.Td>
        </Table.Tr>
    ));

    return (
        <Stack gap="lg">
            {/* Page Header */}
            <Group justify="space-between" align="center">
                <Stack gap={4}>
                    <Title order={2}>Contact Management</Title>

                    <Text size="sm" c="dimmed">
                        Manage website contact submissions.
                    </Text>
                </Stack>

                <Button
                    variant="light"
                    color="brand"
                    leftSection={<IconRefresh size={17} />}
                    onClick={handleRefresh}
                    loading={loading}
                >
                    Refresh
                </Button>
            </Group>

            {/* Summary */}
            <Group grow>
                <Paper withBorder radius="md" p="md">
                    <Group justify="space-between">
                        <Stack gap={4}>
                            <Text size="sm" c="dimmed">
                                Total Contacts
                            </Text>

                            <Title order={2}>
                                {totalContacts}
                            </Title>
                        </Stack>

                        <IconInbox
                            size={28}
                            stroke={1.5}
                            color="#E06538"
                        />
                    </Group>
                </Paper>

                <Paper withBorder radius="md" p="md">
                    <Group justify="space-between">
                        <Stack gap={4}>
                            <Text size="sm" c="dimmed">
                                Unread Contacts
                            </Text>

                            <Title order={2} c="orange">
                                {unreadCount}
                            </Title>
                        </Stack>

                        <IconInbox
                            size={28}
                            stroke={1.5}
                            color="#E06538"
                        />
                    </Group>
                </Paper>
            </Group>

            {/* Filters */}
            <Paper withBorder radius="md" p="md">
                <Group align="end" grow>
                    <TextInput
                        label="Search Contacts"
                        placeholder="Search name, email or subject..."
                        leftSection={<IconSearch size={16} />}
                        value={search}
                        onChange={(event) =>
                            handleSearchChange(event.currentTarget.value)
                        }
                    />

                    <Select
                        label="Filter by Status"
                        data={statusOptions}
                        value={status}
                        onChange={handleStatusChange}
                        allowDeselect={false}
                    />
                </Group>
            </Paper>

            {/* Contact Table */}
            <Paper withBorder radius="md" p="md">
                <Group justify="space-between" mb="md">
                    <Title order={4}>Contact Submissions</Title>

                    <Text size="sm" c="dimmed">
                        {totalContacts} total records
                    </Text>
                </Group>

                {error && (
                    <Alert
                        color="red"
                        title="Unable to load contacts"
                        mb="md"
                    >
                        {error}
                    </Alert>
                )}

                {loading ? (
                    <Center py="xl">
                        <Loader color="brand" />
                    </Center>
                ) : contacts.length === 0 ? (
                    <Center py={50}>
                        <Stack align="center" gap="xs">
                            <IconInbox
                                size={42}
                                stroke={1.4}
                                color="gray"
                            />

                            <Text fw={600}>
                                No contacts found
                            </Text>

                            <Text size="sm" c="dimmed">
                                Contact submissions will appear here.
                            </Text>
                        </Stack>
                    </Center>
                ) : (
                    <>
                        <div style={{ overflowX: "auto" }}>
                            <Table
                                verticalSpacing="md"
                                horizontalSpacing="md"
                                highlightOnHover
                                miw={850}
                            >
                                <Table.Thead>
                                    <Table.Tr>
                                        <Table.Th>Contact</Table.Th>
                                        <Table.Th>Phone</Table.Th>
                                        <Table.Th>Subject</Table.Th>
                                        <Table.Th>Status</Table.Th>
                                        <Table.Th>Date</Table.Th>
                                        <Table.Th>Action</Table.Th>
                                    </Table.Tr>
                                </Table.Thead>

                                <Table.Tbody>
                                    {rows}
                                </Table.Tbody>
                            </Table>
                        </div>

                        {totalPages > 1 && (
                            <Group justify="center" mt="lg">
                                <Pagination
                                    value={page}
                                    onChange={setPage}
                                    total={totalPages}
                                    color="brand"
                                />
                            </Group>
                        )}
                    </>
                )}
            </Paper>
        </Stack>
    );
};

export default Contacts;
