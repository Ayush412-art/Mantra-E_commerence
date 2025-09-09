"use client";
import { MainNav } from "./main-nav";
import { Input } from "./ui/input";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "./ui/button";
import { ShoppingCart } from "lucide-react";
import Togglebtn from "./Togglebtn";
// import { useShoppingCart } from "use-shopping-cart";

export function SiteHeader() {
  const searchParams = useSearchParams();
  const router = useRouter();
  // const {cartCount} = useShoppingCart();

  const defaultSearchQuery = searchParams.get("search") ?? "";

  const onSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const search = formData.get("search");
    router.replace(`/?search=${search}`);
  };

  return (
    <>
      <header className="sticky bg-background w-full py-1 border-b top-0 z-40">
        <div className="max-w-6xl mx-auto h-16  flex items-center justify-between space-x-4 ">
          <MainNav />
          <form
            onSubmit={onSubmit}
            className="hidden  items-center lg:inline-flex "
          >
            <Input
              type="text"
              placeholder="search products..."
              name="search"
              autoComplete="off"
              className="w-lg"
              defaultValue={defaultSearchQuery}
            />
          </form>
          <div className="flex space-x-3 items-center">
            <Link href={"/cart"}>
              <Button>
                <ShoppingCart className="h-5 w-5" />
              </Button>
            </Link>
            <Togglebtn />
          </div>
        </div>
      </header>
    </>
  );
}
