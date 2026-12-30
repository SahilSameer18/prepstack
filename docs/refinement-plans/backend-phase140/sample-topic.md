# The request succeeded. The response was lost. Should we retry?

**Design/content proposal for PrepStack Backend Engineering.** Audience: 0–4 YOE. Original teaching example; all identifiers and events below are invented. Primary-source review is distinct from executable verification, independent review, learner validation and publication. No running backend or payment-provider test is claimed.

## What you should be able to explain

Explain why a timeout leaves the outcome uncertain; distinguish an operation from an HTTP attempt; design duplicate protection for one database; identify the crash gap when a second system is involved; and describe recovery without promising exactly-once execution.

## 1. First, separate the work from the reply

A customer confirms an order. The service commits the order to the database. Before the reply reaches the phone, the connection drops.

The customer sees no confirmation. The order still exists.

```text
Client                   Order service                 Database
  | POST /orders              |                           |
  |-------------------------->| create order + result     |
  |                           |-------------------------->|
  |                           |       commit succeeds     |
  |                           |<--------------------------|
  |    response is lost   X----|                           |
  |                           |                           |
  | retry: same operation     | find recorded outcome     |
  |-------------------------->|-------------------------->|
  |                           |<--------------------------|
  |<--------------------------|                           |
                   No second order
```

A timeout means the caller stopped waiting. It does not prove that the operation failed. From the caller's view, the outcome is **unknown**.

Retrying blindly can turn a successful operation into a duplicate order, reservation or charge.

## 2. What idempotent means

**Idempotency** means repeating the same logical request has the same intended effect as doing it once. It does not mean every response must be identical.

A DELETE request might first return 204 and later return 404 because the resource is already absent. The intended result remains that it is absent. Document the actual API behavior.

HTTP defines PUT, DELETE and safe methods as idempotent. That definition is a contract an implementation must honor, not a mechanism that automatically fixes its code. POST does not gain duplicate protection merely because a header has been added. [RFC 9110 §9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2)

## 3. Give the intended action an identity

An **idempotency key** identifies one logical operation across repeated attempts. Create it when the operation begins. Reuse it if a response is lost.

```http
POST /orders
Idempotency-Key: order-attempt-7
Content-Type: application/json

{ "cartId": "cart-42", "deliveryOption": "standard" }
```

Same intended order, another attempt: same key. A genuinely new order: new key.

Do not generate a new key for every retry. Do not reuse a key for two independently intended orders simply because their inputs happen to match.

