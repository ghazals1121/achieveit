import { Button, Card, CardBody, CardHeader, Chip, Select, SelectItem, Textarea } from "@heroui/react";
import React, { useState } from "react";

export default function Feedback() {
    const [type, setType] = useState("idea");
    const [message, setMessage] = useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="px-4 py-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Feedback form */}
      <Card className="glass-surface border border-[var(--color-border)] rounded-2xl lg:col-span-1">
      <CardHeader className="p-6">
      <h2 className="text-lg font-semibold text-[var(--color-text)]">Send Feedback</h2>
      </CardHeader>
      <CardBody className="p-6 pt-0 space-y-4">
      <Select label="Type" labelPlacement="outside-top" selectedKeys={type ? [type] : []} onSelectionChange={(keys) => setType(Array.from(keys)[0] || "")} classNames={{ trigger: "h-12 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="idea">Idea</SelectItem>
      <SelectItem key="bug">Bug</SelectItem>
      <SelectItem key="other">Other</SelectItem>
      </Select>
      <Textarea label="Message" labelPlacement="outside-top" value={message} onValueChange={setMessage} placeholder="Share your thoughts" classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Button className="w-full rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)]">Submit</Button>
      </CardBody>
      </Card>

      {/* Feedback list */}
      <Card className="glass-surface border border-[var(--color-border)] rounded-2xl lg:col-span-2">
      <CardHeader className="p-6 flex items-center justify-between">
      <h2 className="text-lg font-semibold text-[var(--color-text)]">Recent Feedback</h2>
      <Chip className="rounded-xl bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">12</Chip>
      </CardHeader>
      <CardBody className="p-4 space-y-4">
      {["Dark mode improvements","Bulk edit tasks","Better notifications"].map((f, i) => (
      <div key={i} className="rounded-xl border border-[var(--color-border)] p-4 bg-[var(--color-surface)]">
      <p className="text-sm text-[var(--color-text)]">{f}</p>
      </div>
      ))}
      </CardBody>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
