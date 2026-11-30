

import { Group, Text } from "@mantine/core";

function Footer() {
    return (
        <Group
            justify="space-between"
            align="center"
            py="md"
            mt="xl"
            style={{
                borderTop: "1px solid #eaecf0",
            }}
        >
            <Text size="xs" c="dimmed">
                © {new Date().getFullYear()} SikhDwaar. All rights reserved.
            </Text>

            <Text size="xs" c="dimmed">
                Admin Panel
            </Text>
        </Group>
    );
}

export default Footer;
