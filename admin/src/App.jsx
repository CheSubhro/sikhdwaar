

import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Stack, Text, Title } from "@mantine/core";

import MainLayout from "./layouts/MainLayout";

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
    const { pathname } = useLocation();

    const title =
        pageTitles[pathname] ||
        "SikhDwaar Administration";

    return (
        <Stack gap="xs">
            <Title
                order={2}
                fw={700}
                style={{ fontFamily: "Geom, sans-serif" }}
            >
                {title}
            </Title>

            <Text size="sm" c="dimmed">
                Manage your SikhDwaar website from here.
            </Text>
        </Stack>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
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
