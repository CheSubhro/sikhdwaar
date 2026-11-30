
import {
    AppShell,
    Box,
    Group,
    NavLink,
    ScrollArea,
    Stack,
    Text,
    ThemeIcon,
} from "@mantine/core";

import {
    IconLayoutDashboard,
    IconBuildingCommunity,
    IconUsers,
    IconArticle,
    IconPhoto,
    IconMail,
    IconUserShield,
    IconSettings,
    IconBook,
} from "@tabler/icons-react";

import { useLocation, useNavigate } from "react-router-dom";

const navigation = [
    {
        label: "MAIN MENU",
        items: [
            {
                label: "Dashboard",
                path: "/dashboard",
                icon: IconLayoutDashboard,
            },
        ],
    },
    {
        label: "CONTENT MANAGEMENT",
        items: [
            {
                label: "Gurudwara Management",
                path: "/gurudwaras",
                icon: IconBuildingCommunity,
            },
            {
                label: "Guru Management",
                path: "/gurus",
                icon: IconUsers,
            },
            {
                label: "Posts Management",
                path: "/posts",
                icon: IconArticle,
            },
            {
                label: "Gallery Management",
                path: "/gallery",
                icon: IconPhoto,
            },
        ],
    },
    {
        label: "ADMINISTRATION",
        items: [
            {
                label: "Contact Management",
                path: "/contacts",
                icon: IconMail,
            },
            {
                label: "Admin Management",
                path: "/admins",
                icon: IconUserShield,
            },
            {
                label: "Website Settings",
                path: "/settings",
                icon: IconSettings,
            },
        ],
    },
];

function Sidebar({ onClose }) {
    const location = useLocation();
    const navigate = useNavigate();

    const isActive = (path) => {
        if (path === "/dashboard") {
            return location.pathname === "/" || location.pathname === path;
        }

        return (
            location.pathname === path ||
            location.pathname.startsWith(`${path}/`)
        );
    };

    const handleNavigation = (path) => {
        navigate(path);
        onClose?.();
    };

    return (
        <AppShell.Navbar
            p="md"
            style={{
                backgroundColor: "#ffffff",
                borderRight: "1px solid #eaecf0",
            }}
        >
            <Stack h="100%" gap="md">
                {/* Brand */}
                <Group gap="sm" px="xs" py="xs">
                    <ThemeIcon
                        size={42}
                        radius="md"
                        color="brand"
                    >
                        <IconBook size={25} />
                    </ThemeIcon>

                    <Box>
                        <Text
                            fw={800}
                            size="lg"
                            c="dark.8"
                            style={{ fontFamily: "Geom, sans-serif" }}
                        >
                            SikhDwaar
                        </Text>

                        <Text size="xs" c="dimmed">
                            Administration
                        </Text>
                    </Box>
                </Group>

                <Box
                    h={1}
                    style={{ backgroundColor: "#f1f3f5" }}
                />

                {/* Navigation */}
                <ScrollArea
                    scrollbarSize={5}
                    type="auto"
                    flex={1}
                >
                    <Stack gap="lg">
                        {navigation.map((section) => (
                            <Box key={section.label}>
                                <Text
                                    size="xs"
                                    fw={700}
                                    c="dimmed"
                                    px="xs"
                                    mb="xs"
                                    style={{
                                        letterSpacing: "0.7px",
                                    }}
                                >
                                    {section.label}
                                </Text>

                                <Stack gap={4}>
                                    {section.items.map((item) => {
                                        const Icon = item.icon;
                                        const active = isActive(item.path);

                                        return (
                                            <NavLink
                                                key={item.path}
                                                label={item.label}
                                                leftSection={
                                                    <Icon size={19} stroke={1.8} />
                                                }
                                                active={active}
                                                onClick={() =>
                                                    handleNavigation(item.path)
                                                }
                                                variant="light"
                                                color="brand"
                                                styles={{
                                                    root: {
                                                        borderRadius: 8,
                                                        fontFamily: "Geom, sans-serif",
                                                        fontWeight: active ? 700 : 500,
                                                        color: active
                                                            ? "#e06538"
                                                            : "#475467",
                                                        transition: "all 180ms ease",
                                                    },
                                                    label: {
                                                        fontSize: 13,
                                                    },
                                                    section: {
                                                        color: active
                                                            ? "#e06538"
                                                            : "#667085",
                                                    },
                                                }}
                                            />
                                        );
                                    })}
                                </Stack>
                            </Box>
                        ))}
                    </Stack>
                </ScrollArea>

                {/* Sidebar Footer */}
                <Box
                    p="sm"
                    style={{
                        backgroundColor: "#fff5f1",
                        borderRadius: 10,
                    }}
                >
                    <Text
                        size="xs"
                        fw={700}
                        c="brand.7"
                    >
                        SikhDwaar Admin
                    </Text>

                    <Text size="xs" c="dimmed" mt={4}>
                        Manage your Sikh heritage portal.
                    </Text>
                </Box>
            </Stack>
        </AppShell.Navbar>
    );
}

export default Sidebar;
