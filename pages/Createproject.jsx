import { Button, Card, CardBody, CardHeader, Input, Select, SelectItem, Textarea } from "@heroui/react";
import React, { useState } from "react";

export default function Createproject() {
    const [name, setName] = useState("");
    const [desc, setDesc] = useState("");
    const [visibility, setVisibility] = useState("team");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="px-4 py-6">
      <div className="max-w-3xl mx-auto">
      <Card className="glass-surface border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-6">
      <h2 className="text-xl font-semibold text-[var(--color-text)]">Create a New Project</h2>
      </CardHeader>
      <CardBody className="p-6 pt-0 space-y-4">
      <Input label="Project name" labelPlacement="outside-top" value={name} onValueChange={setName} placeholder="e.g., Website Redesign" classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60", label: "text-[var(--color-text)]" }} />
      <Textarea label="Description" labelPlacement="outside-top" value={desc} onValueChange={setDesc} placeholder="Briefly describe the project" classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60", label: "text-[var(--color-text)]" }} />
      <Select label="Visibility" labelPlacement="outside-top" selectedKeys={visibility ? [visibility] : []} onSelectionChange={(keys) => setVisibility(Array.from(keys)[0] || "")} classNames={{ trigger: "h-12 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="private">Private</SelectItem>
      <SelectItem key="team">Team</SelectItem>
      <SelectItem key="public">Public</SelectItem>
      </Select>
      <div className="flex items-center gap-3 pt-2">
      <Button variant="flat" className="rounded-xl bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]">Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)]">Create Project</Button>
      </div>
      </CardBody>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
