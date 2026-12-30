import { isSavedRun, type V13SavedRun } from "../storage/v13Save";

export class CloudError extends Error {
  constructor(readonly status: number) {
    super("保存サービスを利用できません。");
  }
}

async function request(
  path: "save" | "consent" | "data" | "feedback",
  method: "GET" | "PUT" | "POST" | "DELETE",
  body?: object,
) {
  const response = await fetch("/api/" + path, {
    method,
    cache: "no-store",
    mode: "same-origin",
    redirect: "error",
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new CloudError(response.status);
  const data = await response.json();
  if (method !== "GET" && data?.ok !== true) throw new CloudError(502);
  return data;
}

export async function readBackup() {
  const { save } = await request("save", "GET");
  if (save === null) return null;
  if (!isSavedRun(save) || save.variant !== "climax") throw new CloudError(422);
  return save;
}

export async function enableCloud() {
  await request("consent", "POST", { consent: true });
  return readBackup();
}

export async function uploadBackup(save: V13SavedRun) {
  await request("save", "PUT", { save });
}

export async function deleteCloudData() {
  await request("data", "DELETE");
}

export async function submitFeedback(text: string) {
  await request("feedback", "POST", { text: text.trim() });
}
