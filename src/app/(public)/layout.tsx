import { PublicNav } from "@/ui/public/PublicNav";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-white">
      <PublicNav />
      {children}
    </div>
  );
}
