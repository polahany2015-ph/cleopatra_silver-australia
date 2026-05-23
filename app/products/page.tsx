import { redirect } from "next/navigation";

// /products redirects to /shop for clean URL consistency
export default function ProductsPage() {
  redirect("/shop");
}
