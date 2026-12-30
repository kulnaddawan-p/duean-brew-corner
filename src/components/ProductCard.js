import Button from "@/components/Button";
import LikeButton from "@/components/LikeButton";
import QuantityPicker from "@/components/QuantityPicker";
import Link from "next/link";

export default function ProductCard({ id, name, description, price, inStock, category, emoji }) {
  return (
    <div className={`rounded-2xl border border-amber-200 bg-white p-6 shadow-md ${
      inStock ? "" : "opacity-50"}`}>
      
      {emoji && (
        <span className="text-2xl" role="img" aria-label={name}>
          {emoji}
        </span>
      )}
      <h3 className="text-lg font-semibold">
          <Link href={`/menu/${id}`} className="hover:underline">
              {name}
          </Link>
      </h3>
      <p className="mt-1 text-sm text-stone-600">{description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="font-bold text-brand-900">{price} บาท</span>{inStock ? (
          <Button>สั่งเลย</Button>
        ) : (
          <span className="text-sm text-stone-500">หมดชั่วคราว</span>)}
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs text-amber-800">
            {category}
          </span>
      </div>
      <LikeButton />
      <QuantityPicker />
    </div>
  );
}