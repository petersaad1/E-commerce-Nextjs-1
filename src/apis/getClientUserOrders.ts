import { getMyToken } from "@/utilities/token";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { Order } from "@/types/order.type";

interface DecodedToken {
  id: string;
  exp?: number;
  iat?: number;
}

export async function getClientUserOrders(): Promise<Order[] | null> {
  try {
    const token = await getMyToken();
    if (!token) throw new Error("Login required");

    const { id } = jwtDecode<DecodedToken>(token);

    const { data } = await axios.get<Order[]>(
      `https://ecommerce.routemisr.com/api/v1/orders/user/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return data;
  } catch (error) {
    console.error("Error fetching user orders:", error);
    return null;
  }
}
