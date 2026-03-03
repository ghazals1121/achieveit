import { Button, Card, CardBody, CardHeader, Checkbox, Input, Link } from "@heroui/react";
import React, { useState } from "react";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="px-4 py-16 w-full">
      <div className="max-w-md mx-auto w-full">
      <Card className="glass-surface border border-[var(--color-border)] rounded-2xl shadow-primary">
      <CardHeader className="p-6 text-center">
      <h2 className="text-2xl font-semibold text-[var(--color-text)]">Welcome Back</h2>
      <p className="text-sm text-[var(--color-text)]/75 mt-1">Sign in to your account</p>
      </CardHeader>
      <CardBody className="p-6 pt-0 space-y-4">
      <Input label="Email" labelPlacement="outside-top" value={email} onValueChange={setEmail} placeholder="you@example.com" classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Input type="password" label="Password" labelPlacement="outside-top" value={password} onValueChange={setPassword} placeholder="••••••••" classNames={{ inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <div className="flex items-center justify-between">
      <Checkbox className="text-[var(--color-text)]">Remember me</Checkbox>
      <Link href="#" className="text-sm text-[var(--color-primary)]">Forgot password?</Link>
      </div>
      <Button className="w-full rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)]">Sign in</Button>
      <p className="text-xs text-center text-[var(--color-text)]/70">Don't have an account? <Link href="/signup" className="text-[var(--color-primary)]">Sign up</Link></p>
      </CardBody>
      </Card>
      </div>
      </section>
          );

      </div>
    </div>
  );
}
