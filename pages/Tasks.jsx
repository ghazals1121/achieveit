import { AdjustmentsHorizontalIcon, ArrowRightIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Avatar, Button, Checkbox, Chip, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Input, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Tasks() {
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("all");
    const filteredCount = useMemo(() => Math.floor(24 - (query ? query.length % 5 : 0)), [query]);
    const [selected, setSelected] = useState(new Set());
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="px-4 pt-4">
      <div className="max-w-7xl mx-auto flex flex-col gap-4">
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
      <Input
      aria-label="Search tasks"
      placeholder="Search tasks by title..."
      value={query}
      onValueChange={setQuery}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      classNames={{
      base: "flex-1",
      inputWrapper: "input-focus-primary bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
      }}
      />
      <Select
      aria-label="Status filter"
      label="Status"
      selectedKeys={status ? [status] : []}
      onSelectionChange={(keys) => setStatus(Array.from(keys)[0] || "")}
      classNames={{
      trigger: "h-12 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl",
      label: "text-[var(--color-text)]",
      value: "text-[var(--color-text)]"
      }}
      >
      <SelectItem key="all">All</SelectItem>
      <SelectItem key="todo">To do</SelectItem>
      <SelectItem key="doing">In progress</SelectItem>
      <SelectItem key="done">Done</SelectItem>
      </Select>
      <Dropdown>
      <DropdownTrigger>
      <Button variant="flat" className="rounded-xl bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]">
      <div className="flex items-center gap-2">
      <AdjustmentsHorizontalIcon className="w-4 h-4 text-[var(--color-text)]" />
      <span className="text-sm text-[var(--color-text)]">More filters</span>
      </div>
      </Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="More filters" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl" }}>
      <DropdownItem key="assignee">Assignee</DropdownItem>
      <DropdownItem key="priority">Priority</DropdownItem>
      <DropdownItem key="due">Due date</DropdownItem>
      </DropdownMenu>
      </Dropdown>
      </div>
      <div className="flex items-center gap-2">
      <Chip className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{filteredCount} Results</Chip>
      <span className="text-xs text-[var(--color-text)]/70">Showing tasks matching your filters</span>
      </div>
      </div>
      </section>
  <section className="px-4 pb-8">
      <div className="max-w-7xl mx-auto">
      <Table aria-label="Tasks table" className="backdrop-blur-sm bg-[var(--color-surface)]/60 rounded-2xl border border-[var(--color-border)]">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">TASK</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ASSIGNEE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)] text-right">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {[1,2,3,4,5,6].map((i) => (
      <TableRow key={i}>
      <TableCell className="text-[var(--color-text)]">
      <div className="flex items-center gap-3">
      <Checkbox aria-label={`Select task ${i}`} />
      <div>
      <p className="text-[var(--color-text)] font-medium">Task {i}</p>
      <p className="text-[var(--color-text)]/70 text-xs">Due in {2 + i} days</p>
      </div>
      </div>
      </TableCell>
      <TableCell className="text-[var(--color-text)]">
      <div className="flex items-center gap-2">
      <Avatar size="sm" radius="full" name="AL" className="text-[var(--color-text)]" />
      <span className="text-sm text-[var(--color-text)]">Alex Lee</span>
      </div>
      </TableCell>
      <TableCell>
      <Chip className="rounded-xl bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]" size="sm">{i % 3 === 0 ? 'Done' : i % 2 === 0 ? 'In progress' : 'To do'}</Chip>
      </TableCell>
      <TableCell>
      <div className="flex justify-end">
      <Button as="a" href={`/tasks/${i}`} size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)]">
      View <ArrowRightIcon className="w-4 h-4 ml-1 text-[var(--color-text)]" />
      </Button>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </div>
      </section>
      </div>
    </div>
  );
}
