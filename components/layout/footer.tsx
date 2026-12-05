export async function Footer() {
  "use cache";
  const year = new Date().getFullYear();
  return (
    <footer className="h-12 shrink-0 w-full border-t border-border bg-background">
      <div className="flex h-full items-center justify-center px-3 text-xs text-muted-foreground">
        © {year} Material Optimizer
      </div>
    </footer>
  );
}
