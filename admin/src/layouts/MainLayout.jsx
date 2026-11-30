

import { AppShell, Box } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

function MainLayout({ children, onLogout }) {
    const [opened, { toggle, close }] = useDisclosure(false);

    return (
        <AppShell
            header={{ height: 70 }}
            navbar={{
                width: 270,
                breakpoint: "sm",
                collapsed: {
                    mobile: !opened,
                },
            }}
            padding="lg"
            transitionDuration={200}
            transitionTimingFunction="ease"
            styles={{
                main: {
                    backgroundColor: "#f8fafc",
                    minHeight: "100vh",
                },
            }}
        >
            <Navbar
                opened={opened}
                onToggle={toggle}
                onLogout={onLogout}
            />

            <Sidebar onClose={close} />

            <AppShell.Main>
                <Box
                    maw={1600}
                    mx="auto"
                    style={{
                        minHeight: "calc(100vh - 110px)",
                    }}
                >
                    {children}
                </Box>

                <Footer />
            </AppShell.Main>
        </AppShell>
    );
}

export default MainLayout;
