
import React from "react";
import { BrowserRouter as Router } from "react-router-dom";

import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";

import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import theme from "./theme";

function App() {
    return (
        <MantineProvider theme={theme} defaultColorScheme="light">
            <Notifications position="top-right" />

            <Router>
                <MainLayout>
                    <Home />
                </MainLayout>
            </Router>
        </MantineProvider>
    );
}

export default App;
