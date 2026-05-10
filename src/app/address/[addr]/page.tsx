import { isValidAddress } from "@/lib/address";
import { notFound } from "next/navigation";

export default async function AddressPage({ params }: { params: Promise<{ addr: string }> }) {
  const { addr } = await params;
  if (!isValidAddress(addr)) {
    notFound();
  }
  return (
    <div>
        <h1>Address: {addr}</h1>
    </div>
  )
}