import AiChat from "@/components/ai-chat";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <AiChat />
      <div className="text-center font-medium py-4">
        <Link
          href="https://ai-sdk.dev/elements/overview"
          target="_blank"
          rel="noopener noreferrer"
        >
          ai-sdk/elements
        </Link>
      </div>
    </main>
  );
}
