import { Avatar, Button, Card, CardBody, Checkbox, Chip, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from "@heroui/react";
import React, { useState } from "react";

export default function Notifications() {
    const [allSelected, setAllSelected] = useState(false);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="px-4 py-6">
      <div className="max-w-5xl mx-auto space-y-4">
      <div className="flex items-center gap-3">
      <Dropdown>
      <DropdownTrigger>
      <Button variant="flat" className="rounded-xl bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]">Mark as...</Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Mark notifications" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl" }}>
      <DropdownItem key="read">Mark all as read</DropdownItem>
      <DropdownItem key="unread">Mark all as unread</DropdownItem>
      </DropdownMenu>
      </Dropdown>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)]">Clear All</Button>
      </div>

      <div className="space-y-3">
      {[1,2,3,4].map((i) => (
      <Card key={i} className="glass-surface border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4 flex items-start gap-3">
      <Checkbox className="mt-1" />
      <Avatar name="JD" size="sm" className="text-[var(--color-text)]" />
      <div className="flex-1">
      <p className="text-sm text-[var(--color-text)]"><span className="font-semibold text-[var(--color-text)]">John Doe</span> mentioned you in a comment.</p>
      <div className="flex items-center gap-2 mt-1">
      <Chip className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]" size="sm">New</Chip>
      <span className="text-xs text-[var(--color-text)]/70">2h ago</span>
      </div>
      </div>
      <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]">View</Button>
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
