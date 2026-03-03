import { Button, Card, CardBody, CardHeader, Input, Switch } from "@heroui/react";
import React, { useState } from "react";

export default function Securitysettings() {
    const [current, setCurrent] = useState("");
    const [next, setNext] = useState("");
    const [twoFA, setTwoFA] = useState(false);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="px-4 py-6">
      <div className="max-w-3xl mx-auto">
      <Card className="glass-surface border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-6">
      <h2 className="text-xl font-semibold text-[var(--color-text)]">Security</h2>
      </CardHeader>
      <CardBody className="p-6 pt-0 space-y-4">
      <Input type="password" label="Current password" labelPlacement="outside-top" value={current} onValueChange={setCurrent} classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Input type="password" label="New password" labelPlacement="outside-top" value={next} onValueChange={setNext} classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <div className="flex items-center justify-between py-1">
      <span className="text-sm text-[var(--color-text)]">Two-factor authentication</span>
      <Switch isSelected={twoFA} onValueChange={setTwoFA} color="secondary" />
      </div>
      <div className="flex items-center gap-3 pt-2">
      <Button variant="flat" className="rounded-xl bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]">Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)]">Update Password</Button>
      </div>
      </CardBody>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
