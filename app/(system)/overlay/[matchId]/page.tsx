import { OverlayClient } from "@/components/admin/OverlayClient";
export default async function MatchOverlayPage({ params }: { params: Promise<{ matchId: string }> }) { const { matchId } = await params; return <OverlayClient matchId={matchId} />; }
