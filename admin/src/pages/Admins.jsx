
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
    Switch,
    Table,
    Text,
    TextInput,
    Title,
} from "@mantine/core";

import {
    IconEdit,
    IconPlus,
    IconRefresh,
    IconSearch,
    IconUsers,
} from "@tabler/icons-react";

import {
    getAdmins,
    updateAdminRole,
    updateAdminStatus,
} from "../services/adminService";

const PAGE_LIMIT = 10;

const roleOptions = [
    { value: "all", label: "All Roles" },
    { value: "admin", label: "Admin" },
    { value: "editor", label: "Editor" },
];

const Admins = () => {
    const navigate = useNavigate();

    const [admins, setAdmins] = useState([]);

    const [search, setSearch] = useState("");
    const [role, setRole] = useState("all");

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalUsers, setTotalUsers] = useState(0);

    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);

    const [error, setError] = useState("");
    const [actionError, setActionError] = useState("");
    const [actionSuccess, setActionSuccess] = useState("");

    const [refreshKey, setRefreshKey] = useState(0);

    // =========================================
    // Load Admin Users
    // =========================================

    useEffect(() => {
        let active = true;

        const loadAdmins = async () => {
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

                if (role !== "all") {
                    params.role = role;
                }

                const response = await getAdmins(params);

                if (!active) return;

                const result =
                    response?.data?.users
                        ? response.data
                        : response?.data?.data?.users
                            ? response.data.data
                            : response?.data || response;

                setAdmins(result?.users || []);

                const pagination = result?.pagination || {};

                setTotalUsers(
                    pagination.totalUsers ??
                    pagination.total ??
                    0
                );

                setTotalPages(
                    Math.max(
                        1,
                        pagination.totalPages || 1
                    )
                );
            } catch (err) {
                if (!active) return;

                setError(
                    err.response?.data?.message ||
                    err.message ||
                    "Unable to load admin users."
                );
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        const timeout = setTimeout(loadAdmins, 300);

        return () => {
            active = false;
            clearTimeout(timeout);
        };
    }, [page, search, role, refreshKey]);

    // =========================================
    // Search & Filters
    // =========================================

    const handleSearch = (value) => {
        setSearch(value);
        setPage(1);
    };

    const handleRoleFilter = (value) => {
        setRole(value || "all");
        setPage(1);
    };

    const handleRefresh = () => {
        setActionError("");
        setActionSuccess("");
        setRefreshKey((previous) => previous + 1);
    };

    // =========================================
    // Update Admin Role
    // =========================================

    const handleRoleChange = async (adminId, newRole) => {
        try {
            setUpdatingId(adminId);
            setActionError("");
            setActionSuccess("");

            await updateAdminRole(adminId, newRole);

            setAdmins((previous) =>
                previous.map((admin) =>
                    admin._id === adminId
                        ? { ...admin, role: newRole }
                        : admin
                )
            );

            setActionSuccess(
                "Admin role updated successfully."
            );
        } catch (err) {
            setActionError(
                err.response?.data?.message ||
                err.message ||
                "Unable to update admin role."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    // =========================================
    // Update Admin Account Status
    // =========================================

    const handleStatusChange = async (adminId, isActive) => {
        try {
            setUpdatingId(adminId);
            setActionError("");
            setActionSuccess("");

            await updateAdminStatus(adminId, isActive);

            setAdmins((previous) =>
                previous.map((admin) =>
                    admin._id === adminId
                        ? { ...admin, isActive }
                        : admin
                )
            );

            setActionSuccess(
                isActive
                    ? "Admin account activated successfully."
                    : "Admin account deactivated successfully."
            );
        } catch (err) {
            setActionError(
                err.response?.data?.message ||
                err.message ||
                "Unable to update account status."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    // =========================================
    // Date Formatter
    // =========================================

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    // =========================================
    // Table Rows
    // =========================================

    const rows = admins.map((admin) => {
        const isSuperAdmin = admin.role === "superadmin";
        const isUpdating = updatingId === admin._id;

        return (
            <Table.Tr key={admin._id}>
                {/* Admin Information */}
                <Table.Td>
                    <Group gap="sm" wrap="nowrap">
                        <Center
                            w={38}
                            h={38}
                            style={{
                                flexShrink: 0,
                                borderRadius: "50%",
                                background: "#FFF1EB",
                                color: "#E06538",
                                fontWeight: 700,
                            }}
                        >
                            {(
                                admin.fullName ||
                                admin.username ||
                                "A"
                            )
                                .charAt(0)
                                .toUpperCase()}
                        </Center>

                        <Stack gap={2}>
                            <Text fw={600} size="sm">
                                {admin.fullName || "—"}
                            </Text>

                            <Text size="xs" c="dimmed">
                                @{admin.username || "—"}
                            </Text>
                        </Stack>
                    </Group>
                </Table.Td>

                {/* Email */}
                <Table.Td>
                    <Text size="sm">
                        {admin.email || "—"}
                    </Text>
                </Table.Td>

                {/* Role Management */}
                <Table.Td>
                    {isSuperAdmin ? (
                        <Badge
                            color="grape"
                            variant="light"
                        >
                            Super Admin
                        </Badge>
                    ) : (
                        <Select
                            size="xs"
                            w={125}
                            data={[
                                {
                                    value: "admin",
                                    label: "Admin",
                                },
                                {
                                    value: "editor",
                                    label: "Editor",
                                },
                            ]}
                            value={admin.role}
                            onChange={(value) => {
                                if (
                                    value &&
                                    value !== admin.role
                                ) {
                                    handleRoleChange(
                                        admin._id,
                                        value
                                    );
                                }
                            }}
                            disabled={isUpdating}
                            allowDeselect={false}
                            comboboxProps={{
                                withinPortal: true,
                            }}
                        />
                    )}
                </Table.Td>

                {/* Account Status */}
                <Table.Td>
                    {isSuperAdmin ? (
                        <Badge
                            color="green"
                            variant="light"
                        >
                            Protected
                        </Badge>
                    ) : (
                        <Switch
                            checked={Boolean(admin.isActive)}
                            onChange={(event) =>
                                handleStatusChange(
                                    admin._id,
                                    event.currentTarget.checked
                                )
                            }
                            disabled={isUpdating}
                            color="green"
                            size="sm"
                            label={
                                admin.isActive
                                    ? "Active"
                                    : "Inactive"
                            }
                        />
                    )}
                </Table.Td>

                {/* Created Date */}
                <Table.Td>
                    <Text size="xs" c="dimmed">
                        {formatDate(admin.createdAt)}
                    </Text>
                </Table.Td>

                {/* Actions */}
                <Table.Td>
                    <Button
                        size="xs"
                        variant="light"
                        color="brand"
                        leftSection={
                            <IconEdit size={15} />
                        }
                        onClick={() =>
                            navigate(
                                `/admins/${admin._id}/edit`,
                                {
                                    state: { admin },
                                }
                            )
                        }
                    >
                        Edit
                    </Button>
                </Table.Td>
            </Table.Tr>
        );
    });

    // =========================================
    // Render
    // =========================================

    return (
        <Stack gap="lg">

            {/* Page Header */}
            <Group
                justify="space-between"
                align="center"
            >
                <Stack gap={4}>
                    <Title order={2}>
                        Admin Management
                    </Title>

                    <Text size="sm" c="dimmed">
                        Manage administrator accounts and permissions.
                    </Text>
                </Stack>

                <Group>
                    <Button
                        variant="light"
                        color="brand"
                        leftSection={
                            <IconRefresh size={17} />
                        }
                        onClick={handleRefresh}
                        loading={loading}
                    >
                        Refresh
                    </Button>

                    <Button
                        color="brand"
                        leftSection={
                            <IconPlus size={17} />
                        }
                        onClick={() =>
                            navigate("/admins/create")
                        }
                    >
                        Add Admin
                    </Button>
                </Group>
            </Group>

            {/* Summary Card */}
            <Paper
                withBorder
                radius="md"
                p="md"
            >
                <Group justify="space-between">
                    <Stack gap={4}>
                        <Text size="sm" c="dimmed">
                            Total Admin Users
                        </Text>

                        <Title
                            order={2}
                            style={{
                                fontVariantNumeric: "tabular-nums",
                            }}
                        >
                            {totalUsers}
                        </Title>
                    </Stack>

                    <IconUsers
                        size={30}
                        stroke={1.5}
                        color="#E06538"
                    />
                </Group>
            </Paper>

            {/* Filters */}
            <Paper
                withBorder
                radius="md"
                p="md"
            >
                <Group grow align="end">
                    <TextInput
                        label="Search Admin"
                        placeholder="Search name, username or email..."
                        leftSection={
                            <IconSearch size={16} />
                        }
                        value={search}
                        onChange={(event) =>
                            handleSearch(
                                event.currentTarget.value
                            )
                        }
                    />

                    <Select
                        label="Filter by Role"
                        data={roleOptions}
                        value={role}
                        onChange={handleRoleFilter}
                        allowDeselect={false}
                    />
                </Group>
            </Paper>

            {/* Error & Success Messages */}
            {error && (
                <Alert
                    color="red"
                    title="Unable to load admins"
                >
                    {error}
                </Alert>
            )}

            {actionError && (
                <Alert
                    color="red"
                    title="Action Failed"
                    withCloseButton
                    onClose={() => setActionError("")}
                >
                    {actionError}
                </Alert>
            )}

            {actionSuccess && (
                <Alert
                    color="green"
                    title="Success"
                    withCloseButton
                    onClose={() => setActionSuccess("")}
                >
                    {actionSuccess}
                </Alert>
            )}

            {/* Admin Table */}
            <Paper
                withBorder
                radius="md"
                p="md"
            >
                <Group
                    justify="space-between"
                    mb="md"
                >
                    <Title order={4}>
                        Admin Users
                    </Title>

                    <Text size="sm" c="dimmed">
                        {totalUsers} total records
                    </Text>
                </Group>

                {loading ? (
                    <Center py="xl">
                        <Loader color="brand" />
                    </Center>
                ) : admins.length === 0 ? (
                    <Center py={50}>
                        <Stack
                            align="center"
                            gap="xs"
                        >
                            <IconUsers
                                size={42}
                                stroke={1.4}
                                color="gray"
                            />

                            <Text fw={600}>
                                No Admin Users Found
                            </Text>

                            <Text
                                size="sm"
                                c="dimmed"
                            >
                                Admin accounts will appear here.
                            </Text>
                        </Stack>
                    </Center>
                ) : (
                    <>
                        <div
                            style={{
                                overflowX: "auto",
                            }}
                        >
                            <Table
                                verticalSpacing="md"
                                horizontalSpacing="md"
                                highlightOnHover
                                miw={950}
                            >
                                <Table.Thead>
                                    <Table.Tr>
                                        <Table.Th>
                                            Admin
                                        </Table.Th>

                                        <Table.Th>
                                            Email
                                        </Table.Th>

                                        <Table.Th>
                                            Role Management
                                        </Table.Th>

                                        <Table.Th>
                                            Account Status
                                        </Table.Th>

                                        <Table.Th>
                                            Created
                                        </Table.Th>

                                        <Table.Th>
                                            Action
                                        </Table.Th>
                                    </Table.Tr>
                                </Table.Thead>

                                <Table.Tbody>
                                    {rows}
                                </Table.Tbody>
                            </Table>
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <Group
                                justify="center"
                                mt="lg"
                            >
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

export default Admins;
