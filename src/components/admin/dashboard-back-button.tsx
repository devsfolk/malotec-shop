"use client";

import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DashboardBackButton() {
  const router = useRouter();
  const pathname = usePathname();

  const isDashboardHome = pathname === "/dmalo/dashboard";
  
  if (isDashboardHome) {
    return null;
  }

  return (
    <Button variant="outline" size="sm" onClick={() => router.back()} className="h-8">
      <ArrowLeft className="mr-2 h-4 w-4" />
      Back
    </Button>
  );
}
