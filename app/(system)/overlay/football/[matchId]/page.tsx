import { OverlayClient } from "@/components/admin/OverlayClient";
export default async function FootballOverlayPage({ params }: { params: Promise<{ matchId: string }> }) { const { matchId } = await params; return <OverlayClient sport="football" matchId={matchId} />; }
