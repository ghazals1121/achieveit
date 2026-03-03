import { useParams } from "react-router-dom";
import { Avatar, Breadcrumbs, Button, Card, CardBody, CardHeader, Chip, Input, Link, Select, SelectItem, Textarea } from "@heroui/react";
import React, { useState } from "react";

export default function Projecttaskdetail() {
    const [status, setStatus] = useState("doing");
    const [title, setTitle] = useState("Refactor API layer");
    const [details, setDetails] = useState("");
    const [priority, setPriority] = useState("medium");
    const [assignee, setAssignee] = useState("jd");
    const [newComment, setNewComment] = useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="px-4 pt-4">
      <div className="max-w-7xl mx-auto space-y-4">
      <Breadcrumbs className="text-[var(--color-text)]">
      <Link href="/projects" className="text-[var(--color-text)]">Projects</Link>
      <Link href="/projects/1" className="text-[var(--color-text)]">Project Alpha</Link>
      <span className="text-[var(--color-text)]">Task 4</span>
      </Breadcrumbs>

      <Card className="glass-surface border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 flex flex-col md:flex-row items-start md:items-center gap-5">
      <div className="flex-1">
      <h1 className="text-2xl font-semibold text-[var(--color-text)]">Refactor API layer</h1>
      <p className="text-sm text-[var(--color-text)]/75 mt-1">In Project Alpha</p>
      </div>
      <div className="flex items-center gap-3 w-full md:w-auto">
      <Select label="Status" labelPlacement="outside-left" selectedKeys={[status]} onSelectionChange={(keys) => setStatus(Array.from(keys)[0] || "")} classNames={{ trigger: "h-11 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl min-w-[160px]", label: "text-[var(--color-text)]" }}>
      <SelectItem key="todo">To do</SelectItem>
      <SelectItem key="doing">In progress</SelectItem>
      <SelectItem key="done">Done</SelectItem>
      </Select>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)]">Save</Button>
      </div>
      </CardBody>
      </Card>
      </div>
      </section>
  <section className="px-4 pb-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Properties */}
      <Card className="glass-surface border border-[var(--color-border)] rounded-2xl lg:col-span-2">
      <CardHeader className="p-6">
      <h3 className="text-lg font-semibold text-[var(--color-text)]">Properties</h3>
      </CardHeader>
      <CardBody className="p-6 pt-0 space-y-4">
      <Input label="Title" labelPlacement="outside-top" value={title} onValueChange={setTitle} classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Textarea label="Details" labelPlacement="outside-top" value={details} onValueChange={setDetails} classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Select label="Priority" labelPlacement="outside-top" selectedKeys={priority ? [priority] : []} onSelectionChange={(keys) => setPriority(Array.from(keys)[0] || "")} classNames={{ trigger: "h-12 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="low">Low</SelectItem>
      <SelectItem key="medium">Medium</SelectItem>
      <SelectItem key="high">High</SelectItem>
      </Select>
      <Select label="Assignee" labelPlacement="outside-top" selectedKeys={assignee ? [assignee] : []} onSelectionChange={(keys) => setAssignee(Array.from(keys)[0] || "")} classNames={{ trigger: "h-12 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="jd">John Doe</SelectItem>
      <SelectItem key="al">Alex Lee</SelectItem>
      <SelectItem key="ms">Maria Silva</SelectItem>
      </Select>
      </div>
      <div className="flex items-center gap-3">
      <Button variant="flat" className="rounded-xl bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]">Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)]">Update</Button>
      </div>
      </CardBody>
      </Card>

      {/* Comments */}
      <div className="lg:col-span-1 flex flex-col gap-6">
      <Card className="glass-surface border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-6">
      <h3 className="text-lg font-semibold text-[var(--color-text)]">Comments</h3>
      </CardHeader>
      <CardBody className="p-4 space-y-4">
      {[1,2].map((i) => (
      <div key={i} className="flex items-start gap-3">
      <Avatar name="MS" size="sm" className="text-[var(--color-text)]" />
      <div>
      <p className="text-sm text-[var(--color-text)]"><span className="font-semibold text-[var(--color-text)]">Maria Silva</span> — Great progress so far.</p>
      <Chip className="mt-2 rounded-xl bg-[var(--color-accent)]/15 text-[var(--color-accent)]" size="sm">Maintainer</Chip>
      </div>
      </div>
      ))}
      </CardBody>
      </Card>

      <Card className="glass-surface border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4 space-y-3">
      <Textarea label="New comment" labelPlacement="outside-top" value={newComment} onValueChange={setNewComment} placeholder="Write a comment... use @ to mention" classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60", label: "text-[var(--color-text)]" }} />
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)] w-full">Post</Button>
      </CardBody>
      </Card>
      </div>
      </div>
      </section>

      </div>
    </div>
  );
}
