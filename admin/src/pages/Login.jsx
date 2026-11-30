
import {
    Anchor,
    Box,
    Button,
    Checkbox,
    Container,
    Group,
    Paper,
    PasswordInput,
    Stack,
    Text,
    TextInput,
    ThemeIcon,
    Title,
} from "@mantine/core";
import { IconBook2, IconLock, IconMail } from "@tabler/icons-react";

function Login() {
    const handleSubmit = (event) => {
        event.preventDefault();
        // Backend authentication integration will be added in the next step.
    };

    return (
        <Box
            style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "24px",
                background:
                    "radial-gradient(circle at top left, #fff0e9 0%, #f8fafc 45%, #f1f5f9 100%)",
            }}
        >
            <Container size={440} w="100%" p={0}>
                <Stack align="center" gap={24}>
                    <Stack align="center" gap={10}>
                        <ThemeIcon
                            size={62}
                            radius="xl"
                            color="brand"
                            variant="filled"
                        >
                            <IconBook2 size={34} stroke={1.7} />
                        </ThemeIcon>

                        <Title order={2} fw={800} c="#1e293b">
                            SikhDwaar
                        </Title>

                        <Text size="sm" c="dimmed" fw={500}>
                            ADMINISTRATION PORTAL
                        </Text>
                    </Stack>

                    <Paper
                        w="100%"
                        p={{ base: 24, sm: 34 }}
                        radius="lg"
                        shadow="md"
                        withBorder
                        style={{ borderColor: "#e2e8f0" }}
                    >
                        <Stack gap={24}>
                            <Stack gap={6}>
                                <Title order={3} fw={700} c="#1e293b">
                                    Welcome back
                                </Title>
                                <Text size="sm" c="dimmed">
                                    Sign in to manage your SikhDwaar website.
                                </Text>
                            </Stack>

                            <form onSubmit={handleSubmit}>
                                <Stack gap="md">
                                    <TextInput
                                        label="Email address"
                                        placeholder="admin@example.com"
                                        leftSection={<IconMail size={18} />}
                                        type="email"
                                        required
                                        size="md"
                                        radius="md"
                                    />

                                    <PasswordInput
                                        label="Password"
                                        placeholder="Enter your password"
                                        leftSection={<IconLock size={18} />}
                                        required
                                        size="md"
                                        radius="md"
                                    />

                                    <Group justify="space-between">
                                        <Checkbox
                                            label="Remember me"
                                            color="brand"
                                            size="sm"
                                        />

                                        <Anchor
                                            component="button"
                                            type="button"
                                            size="sm"
                                            c="brand.6"
                                            fw={600}
                                        >
                                            Forgot password?
                                        </Anchor>
                                    </Group>

                                    <Button
                                        type="submit"
                                        color="brand"
                                        size="md"
                                        radius="md"
                                        fullWidth
                                        mt={8}
                                    >
                                        Sign In
                                    </Button>
                                </Stack>
                            </form>
                        </Stack>
                    </Paper>

                    <Text size="xs" c="dimmed" ta="center">
                        © {new Date().getFullYear()} SikhDwaar. All rights
                        reserved.
                    </Text>
                </Stack>
            </Container>
        </Box>
    );
}

export default Login;
