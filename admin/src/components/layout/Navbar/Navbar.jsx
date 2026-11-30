

import {
    ActionIcon,
    AppShell,
    Avatar,
    Group,
    Menu,
    Text,
    Burger,
    Divider,
} from "@mantine/core";

import {
    IconBell,
    IconChevronDown,
    IconLogout,
    IconUser,
} from "@tabler/icons-react";

function Navbar({ opened, onToggle, onLogout }) {
    return (
        <AppShell.Header
            px="lg"
            style={{
                backgroundColor: "#ffffff",
                borderBottom: "1px solid #eaecf0",
            }}
        >
            <Group h="100%" justify="space-between">
                <Group gap="md">
                    <Burger
                        opened={opened}
                        onClick={onToggle}
                        hiddenFrom="sm"
                        size="sm"
                        color="#475467"
                    />

                    <Text
                        fw={700}
                        size="lg"
                        c="dark.8"
                        style={{ fontFamily: "Geom, sans-serif" }}
                    >
                        Admin Dashboard
                    </Text>
                </Group>

                <Group gap="md">
                    <ActionIcon
                        variant="subtle"
                        color="gray"
                        size="lg"
                        radius="md"
                        aria-label="Notifications"
                    >
                        <IconBell size={21} stroke={1.8} />
                    </ActionIcon>

                    <Divider orientation="vertical" />

                    <Menu
                        shadow="md"
                        width={210}
                        position="bottom-end"
                        withArrow
                    >
                        <Menu.Target>
                            <Group
                                gap={8}
                                style={{ cursor: "pointer" }}
                            >
                                <Avatar
                                    color="brand"
                                    radius="xl"
                                    size={36}
                                >
                                    A
                                </Avatar>

                                <div>
                                    <Text
                                        size="sm"
                                        fw={700}
                                        lh={1.3}
                                    >
                                        Administrator
                                    </Text>

                                    <Text
                                        size="xs"
                                        c="dimmed"
                                    >
                                        Super Admin
                                    </Text>
                                </div>

                                <IconChevronDown
                                    size={15}
                                    color="#667085"
                                />
                            </Group>
                        </Menu.Target>

                        <Menu.Dropdown>
                            <Menu.Label>Account</Menu.Label>

                            <Menu.Item
                                leftSection={<IconUser size={16} />}
                                disabled
                            >
                                My Profile
                            </Menu.Item>

                            {onLogout && (
                                <>
                                    <Menu.Divider />

                                    <Menu.Item
                                        color="red"
                                        leftSection={<IconLogout size={16} />}
                                        onClick={onLogout}
                                    >
                                        Logout
                                    </Menu.Item>
                                </>
                            )}
                        </Menu.Dropdown>
                    </Menu>
                </Group>
            </Group>
        </AppShell.Header>
    );
}

export default Navbar;
