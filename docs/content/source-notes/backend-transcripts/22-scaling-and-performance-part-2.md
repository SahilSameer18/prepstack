# Video 22 (source 21.2) — Backend Scaling and Performance Engineering: Part-2

- Creator: Sriniously.
- Playlist entry/source label: 22 / 21.2.
- Video ID: `sOhAopEwjH4` (owner-supplied link).
- Canonical source: https://www.youtube.com/watch?v=sOhAopEwjH4
- Supplied source: https://www.youtube.com/watch?v=sOhAopEwjH4&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=22
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 2:18:11 (owner-supplied playlist metadata).
- Provenance: transcript copied from the owner's attached `Pasted text.txt` (attachment `23a3b7c8-7170-4c71-8243-bd827c1739e0`), including 10 chapter labels and timestamps. Topic summary and timestamp index supplied separately in chat.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Owner-supplied topic summary

- Statelessness & Horizontal Scaling
- Load Balancers & Algorithms
- Database Scaling (Read Replicas, Sharding)
- CDNs & Edge Computing
- Asynchronous Processing
- Microservices vs Monolith
- Serverless Computing

## Owner-supplied timestamp index

Links below retain the supplied video, playlist position and seek time; incidental tracking parameters are omitted. Timestamp accuracy has not been independently checked.

