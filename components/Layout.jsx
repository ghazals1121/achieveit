
        import React, { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenuToggle, NavbarMenu, NavbarMenuItem, Input, Switch, Dropdown, DropdownMenu, DropdownItem, DropdownTrigger, Avatar, Badge, Button, Card } from "@heroui/react";
import { 
  HomeIcon,
  BellIcon,
  MagnifyingGlassIcon,
  UserIcon,
  CheckIcon,
  Cog6ToothIcon,
  ChatBubbleLeftIcon,
  StarIcon,
  PlusIcon
} from "@heroicons/react/24/outline";
        export default function Layout({ children }) {
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [isLight, setIsLight] = useState(false);
  const [notifications] = useState(3);

  const handleThemeToggle = (val) => {
  setIsLight(val);
  };

  useEffect(() => {
  const root = document.documentElement;
  if (isLight) {
  root.setAttribute('data-theme', 'light');
  } else {
  root.removeAttribute('data-theme');
  }
  }, [isLight]);

  const navItems = useMemo(() => [
  { path: '/', label: 'Home', icon: <HomeIcon className='w-5 h-5 text-[var(--color-text)]' /> },
  { path: '/projects', label: 'Projects', icon: <StarIcon className='w-5 h-5 text-[var(--color-text)]' /> },
  { path: '/project', label: 'Create Project', icon: <PlusIcon className='w-5 h-5 text-[var(--color-text)]' /> },
  { path: '/tasks', label: 'Tasks', icon: <CheckIcon className='w-5 h-5 text-[var(--color-text)]' /> },
  { path: '/task', label: 'Create Task', icon: <PlusIcon className='w-5 h-5 text-[var(--color-text)]' /> },
  { path: '/my-tasks', label: 'My Tasks', icon: <UserIcon className='w-5 h-5 text-[var(--color-text)]' /> },
  { path: '/notifications', label: 'Notifications', icon: <BellIcon className='w-5 h-5 text-[var(--color-text)]' /> },
  { path: '/settings', label: 'Settings', icon: <Cog6ToothIcon className='w-5 h-5 text-[var(--color-text)]' /> },
  { path: '/feedback', label: 'Feedback', icon: <ChatBubbleLeftIcon className='w-5 h-5 text-[var(--color-text)]' /> },
  { path: '/login', label: 'Login', icon: <UserIcon className='w-5 h-5 text-[var(--color-text)]' /> },
  { path: '/signup', label: 'Signup', icon: <UserIcon className='w-5 h-5 text-[var(--color-text)]' /> }
  ], [location.pathname]);
        return (
            <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
    <div className="flex min-h-screen">
    {/* Sidebar */}
    <aside className="hidden md:flex md:w-64 md:flex-col md:gap-4 p-4">
    <Card className="glass-surface border border-[var(--color-border)] rounded-2xl p-4 h-full shadow-primary">
    <div className="flex items-center gap-2 mb-6">
    <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)] flex items-center justify-center text-[var(--color-text)] font-bold">A</div>
    <span className="text-lg font-semibold text-[var(--color-text)]">AchieveIt</span>
    </div>
    <nav className="flex flex-col gap-1">
    {navItems.map((item) => (
    <NavLink key={item.path} to={item.path} activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]" className="rounded-xl px-3 py-2 hover:bg-[var(--color-primary)]/10 transition-colors flex items-center gap-3">
    {item.icon}
    <span className="text-sm text-[var(--color-text)]">{item.label}</span>
    </NavLink>
    ))}
    </nav>
    <div className="mt-auto pt-6">
    <div className="rounded-xl p-3 bg-[var(--color-surface)] border border-[var(--color-border)]">
    <p className="text-sm font-medium text-[var(--color-text)]">Tip</p>
    <p className="text-xs text-[var(--color-text)]/80 mt-1">Use the global search to quickly jump to projects and tasks.</p>
    </div>
    </div>
    </Card>
    </aside>

    {/* Main content area */}
    <div className="flex-1 flex flex-col">
    {/* Header Bar */}
    <Navbar maxWidth="xl" className="sticky top-0 z-40 bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-border)]">
    <NavbarContent justify="start">
    <NavbarMenuToggle className="text-[var(--color-text)] md:hidden" />
    <NavbarBrand className="md:hidden">
    <span className="text-[var(--color-text)] font-semibold">AchieveIt</span>
    </NavbarBrand>
    </NavbarContent>
    <NavbarContent className="gap-3" justify="center">
    <NavbarItem className="hidden sm:block">
    <Input
    aria-label="Search"
    placeholder="Search projects, tasks..."
    value={search}
    onValueChange={setSearch}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    classNames={{
    base: "w-72",
    inputWrapper: "input-focus-primary bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
    }}
    />
    </NavbarItem>
    </NavbarContent>
    <NavbarContent justify="end" className="items-center gap-2">
    <NavbarItem>
    <Switch
    aria-label="Toggle theme"
    isSelected={isLight}
    onValueChange={handleThemeToggle}
    size="sm"
    color="secondary"
    classNames={{
    wrapper: "rounded-xl",
    }}
    >
    <span className="sr-only text-[var(--color-text)]">Theme</span>
    </Switch>
    </NavbarItem>
    <NavbarItem>
    <Dropdown>
    <DropdownTrigger>
    <Button isIconOnly radius="lg" className="relative bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)]">
    <Badge content={notifications} color="danger" placement="top-right">
    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
    </Badge>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="Notifications" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[260px]" }}>
    <DropdownItem key="n1" className="text-[var(--color-text)]">You have {notifications} new alerts</DropdownItem>
    <DropdownItem key="n2" className="text-[var(--color-text)]">Project "Orion" updated</DropdownItem>
    <DropdownItem key="n3" className="text-[var(--color-text)]">2 tasks due today</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarItem>
    <NavbarItem>
    <Dropdown>
    <DropdownTrigger>
    <Button className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl px-2">
    <div className="flex items-center gap-2">
    <Avatar name="JD" size="sm" className="text-[var(--color-text)]" />
    <span className="hidden sm:inline text-sm text-[var(--color-text)]">John Doe</span>
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="User menu" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[220px]" }}>
    <DropdownItem key="profile" className="text-[var(--color-text)]">Profile</DropdownItem>
    <DropdownItem key="settings" className="text-[var(--color-text)]">Settings</DropdownItem>
    <DropdownItem key="logout" color="danger" className="text-[var(--color-text)]">Logout</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarItem>
    </NavbarContent>
    <NavbarMenu className="bg-[var(--color-background)]/90 backdrop-blur-md border-t border-[var(--color-border)] md:hidden">
    {navItems.map((item) => (
    <NavbarMenuItem key={item.path}>
    <NavLink to={item.path} activeClassName="text-[var(--color-primary-light)]" className="flex items-center gap-3 px-2 py-2 rounded-xl text-[var(--color-text)] hover:bg-[var(--color-primary)]/10">
    {item.icon}
    <span className="text-[var(--color-text)]">{item.label}</span>
    </NavLink>
    </NavbarMenuItem>
    ))}
    </NavbarMenu>
    </Navbar>

    {/* Content */}
    <main className="flex-1 p-4 sm:p-6 lg:p-8">
    {children}
    </main>
    </div>
    </div>
    </div>
        );
        }
