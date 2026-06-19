export const regEndpoint = process.env.GAS_REGISTRATION_ENDPOINT;
export const certificateEndpoint = process.env.GAS_CERTIFICATE_ENDPOINT;

export function ensureEndpoint(url: string | undefined, message: string) {
  if (!url) {
    throw new Error(message);
  }

  return url;
}
