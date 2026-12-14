export const AGENT_ICON: Record<string, string> = {
  sender: 'alternate_email',
  url: 'link_off',
  content: 'description',
};

export const AGENT_LABEL: Record<string, string> = {
  sender: 'Sender',
  url: 'Link',
  content: 'Content',
};

export function FailedAgentPills({ agents }: { agents: string[] }) {
  if (agents.length === 0) {
    return <span className="font-mono text-mono-sm text-on-surface-variant">—</span>;
  }
  return (
    <div className="flex items-center gap-xs">
      {agents.map((a) => (
        <span
          key={a}
          title={`${AGENT_LABEL[a]} Agent failed`}
          aria-label={`${AGENT_LABEL[a]} Agent failed`}
          className="inline-flex items-center justify-center w-6 h-6 rounded bg-dangerous-container text-dangerous transition-transform duration-state-change hover:scale-110"
        >
          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
            {AGENT_ICON[a]}
          </span>
        </span>
      ))}
    </div>
  );
}
