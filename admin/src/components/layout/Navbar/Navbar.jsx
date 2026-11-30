
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    AppShell,
    Avatar,
    Badge,
    Burger,
    Group,
    Menu,
    Text,
    UnstyledButton,
} from "@mantine/core";

import {
    IconChevronDown,
    IconLogout,
    IconUserCircle,
} from "@tabler/icons-react";

import useAuth from "../../../hooks/useAuth";

function Navbar({ opened, onToggle, toggle, onBurgerClick }) {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [loggingOut, setLoggingOut] = useState(false);

    const handleToggle = onToggle || toggle || onBurgerClick;

    const displayName =
        user?.fullName || user?.username || "Administrator";

    const initial = displayName.charAt(0).toUpperCase();

    const roleName = user?.role
        ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
        : "Admin";

    const handleLogout = async () => {
        if (loggingOut) return;

        setLoggingOut(true);

        try {
            await logout();
        } catch (error) {
            console.error("Logout failed:", error);
        } finally {
            setLoggingOut(false);
            navigate("/login", { replace: true });
        }
    };

    return (
        <AppShell.Header px="md">
            <Group h="100%" justify="space-between">
                <Group gap="md">
                    <Burger
                        opened={Boolean(opened)}
                        onClick={handleToggle}
                        hiddenFrom="sm"
                        size="sm"
                    />

                    <Text fw={700} size="lg" c="#1e293b">
                        SikhDwaar
                    </Text>

                    <Badge
                        color="brand"
                        variant="light"
                        size="sm"
                        visibleFrom="sm"
                    >
                        Admin Panel
                    </Badge>
                </Group>

                <Menu
                    shadow="md"
                    width={250}
                    position="bottom-end"
                    withArrow
                >
                    <Menu.Target>
                        <UnstyledButton>
                            <Group gap={10}>
                                <Avatar
                                    src={user?.avatar || null}
                                    alt={displayName}
                                    color="brand"
                                    radius="xl"
                                    size={40}
                                >
                                    {initial}
                                </Avatar>

                                <div style={{ display: "none" }}>
                                    <Text size="sm" fw={600}>
                                        {displayName}
                                    </Text>
                                    <Text size="xs" c="dimmed">
                                        {roleName}
                                    </Text>
                                </div>

                                <Text
                                    size="sm"
                                    fw={600}
                                    visibleFrom="sm"
                                >
                                    {displayName}
                                </Text>

                                <IconChevronDown
                                    size={15}
                                    color="#64748b"
                                />
                            </Group>
                        </UnstyledButton>
                    </Menu.Target>

                    <Menu.Dropdown>
                        <Menu.Label>
                            <Text size="sm" fw={600} c="dark">
                                {displayName}
                            </Text>
                            <Text size="xs" c="dimmed">
                                {user?.email || ""}
                            </Text>
                        </Menu.Label>

                        <Menu.Divider />

                        <Menu.Item
                            leftSection={<IconUserCircle size={17} />}
                            onClick={() => navigate("/profile")}
                        >
                            My Profile
                        </Menu.Item>

                        <Menu.Divider />

                        <Menu.Item
                            color="red"
                            leftSection={<IconLogout size={17} />}
                            onClick={handleLogout}
                            disabled={loggingOut}
                        >
                            {loggingOut ? "Signing out..." : "Logout"}
                        </Menu.Item>
                    </Menu.Dropdown>
                </Menu>
            </Group>
        </AppShell.Header>
    );
}

export default Navbar;
