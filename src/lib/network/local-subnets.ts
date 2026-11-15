import os from "node:os";
import { parseCidr } from "./subnet";

/**
 * Sub-redes IPv4 (ex: "192.168.0.0/24") das interfaces ativas da máquina que faz o scan,
 * sem loopback e sem link-local (169.254/16). Só nelas um host responde ao ARP e deixa o
 * MAC na tabela; fora delas, quem responde pode ser o roteador ou a operadora.
 */
export function getLocalSubnets(): string[] {
  const subnets = new Set<string>();
  for (const addrs of Object.values(os.networkInterfaces())) {
    for (const addr of addrs ?? []) {
      if (addr.family !== "IPv4" || addr.internal || !addr.cidr || addr.address.startsWith("169.254.")) continue;
      const info = parseCidr(addr.cidr);
      subnets.add(`${info.network}/${info.prefix}`);
    }
  }
  return Array.from(subnets);
}
