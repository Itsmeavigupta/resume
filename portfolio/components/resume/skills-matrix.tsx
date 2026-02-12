import { GlassPanel } from "@/components/ui/glass-panel";
import { Badge } from "@/components/ui/badge";
import { SKILL_GROUPS } from "@/lib/resume-data";

export function SkillsMatrix() {
  return (
    <GlassPanel className="p-6 md:p-8">
      <h3 className="mb-6 font-mono text-xs uppercase tracking-wider text-primary">
        Skills Overview
      </h3>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_GROUPS.map((group) => (
          <div key={group.category} className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-foreground">
              {group.category}
            </h4>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <Badge key={skill} variant="accent">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}
