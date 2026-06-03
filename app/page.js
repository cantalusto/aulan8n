import Background from "@/components/Background";
import ProgressNav from "@/components/ProgressNav";
import Hero from "@/components/Hero";
import Concepts from "@/components/Concepts";
import WhatsAppTypes from "@/components/WhatsAppTypes";
import Environment from "@/components/Environment";
import BuildFlow from "@/components/BuildFlow";
import TestActivate from "@/components/TestActivate";
import Closing from "@/components/Closing";

export default function Home() {
  return (
    <main className="relative">
      <Background />
      <ProgressNav />
      <Hero />
      <Concepts />
      <WhatsAppTypes />
      <Environment />
      <BuildFlow />
      <TestActivate />
      <Closing />
    </main>
  );
}
