
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    ActionIcon,
    Alert,
    Avatar,
    Badge,
    Button,
    Center,
    Group,
    Loader,
    Modal,
    Pagination,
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
    IconAlertCircle,
    IconBuildingMosque,
    IconEdit,
    IconEye,
    IconPlus,
    IconRefresh,
    IconSearch,
    IconTrash,
} from "@tabler/icons-react";

import {
    getGurudwaras,
    deleteGurudwara,
} from "../services/gurudwaraService";

const ITEMS_PER_PAGE = 10;

const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

const getStatusColor = (status) => {
    return status === "published" ? "green" : "yellow";
};

function Gurudwaras() {
    const navigate = useNavigate();

    const [gurudwaras, setGurudwaras] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [appliedSearch, setAppliedSearch] = useState("");
    const [status, setStatus] = useState("all");

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);

    const [selectedGurudwara, setSelectedGurudwara] = useState(null);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const fetchGurudwaras = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const params = {
                page,
                limit: ITEMS_PER_PAGE,
            };

            if (status !== "all") {
                params.status = status;
            }

            if (appliedSearch.trim()) {
                params.search = appliedSearch.trim();
            }

            const response = await getGurudwaras(params);

            const result = response?.data;

            setGurudwaras(result?.gurudwaras || []);
            setTotalRecords(result?.pagination?.total || 0);
            setTotalPages(result?.pagination?.totalPages || 1);
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Failed to load Gurudwaras."
            );
        } finally {
            setLoading(false);
        }
    }, [page, status, appliedSearch]);

    useEffect(() => {
        fetchGurudwaras();
    }, [fetchGurudwaras]);

    const handleSearch = (event) => {
        event.preventDefault();
        setPage(1);
        setAppliedSearch(search);
    };

    const handleStatusChange = (value) => {
        setStatus(value || "all");
        setPage(1);
    };

    const handleDeleteClick = (gurudwara) => {
        setSelectedGurudwara(gurudwara);
        setDeleteModalOpen(true);
    };

    const handleDelete = async () => {
        if (!selectedGurudwara?._id) return;

        try {
            setDeleting(true);

            await deleteGurudwara(selectedGurudwara._id);

            setDeleteModalOpen(false);
            setSelectedGurudwara(null);

            if (gurudwaras.length === 1 && page > 1) {
                setPage((current) => current - 1);
            } else {
                fetchGurudwaras();
            }
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Failed to delete Gurudwara."
            );
            setDeleteModalOpen(false);
        } finally {
            setDeleting(false);
        }
    };

    const rows = gurudwaras.map((gurudwara) => (
        <Table.Tr key={gurudwara._id}>
            <Table.Td>
                <Group gap="sm" wrap="nowrap">
                    <Avatar
                        src={gurudwara.coverImage?.url || null}
                        radius="md"
                        size={46}
                        color="brand"
                    >
                        <IconBuildingMosque size={22} />
                    </Avatar>

                    <Stack gap={2}>
                        <Text fw={600} size="sm">
                            {gurudwara.name}
                        </Text>

                        <Text size="xs" c="dimmed">
                            {gurudwara.slug || "No slug"}
                        </Text>
                    </Stack>
                </Group>
            </Table.Td>

            <Table.Td>
                <Stack gap={2}>
                    <Text size="sm">
                        {gurudwara.address?.city || "—"}
                    </Text>

                    <Text size="xs" c="dimmed">
                        {gurudwara.address?.state || ""}
                    </Text>
                </Stack>
            </Table.Td>

            <Table.Td>
                <Badge
                    color={getStatusColor(gurudwara.status)}
                    variant="light"
                >
                    {gurudwara.status || "draft"}
                </Badge>
            </Table.Td>

            <Table.Td>
                <Badge
                    color={gurudwara.isFeatured ? "orange" : "gray"}
                    variant="light"
                >
                    {gurudwara.isFeatured ? "Featured" : "Regular"}
                </Badge>
            </Table.Td>

            <Table.Td>
                <Text size="sm" c="dimmed">
                    {formatDate(gurudwara.createdAt)}
                </Text>
            </Table.Td>

            <Table.Td>
                <Group gap={6} justify="flex-end" wrap="nowrap">
                    <Tooltip label="View">
                        <ActionIcon
                            variant="light"
                            color="blue"
                            onClick={() =>
                                navigate(`/gurudwaras/${gurudwara._id}`)
                            }
                        >
                            <IconEye size={17} />
                        </ActionIcon>
                    </Tooltip>

                    <Tooltip label="Edit">
                        <ActionIcon
                            variant="light"
                            color="orange"
                            onClick={() =>
                                navigate(
                                    `/gurudwaras/${gurudwara._id}/edit`
                                )
                            }
                        >
                            <IconEdit size={17} />
                        </ActionIcon>
                    </Tooltip>

                    <Tooltip label="Delete">
                        <ActionIcon
                            variant="light"
                            color="red"
                            onClick={() => handleDeleteClick(gurudwara)}
                        >
                            <IconTrash size={17} />
                        </ActionIcon>
                    </Tooltip>
                </Group>
            </Table.Td>
        </Table.Tr>
    ));

    return (
        <>
            <Stack gap="lg">
                <Group justify="space-between" align="center">
                    <Stack gap={4}>
                        <Title order={2}>Gurudwara Management</Title>

                        <Text size="sm" c="dimmed">
                            Manage all Gurudwaras and their information.
                        </Text>
                    </Stack>

                    <Group>
                        <Button
                            variant="default"
                            leftSection={<IconRefresh size={17} />}
                            onClick={fetchGurudwaras}
                            loading={loading}
                        >
                            Refresh
                        </Button>

                        <Button
                            leftSection={<IconPlus size={17} />}
                            onClick={() => navigate("/gurudwaras/create")}
                        >
                            Add Gurudwara
                        </Button>
                    </Group>
                </Group>

                <Paper withBorder radius="md" p="md">
                    <Group justify="space-between" mb="md">
                        <Stack gap={2}>
                            <Text fw={600}>All Gurudwaras</Text>

                            <Text size="xs" c="dimmed">
                                {totalRecords} total records
                            </Text>
                        </Stack>
                    </Group>

                    <Group
                        component="form"
                        onSubmit={handleSearch}
                        align="flex-end"
                        mb="lg"
                    >
                        <TextInput
                            placeholder="Search by name, city or district..."
                            leftSection={<IconSearch size={17} />}
                            value={search}
                            onChange={(event) =>
                                setSearch(event.currentTarget.value)
                            }
                            style={{ flex: 1 }}
                        />

                        <Select
                            placeholder="Filter status"
                            data={[
                                { value: "all", label: "All Status" },
                                { value: "published", label: "Published" },
                                { value: "draft", label: "Draft" },
                            ]}
                            value={status}
                            onChange={handleStatusChange}
                            w={160}
                            allowDeselect={false}
                        />

                        <Button type="submit" leftSection={<IconSearch size={16} />}>
                            Search
                        </Button>
                    </Group>

                    {error && (
                        <Alert
                            color="red"
                            icon={<IconAlertCircle size={18} />}
                            mb="md"
                            withCloseButton
                            onClose={() => setError("")}
                        >
                            {error}
                        </Alert>
                    )}

                    {loading ? (
                        <Center py={60}>
                            <Stack align="center" gap="sm">
                                <Loader color="brand" />
                                <Text size="sm" c="dimmed">
                                    Loading Gurudwaras...
                                </Text>
                            </Stack>
                        </Center>
                    ) : gurudwaras.length === 0 ? (
                        <Center py={60}>
                            <Stack align="center" gap="xs">
                                <IconBuildingMosque
                                    size={42}
                                    stroke={1.4}
                                    color="gray"
                                />

                                <Text fw={600}>No Gurudwaras Found</Text>

                                <Text size="sm" c="dimmed">
                                    Try changing your search or filter.
                                </Text>

                                <Button
                                    variant="light"
                                    mt="sm"
                                    onClick={() => {
                                        setSearch("");
                                        setAppliedSearch("");
                                        setStatus("all");
                                        setPage(1);
                                    }}
                                >
                                    Clear Filters
                                </Button>
                            </Stack>
                        </Center>
                    ) : (
                        <>
                            <Table.ScrollContainer minWidth={850}>
                                <Table
                                    verticalSpacing="md"
                                    highlightOnHover
                                >
                                    <Table.Thead>
                                        <Table.Tr>
                                            <Table.Th>Gurudwara</Table.Th>
                                            <Table.Th>Location</Table.Th>
                                            <Table.Th>Status</Table.Th>
                                            <Table.Th>Type</Table.Th>
                                            <Table.Th>Created</Table.Th>
                                            <Table.Th ta="right">
                                                Actions
                                            </Table.Th>
                                        </Table.Tr>
                                    </Table.Thead>

                                    <Table.Tbody>{rows}</Table.Tbody>
                                </Table>
                            </Table.ScrollContainer>

                            <Group
                                justify="space-between"
                                mt="lg"
                                align="center"
                            >
                                <Text size="xs" c="dimmed">
                                    Showing {gurudwaras.length} of {totalRecords} records
                                </Text>

                                <Pagination
                                    total={totalPages}
                                    value={page}
                                    onChange={setPage}
                                    color="brand"
                                    size="sm"
                                />
                            </Group>
                        </>
                    )}
                </Paper>
            </Stack>

            <Modal
                opened={deleteModalOpen}
                onClose={() => {
                    if (!deleting) {
                        setDeleteModalOpen(false);
                        setSelectedGurudwara(null);
                    }
                }}
                title="Delete Gurudwara"
                centered
            >
                <Stack gap="md">
                    <Text size="sm">
                        Are you sure you want to delete{" "}
                        <Text component="span" fw={700}>
                            {selectedGurudwara?.name}
                        </Text>
                        ? This action cannot be undone.
                    </Text>

                    <Group justify="flex-end">
                        <Button
                            variant="default"
                            onClick={() => setDeleteModalOpen(false)}
                            disabled={deleting}
                        >
                            Cancel
                        </Button>

                        <Button
                            color="red"
                            leftSection={<IconTrash size={16} />}
                            onClick={handleDelete}
                            loading={deleting}
                        >
                            Delete
                        </Button>
                    </Group>
                </Stack>
            </Modal>
        </>
    );
}

export default Gurudwaras;
