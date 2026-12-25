"use client";

import { useEffect } from "react";

type Props = { id: number; mesazhi: string; largo: (id: number) => void };

export default function ToastNjoftimi({ id, mesazhi, largo }: Props) {
  useEffect(() => {
    const timer = window.setTimeout(() => largo(id), 5000);
    return () => window.clearTimeout(timer);
  }, [id, largo]);

  return <p className="panel" role="status" data-njoftimi={id}>{mesazhi}</p>;
}
