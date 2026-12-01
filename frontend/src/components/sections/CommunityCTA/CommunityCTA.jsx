
import React from "react";
import {
    Box,
    Button,
    Container,
    SimpleGrid,
    Stack,
    Text,
    Title,
} from "@mantine/core";
import {
    IconArrowRight,
    IconBook2,
    IconBuildingMosque,
    IconUsersGroup,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";
import classes from "./CommunityCTA.module.css";

const actions = [
    {
        icon: IconBuildingMosque,
        title: "Discover Gurudwaras",
        description:
            "Explore sacred Sikh places and learn about their history.",
        link: "/gurudwaras",
        label: "Explore Places",
    },
    {
        icon: IconBook2,
        title: "Learn Sikh Heritage",
        description:
            "Discover the lives, teachings and legacy of Sikh Gurus.",
        link: "/gurus",
        label: "Start Exploring",
    },
    {
        icon: IconUsersGroup,
        title: "Stay Connected",
        description:
            "Explore stories, events and moments from the Sikh community.",
        link: "/posts",
        label: "Explore Stories",
    },
];

const CommunityCTA = () => {
    return (
        <Box component="section" className={classes.section}>
            <Container size="xl">
                <Box className={classes.ctaBanner}>
                    <Box className={classes.decorCircleOne} />
                    <Box className={classes.decorCircleTwo} />

                    <Stack className={classes.bannerContent} gap="md">
                        <Text className={classes.eyebrow}>
                            ONE COMMUNITY · ONE HERITAGE
                        </Text>

                        <Title order={2} className={classes.heading}>
                            Be a Part of the Sikh Heritage Journey
                        </Title>

                        <Text className={classes.bannerDescription}>
                            Discover our roots, celebrate our traditions and
                            connect with a community united by faith, service
                            and shared values.
                        </Text>

                        <GroupButtons />
                    </Stack>
                </Box>

                <Box className={classes.actionsSection}>
                    <Stack gap={8} className={classes.sectionHeading}>
                        <Title order={3} className={classes.subHeading}>
                            Explore SikhDwaar
                        </Title>
                        <Text className={classes.subDescription}>
                            Start your journey through our heritage and
                            community resources.
                        </Text>
                    </Stack>

                    <SimpleGrid
                        cols={{ base: 1, sm: 2, md: 3 }}
                        spacing="lg"
                    >
                        {actions.map((action) => {
                            const ActionIcon = action.icon;

                            return (
                                <Box
                                    key={action.title}
                                    className={classes.actionCard}
                                >
                                    <Box className={classes.actionIcon}>
                                        <ActionIcon size={25} stroke={1.8} />
                                    </Box>

                                    <Title
                                        order={4}
                                        className={classes.actionTitle}
                                    >
                                        {action.title}
                                    </Title>

                                    <Text className={classes.actionDescription}>
                                        {action.description}
                                    </Text>

                                    <Button
                                        component={Link}
                                        to={action.link}
                                        variant="subtle"
                                        rightSection={<IconArrowRight size={16} />}
                                        className={classes.actionButton}
                                    >
                                        {action.label}
                                    </Button>
                                </Box>
                            );
                        })}
                    </SimpleGrid>
                </Box>
            </Container>
        </Box>
    );
};

const GroupButtons = () => (
    <Box className={classes.bannerButtons}>
        <Button
            component={Link}
            to="/gurudwaras"
            rightSection={<IconArrowRight size={17} />}
            className={classes.primaryButton}
        >
            Explore Gurudwaras
        </Button>

        <Button
            component={Link}
            to="/about"
            variant="outline"
            className={classes.secondaryButton}
        >
            About SikhDwaar
        </Button>
    </Box>
);

export default CommunityCTA;
