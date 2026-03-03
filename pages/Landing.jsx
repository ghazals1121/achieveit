import { CalendarIcon, FireIcon, MagnifyingGlassIcon, PaperAirplaneIcon, StarIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardHeader, Chip, Image, Input, Progress } from "@heroui/react";
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Landing() {
    const [email, setEmail] = useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="px-4 py-10 sm:py-14 lg:py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      {/* Hero Copy & CTA */}
      <Card className="glass-surface border border-[var(--color-border)] rounded-2xl shadow-primary">
      <CardBody className="p-6 md:p-10 space-y-6">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-[var(--color-text)]">AchieveIt — Plan, track, and ship together</h1>
      <p className="text-sm sm:text-base text-[var(--color-text)]/85">Collaborate with your team, stay aligned, and deliver faster. Powerful project and task management designed for modern teams.</p>
      <div className="flex flex-col sm:flex-row gap-3">
      <Input
      aria-label="Email"
      placeholder="Enter your email to get started"
      value={email}
      onValueChange={setEmail}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      classNames={{
      base: "flex-1",
      inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
      }}
      />
      <Link to="/signup" className="sm:w-auto w-full">
      <Button size="md" className="w-full sm:w-auto rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-light)] transition-colors">Get started</Button>
      </Link>
      </div>
      <div className="flex items-center gap-3 pt-2">
      <PaperAirplaneIcon className="w-5 h-5 text-[var(--color-accent)]" />
      <span className="text-xs sm:text-sm text-[var(--color-text)]/75">No credit card required. Free plan available.</span>
      </div>
      </CardBody>
      </Card>

      {/* Illustration */}
      <Card className="glass-surface border border-[var(--color-border)] rounded-2xl shadow-primary">
      <CardBody className="p-4">
      <Image
      src="https://pixabay.com/get/gde30ebad35cfa23db5b9a83c8c40dae8c38241ddb6bb9422bb38a75c577141b34e4c6254e70977018aa44dd497063e12_640.jpg"
      alt="Team planning and productivity"
      className="w-full h-[360px] md:h-[420px] object-cover rounded-xl"
      removeWrapper
      />
      </CardBody>
      </Card>
      </div>
      </section>

  <section className="px-4">
      <div className="max-w-7xl mx-auto">
      <div className="mb-6">
      <h2 className="text-2xl font-bold text-[var(--color-text)]">Why AchieveIt</h2>
      <p className="text-sm text-[var(--color-text)]/75">Built to help teams plan, focus, and ship work that matters.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[{
      icon: <FireIcon className="w-7 h-7 text-[var(--color-accent)]" />, title: 'Move faster', desc: 'Streamlined workflows and clear priorities so teams stay unblocked.'
      },{
      icon: <StarIcon className="w-7 h-7 text-[var(--color-primary)]" />, title: 'Stay aligned', desc: 'Share goals, milestones, and progress to keep everyone on the same page.'
      },{
      icon: <CalendarIcon className="w-7 h-7 text-[var(--color-secondary)]" />, title: 'Hit your deadlines', desc: 'Smart reminders and tracking ensure nothing slips through.'
      }].map((f, idx) => (
      <Card key={idx} className="glass-surface border border-[var(--color-border)] rounded-2xl hover:shadow-primary transition-all duration-200">
      <CardHeader className="flex items-center gap-3 p-5">
      {f.icon}
      <div className="flex items-center gap-2">
      <h3 className="text-lg font-semibold text-[var(--color-text)]">{f.title}</h3>
      <Chip className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]" size="sm">New</Chip>
      </div>
      </CardHeader>
      <CardBody className="px-5 pb-5">
      <p className="text-sm text-[var(--color-text)]/80 mb-4">{f.desc}</p>
      <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)] hover:bg-[var(--color-primary)]/10">Learn more</Button>
      </CardBody>
      </Card>
      ))}
      </div>
      </div>
      </section>
  <section className="px-4 pb-10 sm:pb-14 lg:pb-20">
      <div className="max-w-7xl mx-auto">
      <div className="mb-6 flex items-end justify-between">
      <div>
      <h2 className="text-2xl font-bold text-[var(--color-text)]">Get a quick sense of progress</h2>
      <p className="text-sm text-[var(--color-text)]/75">Track milestones at a glance.</p>
      </div>
      <Chip className="rounded-xl bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">Live</Chip>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[{title:'Sprint Completion', val:72, color:'var(--color-primary)'},{title:'Bugs Resolved', val:58, color:'var(--color-accent)'},{title:'Tasks Done', val:81, color:'var(--color-secondary)'}].map((s, i) => (
      <Card key={i} className="glass-surface border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-5">
      <h3 className="text-lg font-semibold text-[var(--color-text)]">{s.title}</h3>
      </CardHeader>
      <CardBody className="px-5 pb-5 space-y-3">
      <Progress
      aria-label={s.title}
      value={s.val}
      className="w-full"
      classNames={{
      indicator: `bg-[${s.color}] rounded-lg`,
      track: "bg-[var(--color-border)] rounded-lg"
      }}
      />
      <p className="text-sm text-[var(--color-text)]/80">{s.val}%</p>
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
