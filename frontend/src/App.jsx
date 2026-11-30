
import React from "react";
import { BrowserRouter as Router } from "react-router-dom";

import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";

import { ErrorBoundary } from "./components/common";
import MainLayout from "./layouts/MainLayout";

import theme from "./theme";

function App() {
    return (
        <MantineProvider theme={theme} defaultColorScheme="light">
            <Notifications position="top-right" />

            <Router>
                <MainLayout>
                    <h1>Welcome to SikhDwaar</h1>
                </MainLayout>
            </Router>
        </MantineProvider>
    );
}

export default App;
