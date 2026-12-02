
import React from "react";
import {
    Box,
    Button,
    Loader,
    Stack,
    Text,
    Title,
} from "@mantine/core";
import {
    IconAlertCircle,
    IconInbox,
    IconRefresh,
} from "@tabler/icons-react";
import classes from "./Feedback.module.css";

export const LoadingState = ({
    message = "Loading content...",
    minHeight = 250,
}) => {
    return (
        <Box className={classes.wrapper} style={{ minHeight }}>
            <Stack align="center" gap="md">
                <Loader size="lg" color="#E06538" type="dots" />
                <Text className={classes.loadingText}>{message}</Text>
            </Stack>
        </Box>
    );
};

export const EmptyState = ({
    title = "No Data Found",
    message = "There is no content available at the moment.",
    actionLabel,
    onAction,
    minHeight = 250,
}) => {
    return (
        <Box className={classes.wrapper} style={{ minHeight }}>
            <Stack align="center" gap="sm">
                <div className={classes.iconWrapper}>
                    <IconInbox size={34} stroke={1.5} />
                </div>

                <Title order={4} className={classes.title}>
                    {title}
                </Title>

                <Text className={classes.description}>
                    {message}
                </Text>

                {actionLabel && onAction && (
                    <Button
                        mt="sm"
                        className={classes.actionButton}
                        onClick={onAction}
                    >
                        {actionLabel}
                    </Button>
                )}
            </Stack>
        </Box>
    );
};

export const ErrorState = ({
    title = "Something Went Wrong",
    message = "We couldn't load the content. Please try again.",
    onRetry,
    minHeight = 250,
}) => {
    return (
        <Box className={classes.wrapper} style={{ minHeight }}>
            <Stack align="center" gap="sm">
                <div className={classes.errorIcon}>
                    <IconAlertCircle size={34} stroke={1.5} />
                </div>

                <Title order={4} className={classes.title}>
                    {title}
                </Title>

                <Text className={classes.description}>
                    {message}
                </Text>

                {onRetry && (
                    <Button
                        mt="sm"
                        className={classes.actionButton}
                        leftSection={<IconRefresh size={17} />}
                        onClick={onRetry}
                    >
                        Try Again
                    </Button>
                )}
            </Stack>
        </Box>
    );
};
