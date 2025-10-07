"use client";
import { Button } from "@/components/ui/button";
import { cartContext } from "@/Context/CartContext";
import React, { useContext, useState } from "react";
import { toast } from "sonner";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

function AddBtnCart({ id, onAdded }: { id: string; onAdded?: () => void }) {
  const { addProductToCart } = useContext(cartContext);
  const { data: session, status } = useSession();
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);

  async function handleAddToCart() {
    if (status === "unauthenticated") {
      router.push(`/login?redirect=/cart`);
      return;
    }

    if (status === "loading") {
      toast.info("Please wait...", {
        duration: 1000,
        position: "top-center",
      });
      return;
    }

    try {
      setIsLoading(true);
      const data = await addProductToCart(id);

      if (!data) {
        toast.error("Failed to add product to cart", {
          duration: 1000,
          position: "top-center",
        });
        return;
      }

      if (data.status === "success") {
        toast.success(data.message ?? "Added to cart", {
          duration: 1000,
          position: "top-center",
        });
        if (onAdded) onAdded();
      } else {
        toast.error(data.message ?? "Fail to add this product to cart", {
          duration: 1000,
          position: "top-center",
        });
      }
    } catch (err) {
      console.error("Add to cart error:", err);
      toast.error("Something went wrong", {
        duration: 1000,
        position: "top-center",
      });
    } finally {
      setIsLoading(false);
    }
  }

  const isDisabled = status === "loading" || isLoading;

  return (
    <Button
      onClick={handleAddToCart}
      disabled={isDisabled}
      className="relative z-[10] md:z-auto bg-green-500 hover:bg-green-600 border-0 cursor-pointer w-full text-lg font-semibold shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
    >
      {isLoading ? "Adding..." : "Add to Cart"}
    </Button>
  );
}

export default AddBtnCart;
