
import React from "react";
import {
    Box,
    Button,
    Container,
    Group,
    Stack,
    Text,
    ThemeIcon,
    Title,
} from "@mantine/core";
import {
    IconArrowLeft,
    IconBuildingMosque,
    IconHome,
    IconSearch,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";
import classes from "./NotFound.module.css";

const NotFound = () => {
    return (
        <Box className={classes.page}>
            <Container size="lg" className={classes.container}>
                <Stack align="center" gap="lg">
                    <ThemeIcon
                        className={classes.icon}
                        size={100}
                        radius="50%"
                    >
                        <IconBuildingMosque size={52} stroke={1.3} />
                    </ThemeIcon>

                    <Text className={classes.errorCode}>404</Text>

                    <Title order={1} className={classes.title}>
                        Page Not Found
                    </Title>

                    <Text className={classes.description}>
                        The page you are looking for may have been moved,
                        removed or is temporarily unavailable.
                    </Text>

                    <Text className={classes.subDescription}>
                        Don't worry! Let's help you find your way back to
                        SikhDwaar.
                    </Text>

                    <Group justify="center" mt="md">
                        <Button
                            component={Link}
                            to="/"
                            size="lg"
                            className={classes.primaryButton}
                            leftSection={<IconHome size={18} />}
                        >
                            Back to Home
                        </Button>

                        <Button
                            component={Link}
                            to="/gurudwaras"
                            size="lg"
                            variant="outline"
                            className={classes.outlineButton}
                            leftSection={<IconSearch size={18} />}
                        >
                            Explore Gurudwaras
                        </Button>
                    </Group>

                    <Button
                        component={Link}
                        to="/"
                        variant="subtle"
                        className={classes.backLink}
                        leftSection={<IconArrowLeft size={16} />}
                    >
                        Return to Homepage
                    </Button>
                </Stack>

                <Box className={classes.footerText}>
                    <Text>
                        SikhDwaar — Discover. Learn. Connect.
                    </Text>
                </Box>
            </Container>
        </Box>
    );
};

export default NotFound;
