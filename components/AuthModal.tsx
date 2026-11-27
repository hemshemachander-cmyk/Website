'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User as UserIcon, Leaf } from 'lucide-react';
import { useStore } from '@/lib/store';
import { toast } from 'sonner';

export function AuthModal() {
  const { authOpen, authMode, setAuthOpen, setAuthMode, login, register } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const reset = () => {
    setName('');
    setEmail('');
    setPassword('');
    setError('');
  };

  const close = () => {
    setAuthOpen(false);
    reset();
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (authMode === 'login') {
      const res = login(email, password);
      if (!res.ok) {
        setError(res.message || 'Login failed');
        return;
      }
      toast.success(`Welcome back, ${email}!`);
      close();
    } else {
      if (!name.trim()) {
        setError('Please enter your name');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters');
        return;
      }
      const res = register(name, email, password);
      if (!res.ok) {
        setError(res.message || 'Registration failed');
        return;
      }
      toast.success(`Account created. Welcome, ${name}!`);
      close();
    }
  };

  const demoLogin = () => {
    setEmail('demo@test.com');
    setPassword('123456');
    const res = login('demo@test.com', '123456');
    if (res.ok) {
      toast.success('Welcome, Demo User!');
      close();
    }
  };

  return (
    <AnimatePresence>
      {authOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm"
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="relative w-full max-w-md overflow-hidden rounded-3xl bg-background shadow-2xl"
            >
              {/* Top banner */}
              <div className="relative bg-primary px-6 py-8 text-primary-foreground">
                <button
                  onClick={close}
                  aria-label="Close"
                  className="absolute right-4 top-4 rounded-full p-1.5 transition-colors hover:bg-primary-foreground/10"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/15">
                    <Leaf className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-semibold">
                      {authMode === 'login' ? 'Welcome Back' : 'Join ReWear'}
                    </h2>
                    <p className="text-sm text-primary-foreground/70">
                      {authMode === 'login'
                        ? 'Sign in to continue your sustainable journey'
                        : 'Create an account to start shopping'}
                    </p>
                  </div>
                </div>
              </div>

              <form onSubmit={submit} className="space-y-4 px-6 py-6">
                {authMode === 'register' && (
                  <Field
                    icon={<UserIcon className="h-4 w-4" />}
                    label="Full Name"
                    type="text"
                    value={name}
                    onChange={setName}
                    placeholder="Jane Doe"
                  />
                )}
                <Field
                  icon={<Mail className="h-4 w-4" />}
                  label="Email"
                  type="email"
                  value={email}
                  onChange={setEmail}
                  placeholder="you@email.com"
                />
                <Field
                  icon={<Lock className="h-4 w-4" />}
                  label="Password"
                  type="password"
                  value={password}
                  onChange={setPassword}
                  placeholder="••••••••"
                />

                {error && (
                  <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-full bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  {authMode === 'login' ? 'Sign In' : 'Create Account'}
                </button>

                {authMode === 'login' && (
                  <button
                    type="button"
                    onClick={demoLogin}
                    className="w-full rounded-full border border-border bg-secondary py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary/70"
                  >
                    Try Demo Login (demo@test.com / 123456)
                  </button>
                )}

                <p className="pt-2 text-center text-sm text-muted-foreground">
                  {authMode === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode(authMode === 'login' ? 'register' : 'login');
                      setError('');
                    }}
                    className="font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    {authMode === 'login' ? 'Sign up' : 'Sign in'}
                  </button>
                </p>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

function Field({
  icon,
  label,
  type,
  value,
  onChange,
  placeholder,
}: {
  icon: React.ReactNode;
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      <div className="relative">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground">
          {icon}
        </span>
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required
          className="w-full rounded-xl border border-input bg-background py-3 pl-10 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
    </label>
  );
}
