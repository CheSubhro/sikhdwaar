
import React from "react";
import {
    Badge,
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
    IconHeartHandshake,
    IconBook2,
    IconUsersGroup,
    IconScale,
    IconBuildingCommunity,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";
import classes from "./AboutPreview.module.css";

const values = [
    {
        icon: IconHeartHandshake,
        title: "Spirit of Seva",
        description:
            "Encouraging selfless service, compassion and kindness towards everyone.",
    },
    {
        icon: IconScale,
        title: "Equality for All",
        description:
            "Promoting equality, dignity and respect beyond every boundary.",
    },
    {
        icon: IconBook2,
        title: "Preserving Heritage",
        description:
            "Sharing Sikh history, teachings and traditions with future generations.",
    },
    {
        icon: IconUsersGroup,
        title: "One Community",
        description:
            "Connecting people through shared values, knowledge and experiences.",
    },
];

const AboutPreview = () => {
    return (
        <Box component="section" className={classes.section}>
            <Container size="xl">
                <SimpleGrid
                    cols={{ base: 1, md: 2 }}
                    spacing={{ base: 40, md: 65 }}
                    verticalSpacing={35}
                >
                    <Stack className={classes.content} gap="lg">
                        <Badge className={classes.eyebrow}>
                            ABOUT SIKHDWAAR
                        </Badge>

                        <Title order={2} className={classes.heading}>
                            Connecting People Through
                            <span> Sikh Heritage & Values</span>
                        </Title>

                        <Text className={classes.description}>
                            SikhDwaar is a platform dedicated to exploring
                            Sikh heritage, discovering Gurudwaras, learning
                            about the Sikh Gurus and connecting with the
                            community.
                        </Text>

                        <Text className={classes.description}>
                            Our aim is to make authentic information about
                            Sikh history, teachings, sacred places and
                            traditions accessible to everyone.
                        </Text>

                        <Box className={classes.missionBox}>
                            <Box className={classes.missionIcon}>
                                <IconBuildingCommunity size={25} />
                            </Box>

                            <Box>
                                <Text className={classes.missionTitle}>
                                    Our Mission
                                </Text>
                                <Text className={classes.missionText}>
                                    To preserve, share and celebrate Sikh
                                    heritage while inspiring future
                                    generations through knowledge, service
                                    and unity.
                                </Text>
                            </Box>
                        </Box>

                        <Button
                            component={Link}
                            to="/about"
                            rightSection={<IconArrowRight size={18} />}
                            className={classes.aboutButton}
                        >
                            Discover Our Story
                        </Button>
                    </Stack>

                    <Box className={classes.valuesArea}>
                        <Box className={classes.valuesHeader}>
                            <Text className={classes.valuesEyebrow}>
                                WHAT WE STAND FOR
                            </Text>
                            <Title order={3} className={classes.valuesTitle}>
                                Our Core Values
                            </Title>
                            <Text className={classes.valuesDescription}>
                                The principles that guide everything we do.
                            </Text>
                        </Box>

                        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                            {values.map((value) => {
                                const ValueIcon = value.icon;

                                return (
                                    <Box
                                        key={value.title}
                                        className={classes.valueCard}
                                    >
                                        <Box className={classes.valueIcon}>
                                            <ValueIcon size={24} stroke={1.8} />
                                        </Box>

                                        <Title
                                            order={4}
                                            className={classes.valueTitle}
                                        >
                                            {value.title}
                                        </Title>

                                        <Text className={classes.valueText}>
                                            {value.description}
                                        </Text>
                                    </Box>
                                );
                            })}
                        </SimpleGrid>
                    </Box>
                </SimpleGrid>
            </Container>
        </Box>
    );
};

export default AboutPreview;
