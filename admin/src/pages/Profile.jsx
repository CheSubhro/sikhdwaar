
import {
    Avatar,
    Badge,
    Container,
    Divider,
    Grid,
    Group,
    Paper,
    Stack,
    Text,
    Title,
} from "@mantine/core";

import {
    IconCalendar,
    IconMail,
    IconShieldCheck,
    IconUser,
} from "@tabler/icons-react";

import useAuthStore from "../store/authSlice";

function Profile() {
    const user = useAuthStore((state) => state.user);

    const displayName =
        user?.fullName || user?.username || "Administrator";

    const formatDate = (date) => {
        if (!date) return "Not available";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };

    return (
        <Container size="lg" p={0}>
            <Stack gap="lg">
                <Stack gap={5}>
                    <Title order={2}>My Profile</Title>
                    <Text size="sm" c="dimmed">
                        View your SikhDwaar administrator account details.
                    </Text>
                </Stack>

                <Paper withBorder radius="lg" p={{ base: "lg", sm: 30 }}>
                    <Group align="center" gap="lg">
                        <Avatar
                            src={user?.avatar || null}
                            alt={displayName}
                            color="brand"
                            size={90}
                            radius="xl"
                        >
                            {displayName.charAt(0).toUpperCase()}
                        </Avatar>

                        <Stack gap={5}>
                            <Title order={3}>{displayName}</Title>

                            <Text size="sm" c="dimmed">
                                @{user?.username || "admin"}
                            </Text>

                            <Group gap="xs">
                                <Badge color="brand" variant="light">
                                    {user?.role || "Admin"}
                                </Badge>

                                <Badge
                                    color={user?.isActive ? "green" : "red"}
                                    variant="light"
                                >
                                    {user?.isActive ? "Active" : "Inactive"}
                                </Badge>
                            </Group>
                        </Stack>
                    </Group>

                    <Divider my="xl" />

                    <Title order={5} mb="md">
                        Account Information
                    </Title>

                    <Grid>
                        <Grid.Col span={{ base: 12, sm: 6 }}>
                            <Group align="flex-start" gap="sm">
                                <IconUser size={20} color="#64748b" />
                                <Stack gap={3}>
                                    <Text size="xs" c="dimmed" fw={600}>
                                        FULL NAME
                                    </Text>
                                    <Text size="sm" fw={500}>
                                        {user?.fullName || "Not available"}
                                    </Text>
                                </Stack>
                            </Group>
                        </Grid.Col>

                        <Grid.Col span={{ base: 12, sm: 6 }}>
                            <Group align="flex-start" gap="sm">
                                <IconMail size={20} color="#64748b" />
                                <Stack gap={3}>
                                    <Text size="xs" c="dimmed" fw={600}>
                                        EMAIL ADDRESS
                                    </Text>
                                    <Text size="sm" fw={500}>
                                        {user?.email || "Not available"}
                                    </Text>
                                </Stack>
                            </Group>
                        </Grid.Col>

                        <Grid.Col span={{ base: 12, sm: 6 }}>
                            <Group align="flex-start" gap="sm">
                                <IconShieldCheck size={20} color="#64748b" />
                                <Stack gap={3}>
                                    <Text size="xs" c="dimmed" fw={600}>
                                        ADMIN ROLE
                                    </Text>
                                    <Text size="sm" fw={500}>
                                        {user?.role || "Not available"}
                                    </Text>
                                </Stack>
                            </Group>
                        </Grid.Col>

                        <Grid.Col span={{ base: 12, sm: 6 }}>
                            <Group align="flex-start" gap="sm">
                                <IconCalendar size={20} color="#64748b" />
                                <Stack gap={3}>
                                    <Text size="xs" c="dimmed" fw={600}>
                                        ACCOUNT CREATED
                                    </Text>
                                    <Text size="sm" fw={500}>
                                        {formatDate(user?.createdAt)}
                                    </Text>
                                </Stack>
                            </Group>
                        </Grid.Col>
                    </Grid>
                </Paper>
            </Stack>
        </Container>
    );
}

export default Profile;
