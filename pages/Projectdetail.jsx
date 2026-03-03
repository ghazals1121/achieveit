import { useParams } from "react-router-dom";
import { Avatar, Breadcrumbs, Button, Card, CardBody, CardHeader, Chip, Input, Link, Select, SelectItem, Tab, Tabs, Textarea } from "@heroui/react";
import React, { useState } from "react";

export default function Projectdetail() {
    const [taskStatus, setTaskStatus] = useState("all");
    const [comment, setComment] = useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="px-4 pt-4">
      <div className="max-w-7xl mx-auto space-y-4">
      <Breadcrumbs className="text-[var(--color-text)]">
      <Link href="/projects" className="text-[var(--color-text)]">Projects</Link>
      <span className="text-[var(--color-text)]">Project Alpha</span>
      </Breadcrumbs>

      <Card className="glass-surface border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 flex flex-col md:flex-row items-start md:items-center gap-5">
      <Avatar name="PA" className="text-[var(--color-text)] w-14 h-14" radius="lg" />
      <div className="flex-1">
      <h1 className="text-2xl font-semibold text-[var(--color-text)]">Project Alpha</h1>
      <p className="text-sm text-[var(--color-text)]/75 mt-1">Improving onboarding experience across web and mobile.</p>
      <div className="flex items-center gap-2 mt-3">
      <Chip className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]" size="sm">Active</Chip>
      <Chip className="rounded-xl bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]" size="sm">Q2</Chip>
      </div>
      </div>
      <div className="flex gap-2">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)]">New Task</Button>
      <Button variant="flat" className="rounded-xl bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]">Share</Button>
      </div>
      </CardBody>
      </Card>
      </div>
      </section>
  <section className="px-4 pb-8">
      <div className="max-w-7xl mx-auto">
      <Tabs
      classNames={{
      tabList: "bg-[var(--color-surface)]/60 rounded-xl p-1 mb-4",
      cursor: "bg-[var(--color-primary)] rounded-lg",
      tab: "rounded-lg text-[var(--color-text)]",
      }}
      >
      <Tab key="overview" title="Overview">
      <Card className="glass-surface border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 space-y-4">
      <div className="flex items-center gap-3">
      <Avatar name="PA" size="sm" className="text-[var(--color-text)]" />
      <Chip className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]" size="sm">Active</Chip>
      </div>
      <p className="text-sm text-[var(--color-text)]/80">Project Alpha focuses on improving activation. Key milestone due end of month.</p>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)] w-fit">View roadmap</Button>
      </CardBody>
      </Card>
      </Tab>
      <Tab key="tasks" title="Tasks">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 space-y-3">
      <Select label="Status" labelPlacement="outside-top" selectedKeys={[taskStatus]} onSelectionChange={(keys) => setTaskStatus(Array.from(keys)[0] || "")}
      classNames={{ trigger: "h-12 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="all">All</SelectItem>
      <SelectItem key="todo">To do</SelectItem>
      <SelectItem key="doing">In progress</SelectItem>
      <SelectItem key="done">Done</SelectItem>
      </Select>
      </div>
      <div className="lg:col-span-2 space-y-3">
      {["Design mockups", "Write docs", "QA signoff"].map((t, i) => (
      <Card key={i} className="glass-surface border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4 flex items-center justify-between">
      <span className="text-sm text-[var(--color-text)]">{t}</span>
      <Chip className="rounded-xl bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]" size="sm">{i === 2 ? "Done" : "In progress"}</Chip>
      </CardBody>
      </Card>
      ))}
      </div>
      </div>
      </Tab>
      <Tab key="team" title="Team">
      <Card className="glass-surface border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 space-y-4">
      <div className="flex flex-wrap gap-4">
      {["JD","AL","MS","KT"].map((n, i) => (
      <div key={i} className="flex items-center gap-2">
      <Avatar name={n} className="text-[var(--color-text)]" />
      <span className="text-sm text-[var(--color-text)]/85">Member {i+1}</span>
      </div>
      ))}
      </div>
      <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)] w-fit">Invite</Button>
      </CardBody>
      </Card>
      </Tab>
      <Tab key="comments" title="Comments">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-3">
      {[1,2].map((i) => (
      <Card key={i} className="glass-surface border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4">
      <div className="flex items-start gap-3">
      <Avatar name="JD" size="sm" className="text-[var(--color-text)]" />
      <div>
      <p className="text-sm text-[var(--color-text)]"><span className="font-semibold text-[var(--color-text)]">John Doe</span> — Looks great! Let's proceed.</p>
      <Chip className="mt-2 rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]" size="sm">Maintainer</Chip>
      </div>
      </div>
      </CardBody>
      </Card>
      ))}
      </div>
      <div className="lg:col-span-1">
      <Card className="glass-surface border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4 space-y-3">
      <Textarea label="Add a comment" labelPlacement="outside-top" value={comment} onValueChange={setComment} placeholder="Share your thoughts" classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60", label: "text-[var(--color-text)]" }} />
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)] w-full">Comment</Button>
      </CardBody>
      </Card>
      </div>
      </div>
      </Tab>
      </Tabs>
      </div>
      </section>

      </div>
    </div>
  );
}
