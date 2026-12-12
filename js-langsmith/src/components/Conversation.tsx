"use client";

import { useMemo } from "react";

import { useStreamContext } from "@langchain/react";

import type { Agent } from "@/lib/agent-type";
import { MessageThread } from "./MessageThread";
import {
  shouldShowTypingIndicator,
  StreamingIndicator,
} from "./StreamingIndicator";
import { SubagentList, type SubagentCard } from "./Subagents";

/**
 * The root conversation, rendered in message order.
 *
 * Subagent `task` delegations are rendered as cards (not raw tool rows) at the
 * position they occur, and all other tool calls are folded into collapsible
 * tool-call chips by {@link MessageThread}.
 */
export function Conversation({
  onOpenSubagent,
}: {
  onOpenSubagent: (id: string) => void;
}) {
  const stream = useStreamContext<Agent>();

  const messages = useMemo(
    () => stream.messages.filter((message) => message != null),
    [stream.messages]
  );

  const showTypingIndicator = shouldShowTypingIndicator(
    messages,
    stream.isLoading
  );

  return (
    <>
      {messages.length === 0 && !stream.error ? (
        <div className="empty-state">
          Ask a question below. The coordinator will delegate to its subagents
          and stream tokens, tool calls, and results.
        </div>
      ) : null}

      <MessageThread
        isLoading={stream.isLoading}
        messages={messages}
        taskRenderer={(tasks) => {
          const cards: SubagentCard[] = tasks.map((call, index) => {
            const snapshot = call.id
              ? stream.subagents.get(call.id)
              : undefined;
            const args = (call.args ?? {}) as Record<string, unknown>;
            return {
              id: call.id ?? `task-${index}`,
              name: snapshot?.name ?? String(args.subagent_type ?? "subagent"),
              task:
                snapshot?.taskInput ??
                (typeof args.description === "string"
                  ? args.description
                  : undefined),
              status: snapshot?.status ?? "running",
              openable: snapshot != null,
            };
          });
          return <SubagentList cards={cards} onOpen={onOpenSubagent} />;
        }}
      />

      {showTypingIndicator ? <StreamingIndicator /> : null}

      {messages.length === 0 && !stream.isLoading && stream.error ? (
        <div className="error">
          Could not reach the agent API. Make sure the agent server is running
          and <code>OPENAI_API_KEY</code> is set, then try again.
        </div>
      ) : null}
    </>
  );
}
