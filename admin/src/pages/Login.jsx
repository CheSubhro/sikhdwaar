

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Alert,
    Anchor,
    Box,
    Button,
    Container,
    Paper,
    PasswordInput,
    Stack,
    Text,
    TextInput,
    ThemeIcon,
    Title,
} from "@mantine/core";

import {
    IconBook2,
    IconLock,
    IconMail,
    IconAlertCircle,
} from "@tabler/icons-react";

import useAuth from "../hooks/useAuth";

function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            await login({
                email: email.trim(),
                password,
            });

            navigate("/dashboard", { replace: true });
        } catch (error) {
            const message =
                error.response?.data?.message ||
                error.message ||
                "Unable to login. Please try again.";

            setError(message);
        } finally {
            setLoading(false);
        }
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

                        <Text size="sm" c="dimmed" fw={600}>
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

                            {error && (
                                <Alert
                                    icon={<IconAlertCircle size={18} />}
                                    color="red"
                                    variant="light"
                                    radius="md"
                                >
                                    {error}
                                </Alert>
                            )}

                            <form onSubmit={handleSubmit}>
                                <Stack gap="md">
                                    <TextInput
                                        label="Email address"
                                        placeholder="admin@example.com"
                                        leftSection={<IconMail size={18} />}
                                        type="email"
                                        value={email}
                                        onChange={(event) =>
                                            setEmail(event.currentTarget.value)
                                        }
                                        required
                                        size="md"
                                        radius="md"
                                        autoComplete="username"
                                    />

                                    <PasswordInput
                                        label="Password"
                                        placeholder="Enter your password"
                                        leftSection={<IconLock size={18} />}
                                        value={password}
                                        onChange={(event) =>
                                            setPassword(event.currentTarget.value)
                                        }
                                        required
                                        size="md"
                                        radius="md"
                                        autoComplete="current-password"
                                    />

                                    <Button
                                        type="submit"
                                        color="brand"
                                        size="md"
                                        radius="md"
                                        fullWidth
                                        mt={8}
                                        loading={loading}
                                        disabled={!email.trim() || !password}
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
