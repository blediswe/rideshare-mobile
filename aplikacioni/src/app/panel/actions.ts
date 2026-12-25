"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { idNgaSesioni } from "@/lib/auth";
import { ndryshoOrenEPronarit } from "@/lib/lejet";

export async function ruajOren(formData: FormData) {
  const githubId = await idNgaSesioni();
  if (!githubId) {
    redirect("/panel?m=hyr");
  }

  const id = formData.get("id");
  const ora = formData.get("ora");
  if (typeof id !== "string" || !id || typeof ora !== "string" || ora.length !== 5 || !/^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/.test(ora)) {
    redirect("/panel?m=fushe");
  }

  let ruajtur: boolean;
  try {
    ruajtur = await ndryshoOrenEPronarit(githubId, id, ora);
  } catch {
    redirect("/panel?m=databaza");
  }

  if (!ruajtur) {
    redirect("/panel?m=ndaluar");
  }

  revalidatePath("/");
  revalidatePath(`/udhetimi/${encodeURIComponent(id)}`);
  redirect("/panel?m=ruajtur");
}
