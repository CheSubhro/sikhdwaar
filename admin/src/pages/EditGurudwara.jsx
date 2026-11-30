
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    Alert,
    Button,
    Center,
    Loader,
    Stack,
    Text,
} from "@mantine/core";

import { IconAlertCircle, IconArrowLeft } from "@tabler/icons-react";

import { getGurudwaraById } from "../services/gurudwaraService";
import GurudwaraForm from "./GurudwaraForm";

function EditGurudwara() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [gurudwara, setGurudwara] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchGurudwara = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getGurudwaraById(id);

            const result =
                response?.data?.gurudwara ||
                response?.data ||
                response?.gurudwara ||
                response;

            if (!result?._id) {
                throw new Error("Gurudwara information not found.");
            }

            setGurudwara(result);
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Failed to load Gurudwara."
            );
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchGurudwara();
    }, [fetchGurudwara]);

    if (loading) {
        return (
            <Center py={100}>
                <Stack align="center" gap="sm">
                    <Loader color="brand" />
                    <Text size="sm" c="dimmed">
                        Loading Gurudwara information...
                    </Text>
                </Stack>
            </Center>
        );
    }

    if (error || !gurudwara) {
        return (
            <Stack gap="md">
                <Alert
                    color="red"
                    icon={<IconAlertCircle size={18} />}
                >
                    {error || "Gurudwara not found."}
                </Alert>

                <Button
                    variant="default"
                    leftSection={<IconArrowLeft size={17} />}
                    onClick={() => navigate("/gurudwaras")}
                    w="fit-content"
                >
                    Back to Gurudwaras
                </Button>
            </Stack>
        );
    }

    return (
        <GurudwaraForm
            initialData={gurudwara}
            onSuccess={() => navigate("/gurudwaras")}
        />
    );
}

export default EditGurudwara;
