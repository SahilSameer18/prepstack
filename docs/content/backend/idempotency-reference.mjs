// Teaching reference: storage must supply an atomic durable claim in a real service.
// This module makes no network calls and is not a payment SDK or production API.
export async function beginPayment({ store, provider, account, key, request, authorised }) {
  if (!authorised) return { status: 403 };
  if (typeof account !== 'string' || !account || typeof key !== 'string' || !key || key.length > 200 ||
      typeof request?.order !== 'string' || !request.order || !Number.isSafeInteger(request.amount) || request.amount <= 0 ||
      !/^[A-Z]{3}$/.test(request.currency || '')) return { status: 400 };
  const identity = JSON.stringify([account, 'pay', key]);
  const intent = JSON.stringify([request.order, request.amount, request.currency]);
  // The adapter must coordinate this claim across instances, not merely check then write.
  const { attempt, created } = await store.claim(identity, intent);
  if (attempt.intent !== intent) return { status: 409 };
  if (!created) return attempt.state === 'done' ? attempt.result : { status: 202 };
  try {
    const result = await provider.charge(attempt.providerKey, request);
    await store.finish(identity, result);
    return result;
  } catch {
    // A thrown error does not establish whether the external effect happened.
    // Intent and providerKey remain saved even if this update also fails.
    await store.uncertain(identity);
    return { status: 202 };
  }
}

export async function recoverPayment({ store, provider, account, key, authorised }) {
  if (!authorised) return { status: 403 };
  const identity = JSON.stringify([account, 'pay', key]);
  const attempt = await store.read(identity);
  if (!attempt) return { status: 404 };
  if (attempt.state === 'done') return attempt.result;
  // Our synthetic provider offers lookup. Do not assume all providers do.
  // No fresh key, blind new charge, or inference from a worker lease expiry.
  let result;
  try { result = await provider.lookup(attempt.providerKey); }
  catch { return { status: 202 }; }
  if (!result) return { status: 202 };
  await store.finish(identity, result);
  return result;
}
