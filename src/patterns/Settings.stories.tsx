import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { CheckCircle2, MonitorCheck, Save, ShieldCheck } from "lucide-react";
import { Badge } from "../primitives/Badge";
import { Button } from "../primitives/Button";
import { Field } from "../primitives/Field";
import { Input } from "../primitives/Input";
import { Select } from "../primitives/Select";
import { SettingsLayout } from "../layouts/Shell";
import {
  SettingsFooter,
  SettingsGroupList,
  SettingsNavItem,
  SettingsPageHeader,
  SettingsSection,
  SettingsStatusBanner,
  SettingsSwitchRow,
} from "./Settings";

const meta: Meta<typeof SettingsLayout> = {
  title: "Patterns/Settings",
  component: SettingsLayout,
};

export default meta;
type Story = StoryObj<typeof SettingsLayout>;

export const CompanyAndSecuritySettings: Story = {
  render: () => {
    const [tab, setTab] = React.useState<"company" | "security" | "ai">("company");
    const [trustedDevices, setTrustedDevices] = React.useState(true);
    const [trustDays, setTrustDays] = React.useState("30");
    const [timezone, setTimezone] = React.useState("Asia/Dhaka");

    return (
      <div className="rounded-page border border-border bg-surface p-5 shadow-card">
        <SettingsLayout
          title="Settings"
          subtitle="Manage subscriber settings"
          navLabel="Settings sections"
          nav={
            <>
              <SettingsNavItem
                active={tab === "company"}
                onClick={() => setTab("company")}
                title="Company setting"
                description="Manage company details"
              />
              <SettingsNavItem
                active={tab === "security"}
                onClick={() => setTab("security")}
                title="Security settings"
                description="Manage 2FA and account security"
              />
              <SettingsNavItem
                active={tab === "ai"}
                onClick={() => setTab("ai")}
                title="AI configuration"
                description="Provider key and models for AI features"
              />
            </>
          }
        >
          {tab === "company" ? (
            <>
              <SettingsPageHeader
                title="Company setting"
                subtitle="Configure organization and platform settings"
              />
              <SettingsGroupList>
                <SettingsSection
                  title="Organisation identity"
                  description="Your organisation's name and logo, printed on the documents, exports and emails it produces."
                >
                  <Field label="Company name" htmlFor="story-company-name" required>
                    <Input id="story-company-name" defaultValue="SurveyFiesta (Pty) Ltd" />
                  </Field>
                </SettingsSection>
                <SettingsSection
                  title="Contact details"
                  description="Where your board members and stakeholders can reach you."
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Field label="Email address" htmlFor="story-email">
                      <Input id="story-email" type="email" placeholder="name@company.com" />
                    </Field>
                    <Field label="Phone number" htmlFor="story-phone">
                      <Input id="story-phone" type="tel" placeholder="+1 555 0100" />
                    </Field>
                  </div>
                </SettingsSection>
                <SettingsSection title="Location and formatting" description="Address and regional timezone.">
                  <Field label="Timezone" htmlFor="story-tz" required>
                    <Select
                      id="story-tz"
                      value={timezone}
                      onValueChange={setTimezone}
                      options={[
                        { value: "Asia/Dhaka", label: "Asia/Dhaka (UTC+06:00)" },
                        { value: "UTC", label: "UTC (UTC+00:00)" },
                      ]}
                    />
                  </Field>
                </SettingsSection>
                <SettingsFooter>
                  <Button type="button">
                    <Save aria-hidden="true" />
                    Update details
                  </Button>
                </SettingsFooter>
              </SettingsGroupList>
            </>
          ) : tab === "security" ? (
            <>
              <SettingsPageHeader title="Security settings" subtitle="Manage 2FA and account security" />
              <SettingsGroupList>
                <SettingsSection
                  title="Authentication policy"
                  description="Global security policies enforced for all users in the organization."
                >
                  <SettingsStatusBanner
                    tone="success"
                    icon={<ShieldCheck />}
                    title="Two-factor authentication is always on"
                    description="Every user signs in with their password and a one-time code emailed to them."
                  />
                </SettingsSection>
                <SettingsSection
                  title="Trusted devices"
                  description="Control whether users can skip 2FA on recognized browsers, and for how long."
                >
                  <SettingsSwitchRow
                    icon={<MonitorCheck />}
                    label="Allow trusted devices"
                    description="After entering a correct code, users can choose to skip the code on that browser for a set time."
                    checked={trustedDevices}
                    onCheckedChange={setTrustedDevices}
                  />
                  {trustedDevices ? (
                    <Field
                      label="Trust lasts for"
                      htmlFor="story-trust-days"
                      description="When it runs out, the browser asks for a code again. Using the device does not extend it."
                    >
                      <Select
                        id="story-trust-days"
                        value={trustDays}
                        onValueChange={setTrustDays}
                        options={[
                          { value: "7", label: "7 days" },
                          { value: "30", label: "30 days" },
                          { value: "90", label: "90 days" },
                        ]}
                      />
                    </Field>
                  ) : null}
                </SettingsSection>
                <SettingsFooter>
                  <Button type="button">
                    <Save aria-hidden="true" />
                    Update details
                  </Button>
                </SettingsFooter>
              </SettingsGroupList>
            </>
          ) : (
            <>
              <SettingsPageHeader
                title="AI configuration"
                subtitle="Your organisation's own AI provider key and models."
                badge={<Badge tone="neutral">View only</Badge>}
              />
              <SettingsStatusBanner
                tone="success"
                icon={<CheckCircle2 />}
                title="AI is configured. Every AI feature your plan includes is available."
              />
            </>
          )}
        </SettingsLayout>
      </div>
    );
  },
};
