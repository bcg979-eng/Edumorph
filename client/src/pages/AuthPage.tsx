import { LockKeyhole, Mail, User, UserPlus } from "lucide-react";
import { FormEvent, ReactNode, useState } from "react";
import { Button } from "../components/ui/Button";
import { Card, CardContent } from "../components/ui/Card";
import { useAppStore } from "../store/appStore";

function Field({
  label,
  icon,
  type = "text",
  value,
  onChange,
  placeholder
}: {
  label: string;
  icon: ReactNode;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <label className="block">
      <span className="text-sm text-slate-300">{label}</span>
      <span className="mt-2 flex items-center gap-2 rounded-lg border border-white/12 bg-white/8 px-3 py-3">
        {icon}
        <input
          className="w-full bg-transparent outline-none"
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
        />
      </span>
    </label>
  );
}

export function LoginPage() {
  const { login, authError, setPage } = useAppStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    login(email, password);
  };

  return (
    <AuthShell
      title="Login to your learning cockpit"
      body="Only students who have signed up can enter. Your dashboard starts from your own recorded activity, not preloaded fake progress."
    >
      <form onSubmit={submit} className="space-y-5">
        <AuthHeading title="Student login" subtitle="Use the account you created on signup." />
        <Field label="Email" icon={<Mail size={18} className="text-slate-400" />} value={email} onChange={setEmail} placeholder="you@example.com" />
        <Field label="Password" icon={<LockKeyhole size={18} className="text-slate-400" />} type="password" value={password} onChange={setPassword} placeholder="Enter password" />
        {authError ? <p className="rounded-lg border border-rose-300/30 bg-rose-400/10 p-3 text-sm text-rose-100">{authError}</p> : null}
        <Button className="w-full" type="submit">Login</Button>
        <button className="w-full text-sm text-aurora hover:underline" type="button" onClick={() => setPage("signup")}>
          New here? Create an account
        </button>
      </form>
    </AuthShell>
  );
}

export function SignupPage() {
  const { register, authError, setPage } = useAppStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    register({ name, email, password, confirmPassword });
  };

  return (
    <AuthShell
      title="Create your adaptive profile"
      body="Fresh students begin with null learning data. Progress, weak topics, streaks, quiz accuracy, and sustainability metrics update only after real activity inside the platform."
    >
      <form onSubmit={submit} className="space-y-5">
        <AuthHeading title="Student signup" subtitle="Confirm your password to activate the profile." />
        <Field label="Full name" icon={<User size={18} className="text-slate-400" />} value={name} onChange={setName} placeholder="Your name" />
        <Field label="Email" icon={<Mail size={18} className="text-slate-400" />} value={email} onChange={setEmail} placeholder="you@example.com" />
        <Field label="Password" icon={<LockKeyhole size={18} className="text-slate-400" />} type="password" value={password} onChange={setPassword} placeholder="Minimum 6 characters" />
        <Field label="Confirm password" icon={<LockKeyhole size={18} className="text-slate-400" />} type="password" value={confirmPassword} onChange={setConfirmPassword} placeholder="Re-enter password" />
        {authError ? <p className="rounded-lg border border-rose-300/30 bg-rose-400/10 p-3 text-sm text-rose-100">{authError}</p> : null}
        <Button className="w-full" type="submit">Create account</Button>
        <button className="w-full text-sm text-aurora hover:underline" type="button" onClick={() => setPage("login")}>
          Already signed up? Login
        </button>
      </form>
    </AuthShell>
  );
}

function AuthHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-2 flex items-center gap-3">
      <span className="grid h-11 w-11 place-items-center rounded-lg bg-aurora/15 text-aurora"><UserPlus /></span>
      <div>
        <h2 className="text-xl font-bold">{title}</h2>
        <p className="text-sm text-slate-400">{subtitle}</p>
      </div>
    </div>
  );
}

function AuthShell({ title, body, children }: { title: string; body: string; children: ReactNode }) {
  return (
    <main className="mx-auto grid min-h-[82vh] max-w-6xl items-center gap-8 px-4 py-12 lg:grid-cols-2">
      <div>
        <p className="text-sm font-semibold text-aurora">Secure student profile</p>
        <h1 className="mt-4 font-display text-5xl font-bold">{title}</h1>
        <p className="mt-5 max-w-xl leading-8 text-slate-300">{body}</p>
      </div>
      <Card>
        <CardContent className="p-7">{children}</CardContent>
      </Card>
    </main>
  );
}
