import { Body, Container, Head, Heading, Hr, Html, Preview, Section, Text } from "@react-email/components";
import { urgencyOptions, type ContactFormValues } from "@/lib/schemas/contact";

const urgencyLabel = (value: ContactFormValues["urgency"]) =>
  urgencyOptions.find((option) => option.value === value)?.label ?? value;

export function ContactNotification(values: ContactFormValues) {
  const isUrgent = values.urgency === "48h";

  return (
    <Html>
      <Head />
      <Preview>
        {isUrgent ? "URGENT (48h) — " : ""}New contact form submission from {values.name}
      </Preview>
      <Body style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#f4f4f5" }}>
        <Container style={{ backgroundColor: "#ffffff", padding: "32px", borderRadius: "8px" }}>
          {isUrgent && (
            <Text
              style={{
                backgroundColor: "#fef2f2",
                color: "#b91c1c",
                fontWeight: "bold",
                padding: "10px 14px",
                borderRadius: "6px",
                marginBottom: "12px",
              }}
            >
              URGENT — Crew needed within 48 hours
            </Text>
          )}
          <Heading as="h2" style={{ marginBottom: 4 }}>
            New Website Inquiry
          </Heading>
          <Text style={{ color: "#71717a" }}>Vancsur Traffic Management — vancsurtraffic.ca</Text>
          <Hr />
          <Text>
            <strong>Name:</strong> {values.name}
          </Text>
          <Text>
            <strong>Phone:</strong> {values.phone}
          </Text>
          {values.email && (
            <Text>
              <strong>Email:</strong> {values.email}
            </Text>
          )}
          <Text>
            <strong>Timeline:</strong> {urgencyLabel(values.urgency)}
          </Text>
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
