import {
  Section,
  Container,
  Flex,
  Heading,
  Text,
  Box,
} from "@radix-ui/themes";
import Image from "next/image";
import { ResumePitch } from "@/components/resume/resume-pitch";
import { ResumeProfileChart } from "@/components/resume/resume-profile-chart";
import { ResumeWorkExperience } from "@/components/resume/resume-work-experience";
import { ResumeEducation } from "@/components/resume/resume-education";
import { JsonLd } from "@/components/json-ld";
import { Socials } from "@/components/socials";
import { HomeHeroBackground } from "@/components/home/home-hero-background";
import { HomeScrollAnimations } from "@/components/home/home-scroll-animations";
import { ScrambleText } from "@/components/scramble-text";
import { getCopy, getWorkExperience, getEducation } from "@/lib/content";
import { buildResumePageJsonLd } from "@/lib/structured-data";
import type { Metadata } from "next";

const PROFESSIONAL_TITLE =
  "Engineering Manager, Product Owner & Technical Lead, Google Developer Expert for Web, and Developer Advocate";

export const metadata: Metadata = {
  title: "Resume",
  description: PROFESSIONAL_TITLE,
};

export default function ResumePage() {
  const description = PROFESSIONAL_TITLE;
  const copy = getCopy();
  const workExperience = getWorkExperience();
  const education = getEducation();
  const jsonLd = buildResumePageJsonLd({
    path: "/resume",
    description,
    workExperience,
    education,
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <HomeScrollAnimations />
      <Section size="3" pb="0" className="home-hero-section">
        <Container size="4" px="4">
          <HomeHeroBackground>
            <Flex direction="column" align="center" gap="4">
              <div className="relative h-32 w-32 overflow-hidden rounded-full ring-1 ring-white/10">
                <Image
                  src="/img/dave.webp"
                  alt="Dave Bitter"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <Flex direction="column" align="center" gap="2">
                <Heading size="8" className="text-gradient" align="center">
                  <ScrambleText text="Dave Bitter" trigger="mount" />
                </Heading>
                <Text size="3" color="gray" align="center">
                  Engineering Manager · Product Owner &amp; Technical Lead · Google
                  Developer Expert for Web · Developer Advocate
                </Text>
                <Box mt="2">
                  <Socials />
                </Box>
              </Flex>
            </Flex>
          </HomeHeroBackground>
        </Container>
      </Section>

      <Section size="3">
        <Container size="4" px="4">
          <Flex
            direction={{ initial: "column", md: "row" }}
            gap="8"
            align="start"
          >
            <Box flexGrow="1" flexShrink="1" style={{ minWidth: 0 }}>
              <Heading size="5" mb="4" className="text-gradient">
                <ScrambleText text="About me" />
              </Heading>
              <ResumePitch pitch={copy.elevatorPitch} showLink={false} />
            </Box>
            <Box
              flexShrink="0"
              width={{ initial: "100%", md: "320px" }}
            >
              <Heading size="5" mb="4" className="text-gradient">
                <ScrambleText text="Skill Proficiency" />
              </Heading>
              <ResumeProfileChart />
            </Box>
          </Flex>
        </Container>
      </Section>

      <Section size="3">
        <Container size="4" px="4">
          <ResumeWorkExperience items={workExperience} />
          <ResumeEducation items={education} />
        </Container>
      </Section>
    </>
  );
}
