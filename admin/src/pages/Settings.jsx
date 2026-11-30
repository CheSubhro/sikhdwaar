
import { useEffect, useState } from "react";
import {
    Alert,
    Button,
    FileInput,
    Group,
    Image,
    Paper,
    Tabs,
    Text,
    TextInput,
    Textarea,
    Title,
    Stack,
    SimpleGrid,
    LoadingOverlay,
} from "@mantine/core";

import {
    IconDeviceFloppy,
    IconSettings,
    IconPhoto,
    IconPhone,
    IconMapPin,
    IconBrandFacebook,
    IconSearch,
    IconBuildingStore,
} from "@tabler/icons-react";

import {
    getWebsiteSettings,
    updateWebsiteSettings,
    uploadSettingsAssets,
} from "../services/settingsService";

const initialSettings = {
    siteName: "",
    tagline: "",
    description: "",
    contact: {
        email: "",
        phone: "",
        alternatePhone: "",
    },
    address: {
        addressLine: "",
        city: "",
        district: "",
        state: "",
        pincode: "",
        country: "India",
    },
    socialLinks: {
        facebook: "",
        instagram: "",
        youtube: "",
        x: "",
    },
    seo: {
        metaTitle: "",
        metaDescription: "",
        keywords: [],
    },
    footerDescription: "",
    copyrightText: "",
};

