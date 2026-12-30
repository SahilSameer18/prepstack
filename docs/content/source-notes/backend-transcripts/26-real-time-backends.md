# Video 26 (source 25) — Real-Time Backends

- Creator: Sriniously.
- Playlist entry/source label: 26 / 25 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 51:54 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `d7caaf08-6c20-4b3d-8be4-f03ebb39c284`), including 17 chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: Intro
0:000 secondsAt this point, you have built a fairly complete back end authentication, database handler, services, repositories, caching, background jobs,
0:088 secondsand in the last two videos also object storage. And through all of it, every single thing our back end has ever done
0:1717 secondshas followed exactly one shape, which is the browser asks a question and the server answers it. Now, let's talk about
0:2626 secondsanother requirement. Since we are building from a product angle and it's a fairly ordinary one. We have a task
0:3535 secondsmanagement application. Let's say you build that and two people are looking at the same board and one of them drags a
0:4444 secondstask from to-do to in progress and the other person sitting somewhere else in the world should see the task move live.
0:5555 secondsnot on the page refresh, not on navigation but live. And the moment you
1:021 minute, 2 secondsstart thinking about how to implement this feature, I mean without having the knowledge of how to implement this the
1:101 minute, 10 secondsright way, all the tools that are available to us, all the technologies, but if you just think about it without
1:181 minute, 18 secondsany prior knowledge, then one limitation that you'll quickly realize is this one.
1:241 minute, 24 secondsSo far whatever we have been doing it's always have been the case that the client initiates the conversation. The
1:321 minute, 32 secondsclient starts the communication. The server cannot start the communication.
1:381 minute, 38 secondsIt has no mechanism to speak first. It can only reply to something the browser
1:461 minute, 46 secondshas already asked for or it can hold a communication for a long time but the
1:531 minute, 53 secondsstarting itself it cannot do and I said this in video five in the H video that every time the client initiates and the
2:022 minutes, 2 secondsserver responds that is the model. So at any point if the server has some news
2:082 minutes, 8 secondssome information which the browser has not explicitly asked for then there is no way to let the information travel
2:172 minutes, 17 secondsfrom server to our browser or our client. So as usual let's do the same exercise. What is the most intuitive way
2:252 minutes, 25 secondsto go about the solution? So if the server cannot tell us when something has
Chapter 2: Polling
2:312 minutes, 31 secondschanged or some new information then the only way to implement that is through
2:392 minutes, 39 secondsthe client and how which is constantly asking for some information in a loop.
2:462 minutes, 46 secondsSo every 3 seconds or so the browser the client asks the server has anything changed on this particular module or
2:552 minutes, 55 secondslet's say in this case the example was of this board this task management board. So every 3 seconds the browser will ask the server has something
3:033 minutes, 3 secondschanged in this board this particular board that I'm looking at with the ID 412 or something in the last 3 seconds
3:123 minutes, 12 secondsand depending on the data volume most of the time the answer will be no occasionally in this case when the user
3:193 minutes, 19 secondshas actually moved a task from one board to another then the answer will be yes something has changed then the server
3:263 minutes, 26 secondswill send either the particular change that has happened or it will just say that okay some change has happened
3:343 minutes, 34 secondsplease refetch the whole board data and rerender the whole screen. Here we have a polling demo where we have two
3:433 minutes, 43 secondsbrowsers side by side and both of them are doing the polling operation that I mentioned. they are pulling every 3
3:503 minutes, 50 secondsseconds and as you can see from these two counters the request counter and the change counter which most of the time
3:593 minutes, 59 secondsstays same except when let's say AAS browser it moved one task and the moment
4:064 minutes, 6 secondsit does in the next counter of Leo's browser the unchanged counter does not increase it stays the same because some
4:144 minutes, 14 secondschange happened so that request did not go to waste But other times every 3 seconds the poll that is happening most
4:234 minutes, 23 secondsof the times the request counter and the unchanged counter both go up which means that you are wasting most of your requests where no change has happened.
4:334 minutes, 33 secondsAnd this whole polling setup works pinging your server every 3 seconds to ask for information. the solution works
4:434 minutes, 43 secondsand if you have some kind of internal tooling with a few users then pulling every few seconds makes sense and is a perfectly reasonable decision for that
4:524 minutes, 52 secondsarchitecture. But here since we are talking about a userfacing product front and we want to do the right solution
5:005 minuteswith scales that is why we are not going to stop here. we will keep pushing the boundary of what is going to break at
5:085 minutes, 8 secondswhat level and what is the right thing to do. So the first problem that you see here that you can feel is the delay. If
5:185 minutes, 18 secondsyou poll every 3 seconds, then on average a change, whatever change happened, whether a task moved from one
Chapter 3: What polling costs
5:265 minutes, 26 secondsboard to another or a task got updated or deleted, something happened, then that change waits at least 1 and a half
5:335 minutes, 33 secondsseconds on average before the other user or any other user sees it live on their screen. Pure arithmetic. So the average
5:425 minutes, 42 secondsdelay is always going to be half of your interval, whatever interval that you're choosing. In this case it is 3 seconds.
5:495 minutes, 49 secondsSo the average delay will be around 1.5 seconds. So what is the solution to that? Pull faster. Do not keep a delay
5:585 minutes, 58 secondswhich is visible to the user. Make it 1 second. So let's see what is going to
6:056 minutes, 5 secondsbreak when we make the polling interval to 1 second. Let's say your product is doing reasonably well in the market and
6:146 minutes, 14 secondsyou have around 10,000 people with the board open at one point. So 10,000 browsers open at once. Each one is
6:236 minutes, 23 secondsasking or each one is sending a request to your server every 3 seconds. That is 3,33
6:326 minutes, 32 secondsrequests every second reaching your back end forever. And each one of those requests they are proper HTTP request
6:416 minutes, 41 secondswhich means they go through your load balancer then through your authentication middleware. So in your authentication middleware you are also
6:496 minutes, 49 secondsvalidating the token and then it goes through your logging middleware. So you're also writing a log line to somewhere. Then it goes to into a
6:586 minutes, 58 secondsservice layer which does queries to the database and then in the end through serialization comes back as a output as
7:077 minutes, 7 secondsa JSON which means 3,000 database queries per second and pretty much all of them return the same answer which is
7:157 minutes, 15 secondsnothing has changed every time at least most of the time which means that if you drop the interval to reduce the
7:227 minutes, 22 secondsuserfacing delay to make the whole interface is snappier. That in turn makes that 10,000 requests per second.
7:337 minutes, 33 secondsWhich means you made the whole user experience three times better. But the cost, the compute or whatever resource
7:407 minutes, 40 secondsthat you are paying for it, it is now your bill that you're going to pay to your cloud infrastructure at the end of
7:487 minutes, 48 secondsthe month. That is now three times more or three times worse. Now the cost of polling scales with the number of users.
7:567 minutes, 56 secondsIt does not scale with the number of events. What does that mean? Let's say there is a board where nothing happens
8:038 minutes, 3 secondsall day. No event is happening on that board. But still the the amount of resource that board is costing you,
8:128 minutes, 12 secondswhere nothing is happening, no event is happening, no change is happening. It is the same as a board where some event
8:198 minutes, 19 secondssome change is happening every second which means that you're not actually paying with your resources for the
8:268 minutes, 26 secondsactual change. You are paying for the whole communication for the requests itself which obviously feels wrong
8:358 minutes, 35 secondsbecause the the thing that is bringing us value is the events itself the changes itself not the requests itself.
8:438 minutes, 43 secondsThey are just a medium and a very wrong medium in this case. Also, if your users are on a mobile phone, then every single
8:528 minutes, 52 secondspoll that happens through a phone, it wakes something called as the radio, which is one of the most expensive thing
9:009 minutesa phone does. So because of this your polling loop your users battery and their data is both draining at a faster
9:089 minutes, 8 secondspace than usual for no changes at all on the board that they are looking at. So far we have realized what is the right
9:169 minutes, 16 secondssolution for this shift which is the server should speak first which will eliminate all these problems that we are seeing here. And the second one is we
9:269 minutes, 26 secondsshould only pay with our resources for the actual changes for the actual events and not per the user the number of browsers or the number of requests.
9:379 minutes, 37 secondsThose are just our mediums. They are not what is bringing us value. So that is why the rest of this video is going to
9:459 minutes, 45 secondsbe about that. How to achieve that result, what it looks like on the network level itself, how much does it
9:549 minutes, 54 secondscost on resources and any other topics around. The first idea people had was
10:0210 minutes, 2 secondsvery simple which is if the server can only answer a question which was what our primary limitation with the HTTP
10:1010 minutes, 10 secondsprotocol was which is a client has to initiate the communication and server can only reply back. So since that is
10:1710 minutes, 17 secondsour constraint then the solution people came up to solve this whole real-time thing is ask a question and let the server take its time before answering.
Chapter 4: Long polling
10:3010 minutes, 30 secondsThat's the whole shape of the very simple initial solution and in technical term we call it as long polling where
10:3710 minutes, 37 secondswhat happens the browser sends a request and the server does not reply immediately. It holds that request open
10:4510 minutes, 45 secondsthe request open by not sending a response back immediately sometimes for a minute just waiting. The moment
10:5310 minutes, 53 secondssomething happens, some kind of change happens, it writes the response for that change with some information and sends
11:0211 minutes, 2 secondsthe response back and that request closes. The browser gets that immediately and then it starts another request, another cycle of long polling.
11:1211 minutes, 12 secondsAnd if you see it is actually written down in RFC 6202 along with all the things that is wrong
11:2011 minutes, 20 secondswith the solution. But to summarize the the the reason this solution is wrong is
11:2711 minutes, 27 secondsthe gap that happens there after the server answers the browser has to process the whole response then open a
11:3511 minutes, 35 secondsfresh request to the server and during that whole window the server has no connection to you and according to this
11:4311 minutes, 43 secondsRFC the average latency is about one network transit but if you look at the worst case scenario it is more than
11:5111 minutes, 51 secondsthree because of that gap thing. So the long polling solution it works and for a
Chapter 5: Server-sent events
11:5911 minutes, 59 secondslot of years people used it to solve the real-time problem but eventually we had to move on from it to the next idea and
12:0812 minutes, 8 secondswhat that next idea is this is a little cleverer than the previous one which is this whole thing happens we are doing
12:1612 minutes, 16 secondsthis long polling but what if the response just never ends right clients starts a request the browser starts a
12:2412 minutes, 24 secondsrequest and waits. That's it. Whenever something happens, the server keeps sending it,
12:3012 minutes, 30 secondsbut it does not close that request. It just holds that request open and keeps sending data through that medium. That
12:3912 minutes, 39 secondsis exactly what we call as server send events. The browser makes a very normal
12:4612 minutes, 46 secondsordinary looking HTTP get request. The server replies with the status 200 with
12:5312 minutes, 53 secondsan extra header of content type which has text /event dashream. Then it simply
13:0013 minutesjust does not close that connection that the client has opened. Every time it wants to send some information, it just
13:0913 minutes, 9 secondswrites a little bit of text in the same connection, sends it back to the client, and that connection is kept open
13:1613 minutes, 16 secondsforever. And by forever we mean as long as the browser is still there, the tab is still there. The moment the tab closes or the browser closes or some
13:2513 minutes, 25 secondsnetwork connection happens from the client side, then of course the request will be closed. And depending on the retry mechanism or reload mechanism on
13:3313 minutes, 33 secondsthe client side, the request will be opened again. But if the client is open, if the client is working, if our
13:4113 minutes, 41 secondsplatform is open on the browser side, then there will always be a connection to the server for this whole
13:4913 minutes, 49 secondscommunication thing. That is the whole idea. And the interesting part is it is not a different protocol. It is still on
13:5613 minutes, 56 secondstop of HTTP. It still uses the HTTP header and the response body for all kinds of communication. And here as you
14:0514 minutes, 5 secondscan see we are starting a s request since we are using call to act as a client and communicating with this
14:1314 minutes, 13 secondsserver that is running on our local and we are starting an http request and we are predeclaring that uh we are
14:2014 minutes, 20 secondsaccepting the text event stream data then the moment we start with the / ai/ event where whatever endpoint the server
14:2814 minutes, 28 secondsis listening to start this connection then we start getting all these events.
14:3314 minutes, 33 secondsthat you can see each event here has an ID has the event name itself which is like task move task deleted task created
14:4214 minutes, 42 secondsetc and then the data itself so that the client the front end can take that data and directly render it on the screen by
14:5114 minutes, 51 secondsinserting a new card or something and the reason we are adding this ID here so that if at some point the connection got
14:5914 minutes, 59 secondsclosed or something or the tab was refreshed or closed something happened then the client can save this last ID
15:0615 minutes, 6 secondsand it can send it back to the server that okay this is the ID of the last event that I received so send me all the
15:1315 minutes, 13 secondsevents since then instantly so that it can render all the changes on the screen there won't be any delay while it tries
15:2115 minutes, 21 secondsto catch up to the server there is also one more field called retry and that is used by the server so that it can tell
15:2815 minutes, 28 secondsthe browser how long to wait before doing the whole reconnection thing and this is the whole specification of the
15:3615 minutes, 36 secondsformat of server send events just four fields that we are seeing here now because the server send events this
15:4415 minutes, 44 secondswhole protocol is in the edge standard the browser itself implements the reconnection for you if the connection
15:5215 minutes, 52 secondsdrops the browser waits and reconnects on its own you don't really have to write an extra code for that and when it
16:0116 minutes, 1 secondreconnects it sends a header called last event ID that I just mentioned which carries the ID of the last event it
16:0816 minutes, 8 secondsreceived. The browser itself your code does not have to do that. Now people who are familiar with all the options that
16:1516 minutes, 15 secondsare available for realtime systems which is the most famous one that is websockets because of that some people
16:2216 minutes, 22 secondsthink that server send events is like an inferior version or some kind of toy implementation in front of the actual
16:3016 minutes, 30 secondsarchitecture which is websockets which is not true. If you look at Uber's push platform which tells a driver about a
16:3816 minutes, 38 secondstrip that itself was built on server sent events. Similarly, if you look at
16:4516 minutes, 45 secondsLinkedIn's instant messaging feature which also has these typing indicators and read receipts, they also used server
16:5316 minutes, 53 secondssent events. And the reason is since it is all they did not have to think about compatibility between different
17:0017 minutesdifferent devices and environments. It just worked everywhere. And in this era of agentic coding, all of us pretty much
17:0817 minutes, 8 secondsuse different different kinds of CLI tools for interacting with our agents.
17:1317 minutes, 13 secondsAnd every single large language model, LLM model that we use, its API streams all its tokens to your client either to
17:2317 minutes, 23 secondsyour CLI, to your browser, whatever using server sent events. So when you're watching that uh text being streamed one
17:3217 minutes, 32 secondstoken at a time, one word at a time, that is exactly that data field that we just saw in the demo that is being
17:3917 minutes, 39 secondsrendered. So service and events is not a inferior implementation. It has its
17:4717 minutes, 47 secondsuses. just have to see where exactly server send events fits in your
17:5417 minutes, 54 secondsarchitecture and where do you need something more powerful which we'll cover soon. So server send events gives
18:0318 minutes, 3 secondsus the whole server speaking first capability over plain HTTP and on top of that we also have browsers uh natively
18:1118 minutes, 11 secondssupporting reconnection and resuming any connection related errors. So what is the limitation here? Why are we still trying to look for a better solution?
Chapter 6: One direction only
18:2318 minutes, 23 secondsWhich is the name itself? If you look at the name server send events, what that means is it is one direction only. The server can talk all day like constantly.
18:3418 minutes, 34 secondsIt can keep sending all the information it wants to browser to our client. But if the browser wants to communicate
18:4218 minutes, 42 secondssomething to the server using the same connection or using the same real-time connection, it cannot. For example, in a
18:5118 minutes, 51 secondstask management app, if the user drags a task and it wants to let the server know about this information, that is going to
18:5818 minutes, 58 secondsbe a separate post request that cannot share the same connection. And for a lot of features, for a lot of products, that
19:0619 minutes, 6 secondsis a completely fine architecture. But in this case, since we are trying to learn about all the options and what is
19:1319 minutes, 13 secondsthe best option for our this feature, which is the live board feature, we want both directions on one connection. And
Chapter 7: The WebSocket handshake
19:2219 minutes, 22 secondsthat is why let's look at the technology that offers us that exact feature, which is two-way communication on the same
19:3019 minutes, 30 secondsconnection. So here we are using a tool called websocket to experiment with our
19:3919 minutes, 39 secondswhole websocket architecture using a server which is running on the port 7821 and it is exposing the whole websocket
19:4819 minutes, 48 secondsconnection feature on the /echo endpoint and using this tool we are trying to initiate a connection to the same
19:5519 minutes, 55 secondsendpoint. The moment we start, we see a couple of info logs here which says a few things and then it says connected to
20:0320 minutes, 3 secondsthis particular server at port 7821 through TCP. Right? Then if you focus on
20:1020 minutes, 10 secondsthe line which says connected to websocket and the response headers that we received is upgrade websocket
20:1920 minutes, 19 secondsconnection upgrade and there is a header called sec websocket accept. We'll come back to what that is. Once that is done,
20:2720 minutes, 27 secondsthis whole thing is called the websocket handshake. Once this is established, now we can start communicating with the
20:3520 minutes, 35 secondsserver. Here we are seeing that a okay a task moved on board 412 and the server instantly replies what we sent to the
20:4220 minutes, 42 secondsserver and then in the next line the server also sends some information back which we are rendering here. Then we
20:4920 minutes, 49 secondssend some information back and so on and so forth. the two-way connection works in the whole websocket architecture. So
20:5720 minutes, 57 secondsthe thing to focus here some of the interesting things is websocket connection itself it does not start as a
21:0421 minutes, 4 secondswebsocket. It starts as a normal HTTP get request and that is pretty powerful
21:1121 minutes, 11 secondsbecause it travels through everything that already understands HTTP which means every single device that we can
21:1821 minutes, 18 secondsimagine pretty much all of them speak HTTP by default. So the browser sends a get request with a header saying upgrade
21:2821 minutes, 28 secondswebsocket and a header called sec websocket key with a 16 random bytes
21:3521 minutes, 35 secondswith base 64 encoded. Then the server takes that key. It adds a fixed string
21:4221 minutes, 42 secondsto the end of that. Takes the S1 hash of the whole result. Then it B 64 encodes
21:5021 minutes, 50 secondsthat and sends it back in a header called SEC websocket accept along with
21:5621 minutes, 56 secondsthe whole status code 101 which means switching protocols from HTTP to
22:0322 minutes, 3 secondswebsocket and the fixed string that I mentioned that is a constant and it is written in the specification and it
22:1122 minutes, 11 secondssounds like it is for security but it is not because anyone can compute it. Whole job of this key is to prove that the
22:2122 minutes, 21 secondsthing that is answering it understood that you asked for a websocket and it is not just a cache that is
Chapter 8: Frames, and the mask bit
22:2922 minutes, 29 secondsreplaying an old 200 response. So once that exchange is done the part is over
22:3622 minutes, 36 secondsthe connection still stays open but it is not HTTP anymore. Everything changes. No headers, no methods, no status codes.
22:4422 minutes, 44 secondsIt is now a completely new birectional stream of data and both sides can write
22:5222 minutes, 52 secondswhenever they want. And this birectional stream of data it is also called
22:5922 minutes, 59 secondsbirectional stream of frames. What is a frame? The RFC says it is a bit diagram
23:0623 minutes, 6 secondswhere the first bit is FIN or FIN which says that it is the last piece of a message. Then comes three reserved bits.
23:1823 minutes, 18 secondsAfter that four bits of op code which says what kind of frame it is. One means
23:2423 minutes, 24 secondstext, two means binary, 8 means close and nine means ping, 10 means pong and
23:3123 minutes, 31 secondszero means this is just a continuation of the previous message. Then one bit called mask. After that seven bits of
23:4123 minutes, 41 secondspayload length, which is a very efficient design. If your payload is under 126 bytes, the length is just that
23:5123 minutes, 51 secondsnumber and the whole header just cost you two bytes. If it is bigger, you
23:5623 minutes, 56 secondswrite 126 there and the real length in two more bytes. But if it is like huge,
24:0524 minutes, 5 secondsyou write 127 followed by 8 bytes. So a small message just has a two byte
24:1224 minutes, 12 secondsheader. Compared to our earlier long polling approach where every polling request had hundreds of bytes of
24:2024 minutes, 20 secondsheaders, we can already see the kind of resource saving that is happening here. Now let's talk about that masked bit.
24:2724 minutes, 27 secondsEvery single frame the browser sends to the server is what we call as masked.
24:3324 minutes, 33 secondsAnd what that masked means is each bite of the payload is x odd with one bite of
24:3924 minutes, 39 secondsa four byte key. And it cycles through the key as you go. And this key is sent
24:4724 minutes, 47 secondsin every single frame four bytes in front of the payload. And it is sent in clear text. It is not an encryption.
24:5424 minutes, 54 secondsAnyone reading the whole network can read it with just one line of code. So why does it exist in the first place?
25:0325 minutes, 3 secondsThe reason is while the protocol was being written, someone ran an experiment
25:0925 minutes, 9 secondsagainst real caching proxies that were deployed over the internet and then
25:1625 minutes, 16 secondspoisoned them. What that means is the whole attack looks something like a a malicious page would open a connection
25:2525 minutes, 25 secondsto a server that the attacker controls then does something that looks like an
25:3125 minutes, 31 secondsHTTP upgrade and then sends bytes in that connection which are carefully
25:3925 minutes, 39 secondswritten to look like a fresh get request for some kind of popular file. let's say some kind of tracking script like Google
25:4725 minutes, 47 secondsAnalytics or something like that which thousands of sites load then a proxy is in the middle which does not really
25:5525 minutes, 55 secondsunderstand this whole protocol. It sees that is just a request and a response and it caches that response and the
26:0426 minutes, 4 secondsmoment it does that everyone behind that proxy gets the attacker's file when they ask for the real one. That's the whole
26:1326 minutes, 13 secondsframing of this attack. And to counter that, what they came up was this masking. So if the browser exors
26:2226 minutes, 22 secondseverything with a fresh random key which the pages JavaScript cannot predict, then the attacker cannot choose the
26:3026 minutes, 30 secondsbytes that appear on the network. They can choose what they send, but they cannot choose what it looks like after the masking. And because of that they
26:4026 minutes, 40 secondscannot do the fake HTTP request in the stream. And this is why the key should
26:4626 minutes, 46 secondsbe and must be random. And as per the specification it says the FG for each
Chapter 9: Ping, pong, and a connection that is already dead
26:5326 minutes, 53 secondsframe. So masking in this case is not there to protect your data but it is to
27:0027 minutesprotect the whole arrangement between you and your user the whole communication. Now let's talk about two more frame types because they are
27:0927 minutes, 9 secondsimportant. Op code 9 which we said is for ping and op code 10 which is for
27:1627 minutes, 16 secondspong. Any of the sides either client or the server they can send a ping and the other one must send a pong back which
27:2527 minutes, 25 secondsmeans just a response back. That is what we call as a heartbeat. And we need this whole thing. Why? Because of TCP. If a
27:3427 minutes, 34 secondsconnection dies or gets interrupted because either the user walked into a lift or their phone switched from Wi-Fi
27:4227 minutes, 42 secondsto mobile data. If something like that happens, then you do not really get anything. They do not send you anything.
27:5027 minutes, 50 secondsThere is no error. There is no close, nothing like that. and your server is just there holding a socket and it it
27:5727 minutes, 57 secondsbelieves that the client is still there and it will keep holding on to it for a very long time because from the server's point of view from the sockets's point
28:0628 minutes, 6 secondsof view an idle connection and a dead connection looks exactly the same because nothing is happening there. So
28:1228 minutes, 12 secondsthe only way to tell them apart is to send something and see if something comes back to see if the other side is
28:2028 minutes, 20 secondsstill there or not. And that is exactly why we have this ping and pong setup. In actual websocket based setups, we have
28:2928 minutes, 29 secondsthese constraint where if some side sends a ping and the other side does not send a pong within 30 seconds, the
28:3728 minutes, 37 secondsconnection is considered as dead and the other side can close it and it can free whatever resource it was holding. Right?
28:4528 minutes, 45 secondsSo now we have persistent connections.
28:4828 minutes, 48 secondsBoth directions can talk. Now, now the question is how many of these connections a particular machine can
28:5628 minutes, 56 secondshold. So this is a plain uh Linux machine. It has 16 cores of CPU and 61
29:0529 minutes, 5 secondsGB of free memory. And this is a websocket server written with a few lines of go which does nothing apart
Chapter 10: One machine: file descriptors
29:1429 minutes, 14 secondsfrom accept connections and hold on to them. There is no application logic because what we want to measure is how
29:2129 minutes, 21 secondsmany connection we can hold. So let's check what are our limits exactly. If
29:2729 minutes, 27 secondsyou know about file descriptors in Unix machines like Linux, Mac etc. Everything
29:3429 minutes, 34 secondsis a file which means a socket a network socket itself is a file and to interact with that you have a file descriptor. So
29:4329 minutes, 43 secondsevery connection is a file as far as the kernel is concerned. There is some abstractions on top of it. So the number
29:5129 minutes, 51 secondsof connections you can hold is directly related to the number of files you can
29:5829 minutes, 58 secondshave open in your operating system. So if we run this command called ulimit- n
30:0530 minutes, 5 secondsit says that 1,024 that's how many files you can keep open.
30:1130 minutes, 11 secondsI'm starting this server which has this limit configured and then we'll open 2,00 connections at it and we will see
30:2130 minutes, 21 secondswhere does it exactly stop and it stops at 1,17 which is exactly right because we have
30:2930 minutes, 29 secondsthings like a bunch of standard input standard output standard error the listening socket itself and the eole
30:3630 minutes, 36 secondsinstance that the runtime is using to watch all of And there are like a seven file
30:4430 minutes, 44 secondsdescriptors of overhead. And after all that we have 1,7 connections. Now let's
30:5030 minutes, 50 secondslook at what the client saw. It did not get connection refused. No kind of error at all. It just got a timeout and it was
31:0031 minutesjust waiting there for a handshake for a reconnection. But if you look at the server, it shows the exact reason which
31:0831 minutes, 8 secondsis too many files open and it keeps showing that reason with some kind of exponential backoff. So the server is
31:1831 minutes, 18 secondsnot down, it is up and it is very much healthy. It is still answering any kind of health check APIs we have configured
31:2531 minutes, 25 secondsbut it is refusing to accept any new connections. We said that the limit is 1,024.
31:3331 minutes, 33 secondsNow let's see something else. It is the same shell and it is the same Linux machine that we saw earlier. And if we
31:4231 minutes, 42 secondsask the go program what is the file descriptor limit is then it says 1,4,575.
31:5231 minutes, 52 secondsAnd if we ask Python in the same shell, it says,24.
31:5731 minutes, 57 secondsWhy? because the Go runtime itself raises its own limit when it is starting up. Here if you open the standard
32:0532 minutes, 5 secondslibrary of Go here the comment explains the same thing that some systems set an artificially low soft limit for
32:1532 minutes, 15 secondscompatibility with code that uses select which has a hard-coded maximum file
32:2132 minutes, 21 secondsdescriptor because of the size of FD set but Go does not use select. So the go team decided that the runtime should
32:2932 minutes, 29 secondsjust raise the limit for itself and let the old software as it is. And if you
32:3632 minutes, 36 secondslook at this line, it sets the new limit to the maximum minus one intentionally so that it can detect somebody else
32:4532 minutes, 45 secondschanging the limit later. That is why the number we saw was 1,48,575 not 576.
32:5532 minutes, 55 secondsSo the famous quote that we hear which is you will hit a thousand file descriptors problem that exists but it
33:0433 minutes, 4 secondsis language dependent. If you are writing node or python or java then you will face that issue but if you are
33:1233 minutes, 12 secondswriting go then you have much more flexibility here. Now that we have removed that limitation, let's say we
Chapter 11: Ports, and the four-tuple
33:2133 minutes, 21 secondsare using go and we have no limitation on the file description. So now we have 1 million descriptors. Let's see from
33:3033 minutes, 30 secondsthis point how far we can go. If you try again, it stops at 28,190.
33:3733 minutes, 37 secondsThen it is dead. But this time with a completely different error which is cannot assign requested address. So to
33:4433 minutes, 44 secondsinvestigate this, let's ask the kernel itself which port numbers it is allowed to use when it makes an outgoing
33:5233 minutes, 52 secondsconnection. And it says 32,768 up to 60,999.
34:0034 minutesIf you subtract and add one that is 28,232
34:0634 minutes, 6 secondsavailable ports. So we got 28,190 and we have to subtract 42 because this
34:1534 minutes, 15 secondsis a shared machine and 42 of those ports are already in use by some other
34:2234 minutes, 22 secondsservices. But the point is that the whole limitation here is something that you can calculate beforehand before you
34:3134 minutes, 31 secondsface this error. And this time we did not run out of memory and we did not run out of file descriptors but we ran out
34:4034 minutes, 40 secondsof port numbers where on the server not on the client. A lot of people believe
34:4634 minutes, 46 secondsthat a server can only hold 65,000 connections because there are only
34:5334 minutes, 53 seconds65,000 ports. That is not true because a T connection is not identified by a port. It is identified by four things.
35:0235 minutes, 2 secondsThe source address, the source port, the destination address and the destination port. And every connection just has to
35:0935 minutes, 9 secondsbe unique across all four. Our server has one address and one port. And that never changes. So every connection to it
35:1835 minutes, 18 secondsmust be different in the other two places. Our client also had one address which means that there is exactly one
35:2635 minutes, 26 secondsthing which needs to be different across every connection which is our own source port which was we just checked 28,000 of
35:3535 minutes, 35 secondsthem and that is the limit which belongs to the client which also means that the
Chapter 12: Memory per connection
35:4335 minutes, 43 secondsfix for this is not getting a bigger server. So what we can try here, let's give the client three addresses to dial
35:5135 minutes, 51 secondsout from instead of one. And we will ask for 25,000 on each one. So 75,000 total connections. And we have zero failures.
36:0236 minutes, 2 secondsThe server is holding 75,000 and 9 file descriptors, which is our 75,000 sockets and the same as before.
36:1536 minutes, 15 secondsAnd this is exactly why when you are trying to do load testing in your production, you'll need different machines and several of them to get to
36:2436 minutes, 24 secondsthe number to get to the load that you can handle. So now that we can actually generate the load, we have seen how what
36:3236 minutes, 32 secondsis the limitation now which is the memory. Our server was at around 7 and
36:3936 minutes, 39 secondshalf MB of memory doing nothing with 75,000 connections that are currently
36:4636 minutes, 46 secondsopen. It was at 722 MB. If you subtract and divide, each
36:5236 minutes, 52 secondsconnection costs about 9,750 bytes. And that is our servers processes
37:0237 minutes, 2 secondsheap, its own heap per connection. It is not the total cost to the machine
37:1037 minutes, 10 secondsbecause the kernel has its own structures for every socket and that does not appear in the processes
37:1737 minutes, 17 secondsresident memory. And I tried to measure it three times because that's how you
37:2337 minutes, 23 secondscan reach at a definite number. It came out as first 9,51
37:3137 minutes, 31 seconds9752 9,881 bytes. So if you multiply out 1 million
37:4037 minutes, 40 secondsconnections is going to be a bit under 10 GB of heap before the kernel takes
37:4737 minutes, 47 secondsits own share. So on a 61 GB of box that is pretty much easily achievable. So all
37:5637 minutes, 56 secondsin all what we learn from this whole thing is a million idle connections is pretty much boils down to your RAM your
38:0438 minutes, 4 secondsmemory and also most of that 9 kilobytes that we saw is not the socket. It is
38:1138 minutes, 11 secondsgoing to be the go routine that we spawned to watch it monitor it and the
38:1838 minutes, 18 secondsbuffers we gave it. And that is why people trying very large numbers. They don't use go routines per connection.
38:2638 minutes, 26 secondsInstead, they watch every socket from one place using e- pole. Now we learned that one machine can hold a lot of
38:3338 minutes, 33 secondsconnection depending on how much the RAM is. But the issue is you will not have
38:4038 minutes, 40 secondsone machine in your production. You will have multiple of them because of the whole autoscaling and all architecture.
Chapter 13: The second machine
38:4738 minutes, 47 secondsAnd when there are multiple machines and when you also consider deployments where a container state dies and a new
38:5538 minutes, 55 secondscontainer comes up in all these scenarios you also have to think about dropping every single one of your users
39:0239 minutes, 2 secondsconnection and picking them up again and what happens when a machine dies and a container dies suddenly all these
39:1139 minutes, 11 secondsscenarios. So to understand that this is the same board with two instances of our server behind a load balancer. Now
39:2039 minutes, 20 secondsbrowser A connects and the load balancer sends it to instance one. Next browser B
39:2639 minutes, 26 secondsconnects and that gets sent to instance two. Both are healthy. Both have a live web soocket. Now I move a task in
39:3539 minutes, 35 secondsbrowser A and nothing happens in browser B. Why? Because if you think about it, where does that connection live?
39:4439 minutes, 44 secondsInstance one has a socket in its memory, a go routine and a note somewhere that this particular socket is involved with
39:5239 minutes, 52 secondsboard 412. Now instance 2 has never heard about browser A and it cannot
39:5939 minutes, 59 secondsbecause there are two separate process and probably in two different countries.
40:0640 minutes, 6 secondsWe spent pretty much our whole playlist making our backend stateless so that any instance can serve any request. But now
40:1640 minutes, 16 secondsin this video we're saying that a persistent connection is a state and it lives in one specific process memory and
40:2540 minutes, 25 secondsit cannot be moved and it cannot be shared. So the moment you accept a web soocket that instance is the only
40:3340 minutes, 33 secondsinstance in the world that can talk to the user. So what do we do now? This is a very big contradiction to what we have
40:4040 minutes, 40 secondsbeen building so far. Some people suggest this solution called as sticky session. What a sticky session is a
40:4840 minutes, 48 secondssticky session tells the load balancer to keep sending the client the same client back to the same instance and it
Chapter 14: Publish and subscribe
40:5740 minutes, 57 secondsshould do the same behavior for reconnection. Also with sticky sessions, browser A keeps connecting to instance
41:0441 minutes, 4 secondsone, but that does not really solve the problem which is browser B is still on instance 2 and it still does not have
41:1441 minutes, 14 secondsany idea about browser A. So sticky sessions is not the right solution here.
41:1941 minutes, 19 secondsIt is a completely different problem that trying to solve. Our problem here is two clients at the same time. the
41:2741 minutes, 27 secondsinstances themselves have to talk to each other. So the solution that most of us arrive at is going to be pubsub or
41:3741 minutes, 37 secondspublish and subscribe which is when something happens on board 412 the
41:4441 minutes, 44 secondsinstance that receives it instead of trying to deliver it what it does is it publishes to a topic and something some
41:5341 minutes, 53 secondstool in the middle radius or nats or kafka any of these popsup tools
42:0042 minutesThey hand that event to every subscribed instance for that topic and each one of
42:0742 minutes, 7 secondsthem then looks at their own connections and they find the one watching for that board and they write the frame. So the
42:1642 minutes, 16 secondsinstance that receives the change and the instance that delivers now they can be on different machines. That is the
42:2442 minutes, 24 secondswhole architecture of making the instances talk for realtime events. We again have two browsers again have two
42:3242 minutes, 32 secondsinstances but there is one difference where here this user moves a task. AA
42:3842 minutes, 38 secondsmoves a task but this time Leo sees it instantly because of the whole event publish and subscribe architecture.
42:4742 minutes, 47 secondsThere is a one note here which is if you're using radius so its whole popsup model the publish and subscribe model is
Chapter 15: At most once, and catching up
42:5542 minutes, 55 secondswhat we call as fire and forget. So because of that if an instance is not connected at the exact moment that you publish that message is gone forever.
43:0543 minutes, 5 secondsThere is no way to cue it. There is no way to delay it or retry anything just gone. So think about this scenario where
43:1343 minutes, 13 secondsuh a deployment happens and an instance goes down the container goes down and it's replacement container goes up and
43:2143 minutes, 21 secondsin the seconds that in in the seconds between them between all this happens the one instance going down and another
43:2943 minutes, 29 secondscoming up every message that is published for the users that the particular instance was serving those
43:3743 minutes, 37 secondsmessages are gone completely. So the other boards that were depending on the updates for those events the only time
43:4543 minutes, 45 secondsthey see those events is when they do a refresh again. So this is a architectural decision which is if you
43:5343 minutes, 53 secondsare using radius pubsub for this you have to be aware of the limitation that radius offers you a model of delivering
44:0244 minutes, 2 secondsat most once. So if you need the alternative model which is at least once then you need something else which
44:1044 minutes, 10 secondsstores your messages and also sends acknowledgements for them which means something like ready streams or Kafka or
44:1844 minutes, 18 secondsQ something like that instead of radius popsup which brings us to the question which is what happens to a message that
44:2744 minutes, 27 secondswas published when a user was not connected because that is a very common scenario connections might drop, a phone
44:3544 minutes, 35 secondschanges its network from Wi-Fi to mobile data, or maybe the laptop's lid is closed by someone, or the load balancer
44:4444 minutes, 44 secondshits its idle timeout. So in a real production grade realtime system, you have to take into account all of these
44:5244 minutes, 52 secondsthings and you have to think about what is your catching up strategy. Not just delivering strategy but catching up in
45:0145 minutes, 1 secondcase some kind of connection error happens, connection failure happens. And the shape of the solution is something that we have already seen in the server
45:1045 minutes, 10 secondssend events which is name all your messages or ID all your messages and make the client who is communicating
45:1745 minutes, 17 secondswith you tell you the last ID or the last number it actually received and send everything after that. In case of
45:2545 minutes, 25 secondsany kind of connection error, a platform like Uber, they do exactly this. A client connects and it says I am at
45:3445 minutes, 34 secondssequence zero and then the service starts sending the messages with increasing sequence numbers. If at any
45:4145 minutes, 41 secondspoint the connection breaks, the client reconnects and says I was able to get up to sequence number two. So the server
45:5045 minutes, 50 secondstakes that and then it starts from three because that's where the client was errored out. This is exactly what we saw
Chapter 16: Fan-out, and reconnect storms
45:5945 minutes, 59 secondswith the server send events using the header last event ID. Now the last thing that I want to cover is what we call as
46:0646 minutes, 6 secondsfan out. We just saw above that to solve the problem of multiple instances you do the whole publish and subscribe model.
46:1746 minutes, 17 secondsBut if we consider that if 30,000 people are watching the same board then one
46:2346 minutes, 23 secondsperson moving one task means that your server has to perform 30,000 rightes.
46:3146 minutes, 31 secondsThe actual work that your server has to perform is the number of events multiplied by the number of subscribers.
46:3946 minutes, 39 secondsDiscord had wrote about this once because they had scenarios where they had communities with 30,000 people
46:4746 minutes, 47 secondsonline at once and they measured that publishing a single event to one of those took somewhere between 900
46:5646 minutes, 56 secondsmilliseconds to up to 2.1 seconds for one message for a platform like Discord.
47:0447 minutes, 4 secondscore architecture is about messaging.
47:0647 minutes, 6 secondsAnd the solution they found for this problem was instead of doing the fan out
47:1347 minutes, 13 secondsin one place, spread out, spread the whole work across different machines who
47:2047 minutes, 20 secondsactually owns the recipients. Let's also pay attention to the mechanism of reconnect. So think about an instance
47:2847 minutes, 28 secondswhich is holding 50,000 connections and if that instant dies all the connections
47:3547 minutes, 35 secondsthat it is holding all the clients they all start reconnecting at the same moment and the moment they connect all
47:4247 minutes, 42 secondsof them want their initial state which boards which tasks who is online which means 50,000 expensive requests in 1
47:5147 minutes, 51 secondssecond and this is the scenario that was written by Slack and the Fix for this was to make the connecting part cheap by
48:0148 minutes, 1 secondkeeping a cache at the edge of the network which holds the information of what a client needs to start so that
48:0848 minutes, 8 secondswhenever a reconnection load happens, a reconnection storm happens, it does not reach the origin. It does not reach the
48:1548 minutes, 15 secondscore. Okay. Now to summarize everything, we started with a server that could only
48:2248 minutes, 22 secondsreply to questions to a connection which was started from the browser. And to
Chapter 17: What we measured
48:2948 minutes, 29 secondsbeat that, we started with polling which worked. But the price it cost was the
48:3748 minutes, 37 secondsnumber of people watching instead of the number of things happening, number of changes happening or events happening.
48:4448 minutes, 44 secondsThen the alternative that we considered was long polling which holds a request open which again had some of these
48:5148 minutes, 51 secondsproblems because of the gap between the client receiving the response processing it and starting another request. It lost
48:5948 minutes, 59 secondssome changes. So to counter that we came up with a different variation of the long polling which is server send
49:0749 minutes, 7 secondsevents. So instead of closing the request after sending the response back, the server keeps the connection open.
49:1449 minutes, 14 secondsBut the limitation then we faced was the client the browser itself could not send any messages back to the server and to
49:2249 minutes, 22 secondscounter that we came up with websockets which starts as a h request then it upgrades to a websocket protocol with
49:3149 minutes, 31 secondsthings like uh bite headers and masking which protects proxies. we try to measure on a machine. The first
49:3949 minutes, 39 secondslimitation that we faced was the file descriptors which is because in Unix everything is a file because of that the socket is also a file and we saw that
49:4849 minutes, 48 secondsdifferent programming languages have different limits and if you are using go then you can go up to 1 million. Then
49:5649 minutes, 56 secondsthe next limitation that we faced was a client's port range not servers limitation the client's limitation and
50:0350 minutes, 3 secondsto counter that we configured so that the client dials out from different different ports instead of a single port
50:1050 minutes, 10 secondsand in the end the limitation or the the ceiling that we faced was the memory
50:1650 minutes, 16 secondswhich was around 9.6 six kilobytes of heap per connection. And then we saw the
50:2350 minutes, 23 secondsproblem of persistent connection handling scenarios where our server is divided into multiple instances for
50:3050 minutes, 30 secondsdifferent reasons like scaling and then containers restarting and all these things. And to counter that the
50:3850 minutes, 38 secondsarchitecture that we came up with is popsup publish and subscribe. That's pretty much a brief about realtime
50:4650 minutes, 46 secondssystems and how clients and servers handle it using different different strategies. Now there is also a lot of things that we did not cover things like
50:5550 minutes, 55 secondspresence system to see which users are currently online in our platform and also collaborative editing where two
51:0451 minutes, 4 secondspeople can change the same thing at the same time and someone has to win. If you
51:1151 minutes, 11 secondshave used platforms like notion or Google docs, they show live cursors of two people editing the same text at the
51:1951 minutes, 19 secondssame time. All of those can push the limits and the capabilities of realtime
51:2651 minutes, 26 secondssystems to a 10 hours of lecture because each one of them open a door into
51:3451 minutes, 34 secondsmultiple technologies. Like if you are talking about the collaborative editing space then you have to understand algorithms like CRDT how they work over
51:4251 minutes, 42 secondsthe wire and all those stuff. But everything that we talked about in this video is the foundation on top of which
51:5051 minutes, 50 secondswe can keep adding more and more capabilities.

Sync to video time
```
