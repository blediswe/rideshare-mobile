type Statusi = "pending" | "accepted" | "rejected";

export type GjendjaEKerkeses = { id: number | null; statusi: Statusi | null; vende: number; ora: string };

export type UdhetimiMeKerkesa = {
  id: string;
  nisja: string;
  destinacioni: string;
  vende: number;
  kerkesat: { id: number; statusi: Statusi; udhetari: string }[];
};

export type VeprimiIKerkeses = { rideId: string } | { requestId: number; decision: "accept" | "reject" };

export const statusetEKerkeses: Record<Statusi, string> = {
  pending: "Në pritje",
  accepted: "Pranuar",
  rejected: "Refuzuar",
};
