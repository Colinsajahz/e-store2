import Link from "next/link";
import DealCountdown from "./DealCountdown";

export default function DealsHeader() {
  return (
    <div className="flex flex-col gap-4 border-b border-gray-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
          Deals of the Day
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Don't miss out on these limited-time offers.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <DealCountdown />

        <Link
          href="/deals"
          className="text-sm font-semibold text-green-600 hover:text-green-700"
        >
          View All Deals
        </Link>
      </div>
    </div>
  );
}