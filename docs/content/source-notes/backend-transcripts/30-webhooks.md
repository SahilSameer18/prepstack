# Video 30 (source 29) — Webhooks: how the server calls you

- Creator: Sriniously.
- Playlist entry/source label: 30 / 29 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 56:07 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `a125de8e-bb2b-4a11-b426-2ac494613cc8`), including 17 chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: What a webhook is: the server calls you
0:000 secondsThroughout this playlist, in all these videos, we have been working with the premise that the client always starts the connection.
0:077 secondsIt starts the communication with the server, and the server responds back. It is never the other way around.
0:1212 secondsIn the real-time systems video, we did some modification to that premise by exploring different patterns of how to make the server send something to the client without the client actively asking.
0:2424 secondsBut the core primitive there also was the same thing.
0:2828 secondsThe client will always have to establish a connection at some point, then only later on in future, the server can respond back.
0:3737 secondsThat premise has never been broken. And in this video, we want to explore a different kind of communication, which is
0:4444 secondsgoing to be a service-to-service communication, primarily between two backends. And why do we need this?
0:5151 secondsWe need this kind of communication in scenarios where our backend needs to know about a piece of information from some other backend.
1:011 minute, 1 secondAnd keep this in mind that we are not talking about any browser in between.
1:051 minute, 5 secondsThere will be no stream which will be open by the browser through which the server will communicate. We are purely talking about two services.
1:131 minute, 13 secondsThere is no human involved anywhere.
1:151 minute, 15 secondsTo make the intuition a little concrete, let's take an example, going back to our task board application.
1:201 minute, 20 secondsLet's say our application has a pricing page, and we sell a paid plan.
1:261 minute, 26 secondsAnd whenever a user makes a purchase through our platform, Our payments go through a payment provider, something like Stripe, which is one of the biggest payment providers in the world.
1:361 minute, 36 secondsThen what happens when the payment succeeds?
1:401 minute, 40 secondsWhen the payment is successful, we need to remember that the successful operation that we are seeing here, this happened in their system, in Stripe's system, not
1:491 minute, 49 secondsours. So how do we exactly know that we send the payment to Stripe and Stripe was able to receive the payment and no issues happened their end?
1:591 minute, 59 secondsThe complete operation of us sending the money and them receiving it is completely successful. How do we know that information?
2:072 minutes, 7 secondsSo naturally, we need some kind of signal, and only when we get the signal from Stripe, then only we can unlock the plan for that user after they make the
2:162 minutes, 16 secondspurchase. And the constraint here is the system which needs to know about this signal that the payment was successful on Stripe's end, it is not going to be your browser, which is open in the user's window.
2:292 minutes, 29 secondsWhy? Because at any moment, there can be some kind of network error, because we are talking about our user's network, not our server's network.
2:362 minutes, 36 secondsSo there can be any kind of network error, or the user may close the browser tab by mistake, or maybe their system crashes because of too much of workload.
2:462 minutes, 46 secondsAnything can happen. and if we depend on the browser as a system to receive this signal, then that will not be reliable.
2:542 minutes, 54 secondsThe signal can be lost in any of these instances. That is number one. The second thing is security.
2:592 minutes, 59 secondsWe cannot trust in such a critical operation with such a critical signal that a payment was approved from a client side, because through various techniques, a client-side operation can be modified.
3:113 minutes, 11 secondsIt can cause a lot of security issues. So it has to be our server who gets the signal. our system should only be the source of truth for all these signals.
Chapter 2: Polling against pushing
3:213 minutes, 21 secondsSo what is the first way? How do we know that the payment was successful from the Stripe's end?
3:273 minutes, 27 secondsThe very first solution that we can come up with, the same way that we did for our real-time systems video, the brute force solution, the natural intuitive solution is from our server, after we send the request to Stripe, we start a poller.
3:403 minutes, 40 secondsLet's say every second, we make some kind of API call to check the status of the payment, and if it is still pending, then we keep the poller on.
3:513 minutes, 51 secondsthe moment something happens, some decision happens in Stripe's system about the payment, let's say the payment is failed, then it sends that data back in
3:593 minutes, 59 secondsthe response through the same API that we are polling with, and we update in our database, we send, a response back to our front-end or whatever.
4:064 minutes, 6 secondsSame way if it is successful, then also we update our database, we send a signal to the browser that the payment was successful and the user's plan is activated. And naturally, the brute force solution is never the right solution.
4:194 minutes, 19 secondsSo what is the problem with this approach?
4:214 minutes, 21 secondsFirst is the delay. if you remember the formula from our real-time systems video, the average delay in this case is going to be half a second because we are polling every second. That is number one.
4:314 minutes, 31 secondsThe second is all the requests that we are doing, which is going to waste. So every time the response is still pending, our request is completely wasted.
4:414 minutes, 41 secondsBut one more serious problem here is the load of all these requests.
4:454 minutes, 45 secondsWhy? Because let's say the payment provider, has, around ten thousand merchants like us, and all of them are polling every single second, which means
4:544 minutes, 54 secondsthe payment provider, is getting ten thousand requests per second, which is reaching their API. So naturally, in order to protect their infrastructure, Very aggressively all these merchants.
5:035 minutes, 3 secondsSo now in that situation, we cannot even poll every second.
5:065 minutes, 6 secondsWe'll be severely rate limited, which means that the payment signal that the payment was successful, that will fall to the average, which is if the polling interval is 60 seconds, we'll fall back to 30 seconds of average delay.
5:205 minutes, 20 secondsSo what is the solution here? The solution is to flip the communication direction.
5:245 minutes, 24 secondsSo instead of us asking the payment provider every second, we trust the service, the payment provider service that once the payment is successful, they will tell us on their own.
5:345 minutes, 34 secondsWe don't have to repeatedly ask them whether it is successful or not.
5:385 minutes, 38 secondsThis mechanism of a service communicating back to us once an event happens, This is called as a webhook. Now, webhook itself is nothing fancy.
5:475 minutes, 47 secondsIt is just a very plain, normal-looking HTTP POST request that the provider or any service sends to us, and it does not send to any random endpoint.
5:585 minutes, 58 secondsWe provide a particular URL, a URL where we are listening, we have exposed, and
6:046 minutes, 4 secondswe provide that URL to the service, so that they can send the event data back to us using this API. So they'll just do a POST request to this API endpoint, and that's what we call as a webhook.
6:166 minutes, 16 secondsSo this whole scenario is like a reverse API call because usually we call our services APIs whenever we need them, but in this scenario, they are going to call our API to tell us about a particular event.
Chapter 3: Where the name came from, and who sends them
6:296 minutes, 29 secondsAnd to cover a little bit of history, in 2007, a person named Jeff Lindsay, he proposed this idea that the web architecture also needs a concept like the
6:396 minutes, 39 secondsUnix pipe, a communication primitive, where there is way to push output by a service to another service when a particular event happens.
6:486 minutes, 48 secondsAnd he called them webhooks, which are structured like, user-defined callbacks, which is possible with HTTP POST request.
6:556 minutes, 55 secondsAnd it is compared to the Unix pipe is because, it is similar to rerouting a standard output that we typically do in our terminals.
7:037 minutes, 3 secondsOkay. Then two years later, some engineers at Google, they built a protocol on the same idea for blog feeds, And they call that PubSubHubbub.
7:127 minutes, 12 secondsAnd before we start with the whole webhooks concept, I want to cover a small note here, because every single provider's documentation, they use this little bit differently. Not all the implementations look similar.
7:267 minutes, 26 secondsSo here the provider or the sender is the system where the event actually happens. The consumer or the receiver is us.
7:347 minutes, 34 secondsThe endpoint is the URL on our side, the URL that we have exposed that the provider will send a POST request to.
7:427 minutes, 42 secondsAnd an event can be anything that you predefine.
7:457 minutes, 45 secondsFor example, a payment getting successful from our previous example, or maybe a task moved from one board to another, right? These are called events.
7:547 minutes, 54 secondsWhat is a delivery? A delivery is just one attempt to send the event to the endpoint.
8:018 minutes, 1 secondAnd it is important here because one event can have multiple deliveries.
8:058 minutes, 5 secondsThis is a very important thing to keep in mind whenever you are working with webhooks. you have to implement with this assumption that the event can be delivered
8:158 minutes, 15 secondsmultiple times. And we'll come back to why that is the case, but that is something to keep in mind. A subscription is, just our registration in the service, which
8:248 minutes, 24 secondsbasically says that this is the URL that we are exposing, and these are the event types that we'll be expecting. Before we receive any webhooks, This is the code that is going to receive it.
Chapter 4: One delivery, end to end: the receiver
8:338 minutes, 33 secondsThere are three packages here. In the main, it sets up one route, which is a POST request for /hooks/github.
8:408 minutes, 40 secondsthe inbox package, that is the handler.
8:428 minutes, 42 secondsIt reads the complete body, then it checks the signature, using this package called Verify, then it stores the delivery ID and it responds back.
8:498 minutes, 49 secondsThat is the typical structure of a webhook handler. And this is the receiver that is running on a Linux machine.
8:568 minutes, 56 secondsIt does not have a public address, so for this to receive any kind of communication from the internet, we need to open a tunnel.
9:049 minutes, 4 secondsSo that's what I have done here.
9:059 minutes, 5 secondsa tunnel is basically a program which gives a particular port which is not exposed to the internet, a public HTTPS address.
9:149 minutes, 14 secondsand we have various services like ngrok or Cloudflare Tunnel and so on.
9:199 minutes, 19 secondsAnyway, this random hostname that you're seeing here, now it forwards to port number 8081. So on the repository, we add a webhook, the same URL, a JSON, a secret, And for now, only the push event.
9:309 minutes, 30 secondsand then GitHub pings this new webhook. And here you can see the ping.
9:349 minutes, 34 secondsand when push a commit, if you see the receiver, you can see that we have received one POST request, and you can see the event name in the header, a delivery ID, a signature, and the response that we returned, which is 202.
9:469 minutes, 46 secondsGitHub also keeps its own copy of all these attempts.
9:509 minutes, 50 secondsSo if you check recent deliveries It will show the same headers, the payload and the response that we returned.
Chapter 5: The anatomy of a delivery, and the timeouts
9:569 minutes, 56 secondsOkay, now we want to take a closer look at what actually did we receive. First thing, as we have already discussed, a post request to the URL we have exposed.
10:0510 minutes, 5 secondsThen a content type header which says that the body is JSON, which is obvious because we are expecting JSON.
10:1110 minutes, 11 secondsThen there is a header which says what is the type of the event, which is X GitHub event. And then we also have a header with a unique delivery ID with the key X GitHub
10:2010 minutes, 20 secondsdelivery. Then we also have a signature header with X-Hub-Signature-256, which, we are going to come back to the whole signature process.
10:2810 minutes, 28 secondsAnd then we have a body. the complete event data as JSON.
10:3210 minutes, 32 secondsNow, how does the provider who is sending the webhook will know that the delivery was successful? The answer is, like any other HTTP request, the provider is going to depend on the status code.
10:4310 minutes, 43 secondsSo any response with the status code in the series of two hundred will be considered as success. It can be two hundred or two hundred two.
10:5110 minutes, 51 secondsThat does not really matter in most cases.
10:5310 minutes, 53 secondsBut if you send any other status code like three hundred or four hundred, then that will always be considered as a failure.
11:0011 minutesThen the second condition is the time.
11:0311 minutes, 3 secondsFor example, if we take GitHub as example, you only have ten seconds to respond back to the webhook, to the post request.
11:1111 minutes, 11 secondsSimilarly, Shopify has the time constraint of five seconds. For Slack, it is going to be three seconds.
11:1811 minutes, 18 secondsSame for Microsoft Graph, if you are, working with Outlook APIs and all.
11:2311 minutes, 23 secondsSo it is important that whatever provider that we are using, we check their documentation, and we check this time that the provider has assigned us to respond back. If we don't, then they are going to consider that as a failure.
11:3411 minutes, 34 secondsAnd of course, in cases of failure also, all these providers have their own retry mechanism, which we'll cover in a bit. Now, what does the registration process looks like?
11:4311 minutes, 43 secondsWhat does the process of us providing or exposing our endpoint to our provider
11:4911 minutes, 49 secondslooks like? the webhook registration form usually has a URL, a secret, and list of event types. One advice here is if you have multiple providers integrated in your
11:5911 minutes, 59 secondsback-end service, which most likely you have because if you have a fairly complicated, fairly advanced back-end, then you are most likely interacting with
12:0712 minutes, 7 secondsmultiple providers. For example, let's say you have a GitHub integration and a Stripe integration. So the advice here is you should always keep different URLs for each
12:1612 minutes, 16 secondsprovider. So for GitHub, it should be something like /hooks/github, and for Stripe it should be something like /hooks/stripe.
12:2512 minutes, 25 secondsYou should never generalize them, something like /hooks/callback. Each provider should get its own URL.
12:3112 minutes, 31 secondsWhy? Because each provider has, their own set of headers, their own, style of signatures, and they have different retry mechanisms.
12:3912 minutes, 39 secondsAll of those are specific to the handler that you're going to register for that provider, and you have to keep all that into account in the handler logic.
12:4712 minutes, 47 secondsSo it is always a good idea to separate the endpoints, the handlers and everything based on the providers.
Chapter 6: Handshakes, and a tunnel to your laptop
12:5312 minutes, 53 secondsSome of the providers also add an extra step before they start sending their first event, which is called a handshake.
13:0013 minutesHandshake basically means that the provider will first send a request to the new URL that you just registered, and it will wait for a specific answer.
13:0913 minutes, 9 secondsand once it receives the answer, then it will start sending, whatever that you are registering for. To take a few examples, For Microsoft Graph, it will expect you to send a validation token that you need to return in plain text.
13:2213 minutes, 22 secondsSimilarly, for Discord, it sends a ping message, and it will expect a pong message in response. For Amazon SNS, it will send you a subscription confirmation message and a URL which you will have to visit and do a certain operation.
13:3613 minutes, 36 secondsWhy do they do all this? Why do they add this extra step?
13:3913 minutes, 39 secondsBecause a webhook system, whatever URL that you provide during the registration, it will call that URL. It will send the events to the URL.
13:4813 minutes, 48 secondsIt means that if there is no handshake mechanism for webhook registration, anyone, a malintentioned person, they can register a victim's address to a system
13:5813 minutes, 58 secondsthat they are trying to target, and they can redirect a provider, let's say AWS provider or Stripe provider or GitHub provider, by signing up for all the event
14:0614 minutes, 6 secondstypes and continuously sending all these events to the victim as form of DDoS attack. One more practical thing that you will face frequently while developing in
14:1614 minutes, 16 secondslocal is a webhook request by its nature is a inbound request, which means a request which is coming from the internet to your system.
14:2514 minutes, 25 secondsWhich means that if your laptop, while at least you are doing local development, is behind a home router.
14:3114 minutes, 31 secondswhich most of our laptops are, then these routers, these consumer home routers, they do not really forward requests to the devices which they have received from the internet for obvious reasons.
14:4214 minutes, 42 secondsAnd on top of that, the address localhost does not really, mean anything to any server that is operating in the internet.
14:4914 minutes, 49 secondsThey work with domain names and IP addresses. So during development, if you implemented a feature, then a webhook event cannot really reach you. It cannot reach your laptop.
14:5914 minutes, 59 secondsAnd for that exact scenario, during development, if you want to test your feature, you have to use a tunnel, something like ngrok or Cloudflare.
15:0715 minutes, 7 secondsall these tunnel services, they will give you a temporary HTTPS endpoint, and you
15:1315 minutes, 13 secondscan use that URL to register for your webhooks, so that whenever a event is received on that URL, they forward that to your local port through a very secure mechanism, and then you can test whatever implementation that you have done.
Chapter 7: Trusting a delivery: the threat
15:2515 minutes, 25 secondsAnd if you have not noticed a major security threat to this whole webhooks concept, let me point that out for you.
15:3415 minutes, 34 secondsThe endpoint that we talked about that we are going to expose for our, external provider during registration, that endpoint is going to be a public URL, and it is going to receive a post request with some kind of data.
15:4715 minutes, 47 secondsAnd what is the result of that? We are going to take that request, and we are going to unlock some user's paid plan
15:5515 minutes, 55 secondsfrom that event, which means that anyone who can guess the URL, because most of these webhooks URLs follow a standard pattern, /webhooks or /hooks or /callback,
16:0516 minutes, 5 secondssomething like that. If someone can guess it and they can post a JSON body which says that the payment is successful for this particular user ID, then they can take serious advantage of our system, which is a major security threat.
16:1916 minutes, 19 secondsAnd if you're thinking HTTPS is the answer here, that is not going to help because the primary mechanism of using HTTPS is so that nobody can intercept or nobody can read the bytes while it is in transit over network.
16:3316 minutes, 33 secondsBut it does not really help you, with any kind of owner information or who exactly, wrote this data. So we need a mechanism to make sure that this event data that we're receiving in our exposed endpoint, it comes from our provider.
16:4916 minutes, 49 secondsWe need a guaranteed way to know this information. And there are five different ways to implement this security mechanism.
Chapter 8: Five ways to prove it, and HMAC
16:5616 minutes, 56 secondsThe first one is the weakest kind, where the provider is going to send the secret token in the URL itself, kind of like a basic authentication, which can work, but
17:0617 minutes, 6 secondsthe problem with that is, since URLs are logged in different systems, in our local log files or in your, production log services, like something like CloudWatch
17:1517 minutes, 15 secondsor Elasticsearch or any kind of log service, then the token is also going to be printed everywhere.
17:2117 minutes, 21 secondsSo if some kind of leak happens, then again we have that risk of someone intercepting or sending a fake request with that token.
17:2817 minutes, 28 secondsThe second method is an IP allowlist.
17:3017 minutes, 30 secondsAll these services that we are talking about, GitHub, Stripe, or another payment provider called Polar, all these webhook systems, all these webhook providers, they
17:3817 minutes, 38 secondsexpose a list of IPs, and they say that all our events are only going to come from these IPs. Then what you do in your firewall configuration, in your cloud infra, you only allow requests from these particular IPs.
17:5117 minutes, 51 secondsAnd for all the other ones, you block it, which is more secure than the first solution, but it is not complete on its own. Then comes the third method.
17:5917 minutes, 59 secondsThis is called a mutual TLS.
18:0118 minutes, 1 secondHere what happens, the provider gives you a client certificate, and we are supposed to make use of that. The fourth one is the most common one.
18:0818 minutes, 8 secondsPretty much all the platforms in our ecosystem uses this mechanism, where what happens, a signature is calculated over the request body, and the secret key to
18:1918 minutes, 19 secondscalculate that signature is only thing that only you have and your provider has. No one else has that secret.
18:2618 minutes, 26 secondsSo almost 65 to 80% of the providers that you will see in the market, they use this mechanism. And the fifth mechanism is using a signature with a public key, where
18:3618 minutes, 36 secondsthe provider has the private key and they sign using the private key, and you have the public key to verify whether it was signed by a provider or not.
18:4418 minutes, 44 secondsThis is something that is, done by Discord. But throughout this video, what we are going to use is the fourth method.
18:5118 minutes, 51 secondsThis is the most common way of implementing security in our webhooks implementation. And this signature thing that we talked about as our fourth method,
19:0119 minutes, 1 secondthis is called an HMAC, which stands for Hash-based Message Authentication Code.
19:0619 minutes, 6 secondsIf you remember our HTTP video and the security video, we have already discussed about hashing, which is a kind of a formula or a function which takes some data, which takes some bytes, and does not matter what data that you provide.
19:2019 minutes, 20 secondsAs an output, it gives you a fixed-length string, a fixed-length checkpoint, a fixed-length fingerprint.
19:2619 minutes, 26 secondsAnd even if you change one letter, one byte of the input data, the whole fingerprint is going to change.
19:3219 minutes, 32 secondsSo what the provider does, they compute the HMAC SHA-256 hashing of the body. Using the shared secret, which you also have, and they put the result in the header.
19:4319 minutes, 43 secondsThen once you receive the webhook event, you compute the same thing over the same body that you have received with the same secret that the provider has already given you, and then you compare both the signatures.
19:5619 minutes, 56 secondsAnd if your signature matches with the signature that the provider has sent in the header, then we can be rest assured that this has been sent by our provider and not by some, external user who is trying to take advantage of the system.
20:1020 minutes, 10 secondsThis is Stripe's Go SDK, and this is the file which actually verifies the webhook.
20:1420 minutes, 14 secondsAnd if we look at the header parsing code, here T is the Unix timestamp and V1 equals the signature. And there can be more than one V1, and then it compares with
20:2420 minutes, 24 secondshmac.Equal. But here, what exactly the provider is going to sign with the key, that is going to be different for each provider, and you have to check the documentation of that provider to know for sure.
Chapter 9: What exactly is signed, and the raw-body trap
20:3820 minutes, 38 secondsFor example, GitHub only signs the body.
20:3920 minutes, 39 secondsBut Stripe signs the timestamp, a dot, and the body, and it adds the timestamp so that you get protection from any kind of replays. We'll talk about replays next.
20:4820 minutes, 48 secondsIn the Standard Webhooks scheme, if you check, it says to sign the delivery ID, a dot, and a timestamp, and a dot, and the body, so the ID also gets protection.
20:5820 minutes, 58 secondsSimilarly, if we look at Twilio, it signs the complete URL of your endpoint with all the form fields in the sorted order with SHA-1 to enforce that the exact URL also matches. Now, there is a issue that can happen here.
21:1121 minutes, 11 secondsSince the signature that gets calculated is over the same bytes, the exact bytes.
21:1621 minutes, 16 secondsLet's say you use some kind of framework, for example, you use Node.js with Express, it reaches your handler, which is what express.json does.
21:2321 minutes, 23 secondsThen you take that object and you encode it back to a string, and then you compute the HMAC. And if the provider wrote the JSON with no spaces and your encoder puts a space after every column, the data is going to be different for both the cases.
21:3821 minutes, 38 secondsAnd as a result, the HMAC is also going to be different, and the delivery is going to fail all the verifications that you're doing there.
21:4521 minutes, 45 secondsSo the general rule when it comes to your handler, which is going to receive the webhooks, is you need to read the body as bytes first, then verify those bytes, and
21:5521 minutes, 55 secondsthen you parse. You should not parse before you have verified the bytes itself using the secret key, using HMAC.
22:0122 minutes, 1 secondSo if you want to take a look at some of the failure modes, here, first, the receiver verifies the signature over the raw bytes, and it sends 202 as a
22:1022 minutes, 10 secondssuccessful response. Now, if I change the secret on GitHub side, and then redeliver, the header will no longer match what we will compute, and the receiver will answer
22:1922 minutes, 19 seconds401 as unauthorized. And GitHub will also record that part that we responded with 401. Third time, we will correct the secret, but in the receiver side, we will
22:2922 minutes, 29 secondsfirst parse the JSON and then re-encode instead of first verifying, and then the verification will again fail.
22:3522 minutes, 35 secondsWhy? Because you're not supposed to parse, then encode, and then verify. You are supposed to verify first, then you parse. Otherwise, the verification is going to fail.
Chapter 10: Replays, and constant-time comparison
22:4422 minutes, 44 secondsOkay, now the solution for our first security issue is this HMAC, which is identifying the provider. That is fixed by the HMAC mechanism.
22:5222 minutes, 52 secondsBut then the next problem that we face is the time.
22:5622 minutes, 56 secondsLet's say through some kind of man-in-the-middle attack, the attacker is successfully able to catch or capture one delivery attempt, which is made by your provider to your service.
23:0623 minutes, 6 secondsIt was able to get all the headers and all the data and everything. One payload, complete payload.
23:1123 minutes, 11 secondsAnd then after one hour or two hours, the attacker tries to make the same request to you with the same headers, with the same data and everything, which the attacker got from the provider.
23:2123 minutes, 21 secondsOr maybe the attacker tries to, make this request 1,000 times.
23:2523 minutes, 25 secondsThis time, what happens, since this is a real signature, because it was captured request, this time your handler is going to, verify successfully, and it is going to let it through for that webhook handler.
23:3623 minutes, 36 secondsThis is what we call as a replay attack, and to prevent this, we make use of timestamps. That is why Stripe, in its webhook, it puts the time of the attempt inside the signed string.
23:4823 minutes, 48 secondsIt is part of the signature, and that's why it cannot be altered, or it cannot be broken without breaking the whole signature.
23:5423 minutes, 54 secondsAnd its library also rejects anything which is older than five minutes.
23:5823 minutes, 58 secondsOne small note here is when you are trying to compare your computed signature with the one in the header that the provider has sent you, try not to use the ordinary equals that your programming language has given you.
24:1024 minutes, 10 secondsWhy? Because if we use an ordinary string comparison, the way it works is the moment it finds the first byte in that string which does not match with the string that you're trying to compare with, it will fail at that point.
24:2424 minutes, 24 secondsIt will stop comparing. So The time difference, there is going to be some kind of time difference there.
24:2924 minutes, 29 secondsSo if there is an attacker who can measure that time over many requests, over 1,000 requests or a million requests, let's say, then they can, build a signature or derive the signature byte by byte by some kind of algorithm.
24:4124 minutes, 41 secondsAnd that is why every programming language gives us this, function, this feature called as constant time comparison.
24:4824 minutes, 48 secondsFor example, in Go, we have hmac.Equal. In Node.js, we have crypto.timingSafeEqual. In Python, we have hmac.compare_digest.
24:5724 minutes, 57 secondsAll these functions, what they do, it does not matter how much of a difference there is between two strings.
25:0225 minutes, 2 secondsThe time to compare both of them are always going to be equal, no matter how many times you try. So there is no pattern to figure out the mechanism of how the signature works, where it stops, and all these telltales.
Chapter 11: SSRF: the provider's own danger
25:1625 minutes, 16 secondsThere is one more security problem here, but this time it is on the provider side. For example, on Stripe's side or GitHub's side.
25:2225 minutes, 22 secondsHere, what happens, your provider, it calls whatever URL the customer types in the registration form. And the provider calls this URL from its own network.
25:3225 minutes, 32 secondsSo let's say if the attacker registers something like http colon this IP address, which on most of the cloud providers, is the metadata service.
25:4025 minutes, 40 secondsAnd what does this metadata service do?
25:4225 minutes, 42 secondsIt gives you the credentials, or it gives you the hostname of an internal admin service. And as usual, the provider's webhook dispatcher, it makes a POST
25:5125 minutes, 51 secondsrequest to that. And using this whole loophole, the attacker can do a lot of destructive things. This kind of attack is what we call as a server-side request forgery. So what is the solution for this?
26:0226 minutes, 2 secondsJust checking the URL, during registration, that is not going to be enough. Because if the attacker wants, they can configure it in a way that the
26:1126 minutes, 11 secondsdomain resolves to a public address during registration while you are doing your own checking. But later on, once the registration is over, they can convert
26:1926 minutes, 19 secondsthat into a private address, or maybe the public address will do some kind of redirection to the private address.
26:2526 minutes, 25 secondsSo the right kind of, defense here for this kind of scenario is, first, always try to resolve the name yourself and check the address against a fixed set
26:3626 minutes, 36 secondsof private ranges that you have previously configured in your checking code, and never follow any kind of redirects.
26:4326 minutes, 43 secondsBecause in HTTP, whenever we get a response, like in the series of 300, 301, 302, or something like that, the standard behavior is you are supposed to follow whatever, redirect that you have gotten along with the status code.
26:5726 minutes, 57 secondsBut in case of webhooks, it is a security threat, so you should never follow any redirects. That is exactly why when you are using a webhook provider and if you
27:0627 minutes, 6 secondsreturn any other status code other than 200, it is going to be considered as failure. So as you are thinking from the perspective of the webhook provider itself, you also need to take the same security mechanisms.
27:2027 minutes, 20 secondsSo only consider it as a success if that status code is 200 series. Otherwise, you consider it as a failure.
27:2827 minutes, 28 secondsAnd if you can, you should always send the webhook from a separate network through something called as an egress proxy.
27:3527 minutes, 35 secondsStripe has an open source version of this called Smokescreen, which you can take a look at. Okay, now let's assume that the signature is right, but we face another problem now. The provider has sent you the POST request.
Chapter 12: At least once: idempotency and ordering
27:4827 minutes, 48 secondsYou received it, and the handler which received the event, it did its work. Whatever database row it had to write, it did that.
27:5527 minutes, 55 secondsAnd then it responded with the status code of 200. But that 200 got lost in the network. It did not reach your provider for some reason.
28:0328 minutes, 3 secondsMaybe the connection dropped or the load balancer got restarted during that time.
28:0728 minutes, 7 secondsSomething happened, which is very common when you're talking about back-end services and cloud infrastructure. So the provider never received that response.
28:1428 minutes, 14 secondsSo from the perspective of the webhook provider, that delivery is a failure.
28:2028 minutes, 20 secondsSo as any provider should do, it tries to retry the delivery with the same payload. So even though you have already done the work for the same event, you will
28:3028 minutes, 30 secondsreceive the same event again, maybe after a few seconds or a few minutes in any order, which is not predictable beforehand.
28:3628 minutes, 36 secondsThis is exactly why in pretty much every provider's documentation, they use this phrase called at least once.
28:4228 minutes, 42 secondsWhich means that you can be rest assured that the event will reach your service, it will reach your back-end at least once. It will never get lost.
28:5028 minutes, 50 secondsBut the other side of that issue is it can be more than once. It will never be exactly once. Why? Because of the issue that we just saw.
28:5928 minutes, 59 secondsThe acknowledgement that we are trying to send to the provider, it can be lost due to some kind of issue in the network. So what is the solution here?
29:0629 minutes, 6 secondsThe solution here is our receiver, which is receiving all these events, and it is handling all these events, doing some kind of side effects.
29:1429 minutes, 14 secondsIt should be safe to call this receiver with the same event multiple times.
29:1929 minutes, 19 secondsNo matter how many times we call this receiver function with the same event, the side effects should happen only once. And how can that happen?
29:2729 minutes, 27 secondsUsing this mechanism called the delivery ID, which every provider gives you for a particular event. in case of GitHub, which we already saw, it is going to be in the header X-GitHub-Delivery.
29:3729 minutes, 37 secondsAnd in case of Stripe, it is going to be inside the body called event ID. And the Standard Webhooks specification says it'll be something like webhook ID.
29:4429 minutes, 44 secondsSo the point here is, does not matter how many times your provider does the retry for a particular event in case of, failing to receive the acknowledgement, the
29:5429 minutes, 54 secondsdelivery ID for a single event is always going to be the same across all these
30:0030 minutesretries. So using that delivery ID, what we can do from our receiver side, we can keep a table in our database. And what do we store there?
30:0730 minutes, 7 secondsWe can store all the webhooks that we have already processed, and we will store the delivery ID, and we'll make that delivery ID as unique constraint.
30:1730 minutes, 17 secondsThere can never be two rows in our table with the same delivery ID. Then what happens? But this mechanism itself is not safe yet.
30:2530 minutes, 25 secondsOne more safety mechanism, consistency mechanism that you have to implement inside the receiver function is, you have to make sure you insert
30:3430 minutes, 34 secondsthe delivery ID, in the, table that you're storing all the webhooks that are getting processed in the same transaction where you are doing the actual work.
30:4230 minutes, 42 secondsMaybe you are inserting some kind of row as a side effect of that event or whatever that you're doing. It should happen in the same transaction where you also store the delivery ID. Why is that important?
30:5230 minutes, 52 secondsBecause If you do the work first, whatever side effect, and then store the ID afterwards, if there is some kind of crash that happens during these two operations,
31:0131 minutes, 1 secondmaybe your backend goes, maybe your container gets restarted because of out of memory error, something happens, then you already did the work, but you could not store the delivery ID in your database.
31:1331 minutes, 13 secondsSo when a replay happens from the provider side, you get that event, but this time you did not find an entry in your table that you have already processed that
31:2231 minutes, 22 secondsevent. And because of that, you do that work again, which can cause a lot of issues in your system.
31:2731 minutes, 27 secondsSimilarly, if you do the other way around, if you store the delivery ID first and then do the work, but if for some reason the work fails, the database insertion
31:3631 minutes, 36 secondsfails, the update fails, or something happens, then the next time you get the same event as a retry, you will see that, okay, you have already stored the delivery ID, so you don't need to do the same work again.
31:4731 minutes, 47 secondsEven though the work itself has failed and you would have benefited from doing the work again. So as a safety mechanism, you should always keep both of them in a single transaction. So either both of them happen or none of them.
32:0132 minutes, 1 secondthis property is what we call as idempotency, which means that it does not matter how many times a request is made, the effect is the same because of how the request handler is implemented.
32:1232 minutes, 12 secondsThe second issue that happens because of the retries is the order.
32:1632 minutes, 16 secondsIn 2017, the person who was working on Stripe's API at that time, he wrote down this case of the issue that happens with the order.
32:2432 minutes, 24 secondsSuppose you have the scenario where the provider generates two events for one object, created then deleted.
32:3032 minutes, 30 secondsThe delivery of the created event, it fails once, maybe because your server was getting deployed or something, and then it gets retried after five minutes.
32:4032 minutes, 40 secondsBut the delivery for the deleted event, that gets sent in a second, and that gets successful. So here what happened, you received the deleted event first, and then you received the created event.
32:5232 minutes, 52 secondsAnd if your handler, which is processing the webhook events, it takes those events at face value, now you'll have a row in your database for a object which does not exist, which has already been deleted.
33:0433 minutes, 4 secondsSo this is why in Stripe's documentation you can find that, where they say, "Events are not delivered in order." And the timestamp that you get, they are calculated in seconds.
33:1433 minutes, 14 secondsSo if two events get generated almost instantly, no matter in what order, they are going to share that timestamp if they happen under one second.
33:2333 minutes, 23 secondsSo what is the solution here?
33:2433 minutes, 24 secondsNumber one, We need to take that event just as a signal, but we should not take the data from itself.
33:2933 minutes, 29 secondsOnce we receive the signal, we fetch the original state, the current state of the object from the source, from the provider's API, and then we take our decision based on the current state.
33:4033 minutes, 40 secondsThen the order will not affect us because we are always taking the current state as the source of truth. But it is going to cost us one API call.
33:4833 minutes, 48 secondsSecond solution, attach a version or an updated_at field on the object itself, and we only apply that event if it is something that is newer than what we already have, and we'll do that in one transaction.
34:0034 minutesAnd the third solution is we keep a buffer, and we will keep holding events in that buffer for a particular object until all the earlier events have arrived there.
34:1134 minutes, 11 secondsBut this buffering solution can cause some issues because there is no way for this to be predictable. Some providers do offer, strict ordering as a feature, which means
34:2134 minutes, 21 secondsthat they guarantee you the order that you will receive your events in, those are the accurate orders. You do not have to worry about the correct ordering.
34:2934 minutes, 29 secondsAnd of course, they charge you extra for that. So what does the provider do when the delivery fails, when your endpoint
Chapter 13: Retries, backoff, and the clock against the load
34:3634 minutes, 36 secondsreturned a failure response or no response at all, the request timed out or something happened? Naturally, it retries.
34:4334 minutes, 43 secondspretty much every single webhook provider, they have some kind of retry mechanism. But the strategy for this retry is not the same.
34:5234 minutes, 52 secondsEvery provider has its own retry schedule.
34:5534 minutes, 55 secondsSo before you integrate any provider, have to check their documentation, what is going to be the retry schedule for that provider.
35:0235 minutes, 2 secondsFor example, Stripe, if you talk about it retries with some kind of exponential back-off, and it retries up to three days.
35:0935 minutes, 9 secondsIf it is still failing even after three days, then it completely disables that endpoint, the endpoint that you have exposed and registered with the Stripe provider, and then it sends you an email.
35:1935 minutes, 19 secondsSimilarly, Svix, which is a very popular webhooks as a service provider, which a lot of companies use.
35:2635 minutes, 26 secondsWhy? because implementing the webhook service itself takes a lot of work and it takes a lot of engineering effort.
35:3235 minutes, 32 secondsYou have to take into account all these edge cases that we've been talking about.
35:3635 minutes, 36 secondsYou have to take into account all these security issues that we've been talking about. So it is not a small feature.
35:4235 minutes, 42 secondsSo Svix is a very popular service which most companies use so that they can
35:4735 minutes, 47 secondsdelegate all these functionalities of handling webhooks to Svix, and, it
35:5335 minutes, 53 secondsprovides some kind of embedded interface or maybe you can use its APIs to implement whatever that it is providing you so that you don't have to worry about all these edge cases, the security issues, then these retries and all that.
36:0536 minutes, 5 secondsAnyway, so Svix, if you are using Svix as a service for your webhooks, then the way it works is it retries once immediately after a failure happens, then after five
36:1536 minutes, 15 secondsseconds, then five minutes, then after thirty minutes, then after two hours, then after five hours, then after ten hours, and so on.
36:2236 minutes, 22 secondsSimilarly, Shopify, Slack, Polar, all these services, they all have different retry scheduling. But if we are talking about GitHub, then it does not retry.
36:3136 minutes, 31 secondsIt retries zero times. so if your server was down when GitHub was trying to deliver a event, then that delivery is completely gone.
36:4036 minutes, 40 secondsGitHub, from its own side, it will not try to redeliver that.
36:4436 minutes, 44 secondsWhat you have to do is you have to manually press the Redeliver button, or you can write a script which interacts with GitHub's API.
36:5236 minutes, 52 secondsIt lists all the failed deliveries that happened, and then through the API, it tries to redeliver them.
36:5836 minutes, 58 secondsOkay, now if we try to combine the concepts, let's say you have ten seconds or five seconds or three seconds to respond to the delivery attempt.
37:0637 minutes, 6 secondsAnd every time you miss to acknowledge this delivery attempt, then that becomes a retry from your provider's side.
37:1337 minutes, 13 secondsAnd all these retries, they get added to your existing traffic load that is happening because of your own users.
37:2037 minutes, 20 secondsSimilarly, end burst traffic is very common because of scenarios like, let's say, if you are using some kind of billing provider, then on the first of the month, the provider, it renews all the subscription at once.
37:3237 minutes, 32 secondsOr if you are using some kind of marketing tool, then it sends an email to, let's say, half a million people, and it will send you the delivery receipt for each
37:4137 minutes, 41 secondsrecipient. And suppose your handler, the way it works is it does all the work inside the request, the verification part, then updating two or three tables as a
37:5237 minutes, 52 secondsside effect, then calling other APIs, and then responding back, then giving the acknowledgement to the webhook provider.
37:5837 minutes, 58 secondsIf it happens like that, then most likely it is going to miss the deadline that your provider gives you, either ten seconds or five seconds or three seconds.
38:0738 minutes, 7 secondsThen every time it misses that deadline, that again becomes a retry, which is more traffic load. So the ideal workflow that we should do to protect our
38:1738 minutes, 17 secondsinfrastructure, to protect our service from all these load scenarios is your receiver should be very thin. It should only do a fixed number of steps.
38:2638 minutes, 26 secondsFirst, read the body, then verify the signature.
38:2938 minutes, 29 secondsThen store the delivery attempt in your database table, then answer back immediately with some 200 series code, and then stop.
38:3738 minutes, 37 secondsDo not do anything. Wait for the next event.
38:3938 minutes, 39 secondsThen what happens, the component that should actually do the work, that should happen from a background worker. Ideally, you should have some kind of queue.
38:4838 minutes, 48 secondswe talked about task queues in one of our earlier videos.
38:5138 minutes, 51 secondsso this background worker takes all the entries from the queue, and then it does all the processing in a asynchronous manner.
Chapter 14: Building your own: the outbox
38:5838 minutes, 58 secondsEverything that we have discussed so far was about the receiving part.
39:0239 minutes, 2 secondsWhen we are the receivers and we are depending on a provider, something like GitHub or Stripe, to send us some events.
39:1039 minutes, 10 secondsNow let's talk about the sending side. When we become the webhook provider, when we offer these registrations, when we have to send events to other services.
39:2039 minutes, 20 secondsso going back to our earlier task board application, there if you see, every time you move a particular task across different boards, there is an event that is happening which is task.moved.
39:3139 minutes, 31 secondsAnd every event has a sequence number, the task, who exactly moved it, and when did they move it. And let's say one of your users, a customer, they want to know or
39:4139 minutes, 41 secondsthey want to be signaled with this event, which is whenever a task moves to the status done, they want to get that signal programmatically so that they can post it
39:5039 minutes, 50 secondsto some kind of chat or some kind of channel, or they can build some of their own logic on top of that. So for that, what they do, they give us a URL.
39:5939 minutes, 59 secondsSince we are the webhook providers now, we take that URL. so they give us the URL, and we have to give them a secret.
40:0640 minutes, 6 secondsThe same way Stripe used to give us, the same way GitHub used to give us.
40:1040 minutes, 10 secondsSo as a naive implementation, as an obvious version of this implementation, in the move handler, after saving the move in our database, we call http.Post to the customer's URL, whatever URL our customer has given us.
40:2240 minutes, 22 secondsBut if we do that, there can be three issues here. First, if the customer's API endpoint is slow or it is down, then what happens?
40:3140 minutes, 31 secondsOur move handler itself, it takes that latency inside of it.
40:3540 minutes, 35 secondsNow it has to wait until that URL resolves, then only it can respond back to our front end. So if their API is down or their API is not optimized or it has
40:4640 minutes, 46 secondssome issues, then that becomes part of our latency, which obviously we do not want.
40:5140 minutes, 51 secondsThe second issue, let's say the move operation was successful and we were able to update that data in our database, but for some reason our container went down or
41:0141 minutes, 1 secondour server was redeployed, something happened or some kind of crash happened, and we were not able to make that post request.
41:0841 minutes, 8 secondsWe were not able to send that event to our customer, which means that the operation was successful, but We did not do the webhook attempt.
41:1641 minutes, 16 secondsThe third issue where, let's say, we try to do the webhook attempt first.
41:2141 minutes, 21 secondsWe do the post request first, and then we try to do our own work, which is updating our database. But let's say the post was successful, the attempt was successful,
41:2941 minutes, 29 secondsbut for some reason, our database operation itself failed, or maybe our backend crashed after we did the post request.
41:3641 minutes, 36 secondsThen what happens? we told our customer that the move was successful, the move has already happened, but that is false. It has not happened because that has not happened in our database.
41:4641 minutes, 46 secondsSo what is the solution here? The solution is concept called as outbox.
41:4941 minutes, 49 secondsWhat is an outbox? An outbox is just any normal table in your database, the same database where you store everything, even the tasks itself.
41:5841 minutes, 58 secondsSo the way to implement this is your move handler, which actually moves the task.
42:0242 minutes, 2 secondsIt starts a transaction where it updates the task first in our database, in the task table, and then in the same transaction, it also inserts a row in the outbox table, which has the complete event data, and then it commits it.
42:1542 minutes, 15 secondsSo because both of them are inside of one database transaction, we can be sure that either both of them happen or none of them happen.
42:2342 minutes, 23 secondsAnd then what we do, we start a separate process, maybe a background worker, which then reads all these entries from these outbox, and it does the delivery attempt as a asynchronous process.
42:3542 minutes, 35 secondsAnd if you remember the databases video, this is exactly the write-ahead log mechanism that we talked about, which is relevant in the context of databases.
42:4342 minutes, 43 secondsBut here we are applying that in the context of events, where we write our intention first to somewhere which is durable, which is protected from any kind
42:5342 minutes, 53 secondsof crashes. And then we let another process, some other worker, to do the actual delivery. And as a result, our move handler, it is also not affected from any kind of latency which is caused by our customer's URL.
43:0643 minutes, 6 secondsit can return the response to the browser, to our front-end as fast as it was doing before. Here we can see we have three tables: endpoints, which has the URL and
Chapter 15: The dispatcher: sign, POST, record, retry
43:1543 minutes, 15 secondsthe secret, The outbox and the deliveries, where we add one row per each attempt.
43:2143 minutes, 21 secondsif you look at the move handler now, it inserts into the outbox inside the same transaction as the task update, and then the dispatcher, it takes one outbox row at
43:3043 minutes, 30 secondsa time. It signs the body with the endpoint secret in the Standard Webhooks format that we already discussed.
43:3643 minutes, 36 secondsThen it does a POST request with a ten-second timeout, and it saves that attempt in the database.
43:4243 minutes, 42 secondsAnd based on the response that we get, it either marks it as delivered or it schedules the next retry.
43:4943 minutes, 49 secondsWe also have a security guard here, which resolves the URL before any of this happens, so that we don't do, any of the private calls that we talked about, which can cause a security issue.
44:0144 minutes, 1 secondAnd to understand a little bit more about what exactly the dispatcher does per delivery, first it has to do the signing, and it signs the ID, the timestamp, and the body in the Standard Webhooks format.
44:1344 minutes, 13 secondsUsing what? Using the endpoints secret that our customer has given us. Then it does the POST request with a timeout.
44:2144 minutes, 21 secondsAnd here we have chosen to keep the ten seconds timeout.
44:2444 minutes, 24 secondsThere is no hard rule here based on what kind of service that you're providing, based on the constraints and your promises.
44:3144 minutes, 31 secondsYou can derive on any timeout value, but ten seconds is the standard which most people keep. That's why we have kept the ten seconds timeout.
44:4044 minutes, 40 secondsThen it also records the attempt it stores in database, the status code that it received, the first two KB of the response, and the time.
44:4944 minutes, 49 secondsIf it received a two hundred response, which is a successful response, it saves that event as delivered.
44:5544 minutes, 55 secondsWe don't need to do any kind of retrying since the attempt was successful.
44:5944 minutes, 59 secondsIf it is anything else, then it tries to compute when should the next retry happen with some kind of exponential backoff and jitter.
45:0845 minutes, 8 secondsWhat is exponential backoff? It means that, instead of keeping a fixed time for your retry, instead of retrying every five minutes, you keep extending the time.
45:1745 minutes, 17 secondsLet's say first retry happens at five seconds, then after five minutes, then after fifteen minutes, then after one hour.
45:2445 minutes, 24 secondsWe try to increase the time every time we do a retry attempt. And what is jitter? Jitter is basically a way to add some kind of randomness.
45:3345 minutes, 33 secondsYou compute a random number, and you add that to your exponential backoff time.
45:3845 minutes, 38 secondsSo let's say your exponential backoff says that the next retry should happen at five minutes. On top of that, what you do, you add some kind of jitter, which means you add some kind of random seconds.
45:5045 minutes, 50 secondsSo instead of happening at exactly five minutes, it happens at, let's say, five minutes forty-two seconds.
45:5645 minutes, 56 secondsAnd the reason we do that is because if we have multiple retries, let's say we have a thousand retries based on different users, then all of them do not fall in the same window. All of them do not happen at the same five minutes mark.
46:1046 minutes, 10 secondsThey get a little spread out. One happens at five minutes, one second. One happens at five minutes thirty-five seconds. So that is what we mean by jitter.
46:1846 minutes, 18 secondsThen we also try to respect the Retry-After field that the customer has given us. We use this field, when the receiver end, it provides us this field to
46:2846 minutes, 28 secondstell us that, okay, right now, some kind of service issue is happening, so instead of following your schedule, you should retry at least after one hour or six hours. So we also try to respect that field given by our user.
46:4146 minutes, 41 secondsThen after the last attempt, it stores the event as exhausted.
46:4546 minutes, 45 secondsAnd after ten consecutive failures, it completely disables the endpoint, and it sends an email to the owner. On top of that, we are also doing one queue per endpoint.
46:5546 minutes, 55 secondsWhy? Because if some customer's URL is a dead end or it is causing some issues, then that queue does not stall other customers' deliveries.
47:0447 minutes, 4 secondsSo here, if you see a demo, I move a task, and outbox already has this row before anything is done, before we have sent anything.
47:1247 minutes, 12 secondsAnd here, the customer's endpoint, our user's endpoint is answering five hundred. So the first attempt is failed.
47:1747 minutes, 17 secondsAnd if you check the deliveries table, it already has the time for when the next attempt should be made.
47:2347 minutes, 23 secondsAnd if you look at the delays, they grow after each attempt because of our exponential backoff and jitter logic.
47:2947 minutes, 29 secondsNow, if we go and fix the customer's endpoint, the next attempt that we make, it gets a two hundred, so the delivery is successful.
47:3747 minutes, 37 secondsWe mark the event as delivered, and we don't retry again.
47:4047 minutes, 40 secondsAnd if you try to test the guard that we have added, let's say I try to register the, task board's own admin route as a webhook URL on the loopback address.
47:5047 minutes, 50 secondsAnd here we can see that it gets refused with why as a reason.
47:5447 minutes, 54 secondsSimilarly, if some customer gives us a host name which resolves to private address, that also gets refused the same way.
48:0148 minutes, 1 secondAnd this security check happens every time we are trying to send something, not just during registration, so that even if a malicious customer gives us a URL which
48:1148 minutes, 11 secondsresolves to something public during registration, but later on it gets changed, then also we are protected because we are doing it every time during
Chapter 16: When a webhook is the wrong tool: syncing
48:1948 minutes, 19 secondssend. Okay, now comes the question: When should you use webhooks and when is it a
48:2548 minutes, 25 secondswrong tool to use? To take a very high-level look at webhooks themselves, webhooks are basically notifications, a notification about something that happened, and this is a data of that notification.
48:3748 minutes, 37 secondsthis exact thing happened if you want to take a look at it. Yeah, that's pretty much the whole mechanism of webhooks. So when you use webhooks as notifications, they are the right tool.
48:4748 minutes, 47 secondsFor example, when this event happens, post that to a chat, to a channel, or when this
48:5248 minutes, 52 secondsevent happens, start a CI/CD pipeline or a build in our GitHub Actions, or if this event happens, then unlock this plan for this user.
49:0149 minutes, 1 secondIn those scenarios, webhook is the right tool. But because of how webhooks work, some people use it in a way which is not the right use for webhooks.
49:1149 minutes, 11 secondsFor example, as a syncing mechanism, as a way to keep a copy of the provider's data in our own database. For example, one of the notorious cases that I have personally
49:2049 minutes, 20 secondsfaced is if you use Clerk, which is a very famous authentication service that, apparently everyone is using these days.
49:2749 minutes, 27 secondsWhat is Clerk? Basically, instead of implementing every single authentication mechanism in your own code base, instead of implementing your own email password
49:3649 minutes, 36 secondslogic, implementing your own sign-in with Google, sign-in with GitHub, all these different OAuth providers, or implementing your own email sending flows on sign-up, on login, on password reset.
49:4949 minutes, 49 secondsBecause authentication has a lot of these cases that every single one of your user is going to need. They will need to see their sessions.
49:5749 minutes, 57 secondsforget a particular device from their session history.
50:0050 minutesSo all these cases. If you build authentication from scratch, then depending on the needs of your user, you have to implement at least most of these
50:0950 minutes, 9 secondsfeatures. So to prevent every single company to reinvent the wheel, we have Clerk, which is a authentication and authorization provider.
50:1750 minutes, 17 secondsSo you just use their SDKs both in front-end and in back-end, and all your authentication, authorization logic becomes just a few lines of code where you are communicating with the Clerk APIs.
50:2850 minutes, 28 secondsBut anyway, coming back to our point, since you are using Clerk as your authentication and authorization provider, all the data for your roles, permissions, everything lives in Clerk's database.
50:3850 minutes, 38 secondsAnd if you want to keep a copy of your user data or your organization data or your roles and permissions data in your own database.
50:4650 minutes, 46 secondsAnd why would you want to do that? So that every time you need to do some kind of check, every time you need to
50:5350 minutes, 53 secondsfetch your user, every time you need to fetch a list of users, you don't have to make a couple of calls to Clerk's API every time, because that adds a lot of
51:0351 minutes, 3 secondslatency as compared to making those calls to your own database, which may be hosted in the same region as your server.
51:1051 minutes, 10 secondsSo instead of, let's say, 50 to 60 milliseconds, you are facing 500 to 600 milliseconds because of all these network calls.
51:1651 minutes, 16 secondsSo the natural solution most people come up with is they keep using Clerk as their authentication and authorization provider, but they keep a copy of that data in their
51:2651 minutes, 26 secondsown database as a users table or organizations table or roles permissions table, and they try to sync that information with Clerk. And how do they sync it?
51:3451 minutes, 34 secondsUsing webhooks. Clerk provides this extensive configuration for webhooks. You can subscribe to every single event.
51:4251 minutes, 42 secondsLet's say if you want to be told through an event that a user is created or a user is updated or a user is deleted. Same way for organizations.
51:5051 minutes, 50 secondsA organization is created, updated, deleted, or a role is updated, created, or deleted. For all these events, Clerk sends you events.
51:5851 minutes, 58 secondsSo what you do, you create a couple of endpoints for, let's say, each entity, and based on those webhook calls, based on those events that you are receiving from Clerk, you insert data in your database.
52:0952 minutes, 9 secondsAnd that's how you create a copy of Clerk's data in your own local database to fight with the latency.
52:1752 minutes, 17 secondsAnd the moment you come up with that solution, you have to take into account every single edge case that webhooks provide.
52:2452 minutes, 24 secondsThe timeouts that we talked about, the replays that we talked about, the ordering problem that we talked about. the events can come in any order.
52:3352 minutes, 33 secondsSo all this has to make sense for your copy of the data to be valid.
52:3752 minutes, 37 secondsSo the point here is, if you are using webhooks to maintain a copy of your provider's data in your database, then there is nothing wrong with it.
52:4752 minutes, 47 secondsIt's just the way you are using the webhooks to maintain that copy, to sync that copy, that is the problem. So what is the right solution here?
Chapter 17: The event log: the right way to sync
52:5552 minutes, 55 secondsWe are still going to use webhooks, but in a different way, in a more robust way.
52:5952 minutes, 59 secondsSo one feature that all these providers have, even Clerk has, is they have this log of events which they provide you through some API or through some UI which you can explore from their dashboard.
53:1153 minutes, 11 secondsAnd that log is guaranteed to be ordered, right?
53:1453 minutes, 14 secondsBecause that is, inserted, that is created, that is updated in their own infrastructure. So they don't have the ordering problem that we talked about.
53:2253 minutes, 22 secondsThe ordering problem only comes in a distributed scenario when there are different network calls, when it is hard to keep two network calls in one transaction. So they don't have that problem.
53:3353 minutes, 33 secondsSo what they can do, they can provide you a complete log of every single event that has happened since the start.
53:4053 minutes, 40 secondsSo using that log through the API that they are giving you with something like slash events endpoint, what you can do, solution one is if the copy that you are
53:5053 minutes, 50 secondsmaintaining in your database is not urgent, if it is fine if you have, let's say, five minutes of outdated data or something like that, if it is not
53:5853 minutes, 58 secondscritical, then every five minutes you can start a background worker which fetches all these events from your provider's events API.
54:0654 minutes, 6 secondsAnd based on those events, it inserts or updates or deletes data from your copy, which stored inside your database.
54:1454 minutes, 14 secondsAnd in your database somewhere, you also maintain the last event ID, so that the next time this worker starts, it does not start from scratch.
54:2354 minutes, 23 secondsIt starts from the point where it last processed that event.
54:2654 minutes, 26 secondsSo it does not have to do a lot of work every time, a lot of redundant and wasteful work. That is strategy number one.
54:3254 minutes, 32 secondsThe second strategy is now you're using webhooks, but in a different way, where you subscribe for a webhook call. For what kind of event?
54:4054 minutes, 40 secondsWhenever your provider does a entry in the events log, then it should also make a webhook call to your service.
54:4854 minutes, 48 secondsThen what happens? Let's say you are using Clerk and a user's name got changed from front end. And since we are using Clerk's SDKs in our front end directly, so from
54:5954 minutes, 59 secondsthe front end, a user can change their name without letting your back end know, because that goes through the Clerk's service.
55:0555 minutes, 5 secondsWhen that happens, Clerk updates the user's name, and in the same transaction, it adds a events entry to the event log.
55:1355 minutes, 13 secondsAnd since you have subscribed to that event, what event? Whenever Stripe adds an entry to its event log, you want to be known.
55:2055 minutes, 20 secondsThen what happens? Stripe makes a webhook call to your service telling you that, okay, recently a new event was added to the event log.
55:2855 minutes, 28 secondsAnd once you get that signal, you start a background process immediately.
55:3255 minutes, 32 secondsAnd with the last event ID that you have already stored, from there on, you check all events that has been added since then.
55:3955 minutes, 39 secondsAnd based on that, since the user's name was updated, you'll find a event with something like user name updated or something.
55:4555 minutes, 45 secondsThen you update the same user's name in your database.
55:4955 minutes, 49 secondsNow, within a few milliseconds or within a few seconds, your copy of the provider's data, and the provider's data itself are both in sync, and you're not abusing webhooks. You're not using webhooks the way they are not supposed to be used.
56:0256 minutes, 2 secondsThat's pretty much all about webhooks.

Sync to video time
```
