import { Avatar, Button, Card, CardBody, CardHeader, Input, Textarea } from "@heroui/react";
import React, { useState } from "react";

export default function Profilesettings() {
    const [name, setName] = useState("John Doe");
    const [email, setEmail] = useState("john@example.com");
    const [bio, setBio] = useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="px-4 py-6">
      <div className="max-w-3xl mx-auto">
      <Card className="glass-surface border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-6">
      <h2 className="text-xl font-semibold text-[var(--color-text)]">Profile</h2>
      </CardHeader>
      <CardBody className="p-6 pt-0 space-y-4">
      <div className="flex items-center gap-4">
      <Avatar name="JD" className="text-[var(--color-text)] w-14 h-14" />
      <Button variant="flat" className="rounded-xl bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]">Upload</Button>
      </div>
      <Input label="Full name" labelPlacement="outside-top" value={name} onValueChange={setName} placeholder="John Doe" classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Input label="Email" labelPlacement="outside-top" value={email} onValueChange={setEmail} placeholder="john@example.com" classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Textarea label="Bio" labelPlacement="outside-top" value={bio} onValueChange={setBio} placeholder="Tell us about you" classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <div className="flex items-center gap-3 pt-2">
      <Button variant="flat" className="rounded-xl bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)]">Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)]">Save</Button>
      </div>
      </CardBody>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
