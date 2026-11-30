

import { useEffect } from "react";
import {
    BrowserRouter,
    Navigate,
    Route,
    Routes,
    useLocation,
} from "react-router-dom";

import {
    Center,
    Loader,
    Stack,
    Text,
    Title,
} from "@mantine/core";

import MainLayout from "./layouts/MainLayout";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import Gurudwaras from "./pages/Gurudwaras";
import GurudwaraForm from "./pages/GurudwaraForm";
import EditGurudwara from "./pages/EditGurudwara";
import ViewGurudwara from "./pages/ViewGurudwara";
import Gurus from "./pages/Gurus";
import GuruForm from "./pages/GuruForm";
import ViewGuru from "./pages/ViewGuru";
import Posts from "./pages/Posts";
import PostForm from "./pages/PostForm";
import ViewPost from "./pages/ViewPost";
import Gallery from "./pages/Gallery";
import GalleryForm from "./pages/GalleryForm";
import Contacts from "./pages/Contacts";
import ViewContact from "./pages/ViewContact";
import Admins from "./pages/Admins";
import AdminForm from "./pages/AdminForm";
import Settings from "./pages/Settings";

import useAuthStore from "./store/authSlice";
import { getCurrentAdmin } from "./services/authService";

const pageTitles = {
    "/dashboard": "Dashboard",
    "/gurudwaras": "Gurudwara Management",
    "/gurus": "Guru Management",
    "/posts": "Posts Management",
    "/gallery": "Gallery Management",
    "/contacts": "Contact Management",
    "/admins": "Admin Management",
    "/settings": "Website Settings",
};

function AuthInitializer() {
    useEffect(() => {
        let active = true;

        const initializeAuth = async () => {
            try {
                const response = await getCurrentAdmin();
                const currentUser = response?.data;

                if (!currentUser) {
                    throw new Error("Admin session not found.");
                }

                if (active) {
                    useAuthStore.getState().setUser(currentUser);
                }
            } catch {
                if (active) {
                    useAuthStore.getState().clearAuth();
                }
            } finally {
                if (active) {
                    useAuthStore.getState().setCheckingAuth(false);
                }
            }
        };

        initializeAuth();

        return () => {
            active = false;
        };
    }, []);

    return null;
}

function LoadingScreen() {
    return (
        <Center mih="100vh">
            <Stack align="center" gap="sm">
                <Loader size="lg" color="brand" type="bars" />
                <Text size="sm" c="dimmed">
                    Checking your session...
                </Text>
            </Stack>
        </Center>
    );
}

function ProtectedRoute({ children }) {
    const isAuthenticated = useAuthStore(
        (state) => state.isAuthenticated
    );

    const isCheckingAuth = useAuthStore(
        (state) => state.isCheckingAuth
    );

    const location = useLocation();

    if (isCheckingAuth) {
        return <LoadingScreen />;
    }

    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location }}
            />
        );
    }

    return children;
}

function LoginRoute() {
    const isAuthenticated = useAuthStore(
        (state) => state.isAuthenticated
    );

    const isCheckingAuth = useAuthStore(
        (state) => state.isCheckingAuth
    );

    if (isCheckingAuth) {
        return <LoadingScreen />;
    }

    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Login />;
}

function CurrentPage() {
    const location = useLocation();

    const title =
        pageTitles[location.pathname] || "Dashboard";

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
            <AuthInitializer />

            <Routes>
                <Route path="/login" element={<LoginRoute />} />

                <Route
                    path="/"
                    element={<Navigate to="/dashboard" replace />}
                />
                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <Profile />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <Dashboard />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/gurudwaras"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <Gurudwaras />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/gurudwaras/create"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <GurudwaraForm />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/gurudwaras/:id/edit"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <EditGurudwara />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/gurudwaras/:id"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <ViewGurudwara />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/gurus"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <Gurus />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/gurus/create"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <GuruForm />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/gurus/:id"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <ViewGuru />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/gurus/:id/edit"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <GuruForm />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/posts"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <Posts />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/posts/create"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <PostForm />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/posts/:id/edit"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <PostForm />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/posts/:id"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <ViewPost />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/gallery"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <Gallery />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/gallery/create"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <GalleryForm />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/gallery/:id/edit"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <GalleryForm />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/contacts"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <Contacts />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/contacts/:id"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <ViewContact />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admins"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <Admins />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admins/create"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <AdminForm />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admins/:id/edit"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <AdminForm />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/settings"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <Settings />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="*"
                    element={
                        <ProtectedRoute>
                            <MainLayout>
                                <CurrentPage />
                            </MainLayout>
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
