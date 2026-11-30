

import {
    BrowserRouter,
    Navigate,
    Route,
    Routes,
    useLocation,
} from "react-router-dom";
import { Stack, Text, Title } from "@mantine/core";

import MainLayout from "./layouts/MainLayout";
import Login from "./pages/Login";

const pageTitles = {
    "/": "Dashboard",
    "/dashboard": "Dashboard",
    "/gurudwaras": "Gurudwara Management",
    "/gurus": "Guru Management",
    "/posts": "Posts Management",
    "/gallery": "Gallery Management",
    "/contacts": "Contact Management",
    "/admins": "Admin Management",
    "/settings": "Website Settings",
};

function CurrentPage() {
    const location = useLocation();
    const title = pageTitles[location.pathname] || "Dashboard";

    return (
        <Stack gap="xs">
            <Title order={2}>{title}</Title>
            <Text c="dimmed" size="sm">
                Manage your SikhDwaar website from here.
            </Text>
        </Stack>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route
                    path="/"
                    element={<Navigate to="/dashboard" replace />}
                />

                <Route
                    path="*"
                    element={
                        <MainLayout>
                            <CurrentPage />
                        </MainLayout>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
