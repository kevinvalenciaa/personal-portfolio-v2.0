import Image from 'next/image';
import { AI_ASSISTANTS, type AiAssistant } from '@/config/ask-ai';

const LOGO_PX = 14;

/** A row of assistants that each open a chat about Kevin, greyed out until hovered. */
export function AskAi() {
  return (
    <ul aria-label="Ask AI about Kevin" className="flex items-center gap-2">
      {AI_ASSISTANTS.map((assistant) => (
        <li key={assistant.name} className="flex">
          <AssistantLink assistant={assistant} />
        </li>
      ))}
    </ul>
  );
}

function AssistantLink({ assistant }: { assistant: AiAssistant }) {
  return (
    <a
      href={assistant.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ask ${assistant.name} about Kevin`}
      className="rounded-xs opacity-40 grayscale transition duration-200 outline-none hover:opacity-100 hover:grayscale-0 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring/50"
    >
      <Image src={assistant.logo} alt="" width={LOGO_PX} height={LOGO_PX} className="size-3.5 object-contain" />
    </a>
  );
}
