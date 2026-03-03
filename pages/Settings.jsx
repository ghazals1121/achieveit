import { Button, Card, CardBody, Select, SelectItem, Switch, Tab, Tabs } from "@heroui/react";
import React, { useState } from "react";

export default function Settings() {
    const [emailNotif, setEmailNotif] = useState(true);
    const [view, setView] = useState("projects");
    const [tz, setTz] = useState("utc");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="px-4 py-6">
      <div className="max-w-5xl mx-auto">
      <Tabs classNames={{ tabList: "bg-[var(--color-surface)]/60 rounded-xl p-1 mb-4", cursor: "bg-[var(--color-primary)] rounded-lg", tab: "rounded-lg text-[var(--color-text)]" }}>
      <Tab key="general" title="General">
      <Card className="glass-surface border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 space-y-5">
      <div className="flex items-center justify-between">
      <div>
      <p className="text-sm font-medium text-[var(--color-text)]">Enable email notifications</p>
      <p className="text-xs text-[var(--color-text)]/70">Receive updates about tasks and projects</p>
      </div>
      <Switch isSelected={emailNotif} onValueChange={setEmailNotif} color="secondary" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Select label="Default view" labelPlacement="outside-top" selectedKeys={view ? [view] : []} onSelectionChange={(keys) => setView(Array.from(keys)[0] || "")} classNames={{ trigger: "h-12 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="projects">Projects</SelectItem>
      <SelectItem key="tasks">Tasks</SelectItem>
      </Select>
      <Select label="Timezone" labelPlacement="outside-top" selectedKeys={tz ? [tz] : []} onSelectionChange={(keys) => setTz(Array.from(keys)[0] || "")} classNames={{ trigger: "h-12 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="utc">UTC</SelectItem>
      <SelectItem key="pst">PST</SelectItem>
      <SelectItem key="est">EST</SelectItem>
      </Select>
      </div>
      <div className="flex items-center gap-3">
      <Button variant="flat" className="rounded-xl bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]">Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)]">Save changes</Button>
      </div>
      </CardBody>
      </Card>
      </Tab>
      <Tab key="billing" title="Billing">
      <Card className="glass-surface border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6">
      <p className="text-sm text-[var(--color-text)]/80">Billing settings are not configured in this prototype.</p>
      </CardBody>
      </Card>
      </Tab>
      </Tabs>
      </div>
      </section>
      </div>
    </div>
  );
}
