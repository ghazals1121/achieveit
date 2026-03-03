import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Avatar, Button, Card, CardBody, Checkbox, Chip, Input, Select, SelectItem } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Mytasks() {
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("all");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="px-4 py-6">
      <div className="max-w-5xl mx-auto space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
      <Input aria-label="Search my tasks" placeholder="Search tasks..." value={query} onValueChange={setQuery} startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />} classNames={{ base: "flex-1", inputWrapper: "input-focus-primary bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60" }} />
      <Select label="Status" labelPlacement="outside-left" selectedKeys={status ? [status] : []} onSelectionChange={(keys) => setStatus(Array.from(keys)[0] || "")} classNames={{ trigger: "h-12 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="all">All</SelectItem>
      <SelectItem key="todo">To do</SelectItem>
      <SelectItem key="doing">In progress</SelectItem>
      <SelectItem key="done">Done</SelectItem>
      </Select>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)]">Add task</Button>
      </div>

      {/* List */}
      <div className="space-y-3">
      {[1,2,3,4].map((i) => (
      <Card key={i} className="glass-surface border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4 flex items-center gap-3">
      <Checkbox aria-label={`Select task ${i}`} />
      <div className="flex-1">
      <p className="text-sm text-[var(--color-text)]">My task {i}</p>
      <div className="flex items-center gap-2 mt-1">
      <Chip className="rounded-xl bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]" size="sm">{i % 2 ? 'In progress' : 'To do'}</Chip>
      <span className="text-xs text-[var(--color-text)]/70">Today</span>
      </div>
      </div>
      <Avatar name="JD" size="sm" className="text-[var(--color-text)]" />
      </CardBody>
      </Card>
      ))}
      </div>
      </div>
      </section>
      </div>
    </div>
  );
}
