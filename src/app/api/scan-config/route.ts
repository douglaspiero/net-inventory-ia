import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/server";
import { getLocalSubnets } from "@/lib/network/local-subnets";

const DEFAULT_CIDR = "192.168.1.0/24";

export async function GET() {
  // O middleware só confere o cookie; usuário desativado ou removido é barrado aqui.
  if (!(await getCurrentUser())) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  const config = await prisma.scanConfig.findFirst();
  // Sub-redes do servidor, para a tela avisar antes de salvar uma faixa que o scan não alcança.
  return NextResponse.json({ ...(config ?? { cidr: DEFAULT_CIDR, lastRunAt: null }), localSubnets: getLocalSubnets() });
}
