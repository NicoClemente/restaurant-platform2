import { notFound } from "next/navigation";

import { prisma } from "@/db";
import { assertRestaurantPermission } from "@/lib/authorization";
import { PERMISSIONS } from "@/lib/permissions";
import { getStaffContext } from "@/lib/staff";
import { OrderDetailView } from "@/ui/admin/OrderDetailView";
import type { Prisma } from "@/types/prisma";

type PageProps = {
  params: Promise<{ orderId: string }>;
};

type OrderItemRow = {
  id: string;
  name: string;
  quantity: number;
  unitPrice: Prisma.Decimal;
  totalPrice: Prisma.Decimal;
  notes: string | null;
  modifiers: Array<{ id: string; name: string; price: Prisma.Decimal }>;
};

export default async function AdminOrderDetailPage({ params }: PageProps) {
  const { orderId } = await params;
  const { restaurantId, session } = await getStaffContext();
  assertRestaurantPermission(session, restaurantId, PERMISSIONS.ORDERS_VIEW);

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      items: {
        include: {
          modifiers: true,
        },
      },
    },
  });

  if (!order || order.restaurantId !== restaurantId) {
    notFound();
  }

  const normalizedOrder = {
    orderNumber: order.orderNumber,
    status: order.status,
    placedAt: order.placedAt.toISOString(),
    total: String(order.total),
    currency: order.currency,
    customerName: order.customerName,
    customerEmail: order.customerEmail,
    customerPhone: order.customerPhone,
    notes: order.notes,
  };

  const items = (order.items as OrderItemRow[]).map((item) => ({
    id: item.id,
    name: item.name,
    quantity: item.quantity,
    unitPrice: String(item.unitPrice),
    totalPrice: String(item.totalPrice),
    notes: item.notes,
    modifiers: item.modifiers.map((modifier) => ({
      id: modifier.id,
      name: modifier.name,
      price: String(modifier.price),
    })),
  }));

  return <OrderDetailView order={normalizedOrder} items={items} />;
}
