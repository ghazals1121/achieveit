import { AdjustmentsHorizontalIcon, ArrowRightIcon, MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/24/outline";
import { Avatar, Button, Chip, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Textarea } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Projects() {
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("all");
    const [open, setOpen] = useState(false);
    const filteredCount = useMemo(() => {
      return Math.floor(12 - (query ? query.length % 3 : 0));
    }, [query]);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="px-4 pt-4">
      <div className="max-w-7xl mx-auto flex flex-col gap-4">
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
      <Input
      aria-label="Search projects"
      placeholder="Search projects by name..."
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
      <SelectItem key="active">Active</SelectItem>
      <SelectItem key="archived">Archived</SelectItem>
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
      <DropdownItem key="owner">Owner</DropdownItem>
      <DropdownItem key="team">Team</DropdownItem>
      <DropdownItem key="date">Date created</DropdownItem>
      </DropdownMenu>
      </Dropdown>
      <Button onPress={() => setOpen(true)} className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)]">
      <PlusIcon className="w-4 h-4 mr-1 text-[var(--color-text)]" /> New Project
      </Button>
      </div>
      <div className="flex items-center gap-2">
      <Chip className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{filteredCount} Results</Chip>
      <span className="text-xs text-[var(--color-text)]/70">Showing projects matching your filters</span>
      </div>
      </div>
      </section>
  <section className="px-4 pb-8">
      <div className="max-w-7xl mx-auto">
      <Table aria-label="Projects table" className="backdrop-blur-sm bg-[var(--color-surface)]/60 rounded-2xl border border-[var(--color-border)]">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">PROJECT</TableColumn>
      <TableColumn className="text-[var(--color-text)]">OWNER</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)] text-right">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {[1,2,3,4,5].map((i) => (
      <TableRow key={i}>
      <TableCell className="text-[var(--color-text)]">
      <div className="flex items-center gap-3">
      <Avatar radius="lg" name={`P${i}`} className="text-[var(--color-text)]" />
      <div>
      <p className="text-[var(--color-text)] font-medium">Project {i}</p>
      <p className="text-[var(--color-text)]/70 text-xs">Updated today</p>
      </div>
      </div>
      </TableCell>
      <TableCell className="text-[var(--color-text)]">
      <div className="flex items-center gap-2">
      <Avatar size="sm" radius="full" name="JD" className="text-[var(--color-text)]" />
      <span className="text-sm text-[var(--color-text)]">John Doe</span>
      </div>
      </TableCell>
      <TableCell>
      <Chip className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]" size="sm">Active</Chip>
      </TableCell>
      <TableCell>
      <div className="flex justify-end">
      <Button as="a" href={`/projects/${i}`} size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)]">
      View <ArrowRightIcon className="w-4 h-4 ml-1 text-[var(--color-text)]" />
      </Button>
      </div>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>

      {/* Create Project Modal */}
      <Modal isOpen={open} onClose={() => setOpen(false)} classNames={{ base: "bg-[var(--color-background)] text-[var(--color-text)] rounded-2xl" }}>
      <ModalContent>
      <ModalHeader className="text-[var(--color-text)]">Create Project</ModalHeader>
      <ModalBody className="space-y-4">
      <Input label="Name" labelPlacement="outside" placeholder="Project name" classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60", label: "text-[var(--color-text)]" }} />
      <Textarea label="Description" labelPlacement="outside" placeholder="Brief description" classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60", label: "text-[var(--color-text)]" }} />
      </ModalBody>
      <ModalFooter>
      <Button variant="flat" className="rounded-xl bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]" onPress={() => setOpen(false)}>Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)]" onPress={() => setOpen(false)}>Create</Button>
      </ModalFooter>
      </ModalContent>
      </Modal>
      </div>
      </section>
      </div>
    </div>
  );
}
