export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-full bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-gutter py-4">
          <p className="font-heading text-lg font-semibold">EcoVisionary Admin</p>
          <p className="text-xs text-muted-foreground">Staff only</p>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-gutter py-8">{children}</div>
    </div>
  );
}
