
import React from "react";
import { Link } from "react-router-dom";
import {
  Anchor,
  Box,
  Container,
  Divider,
  Group,
  SimpleGrid,
  Stack,
  Text,
} from "@mantine/core";

import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandYoutube,
  IconBrandX,
  IconBuildingCommunity,
  IconMail,
  IconMapPin,
  IconPhone,
  IconArrowUpRight,
} from "@tabler/icons-react";

import classes from "./Footer.module.css";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "Gurudwaras", path: "/gurudwaras" },
  { label: "Sikh Gurus", path: "/gurus" },
  { label: "Articles & News", path: "/posts" },
  { label: "Gallery", path: "/gallery" },
];

const importantLinks = [
  { label: "About SikhDwaar", path: "/about" },
  { label: "Contact Us", path: "/contact" },
  { label: "Privacy Policy", path: "/privacy-policy" },
  { label: "Terms & Conditions", path: "/terms" },
];

const socialLinks = [
  {
    label: "Facebook",
    icon: IconBrandFacebook,
    url: "https://facebook.com",
  },
  {
    label: "Instagram",
    icon: IconBrandInstagram,
    url: "https://instagram.com",
  },
  {
    label: "YouTube",
    icon: IconBrandYoutube,
    url: "https://youtube.com",
  },
  {
    label: "X",
    icon: IconBrandX,
    url: "https://x.com",
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box component="footer" className={classes.footer}>
      <Container size="xl">
        <SimpleGrid
          cols={{ base: 1, sm: 2, md: 4 }}
          spacing={{ base: 35, md: 45 }}
          py={55}
        >
          {/* Brand */}
          <Stack gap="md">
            <Group gap={10}>
              <Box className={classes.logoIcon}>
                <IconBuildingCommunity size={27} />
              </Box>

              <Text className={classes.brandName}>
                SikhDwaar
              </Text>
            </Group>

            <Text className={classes.description}>
              Discover the rich heritage, history, teachings
              and spiritual legacy of Sikhism. Explore
              Gurudwaras, Sikh Gurus and the timeless
              traditions of the Sikh community.
            </Text>

            <Group gap={10}>
              {socialLinks.map((social) => {
                const SocialIcon = social.icon;

                return (
                  <Anchor
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={classes.socialLink}
                  >
                    <SocialIcon size={19} />
                  </Anchor>
                );
              })}
            </Group>
          </Stack>

          {/* Quick Links */}
          <Stack gap="md">
            <Text className={classes.heading}>
              Quick Links
            </Text>

            <Stack gap={12}>
              {quickLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={classes.footerLink}
                >
                  <IconArrowUpRight size={15} />
                  {item.label}
                </Link>
              ))}
            </Stack>
          </Stack>

          {/* Important Links */}
          <Stack gap="md">
            <Text className={classes.heading}>
              Important Links
            </Text>

            <Stack gap={12}>
              {importantLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={classes.footerLink}
                >
                  <IconArrowUpRight size={15} />
                  {item.label}
                </Link>
              ))}
            </Stack>
          </Stack>

          {/* Contact Information */}
          <Stack gap="md">
            <Text className={classes.heading}>
              Get In Touch
            </Text>

            <Group align="flex-start" gap={12} wrap="nowrap">
              <IconMapPin
                size={20}
                className={classes.contactIcon}
              />
              <Text className={classes.contactText}>
                India
              </Text>
            </Group>

            <Group align="center" gap={12} wrap="nowrap">
              <IconMail
                size={20}
                className={classes.contactIcon}
              />
              <Text className={classes.contactText}>
                info@sikhdwaar.com
              </Text>
            </Group>

            <Group align="center" gap={12} wrap="nowrap">
              <IconPhone
                size={20}
                className={classes.contactIcon}
              />
              <Text className={classes.contactText}>
                Contact us for enquiries
              </Text>
            </Group>
          </Stack>
        </SimpleGrid>

        <Divider color="#39414D" />

        <Group
          justify="space-between"
          align="center"
          py="lg"
          gap="sm"
          className={classes.bottomBar}
        >
          <Text className={classes.copyright}>
            © {currentYear} SikhDwaar. All rights reserved.
          </Text>

          <Text className={classes.bottomText}>
            Preserving Sikh Heritage & History
          </Text>
        </Group>
      </Container>
    </Box>
  );
};

export default Footer;
