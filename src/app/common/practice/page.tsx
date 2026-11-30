import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { CommonSession } from "@/components/common/CommonSession";

export const metadata = { title: "Sık kalıp alıştırması · Study English" };

export default function CommonPracticePage() {
  return (
    <>
      <PageHeader title="Sık kalıp alıştırması" subtitle="Boşluğa hangi kelime gelir, doğru biçimi ne, İngilizcesi nasıl söylenir? Zorlandığın kalıplar daha sık gelir." />
      {/* useSearchParams statik dışa aktarımda Suspense içinde olmalı */}
      <Suspense fallback={<div className="card text-stone-400">Yükleniyor…</div>}>
        <CommonSession />
      </Suspense>
    </>
  );
}
