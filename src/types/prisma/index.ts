// Este archivo simula los tipos de Prisma para cuando no podemos generar el cliente
// En producción, estos tipos vienen del cliente Prisma generado

export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "IN_PREP"
  | "READY"
  | "COMPLETED"
  | "CANCELLED";

export type OrderType = "DINE_IN" | "TAKEAWAY" | "DELIVERY";
export type OrderChannel = "IN_PERSON" | "ONLINE";
export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";
export type PaymentMethod = "CASH" | "CARD" | "TRANSFER" | "WALLET";
export type KitchenTicketStatus = "OPEN" | "IN_PROGRESS" | "DONE" | "CANCELLED";
export type NotificationType = "ORDER_PLACED" | "ORDER_CONFIRMED" | "ORDER_READY" | "ORDER_CANCELLED";
export type InvoiceStatus = "DRAFT" | "ISSUED" | "VOIDED";
export type InvoiceType = "A" | "B" | "C";
export type TaxCondition = "RESPONSABLE_INSCRIPTO" | "MONOTRIBUTO" | "EXENTO" | "CONSUMIDOR_FINAL";
export type UserStatus = "ACTIVE" | "DISABLED" | "INVITED";

// Tipo para Decimal de Prisma (compatible con namespace style)
export type PrismaDecimal = {
  toString(): string;
  toNumber(): number;
};

// Namespace-like export para Prisma.Decimal
export namespace Prisma {
  export type Decimal = PrismaDecimal;
}
