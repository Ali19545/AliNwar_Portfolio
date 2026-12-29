export interface ContactSubmissionPayload {
  name: string;
  email: string;
  projectType: string;
  phone?: string;
  message: string;
}

export interface ContactSubmissionResult {
  ok: boolean;
  message: string;
}

export interface Web3FormsConfig {
  endpoint: string;
  accessKey?: string;
}

const DEFAULT_ENDPOINT = "https://web3forms.com";

// export function getWeb3FormsConfig(): Web3FormsConfig {
//   const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
//   const endpoint = import.meta.env.VITE_WEB3FORMS_ENDPOINT?.trim() || DEFAULT_ENDPOINT;

//   return {
//     endpoint,
//     ...(accessKey ? { accessKey } : {}),
//   };
// }
export function getWeb3FormsConfig(): Web3FormsConfig {
  const env = import.meta.env as Record<string, string | undefined>;
  const accessKey = env["VITE_WEB3FORMS_ACCESS_KEY"]?.trim();
  const endpoint = env["VITE_WEB3FORMS_ENDPOINT"]?.trim() || DEFAULT_ENDPOINT;

  return {
    endpoint,
    ...(accessKey ? { accessKey } : {}),
  };
}

export function isWeb3FormsConfigured(): boolean {
  return Boolean(getWeb3FormsConfig().accessKey);
}

export function getValidSocialUrl(rawUrl?: string): string | undefined {
  if (!rawUrl?.trim()) return undefined;
  try {
    const parsed = new URL(rawUrl.trim());
    return ["https:", "http:"].includes(parsed.protocol) ? parsed.href : undefined;
  } catch {
    return undefined;
  }
}

export async function submitContactForm(
  payload: ContactSubmissionPayload,
  config: Web3FormsConfig = getWeb3FormsConfig(),
): Promise<ContactSubmissionResult> {
  if (!config.accessKey) {
    return {
      ok: false,
      message: "Contact form delivery is not configured yet.",
    };
  }

  try {
    const response = await fetch(config.endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: config.accessKey,
        subject: `New Portfolio Inquiry: ${payload.projectType} — ${payload.name}`,
        ...(payload.phone ? { phone: payload.phone } : {}),

        from_name: "Ali Nawar Portfolio",
        name: payload.name,
        email: payload.email,
        project_type: payload.projectType,
        message: payload.message,
      }),
    });

    const data = (await response.json()) as { success?: boolean; message?: string };

    if (!response.ok || !data.success) {
      return {
        ok: false,
        message: data.message || "Unable to send your message right now. Please try again.",
      };
    }

    return {
      ok: true,
      message: "Thank you. Your project inquiry has been sent to Ali Nawar.",
    };
  } catch {
    return {
      ok: false,
      message:
        "Network error while sending your message. Please check your connection and try again.",
    };
  }
}
