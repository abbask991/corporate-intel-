"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Corporate Intelligence has a single home: the company dashboard.
export default function MonitorHome() {
  const router = useRouter();
  useEffect(() => { router.replace("/monitor/corporate"); }, [router]);
  return <p className="muted" style={{ padding: 30 }}>…</p>;
}
