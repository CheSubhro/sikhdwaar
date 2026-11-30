
import { useCallback, useEffect, useState } from "react";
import {
    ActionIcon,
    Badge,
    Group,
    Image,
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
    IconEdit,
    IconEye,
    IconPhoto,
    IconPlus,
    IconRefresh,
    IconSearch,
    IconTrash,
} from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";

import {
    Button,
    ConfirmModal,
    EmptyState,
    Spinner,
} from "../components/common";

import {
    deleteGallery,
    getGallery,
} from "../services/galleryService";

const Gallery = () => {
    const navigate = useNavigate();

    const [gallery, setGallery] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [album, setAlbum] = useState("");
    const [status, setStatus] = useState(null);
    const [featured, setFeatured] = useState(null);

    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({
        total: 0,
        totalPages: 1,
    });

    const [deleteModal, setDeleteModal] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const fetchGallery = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const params = {
                page,
                limit: 10,
                ...(search.trim() && {
                    search: search.trim(),
                }),
                ...(category.trim() && {
                    category: category.trim(),
                }),
                ...(album.trim() && {
                    album: album.trim(),
                }),
                ...(status && { status }),
                ...(featured !== null && {
                    featured,
                }),
            };

            const response = await getGallery(params);
            const data = response?.data || response;

            setGallery(data?.gallery || []);

            setPagination({
                total: data?.pagination?.total || 0,
                totalPages: data?.pagination?.totalPages || 1,
            });
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                "Failed to load gallery images."
            );
        } finally {
            setLoading(false);
        }
    }, [page, search, category, album, status, featured]);

    useEffect(() => {
        fetchGallery();
    }, [fetchGallery]);

    const handleDelete = async () => {
        if (!selectedItem?._id) return;

        try {
            setDeleting(true);

            await deleteGallery(selectedItem._id);

            setDeleteModal(false);
            setSelectedItem(null);

            fetchGallery();
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                "Failed to delete gallery image."
            );
        } finally {
            setDeleting(false);
        }
    };

    const getStatusColor = (value) => {
        return value === "published" ? "green" : "gray";
    };

    return (
        <Stack gap="lg">
            {/* Header */}
            <Group justify="space-between" align="center">
                <div>
                    <Title order={2}>Gallery Management</Title>
                    <Text size="sm" c="dimmed" mt={4}>
                        Manage SikhDwaar photos and gallery collections.
                    </Text>
                </div>

                <Group>
                    <Button
                        variant="outline"
                        leftSection={<IconRefresh size={16} />}
                        onClick={fetchGallery}
                    >
                        Refresh
                    </Button>

                    <Button
                        leftSection={<IconPlus size={16} />}
                        onClick={() => navigate("/gallery/create")}
                    >
                        Add Image
                    </Button>
                </Group>
            </Group>

            {/* Filters */}
            <Paper withBorder p="md" radius="md">
                <Stack gap="md">
                    <Title order={4}>Search & Filters</Title>

                    <Group grow align="end">
                        <TextInput
                            label="Search"
                            placeholder="Search title, caption or tags..."
                            leftSection={<IconSearch size={16} />}
                            value={search}
                            onChange={(event) => {
                                setSearch(event.currentTarget.value);
                                setPage(1);
                            }}
                        />

                        <TextInput
                            label="Category"
                            placeholder="Enter category"
                            value={category}
                            onChange={(event) => {
                                setCategory(event.currentTarget.value);
                                setPage(1);
                            }}
                        />

                        <TextInput
                            label="Album"
                            placeholder="Enter album name"
                            value={album}
                            onChange={(event) => {
                                setAlbum(event.currentTarget.value);
                                setPage(1);
                            }}
                        />
                    </Group>

                    <Group grow align="end">
                        <Select
                            label="Publication Status"
                            placeholder="All Status"
                            clearable
                            value={status}
                            onChange={(value) => {
                                setStatus(value);
                                setPage(1);
                            }}
                            data={[
                                { value: "published", label: "Published" },
                                { value: "draft", label: "Draft" },
                            ]}
                        />

                        <Select
                            label="Featured"
                            placeholder="All Images"
                            clearable
                            value={featured}
                            onChange={(value) => {
                                setFeatured(value);
                                setPage(1);
                            }}
                            data={[
                                { value: "true", label: "Featured" },
                                { value: "false", label: "Not Featured" },
                            ]}
                        />

                        <Button
                            variant="outline"
                            onClick={() => {
                                setSearch("");
                                setCategory("");
                                setAlbum("");
                                setStatus(null);
                                setFeatured(null);
                                setPage(1);
                            }}
                        >
                            Clear Filters
                        </Button>
                    </Group>
                </Stack>
            </Paper>

            {/* Gallery Table */}
            <Paper withBorder radius="md" p="md">
                <Group justify="space-between" mb="md">
                    <Title order={4}>All Gallery Images</Title>

                    <Badge variant="light">
                        {pagination.total} Images
                    </Badge>
                </Group>

                {loading ? (
                    <Spinner />
                ) : error ? (
                    <EmptyState
                        title="Unable to load gallery"
                        description={error}
                    />
                ) : gallery.length === 0 ? (
                    <EmptyState
                        icon={<IconPhoto size={36} />}
                        title="No gallery images found"
                        description="Add an image or change your search filters."
                    />
                ) : (
                    <>
                        <Table.ScrollContainer minWidth={850}>
                            <Table
                                verticalSpacing="md"
                                highlightOnHover
                            >
                                <Table.Thead>
                                    <Table.Tr>
                                        <Table.Th>Image</Table.Th>
                                        <Table.Th>Title</Table.Th>
                                        <Table.Th>Category</Table.Th>
                                        <Table.Th>Album</Table.Th>
                                        <Table.Th>Status</Table.Th>
                                        <Table.Th>Featured</Table.Th>
                                        <Table.Th ta="right">
                                            Actions
                                        </Table.Th>
                                    </Table.Tr>
                                </Table.Thead>

                                <Table.Tbody>
                                    {gallery.map((item) => (
                                        <Table.Tr key={item._id}>
                                            <Table.Td>
                                                <Image
                                                    src={item.image?.url}
                                                    alt={
                                                        item.altText ||
                                                        item.title ||
                                                        "Gallery image"
                                                    }
                                                    w={75}
                                                    h={55}
                                                    radius="sm"
                                                    fit="cover"
                                                />
                                            </Table.Td>

                                            <Table.Td>
                                                <Text fw={600} size="sm">
                                                    {item.title || "Untitled"}
                                                </Text>

                                                <Text
                                                    size="xs"
                                                    c="dimmed"
                                                >
                                                    {item.caption || "—"}
                                                </Text>
                                            </Table.Td>

                                            <Table.Td>
                                                <Badge variant="light">
                                                    {item.category || "—"}
                                                </Badge>
                                            </Table.Td>

                                            <Table.Td>
                                                <Text size="sm">
                                                    {item.album || "—"}
                                                </Text>
                                            </Table.Td>

                                            <Table.Td>
                                                <Badge
                                                    color={getStatusColor(
                                                        item.status
                                                    )}
                                                    variant="light"
                                                >
                                                    {item.status || "draft"}
                                                </Badge>
                                            </Table.Td>

                                            <Table.Td>
                                                {item.isFeatured ? (
                                                    <Badge color="yellow">
                                                        Featured
                                                    </Badge>
                                                ) : (
                                                    <Text
                                                        size="sm"
                                                        c="dimmed"
                                                    >
                                                        No
                                                    </Text>
                                                )}
                                            </Table.Td>

                                            <Table.Td>
                                                <Group
                                                    justify="flex-end"
                                                    gap="xs"
                                                >
                                                    
                                                    <Tooltip label="Edit">
                                                        <ActionIcon
                                                            variant="light"
                                                            color="orange"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/gallery/${item._id}/edit`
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
                                                            onClick={() => {
                                                                setSelectedItem(item);
                                                                setDeleteModal(true);
                                                            }}
                                                        >
                                                            <IconTrash size={17} />
                                                        </ActionIcon>
                                                    </Tooltip>
                                                </Group>
                                            </Table.Td>
                                        </Table.Tr>
                                    ))}
                                </Table.Tbody>
                            </Table>
                        </Table.ScrollContainer>

                        {/* Pagination */}
                        <Group justify="space-between" mt="lg">
                            <Text size="sm" c="dimmed">
                                Total: {pagination.total} images
                            </Text>

                            <Group gap="xs">
                                <Button
                                    size="sm"
                                    variant="outline"
                                    disabled={page <= 1}
                                    onClick={() =>
                                        setPage((prev) => prev - 1)
                                    }
                                >
                                    Previous
                                </Button>

                                <Text size="sm">
                                    Page {page} of {pagination.totalPages}
                                </Text>

                                <Button
                                    size="sm"
                                    variant="outline"
                                    disabled={
                                        page >= pagination.totalPages
                                    }
                                    onClick={() =>
                                        setPage((prev) => prev + 1)
                                    }
                                >
                                    Next
                                </Button>
                            </Group>
                        </Group>
                    </>
                )}
            </Paper>

            {/* Delete Confirmation */}
            <ConfirmModal
                opened={deleteModal}
                onClose={() => {
                    setDeleteModal(false);
                    setSelectedItem(null);
                }}
                title="Delete Gallery Image"
                message={`Are you sure you want to delete "${selectedItem?.title || "this image"}"? This action cannot be undone.`}
                onConfirm={handleDelete}
                loading={deleting}
            />
        </Stack>
    );
};

export default Gallery;
