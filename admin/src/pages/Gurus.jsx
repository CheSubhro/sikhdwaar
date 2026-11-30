
import { useCallback, useEffect, useState } from "react";
import {
    ActionIcon,
    Badge,
    Group,
    Image,
    Loader,
    Menu,
    Paper,
    Select,
    Stack,
    Table,
    Text,
    TextInput,
    Title,
    Tooltip,
} from "@mantine/core";
import {
    IconDotsVertical,
    IconEdit,
    IconEye,
    IconPlus,
    IconRefresh,
    IconSearch,
    IconTrash,
} from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";

import {
    getGurus,
    deleteGuru,
} from "../services/guruService";

import {
    Button,
    ConfirmModal,
    EmptyState,
    Pagination,
} from "../components/common";

const Gurus = () => {
    const navigate = useNavigate();

    const [gurus, setGurus] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState(null);

    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({
        total: 0,
        totalPages: 1,
    });

    const [deleteModalOpened, setDeleteModalOpened] = useState(false);
    const [selectedGuru, setSelectedGuru] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const fetchGurus = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const params = {
                page,
                limit: 10,
            };

            if (search.trim()) {
                params.search = search.trim();
            }

            if (status) {
                params.status = status;
            }

            const response = await getGurus(params);

            const result = response?.data;

            setGurus(result?.gurus || []);
            setPagination({
                total: result?.pagination?.total || 0,
                totalPages: result?.pagination?.totalPages || 1,
            });
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Failed to load Gurus."
            );
        } finally {
            setLoading(false);
        }
    }, [page, search, status]);

    useEffect(() => {
        fetchGurus();
    }, [fetchGurus]);

    const handleSearch = (value) => {
        setSearch(value);
        setPage(1);
    };

    const handleStatusChange = (value) => {
        setStatus(value);
        setPage(1);
    };

    const openDeleteModal = (guru) => {
        setSelectedGuru(guru);
        setDeleteModalOpened(true);
    };

    const handleDelete = async () => {
        if (!selectedGuru?._id) return;

        try {
            setDeleting(true);

            await deleteGuru(selectedGuru._id);

            setDeleteModalOpened(false);
            setSelectedGuru(null);

            await fetchGurus();
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Failed to delete Guru."
            );
        } finally {
            setDeleting(false);
        }
    };

    const getStatusBadge = (guruStatus) => {
        const colors = {
            published: "green",
            draft: "gray",
        };

        return (
            <Badge
                color={colors[guruStatus] || "gray"}
                variant="light"
                tt="capitalize"
            >
                {guruStatus || "Unknown"}
            </Badge>
        );
    };

    const rows = gurus.map((guru) => (
        <Table.Tr key={guru._id}>
            <Table.Td>
                <Group gap="sm" wrap="nowrap">
                    <Image
                        src={guru.coverImage?.url || null}
                        w={48}
                        h={48}
                        radius="md"
                        fallbackSrc="https://placehold.co/48x48?text=G"
                    />

                    <Stack gap={2}>
                        <Text fw={600} size="sm">
                            {guru.name}
                        </Text>

                        <Text size="xs" c="dimmed">
                            /{guru.slug}
                        </Text>
                    </Stack>
                </Group>
            </Table.Td>

            <Table.Td>
                <Text size="sm">
                    {guru.guruNumber || "—"}
                </Text>
            </Table.Td>

            <Table.Td>
                {getStatusBadge(guru.status)}
            </Table.Td>

            <Table.Td>
                <Badge
                    color={guru.isFeatured ? "orange" : "gray"}
                    variant="light"
                >
                    {guru.isFeatured ? "Featured" : "Regular"}
                </Badge>
            </Table.Td>

            <Table.Td>
                <Text size="sm" c="dimmed">
                    {guru.createdAt
                        ? new Date(guru.createdAt).toLocaleDateString()
                        : "—"}
                </Text>
            </Table.Td>

            <Table.Td>
                <Group gap={6} justify="flex-end" wrap="nowrap">
                    <Tooltip label="View">
                        <ActionIcon
                            variant="subtle"
                            color="blue"
                            onClick={() =>
                                navigate(`/gurus/${guru._id}`)
                            }
                        >
                            <IconEye size={18} />
                        </ActionIcon>
                    </Tooltip>

                    <Tooltip label="Edit">
                        <ActionIcon
                            variant="subtle"
                            color="orange"
                            onClick={() =>
                                navigate(`/gurus/${guru._id}/edit`)
                            }
                        >
                            <IconEdit size={18} />
                        </ActionIcon>
                    </Tooltip>

                    <Menu position="bottom-end" shadow="md">
                        <Menu.Target>
                            <ActionIcon variant="subtle" color="gray">
                                <IconDotsVertical size={18} />
                            </ActionIcon>
                        </Menu.Target>

                        <Menu.Dropdown>
                            <Menu.Item
                                color="red"
                                leftSection={<IconTrash size={16} />}
                                onClick={() => openDeleteModal(guru)}
                            >
                                Delete Guru
                            </Menu.Item>
                        </Menu.Dropdown>
                    </Menu>
                </Group>
            </Table.Td>
        </Table.Tr>
    ));

    return (
        <Stack gap="lg">
            <Group justify="space-between" align="center">
                <Stack gap={4}>
                    <Title order={2}>Guru Management</Title>

                    <Text size="sm" c="dimmed">
                        Manage Sikh Gurus and their historical information.
                    </Text>
                </Stack>

                <Group>
                    <Button
                        variant="outline"
                        leftSection={<IconRefresh size={16} />}
                        onClick={fetchGurus}
                    >
                        Refresh
                    </Button>

                    <Button
                        leftSection={<IconPlus size={16} />}
                        onClick={() => navigate("/gurus/create")}
                    >
                        Add Guru
                    </Button>
                </Group>
            </Group>

            <Paper p="md" radius="md" withBorder>
                <Group grow align="flex-end">
                    <TextInput
                        label="Search Gurus"
                        placeholder="Search by name or slug..."
                        leftSection={<IconSearch size={16} />}
                        value={search}
                        onChange={(event) =>
                            handleSearch(event.currentTarget.value)
                        }
                    />

                    <Select
                        label="Filter by Status"
                        placeholder="All Status"
                        clearable
                        data={[
                            { value: "published", label: "Published" },
                            { value: "draft", label: "Draft" },
                        ]}
                        value={status}
                        onChange={handleStatusChange}
                    />
                </Group>
            </Paper>

            <Paper radius="md" withBorder>
                {loading ? (
                    <Stack align="center" py={60}>
                        <Loader color="brand" />
                        <Text size="sm" c="dimmed">
                            Loading Gurus...
                        </Text>
                    </Stack>
                ) : error ? (
                    <EmptyState
                        title="Unable to load Gurus"
                        description={error}
                    />
                ) : gurus.length === 0 ? (
                    <EmptyState
                        title="No Gurus found"
                        description="Add your first Guru to get started."
                    />
                ) : (
                    <>
                        <Table.ScrollContainer minWidth={850}>
                            <Table verticalSpacing="md" highlightOnHover>
                                <Table.Thead>
                                    <Table.Tr>
                                        <Table.Th>Guru</Table.Th>
                                        <Table.Th>Guru Number</Table.Th>
                                        <Table.Th>Status</Table.Th>
                                        <Table.Th>Type</Table.Th>
                                        <Table.Th>Created</Table.Th>
                                        <Table.Th ta="right">Actions</Table.Th>
                                    </Table.Tr>
                                </Table.Thead>

                                <Table.Tbody>{rows}</Table.Tbody>
                            </Table>
                        </Table.ScrollContainer>

                        <Group
                            justify="space-between"
                            p="md"
                            style={{
                                borderTop: "1px solid var(--mantine-color-default-border)",
                            }}
                        >
                            <Text size="sm" c="dimmed">
                                Total Gurus: {pagination.total}
                            </Text>

                            <Pagination
                                total={pagination.totalPages}
                                value={page}
                                onChange={setPage}
                            />
                        </Group>
                    </>
                )}
            </Paper>

            <ConfirmModal
                opened={deleteModalOpened}
                onClose={() => {
                    if (!deleting) {
                        setDeleteModalOpened(false);
                        setSelectedGuru(null);
                    }
                }}
                title="Delete Guru"
                message={`Are you sure you want to delete "${selectedGuru?.name || "this Guru"}"? This action cannot be undone.`}
                confirmText="Delete"
                cancelText="Cancel"
                loading={deleting}
                onConfirm={handleDelete}
            />
        </Stack>
    );
};

export default Gurus;
