import { notFound } from "next/navigation";
import { STAGES } from "@/lib/stages";
import { ComingSoon } from "@/components/ComingSoon";

export default async function StagePage({
  params,
}: {
  params: Promise<{ number: string }>;
}) {
  const { number } = await params;
  const num = parseInt(number, 10);
  if (isNaN(num) || num < 1 || num > 5) notFound();

  const stage = STAGES.find((s) => s.number === num);
  if (!stage) notFound();

  return (
    <ComingSoon
      eyebrow={`Étage ${stage.numeral}`}
      title={stage.name}
      description={`${stage.description} Cette page est verrouillée : ${stage.lockMessage}`}
    />
  );
}
