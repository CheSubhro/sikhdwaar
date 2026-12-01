
import React from "react";
import {
    Anchor,
    Box,
    Button,
    Container,
    Divider,
    Group,
    Paper,
    SimpleGrid,
    Stack,
    Text,
    ThemeIcon,
    Title,
} from "@mantine/core";
import {
    IconArrowRight,
    IconBook,
    IconBuildingMosque,
    IconHeartHandshake,
    IconHistory,
    IconPhoto,
    IconCompass,
    IconUsers,
    IconWorld,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";
import classes from "./About.module.css";

const values = [
    {
        icon: IconHeartHandshake,
        title: "Seva & Compassion",
        description:
            "Celebrating the spirit of selfless service, kindness and compassion that lies at the heart of Sikhism.",
    },
    {
        icon: IconUsers,
        title: "Equality & Unity",
        description:
            "Sharing the message of equality, brotherhood and respect for every individual, regardless of background.",
    },
    {
        icon: IconBook,
        title: "Knowledge & Learning",
        description:
            "Making Sikh history, teachings and heritage accessible to everyone through meaningful information.",
    },
    {
        icon: IconWorld,
        title: "Cultural Preservation",
        description:
            "Helping preserve and share the rich traditions, history and cultural heritage of the Sikh community.",
    },
];

const exploreItems = [
    {
        icon: IconBuildingMosque,
        title: "Gurudwaras",
        description:
            "Discover historical and significant Gurudwaras, their history, locations and religious importance.",
        link: "/gurudwaras",
    },
    {
        icon: IconUsers,
        title: "Sikh Gurus",
        description:
            "Learn about the lives, teachings, contributions and legacy of the ten Sikh Gurus.",
        link: "/gurus",
    },
    {
        icon: IconHistory,
        title: "Articles & News",
        description:
            "Explore informative articles, historical stories and updates related to Sikh heritage.",
        link: "/posts",
    },
    {
        icon: IconPhoto,
        title: "Photo Gallery",
        description:
            "Experience Sikh heritage, sacred places and cultural moments through photographs.",
        link: "/gallery",
    },
];

const About = () => {
    return (
        <Box className={classes.page}>
            {/* Hero Banner */}
            <section className={classes.hero}>
                <div className={classes.heroPattern} />

                <Container size="xl" className={classes.heroContainer}>
                    <Stack gap="md" className={classes.heroContent}>
                        <Group gap={8} className={classes.breadcrumb}>
                            <Anchor component={Link} to="/" className={classes.breadcrumbLink}>
                                Home
                            </Anchor>
                            <Text>/</Text>
                            <Text>About Us</Text>
                        </Group>

                        <Group className={classes.heroBadge} gap={8}>
                            <IconCompass size={16} />
                            <Text>Discover Our Story</Text>
                        </Group>

                        <Title className={classes.heroTitle}>
                            About <span>SikhDwaar</span>
                        </Title>

                        <Text className={classes.heroDescription}>
                            A journey through Sikh history, spirituality, culture
                            and heritage — connecting people with the timeless
                            teachings and traditions of Sikhism.
                        </Text>
                    </Stack>
                </Container>
            </section>

            {/* Introduction */}
            <section className={classes.section}>
                <Container size="xl">
                    <SimpleGrid cols={{ base: 1, md: 2 }} spacing={{ base: 35, md: 65 }}>
                        <Stack gap="lg">
                            <Text className={classes.eyebrow}>WHO WE ARE</Text>

                            <Title order={2} className={classes.sectionTitle}>
                                Discover the Rich Heritage of Sikhism
                            </Title>

                            <Text className={classes.bodyText}>
                                SikhDwaar is a digital platform dedicated to
                                exploring and sharing the rich heritage,
                                history and spiritual traditions of Sikhism.
                            </Text>

                            <Text className={classes.bodyText}>
                                From the sacred Gurudwaras and the lives of the
                                Sikh Gurus to historical events, teachings and
                                cultural traditions, our goal is to bring
                                meaningful information together in one place.
                            </Text>

                            <Text className={classes.bodyText}>
                                We believe that understanding heritage helps
                                connect generations. Through accessible
                                information and visual storytelling, SikhDwaar
                                aims to encourage learning, awareness and
                                appreciation of Sikh values.
                            </Text>
                        </Stack>

                        <Box className={classes.introVisual}>
                            <Box className={classes.visualCircle}>
                                <IconBuildingMosque size={100} stroke={1.15} />
                            </Box>
                            <Box className={classes.visualCaption}>
                                <Text className={classes.visualCaptionTitle}>
                                    Heritage. Faith. Humanity.
                                </Text>
                                <Text className={classes.visualCaptionText}>
                                    Preserving stories, sharing knowledge and
                                    celebrating timeless values.
                                </Text>
                            </Box>
                        </Box>
                    </SimpleGrid>
                </Container>
            </section>

            {/* Mission and Vision */}
            <section className={classes.missionSection}>
                <Container size="xl">
                    <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl">
                        <Paper className={classes.missionCard}>
                            <ThemeIcon className={classes.cardIcon} size={55} radius="xl">
                                <IconCompass size={28} />
                            </ThemeIcon>
                            <Text className={classes.cardEyebrow}>OUR MISSION</Text>
                            <Title order={3} className={classes.cardTitle}>
                                Making Sikh Heritage Accessible
                            </Title>
                            <Text className={classes.cardDescription}>
                                To share reliable and meaningful information
                                about Sikh history, Gurudwaras, Sikh Gurus and
                                cultural traditions, making this heritage
                                easier to discover and understand.
                            </Text>
                        </Paper>

                        <Paper className={classes.visionCard}>
                            <ThemeIcon className={classes.visionIcon} size={55} radius="xl">
                                <IconWorld size={28} />
                            </ThemeIcon>
                            <Text className={classes.cardEyebrow}>OUR VISION</Text>
                            <Title order={3} className={classes.cardTitle}>
                                Connecting People Through Heritage
                            </Title>
                            <Text className={classes.cardDescription}>
                                To create an accessible digital destination
                                where people from different generations and
                                backgrounds can explore, learn and appreciate
                                the timeless heritage and values of Sikhism.
                            </Text>
                        </Paper>
                    </SimpleGrid>
                </Container>
            </section>

            {/* Core Values */}
            <section className={classes.section}>
                <Container size="xl">
                    <Stack align="center" gap="sm" className={classes.sectionHeading}>
                        <Text className={classes.eyebrow}>WHAT GUIDES US</Text>
                        <Title order={2} className={classes.sectionTitle}>
                            Our Core Values
                        </Title>
                        <Text className={classes.sectionSubtitle}>
                            The timeless principles that inspire our journey.
                        </Text>
                    </Stack>

                    <SimpleGrid
                        cols={{ base: 1, sm: 2, lg: 4 }}
                        spacing="lg"
                        mt={45}
                    >
                        {values.map((item) => (
                            <Paper key={item.title} className={classes.valueCard}>
                                <ThemeIcon className={classes.valueIcon} size={54} radius="xl">
                                    <item.icon size={27} stroke={1.7} />
                                </ThemeIcon>
                                <Title order={4} className={classes.valueTitle}>
                                    {item.title}
                                </Title>
                                <Text className={classes.valueDescription}>
                                    {item.description}
                                </Text>
                            </Paper>
                        ))}
                    </SimpleGrid>
                </Container>
            </section>

            {/* Explore SikhDwaar */}
            <section className={classes.exploreSection}>
                <Container size="xl">
                    <Stack align="center" gap="sm" className={classes.sectionHeading}>
                        <Text className={classes.eyebrow}>EXPLORE SIKHDWAAR</Text>
                        <Title order={2} className={classes.sectionTitle}>
                            Discover, Learn & Explore
                        </Title>
                        <Text className={classes.sectionSubtitle}>
                            Explore different aspects of Sikh heritage through
                            our growing collection of information and resources.
                        </Text>
                    </Stack>

                    <SimpleGrid
                        cols={{ base: 1, sm: 2, lg: 4 }}
                        spacing="lg"
                        mt={45}
                    >
                        {exploreItems.map((item) => (
                            <Paper key={item.title} className={classes.exploreCard}>
                                <ThemeIcon className={classes.exploreIcon} size={52} radius="xl">
                                    <item.icon size={26} />
                                </ThemeIcon>

                                <Title order={4} className={classes.exploreTitle}>
                                    {item.title}
                                </Title>

                                <Text className={classes.exploreDescription}>
                                    {item.description}
                                </Text>

                                <Anchor
                                    component={Link}
                                    to={item.link}
                                    className={classes.exploreLink}
                                >
                                    Explore More <IconArrowRight size={16} />
                                </Anchor>
                            </Paper>
                        ))}
                    </SimpleGrid>
                </Container>
            </section>

            {/* Closing CTA */}
            <section className={classes.ctaSection}>
                <Container size="xl">
                    <Box className={classes.ctaBox}>
                        <IconHeartHandshake
                            className={classes.ctaDecoration}
                            size={100}
                            stroke={1}
                        />

                        <Text className={classes.ctaEyebrow}>
                            BE A PART OF THE JOURNEY
                        </Text>

                        <Title order={2} className={classes.ctaTitle}>
                            Explore the Heritage. Share the Values.
                        </Title>

                        <Text className={classes.ctaDescription}>
                            Begin your journey through Sikh history, sacred
                            places and timeless teachings.
                        </Text>

                        <Group justify="center" mt="xl">
                            <Button
                                component={Link}
                                to="/gurudwaras"
                                className={classes.ctaButton}
                                rightSection={<IconArrowRight size={17} />}
                            >
                                Explore Gurudwaras
                            </Button>

                            <Button
                                component={Link}
                                to="/gurus"
                                variant="outline"
                                className={classes.ctaOutlineButton}
                            >
                                Meet the Sikh Gurus
                            </Button>
                        </Group>
                    </Box>
                </Container>
            </section>
        </Box>
    );
};

export default About;
