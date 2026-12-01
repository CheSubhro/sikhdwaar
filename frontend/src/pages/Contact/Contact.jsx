
import React, { useState } from "react";
import {
    Anchor,
    Box,
    Button,
    Container,
    Group,
    Paper,
    SimpleGrid,
    Stack,
    Text,
    TextInput,
    Textarea,
    Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { notifications } from "@mantine/notifications";
import {
    IconArrowRight,
    IconCheck,
    IconClock,
    IconMail,
    IconMapPin,
    IconMessageCircle,
    IconPhone,
    IconSend,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { submitContactMessage } from "../../services/contactService";
import classes from "./Contact.module.css";

const Contact = () => {
    const [loading, setLoading] = useState(false);

    const form = useForm({
        initialValues: {
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
        },

        validate: {
            name: (value) =>
                value.trim().length < 3
                    ? "Name must contain at least 3 characters"
                    : value.trim().length > 100
                        ? "Name cannot exceed 100 characters"
                        : null,

            email: (value) =>
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
                    ? null
                    : "Please enter a valid email address",

            phone: (value) =>
                value.trim().length > 20
                    ? "Phone number cannot exceed 20 characters"
                    : null,

            subject: (value) =>
                value.trim().length < 3
                    ? "Subject must contain at least 3 characters"
                    : value.trim().length > 200
                        ? "Subject cannot exceed 200 characters"
                        : null,

            message: (value) =>
                value.trim().length < 10
                    ? "Message must contain at least 10 characters"
                    : value.trim().length > 5000
                        ? "Message cannot exceed 5000 characters"
                        : null,
        },
    });

    const handleSubmit = async (values) => {
        setLoading(true);

        try {
            await submitContactMessage({
                name: values.name.trim(),
                email: values.email.trim().toLowerCase(),
                phone: values.phone.trim(),
                subject: values.subject.trim(),
                message: values.message.trim(),
            });

            notifications.show({
                title: "Message sent successfully",
                message: "Thank you for contacting SikhDwaar. We appreciate your message.",
                color: "green",
                icon: <IconCheck size={18} />,
            });

            form.reset();
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                error?.response?.data?.error ||
                "Unable to send your message. Please try again.";

            notifications.show({
                title: "Message not sent",
                message,
                color: "red",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box className={classes.page}>
            {/* Hero */}
            <section className={classes.hero}>
                <div className={classes.heroPattern} />

                <Container size="xl" className={classes.heroContainer}>
                    <Stack gap="md" className={classes.heroContent}>
                        <Group gap={8} className={classes.breadcrumb}>
                            <Anchor component={Link} to="/" className={classes.breadcrumbLink}>
                                Home
                            </Anchor>
                            <Text>/</Text>
                            <Text>Contact Us</Text>
                        </Group>

                        <Group className={classes.heroBadge} gap={8}>
                            <IconMessageCircle size={16} />
                            <Text>We Would Love to Hear From You</Text>
                        </Group>

                        <Title className={classes.heroTitle}>
                            Get in <span>Touch</span>
                        </Title>

                        <Text className={classes.heroDescription}>
                            Have a question, suggestion or something to share?
                            Send us a message. We would be happy to hear from you.
                        </Text>
                    </Stack>
                </Container>
            </section>

            {/* Contact Content */}
            <section className={classes.section}>
                <Container size="xl">
                    <SimpleGrid
                        cols={{ base: 1, md: 2 }}
                        spacing={{ base: 35, md: 55 }}
                    >
                        {/* Contact Information */}
                        <Stack gap="xl">
                            <Box>
                                <Text className={classes.eyebrow}>
                                    CONTACT INFORMATION
                                </Text>

                                <Title order={2} className={classes.sectionTitle}>
                                    Let's Start a Conversation
                                </Title>

                                <Text className={classes.introText}>
                                    Whether you want to share feedback, ask a
                                    question, suggest a correction or collaborate
                                    with us, feel free to get in touch.
                                </Text>
                            </Box>

                            <Stack gap="md">
                                <Paper className={classes.infoCard}>
                                    <div className={classes.infoIcon}>
                                        <IconMail size={23} />
                                    </div>

                                    <Box>
                                        <Text className={classes.infoTitle}>
                                            Email Us
                                        </Text>
                                        <Anchor
                                            href="mailto:info@sikhdwaar.com"
                                            className={classes.infoValue}
                                        >
                                            info@sikhdwaar.com
                                        </Anchor>
                                        <Text className={classes.infoDescription}>
                                            Send us your questions and suggestions.
                                        </Text>
                                    </Box>
                                </Paper>

                                <Paper className={classes.infoCard}>
                                    <div className={classes.infoIcon}>
                                        <IconMapPin size={23} />
                                    </div>

                                    <Box>
                                        <Text className={classes.infoTitle}>
                                            Our Reach
                                        </Text>
                                        <Text className={classes.infoValue}>
                                            Connecting People Worldwide
                                        </Text>
                                        <Text className={classes.infoDescription}>
                                            A digital platform for Sikh heritage
                                            and community knowledge.
                                        </Text>
                                    </Box>
                                </Paper>

                                <Paper className={classes.infoCard}>
                                    <div className={classes.infoIcon}>
                                        <IconClock size={23} />
                                    </div>

                                    <Box>
                                        <Text className={classes.infoTitle}>
                                            Enquiries
                                        </Text>
                                        <Text className={classes.infoValue}>
                                            Online Contact
                                        </Text>
                                        <Text className={classes.infoDescription}>
                                            You can send us a message anytime
                                            through this form.
                                        </Text>
                                    </Box>
                                </Paper>
                            </Stack>

                            <Box className={classes.noteBox}>
                                <IconMessageCircle size={24} />
                                <Box>
                                    <Text className={classes.noteTitle}>
                                        Your Voice Matters
                                    </Text>
                                    <Text className={classes.noteText}>
                                        Your feedback helps us improve SikhDwaar
                                        and make Sikh heritage more accessible.
                                    </Text>
                                </Box>
                            </Box>
                        </Stack>

                        {/* Contact Form */}
                        <Paper className={classes.formCard}>
                            <Group gap={10} mb={8}>
                                <div className={classes.formIcon}>
                                    <IconSend size={22} />
                                </div>
                                <Title order={3} className={classes.formTitle}>
                                    Send Us a Message
                                </Title>
                            </Group>

                            <Text className={classes.formDescription}>
                                Fill in the details below and we will receive
                                your message.
                            </Text>

                            <form onSubmit={form.onSubmit(handleSubmit)}>
                                <Stack gap="md" mt="xl">
                                    <TextInput
                                        label="Full Name"
                                        placeholder="Enter your name"
                                        withAsterisk
                                        size="md"
                                        {...form.getInputProps("name")}
                                    />

                                    <TextInput
                                        label="Email Address"
                                        placeholder="you@example.com"
                                        type="email"
                                        withAsterisk
                                        size="md"
                                        {...form.getInputProps("email")}
                                    />

                                    <TextInput
                                        label="Phone Number"
                                        placeholder="Enter your phone number (optional)"
                                        size="md"
                                        {...form.getInputProps("phone")}
                                    />

                                    <TextInput
                                        label="Subject"
                                        placeholder="What would you like to discuss?"
                                        withAsterisk
                                        size="md"
                                        {...form.getInputProps("subject")}
                                    />

                                    <Textarea
                                        label="Your Message"
                                        placeholder="Write your message here..."
                                        withAsterisk
                                        minRows={6}
                                        maxRows={10}
                                        autosize
                                        size="md"
                                        {...form.getInputProps("message")}
                                    />

                                    <Button
                                        type="submit"
                                        size="lg"
                                        loading={loading}
                                        className={classes.submitButton}
                                        rightSection={<IconArrowRight size={18} />}
                                        fullWidth
                                    >
                                        Send Message
                                    </Button>

                                    <Text className={classes.formFootnote}>
                                        <IconCheck size={15} />
                                        Your message will be securely submitted.
                                    </Text>
                                </Stack>
                            </form>
                        </Paper>
                    </SimpleGrid>
                </Container>
            </section>

            {/* Closing CTA */}
            <section className={classes.bottomSection}>
                <Container size="xl">
                    <Box className={classes.bottomBox}>
                        <Title order={2} className={classes.bottomTitle}>
                            Explore the Sikh Heritage
                        </Title>

                        <Text className={classes.bottomDescription}>
                            Discover sacred places, learn about the Sikh Gurus
                            and explore stories that celebrate a rich heritage.
                        </Text>

                        <Group justify="center" mt="lg">
                            <Button
                                component={Link}
                                to="/gurudwaras"
                                className={classes.bottomButton}
                                rightSection={<IconArrowRight size={17} />}
                            >
                                Explore Gurudwaras
                            </Button>

                            <Button
                                component={Link}
                                to="/about"
                                variant="outline"
                                className={classes.bottomOutlineButton}
                            >
                                About SikhDwaar
                            </Button>
                        </Group>
                    </Box>
                </Container>
            </section>
        </Box>
    );
};

export default Contact;
