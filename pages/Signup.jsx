import { Button, Card, CardBody, CardHeader, Checkbox, Input, Link } from "@heroui/react";
import React, { useState } from "react";

export default function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [agree, setAgree] = useState(false);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="px-4 py-16 w-full">
      <div className="max-w-md mx-auto w-full">
      <Card className="glass-surface border border-[var(--color-border)] rounded-2xl shadow-primary">
      <CardHeader className="p-6 text-center">
      <h2 className="text-2xl font-semibold text-[var(--color-text)]">Create Your Account</h2>
      <p className="text-sm text-[var(--color-text)]/75 mt-1">Start organizing your work today</p>
      </CardHeader>
      <CardBody className="p-6 pt-0 space-y-4">
      <Input label="Full name" labelPlacement="outside-top" value={name} onValueChange={setName} placeholder="Jane Smith" classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Input label="Email" labelPlacement="outside-top" value={email} onValueChange={setEmail} placeholder="you@example.com" classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Input type="password" label="Password" labelPlacement="outside-top" value={password} onValueChange={setPassword} placeholder="••••••••" classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <div className="flex items-center gap-2">
      <Checkbox isSelected={agree} onValueChange={setAgree} className="text-[var(--color-text)]" />
      <p className="text-xs text-[var(--color-text)]/75">I agree to the <Link href="#" className="text-[var(--color-primary)]">Terms</Link> and <Link href="#" className="text-[var(--color-primary)]">Privacy Policy</Link>.</p>
      </div>
      <Button isDisabled={!agree} className="w-full rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)]">Create account</Button>
      <p className="text-xs text-center text-[var(--color-text)]/70">Already have an account? <Link href="/login" className="text-[var(--color-primary)]">Sign in</Link></p>
      </CardBody>
      </Card>
      </div>
      </section>
          );

      </div>
    </div>
  );
}
