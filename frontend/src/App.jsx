
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";

import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import GurudwaraDirectory from "./pages/GurudwaraDirectory/GurudwaraDirectory";
import theme from "./theme";

function App() {
    return (
        <MantineProvider theme={theme} defaultColorScheme="light">
            <Notifications position="top-right" />

            <Router>
                <MainLayout>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/gurudwaras" element={<GurudwaraDirectory />}/>
                    </Routes>
                </MainLayout>
            </Router>
        </MantineProvider>
    );
}

export default App;
