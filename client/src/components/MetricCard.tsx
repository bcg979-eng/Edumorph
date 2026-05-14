import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "./ui/Card";

interface MetricCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  detail?: string;
}

export function MetricCard({ label, value, icon: Icon, detail }: MetricCardProps) {
  return (
    <Card>
      <CardContent className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-400">{label}</p>
          <p className="mt-2 text-2xl font-bold text-white">{value}</p>
          {detail ? <p className="mt-2 text-xs text-slate-400">{detail}</p> : null}
        </div>
        <span className="grid h-11 w-11 place-items-center rounded-lg bg-aurora/14 text-aurora">
          <Icon size={21} />
        </span>
      </CardContent>
    </Card>
  );
}
