// İlerleme çubuğu: deger / hedef oranı kadar dolar
export default function Ilerleme({ deger, hedef, etiket }: { deger: number; hedef: number; etiket: string }) {
  const yuzde = Math.min(100, Math.round((deger / hedef) * 100)); // En fazla yüzde 100

  return (
    <div role="progressbar" aria-label={etiket} aria-valuenow={yuzde} aria-valuemin={0} aria-valuemax={100} className="h-3 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
      {/* Dolu kısım */}
      <div className="h-full rounded-full bg-linear-to-r from-amber-400 to-red-500" style={{ width: `${yuzde}%` }} />
    </div>
  );
}
