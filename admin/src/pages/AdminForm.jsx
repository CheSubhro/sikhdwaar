
import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import {
    Alert,
    Button,
    Group,
    Paper,
    PasswordInput,
    Select,
    Stack,
    Text,
    TextInput,
    Title,
} from "@mantine/core";

import {
    IconArrowLeft,
    IconDeviceFloppy,
    IconUserPlus,
} from "@tabler/icons-react";

import {
    createAdmin,
    updateAdmin,
} from "../services/adminService";

const AdminForm = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { id } = useParams();

    const admin = location.state?.admin;
    const isEdit = Boolean(id);

    const [form, setForm] = useState({
        fullName: admin?.fullName || "",
        username: admin?.username || "",
        email: admin?.email || "",
        password: "",
        role: admin?.role || "editor",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (field, value) => {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            setLoading(true);
            setError("");

            if (isEdit) {
                await updateAdmin(id, {
                    fullName: form.fullName.trim(),
                    username: form.username.trim(),
                    email: form.email.trim(),
                });
            } else {
                await createAdmin({
                    fullName: form.fullName.trim(),
                    username: form.username.trim(),
                    email: form.email.trim(),
                    password: form.password,
                    role: form.role,
                });
            }

            navigate("/admins", {
                replace: true,
                state: {
                    message: isEdit
                        ? "Admin updated successfully."
                        : "Admin created successfully.",
                },
            });
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to save admin information."
            );
        } finally {
            setLoading(false);
        }
    };

    if (isEdit && (!admin || admin._id !== id)) {
        return (
            <Stack gap="md">
                <Button
                    variant="subtle"
                    color="gray"
                    leftSection={<IconArrowLeft size={16} />}
                    onClick={() => navigate("/admins")}
                    w="fit-content"
                >
                    Back to Admins
                </Button>

                <Alert color="orange" title="Admin information unavailable">
                    Please open the Edit option from the Admin List.
                    The existing backend does not provide a separate
                    Admin Details API.
                </Alert>
            </Stack>
        );
    }

    return (
        <Stack gap="lg">
            {/* Header */}
            <Stack gap={4}>
                <Button
                    variant="subtle"
                    color="gray"
                    size="xs"
                    leftSection={<IconArrowLeft size={15} />}
                    onClick={() => navigate("/admins")}
                    w="fit-content"
                >
                    Back to Admins
                </Button>

                <Title order={2}>
                    {isEdit ? "Edit Admin" : "Add New Admin"}
                </Title>

                <Text size="sm" c="dimmed">
                    {isEdit
                        ? "Update administrator account information."
                        : "Create a new administrator account."}
                </Text>
            </Stack>

            <Paper
                withBorder
                radius="md"
                p="lg"
                maw={700}
            >
                <form onSubmit={handleSubmit}>
                    <Stack gap="md">
                        {error && (
                            <Alert color="red" title="Error">
                                {error}
                            </Alert>
                        )}

                        <TextInput
                            label="Full Name"
                            placeholder="Enter full name"
                            value={form.fullName}
                            onChange={(event) =>
                                handleChange(
                                    "fullName",
                                    event.currentTarget.value
                                )
                            }
                            required
                        />

                        <TextInput
                            label="Username"
                            placeholder="Enter username"
                            value={form.username}
                            onChange={(event) =>
                                handleChange(
                                    "username",
                                    event.currentTarget.value
                                )
                            }
                            required
                        />

                        <TextInput
                            label="Email Address"
                            placeholder="Enter email address"
                            type="email"
                            value={form.email}
                            onChange={(event) =>
                                handleChange(
                                    "email",
                                    event.currentTarget.value
                                )
                            }
                            required
                        />

                        {!isEdit && (
                            <>
                                <PasswordInput
                                    label="Password"
                                    placeholder="Enter password"
                                    value={form.password}
                                    onChange={(event) =>
                                        handleChange(
                                            "password",
                                            event.currentTarget.value
                                        )
                                    }
                                    required
                                    minLength={8}
                                />

                                <Select
                                    label="Admin Role"
                                    description="Select the permission level for this account."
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
                                    value={form.role}
                                    onChange={(value) =>
                                        handleChange(
                                            "role",
                                            value || "editor"
                                        )
                                    }
                                    allowDeselect={false}
                                />
                            </>
                        )}

                        {isEdit && (
                            <Alert color="blue">
                                Role Change Admin List
                                Role Management use
                            </Alert>
                        )}

                        <Group justify="flex-end" mt="md">
                            <Button
                                variant="default"
                                onClick={() => navigate("/admins")}
                                disabled={loading}
                            >
                                Cancel
                            </Button>

                            <Button
                                type="submit"
                                color="brand"
                                loading={loading}
                                leftSection={
                                    isEdit
                                        ? <IconDeviceFloppy size={17} />
                                        : <IconUserPlus size={17} />
                                }
                            >
                                {isEdit ? "Update Admin" : "Create Admin"}
                            </Button>
                        </Group>
                    </Stack>
                </form>
            </Paper>
        </Stack>
    );
};

export default AdminForm;
