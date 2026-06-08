import { OverlayClient } from "@/components/admin/OverlayClient";
export default async function CricketOverlayPage({ params }: { params: Promise<{ matchId: string }> }) { const { matchId } = await params; return <OverlayClient sport="cricket" matchId={matchId} />; }