- [0:00](https://www.youtube.com/watch?v=sOhAopEwjH4&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=22) — Introduction & Recap
- [0:43](https://www.youtube.com/watch?v=sOhAopEwjH4&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=22&t=43s) — Statelessness: The Key to Horizontal Scaling
- [9:11](https://www.youtube.com/watch?v=sOhAopEwjH4&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=22&t=551s) — Load Balancers & Algorithms
- [27:47](https://www.youtube.com/watch?v=sOhAopEwjH4&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=22&t=1667s) — Database Scaling (Read Replicas & Sharding)
- [51:22](https://www.youtube.com/watch?v=sOhAopEwjH4&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=22&t=3082s) — Content Delivery Networks (CDNs)
- [1:05:03](https://www.youtube.com/watch?v=sOhAopEwjH4&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=22&t=3903s) — Edge Computing
- [1:13:25](https://www.youtube.com/watch?v=sOhAopEwjH4&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=22&t=4405s) — Asynchronous Processing & Background Jobs
- [1:30:43](https://www.youtube.com/watch?v=sOhAopEwjH4&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=22&t=5443s) — Microservices vs Monolith
- [1:44:09](https://www.youtube.com/watch?v=sOhAopEwjH4&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=22&t=6249s) — Serverless Computing
- [2:10:47](https://www.youtube.com/watch?v=sOhAopEwjH4&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=22&t=7847s) — Key Takeaways & Mental Models

## Supplied transcript

```text
Chapter 1: Introduction & Recap
0:000 secondsIn the previous video, we were talking about different types of scaling and the last thing that we discussed was horizontal scaling and this is the
0:088 secondscontinuation of that video. So if you are watching this video the first time, so please watch the first part of the
0:1616 secondsvideo to have better context. We'll just jump ahead and continue from where we left off. I divided this video into two
0:2323 secondsparts because of some frame corruption issue in my recording software. Dividing videos into part one, part two is not my
0:3131 secondsintention, but I had to do it for this one. Anyway, continuing from where we left, a very important property when we
0:3939 secondsare talking about horizontal scaling is statelessness. The key enabler or the
Chapter 2: Statelessness: The Key to Horizontal Scaling
0:4747 secondskey property that makes horizontal scaling possible is this property which is statelessness. And what do we mean by
0:5555 secondsstatelessness? If we have our backend applications and we have multiple instances of our backend application that is what we mean by horizontal
1:031 minute, 3 secondsscaling if you remember which is adding different machines of the same capacity instead of increasing the capacity of a
1:111 minute, 11 secondssingle machine. That's what we mean by horizontal scaling. So for horizontal scaling we add multiple instances of our
1:181 minute, 18 secondsback end which means multiple servers which is which are running the same code. And when we finally deploy our
1:261 minute, 26 secondsapplication which is multiple instances of our application over the internet and the internet traffic comes our users
1:341 minute, 34 secondsstart making request to our back end or they use our front end which in turn makes request to our back end. All these
1:421 minute, 42 secondsrequests from our client is distributed among all these instances. But before that we are discussing about
1:491 minute, 49 secondsstatelessness. Now the only reason horizontal scaling is possible because of this property which is called statelessness which means this is
1:571 minute, 57 secondspossible because one server one instance one machine in this chain does not contain any kind of data which is
2:062 minutes, 6 secondsexclusive to this server. That is what we mean by being stateful. When we say stateful we mean that our server holds
2:142 minutes, 14 secondssome kind of information, some kind of data which is exclusive to that server.
2:192 minutes, 19 secondsIt remembers some kind of information about the client, about the user and it stores that information in the server.
2:252 minutes, 25 secondsAnd if something like that happens, if let's say this is instance A, B, C and D. If the instance D holds some amount
2:342 minutes, 34 secondsof data which the instance C or the instance A does not have access to and it is exclusive to this instance only
2:412 minutes, 41 secondsthen our horizontal scaling will not work as expected and we will see weird errors pop up in our entire stack. So
2:492 minutes, 49 secondsthis is what we meant in the initial part of the discussion when we said horizontal scaling requires planning
2:562 minutes, 56 secondsyour entire stack from ground up. It requires changes in our code as compared to vertical scaling which only means we
3:033 minutes, 3 secondsgo to our infrastructure management dashboard and we just add more capacity and more CPU cores and more memory to
3:103 minutes, 10 secondsour instance as compared to horizontal scaling where we have to plan from the ground up. It will affect our code, it will affect our infrastructure and it
3:193 minutes, 19 secondswill affect our entire stack. In horizontal scaling, we have to ensure statelessness which means that it does
3:253 minutes, 25 secondsnot matter which server the request goes to. Let's say this is our internet and our users communicate via their browser
3:343 minutes, 34 secondsand through internet our servers get the requests. And what we are saying is it does not matter what server ends up
3:423 minutes, 42 secondsgetting a particular request. The result should always be the same. Which means even if one of these servers get
3:503 minutes, 50 secondsdeleted. Let's say we get rid of B. Even in that case A combined with C and D should have the exact same behavior.
3:583 minutes, 58 secondsThat's what we mean by statelessness. No instance of our server should hold any piece of information which is not
4:054 minutes, 5 secondsaccessible by all the instances. Which means that any kind of data if we need to persist any kind of data then that
4:134 minutes, 13 secondsshould live somewhere here outside of all our servers which can be accessed by any instance of our server. Okay, that's
4:214 minutes, 21 secondspretty much what we mean by statelessness. And a couple of examples of where we exactly use this statelessness property. One is sessions.
4:314 minutes, 31 secondsIn our typical authentication flow, when a user comes, they enter their password, they enter their email and our server
4:394 minutes, 39 secondsgets that request, it checks whatever authentication procedure and finally it has successfully authenticated the user.
4:464 minutes, 46 secondsIt creates a session for that user and it saves the session ID in the user's browser cookie and also it saves the
4:544 minutes, 54 secondssession somewhere in the server so that the next time a new request comes with the session ID cookie it can check the
5:015 minutes, 1 secondstored session and it can match with the ID and it can verify the user's identity. That's how a typical state
5:085 minutes, 8 secondsfull authentication works. Now if let's say for our horizontal scaling scenario we have three instances of our server A
5:175 minutes, 17 secondsB and C and the user while authenticating it communicated with the instance A of our server and instance A
5:245 minutes, 24 secondscreated a session stored the cookie in the user's browser and created a session variable or the session session instance
5:315 minutes, 31 secondsbut what it did it stored the session information inside the memory which means it had something like an array and
5:385 minutes, 38 secondsit stored the users information here along with other users information but the instance B and instance C since this
5:465 minutes, 46 secondsis an in-memory data structure they don't have access to this and in turn what happens because we have a
5:535 minutes, 53 secondshorizontal scaling setup and we have not discussed the load balancer part but next time the user requests the request
6:006 minutesends up with the instance B now B does not have access to the session information of this user since the user
6:076 minutes, 7 secondsauthenticated with instance A and instance say stored information inside its own memory. Now what happens? B
6:146 minutes, 14 secondsthrows a 401 error and it says that you have to authenticate first which creates a very confusing a very frustrating user
6:226 minutes, 22 secondsexperience for our user. So for any kind of session related information that is a clear use case of the property of
6:286 minutes, 28 secondsstatelessness. So instead of storing it inside its memory what instance A should have done it should have stored it in a
6:366 minutes, 36 secondsinmemory database storage but but it should use something like radius and this radius instance should be accessible by all the instances so that
6:466 minutes, 46 secondsthe next time a new request comes to instance B what B can do it can check in the radius instance since the instance A
6:556 minutes, 55 secondsafter authenticating the user saved the session information inside radius and since the radius instance is accessible to all the instances B can make sure
7:047 minutes, 4 secondsthat B can verify that the user is already authenticated and it will be successfully able to process that request and this is how statelessness
7:137 minutes, 13 secondsproperty helps with session related use cases similarly if we let's say talk about file storage same use case user A
7:217 minutes, 21 secondsuploaded a file and because of our horizontal scaling setup the first request ended up with instance A what
7:287 minutes, 28 secondsinstance A did it took the file and it saved it in its own storage SSD or whatever storage it has it just saved
7:377 minutes, 37 secondsthat file inside its own storage and because of that the next request when it landed on instance C this C did not have
7:467 minutes, 46 secondsaccess to that and it threw an error. In this case again to support our horizontal scaling architecture instead
7:537 minutes, 53 secondsof storing it inside the file storage of instance A it should upload it to some kind of object storage something like S3
8:018 minutes, 1 secondor cloudflare R2 or maybe their onremise menu instance whatever but storage and
8:098 minutes, 9 secondsobject storage ideally which is accessible by all the instances. So this kind of pattern will keep repeating but the intuition is very clear. Once you
8:188 minutes, 18 secondshave decided that you are going with horizontal scaling you have to make sure that at every point of time at your code level you have to make sure that no
8:278 minutes, 27 secondspiece of information no piece of file nothing should be saved inside a particular instance. Everything should
8:368 minutes, 36 secondsbe centralized. So for in-memory database you should use something like radius. for file uploads S3 or any kind
8:448 minutes, 44 secondsof blob storage. Same way for databases instead of using something like SQLite and saving the DB file in your own
8:528 minutes, 52 secondsserver you should use something like centralized SQLite or posgress or RDS whatever that is the thumb rule basically if you're using horizontal
9:019 minutes, 1 secondscaling make sure that no piece of information it's stored in a single instance and always think about the
9:089 minutes, 8 secondsstatelessness property of your whole architecture. Okay. Now let's talk about load balancer. We have been delaying it for too long even though we have
Chapter 3: Load Balancers & Algorithms
9:179 minutes, 17 secondsmentioned it so many times. Load balancers are one of the very important and one of the mandatory components of a
9:269 minutes, 26 secondshorizontal scaling architecture and we'll see why without a load balancer the setup of horizontal scaling is
9:339 minutes, 33 secondsalmost impossible. In fact, it starts by thinking about a load balancer by setting up a load balancer. The intuition is very simple if you think
9:419 minutes, 41 secondsabout it. So we have already said that in horizontal scaling we have multiple instances of our server again repeating
9:499 minutes, 49 secondsthe same thing and let's say these are our users who want to communicate and they are each communicating through a
9:589 minutes, 58 secondsweb browser and this is the internet internet and these browsers are making requests through the internet. Now at
10:0710 minutes, 7 secondsthis point if you think about it if we have multiple instances of our server at what point in our whole stack do we
10:1410 minutes, 14 secondsdecide that when a user makes a particular request which instance do we send that request to how do we decide
10:2210 minutes, 22 secondsand more importantly where exactly do we decide where exactly do we make that decision and that's exactly where the
10:2810 minutes, 28 secondsrole of load balancers come in. So you can imagine a load balancer at somewhere around this point. In short form we call
10:3710 minutes, 37 secondsit LB a load balancer. So again the solution is pretty simple. All the requests that are coming from all the
10:4410 minutes, 44 secondsclients from all our users they all go to our load balancer instead of going to our servers directly. They all go to the
10:5210 minutes, 52 secondsload balancer. Now load balancer what it does takes all those requests and there is some amount of logic here where it
11:0011 minutesdecides which instance should it forward this particular request to and we'll talk about this particular logic but after it decides which instance it
11:0811 minutes, 8 secondsshould send this particular request to it just redirects those requests using a piece of logic using a using a few
11:1711 minutes, 17 secondsalgorithms and the server instance takes the request they process it and return the response in whatever form that we
11:2611 minutes, 26 secondsare sending and the load balancer again takes that and returns in the same HTTP connection. That part is pretty
11:3311 minutes, 33 secondsstraightforward. The load balancer is pretty much a middleman which takes the requests from the internet and forwards
11:4111 minutes, 41 secondsthem to our server instances, takes the responses back and sends them back. The important part is this the piece of
11:4811 minutes, 48 secondslogic where it decides to which instance exactly should we forward this particular request. That's what we call
11:5611 minutes, 56 secondsas the load balancer algorithm. The idea is simple here. Our load balancer wants to decide which server it should send
12:0412 minutes, 4 secondsthe request to. The first and the simplest kind of algorithm that we have is the roundroin. Round dropping which works in a way. Let's say this is our load balancer and these are our servers.
12:1712 minutes, 17 secondsSo for roundroin algorithm it sends the requests in a rotating order. What that means is let's say the first request comes this is the internet and this is
12:2612 minutes, 26 secondsgetting all the requests here. The first request comes and it sends that to server one. Second one to server B and
12:3312 minutes, 33 secondsthird one to server C. These are A, B, C. Okay. And the fourth one comes again it goes to server A, B and C for the sixth one and the cycle continues.
12:4412 minutes, 44 secondsThat's why we call it a roundroin fashion or a rotating order of sending requests. And this kind of algorithm the
12:5112 minutes, 51 secondsroundrobin algorithm works best in a setup where the requests that are being received by the load balancer they are
12:5912 minutes, 59 secondssimilar kind in the sense the the the cost of those requests the kind of operations that we are performing the server is performing like database
13:0713 minutes, 7 secondsoperations or Q operations whatever they are roughly the same kind and the servers hold the same amount of capacity
13:1513 minutes, 15 secondseach have let's say 4 GB of RAM and let's say two cores of CPU. If we have this kind of setup, then a very simple
13:2513 minutes, 25 secondsroundroin algorithm for our load balancer works like we can get through a lot of traffic with a simple algorithm.
13:3213 minutes, 32 secondsBut consider we have two kinds of requests. Let's say request one and in red we have also request two. request
13:4013 minutes, 40 secondsone what it does it does a very simple database read operation select operation some kind of select star from users etc
13:4913 minutes, 49 secondsright let's say fetching the user profile which performs roughly depending on which region your database in where are your users but on an average you can
13:5813 minutes, 58 secondssay takes around 200 to 300 millconds but then we have our request two type
14:0514 minutes, 5 secondswhich is a which we consider as an expensive request and what do we mean by expensive request. Let's say after getting the request, it has to make an
14:1414 minutes, 14 secondsHTTP call to an external server. Let's say something like elastic search or you're sending an email some kind of
14:2214 minutes, 22 secondsexternal server which is not our own server. It has to make a call to an external server. After getting the response, it has to make a database
14:2914 minutes, 29 secondswrite operation. The right operation happens on a very big table which has a lot of rows and a lot of indices. Also as we already know indices even though
14:3814 minutes, 38 secondsthey help speed up select operations help speed up our join operations but every time we do a write operation any kind of modification like update or
14:4714 minutes, 47 secondsinserting a new row it has to update all the indices of our databases. So let's say we have a couple of indices here and
14:5414 minutes, 54 secondsevery write operation is expensive because of that. So all in all this whole API call with the external service
15:0115 minutes, 1 secondcall the database write operation and everything it takes around 2 seconds to respond. Now our load balancer since it
15:0915 minutes, 9 secondsis using a simple roundroin algorithm it sends the request in a pretty mindless way. Let's say it got the request in
15:1715 minutes, 17 secondsthis order. The first request was of request type one. The second one was of request type two. The third one again
15:2415 minutes, 24 secondsrequest type two. The fourth one was again request type one. And since the load balancer has no idea what kind of request that we are dealing with or any
15:3315 minutes, 33 secondskind of intelligent logic to route the request, it will keep sending without realizing all the expensive requests to
15:4015 minutes, 40 secondsa single server and there is a chance that this particular server will eventually crash if a skew like this
15:4715 minutes, 47 secondshappens in our request traffic. So there is a different variation of the round robin algorithm. Let's say this is again
15:5415 minutes, 54 secondsour load balancer. We have our servers here A, B and C. And the load balancer is sending the requests in a roundrobin
16:0216 minutes, 2 secondsfashion. But there is a variation which is called weighted weighted roundroin which means that let's say our server A
16:0916 minutes, 9 secondshas 8 GB of RAM and four cores of CPU and server B has again 4 GB of RAM, two core CPU. C also has 4 GB of RAM, two
16:1816 minutes, 18 secondscore CP. If we have a setup like this, what we can do? We can configure our load balancer in a weighted roundrod
16:2416 minutes, 24 secondsrobin fashion so that it sends twice as many requests to server A as compared to the other servers. So if it gets a
16:3316 minutes, 33 secondsrequest burst eight requests first it will send two requests to server A then one request to server B then one request
16:4016 minutes, 40 secondsto server C then again two requests to server A and so on. So server A will always receive twice as many requests.
16:4816 minutes, 48 secondsSince server A has more amount of capacity to deal with the request to process those requests. But even if you have this kind of setup, the load
16:5616 minutes, 56 secondsbalancer still cannot decide intelligently what kind of request should be sent to which server. So we
17:0417 minutes, 4 secondshave a different algorithm for our load balancer which we can consider a little smarter than the roundroin algorithm which is called leash connections. And
17:1317 minutes, 13 secondsthe way it works is again we have a load balancer and three servers instances A,
17:2017 minutes, 20 secondsB and C. And again we have all the three servers with the same amount of capacity 4 GB RAM and two CPU codes. And we are
17:2917 minutes, 29 secondsgetting all the requests here. But the way this particular algorithm works is instead of sending the request mindlessly in a rotating order, what the
17:3717 minutes, 37 secondsload balancer does, it checks which server currently holds the least number of active connections and depending on
17:4417 minutes, 44 secondsthat it will send requests to the other server. And since you already know that the HTTP protocol, the one which we
17:5217 minutes, 52 secondstypically use in our backend front end connections, it works on a request and response cycle. The client sends a
17:5917 minutes, 59 secondsrequest and the server sends a response back with a code something like 200 400 or whatever and the client the browser
18:0718 minutes, 7 secondsit sends the request and waits for the response and while it waits for that response we call that as an active
18:1418 minutes, 14 secondsconnection. the HTTP connection and behind the scenes the TCP connection is active while the server is processing while the server is making that external
18:2218 minutes, 22 secondsAPI call while the server is uh doing that database write operation and whatever heavy operations that the server is performing at that point the
18:3118 minutes, 31 secondsconnection is still waiting for the server's response and after the server is done it sends a response back and the connection is closed and depending on
18:3918 minutes, 39 secondswhether you are using HTTP2 HTTP 3 the connection closing the connection multiplexing those logic will be
18:4618 minutes, 46 secondsdifferent but in a very simple manner if you are talking about HTTP 1.1 the server will send the response back and the connection will be closed. So for
18:5518 minutes, 55 secondsthe least connections algorithm how it works is for expensive operations the connection will stay active for a longer
19:0319 minutes, 3 secondsamount of time. So let's say we again have two types of requests the request one which is a very lightweight request type and the request two which is a
19:1219 minutes, 12 secondsheavy request type. So let's imagine the first request that the load balancer sends is the server A. Since when all
19:2119 minutes, 21 secondsthe servers are started, none of the servers have any amount of active connections at that point. The load balancer can choose any servers in a
19:2919 minutes, 29 secondsrandom order. So for the first request, it chooses the server instance A and the request type is obviously the request
19:3719 minutes, 37 secondstype two which takes 2 seconds. Then comes the next request which is of the request type one. And then the load
19:4519 minutes, 45 secondsbalancer checks the server instance B and the server instance C are empty and they have zero number of active connections. So the second request which
19:5419 minutes, 54 secondsis the request type one goes to server instance B. And if there is a third request which is again the request type
20:0120 minutes, 1 secondone, it goes to server C. Then comes the fourth request. And by the time the fourth request comes and since we already know that the request type one
20:1020 minutes, 10 secondsis a lightweight request which resolves in let's say around 200 millconds. So by the time the next request comes the
20:1720 minutes, 17 secondsserver A is still serving the request type two since it is a heavy API call and the connection is still active. But
20:2520 minutes, 25 secondsby the time the next request arrived which is the request number four either server B or server C were done with the initial request and their connection
20:3420 minutes, 34 secondswent to zero. So the next request will go to either server B or server C. And since server A is already dealing with a
20:4120 minutes, 41 secondsheavy API call it will not be sent more request to process. So by tweaking our algorithm to consider the active
20:5020 minutes, 50 secondsconnections, we can make it decide intelligently which server should get the next request which performs a little better than just using the roundrobin
20:5920 minutes, 59 secondsalgorithm which just sends the request in a rotating order. There is also a variation on top of the list connections algorithm the weighted version of it
21:0621 minutes, 6 secondswhich means that we'll use the same algorithm but again the server capacities will change. Instead of all of the server instances having the same
21:1521 minutes, 15 secondscapacity, let's say server A has 8 GB RAM, four core CPU and B and C has 4 GB RAM and two core CPU. So it will use the
21:2321 minutes, 23 secondssame algorithm but the server A the instance A will receive twice as many requests by using the same algorithm.
21:3021 minutes, 30 secondsAnd similarly we have other load balancer algorithms. Algorithms like least response time which means that the
21:3821 minutes, 38 secondsload balancer will check which servers or which server instances are returning responses much faster and they will try
21:4621 minutes, 46 secondsto send more requests to those servers and in turn the servers which are sending slower responses which are already struggling with the resources they will get less number of resources.
21:5721 minutes, 57 secondsSame way we also have resource-based algorithms which will check which server has currently high amount of CPU or high
22:0522 minutes, 5 secondsamount of memory or RAM usage and the servers which have less amount of resource usage the CPU or RAM they will
22:1322 minutes, 13 secondsreceive more number of requests right similarly there are other algorithms but the idea is always the same the load
22:2022 minutes, 20 secondsbalancer depending on some piece of logic it decides which server instance it should send The next response to the
22:2822 minutes, 28 secondsnext interesting question that you might ask is let's say here we have a load balancer and three server instances A B
22:3622 minutes, 36 secondsand C and let's say the load balancer was following the roundroin algorithm or least connections algorithm whatever
22:4322 minutes, 43 secondswhichever you want to take and for some reason our server A crashed it got more amount of request because of our simpler
22:5122 minutes, 51 secondsroundroin algorithm or maybe some kind of infrastructure misconfiguration happened and server A crashed while using the list connections algorithm and
23:0023 minutesit is not able to respond to any more requests since this machine is completely stopped. It is not working.
23:0723 minutes, 7 secondsNow if the load balancer is using roundroin algorithm or if the load balancer is using list connections or any other algorithm what will happen if
23:1623 minutes, 16 secondsit is using the roundroin algorithm it will keep sending the request in rotating order. Let's say first A second B second C then A then B then C. So
23:2523 minutes, 25 secondsevery request that goes to the server A or the server instance A the request will obviously fail. The client will get
23:3223 minutes, 32 secondssomething like 502 or 503 and those clients those users will keep getting these errors and the other users they
23:4023 minutes, 40 secondswill not get any errors because their requests are going to server instance B or server instance C. But again since
23:4723 minutes, 47 secondsthis is roundroin the next request of the user whose request was previously served by server instance B the next time it might go to server A and they
23:5623 minutes, 56 secondsmight also face the same errors which can quickly become a very frustrating user experience. So how do we actually solve this problem? How do load
24:0424 minutes, 4 secondsbalancers they solve this problem of a particular server instance going dead or a particular server instance not being
24:1124 minutes, 11 secondsable to serve any more requests. So that's where we have this concept called L checks which is a very simple but
24:1924 minutes, 19 secondseffective technique. What happens we have our load balancer here servers here and these are the typical requests that
24:2724 minutes, 27 secondsare coming from our users that the load balancer is forwarding to the server and returning the responses back to our
24:3424 minutes, 34 secondsusers. While that is happening, what the load balancer does, it keeps sending its own request, test request, a very
24:4224 minutes, 42 secondssimple, let's say a get endpoint to all the servers. Let's say every second, every second. While sending these actual
24:5124 minutes, 51 secondsrequests, the requests that are coming from our users, it also sends a test request every second to all the server instances. It keeps sending us. And in
24:5924 minutes, 59 secondsthe response, it expects a success response, which means something like 200 201. But of course the practice is to
25:0725 minutes, 7 secondssend a 200 response. So if the server is online, if the server is currently processing request, it will obviously
25:1425 minutes, 14 secondsget that test request and it will send 200 response back immediately because usually it's just a test request. No
25:2125 minutes, 21 secondskind of heavy operation happens here. So it does not really cause any kind of load on our instances because of us sending this test request every second.
25:3225 minutes, 32 secondsBut the moment let's say server A the instance A went down and the next second when the load balancer sent a test
25:3925 minutes, 39 secondsrequest to the server A it did not send a 20 response and by default the server the load balancer got something like 502
25:4825 minutes, 48 secondsresponse from the HTTP client and the moment it gets a error response or any kind of response which is not the 200
25:5625 minutes, 56 secondsseries responses it will immediately put this server under blacklist. list or some kind of list which means that we
26:0426 minutes, 4 secondswill not be sending any kind of user requests which are the requests that are marked in blue here that are coming from
26:1126 minutes, 11 secondsour actual users. Those requests will not be sent to this particular instance from now on. So all the user requests
26:1826 minutes, 18 secondsthey will go to either server B or server C depending on whatever algorithm that you are using round robin list connections or whatever but meanwhile it
26:2726 minutes, 27 secondswill keep sending this test request to this server instance otherwise how will it know that this server instance has
26:3426 minutes, 34 secondscome back online it is able to serve responses now so these test requests they will keep going here and after it
26:4226 minutes, 42 secondsgets a successful response something like 200 then it will remove that instance from blacklist and from the next request onwards it will also send
26:5126 minutes, 51 secondsthese blue requests the requests that are coming from our users to server A.
26:5626 minutes, 56 secondsSo using this simple technique called health checks our load balancer can decide whether a server is healthy or a
27:0327 minutes, 3 secondsserver is able to cater to our users requests. So that's pretty much all about load balancers and horizontal
27:1127 minutes, 11 secondsscaling that I wanted to talk about. Of course, it's not comprehensive in any way, but it's good to know what are the
27:1827 minutes, 18 secondscomponents that play an important role while you are thinking about scaling your backends and load balancers are a very big part of scaling your backends.
27:2827 minutes, 28 secondsThat's a very brief introduction but enough so that you can continue your own reading on load balancers. Okay, next
27:3627 minutes, 36 secondslet's talk about database scaling. Now scaling our application, our back end, whatever code that we write our
27:4427 minutes, 44 secondsapplication, scaling that part is or becomes straightforward once you externalize state. That's what we
Chapter 4: Database Scaling (Read Replicas & Sharding)
27:5127 minutes, 51 secondslearned, right? Because the clear winner was obviously horizontal scaling, not vertical scaling. And the key to
27:5827 minutes, 58 secondshorizontal scaling was externalizing your state. Instead of limiting any kind of information, any kind of state or any kind of connections, any kind of state
28:0728 minutes, 7 secondsto a particular instance of the server, you externalize it. Which means you do not keep any kind of cache limited to a
28:1428 minutes, 14 secondsparticular server. You do not keep any kind of files limited to a server instance. You do not keep any kind of
28:2128 minutes, 21 secondssession data or any kind of information that you can think of. You externalize everything. You use radius. You use
28:2828 minutes, 28 secondsdatabases for all the session related information and use a object file storage like S3 for storing your files
28:3628 minutes, 36 secondsinstead of keeping in your own local instance. Right? All the stuff that we discussed. Once you externalize your state, you add more servers behind your
28:4528 minutes, 45 secondsload balancers and your capacity will increase linearly the more number of servers that you can add that you can
28:5228 minutes, 52 secondsafford. But while you're doing that, the part that becomes a little difficult to scale or a little tricky to scale is
29:0029 minutesyour database, which is a stateful part of your architecture. Because your database, they cannot be duplicated the way you just duplicated your server.
29:1029 minutes, 10 secondsEach database they hold some amount of data, a lot of data in their files, in their local storage. And that data again
29:1929 minutes, 19 secondsmust be consistent. Which means if you have multiple database instances, when a request arrives and that particular
29:2629 minutes, 26 secondsdatabase instance receives that request, the data it sends back, that should be exactly the same as the other instance
29:3529 minutes, 35 secondsof the database sending the data back and making this coordination work.
29:3929 minutes, 39 secondsThat's what makes scaling databases a very tricky part of scaling your overall backend architecture. So of course we
29:4729 minutes, 47 secondsalready have a couple of solutions, a couple of tried and tested solutions in our industry for scaling our database
29:5529 minutes, 55 secondscomponent. The stateful component of our backend architecture. The first one and the obvious one in most of the use cases
30:0230 minutes, 2 secondsis called read replicas. Now read replicas it's a very simple and an intuitive architecture of scaling
30:1030 minutes, 10 secondsdatabases. So here is our single database instance and since the number of servers since going with horizontal
30:1930 minutes, 19 secondsscaling they are growing because we want to cater to millions and billions of user traffic. So all these servers they
30:2730 minutes, 27 secondsare still dealing with the same database instance right we were able to scale our application code our processing logic
30:3430 minutes, 34 secondsbut our storage logic which is the database component which we interact with to store and retrieve data that is
30:4130 minutes, 41 secondsstill a single instance and eventually this particular database which is again a server let's say it has 4 GB or RAM
30:4930 minutes, 49 secondsand four cores of CPU this is still a server and eventually it will run lot of resource to cater to all these requests
30:5830 minutes, 58 secondsthat your back end is demanding from your database. So we also have to figure out some way of scaling our database.
31:0531 minutes, 5 secondsRead replicas are one way to do that to scale your database operations across multiple instances. And since database
31:1331 minutes, 13 secondsare a stateful component in our architecture, we cannot just add more instances, right? They will have all
31:2031 minutes, 20 secondsthis problem of data consistency. So one popular architecture that we have is the read replica and this is how it works.
31:2731 minutes, 27 secondsWe have one database instance which we call as primary or parent whatever or master. There are multiple terminologies
31:3531 minutes, 35 secondshere. You can call it primary or master instance whatever. This one is the primary database instance and we have
31:4331 minutes, 43 secondsthree replicas which are secondary instances or child instance or slave instances. Again depends on the
31:5031 minutes, 50 secondsterminology but the idea is all these instances of our database they will hold the data but these instances they will
31:5831 minutes, 58 secondsonly cater to read requests which means select ones. You can only read data from these instances. You cannot write data
32:0632 minutes, 6 secondsback to these instances. So that is the number one rule. And typically what we do we create these replicas or instances
32:1532 minutes, 15 secondsof our database which holds all the data that the primary holds and we spread it across the world. So if you have users
32:2432 minutes, 24 secondsin India and US and China then you can have one primary instance the primary
32:3232 minutes, 32 secondsdatabase in US and you can have three read replicas one in India one in China and one in Japan etc. So users that are
32:4032 minutes, 40 secondssending request from those countries of course assuming that you also have your backends spread across these countries
32:4832 minutes, 48 secondsthen those backend instances combined with those database instances will be able to cater to the users of those
32:5532 minutes, 55 secondscountries and in turn the requests and the responses will be faster as compared to all the requests coming to a single
33:0333 minutes, 3 secondsinstance of US. So that is there there are two benefits of reader replicas. One is low usage or less amount of load that
33:1133 minutes, 11 secondsyour primary database instance has to take up and the second one is latency.
33:1633 minutes, 16 secondsYour back end will experience less amount of latency. So read replicas are obviously a very good solution. all your
33:2333 minutes, 23 secondsread queries and if we take a look at most of the applications at least SAS applications where the context of
33:3133 minutes, 31 secondsbackend comes primarily 90 or let's say even if you are being conservative 70% of the requests that we receive are read
33:4033 minutes, 40 secondsrequests the back end mostly does select requests to our database right those are read requests and all those 70% of the
33:4833 minutes, 48 secondsrequests will be served by these replicas read replicas And the rest of the 30% of the requests that are things
33:5633 minutes, 56 secondslike insert or update or delete all these requests any kind of a write operations based request they will go to
34:0434 minutes, 4 secondsour primary instance. So initially our database had to deal with 100% of the requests. Now it came down to only 30%.
34:1234 minutes, 12 secondsSo the resource utilization will be much lower. the resource load will be much lower and we were able to scale our
34:2134 minutes, 21 secondsdatabases linearly. Now, of course, it does not come without its trade-offs or problems. The problem is consistency.
34:2834 minutes, 28 secondsAnd what do we mean by consistency?
34:3134 minutes, 31 secondsLet's take an example. Let's say we have a user here. We have a user here from their browser. They just updated their
34:4034 minutes, 40 secondsname in their user profile page. And since it is a write operation, that particular request by the back end,
34:4734 minutes, 47 secondslet's say there is a back end here, back end instance, that particular request went to our primary database instance or our primary replica which handles any
34:5634 minutes, 56 secondskind of write operation, right? And the moment they updated their name, they refreshed the page. And since page
35:0435 minutes, 4 secondsrefreshing means fetching the user profile data back from our database and sending it to the client to the browser
35:1235 minutes, 12 secondsthe request type is a read request. It is not a write request and that immediately after let's say only a few milliseconds 200 millconds the request
35:2035 minutes, 20 secondsobviously went to a read replica. Now let's assume that this interaction happened from India and the primary
35:2935 minutes, 29 secondsdatabase instance that is in US. So the write operation happened in our primary database instance. So this particular
35:3835 minutes, 38 secondsdatabase instance currently holds the updated data the updated name of the user. So let's say the user changed the name from A to A. Now at this point of
35:4735 minutes, 47 secondstime at this particular 10 milliseconds range only this primary database holds the updated data. Of course if we have
35:5635 minutes, 56 secondsthis read replica based architecture there will obviously be some kind of replication algorithm right we cannot go
36:0436 minutes, 4 secondsinto the depths of the replication algorithm and all but most of the modern databases posgress MySQL SQLite on all
36:1136 minutes, 11 secondsthese databases they have native features to support replication right so you can imagine there is some algorithm
36:2036 minutes, 20 secondssome kind of setup happening here using which the data from our primary database flows back to the read replicas, right?
36:2836 minutes, 28 secondsIt makes sense intuitively if you have this kind of architecture. If these replicas are a copy of our primary databases, then there has to be some
36:3736 minutes, 37 secondskind of mechanism when any kind of updated data flows back to all these read replicas. But even if that
36:4436 minutes, 44 secondsmechanism is in place, we still have to consider physics. The distance between these two servers, these two physical
36:5336 minutes, 53 secondsservers from US to India, there is some amount of latency there. let's say 200 milliseconds or 300 milliseconds because
37:0237 minutes, 2 secondsat the end of the day our data travels through optic fiber cables from under the sea or any kind of medium so that
37:1037 minutes, 10 secondsone server can send some data to another server and the physical distance between two servers have the largest role to
37:1837 minutes, 18 secondsplay when it comes to latency. We cannot beat that. We cannot beat physics. So the distance between US and India
37:2437 minutes, 24 secondsassuming the fastest medium assuming the latency is 200 millconds. So the replication lag what we call the
37:3337 minutes, 33 secondstechnological term for this is called replication lag which is 200 milliseconds. But this particular interaction usually in our client apps
37:4237 minutes, 42 secondswhat happens usually in our form fields especially in our form fields we make an update to that particular field and we
37:5037 minutes, 50 secondsclick on the save button and the moment we click on the save button the request goes to our server. Our server does the
37:5837 minutes, 58 secondswrite operation and it sends something like a successful response either 20 0 or 201 if it created a resource. Now the
38:0638 minutes, 6 secondsmoment it receives a successful response if we are talking about SP single page applications or server rendered pages
38:1338 minutes, 13 secondshere the client framework it issues a get request which means we want to fetch the latest form field data for this user
38:2238 minutes, 22 secondsprofile. So the moment we get a successful response in that millisecond only we fire another get request and since this is a read request it goes to
38:3038 minutes, 30 secondsthe read replica and since it has not been 200 milliseconds so the replication is not complete. This particular read
38:3838 minutes, 38 secondsreplica does not have the updated user data the updated user's name which is AB. So even though our client said that
38:4538 minutes, 45 secondsyour username has been updated, your name has been updated from A to A but in the next moment the read replica will
38:5338 minutes, 53 secondssend an outdated response which is A. So that particular user interaction will become a very confusing or if it is a
39:0339 minutes, 3 secondsmore sensitive operation something like payment related operation or invoice related operation it can also cause a lot of damage to our application. So
39:1139 minutes, 11 secondsthis problem of consistency is the biggest challenge when we are talking about read replica based architecture for database scaling. Of course over the
39:2039 minutes, 20 secondstime there has been a lot of proposed solutions and a lot of implemented solutions to deal with this problem of
39:2839 minutes, 28 secondsconsistency in a read replica based architecture. A couple of them are if some kind of write operation happens. So
39:3539 minutes, 35 secondsthat will go to our primary database instance right and the right operation happened on the user profile entity the
39:4339 minutes, 43 secondsuser profile model the user profile database table whatever. So one solution that we can do is since users table was
39:5239 minutes, 52 secondsupdated for this particular interaction whatever read query that comes after that particular write query we route it
40:0040 minutesto our primary instance instead of routing it to our read replicas we route it to our primary instance. That is one
40:0840 minutes, 8 secondssolution that you can implement routing requests intelligently. Another thing that you can do is you can track this replication lag that we talked about
40:1640 minutes, 16 secondswhich is like 200 milliseconds to copy updated data from our primary instance to our read replicas. That latency is
40:2540 minutes, 25 secondscalled the replication lag. So you can keep tracking this replication lag. So average something like 200 250 milliseconds. And while that is
40:3440 minutes, 34 secondshappening you can block all your read queries or you can make all your read queries wait until the replication is
40:4140 minutes, 41 secondscomplete and only after the replication is complete you send the updated data back in the response. So that is another solution that you can implement. Apart
40:4940 minutes, 49 secondsfrom that you can also architect your front end in a way that the updated data is not fetched that instant only. there
40:5840 minutes, 58 secondsis some amount of planned latency there after let's say 300 milliseconds you fire the next get request. So all these
41:0641 minutes, 6 secondsdifferent kinds of solutions that we need to implement and the kind of solution that you will implement depends on what kind of tradeoff that you are
41:1541 minutes, 15 secondswilling to do. Every time you are talking about distributed systems the one that we talked about here the read replica based architecture which is a
41:2441 minutes, 24 secondsdistributed system concept. So every time you are talking about a distributed systembased solution, you always have to
41:3241 minutes, 32 secondsmake some amount of trade-off and most of the time it is about consistency. How do you make sure that all of your
41:4041 minutes, 40 secondsinstances have the updated information about your server or your users? But anyway, all these modern database
41:4841 minutes, 48 secondsproviders like let's RDS, Google Cloud, SQL and these manage database providers, they make it very easy to implement read
41:5741 minutes, 57 secondsreplicas and to implement read replicas in particular regions. It just takes a few configuration flags or a couple of
42:0442 minutes, 4 secondstoggles in UI and your read replicas will be ready. And they also have a lot of tried and tested robust solutions to
42:1242 minutes, 12 secondsdeal with all these different kind of consistency based problems for read replicas. You as a backend engineer will not have to worry about these deep
42:2142 minutes, 21 secondsinfralevel problems. But it is still nice to know that these kinds of trade-offs always happen in your
42:2842 minutes, 28 secondsinfrastructure based setups especially when you're talking about database scaling. Now moving on, another famous technique that will keep coming up
42:3642 minutes, 36 secondswhenever we are talking about database scaling is sharding also known as partitioning. Okay, sharding basically
42:4342 minutes, 43 secondsmeans that let's say you have a orders table. you are an e-commerce based application something like Amazon,
42:5142 minutes, 51 secondsFlipkart or whatever and you have a database table where you store orders information and of course for an e-commerce based application you get
43:0043 minutesthousands of orders millions of orders every day. So your orders table eventually becomes billions of rows. And
43:0843 minutes, 8 secondswhenever you want to fetch some data from this orders table, you run something like select star from orders
43:1843 minutes, 18 secondswhere user id equals to five. Right? If you want to fetch all the orders of a particular user, user went to their
43:2643 minutes, 26 secondsorders page and you want to fetch all the orders of that user. So you'll run a query like this. But running a particular query like this on a table
43:3543 minutes, 35 secondswhich has billions and hundreds of billions of rows, it can take a long amount of time and even though you have
43:4243 minutes, 42 secondsindex implemented for let's say the user ID column, it will still take a lot of time because the volume of rows billions
43:5143 minutes, 51 secondsand hundreds and thousands of billions of row that we're talking about if you are a very famous e-commerce based company. to deal with query latency.
44:0044 minutesThat is the first problem that we have.
44:0244 minutes, 2 secondsThe second is obviously we are talking about database scaling and database scaling in the context of scaling so
44:1044 minutes, 10 secondsthat our databases can handle a large amount of requests in a short time which means more resource which more resource
44:1744 minutes, 17 secondsmeans more instances of our database right. So scaling instances that is the second problem. So sharding solves both
44:2644 minutes, 26 secondsof these problems. And how does it solve? So let's take the orders table. And what do we do? We shard this table.
44:3544 minutes, 35 secondsWe partition this table. Which means we divide this table. Say this is the whole table. And instead of billions, let's imagine just to understand this concept.
44:4444 minutes, 44 secondsIt has 10 rows, right? And if you imagine one row as a representation of 1
44:5144 minutes, 51 secondsbillion rows. So it has 10 million rows but we are talking in the context of 1 to 10. So it has 10 rows and what we do
44:5944 minutes, 59 secondsand what we did we divided this into two parts. Two parts and this is one
45:0645 minutes, 6 secondsdatabase instance and 6 to 10. This is the second database instance. So we took the orders table and we divided the
45:1545 minutes, 15 secondstable in a way that they are physically in two separate database instances.
45:1945 minutes, 19 secondsRight? And how did we divide it? So every time you think about sharding one of the very tricky problems is figuring
45:2745 minutes, 27 secondsout what should be the sharding key which means that what should be the parameter according to which you can
45:3345 minutes, 33 secondsdivide this table. How do you actually decide that this particular data should live in this instance and this
45:4145 minutes, 41 secondsparticular amount of data this should live in this instance. You have to come up with some kind of criteria that we will divide according to dash. Now in
45:4945 minutes, 49 secondsthis instance what you can do is in first database instance for first physical database you will only hold the
45:5845 minutes, 58 secondsorders of January to June and in the second database instance you will hold the orders from June to December. Right
46:0746 minutes, 7 secondsnow this order date has become your starting key. Now what is the benefit?
46:1246 minutes, 12 secondsYou have two database instance, two physical database instance which has the clear benefit that two database instance can serve more amount of requests per
46:2146 minutes, 21 secondssecond. Right? If this is our internet, this is our server instances. Then since we have two databases now, they can
46:2946 minutes, 29 secondshandle more amount of requests. So that solves second problem. Now the first problem which was query latency since instead of dealing with 10 rows instead
46:3846 minutes, 38 secondsof dealing with 10 billion rows this particular database instance only has to now deal with 5 billion rows or five rows. So query latency also in turn
46:4746 minutes, 47 secondsbecomes less because the amount of rows become less. Now of course this was a very simple example to show the concept
46:5446 minutes, 54 secondsbut depending on your volume you can also shard this by month also. For January, you can keep one instance. For February, you can keep another shard.
47:0447 minutes, 4 secondsFor March, you can keep another shard.
47:0647 minutes, 6 secondsRight? So, in your back end or in some place in the your in your routing layer, in your backend in your database routing
47:1447 minutes, 14 secondslayer, you can decide and here before making the request, you decide at this point that which particular shard holds
47:2147 minutes, 21 secondsthis data and you send the request to that particular shard and it sends the response back and you return it back to
47:2847 minutes, 28 secondsthe user. So that's pretty much what sharding is which is basically means dividing your data into multiple physical database instances instead of
47:3647 minutes, 36 secondskeeping all the data in one table you divide the table physically right so those are two important concepts that
47:4447 minutes, 44 secondsyou will keep hearing replication and sharding read replicas and database shards of course there are a lot of technical complexities behind the scenes
47:5247 minutes, 52 secondsof how to interact with them how to create the charts but now we are just focusing on the concepts the things that you should know about but to actually
48:0148 minutes, 1 secondlearn them how to implement them how to understand them in a deep technical way you can do your own reading now moving
48:0848 minutes, 8 secondson talking about current times which is current time in the sense right now it's 2025 December the current trend when it
48:1648 minutes, 16 secondscomes to scaling databases are distributed databases right some of the famous examples are planet scale which
48:2448 minutes, 24 secondsuses pus behind the scenes which is primarily MISQL based database. We also have neon when
48:3248 minutes, 32 secondswe are talking about posgress. Neon is purely written in rust and it is considered as a serverless database.
48:4048 minutes, 40 secondsSimilarly, we also have cockroach DB. We also have Yugabyte, right? A lot of distributed databases which handle all
48:4848 minutes, 48 secondsthese problems. the problem of sharding, the problem of replication, the problem of distributed transactions and
48:5548 minutes, 55 secondseverything all the complexities that arise when we talk about database scaling they automatically handle that.
49:0349 minutes, 3 secondsSo talking in a realistic scenario if you are a backend engineer you just go ahead whatever database provider that you want to use with whether it is RDS
49:1249 minutes, 12 secondsor whether it is neon planet scale whatever database that you want to use obviously it is never recommended especially when you're starting out
49:1949 minutes, 19 secondsespecially if you don't have very deep expertise in databases and database administration or database scaling then you should not roll out your own
49:2849 minutes, 28 secondsdatabase infrastructure because as we have already talked about the replication sharding and the database backup is another problem. How do you
49:3649 minutes, 36 secondskeep your users data safe and in multiple places? So there are a lot of complexities when it comes to databases and obviously it is not recommended that
49:4549 minutes, 45 secondsyou roll out your own database infrastructure even though the fact that you know all these concepts is good and it is advised but should not roll out
49:5449 minutes, 54 secondsyour own database infrastructure unless you know what you're doing exactly. So realistically you will just choose whatever database provider that you want
50:0250 minutes, 2 secondsto go with depending on their features depending on the pricing depending on your team's preference AWS neon plan
50:1050 minutes, 10 secondswhatever and you'll just sign up create a database and you'll get a URL of the database username password whatever
50:1850 minutes, 18 secondscredentials the database has you just plug it in in your database in your back end and you'll start interacting with it right you do not have to think about
50:2650 minutes, 26 secondsreplication you do not have to think about sharding and anything. But you have to know this concept so that you can go into your database console, your
50:3550 minutes, 35 secondsdatabase provider console and you can configure things. You can configure that how frequently you want to take database backups in what regions of the world
50:4450 minutes, 44 secondsthat you want to keep read replicas and how do you want to plan your sharding.
50:4950 minutes, 49 secondsThe actual activity of replication, the actual activity of sharding, the actual activity of distributing your replicas that you don't have to do. But you still
50:5850 minutes, 58 secondshave to understand what all these terms mean, what all these concepts, what all these techniques do so that you can
51:0551 minutes, 5 secondsexpress how do you want to configure your database. That's why it was important that we talked about database scaling. Even though in a realistic
51:1251 minutes, 12 secondsscenario, you will not actually have to do any of this as long as you understand what all these terms mean. So far we
51:1951 minutes, 19 secondshave discussed caching within your data centers. But there is another layer of
Chapter 5: Content Delivery Networks (CDNs)
51:2651 minutes, 26 secondscaching that we have not discussed yet and that layer operates on the global level. We think about geography when we
51:3451 minutes, 34 secondsthink about this layer of caching and we call that cydians content delivery
51:4051 minutes, 40 secondsnetworks. And to understand why CDNs matter, I actually have a video about
51:4851 minutes, 48 secondsCDNs in depth, which is of course in a different context. I was talking about how serverless platforms like Versel
51:5751 minutes, 57 secondswork. But if you want to learn more about Cydians, if you want to understand cydians in a much more technically
52:0452 minutes, 4 secondsdeeper way, then please watch that video. We'll also talk about cydians in this video but not in that much depth
52:1252 minutes, 12 secondssince that video was completely about cydians. Okay. To understand why cydians matter, why do we need cydians in the
52:1952 minutes, 19 secondsfirst place, you have to understand one fundamental constraint or one limitation
52:2652 minutes, 26 secondsof our world or physics per se which is the speed of light. Now light travels at
52:3352 minutes, 33 secondsaround 200,000 kilometer per second through fiber optic
52:4252 minutes, 42 secondscables. We are not talking about lights speed in space but in fiber optic cables which are at the end of the day the
52:5052 minutes, 50 secondsspeed of our internet. We cannot cross this speed ever because whatever data that is transmitted from one country to
52:5952 minutes, 59 secondsanother from one part of the world to another end of the day it is all going through under sea cables and that
53:0553 minutes, 5 secondshappens at this speed. This is our cap 200,000 km/s.
53:1153 minutes, 11 secondsSo if a request is going from Tokyo to a server which is in Virginia or North
53:1853 minutes, 18 secondsVirginia is the region US East one where you'll find most of our commercial applications most of your famous servers
53:2753 minutes, 27 secondsare hosted in they have instances there is US east one which is north Virginia for this request to make a round trip
53:3453 minutes, 34 secondsroundrip in the sense to send a request from the browser and getting the response back from the server. to make this whole round trip which is roughly
53:4353 minutes, 43 secondsaround 20,000 km and at the speed of light in optical fiber cables that's roughly around 100
53:5253 minutes, 52 secondsmilliseconds and this is our cap this is our physics cap which means no amount of optimization no amount of technology at
54:0154 minutes, 1 secondleast the kind of technology that we have access to these days it cannot beat this for making a roundtrip the minimum amount of latency that the user is going
54:1054 minutes, 10 secondsto face for a request response sound trip is going to be 100 millconds for a user based in Tokyo. And 100
54:1754 minutes, 17 secondsmilliseconds honestly does not sound much but this we are talking about only the round trip of sending the request
54:2554 minutes, 25 secondsand getting the response back. There is still stuff happening after getting the request. The first thing obviously is
54:3254 minutes, 32 secondsthe routing layer and the routing layer is pretty fast if you think about it.
54:3754 minutes, 37 secondsMostly it's a regular expression based routing depending on which resource the user has sent a request to and depending
54:4454 minutes, 44 secondson that the respective handler picks it up but after the handler whichever function that is supposed to deal with this particular request picks it up the
54:5354 minutes, 53 secondsfirst step that happens is a des serialization process which means taking the HTTP message and deserializing it
55:0055 minutesinto the data structure of that pro programming language. If it is something like NodeJS, it'll become a JavaScript
55:0755 minutes, 7 secondsobject from the JSON. And same for if it's a go programming based back end, it will become a strct etc. Right? And
55:1555 minutes, 15 secondsusually this des serialization process of JSON takes some time depending on how large the payload is, right? And that is still not the largest cause of latency.
55:2655 minutes, 26 secondsThat is just the entry point. After that, we have our service layer. We run any some amount of business logic and
55:3455 minutes, 34 secondsthat typically involves dealing with our database and databases again depending on what is the distance between your
55:4255 minutes, 42 secondsserver and your database and assuming the best case scenario. So server and database are in the same region in the
55:4955 minutes, 49 secondssame data center or similar kind of setup. Still for a midlevel to complex query it might take somewhere around 50
55:5755 minutes, 57 secondsmilliseconds to 100 milliseconds. On top of that if there are any external API calls for that particular API then again
56:0556 minutes, 5 secondsthat might cause another 200 milliseconds. If you combine all that that 100 milliseconds which is the minimum amount of latency that a user
56:1456 minutes, 14 secondsfrom Tokyo was about to face that quickly becomes somewhere close to 500 to 800 millconds right so even if you
56:2256 minutes, 22 secondsforget about all this which we already discussed what kind of optimization that we can do on database level what kind of automation that we can do on the caching
56:3156 minutes, 31 secondslevel using things like inmemory caches like radius etc etc the last cause of latency it all still boils boils down to the physical distance between your user
56:4056 minutes, 40 secondsand your server the geographical gap and this is exactly the problem that CDNs are supposed to solve. So what we do
56:4856 minutes, 48 secondsinstead of the requests that originated from Tokyo instead of going to US instead of going to the US server what
56:5656 minutes, 56 secondsit does we place the CDN edge locations or also called as pops points of presence in the same region let's say in
57:0557 minutes, 5 secondsTokyo. So instead of traveling all the way to 20,000 km for the whole round trip, this will come down to something
57:1357 minutes, 13 secondslike 100 to 200 km and the latency will come down from 100 millconds to something like 2 to 3 millconds. That is
57:2257 minutes, 22 secondsa huge performance win. Even though from human perceived time 100 millconds in 2 3 mconds does not make a lot of difference but since we are talking
57:3157 minutes, 31 secondsabout scaling and performance this is a huge difference coming from 100 to 2 millconds. So that is one advantage of
57:3857 minutes, 38 secondsCDNs. We take a particular piece of content and we cache it at CDN and we place that particular server that
57:4557 minutes, 45 secondsparticular node which is going to serve the content which is going to send the content back to the user close to the users. Right? So one obvious win of using CDNs is the latency latency.
57:5657 minutes, 56 secondsSecond is the load and since we are placing all these CDN nodes these points of presence closer to users one node in
58:0458 minutes, 4 secondsTokyo one node in let's say Mumbai another in Singapore and depending on where the user's request is coming from
58:1258 minutes, 12 secondsthat particular CDN node is going to send the content. Of course, there is another layer of logic where we decide
58:1958 minutes, 19 secondswhat particular piece of content are we going to cache in CDN. That is a different discussion which you can find in the CDN video. But assuming that we
58:2758 minutes, 27 secondshave already done that, we have already place this particular piece of content in CDN. Then the user just requests for that content and the CDN sends it back.
58:3758 minutes, 37 secondsAnd because of that our primary server which is in US let's say it does not get as much amount of traffic. So the
58:4558 minutes, 45 secondstraffic gets distributed across all the CDN nodes and it gets 50% less amount of traffic roughly speaking. So that is
58:5458 minutes, 54 secondsanother win of using CDN. Your primary server is not going to use a lot of resources. you don't have to worry about
59:0159 minutes, 1 secondhorizontal scaling as frequently if you're using CDNs and if you are prioritizing caching your content across CDN nodes. So the obvious next question
59:1059 minutes, 10 secondsis what can you put in your CDN content and what kind of content that we usually put in our CDNs and one obvious starting
59:1959 minutes, 19 secondspoint is static content. What do you mean by static content? things like our JavaScript bundles or CSS bundles, HTML
59:2659 minutes, 26 secondsfiles and images and videos, fonts, right? These kinds of contents, they don't change as often. Usually when we
59:3459 minutes, 34 secondsdeploy our front-end application, that becomes a bundle of JavaScript, CSS, and HTML. Assuming that it is a SPA, single page application, something like React.
59:4459 minutes, 44 secondsWe take that bundle and we cache it across CDN nodes. So when a user requests for our front-end application
59:5259 minutes, 52 secondsinstead of going to the primary server where uh it gets the request it sends a request to something like an S3 bucket
59:5959 minutes, 59 secondsand serves it back that particular request will go to the CDN and since the CDN is closer to the users that response
1:00:061 hour, 6 secondswill be faster. So that is the idea since static content does not change as often caching it in CDN make a lot of sense and this is typically how we
1:00:161 hour, 16 secondsdeploy our SPS single page applications or static site application like blogs it etc and also the images fonts etc. These
1:00:241 hour, 24 secondsare also called static content and a very good candidates for caching in CDNs. But apart from that, we can also
1:00:311 hour, 31 secondscache a few API responses. For example, if you have an e-commerce page and you have a product catalog and you know that
1:00:401 hour, 40 secondsthis catalog is not going to change anytime soon or as often or as frequently. Of course when we are using
1:00:471 hour, 47 secondsCDN there are also techniques for invalidating the cache or in CDN terminology purging the cache we have
1:00:541 hour, 54 secondsused cloudflare CDN which is one of the largest CDN providers they have a lot of mechanisms using you can provide tags to
1:01:021 hour, 1 minute, 2 secondsyour CDN content and depending on a particular condition let's say some data change or a user uploaded a new blog
1:01:101 hour, 1 minute, 10 secondsthen you can take a tag let's say a tag which had the user ID and all the blogs of that user. You can take that tag and
1:01:171 hour, 1 minute, 17 secondsyou can say that let's purge all the cache which means delete all the cached content of this particular user all the blocks of this user and fetch new data
1:01:261 hour, 1 minute, 26 secondsfrom our primary server and cach it again in the CDN. So depending on all these conditions you can of course decide when do you remove stuff from
1:01:351 hour, 1 minute, 35 secondsyour CDN cache and when do you load new data. So those conditions are there you don't have to worry about serving old content etc etc. That's a different strategy of how to manage CDN content.
1:01:451 hour, 1 minute, 45 secondsSo API responses are also cached depending on our use cases. A third use case of CDNs especially the cloud flares
1:01:551 hour, 1 minute, 55 secondsUSB when they are selling their CDN is the security perspective. One of the famous modern-day attacks are DOS
1:02:031 hour, 2 minutes, 3 secondsattacks, which means that an attacker has control over a lot of computers, over the internet, a lot of bots using
1:02:121 hour, 2 minutes, 12 secondssome kind of malware. And the attacker uses all these bots spread across the whole world. Let's say it has control
1:02:191 hour, 2 minutes, 19 secondsover around 20,000 bots using some kind of malware. So what it does if it wants to target your server, it will write
1:02:271 hour, 2 minutes, 27 secondssome kind of script. So that let's say this is your server and computers nodes from all over the world will start
1:02:341 hour, 2 minutes, 34 secondssending traffic to your server and since our servers have a particular limit on the amount of resources eventually those
1:02:431 hour, 2 minutes, 43 secondslimits will be crossed and either our server is going to crash if there are some hard limits or if we have
1:02:501 hour, 2 minutes, 50 secondsconfigured horizontal scaling all the advanced scaling techniques then what our servers will do it will keep spinning up new instances to deal with
1:02:581 hour, 2 minutes, 58 secondsall that traffic and in turn will incur a heavy amount of charge. So you will like $50,000 for one day because all
1:03:071 hour, 3 minutes, 7 secondsthese new instances were spun up and it catered to a large amount of traffic. So you will either face damage in the sense
1:03:151 hour, 3 minutes, 15 secondsyour server will crash or financial damage. So DOS is still very relevant.
1:03:201 hour, 3 minutes, 20 secondsYou every other day you read in the news that this particular server was attacked with the DOS etc. So Cloudflare CDN one of its offerings is you have your server
1:03:291 hour, 3 minutes, 29 secondsand you place the Cloudflare CDN in front of your servers. So all the traffic goes through Cloudflare and then
1:03:381 hour, 3 minutes, 38 secondsit goes to your server. If there is some cache content it returns from this point otherwise it sends to your server. And this cloudfare CDN layer it also works
1:03:471 hour, 3 minutes, 47 secondsas a security layer in the sense if in a very short time span it gets a lot of traffic they have a very advanced
1:03:541 hour, 3 minutes, 54 secondsmethodologies to detect these kinds of attacks because they've been working on this for years. So the moment they detect this attack there are certain
1:04:021 hour, 4 minutes, 2 secondsnumber of steps that they trigger things like asking all your users to captures right all the suspicious users etc etc
1:04:101 hour, 4 minutes, 10 secondsand on top of that all this traffic it cannot really do any damage to your servers because there is another additional layer in front of your
1:04:191 hour, 4 minutes, 19 secondsservers and since Cloudflare CDN is one of the largest CDN providers in the whole world all this traffic gets distributed across their nodes so no
1:04:281 hour, 4 minutes, 28 secondsserious damage can be done even though the traffic is in terabytes terabytes or pabytes of data because Cloudflare's CDN
1:04:371 hour, 4 minutes, 37 secondsnetwork is so large. So that is the third advantage of using CDN. Another interesting thing that keeps coming up
1:04:441 hour, 4 minutes, 44 secondswhile we are talking about CDN is edge computing. Now traditionally the word edge used to mean that so we have our
1:04:521 hour, 4 minutes, 52 secondsCDNs we have our users in Tokyo, India, Singapore and we have our CDN nodes for
1:05:001 hour, 5 minutesall these regions and these nodes are usually called edge nodes because they are at the edge of the network right because we interact with our internet
Chapter 6: Edge Computing
1:05:091 hour, 5 minutes, 9 secondsservice providers ISPs and usually CDNs are strategically placed in collaboration with our ISPs so that when
1:05:161 hour, 5 minutes, 16 secondsa user request triggers at the edge of the network. At the first point of interaction of the network, we place our CDN nodes and that is the reason the CDN
1:05:251 hour, 5 minutes, 25 secondsresponses are very fast. They are strategically placed at the edge of the network, the first point of the network.
1:05:311 hour, 5 minutes, 31 secondsThat was the initial use case of this word in the context of CDNs, the edge nodes. Now in the modern times, a
1:05:381 hour, 5 minutes, 38 secondsdifferent term, a similar sounding term which causes a lot of confusion is edge computing. Now edge computing is also in the context of CDNs. But when we say edge computing what it means?
1:05:491 hour, 5 minutes, 49 secondsTraditionally CDNs have always been used as a layer for sending static contents like JavaScript or images or videos etc.
1:06:001 hour, 6 minutesAll the static content. So a user from Tokyo they request a particular video or they request a front-end application with bundle of JavaScript CS and HTML.
1:06:111 hour, 6 minutes, 11 secondsYour CDN gets that request and immediately finds the file, sends it back. There is no processing layer happening here. There is no complex
1:06:201 hour, 6 minutes, 20 secondsprocessing happening here. You request the exact file, the name of the file and the CDN sends it back. It does not think about it at all. Now what edge computing
1:06:281 hour, 6 minutes, 28 secondsmeans, you send a request and there is some additional processing happening here. Then it sends whatever response that you're expecting. Now this
1:06:371 hour, 6 minutes, 37 secondsprocessing that happens at the CDN layer at the edge node layer is called edge computing and since our traditional
1:06:451 hour, 6 minutes, 45 secondsservers they are placed in primary data centers like US east and all the big regions that we have available in or GCP
1:06:531 hour, 6 minutes, 53 secondsthese edge nodes or CDN nodes the number of CDN nodes are and always will be greater than the number of primary data
1:07:011 hour, 7 minutes, 1 secondcenters because primary data centers they require a lot of resources they require a lot of geographic strategy and a lot of investment both
1:07:091 hour, 7 minutes, 9 secondsfinancially and operationally. But since CDN nodes are placed and created in collaboration with your ISPs, so ISPs
1:07:171 hour, 7 minutes, 17 secondsare primary infrastructure for placing your CDNs. Even though there are these big players like Cloudflare and Aless they have their own CDN infrastructure
1:07:261 hour, 7 minutes, 26 secondsin collaboration with ISP but traditionally speaking CDNs have always been an infrastructure primarily based on ISP's infrastructure your internet
1:07:341 hour, 7 minutes, 34 secondsservice providers and since there are more number of these CDN edge nodes and they are very close to users you send a request to this edge node the processing
1:07:421 hour, 7 minutes, 42 secondshappens very quickly even though the processing itself might take the same amount of time that our primary data center or primary service would take.
1:07:511 hour, 7 minutes, 51 secondsBut since the request and response roundtrip latency is less, it feels like our edge computing whatever edge computing level responses are faster
1:08:001 hour, 8 minutesthan our traditional server based responses and for good reasons. One solid example of one of the most used use cases of edge computing is
1:08:081 hour, 8 minutes, 8 secondsauthentication. So again take the same example of an us user in Tokyo and our primary data center in US and for
1:08:161 hour, 8 minutes, 16 secondsauthentication if we are going stateful authentication we send whatever session information that we have using cookies etc. So the user sends a cookie to the
1:08:251 hour, 8 minutes, 25 secondsserver. The server checks using the session ID from the cookie. It checks from database or radius whether the cookie is valid or not. The session is valid or not. And if it is valid, it the
1:08:341 hour, 8 minutes, 34 secondsrequest passes through and if it is not valid then it sends an error response something like 401 which is unauthorized. But the whole round trip
1:08:421 hour, 8 minutes, 42 secondsspend around 100 milliseconds just to get an error response that you are not authorized to make this request which seems like a lot of waste of your
1:08:511 hour, 8 minutes, 51 secondsbandwidth and your service resources just to send a rejection. So for this use case what alternatives have come up
1:08:591 hour, 8 minutes, 59 secondsis instead of sending this authentication based request directly to your primary server you send it to your edge node. So this is your edge node
1:09:081 hour, 9 minutes, 8 secondswhatever CDN node which is capable of doing some kind of processing. So you send it and it checks the same amount of logic that you would have done in your
1:09:171 hour, 9 minutes, 17 secondsserver layer you do it at the edge layer. You check the session information you check the session ID if it is not valid instantly send 401. Now instead of
1:09:241 hour, 9 minutes, 24 secondsgetting a 401 response after 100 millconds, you get it in 2 to 3 millconds and your server was not disturbed with a lot of unauthorized
1:09:321 hour, 9 minutes, 32 secondsbased requests and only if this user is authorized then we let the request pass to our server. So the server only deals
1:09:411 hour, 9 minutes, 41 secondswith legit requests which in turn reduces a lot of traffic unnecessary traffic. So that is a very good and
1:09:481 hour, 9 minutes, 48 secondsfamous use cases of using edge computing. They can also do a lot of other things. For example, let's say they get a request and depending on user
1:09:561 hour, 9 minutes, 56 secondslocation since the edge nodes they are very close to the users they know which region they are serving. So the request coming from Tokyo they can check the
1:10:031 hour, 10 minutes, 3 secondsheaders and if the request says that the user's browser language is something like Japanese. So instead of sending the content let's say it's a blog instead of
1:10:121 hour, 10 minutes, 12 secondssending it in English or instead of doing the localization based configuration of your website in English they can directly send a response. This
1:10:201 hour, 10 minutes, 20 secondsis a Japanese version of your website and all of this happens very fast. So all this users location based configuration customization and user
1:10:291 hour, 10 minutes, 29 secondspreferences. This is also a solid use case for using edge computing. But one question that you might have is if edge computing is so fast and so useful then
1:10:381 hour, 10 minutes, 38 secondswhy not use everything? Why not use edge computing for everything? And the reason for that is constraints. What kind of constraints that we are talking about?
1:10:471 hour, 10 minutes, 47 secondsAs I've already said, edge computing or CDN nodes have always been an infrastructure of our ISPs. So you can
1:10:541 hour, 10 minutes, 54 secondsimagine a request from a user from Tokyo, it goes through and the first point of contact is going to be the ISP,
1:11:021 hour, 11 minutes, 2 secondsthe company which provides you with internet. So let's say if you're from India, so a company like Etel or a
1:11:091 hour, 11 minutes, 9 secondscompany like ACT or whatever ISP that you're using that gets your request and they have a number of routing layers, hobs as you can call it. It goes from
1:11:181 hour, 11 minutes, 18 secondsone point then another point and then another point then eventually it crosses the undersea cables and goes to another country then they have another ISP there and eventually it reaches your server.
1:11:291 hour, 11 minutes, 29 secondsRight? So all these routing happens throughout the way. So traditionally CDNs are usually let's say an ISP has an
1:11:371 hour, 11 minutes, 37 secondsinfrastructure here to route the internet request. So at this particular infrastructure they'll have some collaboration with a company like
1:11:441 hour, 11 minutes, 44 secondsCloudflare and they will provide a CDN level functionality here but their primary responsibility has always been
1:11:511 hour, 11 minutes, 51 secondsrouting the internet requests. CDN is just something they do in collaboration with all these providers like Cloudfare and AWS. So the kind of infrastructure
1:12:001 hour, 12 minutesthey provide it is not very robust which means that they have limited amount of RAM. So instead of having like 8 GB of RAM or 16 GB of RAM they'll have something like 1 GB of or one core CPU.
1:12:101 hour, 12 minutes, 10 secondsRight? So the resource constraints are a big problem when we are talking about edge computing. That is one point. The
1:12:171 hour, 12 minutes, 17 secondssecond point is the whole idea of edge computing has always been very low latency based computing. So one primary
1:12:251 hour, 12 minutes, 25 secondsexample of edge computing is Cloudflare workers right one of the most famous edge computing based infrastructure that
1:12:321 hour, 12 minutes, 32 secondswe have available today and Cloudflare workers they use V8 isolates a JavaScript runtime from Chrome and they
1:12:401 hour, 12 minutes, 40 secondsuse this V8 based runtime to process your request to do any kind of computations and this edge computing
1:12:481 hour, 12 minutes, 48 secondsenvironment comes with a lot of constraints like it cannot interact with your file system it cannot do things like TCP protocols etc etc. So all these
1:12:561 hour, 12 minutes, 56 secondsresource constraint all these runtime processing constraints are the reason that we cannot offload everything to CDN
1:13:031 hour, 13 minutes, 3 secondsnodes our primary servers are robust data center infrastructure they have to be there but we can offload some amount
1:13:121 hour, 13 minutes, 12 secondsof logic strategic logic which makes sense to be placed at the CDN level at the edge computing level so that the
1:13:201 hour, 13 minutes, 20 secondsedge nodes and our primary servers can work together to provide a very seamless experience to our users. Things that we already discussed like authentication or
Chapter 7: Asynchronous Processing & Background Jobs
1:13:291 hour, 13 minutes, 29 secondsuser customization or validation or routing which server the request should go to etc. All these things they are
1:13:361 hour, 13 minutes, 36 secondsvery good at but they cannot completely replace our primary servers as of now.
1:13:401 hour, 13 minutes, 40 secondsMoving on to our next topic which is asynchronous processing. Whenever we talk about reducing the latency of our
1:13:481 hour, 13 minutes, 48 secondsbackend application, at least reducing the perceived latency, the kind of latency that the user faces while interacting with our application on the
1:13:561 hour, 13 minutes, 56 secondsfront end side, then asynchronous processing is typically one of the solutions that we opt for and it is not
1:14:031 hour, 14 minutes, 3 secondssomething that we implement at the later stage. For example, horizontal scaling is something that we go for at a
1:14:111 hour, 14 minutes, 11 secondsparticular threshold. Let's say we have crossed 10,000 users, 50,000 users. When vertical scaling does not make any sense, we go for horizontal scaling. But
1:14:191 hour, 14 minutes, 19 secondsasynchronous processing is one of those solutions that we typically opt for at the start of our application only because of the very obvious benefits
1:14:271 hour, 14 minutes, 27 secondsthat it has that we are going to talk about. What do we mean by asynchronous processing? Typically what happens, we have our users, they interact with our
1:14:361 hour, 14 minutes, 36 secondsserver using a browser. So for a normal API call, a normal HTTP API call, they send a request. We do some amount of processing and we send a response back.
1:14:461 hour, 14 minutes, 46 secondsFor example, let's say the user is on their profile page. They updated the name from A to B. We take that, we call
1:14:551 hour, 14 minutes, 55 secondsa DB query by interacting with the database. We run update update user set name equals to B returning user do ID
1:15:041 hour, 15 minutes, 4 secondswhatever. and that database operation is successful and only after that database operation is successful, we send a
1:15:111 hour, 15 minutes, 11 secondsresponse back. We cannot tell the user that okay your username has been updated before the database response is
1:15:191 hour, 15 minutes, 19 secondssuccessful. Right? It has to be only after the database operation is successful. We can tell the user that okay this is a 20 response. This is a
1:15:281 hour, 15 minutes, 28 secondssuccessful response which means that when the user does a refresh when they hit a refresh page or if you have
1:15:351 hour, 15 minutes, 35 secondsautomatic reloading of the user profile page they immediately see this change their name getting changed from A to B.
1:15:421 hour, 15 minutes, 42 secondsSo this is a typical experience that we have in most of our operations. But there are some kind of operations which
1:15:491 hour, 15 minutes, 49 secondsdo not have to be synchronous in the sense synchronous behavior. I'm not talking about synchronous processing but synchronous behavior. The users do not
1:15:571 hour, 15 minutes, 57 secondshave to see the change immediately after the response. So for them what we do so let's take an example in most of our SAS
1:16:051 hour, 16 minutes, 5 secondsapplications there is a functionality that you have your workspace or you have your team if you have used a software
1:16:131 hour, 16 minutes, 13 secondslike Jira or notion or pretty much all the SAS applications these days offer this functionality of having your own
1:16:201 hour, 16 minutes, 20 secondsworkspace and team and you can add more members of your team to your workspace so that you can all work together work have access to the same kind of
1:16:291 hour, 16 minutes, 29 secondsresources So usually in our front end there is some kind of UI where you go and you type the email. Say you want to
1:16:361 hour, 16 minutes, 36 secondsinvite one atgmail.com and you hit enter. Okay, invite or whatever the button is to submit this
1:16:451 hour, 16 minutes, 45 secondsrequest and to invite this user. So the first thing that happens is obviously the browser JavaScript converts it into
1:16:531 hour, 16 minutes, 53 secondsan STP API call and you get this in your server. All right. Now in your server the first layer is routing layer. Then
1:17:001 hour, 17 minutesyour handler gets it and it gets the request body and in turn it finds out the email that you want to invite user
1:17:071 hour, 17 minutes, 7 secondsone atgmail.com. So what would this processing look like? There are the obvious layers of validating this
1:17:151 hour, 17 minutes, 15 secondsparticular request authenticating that the that user but we'll ignore all that.
1:17:191 hour, 17 minutes, 19 secondsPurely focusing on the service layer on the pure business layer and the database layer. This is how it would look like.
1:17:251 hour, 17 minutes, 25 secondsFirst using our database we will check whether this particular user is already part of this team or not just as a database level validation layer and once
1:17:331 hour, 17 minutes, 33 secondsit passes that the next thing we do we save this database entry in a table in a table something like invites table or
1:17:421 hour, 17 minutes, 42 secondsteam members table or organization users table depending on how you are structuring your database in some kind
1:17:501 hour, 17 minutes, 50 secondsof table you will add this data this is the particular email that the user has invited to and the status of that. There will be other fields and these are the
1:17:581 hour, 17 minutes, 58 secondsprimary ones. The status is it is pending by default. It'll be in pending state. The user has not accepted the invite yet. Then accepted then rejected
1:18:081 hour, 18 minutes, 8 secondswhatever logic that you have. Okay. Once that is done, the next phase typically involves sending an email to this
1:18:161 hour, 18 minutes, 16 secondsparticular user email user 1@gmail.com because that's how they'll get the invite and that's how they'll be able to come to the platform and accept the invite. But for that we have to send an
1:18:241 hour, 18 minutes, 24 secondsemail. So now from your backend server all this processing is very fast because you are doing whatever processing that you have and you are interacting with
1:18:321 hour, 18 minutes, 32 secondsyour database which is like assuming closer to your server when talking about the data center region. So this typically consists let's say somewhere
1:18:391 hour, 18 minutes, 39 secondsaround 50 to 80 millconds or max to max 100 millconds. Now after doing all this we have to send an email. Now to send an
1:18:471 hour, 18 minutes, 47 secondsemail we have to usually send an make an API call to an external email provider something like Mailchimp or send grid or
1:18:551 hour, 18 minutes, 55 secondsresend whatever email provider that you're using they all pretty much do the same thing they take the email they take either a template ID or a readym made
1:19:021 hour, 19 minutes, 2 secondsHTML template and you make an API call and they send a successful response back but this typically since we do not have
1:19:091 hour, 19 minutes, 9 secondsany control or we do not have any idea about where this particular mail server is and how their infrastructure consists stop. We can assume that this external
1:19:181 hour, 19 minutes, 18 secondsAPI call usually takes somewhere around 200 to 300 millconds. Now our own processing was around 100. Then we on
1:19:251 hour, 19 minutes, 25 secondstop of that added another 300 millconds for this external API call. And after we got the response from this external
1:19:321 hour, 19 minutes, 32 secondsemail provider that okay this email request has been processed then we send a response back to the user. So the user
1:19:401 hour, 19 minutes, 40 secondsenters the email, clicks on the enter button, then they see the loader for 400 milliseconds, then they see a tick mark
1:19:471 hour, 19 minutes, 47 secondsor a toast message. Okay, this you have successfully invited this user and we refresh the invited users list in the and they can see that this user has not
1:19:551 hour, 19 minutes, 55 secondsaccepted the invite and it's in a pending state all that but this whole interaction took 400 millconds but if you think about it after doing our own
1:20:041 hour, 20 minutes, 4 secondsprocessing after adding this particular entry in our database which was around 100 millconds what we can do instead of
1:20:101 hour, 20 minutes, 10 secondsmaking the API call making the HTTP call to our email provider to send the email after doing our own processing we can send a response responds back. It's a
1:20:191 hour, 20 minutes, 19 seconds200 response and the user will see a tick mark that okay this user has been successfully invited and they will see in their UI that okay this is in pending
1:20:261 hour, 20 minutes, 26 secondsstate all that but now this whole user interaction has come down from 400 millconds to 100 millconds which is a very snappy experience even though 400
1:20:351 hour, 20 minutes, 35 secondsis itself not that slow but you can assume there are other API calls maybe the email provider is down whatever
1:20:421 hour, 20 minutes, 42 secondsreason is that but our goal was to reduce the perceived latency of the user the user who is interacting with our system and that has come down
1:20:511 hour, 20 minutes, 51 secondssignificantly on a server level. How we handle it before we send a successful response back. Usually how we implement
1:20:581 hour, 20 minutes, 58 secondsasynchronous processing is we take that request of sending the email. So we call that is some kind of task or some kind
1:21:061 hour, 21 minutes, 6 secondsof job. So if you have watched the background job processing video then you would understand what I'm talking about since and obviously that video came
1:21:141 hour, 21 minutes, 14 secondsbefore this. So I'm assuming that you already have the knowledge about message cues and background job cues. So typically we take the task of sending
1:21:221 hour, 21 minutes, 22 secondsthe email or the job of sending the email and we push it into queue. Now this Q can be something like radius Q or
1:21:301 hour, 21 minutes, 30 secondsRabbit MQ these are the most popular options also other ones like Kafka event based processing etc etc lot of options
1:21:361 hour, 21 minutes, 36 secondsbut usually Reddis Q or Rabbit MQ based Q library will do the job. So our server as a producer we call it because it is
1:21:451 hour, 21 minutes, 45 secondsproducing the task or it is producing the job any kind of job. Now it pushes task into a queue. This is a radius Q or
1:21:541 hour, 21 minutes, 54 secondsrabbit MQ based cube and there is another phase of this Q which is a consumer. Consumers or we also call them
1:22:031 hour, 22 minutes, 3 secondsworkers. Now there is a distinction here. this consumer or this worker. It can either be in the same code that is
1:22:121 hour, 22 minutes, 12 secondsrunning your server which means it just spins up a new worker based on the same code or it can be a different code base
1:22:191 hour, 22 minutes, 19 secondsitself so that when you have a lot of traffic you can also horizontally scale your workers. That is another infrastructure choice usually people make when they're scaling their infra.
1:22:291 hour, 22 minutes, 29 secondsSo this workers these consumer they pick this task out of the queue when they detect one and they perform the job or
1:22:381 hour, 22 minutes, 38 secondsthey perform the task whatever handle logic that we have we take the email we make the API call to send grid resend whatever email provider that we have and
1:22:471 hour, 22 minutes, 47 secondsthat's done but for our users they do not need to know all that because sending an email or inviting a user into
1:22:551 hour, 22 minutes, 55 secondsthe platform this is not a kind of operation that the user needs to see the result of instantly because anyway the
1:23:021 hour, 23 minutes, 2 secondsuser will get an email they will eventually come to the platform and they'll accept the invite or reject the invite. So this is not a synchronous behavior-based operation or synchronous
1:23:111 hour, 23 minutes, 11 secondscomputing synchronous behavior based operation. So this is a very good example and it is one of the most famous examples of when we opt for asynchronous
1:23:191 hour, 23 minutes, 19 secondsprocessing in our backends sending emails sending notifications also users don't expect the moment they perform some task in the next millisecond that
1:23:271 hour, 23 minutes, 27 secondsnotification should be there. They don't expect that. That is a standard user experience. Same way another good example is video processing. So let's
1:23:351 hour, 23 minutes, 35 secondssay you have a video processing platform. Let's talk about YouTube. So when you upload a video to YouTube, so
1:23:431 hour, 23 minutes, 43 secondsYouTube usually has this kind of interaction where you pick the file and you click upload and the upload starts.
1:23:491 hour, 23 minutes, 49 secondsAnd while that upload is happening, you have to keep that tab open for obvious reasons because it is reading bytes from your local file system and it is
1:23:571 hour, 23 minutes, 57 secondsuploading YouTube servers. But after the upload is finished, after the upload is finished, you don't have to keep the tab open. You can close the tab or whatever.
1:24:061 hour, 24 minutes, 6 secondsIn the background, what YouTube does after the upload is done, it pushes a number of tasks into the queue. Whatever Q logic they have, the most likely a
1:24:141 hour, 24 minutes, 14 secondsvery robust Qbased logic. But typically imagining after the upload job is complete, it pushes a number of tasks.
1:24:201 hour, 24 minutes, 20 secondsThe tasks like generate thumbnails and encode the video into HD or generate subtitles. All these tasks maybe
1:24:291 hour, 24 minutes, 29 secondsparallelly, maybe in sequence, whatever logic that they have. But the point is all these tasks are done asynchronously.
1:24:371 hour, 24 minutes, 37 secondsYou as a user do not have to wait or you do not expect to see all this in a particular time frame. Sometimes all
1:24:441 hour, 24 minutes, 44 secondsthese tasks happen let's say in 10 minutes. Sometime it might take 20 minutes depending on the server load of YouTube etc. But the point is all these
1:24:531 hour, 24 minutes, 53 secondsare asynchronous processes that we as users expect that these will take time.
1:24:581 hour, 24 minutes, 58 secondsSo there is a category of tasks or there is a category of operations that are out there where you can safely offload them
1:25:071 hour, 25 minutes, 7 secondsto an asynchronous process. um video uploads and image uploads, image resizing and we already talked about
1:25:161 hour, 25 minutes, 16 secondssending emails. Another thing that you might have noticed is in some SAS platforms there is an option to delete account. Delete account and what does it
1:25:251 hour, 25 minutes, 25 secondsmean by delete account? you are using a particular SAS for let's say 1 month or 2 months or 3 months and after 3 months that you decided that for some reason
1:25:331 hour, 25 minutes, 33 secondsfor some fault on their side or maybe you do not need it anymore for some reason you want to delete your account and never come back or maybe you want to
1:25:411 hour, 25 minutes, 41 secondscome back after a year with a different account but the point is you want to delete your account and deleting account usually means that deleting all your
1:25:491 hour, 25 minutes, 49 secondsdata in that platform which means that let's say it is a to-do based application so if If you delete your account, it means that deleting all your
1:25:581 hour, 25 minutes, 58 secondsto-dos obviously the first thing. Then all your categories of to-dos. Then your profile, whatever profile information that you have used, your profile
1:26:071 hour, 26 minutes, 7 secondspicture, your bio etc. all your calendar schedules. Basically, we have a lot of database tables and in a lot of tables
1:26:151 hour, 26 minutes, 15 secondswe have data related to a particular user. So imagine you are the backend engineer of this application, this to-do
1:26:221 hour, 26 minutes, 22 secondsbased application and a user clicks on delete account. So what do you do in a very naive approach? The browser makes the request of delete account. It's a
1:26:311 hour, 26 minutes, 31 secondsdelete HTTP API call. And what you do you run a number of database queries in transaction because either you want to
1:26:391 hour, 26 minutes, 39 secondsdelete all of them or you don't want to delete in it will be classified as a database transaction. So first what you do you delete all the categories of the
1:26:461 hour, 26 minutes, 46 secondsuser that they have created. Then you delete all the calendar schedules. Then you delete the all the to-dos of the user. Then you delete the user's profile
1:26:541 hour, 26 minutes, 54 secondsdata. And at last you delete the entry from the users table which comes last because all these have foreign keys
1:27:011 hour, 27 minutes, 1 secondassociated with this table. And finally after running delete queries in let's say seven or eight database tables you
1:27:091 hour, 27 minutes, 9 secondssend a response back something like 200 and the user is logged out from the browser. But assume that this is a big platform or the user has let's say a
1:27:181 hour, 27 minutes, 18 secondsmillion tasks created because they've been using for last 10 years and they have a million tasks created and same for other tables also. Each table has a
1:27:271 hour, 27 minutes, 27 secondsmillion rows that you have to delete. So obviously running a delete operation finding out all the data of the user then deleting them takes time. So each
1:27:351 hour, 27 minutes, 35 secondsdatabase table deletion takes somewhere around 5 milliseconds let's say. So if you deleted data from eight tables, it
1:27:431 hour, 27 minutes, 43 secondstook around 4 seconds and adding some business logic related processing and the request latency etc. The total
1:27:511 hour, 27 minutes, 51 secondsroundtrip time of this request response life cycle was around 8 seconds. So the user after clicking on delete account
1:27:591 hour, 27 minutes, 59 secondsthey saw the spinner for 8 seconds. So 8 seconds is obviously a very bad user experience no matter what the operation
1:28:071 hour, 28 minutes, 7 secondsis unless you have clearly specified in the dialogue that please do not close the tab or do not please wait for at least 10 seconds or 20 seconds which
1:28:151 hour, 28 minutes, 15 secondsagain is not something that you can expect from your users. So in that case also instead of doing everything
1:28:221 hour, 28 minutes, 22 secondssynchronously the user makes a request to delete their account your server does some very basic processing that checks whether this user exists or not they're
1:28:311 hour, 28 minutes, 31 secondsauthenticated or not which takes somewhere around 50 to 80 millconds and after that the server immediately sends a response back saying that your account
1:28:391 hour, 28 minutes, 39 secondsis deleted and the browser sees the successful response and logs the user out. Okay. Now the user only had to see the spinner for let's say for a moment
1:28:481 hour, 28 minutes, 48 secondsonly 100 millconds and they've been logged out. But in the background what you do after doing all your sanity checks checking the user exists or not
1:28:561 hour, 28 minutes, 56 secondsor whatever you again push a task is called delete user with the ID of the user or whatever into the queue and
1:29:031 hour, 29 minutes, 3 secondslater on the consumer can pick up the task and that can in turn run all these database queries one by one and it does
1:29:101 hour, 29 minutes, 10 secondsnot matter whether it takes 5 seconds or 10 second or 30 seconds because your user is not waiting for that response and it all is happening in the
1:29:181 hour, 29 minutes, 18 secondsbackground after the user has been send a response. So this is typically what we mean by asynchronous processing. One of
1:29:261 hour, 29 minutes, 26 secondsthe very very easy solutions when you are trying to scale your application or when you're trying to reduce the latency
1:29:341 hour, 29 minutes, 34 secondsof application a very easy solution you just create a radius instance mostly a managed radius something like radius
1:29:411 hour, 29 minutes, 41 secondsinstance or opt stash which is a very good radius instance or we have these libraries if you're using a nodejs bull
1:29:471 hour, 29 minutes, 47 secondsmq bull mq is a very famous background job based library and it uses radius behind the scenes radius pops up But it
1:29:561 hour, 29 minutes, 56 secondsmanages a lot of things like error handling, rate limiting and all the things that you expect from a production grade robust queue. So you can use
1:30:041 hour, 30 minutes, 4 secondssomething like this and you can easily implement a background job a Q- based solution for your asynchronous based task. Of course the first thing is to
1:30:121 hour, 30 minutes, 12 secondsidentify which kind of task which task exactly can you offload to your queue.
1:30:181 hour, 30 minutes, 18 secondsSo as I already said things like sending emails, sending notifications, deleting user data, video uploads, image uploads,
1:30:261 hour, 30 minutes, 26 secondsall these tasks where the user does not expect to see the response immediately, you can offload to a queue and that in turn significantly improves your
1:30:341 hour, 30 minutes, 34 secondsperceived latency. A very easy solution and a very recommended solution while you are trying to increase the performance of your application and
1:30:421 hour, 30 minutes, 42 secondsreduce the latency. Now moving on to another important question which is micro services. Very fancy term and a
Chapter 8: Microservices vs Monolith
1:30:511 hour, 30 minutes, 51 secondsvery trendy term. If you are a backend engineer even a front-end engineer also at some point you will keep hearing this
1:30:581 hour, 30 minutes, 58 secondsterm called microservices because apparently every company these days goes for this microser architecture. Whenever you ask around about how to scale your
1:31:071 hour, 31 minutes, 7 secondsapplication, how to scale your back end application, someone is going to suggest you eventually that you should divide your application into multiple
1:31:151 hour, 31 minutes, 15 secondsindependent services or also called as microservices. That is the only way to scale your application or maybe you'll
1:31:221 hour, 31 minutes, 22 secondsjoin a company one day which already uses this micros service-based architecture. So understanding this what are microservices and when do we use
1:31:311 hour, 31 minutes, 31 secondsthem is important. Of course, dealing with microservices or implementing microservices is a very different topic in itself and it involves a lot of technologies and a lot of methodologies.
1:31:431 hour, 31 minutes, 43 secondsWe'll not get into that but we'll talk briefly about microservices and what role they play in scaling your wagon. So
1:31:501 hour, 31 minutes, 50 secondslet's start with what we currently have right now which we call is monoliths.
1:31:561 hour, 31 minutes, 56 secondsWhat is a monolith? A monolith is an application and whenever I say application I mean a backend application because that's what we are talking about
1:32:051 hour, 32 minutes, 5 secondscurrently. So a monolith is an application which is considered as a single deployable unit. So all
1:32:131 hour, 32 minutes, 13 secondsfunctionality does not matter whether it is authentication functionality or your order processing, your notifications,
1:32:211 hour, 32 minutes, 21 secondsyour payments, your web hooks, all these functionalities are just different different files in your codebase and all
1:32:281 hour, 32 minutes, 28 secondsof them live in the same codebase. They interact with each other and they function together. And you can take all of this every time you make a change.
1:32:361 hour, 32 minutes, 36 secondsYou take all of this and you deploy your an application which serves your users, right? One single deployable unit which runs as a single process or if you're
1:32:451 hour, 32 minutes, 45 secondshorizontally scaling multiple process but one process consists of all these things together. They are just different
1:32:521 hour, 32 minutes, 52 secondsmodules in a same service or in a same application. And monoliths are pretty intuitive and pretty easy to manage because they are very simple to develop.
1:33:031 hour, 33 minutes, 3 secondsThey are very simple to test and they are very simple to deploy. All your code lives in one place in your one codebase, one GitHub repository. Whenever you
1:33:111 hour, 33 minutes, 11 secondsrefactor, you make a change in one module and you go to the other module, make the change and you take all that and you deploy that. So refactoring is
1:33:201 hour, 33 minutes, 20 secondsalso very straightforward. Testing is also very straightforward because everything runs in one process and deployment is obviously simple from the
1:33:271 hour, 33 minutes, 27 secondsstart. Now the question is why would you consider anything else? Why would you even think about microservices? You can just take a monolith and you can
1:33:351 hour, 33 minutes, 35 secondshorizontally scale it whenever you want to scale your application. You always have the option of horizontally scaling your monolith application. So why do you
1:33:441 hour, 33 minutes, 44 secondsneed microser? Now microservices primarily they are not necessarily to scale your performance of your
1:33:521 hour, 33 minutes, 52 secondsapplication but microservices are more about scaling your team. It's more about scaling your human interaction. It's not
1:34:001 hour, 34 minutesreally about scaling your machine's performance. It's about scaling your team's performance. The humans behind the machine because monoliths have a
1:34:091 hour, 34 minutes, 9 secondscouple of problems. If you are working in a large team that is that is the number one prerequisite of having a micros service based architecture if you
1:34:181 hour, 34 minutes, 18 secondsdon't have a large team and when I say large it can be subjective but we are talking about more than 100 or 200
1:34:251 hour, 34 minutes, 25 secondsdevelopers working on the same application that's the point when you start considering a micros service architecture so what are the problems of
1:34:331 hour, 34 minutes, 33 secondsmonoliths one obvious one is the deployment dependency and what do you mean by that let's say we have different different modules in our application. We
1:34:411 hour, 34 minutes, 41 secondshave our payment module. We have our order processing. It's an e-commerce based application that you can imagine.
1:34:471 hour, 34 minutes, 47 secondsWe have our notification based module and the people the engineers who are working on the payments module they
1:34:541 hour, 34 minutes, 54 secondsimplemented some critical change or some important user experience which change and they want to deploy that so that users can start using that. But while
1:35:031 hour, 35 minutes, 3 secondsthey do that there are some changes from our notification team in our main branch. Typically the branch that we deploy in production they have some
1:35:121 hour, 35 minutes, 12 secondschange in the main branch which is not ready yet it's not broken but it is not ready for sending to our users. Now of course you can say that there are
1:35:201 hour, 35 minutes, 20 secondssolutions like feature flags. There are solution like planning your life cycle in a way that you only keep the ready to
1:35:271 hour, 35 minutes, 27 secondsdeploy things in your main branch. But in a very abstract way in a very oversimplified way you can imagine like you have some changes in one module but
1:35:361 hour, 35 minutes, 36 secondssince it is a monolith application and since you have to deploy everything as a single module sometimes you will face difficulties. Again as I said these
1:35:451 hour, 35 minutes, 45 secondsproblems you cannot relate unless you work in a very large team and the communication between different teams it's not as close because typically when
1:35:541 hour, 35 minutes, 54 secondswe work in a startups 10 15 or 30 developers pretty much everybody knows what everybody is working on. The team
1:36:011 hour, 36 minutes, 1 secondworks in a very closely coupled way. So we are able to plan our things our git life cycle our feature flag and
1:36:091 hour, 36 minutes, 9 secondseverything in a way that this particular problem does not happen. If something is on main branch then we can go ahead and deploy it. But if it is a very lasting
1:36:161 hour, 36 minutes, 16 seconds500 developers or thousand developers you will start seeing this problem that when rapid development is happening in one module and another module is not
1:36:241 hour, 36 minutes, 24 secondsready yet this problem will start happening. So that is one the organization based problem. The second one is scaling which is an obvious one.
1:36:321 hour, 36 minutes, 32 secondsTaking the same three modules for example our notification module let's say it is not as resourceheavy we just
1:36:401 hour, 36 minutes, 40 secondsmake some database queries and we just insert some database queries because it is inapp notification and maybe some websocket based operation but our order
1:36:491 hour, 36 minutes, 49 secondsprocessing logic or our payment based logic it requires a lot of resources a lot of CPU resources a lot of memory resources and basically harder resources
1:36:581 hour, 36 minutes, 58 secondsif we get a lot of user traffic or if we are expecting a lot user traffic. If you want to be ready to the point that we
1:37:051 hour, 37 minutes, 5 secondscannot afford any kind of payment related failures or order related failures, then we have to scale our back end applications vertical scaling or
1:37:131 hour, 37 minutes, 13 secondshorizontal scaling. But the problem is when we scale our application, we scale the whole thing. We cannot say that okay since notification does not use as much
1:37:221 hour, 37 minutes, 22 secondsamount of resource, we do not want to scale notification. We only want to scale payments. We cannot do that. We cannot scale independent modules. So
1:37:291 hour, 37 minutes, 29 secondsthat is another use case of microservices. You can since you have already divided services into different maybe code bases or maybe not but
1:37:371 hour, 37 minutes, 37 secondsdifferent deployable units and because of that you can scale different services depending on your expected user traffic or your current user traffic independent
1:37:451 hour, 37 minutes, 45 secondsof other modules. Third thing is text stack. So let's say you have a blog platform something like medium. You are
1:37:541 hour, 37 minutes, 54 secondsan engineer of an platform like medium or hash node or dev all these famous blogging platforms and in your back end
1:38:021 hour, 38 minutes, 2 secondsthere are some parts where you have to deal with markdowns since is a blogging based application and you have to deal
1:38:091 hour, 38 minutes, 9 secondswith markdown based cleaning or maybe some kind of website parsing and all these different stuff and for this you
1:38:161 hour, 38 minutes, 16 secondseither have to go with a NodeJS app or a Python app because in NodeJS and Python
1:38:231 hour, 38 minutes, 23 secondsecosystems there is a choice of thousands and millions of libraries for pretty much all the use cases. So you
1:38:311 hour, 38 minutes, 31 secondsfound out that for a particular operation let's say a markdown based parsing or markdown based rendering application there is a very famous
1:38:391 hour, 38 minutes, 39 secondslibrary. So this part of your module which deals with content or especially a markdown content it absolutely needs a
1:38:461 hour, 38 minutes, 46 secondsNodeJS based environment because it has to use a particular npm package but in a different part in a different part of
1:38:541 hour, 38 minutes, 54 secondsyour same back end let's say you are taking the images that the user uploads and you do some kind of image manipulation or image resizing or any
1:39:021 hour, 39 minutes, 2 secondskind of image related operation and you find that using a programming language like Go or Rust makes this whole image manipulation based operation very fast.
1:39:131 hour, 39 minutes, 13 secondsSince these programming languages are very efficient at CPUbound tasks and if you use something like Python or NodeJS
1:39:211 hour, 39 minutes, 21 secondsfor this, the latency becomes something like 500 millconds. And when you use Go or Rust, it becomes 50 mconds. Though
1:39:281 hour, 39 minutes, 28 secondsobviously the performance benefits are huge. But since for one module you need in the NodeJS ecosystem since you have
1:39:361 hour, 39 minutes, 36 secondsto use an npm package or a Python library and another module where it is CPU bound you need pure raw performance of a systems based programming language.
1:39:461 hour, 39 minutes, 46 secondsNow you face another dilemma that since all your modules are a single deployable unit, you cannot use different programming languages. And if you have
1:39:551 hour, 39 minutes, 55 secondsmicroservices, you can just divide this into a different service which uses NodeJS and this into a different service which use Rust and you deploy this
1:40:031 hour, 40 minutes, 3 secondsseparately and you deploy this separately. That is another advantage.
1:40:061 hour, 40 minutes, 6 secondsSo these are a couple of very obvious advantages of using microser not just for pure machine performance but mostly
1:40:151 hour, 40 minutes, 15 secondsfor organizational performance. Now the question is if microservices have all these performance organizational wins
1:40:221 hour, 40 minutes, 22 secondsthen why don't we use microservices as a default architecture and as we already know every solution comes with its
1:40:291 hour, 40 minutes, 29 secondstrade-offs. So microser also come with a lot of trade-offs, a lot of disadvantages also, a lot of complexities also. The first one is
1:40:371 hour, 40 minutes, 37 secondsnetwork since you have divided your application into different different services. Previously it was just depend
1:40:441 hour, 40 minutes, 44 secondsdifferent modules all of the code work together and was deployed as a single process and now you have divided into
1:40:511 hour, 40 minutes, 51 secondsdifferent service and they have physical distance between them. So previously it was just a pure function call. Now it
1:40:591 hour, 40 minutes, 59 secondshas become a network call. Whether it is a gRPC based network call or an HTTP network call, it can be any of them. But the truth is it is still a network call.
1:41:091 hour, 41 minutes, 9 secondsSo the latency will start showing up depending on how you're organizing your services. And latency is not just the
1:41:161 hour, 41 minutes, 16 secondsonly problem. The moment we talk about networks, there is obviously the question of failures. An HTTP call might
1:41:241 hour, 41 minutes, 24 secondsfail, right? So you have to start worrying about how to handle your failures, how to retry etc. How to configure timeouts. So dealing with
1:41:321 hour, 41 minutes, 32 secondsnetwork is a huge complexity that comes the moment you go for a micros service-based architecture. Second is
1:41:401 hour, 41 minutes, 40 secondsmicroservices are primarily a distributed systemsbased architecture and when you're trying to understand a request let's say you are trying to
1:41:481 hour, 41 minutes, 48 secondsdebug a particular request and you find out at the entry point let's say the request went through your load balancer then it went through your routing layer
1:41:561 hour, 41 minutes, 56 secondsthen it went to your order service then it went to your payment service then it went to your notification service etc etc. So if you want to debug a
1:42:051 hour, 42 minutes, 5 secondsparticular request, you have to check logs of four different services primarily four different services at the same time to understand a simple
1:42:141 hour, 42 minutes, 14 secondsrequest. So debugging becomes a little complex. You have to opt for distributed tracing based tools that we have and you
1:42:211 hour, 42 minutes, 21 secondsalso have to architect your applications in a way that they make it easy for debugging a single request across
1:42:291 hour, 42 minutes, 29 secondsdifferent different services. Then third is data consistency. When we are talking about very complex micros service based
1:42:361 hour, 42 minutes, 36 secondsarchitecture, each service eventually holds an instance of its own database and as we have already talked about when
1:42:441 hour, 42 minutes, 44 secondswe are talking about scaling your database or different different databases number one concern is consistency. How do we make sure that change in one database even though we
1:42:531 hour, 42 minutes, 53 secondshave features like replication etc etc but still there is some amount of replication lag that comes the moment we
1:43:001 hour, 43 minutestalk about different different database instances. So that becomes another problem you have to start worrying about replication lag or data consistency
1:43:081 hour, 43 minutes, 8 secondsacross different different databases and there are other disadvantages of microservices that you can read more about. But the question is when do you
1:43:161 hour, 43 minutes, 16 secondsdecide or how do you decide that microservices are a very good solution for you? As I have already said large teams are one of the mandatory
1:43:251 hour, 43 minutes, 25 secondsrequirements before you even consider a micros service-based architecture because large teams intuitively have very clear boundaries and microser
1:43:341 hour, 43 minutes, 34 secondsarchitecture itself has very clear boundaries so that human organization and this technical organization aligns very well. The second obvious criteria
1:43:421 hour, 43 minutes, 42 secondsis different scaling needs. As we talked about, if one service needs to scale independently, then something like
1:43:491 hour, 43 minutes, 49 secondsmicroservices makes a lot of sense. Then technology, if you need to use different different technology for different different parts of your back end, then
1:43:561 hour, 43 minutes, 56 secondsalso microser make a lot of sense. But all these complexities that we talked about in microservices, they outweigh the advantages. So going for a micros
1:44:051 hour, 44 minutes, 5 secondsservice-based architecture is a very big decision. And unless you have clear answers for all these questions, whether you have a large team or not, whether
Chapter 9: Serverless Computing
1:44:121 hour, 44 minutes, 12 secondsyou have very specific technology requirements across your different different parts of your back end and your deployment velocity, etc., etc.,
1:44:201 hour, 44 minutes, 20 secondsgoing for a microser based architecture is typically not worth it. And the last thing that I want to talk about in the context of performance and scaling is
1:44:301 hour, 44 minutes, 30 secondsserverless which has in modern times become the go-to way of scaling any kind of applications especially backend
1:44:381 hour, 44 minutes, 38 secondsapplications with the advent of platforms like Versel, Netleifi, Cloudflare which have popularized serverless computing to a large extent.
1:44:481 hour, 44 minutes, 48 secondsI have created a different playlist where I talk solely about serverless computing, their origin, how it all
1:44:561 hour, 44 minutes, 56 secondsstarted and how platforms like Versel work, how serverless databases work and everything related to serverless. If you are more curious about how serverless
1:45:041 hour, 45 minutes, 4 secondscomputing works, you can of course give that playlist a watch. But here we are going to talk about the intuition of serverless since we are already talking
1:45:121 hour, 45 minutes, 12 secondsabout scaling and serless is such an important part of that process. Now before we talk about serverless computing we need to understand what
1:45:201 hour, 45 minutes, 20 secondscame before that. So when you run your application a backend application it runs on a server which means some kind
1:45:271 hour, 45 minutes, 27 secondsof VM inless EC2 or whatever cloud you're using it runs on a server which has an operating system like Ubuntu some
1:45:361 hour, 45 minutes, 36 secondskind of Unix distribution. So traditionally what you do you take a VM from a cloud provider which comes with an operating system like Ubuntu. You
1:45:441 hour, 45 minutes, 44 secondsconfigure or you provision your server there. You install whatever software that you need like NX or Docker or containerizing your application.
1:45:531 hour, 45 minutes, 53 secondsWhatever stack that you have for deploying your application. You install all those applications. You configure it so that it can fetch your code or it can
1:46:011 hour, 46 minutes, 1 secondbuild your core or it can run your code etc etc. configure that particular server with your application and you keep managing that server how it works
1:46:101 hour, 46 minutes, 10 secondswhether the configuration breaks or not whether the DNS is working or not and all of that you are responsible for managing your server throughout the
1:46:181 hour, 46 minutes, 18 secondslifetime as long as you are using that server now this whole process this whole model of deploying our application or
1:46:251 hour, 46 minutes, 25 secondsprovisioning our server has been working for decades now you know exactly what you have with a particular VM or a
1:46:321 hour, 46 minutes, 32 secondsparticular machine with two cores of CPU or four cores of CPU or 16 GB of RAM, 32 GB of RAM or 4 GB of RAM and you have 30
1:46:411 hour, 46 minutes, 41 secondsGB of SSD capacity or hard drive whatever you want to call and what network capacity that you have something
1:46:491 hour, 46 minutes, 49 secondslike 1 TB in a month or whatever that your cloud provider is providing you and your application runs on this particular
1:46:561 hour, 46 minutes, 56 secondsmachine with this limit with 4 GB of RAM, two core CPU, 30 GB of hard drive space and one terab terabyte of
1:47:051 hour, 47 minutes, 5 secondsbandwidth per month. You know exactly what you're getting, the exact machine that you are getting and your application starts serving starts
1:47:121 hour, 47 minutes, 12 secondsprocessing requests as they arrive. Now the challenge that arises with this kind of setup or this kind of model is first
1:47:201 hour, 47 minutes, 20 secondsone is capacity planning. What do you mean by capacity planning? It means that you need to decide beforehand before you
1:47:281 hour, 47 minutes, 28 secondseven start serving your users. You need to decide how many servers if you are going for horizontal scaling how many servers that you need and for each
1:47:361 hour, 47 minutes, 36 secondsserver what should be the capacity of the machine how much RAM it should have how much CPU cores it should have and
1:47:431 hour, 47 minutes, 43 secondshow much hard drive capacity that it should have all of this you have to decide beforehand which means that you have to predict your user traffic you
1:47:521 hour, 47 minutes, 52 secondshave to predict your users's behavior before you even deploy your application why because if you provision too little
1:48:001 hour, 48 minuteslet's say you only provision for 4GB of RAM for your server and a huge traffic spike happens because of some kind of
1:48:081 hour, 48 minutes, 8 secondsonline campaign or some kind of blog and your server is not able to process that many requests per second and it starts
1:48:161 hour, 48 minutes, 16 secondscrashing. So either that or your server becomes very unresponsive. Every request takes 3 to 4 seconds to send a response
1:48:241 hour, 48 minutes, 24 secondsback. So your users either they will start experiencing slowness or they will start experiencing a lot of errors, a
1:48:321 hour, 48 minutes, 32 secondslot of error toast messages in their front end and because of that they will start quitting your application. If they
1:48:391 hour, 48 minutes, 39 secondsare new users then you lost a chance for them to become your paid users. But if they are already paid users they might
1:48:461 hour, 48 minutes, 46 secondsbe motivated to quit your platform and start looking for alternatives. The point is you start experiencing losses
1:48:531 hour, 48 minutes, 53 secondseither financial losses or loss in terms of reputation because you could not predict your user traffic or you could
1:49:001 hour, 49 minutesnot plan what kind of traffic that you might receive and you could not plan the capacity of your server according to that. And the other side of that is if
1:49:091 hour, 49 minutes, 9 secondsyou provisioned too much. Let's say you did not want to risk all of this and instead of going for 4 GB RAM, you went
1:49:171 hour, 49 minutes, 17 secondsfor 32GB of RAM and the traffic spike happened and your server got request and it was able to send all the responses
1:49:251 hour, 49 minutes, 25 secondsback. But since you overprovisioned which means you configured a capacity which is much more than what you needed.
1:49:331 hour, 49 minutes, 33 secondsYou only needed 8 GB of RAM which would have done the job perfectly depending on the user traffic. But since you went
1:49:401 hour, 49 minutes, 40 secondsahead and configured 32GB of RAM for your server instance, you had to pay for this machine for as long as it was
1:49:471 hour, 49 minutes, 47 secondsrunning. Let's say you ran it for 1 week. then it cost you around, let's say, $5,000 for running at 32GB RAM of
1:49:541 hour, 49 minutes, 54 secondscapacity. Even though you only used 20% of the capacity, if you had configured 8 GB of RAM, then it would have only cost
1:50:021 hour, 50 minutes, 2 secondsyou around $500. But now it cost you $5,000. Why? Because you could not predict your user traffic. Again, it
1:50:101 hour, 50 minutes, 10 secondsdoes not matter whether you underprovision or you overprovision. In both cases, you suffer some amount of loss because predicting is obviously
1:50:181 hour, 50 minutes, 18 secondsimpossible of your user behavior. There is an obvious solution to this and it has been around for a long time which is autoscaling. Autoscaling. What is
1:50:261 hour, 50 minutes, 26 secondsautoscaling? Autoscaling basically means depending on your CPU usage. Let's say you initially provisioned only two servers of 4 GB RAM each, a lot of users
1:50:351 hour, 50 minutes, 35 secondsstarted coming. So these two servers resource usage will start going up and an autoscaling config will detect that
1:50:431 hour, 50 minutes, 43 secondsthese two servers have already reached 70% of their memory usage. So what it will do it will spin up a new instance.
1:50:501 hour, 50 minutes, 50 secondsNow all these requests will start getting distributed across three servers and the memory usage of each server will come down to 40%. So autoscaling is
1:50:591 hour, 50 minutes, 59 secondsdefinitely a solution for our problem of underprovisioning or overprovisioning but it again comes with a couple of drawbacks or a couple of trade-offs.
1:51:081 hour, 51 minutes, 8 secondsNumber one is time. When we say your autoscaling config or your autoscaling infrastructure, it spins up a new server
1:51:161 hour, 51 minutes, 16 secondsinstance. What it means is it starts provisioning a new server. And what that includes first booting a new operating
1:51:231 hour, 51 minutes, 23 secondssystem. You are most likely using some kind of Linux distribution something like Ubuntu. The first thing that happens when we say we are spinning up a
1:51:321 hour, 51 minutes, 32 secondsnew instance through our autoscaling config is booting up the operating system Ubuntu operating system. Second, configuring your application which means
1:51:411 hour, 51 minutes, 41 secondsbuilding your code or fetching your code and starting your application in a process then exposing that process to the internal network to our load
1:51:491 hour, 51 minutes, 49 secondsbalancer etc etc whatever it takes to configure our application and all of this depending on what operating system that you use, what programming language
1:51:581 hour, 51 minutes, 58 secondsthat you use, the build time and everything. All of this can take somewhere from a few seconds to a few minutes. So if a lot of users start
1:52:071 hour, 52 minutes, 7 secondssending you request in a very small window, let's say in 3 to 4 seconds, your autoscaling infrastructure might
1:52:141 hour, 52 minutes, 14 secondsnot have enough time to scale because of this constraint of how much time it takes to boot up a new server instance.
1:52:221 hour, 52 minutes, 22 secondsSecond, scaling has its limits. Whenever you are configuring your autoscaling infrastructure, there are two fields that you have to set. One is the minimum
1:52:311 hour, 52 minutes, 31 secondsinstance and the second is the maximum instance. If you set maximum too low as we talking about earlier now you're back
1:52:391 hour, 52 minutes, 39 secondsto your underprovisioning problem which means after a certain amount of instance let's say after 10 instances you set in your autoscaling infra that you cannot
1:52:481 hour, 52 minutes, 48 secondsscale beyond 10 instances. So now you're capped at this and if you get even more amount of user traffic then they'll
1:52:561 hour, 52 minutes, 56 secondsstart experiencing the same unresponsiveness and errors. If you set the maximum too high, let's say you set the maximum as thousand in the sense
1:53:031 hour, 53 minutes, 3 secondsthat you don't care how many instances you spin up, but you have to cater to all of your users traffic. If this happens and some kind of attack happens
1:53:131 hour, 53 minutes, 13 secondsor maybe it is a genuine user traffic, let's say some Black Friday sale is happening. Now your user traffic because of your user traffic, your instances
1:53:211 hour, 53 minutes, 21 secondsactually went up till let's say 500 or 600 and because of that you incurred a charge of something like $100,000 in one day. and now you're beyond your budget.
1:53:311 hour, 53 minutes, 31 secondsThat is a completely different problem.
1:53:331 hour, 53 minutes, 33 secondsThird is a very serious problem which is the reactiveness of autoscaling which means that the way autoscaling works is
1:53:411 hour, 53 minutes, 41 secondslet's say you have two instances which we have already talked about and the memory of age is 4 GB RAM. The autoscaling infrastructure will only
1:53:491 hour, 53 minutes, 49 secondsstart spinning up new containers or spinning up new instances of your server when it starts seeing that your memory
1:53:561 hour, 53 minutes, 56 secondshas crossed 70% threshold. Now by the time it starts a new server instance you are already overloaded because it is
1:54:031 hour, 54 minutes, 3 secondsreactive. It is not proactive. It cannot predict the user traffic beforehand. It can only spin up new instances when it
1:54:111 hour, 54 minutes, 11 secondsknows that you are under load. And if that window of time is too less then you cannot say that you will be able to
1:54:191 hour, 54 minutes, 19 secondsscale in time. You might still experience crashes or errors. But even though we have all these limitations of autoscaling, autoscaling is still one of
1:54:271 hour, 54 minutes, 27 secondsthe most standard practice for scaling our applications. But the other problem which is the the always on cost even
1:54:361 hour, 54 minutes, 36 secondswith autoscaling you have a minimum. Now if we are talking in the context of horizontal scaling maybe you have two instance minimum but even if you talk
1:54:451 hour, 54 minutes, 45 secondsabout vertical scaling or you think about in the context of a single machine you still have a minimum which is that machine's configuration let's say this
1:54:531 hour, 54 minutes, 53 secondsmachine has 4 GB of RAM two cores of CPU 30 GB of hard disk this is your minimum it does not matter whether you have a
1:55:001 hour, 55 minutes500 requests per second or you have zero requests per second you are constantly paying for this server for this
1:55:081 hour, 55 minutes, 8 secondsparticular configuration which is your machine's minimum capacity. So if your application is something which receives
1:55:151 hour, 55 minutes, 15 secondsconstant and steady amount of requests a very predictable flow of request then this model definitely makes sense. The
1:55:231 hour, 55 minutes, 23 secondstraditional serverful model the server which is always online even if there is one request it can still cater to it and
1:55:301 hour, 55 minutes, 30 secondsit can still send a response back for that kind of setup. This model makes a lot of sense which is typically most of
1:55:371 hour, 55 minutes, 37 secondsour SAS applications but because of some requirements some kind of setups where this does not make any sense which does
1:55:461 hour, 55 minutes, 46 secondsnot have very predictable amount of user request people have come up with a new model which is called serverless. Now
1:55:531 hour, 55 minutes, 53 secondssimply speaking what serverless means is you do not worry about servers at all.
1:55:591 hour, 55 minutes, 59 secondsIt's not like serverless does not include servers. They definitely include server otherwise there is no amount of processing that can happen. We still
1:56:081 hour, 56 minutes, 8 secondsneed a machine. We still need a VM. We still need some kind of operating system and we still need to configure our application in that operating system so
1:56:151 hour, 56 minutes, 15 secondsthat it can start responding to requests. But the difference between serverless and a traditional architecture is you do not have to worry
1:56:251 hour, 56 minutes, 25 secondsabout the machines itself. You do not have to worry about the operating system. You do not have to worry about whether your server has 4 GB of RAM, 8
1:56:331 hour, 56 minutes, 33 secondsGB of RAM, nothing. And you do not have to worry about configuring your server to work with your operating system or to work with your server. The only thing
1:56:411 hour, 56 minutes, 41 secondsthat you manage, the only thing that you provide is you provide your code or in serverless terminology, we call it
1:56:491 hour, 56 minutes, 49 secondsfunctions. Particular functions which will be triggered based on particular events. These are the two core functionalities. These are the only two
1:56:581 hour, 56 minutes, 58 secondsthings you have to worry about. These are the only two things you have to manage. The way the computing model differs from traditional computing is
1:57:051 hour, 57 minutes, 5 secondslet's say you get a request and there is some kind of front here. You of course do not go to your function execution layer, your serverless layer directly.
1:57:141 hour, 57 minutes, 14 secondsUsually we have what we call as an API gateway here which means that it takes HTTP calls at this point and depending
1:57:231 hour, 57 minutes, 23 secondson what route that we are trying to access it spins up a particular function. So it maps routes to the
1:57:301 hour, 57 minutes, 30 secondsfunctions address since we as developers we only worry about functions and the events. So the events are these routes
1:57:381 hour, 57 minutes, 38 secondsand the functions are the code that we write. So API gateway works as a middleman which takes a particular user request. If we are talking about
1:57:461 hour, 57 minutes, 46 secondstraditional backend based request response cycle comparing with serverless this is how it would work. Then APA gateway lives here it takes an HTTP
1:57:551 hour, 57 minutes, 55 secondsrequest depending on the route it spins up a new function. So what does it mean to spin up a new function or spin up a new uh serverless function is
1:58:031 hour, 58 minutes, 3 secondstraditionally what we were saying we have a server it has some amount of capacity let's say 4 GB of RAM two core
1:58:101 hour, 58 minutes, 10 secondsprocessor 30 GB hard disk etc and it is always ready to cater to any amount of requests whether it is zero request whether it is 500 request it's always
1:58:181 hour, 58 minutes, 18 secondsthere always present always listening for requests and we are paying for this how serverless works we do not worry about the machine's capacity or the
1:58:261 hour, 58 minutes, 26 secondsmachine at all we just Okay, if there is a request for this route, we want to run this particular piece of code. That's all we say. Now the provider, our
1:58:341 hour, 58 minutes, 34 secondsserverless provider, whether it is lambda or cloudflare workers etc etc.
1:58:391 hour, 58 minutes, 39 secondsNow they handle this machine handling part. So when a new request arrives, let's say it is the first time you deploy your server, no machine is
1:58:481 hour, 58 minutes, 48 secondsprovisioned for you. You just push your code and it's just there. But the first time a new request arrives or a new
1:58:551 hour, 58 minutes, 55 secondsevent happens which needs the code running the serverless infrastructure your serverless provider it takes your
1:59:021 hour, 59 minutes, 2 secondscode whatever that you have provided it spins up a new instance this machine now we don't know what machine is this or
1:59:091 hour, 59 minutes, 9 secondshow much capacity it has or whatever any information about the machine just that our code is going to run in some machine and it is going to send a response back
1:59:181 hour, 59 minutes, 18 secondsand this happens only after we get a request and After we send the response back either depending on your configuration of your serverless
1:59:261 hour, 59 minutes, 26 secondsinfrastructure provider it lives for a few seconds let's say 3 5 seconds or 30 seconds or it goes to a pool of connections so that when the next
1:59:351 hour, 59 minutes, 35 secondsrequest comes instead of spinning a new machine an existing machine can cater to that request that is the difference in
1:59:421 hour, 59 minutes, 42 secondsthe computing model. The second difference is the pricing model. In our traditional servers, we always pay for our servers 24/7 cost. As long as our
1:59:511 hour, 59 minutes, 51 secondsserver is running, we pay for that. But in serverless based setup, we only pay for this interaction. The request, the
1:59:591 hour, 59 minutes, 59 secondsmoment our request comes here and our serverless instance spins up, whatever processing that we do here, we only pay
2:00:072 hours, 7 secondsfor that amount of time, the CPU time, the memory time, whatever it is. The moment we send the response back, we are done with this. So our monthly cost is
2:00:162 hours, 16 secondsonly going to be a sum of all these interactions, all the milliseconds that the CPU was actually executing our code.
2:00:242 hours, 24 secondsSo which in turn saves a lot of money because we're not paying for 24/7. Now the question is where is the catch?
2:00:312 hours, 31 secondsSince we already know no solution comes without its own set of trade-offs. So the number one problem the number one issue that we face when it comes to
2:00:412 hours, 41 secondsserverless computing is what we call as cold start times. Since the way serverless works is we do not have any
2:00:482 hours, 48 secondspre-assigned machine. We do not have any machine which is ready to take any request. We only spin up a new machine a physical server. Does not matter the
2:00:572 hours, 57 secondscapacity of the server but we only spin up a new physical instance of a server after getting the first request. And that instance only lives for a few more
2:01:062 hours, 1 minute, 6 secondsseconds until we give it back or we close the instance forever. Because of this nature, this time which it takes to
2:01:132 hours, 1 minute, 13 secondsspin up a new instance, this is what we call as a cold start time. This has always been the number one problem of using serverless technologies. Now there
2:01:222 hours, 1 minute, 22 secondshas been a lot of solutions people are still inventing to get around the cold start problem of serverless. Some of the
2:01:292 hours, 1 minute, 29 secondsfamous ones are keeping a few instances always ready through some kind of automated pings. Right? You automate a
2:01:372 hours, 1 minute, 37 secondscouple of requests from your own infrastructure so that every few seconds you send a request so that an instance comes up to cater to that request so
2:01:472 hours, 1 minute, 47 secondsthat when an actual user request comes there is an instance always ready to serve to that user's request. So this hack exists but you cannot go overboard
2:01:562 hours, 1 minute, 56 secondswith it. Otherwise you'll end up with always having a few instances of your servers ready and you again start paying
2:02:042 hours, 2 minutes, 4 secondsfor them 24/7 which completely defeats the problem of serless again. So that is one solution that we have come up with.
2:02:122 hours, 2 minutes, 12 secondsSecond is another one which is the most efficient one that you can say which is coming up with runtimes with minimum
2:02:202 hours, 2 minutes, 20 secondscold start. Some of the largest reasons of big cold start timing is two reasons.
2:02:252 hours, 2 minutes, 25 secondsOne is booting up a new operating system or a new VM which comes with an operating system. Second is the language
2:02:332 hours, 2 minutes, 33 secondsruntime. Whether it is it can be a Java application or a rust application or go application or a NodeJS application or a Python application whatever your
2:02:422 hours, 2 minutes, 42 secondslanguage is. These are the two primary calls of cold start time. one if it is a traditional VM something like hypervisor
2:02:502 hours, 2 minutes, 50 secondsor VM etc etc then that takes a long time to boot up a new operating system to prevent the OS related the VM related
2:02:592 hours, 2 minutes, 59 secondscold start timing has come up with this new container technology new VM technology a new VM technology which
2:03:072 hours, 3 minutes, 7 secondsworks which is called as KVM technology called firecrackers which is what they use for their lambdas and this has
2:03:152 hours, 3 minutes, 15 secondsbecome the indust industry standard for any kind of serverless based architecture. The second one, the second major one you can say is Cloudflare
2:03:232 hours, 3 minutes, 23 secondsworkers. They are again one of the largest providers of serverless computing. They use V8 isolates. Now V8
2:03:302 hours, 3 minutes, 30 secondsis a JavaScript runtime which you can read more about. But V8 isolates, they provide an isolation level, a VM like
2:03:382 hours, 3 minutes, 38 secondsfunctionality where your code can run which is extremely fast. They claim that it's something like 0 to 1 millconds to boot up a new V8 isolate. So these kinds
2:03:472 hours, 3 minutes, 47 secondsof technology that we keep innovating they help with the cold start timing of operating system related. The second is
2:03:542 hours, 3 minutes, 54 secondslanguage. A language like JavaScript or Python which is an interpreted language which means it does not have any kind of
2:04:022 hours, 4 minutes, 2 secondscompilation step. You just provide the code and the code starts running line by line. there is no pre-ompiled phase and because of that these languages are much
2:04:122 hours, 4 minutes, 12 secondsfaster in a serverless environment compared to a language like Java which has its own compilation JVM and all that
2:04:192 hours, 4 minutes, 19 secondsand same for other system languages which has a compilation phase. So that is another big factor and that is why Cloudflare workers the one of the
2:04:272 hours, 4 minutes, 27 secondslargest providers of serverless computing they use V8 isolates which prevents the OS booting problem and they
2:04:342 hours, 4 minutes, 34 secondsuse JavaScript. So combined with these two they have extremely low cold start time somewhere around 5 millconds you
2:04:412 hours, 4 minutes, 41 secondscan say but again the cold start timings will always be there. We can never beat the traditional serverful compute when
2:04:492 hours, 4 minutes, 49 secondsit comes to cold start because traditional servers are always online always online to cater to our requests.
2:04:562 hours, 4 minutes, 56 secondsBut every time we talk about serverless computing the cold start problem will always be there because of the nature of how serverless computing works. Now
2:05:042 hours, 5 minutes, 4 secondssecond problem first was the cold start timing. Second was limits. Most of these serverless providers levelless lambda they have some amount of limit. For
2:05:132 hours, 5 minutes, 13 secondsexample the list lambda functions they can run for at least like 15 minutes. So if you have a long running HTTP call something which takes a long amount of
2:05:212 hours, 5 minutes, 21 secondstime like 30 minutes then this will fail halfway right. So most of the serverless computing environments they have certain
2:05:282 hours, 5 minutes, 28 secondsamount of limits on how long they can keep the request alive. Third is statelessness. Now this is a big problem
2:05:352 hours, 5 minutes, 35 secondswhich we discuss in depth in the serverless based video. But in short most of our setup in a traditional
2:05:442 hours, 5 minutes, 44 secondsserver it is based on the premise that our server is stateful which means that to interact with the database we
2:05:522 hours, 5 minutes, 52 secondsestablish TCP connections which is a active connection that we hold with our database. Same way if we have some kind
2:06:002 hours, 6 minutesof websocket based connection that we established with our browsers.
2:06:042 hours, 6 minutes, 4 secondsSimilarly, we have a lot of stateful behaviors associated with our traditional servers. But the moment we are talking about serverless which
2:06:112 hours, 6 minutes, 11 secondsbecause of their execution limits, they can only be alive for a few seconds or they cannot hold any data inside the
2:06:182 hours, 6 minutes, 18 secondsoperating system because every few seconds we are replacing the machines.
2:06:232 hours, 6 minutes, 23 secondsWe are running the same code but the machines in which the code is running they keep getting replaced depending on the user traffic and because of all
2:06:312 hours, 6 minutes, 31 secondsthese behaviors our architecture when it comes to serless is primarily stateless.
2:06:372 hours, 6 minutes, 37 secondsSo all these behaviors of statefulness the TCP connections the websocket connections all of these have to be reimagined on how they work the moment
2:06:462 hours, 6 minutes, 46 secondsyou go and start using a serverless based architecture in your back end. So with all this when should you start
2:06:532 hours, 6 minutes, 53 secondsusing or when should you start migrating to a serverless architecture. Now it is easy to say when should you not use a
2:07:002 hours, 7 minutesserverless architecture which is latency sensitive applications. Latency plays a huge role something like any kind of userfacing sensitive application like
2:07:092 hours, 7 minutes, 9 secondsbanking application or payment based applications where latency you cannot afford any amount of latency. Then serverless does not make a lot of sense.
2:07:172 hours, 7 minutes, 17 secondsThen comes the long running procedures.
2:07:192 hours, 7 minutes, 19 secondsIf you have HTTP calls or websocket connections on somewhere then serverless does not make a lot of sense or applications which require a lot of
2:07:282 hours, 7 minutes, 28 secondsdatabase connections then also you'll have to figure out a lot of missing components you have to opt for a serverless database if you make your
2:07:372 hours, 7 minutes, 37 secondsbackend serverless first. So some of the ideal use cases of serverless that we typically use is very specific
2:07:452 hours, 7 minutes, 45 secondsoperations in our workflow. One famous one is video processing or image processing or image resizing as it is
2:07:522 hours, 7 minutes, 52 secondssince these are tasks or jobs in our application which is not very regular unless it is your application purely
2:07:592 hours, 7 minutes, 59 secondsdoes video processing it is not very regular. So in a typical serverlessbased architecture we can just instead of running our heavy infrastructure heavy
2:08:082 hours, 8 minutes, 8 secondsinfrastructure which handles the video processing the image processing etc instead of paying for that 24/7 we just keep a serverless instance and depending
2:08:162 hours, 8 minutes, 16 secondson when we get a request to process a new video or process a new image we can spin up a new serverless instance and finish the task and return a response.
2:08:252 hours, 8 minutes, 25 secondsSo that is a very good use case for serless or any kind of event based operations for example a new message
2:08:322 hours, 8 minutes, 32 secondsappeared in cues or any kind of file upload that I just mentioned or something like a database changes. So if
2:08:402 hours, 8 minutes, 40 secondsyou are thinking in the context of event triggering some kind of pipeline or event triggering some kind of operation there also serverless makes a lot of
2:08:482 hours, 8 minutes, 48 secondssense. Currently the industry is somewhat overhyped when it comes to serverless. It is definitely a powerful tool for very specific use cases but in
2:08:582 hours, 8 minutes, 58 secondsmy opinion not a universal replacement for servers but understanding where it fits why we have come up with it how it
2:09:062 hours, 9 minutes, 6 secondsworks and when should you use it definitely is a very good tool in your arsenal whenever you are thinking in the context of scaling and performance. So
2:09:152 hours, 9 minutes, 15 secondswe have covered a lot of topics in both of these videos about scaling and performance from the fundamentals of
2:09:232 hours, 9 minutes, 23 secondslatency and throughput through database optimization and caching and vertical scaling horizontal scaling distributed
2:09:302 hours, 9 minutes, 30 secondssystems and infrastructure components that come into play like API gateways load balancers and organization practices when it comes to microservices
2:09:392 hours, 9 minutes, 39 secondsetc etc. So let let me summarize it. Let me give you a couple of thumb rules, a couple of mental models that you can take away from all this information.
2:09:492 hours, 9 minutes, 49 secondsFirst one is always start with a problem. All these things, all these techniques, all these topics that we
2:09:572 hours, 9 minutes, 57 secondsdiscussed in these videos, they are primarily solutions. So even though we came from a context of what problem they
2:10:042 hours, 10 minutes, 4 secondssolve, but still the discussions were about solutions. So before you start reaching for solutions, you should
2:10:122 hours, 10 minutes, 12 secondsunderstand where you stand with your problem. Whether your system is actually slow or not and how slow is that you
2:10:192 hours, 10 minutes, 19 secondshave to actually measure your system using practices like observability, using traces, metrices, logs and
2:10:272 hours, 10 minutes, 27 secondsperformance testing, load etc. So measuring is a very big part which answers your question where exactly your system is slow. Which component is
2:10:352 hours, 10 minutes, 35 secondsexactly slow in your whole system? What exactly is your bottleneck? Unless you know the answers to these and you know
2:10:432 hours, 10 minutes, 43 secondsthe specific answer to this, you have to know that if your database is the bottleneck, then it is the bottleneck because of the absence of this
Chapter 10: Key Takeaways & Mental Models
2:10:512 hours, 10 minutes, 51 secondsparticular index. It is the bottleneck because of the absence of sharding.
2:10:552 hours, 10 minutes, 55 secondsUnless you know the specific answers all these solutions that we talked about you should not opt for them because when we do that that's what we call as premature
2:11:042 hours, 11 minutes, 4 secondsoptimization which is not something I would advise so always measure first measure everything then profile trace
2:11:122 hours, 11 minutes, 12 secondsyour requests there are tools that you can configure like Prometheus Graphana to trace every single request to find out where your bottlenecks are or you
2:11:212 hours, 11 minutes, 21 secondscan go with some paid service or some managed tool something like New Relic which makes measuring your system a lot
2:11:282 hours, 11 minutes, 28 secondseasier. And after doing all this, understand where actually the time goes before trying to make your system faster
2:11:362 hours, 11 minutes, 36 secondsbecause the worst thing that you can do while solving your performance related problems is solving the wrong problem or
2:11:442 hours, 11 minutes, 44 secondsfixing the wrong bottleneck because it gives you the impression that you have fixed your problem which in turn becomes
2:11:512 hours, 11 minutes, 51 secondsa much larger problem along the way. So if you want to take something from both of these videos, this advice, measure
2:11:592 hours, 11 minutes, 59 secondsevery single interaction of your system using tools like New Relic or if you want to go to the custom solution something like Prometheus Graphana only
2:12:072 hours, 12 minutes, 7 secondsafter you have measured every single component of your system only after you know all the numbers. What is your average latency? What is your average
2:12:152 hours, 12 minutes, 15 secondsamount of errors and everything once you have all the numbers in front of you then only go for solutions only after that go for caching go for aggressive
2:12:242 hours, 12 minutes, 24 secondsindexing and whatever all the solutions that we discuss in this video. Second always prefer simple solutions. What do
2:12:312 hours, 12 minutes, 31 secondswe mean by simple solutions? One example that we discussed just before this was the microser architecture. Now microser
2:12:392 hours, 12 minutes, 39 secondsarchitecture is one of those things which do have a lot of benefits but the complexities that they come with. It is
2:12:462 hours, 12 minutes, 46 secondsusually not worth switching and microservices are not what we call as a simple solution. It can get very
2:12:542 hours, 12 minutes, 54 secondscomplicated unless you have experience dealing with and handling microservices.
2:12:592 hours, 12 minutes, 59 secondsSo that is one example. Same way while we are discussing horizontal scaling dealing with something like Kubernetes
2:13:062 hours, 13 minutes, 6 secondsif you are interacting with your infra part dealing with Kubernetes is again what we will not consider as a simple
2:13:132 hours, 13 minutes, 13 secondssolution. So unless you have no choices left and unless you know you definitely need this particular tool then only go
2:13:202 hours, 13 minutes, 20 secondsfor these complicated solutions otherwise always try to stick to simple solution because they are easy to understand they are easy to debug and
2:13:282 hours, 13 minutes, 28 secondsthey are easy to operate. So starting with a large server with a large vertical scaling based solution is always simpler than going with like from
2:13:372 hours, 13 minutes, 37 secondsday one of development going with a horizontal scaling based architecture.
2:13:402 hours, 13 minutes, 40 secondsRight? Same way indexing your database queries. Implementing proper indices for your database query is a much simpler
2:13:482 hours, 13 minutes, 48 secondssolution than placing a radius cache in front all of your database queries. And a monolith is always simpler than going
2:13:552 hours, 13 minutes, 55 secondswith a micros servicebased architecture because complexity has costs. It always has costs. Every component that you add
2:14:032 hours, 14 minutes, 3 secondsto a system is another component that can fail is another component that you have to monitor. Is another component that you have to understand and operate.
2:14:122 hours, 14 minutes, 12 secondsSo only accept complexity when simplicity is genuinely insufficient.
2:14:162 hours, 14 minutes, 16 secondsYou have no other choices. Of course, this does not mean that you always choose the simplest possible approach.
2:14:232 hours, 14 minutes, 23 secondsSometimes complexity is necessary, but you have to understand the fact that complexity is a cost and it requires
2:14:312 hours, 14 minutes, 31 secondsenough amount of justification before you start implementing it. Third, scale for the problems you have. What do you
2:14:402 hours, 14 minutes, 40 secondsmean by this? You do not need to build for a million users on your first day of development. you probably will not ever
2:14:482 hours, 14 minutes, 48 secondsreach a million users. Most platforms do not make it. So build for the scale that you currently have with some headroom
2:14:562 hours, 14 minutes, 56 secondsfor growth, keeping some amount of buffer, reasonable buffer. And as you grow, you will learn where your bottlenecks are. As long as you have
2:15:052 hours, 15 minutes, 5 secondsproperly implemented your observability, which means your logs, metrics, and traces. Your specific application has its own set of specific characteristics.
2:15:162 hours, 15 minutes, 16 secondsSo generic advice from internet from from engineering blogs that are from big companies Netflix or Facebook or Google
2:15:262 hours, 15 minutes, 26 secondsthey might not apply to your specific situation. So learning from measuring your system is much more valuable and a
2:15:342 hours, 15 minutes, 34 secondsmuch more solid approach as compared to taking some performance engineering blog from a big company and start
2:15:412 hours, 15 minutes, 41 secondsimplementing their solution for your systems. Which brings me to the fourth problem and measure. Now I cannot stress
2:15:482 hours, 15 minutes, 48 secondsthis enough. Observability is one of those components in your backend systems that you should have from day one. So in
2:15:562 hours, 15 minutes, 56 secondsthe first point as I said that always go for the simplest solution. So this is one of those cases where you have to
2:16:032 hours, 16 minutes, 3 secondsmake an exception. Now you might think that on your day one going for simple logs and ignoring metrics and traces are
2:16:132 hours, 16 minutes, 13 secondsa good way until you reach like 50,000 users or one lakh users. But from my experience, measuring your systems, which means implementing proper
2:16:222 hours, 16 minutes, 22 secondsproduction grade observability from day one always pays off. You never have to face random errors. You never have to
2:16:292 hours, 16 minutes, 29 secondsface random crashes in your system. You never have to guess where your system's bottleneck is. Everything is in front of
2:16:372 hours, 16 minutes, 37 secondsyour face all the time. And as your system grows, you have enough headroom.
2:16:412 hours, 16 minutes, 41 secondsYou get enough headsups that you can scale. You can make changes to your system. You can make changes to your infra before they cause any kind of
2:16:502 hours, 16 minutes, 50 secondsproblems because you measure every single thing. So this is very important.
2:16:552 hours, 16 minutes, 55 secondsNow the last thing is mindset. Similarly as we talked about in the security video, security is a mindset. You have to constantly learn about new threats.
2:17:032 hours, 17 minutes, 3 secondsYou have to constantly learn about new ways to secure our application. Same way performance optimization and scaling is
2:17:102 hours, 17 minutes, 10 secondsan ongoing learning phase. It is a mindset and it comes from experience.
2:17:162 hours, 17 minutes, 16 secondsYou will build your systems and you will watch your systems struggle and you will optimize and see what helps and what
2:17:232 hours, 17 minutes, 23 secondsdoes not help. And over the time after a lot of trial and errors you can say that your system can scale. Your system has
2:17:312 hours, 17 minutes, 31 secondsall the performance tweaks all the performance related changes all the scaling needs so that it can cater to
2:17:382 hours, 17 minutes, 38 secondsany amount of user traffic. At least the kind of user traffic your application gets, not the generic number based user
2:17:462 hours, 17 minutes, 46 secondstraffic. And a single tutorial cannot teach you all that. Your job as a backend engineer is not to predict all
2:17:532 hours, 17 minutes, 53 secondskinds of problems that can happen, but to build systems that handle problems when they do happen in a graceful manner
2:18:012 hours, 18 minutes, 1 secondand to develop skills so that you can measure these things and so that you can diagnose these problems and you can
2:18:082 hours, 18 minutes, 8 secondsresolve them quickly when they do

Sync to video time
```
