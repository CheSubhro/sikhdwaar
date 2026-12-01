
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";

import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import GurudwaraDirectory from "./pages/GurudwaraDirectory/GurudwaraDirectory";
import GurudwaraDetails from "./pages/GurudwaraDetails/GurudwaraDetails";
import GuruDirectory from "./pages/GuruDirectory/GuruDirectory";
import GuruDetails from "./pages/GuruDetails/GuruDetails";
import Posts from "./pages/Posts/Posts";
import PostDetails from "./pages/PostDetails/PostDetails";
import Gallery from "./pages/Gallery/Gallery";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Terms from "./pages/Terms/Terms";
import NotFound from "./pages/NotFound/NotFound";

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
                        <Route path="/gurudwaras/:id" element={<GurudwaraDetails />}/>
                        <Route path="/gurus" element={<GuruDirectory />} />
                        <Route path="/gurus/:id" element={<GuruDetails />} />
                        <Route path="/posts" element={<Posts />} />
                        <Route path="/posts/:id" element={<PostDetails />} />
                        <Route path="/gallery" element={<Gallery />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/terms" element={<Terms />} />
                        <Route path="*" element={<NotFound />} />

                    </Routes>
                </MainLayout>
            </Router>
        </MantineProvider>
    );
}

export default App;
