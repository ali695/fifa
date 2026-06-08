import { OverlayClient } from "@/components/admin/OverlayClient";
export default async function HockeyOverlayPage({ params }: { params: Promise<{ matchId: string }> }) { const { matchId } = await params; return <OverlayClient sport="hockey" matchId={matchId} />; }
