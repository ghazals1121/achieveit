import { Button, Card, CardBody, CardHeader, Checkbox, Input, Select, SelectItem, Textarea } from "@heroui/react";
import React, { useState } from "react";

export default function Createtask() {
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const [priority, setPriority] = useState("medium");
    const [status, setStatus] = useState("todo");
    const [urgent, setUrgent] = useState(false);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="px-4 py-6">
      <div className="max-w-3xl mx-auto">
      <Card className="glass-surface border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-6">
      <h2 className="text-xl font-semibold text-[var(--color-text)]">Create a New Task</h2>
      </CardHeader>
      <CardBody className="p-6 pt-0 space-y-4">
      <Input label="Title" labelPlacement="outside-top" value={title} onValueChange={setTitle} placeholder="e.g., Draft release notes" classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60", label: "text-[var(--color-text)]" }} />
      <Textarea label="Description" labelPlacement="outside-top" value={desc} onValueChange={setDesc} placeholder="What needs to be done?" classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60", label: "text-[var(--color-text)]" }} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Select label="Priority" labelPlacement="outside-top" selectedKeys={priority ? [priority] : []} onSelectionChange={(keys) => setPriority(Array.from(keys)[0] || "")} classNames={{ trigger: "h-12 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="low">Low</SelectItem>
      <SelectItem key="medium">Medium</SelectItem>
      <SelectItem key="high">High</SelectItem>
      </Select>
      <Select label="Status" labelPlacement="outside-top" selectedKeys={status ? [status] : []} onSelectionChange={(keys) => setStatus(Array.from(keys)[0] || "")} classNames={{ trigger: "h-12 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="todo">To do</SelectItem>
      <SelectItem key="doing">In progress</SelectItem>
      <SelectItem key="done">Done</SelectItem>
      </Select>
      </div>
      <Checkbox isSelected={urgent} onValueChange={setUrgent} className="text-[var(--color-text)]">Mark as urgent</Checkbox>
      <div className="flex items-center gap-3 pt-2">
      <Button variant="flat" className="rounded-xl bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]">Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)]">Create Task</Button>
      </div>
      </CardBody>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
