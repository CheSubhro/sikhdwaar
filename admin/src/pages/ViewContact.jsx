
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    Alert,
    Badge,
    Button,
    Group,
    Loader,
    Modal,
    Paper,
    Select,
    Stack,
    Text,
    TextInput,
    Textarea,
    Title,
    Center,
} from "@mantine/core";

import { useDisclosure } from "@mantine/hooks";

import {
    IconArrowLeft,
    IconCheck,
    IconRefresh,
    IconTrash,
} from "@tabler/icons-react";

import {
    getContactById,
    updateContact,
    deleteContact,
} from "../services/contactService";

const statusOptions = [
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
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

const ViewContact = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [contact, setContact] = useState(null);
    const [status, setStatus] = useState("unread");

    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [deleteOpened, deleteModal] = useDisclosure(false);

    const loadContact = async () => {
        try {
            setLoading(true);
            setError("");
            setSuccess("");

            const response = await getContactById(id);

            const result =
                response?.data?.contact ||
                response?.data?.data?.contact ||
                response?.data ||
                response;

            if (!result?._id) {
                throw new Error("Contact information not found.");
            }

            setContact(result);
            setStatus(result.status || "unread");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to load contact details."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadContact();
    }, [id]);

    const handleStatusUpdate = async () => {
        if (!contact || status === contact.status) return;

        try {
            setUpdating(true);
            setError("");
            setSuccess("");

            const response = await updateContact(contact._id, {
                status,
            });

            const updatedContact =
                response?.data?.contact ||
                response?.data?.data?.contact ||
                response?.data;

            setContact((previous) => ({
                ...previous,
                ...(updatedContact && typeof updatedContact === "object"
                    ? updatedContact
                    : {}),
                status,
            }));

            setSuccess("Contact status updated successfully.");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to update contact status."
            );
        } finally {
            setUpdating(false);
        }
    };

    const handleDelete = async () => {
        try {
            setDeleting(true);
            setError("");

            await deleteContact(contact._id);

            deleteModal.close();
            navigate("/contacts", {
                replace: true,
                state: {
                    message: "Contact deleted successfully.",
                },
            });
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to delete contact."
            );

            deleteModal.close();
        } finally {
            setDeleting(false);
        }
    };

    if (loading) {
        return (
            <Center py={100}>
                <Loader color="brand" />
            </Center>
        );
    }

    if (error && !contact) {
        return (
            <Stack gap="md">
                <Button
                    variant="subtle"
                    color="gray"
                    leftSection={<IconArrowLeft size={17} />}
                    onClick={() => navigate("/contacts")}
                    w="fit-content"
                >
                    Back to Contacts
                </Button>

                <Alert color="red" title="Unable to load contact">
                    {error}
                </Alert>

                <Button
                    leftSection={<IconRefresh size={16} />}
                    onClick={loadContact}
                    w="fit-content"
                >
                    Try Again
                </Button>
            </Stack>
        );
    }

    if (!contact) return null;

    return (
        <Stack gap="lg">
            {/* Header */}
            <Group justify="space-between" align="center">
                <Stack gap={4}>
                    <Button
                        variant="subtle"
                        color="gray"
                        size="xs"
                        leftSection={<IconArrowLeft size={15} />}
                        onClick={() => navigate("/contacts")}
                        w="fit-content"
                    >
                        Back to Contacts
                    </Button>

                    <Title order={2}>Contact Details</Title>

                    <Text size="sm" c="dimmed">
                        View and manage contact submission.
                    </Text>
                </Stack>

                <Button
                    color="red"
                    variant="light"
                    leftSection={<IconTrash size={16} />}
                    onClick={deleteModal.open}
                >
                    Delete Contact
                </Button>
            </Group>

            {error && (
                <Alert color="red" title="Error">
                    {error}
                </Alert>
            )}

            {success && (
                <Alert color="green" title="Success">
                    {success}
                </Alert>
            )}

            {/* Contact Information */}
            <Paper withBorder radius="md" p="lg">
                <Group justify="space-between" mb="lg">
                    <Title order={4}>Contact Information</Title>

                    <Badge
                        color={getStatusColor(contact.status)}
                        variant="light"
                        size="lg"
                        tt="capitalize"
                    >
                        {contact.status || "unknown"}
                    </Badge>
                </Group>

                <Stack gap="md">
                    <TextInput
                        label="Full Name"
                        value={contact.name || ""}
                        readOnly
                    />

                    <TextInput
                        label="Email Address"
                        value={contact.email || ""}
                        readOnly
                    />

                    <TextInput
                        label="Phone Number"
                        value={contact.phone || ""}
                        readOnly
                    />

                    <TextInput
                        label="Subject"
                        value={contact.subject || ""}
                        readOnly
                    />

                    <Textarea
                        label="Message"
                        value={contact.message || ""}
                        readOnly
                        minRows={6}
                        autosize
                    />

                    <Text size="sm" c="dimmed">
                        Submitted: {formatDate(contact.createdAt)}
                    </Text>
                </Stack>
            </Paper>

            {/* Status Management */}
            <Paper withBorder radius="md" p="lg">
                <Title order={4} mb="md">
                    Manage Contact Status
                </Title>

                <Stack gap="md">
                    <Select
                        label="Contact Status"
                        description="Update the current status of this submission."
                        data={statusOptions}
                        value={status}
                        onChange={setStatus}
                        allowDeselect={false}
                    />

                    <Button
                        color="brand"
                        leftSection={<IconCheck size={16} />}
                        onClick={handleStatusUpdate}
                        loading={updating}
                        disabled={status === contact.status}
                        w="fit-content"
                    >
                        Update Status
                    </Button>
                </Stack>
            </Paper>

            {/* Delete Confirmation */}
            <Modal
                opened={deleteOpened}
                onClose={deleteModal.close}
                title="Delete Contact"
                centered
            >
                <Stack gap="md">
                    <Text size="sm">
                        Are you sure you want to delete this contact
                        submission? This action cannot be undone.
                    </Text>

                    <Group justify="flex-end">
                        <Button
                            variant="default"
                            onClick={deleteModal.close}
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
        </Stack>
    );
};

export default ViewContact;
