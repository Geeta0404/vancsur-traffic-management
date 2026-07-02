import { Body, Container, Head, Heading, Hr, Html, Preview, Section, Text } from "@react-email/components";
import type { ContactFormValues } from "@/lib/schemas/contact";

export function ContactNotification(values: ContactFormValues) {
  return (
    <Html>
      <Head />
      <Preview>New contact form submission from {values.name}</Preview>
      <Body style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#f4f4f5" }}>
        <Container style={{ backgroundColor: "#ffffff", padding: "32px", borderRadius: "8px" }}>
          <Heading as="h2" style={{ marginBottom: 4 }}>
            New Website Inquiry
          </Heading>
          <Text style={{ color: "#71717a" }}>Vancsur Traffic Management — vancsurtraffic.ca</Text>
          <Hr />
          <Text>
            <strong>Name:</strong> {values.name}
          </Text>
          <Text>
            <strong>Email:</strong> {values.email}
          </Text>
          {values.phone && (
            <Text>
              <strong>Phone:</strong> {values.phone}
            </Text>
          )}
          {values.service && (
            <Text>
              <strong>Service of interest:</strong> {values.service}
            </Text>
          )}
          <Hr />
          <Section>
            <Text style={{ whiteSpace: "pre-wrap" }}>{values.message}</Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
