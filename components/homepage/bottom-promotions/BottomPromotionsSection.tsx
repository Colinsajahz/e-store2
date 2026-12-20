import CashbackBanner from "./CashbackBanner";
import AppDownloadBanner from "./AppDownloadBanner";

export default function BottomPromotionsSection() {
  return (
    <section className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
      <CashbackBanner />
      <AppDownloadBanner />
    </section>
  );
}