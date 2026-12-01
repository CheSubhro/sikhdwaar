
import React from "react";
import {
    Anchor,
    Box,
    Container,
    Stack,
    Text,
    Title,
} from "@mantine/core";
import { Link } from "react-router-dom";
import { IconFileText } from "@tabler/icons-react";
import classes from "./Terms.module.css";

const sections = [
    {
        title: "1. Acceptance of Terms",
        content: [
            "By accessing and using SikhDwaar, you agree to comply with these Terms and Conditions.",
            "If you do not agree with any part of these terms, please discontinue using the website.",
        ],
    },
    {
        title: "2. About SikhDwaar",
        content: [
            "SikhDwaar is an informational platform dedicated to sharing information about Sikh history, Gurudwaras, Sikh Gurus, religious heritage, culture and related topics.",
            "The website is intended for educational and informational purposes.",
        ],
    },
    {
        title: "3. Accuracy of Information",
        content: [
            "We make reasonable efforts to provide accurate and useful information. However, historical information, descriptions, dates and other content may occasionally contain errors or require updates.",
            "Users are encouraged to verify important religious, historical or factual information through appropriate sources.",
        ],
    },
    {
        title: "4. Intellectual Property",
        content: [
            "Unless otherwise stated, the website design, original text, branding and other original materials published by SikhDwaar are protected by applicable intellectual property laws.",
            "Photographs, illustrations and third-party materials may belong to their respective owners and may be subject to separate copyright or licensing conditions.",
            "You may not reproduce or commercially distribute our original content without appropriate permission.",
        ],
    },
    {
        title: "5. User Conduct",
        content: [
            "You agree not to use SikhDwaar for unlawful activities, submit misleading information, distribute harmful content or attempt to disrupt the website.",
            "When using contact forms or other interactive features, you must provide truthful and appropriate information.",
        ],
    },
    {
        title: "6. Third-Party Links",
        content: [
            "Our website may contain links to external websites for additional information or convenience.",
            "SikhDwaar does not control or take responsibility for the content, privacy practices or availability of third-party websites.",
        ],
    },
    {
        title: "7. Privacy",
        content: [
            "Information submitted through our contact forms may be used to respond to enquiries and improve our services.",
            "We do not intend to collect unnecessary personal information through the website. Please avoid submitting sensitive personal information through general contact forms.",
        ],
    },
    {
        title: "8. Limitation of Liability",
        content: [
            "SikhDwaar is provided on an informational basis. We do not guarantee that the website will always be available, uninterrupted or completely free from errors.",
            "To the extent permitted by applicable law, SikhDwaar shall not be liable for losses arising from the use of, or inability to use, the website or reliance on its published information.",
        ],
    },
    {
        title: "9. Changes to These Terms",
        content: [
            "We may update these Terms and Conditions from time to time. Updated terms will be published on this page.",
            "Continued use of the website after changes are published indicates acceptance of the updated terms.",
        ],
    },
    {
        title: "10. Contact Us",
        content: [
            "If you have questions about these Terms and Conditions, please contact us through our Contact Us page.",
        ],
    },
];

const Terms = () => {
    return (
        <Box className={classes.page}>
            <section className={classes.hero}>
                <Container size="xl" className={classes.heroContainer}>
                    <Stack gap="md">
                        <Text className={classes.breadcrumb}>
                            <Anchor component={Link} to="/" className={classes.breadcrumbLink}>
                                Home
                            </Anchor>
                            {" / Terms & Conditions"}
                        </Text>

                        <div className={classes.badge}>
                            <IconFileText size={16} />
                            Website Policies
                        </div>

                        <Title className={classes.heroTitle}>
                            Terms & <span>Conditions</span>
                        </Title>

                        <Text className={classes.heroDescription}>
                            Please read these terms carefully before using
                            the SikhDwaar website.
                        </Text>
                    </Stack>
                </Container>
            </section>

            <section className={classes.contentSection}>
                <Container size="md">
                    <Stack gap="xl">
                        <Box className={classes.introduction}>
                            <Title order={3}>Welcome to SikhDwaar</Title>
                            <Text>
                                These Terms and Conditions explain the basic
                                rules for accessing and using our website.
                                By visiting or using SikhDwaar, you acknowledge
                                that you have read and understood these terms.
                            </Text>
                            <Text className={classes.updated}>
                                Last updated: December 1, 2026
                            </Text>
                        </Box>

                        {sections.map((section) => (
                            <Box key={section.title} className={classes.section}>
                                <Title order={3}>{section.title}</Title>
                                {section.content.map((paragraph, index) => (
                                    <Text key={index} className={classes.paragraph}>
                                        {paragraph}
                                    </Text>
                                ))}
                            </Box>
                        ))}

                        <Box className={classes.contactBox}>
                            <Title order={3}>Have Questions?</Title>
                            <Text>
                                If you need clarification about these terms,
                                please get in touch with us.
                            </Text>
                            <Anchor component={Link} to="/contact">
                                Contact SikhDwaar →
                            </Anchor>
                        </Box>
                    </Stack>
                </Container>
            </section>
        </Box>
    );
};

export default Terms;
