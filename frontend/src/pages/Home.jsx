
import React from "react";
import { Link } from "react-router-dom";
import {
    Badge,
    Box,
    Button,
    Container,
    Group,
    SimpleGrid,
    Stack,
    Text,
    Title,
} from "@mantine/core";
import {
    IconArrowUpRight,
    IconBook2,
    IconBuildingCommunity,
    IconHeartHandshake,
    IconMapPin,
    IconSparkles,
} from "@tabler/icons-react";
import classes from "./Home.module.css";

import FeaturedGurudwaras from "../components/sections/FeaturedGurudwaras/FeaturedGurudwaras";
import FeaturedGurus from "../components/sections/FeaturedGurus/FeaturedGurus";
import LatestPosts from "../components/sections/LatestPosts/LatestPosts";
import GalleryPreview from "../components/sections/GalleryPreview/GalleryPreview";
import AboutPreview from "../components/sections/AboutPreview/AboutPreview";
import CommunityCTA from "../components/sections/CommunityCTA/CommunityCTA";

const Home = () => {
    return (
        <Box component="main">
            <Box component="section" className={classes.hero}>
                <Container size="xl">
                    <SimpleGrid
                        cols={{ base: 1, md: 2 }}
                        spacing={{ base: 45, md: 65 }}
                        verticalSpacing={40}
                        className={classes.heroGrid}
                    >
                        {/* Hero Content */}
                        <Stack gap="xl" className={classes.heroContent}>
                            <Badge
                                className={classes.eyebrow}
                                leftSection={<IconSparkles size={15} />}
                            >
                                EXPLORE SIKH HERITAGE
                            </Badge>

                            <Stack gap="md">
                                <Title order={1} className={classes.heroTitle}>
                                    Discover the
                                    <br />
                                    <span className={classes.accentText}>
                                        Spirit of Sikh
                                    </span>
                                    <br />
                                    Heritage
                                </Title>

                                <Text className={classes.heroDescription}>
                                    Explore the sacred Gurudwaras, learn about
                                    the lives of the Sikh Gurus, and discover
                                    the timeless teachings, history and values
                                    that continue to inspire generations.
                                </Text>
                            </Stack>

                            <Group gap="md" className={classes.heroActions}>
                                <Button
                                    component={Link}
                                    to="/gurudwaras"
                                    size="lg"
                                    rightSection={<IconArrowUpRight size={19} />}
                                    className={classes.primaryButton}
                                >
                                    Explore Gurudwaras
                                </Button>

                                <Button
                                    component={Link}
                                    to="/about"
                                    size="lg"
                                    variant="outline"
                                    className={classes.secondaryButton}
                                >
                                    Discover Our Story
                                </Button>
                            </Group>

                            <Box className={classes.values}>
                                <Group gap="xl" wrap="wrap">
                                    <Group gap={9} wrap="nowrap">
                                        <Box className={classes.valueIcon}>
                                            <IconBook2 size={21} />
                                        </Box>
                                        <Text className={classes.valueText}>
                                            Rich Heritage
                                        </Text>
                                    </Group>

                                    <Group gap={9} wrap="nowrap">
                                        <Box className={classes.valueIcon}>
                                            <IconHeartHandshake size={21} />
                                        </Box>
                                        <Text className={classes.valueText}>
                                            Spirit of Seva
                                        </Text>
                                    </Group>

                                    <Group gap={9} wrap="nowrap">
                                        <Box className={classes.valueIcon}>
                                            <IconBuildingCommunity size={21} />
                                        </Box>
                                        <Text className={classes.valueText}>
                                            One Community
                                        </Text>
                                    </Group>
                                </Group>
                            </Box>
                        </Stack>

                        {/* Hero Image */}
                        <Box className={classes.heroVisual}>
                            <Box className={classes.imageFrame}>
                                <img
                                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Golden_Temple_reflecting_in_the_Sarovar%2C_Amritsar.jpg/1280px-Golden_Temple_reflecting_in_the_Sarovar%2C_Amritsar.jpg"
                                    alt="Golden Temple, Harmandir Sahib, reflected in the Amrit Sarovar"
                                    className={classes.heroImage}
                                />

                                <Box className={classes.imageGradient} />

                                <Box className={classes.imageCaption}>
                                    <Text className={classes.captionLabel}>
                                        A SACRED PLACE
                                    </Text>
                                    <Title order={3} className={classes.captionTitle}>
                                        Sri Harmandir Sahib
                                    </Title>
                                    <Group gap={6}>
                                        <IconMapPin size={15} />
                                        <Text className={classes.captionLocation}>
                                            Amritsar, Punjab, India
                                        </Text>
                                    </Group>
                                </Box>
                            </Box>

                            <Box className={classes.floatingCard}>
                                <Box className={classes.floatingIcon}>
                                    <IconHeartHandshake size={25} />
                                </Box>
                                <Box>
                                    <Text className={classes.floatingTitle}>
                                        The Spirit of Seva
                                    </Text>
                                    <Text className={classes.floatingText}>
                                        Equality, kindness and selfless service
                                    </Text>
                                </Box>
                            </Box>

                            
                        </Box>
                    </SimpleGrid>
                </Container>
            </Box>
            <FeaturedGurudwaras />
            <FeaturedGurus />
            <LatestPosts />
            <GalleryPreview />
            <AboutPreview />
            <CommunityCTA />
        </Box>
    );
};

export default Home;