function Settings() {
    const [settings, setSettings] = useState(initialSettings);

    const [logoFile, setLogoFile] = useState(null);
    const [faviconFile, setFaviconFile] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [activeTab, setActiveTab] = useState("general");

    // Load Settings
    const loadSettings = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getWebsiteSettings();

            const data =
                response?.data?.data ||
                response?.data ||
                response;

            if (data) {
                setSettings({
                    ...initialSettings,
                    ...data,
                    contact: {
                        ...initialSettings.contact,
                        ...(data.contact || {}),
                    },
                    address: {
                        ...initialSettings.address,
                        ...(data.address || {}),
                    },
                    socialLinks: {
                        ...initialSettings.socialLinks,
                        ...(data.socialLinks || {}),
                    },
                    seo: {
                        ...initialSettings.seo,
                        ...(data.seo || {}),
                        keywords: data.seo?.keywords || [],
                    },
                });
            }
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err.message ||
                "Failed to load website settings."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadSettings();
    }, []);

    // Update top-level field
    const handleChange = (field, value) => {
        setSettings((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    // Update nested field
    const handleNestedChange = (section, field, value) => {
        setSettings((prev) => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value,
            },
        }));
    };

    // Save Settings
    const handleSave = async () => {
        try {
            setSaving(true);
            setError("");
            setSuccess("");

            const payload = {
                siteName: settings.siteName.trim(),
                tagline: settings.tagline.trim(),
                description: settings.description.trim(),

                contact: {
                    email: settings.contact.email.trim(),
                    phone: settings.contact.phone.trim(),
                    alternatePhone:
                        settings.contact.alternatePhone.trim(),
                },

                address: {
                    addressLine: settings.address.addressLine.trim(),
                    city: settings.address.city.trim(),
                    district: settings.address.district.trim(),
                    state: settings.address.state.trim(),
                    pincode: settings.address.pincode.trim(),
                    country: settings.address.country.trim(),
                },

                socialLinks: {
                    facebook: settings.socialLinks.facebook.trim(),
                    instagram: settings.socialLinks.instagram.trim(),
                    youtube: settings.socialLinks.youtube.trim(),
                    x: settings.socialLinks.x.trim(),
                },

                seo: {
                    metaTitle: settings.seo.metaTitle.trim(),
                    metaDescription:
                        settings.seo.metaDescription.trim(),
                    keywords: Array.isArray(settings.seo.keywords)
                        ? settings.seo.keywords
                        : [],
                },

                footerDescription:
                    settings.footerDescription.trim(),

                copyrightText: settings.copyrightText.trim(),
            };

            // First save normal settings
            await updateWebsiteSettings(payload);

            // Upload images separately if selected
            if (logoFile || faviconFile) {
                await uploadSettingsAssets({
                    logo: logoFile,
                    favicon: faviconFile,
                });
            }

            setLogoFile(null);
            setFaviconFile(null);

            await loadSettings();

            setSuccess("Website settings saved successfully.");
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err.message ||
                "Failed to save website settings."
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <Stack gap="lg" pos="relative">
            <LoadingOverlay visible={loading} />

            <Group justify="space-between" align="center">
                <div>
                    <Title order={2}>Website Settings</Title>
                    <Text c="dimmed" size="sm" mt={4}>
                        Manage your SikhDwaar website information.
                    </Text>
                </div>

                <Button
                    leftSection={<IconDeviceFloppy size={17} />}
                    onClick={handleSave}
                    loading={saving}
                >
                    Save Changes
                </Button>
            </Group>

            {error && (
                <Alert color="red" title="Error">
                    {error}
                </Alert>
            )}

            {success && (
                <Alert color="green" title="Success">
                    {success}
                </Alert>
            )}

            <Paper withBorder radius="md" p="md">
                <Tabs
                    value={activeTab}
                    onChange={setActiveTab}
                    variant="outline"
                    keepMounted={false}
                >
                    <Tabs.List mb="lg">
                        <Tabs.Tab
                            value="general"
                            leftSection={<IconSettings size={16} />}
                        >
                            General
                        </Tabs.Tab>

                        <Tabs.Tab
                            value="branding"
                            leftSection={<IconPhoto size={16} />}
                        >
                            Branding
                        </Tabs.Tab>

                        <Tabs.Tab
                            value="contact"
                            leftSection={<IconPhone size={16} />}
                        >
                            Contact
                        </Tabs.Tab>

                        <Tabs.Tab
                            value="address"
                            leftSection={<IconMapPin size={16} />}
                        >
                            Address
                        </Tabs.Tab>

                        <Tabs.Tab
                            value="social"
                            leftSection={<IconBrandFacebook size={16} />}
                        >
                            Social Links
                        </Tabs.Tab>

                        <Tabs.Tab
                            value="seo"
                            leftSection={<IconSearch size={16} />}
                        >
                            SEO
                        </Tabs.Tab>

                        <Tabs.Tab
                            value="footer"
                            leftSection={<IconBuildingStore size={16} />}
                        >
                            Footer
                        </Tabs.Tab>
                    </Tabs.List>

                    {/* General Settings */}
                    <Tabs.Panel value="general">
                        <Stack gap="md">
                            <Title order={4}>General Information</Title>

                            <TextInput
                                label="Website Name"
                                placeholder="SikhDwaar"
                                value={settings.siteName}
                                onChange={(e) =>
                                    handleChange("siteName", e.target.value)
                                }
                                required
                            />

                            <TextInput
                                label="Tagline"
                                placeholder="Discover Sikh Heritage"
                                value={settings.tagline}
                                onChange={(e) =>
                                    handleChange("tagline", e.target.value)
                                }
                            />

                            <Textarea
                                label="Website Description"
                                placeholder="Enter website description..."
                                minRows={4}
                                value={settings.description}
                                onChange={(e) =>
                                    handleChange("description", e.target.value)
                                }
                            />
                        </Stack>
                    </Tabs.Panel>

                    {/* Branding */}
                    <Tabs.Panel value="branding">
                        <Stack gap="lg">
                            <Title order={4}>Logo & Favicon</Title>

                            <SimpleGrid cols={{ base: 1, sm: 2 }}>
                                <Stack>
                                    <Text fw={500}>Website Logo</Text>

                                    {settings.logo?.url && (
                                        <Image
                                            src={settings.logo.url}
                                            alt="Current Logo"
                                            h={90}
                                            w="auto"
                                            fit="contain"
                                            radius="sm"
                                        />
                                    )}

                                    <FileInput
                                        label="Upload New Logo"
                                        placeholder="Choose logo image"
                                        accept="image/png,image/jpeg,image/webp,image/svg+xml"
                                        clearable
                                        value={logoFile}
                                        onChange={setLogoFile}
                                    />

                                    <Text size="xs" c="dimmed">
                                        Leave empty to keep the current logo.
                                    </Text>
                                </Stack>

                                <Stack>
                                    <Text fw={500}>Website Favicon</Text>

                                    {settings.favicon?.url && (
                                        <Image
                                            src={settings.favicon.url}
                                            alt="Current Favicon"
                                            h={64}
                                            w={64}
                                            fit="contain"
                                        />
                                    )}

                                    <FileInput
                                        label="Upload New Favicon"
                                        placeholder="Choose favicon image"
                                        accept="image/png,image/x-icon,image/jpeg"
                                        clearable
                                        value={faviconFile}
                                        onChange={setFaviconFile}
                                    />

                                    <Text size="xs" c="dimmed">
                                        Leave empty to keep the current favicon.
                                    </Text>
                                </Stack>
                            </SimpleGrid>
                        </Stack>
                    </Tabs.Panel>

                    {/* Contact */}
                    <Tabs.Panel value="contact">
                        <Stack gap="md">
                            <Title order={4}>Contact Information</Title>

                            <TextInput
                                label="Email Address"
                                type="email"
                                placeholder="info@sikhdwaar.com"
                                value={settings.contact.email}
                                onChange={(e) =>
                                    handleNestedChange(
                                        "contact",
                                        "email",
                                        e.target.value
                                    )
                                }
                            />

                            <SimpleGrid cols={{ base: 1, sm: 2 }}>
                                <TextInput
                                    label="Phone Number"
                                    placeholder="+91 XXXXX XXXXX"
                                    value={settings.contact.phone}
                                    onChange={(e) =>
                                        handleNestedChange(
                                            "contact",
                                            "phone",
                                            e.target.value
                                        )
                                    }
                                />

                                <TextInput
                                    label="Alternate Phone"
                                    placeholder="+91 XXXXX XXXXX"
                                    value={settings.contact.alternatePhone}
                                    onChange={(e) =>
                                        handleNestedChange(
                                            "contact",
                                            "alternatePhone",
                                            e.target.value
                                        )
                                    }
                                />
                            </SimpleGrid>
                        </Stack>
                    </Tabs.Panel>

                    {/* Address */}
                    <Tabs.Panel value="address">
                        <Stack gap="md">
                            <Title order={4}>Office Address</Title>

                            <Textarea
                                label="Address"
                                placeholder="Enter full address"
                                value={settings.address.addressLine}
                                onChange={(e) =>
                                    handleNestedChange(
                                        "address",
                                        "addressLine",
                                        e.target.value
                                    )
                                }
                            />

                            <SimpleGrid cols={{ base: 1, sm: 2 }}>
                                <TextInput
                                    label="City"
                                    value={settings.address.city}
                                    onChange={(e) =>
                                        handleNestedChange(
                                            "address",
                                            "city",
                                            e.target.value
                                        )
                                    }
                                />

                                <TextInput
                                    label="District"
                                    value={settings.address.district}
                                    onChange={(e) =>
                                        handleNestedChange(
                                            "address",
                                            "district",
                                            e.target.value
                                        )
                                    }
                                />

                                <TextInput
                                    label="State"
                                    value={settings.address.state}
                                    onChange={(e) =>
                                        handleNestedChange(
                                            "address",
                                            "state",
                                            e.target.value
                                        )
                                    }
                                />

                                <TextInput
                                    label="PIN Code"
                                    maxLength={6}
                                    value={settings.address.pincode}
                                    onChange={(e) =>
                                        handleNestedChange(
                                            "address",
                                            "pincode",
                                            e.target.value
                                        )
                                    }
                                />

                                <TextInput
                                    label="Country"
                                    value={settings.address.country}
                                    onChange={(e) =>
                                        handleNestedChange(
                                            "address",
                                            "country",
                                            e.target.value
                                        )
                                    }
                                />
                            </SimpleGrid>
                        </Stack>
                    </Tabs.Panel>

                    {/* Social Links */}
                    <Tabs.Panel value="social">
                        <Stack gap="md">
                            <Title order={4}>Social Media Links</Title>

                            <TextInput
                                label="Facebook URL"
                                placeholder="https://facebook.com/..."
                                value={settings.socialLinks.facebook}
                                onChange={(e) =>
                                    handleNestedChange(
                                        "socialLinks",
                                        "facebook",
                                        e.target.value
                                    )
                                }
                            />

                            <TextInput
                                label="Instagram URL"
                                placeholder="https://instagram.com/..."
                                value={settings.socialLinks.instagram}
                                onChange={(e) =>
                                    handleNestedChange(
                                        "socialLinks",
                                        "instagram",
                                        e.target.value
                                    )
                                }
                            />

                            <TextInput
                                label="YouTube URL"
                                placeholder="https://youtube.com/..."
                                value={settings.socialLinks.youtube}
                                onChange={(e) =>
                                    handleNestedChange(
                                        "socialLinks",
                                        "youtube",
                                        e.target.value
                                    )
                                }
                            />

                            <TextInput
                                label="X (Twitter) URL"
                                placeholder="https://x.com/..."
                                value={settings.socialLinks.x}
                                onChange={(e) =>
                                    handleNestedChange(
                                        "socialLinks",
                                        "x",
                                        e.target.value
                                    )
                                }
                            />
                        </Stack>
                    </Tabs.Panel>

                    {/* SEO */}
                    <Tabs.Panel value="seo">
                        <Stack gap="md">
                            <Title order={4}>SEO Settings</Title>

                            <TextInput
                                label="Meta Title"
                                maxLength={70}
                                value={settings.seo.metaTitle}
                                onChange={(e) =>
                                    handleNestedChange(
                                        "seo",
                                        "metaTitle",
                                        e.target.value
                                    )
                                }
                            />

                            <Textarea
                                label="Meta Description"
                                maxLength={320}
                                minRows={4}
                                value={settings.seo.metaDescription}
                                onChange={(e) =>
                                    handleNestedChange(
                                        "seo",
                                        "metaDescription",
                                        e.target.value
                                    )
                                }
                            />

                            <Textarea
                                label="Keywords"
                                placeholder="Sikh Heritage, Gurudwara, Sikh History"
                                description="Separate keywords with commas."
                                minRows={3}
                                value={Array.isArray(settings.seo.keywords)
                                    ? settings.seo.keywords.join(", ")
                                    : ""}
                                onChange={(e) =>
                                    handleNestedChange(
                                        "seo",
                                        "keywords",
                                        e.target.value
                                            .split(",")
                                            .map((item) => item.trim())
                                            .filter(Boolean)
                                    )
                                }
                            />
                        </Stack>
                    </Tabs.Panel>

                    {/* Footer */}
                    <Tabs.Panel value="footer">
                        <Stack gap="md">
                            <Title order={4}>Footer Settings</Title>

                            <Textarea
                                label="Footer Description"
                                placeholder="Enter footer description..."
                                minRows={4}
                                value={settings.footerDescription}
                                onChange={(e) =>
                                    handleChange(
                                        "footerDescription",
                                        e.target.value
                                    )
                                }
                            />

                            <TextInput
                                label="Copyright Text"
                                placeholder="© 2026 SikhDwaar. All rights reserved."
                                value={settings.copyrightText}
                                onChange={(e) =>
                                    handleChange(
                                        "copyrightText",
                                        e.target.value
                                    )
                                }
                            />
                        </Stack>
                    </Tabs.Panel>
                </Tabs>
            </Paper>

            <Group justify="flex-end">
                <Button
                    leftSection={<IconDeviceFloppy size={17} />}
                    onClick={handleSave}
                    loading={saving}
                >
                    Save Changes
                </Button>
            </Group>
        </Stack>
    );
}

export default Settings;
