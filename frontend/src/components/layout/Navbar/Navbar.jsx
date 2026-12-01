

import React from "react";
import { NavLink } from "react-router-dom";
import {
    Anchor,
    Box,
    Burger,
    Button,
    Container,
    Drawer,
    Group,
    Stack,
    Text,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconBuildingCommunity, IconArrowUpRight } from "@tabler/icons-react";

import classes from "./Navbar.module.css";

const navLinks = [
    { label: "Home", path: "/" },
    { label: "Gurudwaras", path: "/gurudwaras" },
    { label: "Sikh Gurus", path: "/gurus" },
    { label: "Articles & News", path: "/posts" },
    { label: "Gallery", path: "/gallery" },
    { label: "About Us", path: "/about" },
];

const Navbar = () => {
    const [opened, { toggle, close }] = useDisclosure(false);

    const renderLinks = (mobile = false) =>
        navLinks.map((item) => (
            <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={mobile ? close : undefined}
                className={({ isActive }) =>
                    `${classes.navLink} ${isActive ? classes.active : ""} ${mobile ? classes.mobileLink : ""
                    }`
                }
            >
                {item.label}
            </NavLink>
        ));

    return (
        <>
            <Box component="header" className={classes.header}>
                <Container size="xl" className={classes.container}>
                    <Group justify="space-between" h="100%" wrap="nowrap">
                        {/* Logo */}
                        <Anchor
                            component={NavLink}
                            to="/"
                            className={classes.logo}
                            underline="never"
                        >
                            <Group gap={10} wrap="nowrap">
                                <Box className={classes.logoIcon}>
                                    <IconBuildingCommunity size={27} stroke={1.8} />
                                </Box>

                                <Box>
                                    <Text className={classes.logoName}>
                                        SikhDwaar
                                    </Text>
                                    <Text className={classes.logoTagline}>
                                        Explore Sikh Heritage
                                    </Text>
                                </Box>
                            </Group>
                        </Anchor>

                        {/* Desktop Navigation */}
                        <Group
                            gap={25}
                            className={classes.desktopNavigation}
                            wrap="nowrap"
                        >
                            {renderLinks()}
                        </Group>

                        {/* Contact Button */}
                        <Button
                            component={NavLink}
                            to="/contact"
                            rightSection={<IconArrowUpRight size={17} />}
                            className={classes.contactButton}
                            visibleFrom="md"
                        >
                            Contact Us
                        </Button>

                        {/* Mobile Menu */}
                        <Burger
                            opened={opened}
                            onClick={toggle}
                            hiddenFrom="md"
                            size="sm"
                            aria-label="Toggle navigation"
                            color="#E06538"
                        />
                    </Group>
                </Container>
            </Box>

            {/* Mobile Drawer */}
            <Drawer
                opened={opened}
                onClose={close}
                position="right"
                size="85%"
                title={
                    <Group gap={8}>
                        <IconBuildingCommunity color="#E06538" size={24} />
                        <Text fw={700} size="lg">
                            SikhDwaar
                        </Text>
                    </Group>
                }
                padding="lg"
                overlayProps={{ backgroundOpacity: 0.45, blur: 2 }}
            >
                <Stack gap={5} mt="md">
                    {renderLinks(true)}

                    <Button
                        component={NavLink}
                        to="/contact"
                        onClick={close}
                        fullWidth
                        mt="lg"
                        className={classes.contactButton}
                    >
                        Contact Us
                    </Button>
                </Stack>

                <Text size="xs" c="dimmed" mt="xl" ta="center">
                    Explore Sikh Heritage & History
                </Text>
            </Drawer>
        </>
    );
};

export default Navbar;