Scope the key to the authenticated account and operation. Check that repeated requests describe the same meaningful inputs. If the first cart changes before a retry, silently returning the earlier result can misrepresent the customer's intent. Compare a frozen order request or an explicit cart version, not only a mutable cart's identifier. [AWS Builders' Library](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)

## 4. Make the local decision atomic

Suppose two requests arrive at different service instances. Both check the database and see no saved key. Both create an order. A check followed by a separate write has a **race condition**: correctness depends on how operations overlap.

For a database-only operation, keep the claim, business mutation and saved result in one transaction. A transaction makes those local changes succeed together or not take effect. A composite unique constraint prevents two committed records from claiming the same account/operation/key. Mark those identity columns NOT NULL. [PostgreSQL 18 constraints](https://www.postgresql.org/docs/18/ddl-constraints.html#DDL-CONSTRAINTS-UNIQUE-CONSTRAINTS)

```text
authenticate and authorize the caller
validate the request and identify its meaningful inputs

begin transaction
  atomically claim (account, operation, key)

  if a committed record already exists:
    compare its inputs with this operation
    reject genuinely different intent
    otherwise use the permitted recorded outcome
  otherwise:
    create the order
    save the result needed for safe replay
commit

return only after a successful commit
```

This is an outline, not runnable database code. Implement conflict handling using the chosen database's rules. A statement failure may require rollback or a specifically designed conflict-handling operation. A transaction retry must repeat the whole applicable decision safely.

For this local design, a crash before commit leaves neither committed order nor committed key. A crash after commit leaves both. A lost commit acknowledgement still requires recovery through the durable operation identity rather than assuming rollback.

## 5. Document repeat outcomes

| Condition | What the API should define |
| --- | --- |
| Same key and matching completed operation | Return a safe recorded result or another documented equivalent outcome. |
| Same key, genuinely different inputs | Reject the mismatch; a documented 409 or 422 is an API choice, not a universal requirement. |
| Work is still running | Define bounded waiting or a pending/status contract. A 202 response or conflict policy may fit. |
| Outcome is uncertain | Recover or reconcile the existing operation before repeating a potentially completed effect. |
| Key is no longer retained | State that late duplicate detection may be unavailable and define a recovery path. |

Compare meaningful, normalized fields. Hashing raw JSON text can treat changed whitespace or field order as a different operation. The input comparison must include values that actually change the effect.

Authenticate and authorize each retry. A recorded result must not disclose information to a caller whose permission has since been removed. Store only the information needed for the replay/recovery contract.

## 6. Now put the effect in another system

The service also calls a payment provider:

```text
Save durable attempt → provider accepts charge → service crashes
                                                    |
                                       local result is still missing
```

Our database and the provider are separate systems. A local unique constraint cannot make the remote charge atomic with the local result.

Use the provider's documented duplicate-protection and recovery contract:

1. Save the attempt and a stable provider operation identity before sending the request.
2. Use that identity for permitted provider retries.
3. Save the provider reference and operation result durably.
4. Recover interrupted attempts using provider lookup where supported, or a same-identity retry under its contract.
5. If certainty cannot be restored, keep the operation pending/uncertain and reconcile it. Do not invent a successful or failed outcome.

Normally, avoid holding a database transaction open during a remote API call. Record intent in a short transaction, call the provider, then save the outcome in another short transaction. This deliberately creates a recovery workflow.

If a worker's **lease**—its temporary ownership claim—expires, that does not prove the provider failed. A replacement worker must safely recover the attempt. A new key can create a new charge.

This design is not a universal exactly-once guarantee. Its safety depends on the local transaction, provider contract, ownership/recovery rules and retained identities.

## 7. Retention and provider behavior matter

Keep keys long enough for the actual retry and recovery window. Do not copy an arbitrary TTL into every system. After a key is deleted, a late request may be treated as new. Long-lived business identifiers and reconciliation may still be needed.

For example, Stripe's documented API v1 behavior retains the first status/body after endpoint execution starts, including 500 responses, and removes keys after they are at least 24 hours old. Its API v2 describes different behavior for failed/partially failed work. These are provider/version contracts, not the definition of idempotency. [Stripe idempotent requests](https://docs.stripe.com/api/idempotent_requests)

## 8. Duplicate protection does not justify unlimited retries

Select retryable conditions. Bound attempts and the overall time budget. Use backoff and jitter: wait between attempts, with some random variation, rather than making every client retry at the same instant. Avoid several layers independently retrying the same operation.

An invalid request needs correction. An uncertain external result needs recovery. A failed dependency may need time. “Retry everything” handles none of those distinctions well.

## 9. Try the changed scenario

Your database says pending. The provider accepted the charge. Your service crashed before saving its response. The provider supports a documented recovery contract.

**What should the recovery worker do first?**

Recover the existing attempt using its stable provider identity. Neither a missing local result nor a missing client response proves that no charge occurred. Record the recovered result durably.

**Now go deeper:**

- Two workers start recovery together. What arbitrates ownership, and what still protects the external effect?
- The same key is sent with a changed delivery option. Which meaningful inputs must match?
- The provider's retention window has expired. Which business reference or reconciliation evidence can establish what already happened?
- Access to the account is revoked before a retry. What may the service return?
- The local database commits but its acknowledgement is lost. How does the next attempt discover the committed operation?

## 10. Verification required before treating an implementation as correct

These are proposed checks, **not executed backend test results**:

| Check | Required observation |
| --- | --- |
| Sequential same-key retries | One logical operation; documented replay/equivalent outcome. |
| Concurrent same-key requests on two instances | One committed local business effect and consistent claim handling. |
| Changed meaningful inputs | Mismatch rejected; original operation unaltered. |
| Crash before local transaction commit | No partially committed order/key pair. |
| Crash after commit, before response | Retry discovers the committed outcome. |
| Provider succeeds, service crashes | Recovery uses existing identity; no blind new charge. |
| Expired ownership lease | Safe recovery rather than assuming remote failure. |
| Expired retained key | Documented late-request behavior; no false guarantee. |
| Revoked permission | Recorded results do not bypass current access checks. |

**Interview short answer:** An idempotency key identifies one intended action across retries. The server must match intent and coordinate the record with the business effect. For a local mutation, use atomic database changes; for a remote side effect, use that system's supported identity/recovery contract and handle uncertain outcomes explicitly.
