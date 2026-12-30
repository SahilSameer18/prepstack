# Video 21 (source 21.1) — Backend Scaling and Performance Engineering: Part-1

- Creator: Sriniously.
- Playlist entry/source label: 21 / 21.1.
- Video ID: `z7kt_p44rjs` (owner-supplied link).
- Canonical source: https://www.youtube.com/watch?v=z7kt_p44rjs
- Supplied source: https://www.youtube.com/watch?v=z7kt_p44rjs&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=21
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 1:47:31 (owner-supplied playlist metadata).
- Provenance: transcript copied from the owner's attached `Pasted text.txt` (attachment `11dead90-287d-408b-8346-c4ec27a7624e`), including 15 chapter labels and timestamps. Topic summary and timestamp index supplied separately in chat.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Owner-supplied topic summary

- Latency & Percentiles (P50, P90, P99)
- Throughput & Utilization
- Finding & Fixing Bottlenecks
- Database Performance (N+1, Indexes, Connection Pooling)
- Caching Strategies & Patterns
- Vertical vs Horizontal Scaling

## Owner-supplied timestamp index

Links below retain the supplied video, playlist position and seek time; incidental tracking parameters are omitted. Timestamp accuracy has not been independently checked.

- [0:00](https://www.youtube.com/watch?v=z7kt_p44rjs&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=21) — Introduction
- [1:50](https://www.youtube.com/watch?v=z7kt_p44rjs&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=21&t=110s) — What is Latency?
- [5:25](https://www.youtube.com/watch?v=z7kt_p44rjs&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=21&t=325s) — Why Averages Are Misleading
- [8:00](https://www.youtube.com/watch?v=z7kt_p44rjs&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=21&t=480s) — Percentiles: P50, P90, P99
- [14:50](https://www.youtube.com/watch?v=z7kt_p44rjs&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=21&t=890s) — Throughput Explained
- [17:55](https://www.youtube.com/watch?v=z7kt_p44rjs&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=21&t=1075s) — Utilization & The Latency Curve
- [28:55](https://www.youtube.com/watch?v=z7kt_p44rjs&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=21&t=1735s) — Finding Bottlenecks: Measure, Don't Guess
- [36:40](https://www.youtube.com/watch?v=z7kt_p44rjs&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=21&t=2200s) — Profiling & Distributed Tracing
- [42:55](https://www.youtube.com/watch?v=z7kt_p44rjs&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=21&t=2575s) — The N+1 Query Problem
- [53:55](https://www.youtube.com/watch?v=z7kt_p44rjs&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=21&t=3235s) — Database Indexes Deep Dive
- [1:07:20](https://www.youtube.com/watch?v=z7kt_p44rjs&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=21&t=4040s) — Connection Pooling (Internal vs External)
- [1:17:35](https://www.youtube.com/watch?v=z7kt_p44rjs&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=21&t=4655s) — Caching Strategies & Invalidation
- [1:31:00](https://www.youtube.com/watch?v=z7kt_p44rjs&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=21&t=5460s) — Cache Hit Ratio
- [1:33:40](https://www.youtube.com/watch?v=z7kt_p44rjs&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=21&t=5620s) — Vertical Scaling (Scaling Up)
- [1:40:00](https://www.youtube.com/watch?v=z7kt_p44rjs&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=21&t=6000s) — Horizontal Scaling (Scaling Out)

## Supplied transcript

```text
Chapter 1: Introduction
0:000 secondsScaling and performance, two very widely used buzzwords and at the same time
0:077 secondsequally important concepts when we are talking about systems, backends and infrastructure and this is also a topic
0:1616 secondswhich expands into a lot of territories and a lot of domains. uh scaling and performance has a very different
0:2424 secondsdefinition when we are talking about browser systems or front ends and it has a very different meaning when we are
0:3232 secondsdiscussing about infrastructure. uh but in this video of course we are going to cope it down to the concepts and the
0:4242 secondsthings that are relevant in the context of backend engineering and we will start from the very beginning from the primary
0:5151 secondsquestion of what even we mean when we talk about performance and we will build up from there layer by layer and we'll
1:001 minutedevelop an intuition for how systems behave for how systems behave under load where bottlenecks actually hide and how
1:091 minute, 9 secondsto think clearly when everything seems to be falling apart when your system is actually under load and I'm hoping by
1:161 minute, 16 secondsthe end of this video you will not just learn about a few techniques about a few
1:241 minute, 24 secondsscaling techniques you will understand how to think about scaling and performance in a way does not matter
1:321 minute, 32 secondswhether we are talking out backends or any other systems otherwise but your knowledge should be applicable
1:401 minute, 40 secondsuniversally in any system that you will encounter in your future. So with that let's start our discussion about
1:481 minute, 48 secondsperformance performance. So let's ask a question first. What do we actually mean
Chapter 2: What is Latency?
1:551 minute, 55 secondswhen we say a system is fast? And by talking in the context of our modern
2:022 minutes, 2 secondssystems, modern websites or modern web apps, we can consider a system to be fast. When let's say we have a website
2:112 minutes, 11 secondsor our web app and a user comes to our web app and they do some kind of interactivity. Let's say they click a
2:192 minutes, 19 secondsbutton on our web app and the moment they click a button a series of events
2:262 minutes, 26 secondsstart executing the browser that they are interacting with let's say in this case it is a Chrome browser the browser
2:332 minutes, 33 secondssends a request across the internet to our server the server which caters to this particular front end or this
2:412 minutes, 41 secondsparticular web app and our server receives that request let's say is our server And this is somewhere here,
2:492 minutes, 49 secondsright? This request comes to our server and our server receives this particular request. It processes it and maybe if
2:582 minutes, 58 secondsneeded, it most likely interacts with our database, right? To either store some information or fetch some
3:053 minutes, 5 secondsinformation about the user or something that the user needs any kind of interaction with the database. And if
3:123 minutes, 12 secondsneeded, it might also call some other API. Let's say it needs to send an email. So it needs to call the API of a
3:203 minutes, 20 secondsservice called recent. Send an email to a user and after doing all this has to eventually send a response. Let's scroll
3:283 minutes, 28 secondsdown a little bit. After doing all this has to send a response and typically it's a JSON response and that response
3:363 minutes, 36 secondsagain travels back over the internet for the internet and back to your browser.
3:413 minutes, 41 secondsThen your browser takes that JSON response and by doing some kind of JSON parsing or any kind of JavaScript processing it shows it on the screen.
3:513 minutes, 51 secondsLet's say it renders a couple of cards.
3:543 minutes, 54 secondsNow there is some amount of time passed between the user clicking the button and the cards finally showing up on the
4:024 minutes, 2 secondsscreen. this whole interaction and the total time that it took for the user to click the button to finally the rendering of elements on the screen.
4:134 minutes, 13 secondsThis whole thing that we can call as latency, right? There's an first concept that we are going to introduce and
4:214 minutes, 21 secondslatency is one of the most fundamental concept when we are talking about performance and when we are talking
4:294 minutes, 29 secondsabout performance metrics metric in the sense how to measure performance there should be some kind of measurable unit
4:364 minutes, 36 secondswhere we can define performance mathematically or in some kind of numbers instead of just talking about
4:444 minutes, 44 secondsfigurative stuff like fast and all. So latency is an important concept to measure our performance and latency is
4:514 minutes, 51 secondsactually the the the the phenomenon that users feel in a sense when someone says
4:584 minutes, 58 secondsthat your application is slow. They are talking about latency just so you know and it does not matter whether they know
5:065 minutes, 6 secondsthe word latency or not but they are talking about latency when someone says your app is fast or app is slow. But the
5:135 minutes, 13 secondsnext thing that we should understand is latency is not a single number. It is not as straightforward as saying
5:225 minutes, 22 secondssomething like 500 milliseconds. It is not as simple as that. The latency it varies from request to request. One
Chapter 3: Why Averages Are Misleading
5:305 minutes, 30 secondsrequest might complete in let's say 50 seconds or no not 50 seconds 50 milliseconds. Another request might take
5:385 minutes, 38 secondslet's say something around 200 millconds. And why is there a difference between the two? Because when we are talking about real world, real world in
5:465 minutes, 46 secondsthe sense when requests traveling through internet, nothing is as predictable as they are when you are
5:545 minutes, 54 secondstalking on whiteboards where everything is measurable, where everything is predictable. It's never as simple as that. Maybe for this particular request,
6:026 minutes, 2 secondsit was able to hit some kind of cache either some kind of CDN. CDN we'll talk about what are CDNs or some kind of
6:096 minutes, 9 secondsin-memory cache like radius right it was able to get a hit which means the result of this particular request was already
6:176 minutes, 17 secondspresent in a storage in some kind of persistent storage which is much faster than trying to fetch the result from a
6:266 minutes, 26 secondstraditional storage like database and a storage which is much farther from the user's location and this one had to
6:346 minutes, 34 secondstravel all the way back to our server and it had to do a database query. That's why it took around 200 millconds.
6:406 minutes, 40 secondsOr maybe this is not the case. The cache is not the case. This request maybe the reason was this request, the one which
6:476 minutes, 47 secondstook 50 mconds, it was able to get to our server when our server was idle.
6:526 minutes, 52 secondsWhen our server was not really doing anything and when this request hit our server, it was already concurrently
6:596 minutes, 59 secondsprocessing like 50 other requests at the same time. That's why this request took 200 millconds, right? It can be any of
7:077 minutes, 7 secondsthese reasons since we are talking about real world traffic. So if we try to do something, let's say if we try to take
7:167 minutes, 16 secondsthe average latency of all these requests, let's say in this example, the first one was 50 and the second one was
7:237 minutes, 23 seconds200 and the average would be something like 125 milliseconds. If you think about it, does this particular number,
7:317 minutes, 31 secondsthe average latency of the requests which is going to our server, does this number say anything meaningful to you?
7:397 minutes, 39 secondsNow, averages are a very useful number, a very useful statistics, when we are
7:467 minutes, 46 secondstalking about understanding systems in other context. But when we are talking about performance in particular,
7:547 minutes, 54 secondsaverages can be very misleading and they are in my opinion pretty much useless when we are talking about performance
Chapter 4: Percentiles: P50, P90, P99
8:028 minutes, 2 secondsbecause the variations are very important in this particular context. So average is not that useful in expressing the variations of the request latencies.
8:148 minutes, 14 secondsSo let's consider a scenario. Let's say you measured over a thousand requests and the average latency that you got out of them was around 100 milliseconds.
8:258 minutes, 25 secondsOkay. But in this particular number in 100 milliseconds that the average latency number that you are able to
8:328 minutes, 32 secondscalculate there is a very misleading outlier here because 99% of the request they were able to complete under 50
8:408 minutes, 40 secondsmconds while the other 1% it took around 5 seconds. And this 1% this percentage
8:498 minutes, 49 secondsof users they describe they represent real users in your system that are having terrible user experience in your
8:578 minutes, 57 secondsweb app. If you take the same math and scale it up what happens? Let's say your back end was able to serve 1 million
9:079 minutes, 7 secondsrequests per day. Per day. Out of those 1 million requests, 10,000 10,000 requests, they had to wait for 5
9:169 minutes, 16 secondsseconds. Which means that after clicking the button or after landing on your screen, the user had to wait 5 seconds
9:249 minutes, 24 secondsor they had to see the loader for 5 seconds before any kind of data showed up on their screen. Now, if you take this math and calculate the average, the
9:339 minutes, 33 secondsaverage will tell you that your system is performing very good. you have a few hundred milliseconds of latency but you will never understand the frustration.
9:429 minutes, 42 secondsYou'll never get to realize your systems limits when it comes to the 1% of users
9:499 minutes, 49 secondswho are having a very big a very alarming amount of latency in their systems. And this is the exact reason
9:579 minutes, 57 secondswhen we are talking about performance instead of talking about averages what we actually talk about is percentiles.
10:0610 minutes, 6 secondsAnd this is something that I have mentioned in my previous videos which is before understanding the mechanics the
10:1310 minutes, 13 secondshidden mechanics of a system before understanding how a particular concept works how to build that and everything
10:2110 minutes, 21 secondsyou have to understand the lingo of it or the jarens of it so that you understand different opinions in that
10:2910 minutes, 29 secondsecosystem different opinions that are spread across a spectrum. uh that is the same reason since we are talking about performance you have to understand all
10:3810 minutes, 38 secondsthe lingo all the jarens that are used when people are talking about measuring performance when they are talking about scaling and that's why percentile is a
10:4810 minutes, 48 secondsvery important terminology here so now talking about percentile the 50th percentile or also known as P50 when
10:5710 minutes, 57 secondspeople say the term P50 what they mean is if your P50 latency is something like
11:0411 minutes, 4 seconds400 milliseconds. It means that 50% of your users experience 400 milliseconds
11:1011 minutes, 10 secondsof latency. Same way the 90th percentile also called as P90. It means that 10%
11:1811 minutes, 18 secondslet's say if your P90 is around 900 millconds. It says that 10% of your
11:2511 minutes, 25 secondsusers experience 900 milliseconds of latency. The same way another important term is P99. Let's say if your P99 is 2
11:3411 minutes, 34 secondsseconds, it means that 1% of your users experience the latency of 2 seconds. In other words also when we say P99
11:4311 minutes, 43 secondslatency, it means 99% of your users get a latency which is less than 2 seconds.
11:5011 minutes, 50 secondsWhich means it is for them the system is faster as compared to the other 1% of the users. But of course as compared to
11:5711 minutes, 57 secondsthat definition it is much more intuitive to think in terms of if we are talking about P99 latency it means that
12:0512 minutes, 5 secondsif you minus that number from 100 which is 1%. So 1% of your users experience 2 seconds of latency. Same way for P90 if
12:1412 minutes, 14 secondsyou minus 90 from 100 which is 10. So 10% of your users experience 900 millconds of latency. These three numbers are very important. Every time
12:2312 minutes, 23 secondsyou are discussing latency, every time you are discussing performance, optimization, scaling, all these things, these numbers will keep coming up P50,
12:3212 minutes, 32 secondsP90 and P99. So if we represent this as a graph something like this, right? It's
12:3912 minutes, 39 secondsnot a very good drawing, but let's say this is your P9, this is somewhere around P90, this is
12:4812 minutes, 48 secondssomewhere around P50 and so on. So this experience the maximum amount of latency this a little bit less and this a little
12:5712 minutes, 57 secondsbit le and other users experience a very less amount of latency. So in practice mostly backend engineers they focus
13:0513 minutes, 5 secondsheavily on P99 and P95 latencies and the reason for that is not just caring about
13:1513 minutes, 15 secondsunhappy users. That is of course the case. But the requests that end up here, the requests that end up having the
13:2313 minutes, 23 secondsmaximum amount of latency, that's where our most complex business logic is or that's where our most complex database
13:3113 minutes, 31 secondsqueries are and that's where our most complex service synchronization logic is. For example, calling external
13:3813 minutes, 38 secondsservices, calling services, sending emails, waiting for web hook calls, etc., etc. So all these complex
13:4513 minutes, 45 secondsoperations are most probably happening in the workflows of these latency charts
13:5213 minutes, 52 secondsis P99 and P95. And [snorts] because of that the users experiencing the P99 or
13:5813 minutes, 58 secondsP95 latencies, they mostly represent our most valuable customers. The customers that are paying us a lot and the
14:0714 minutes, 7 secondscustomers whose workflows should matter us more. For example, a user who is making a payment, a user who is making a
14:1514 minutes, 15 secondspurchase on your platform, that will generate more complex database queries that will generate more complex business logic as compared to a user who just
14:2414 minutes, 24 secondsbrowsing through your platform. That is why caring about P99 and P95 latency is important. Okay. Now, that's all about
14:3314 minutes, 33 secondslatency that you should be aware of. We still not have learned anything new, learned any new scaling technique or
14:4014 minutes, 40 secondsanything but eventually you'll be more and more comfortable with the language of performance with the all the technical jargon of performance and
14:4814 minutes, 48 secondsscaling. Another metric that we often talk about when we talk about scaling is throughput. Now latency tells us how
Chapter 5: Throughput Explained
14:5714 minutes, 57 secondslong an individual request takes from origin to getting the response. But
15:0415 minutes, 4 secondsthroughput tells us how many requests our system can handle in a given time period. And this is typically measured
15:1215 minutes, 12 secondswith something like requests per second or requests per minute, right? The throughput of our system. That's what we
15:1915 minutes, 19 secondscall it. And the reason this is an important metric and the reason that we are talking about this is for your system you can have a very impressive
15:2915 minutes, 29 secondsamount of latency. For example, when handling 10 requests per second, your latency might be very less, something
15:3715 minutes, 37 secondslike 150 mconds or something. But the moment the request numbers per second go up, something like,000 requests per
15:4515 minutes, 45 secondssecond, your latency suddenly increases to 2 seconds from 150 milliseconds to 2 seconds. Right? And that is the reason
15:5215 minutes, 52 secondsunderstanding throughput with latency is also as important. It helps you answer very practical very real world
16:0016 minutesquestions. questions like can our system let's say your system is a e-commerce platform or you handle some kind of
16:0816 minutes, 8 secondslearning management system or you sell courses whatever system that you have and you want to answer the question that
16:1516 minutes, 15 secondscan our system handle the traffic the traffic search or the traffic spike of black Friday which happens very certain
16:2516 minutes, 25 secondsright one big day just your traffic spikes to hundreds thousands and millions of requests So understanding
16:3216 minutes, 32 secondsthroughput with latency is very important so that you can answer questions like can our system handle the black Friday rush. Similarly if our
16:4116 minutes, 41 secondssystems can survive the load if we suddenly started a email campaign we started an email campaign or if we got
16:5016 minutes, 50 secondsfeatured in a podcast or we got featured in a very popular website or a blog. How many concurrent users can we support?
16:5916 minutes, 59 secondsHow many requests per second can we support before we'll start needing more resources? All the answers of all these
17:0717 minutes, 7 secondsquestions can be answered only when you understand throughput with latency. So one thing is obviously clear latency and
17:1517 minutes, 15 secondsthroughput are connected to each other but not in a way that makes intuitive sense to us because as throughput
17:2417 minutes, 24 secondsincreases as the amount of throughput increases the amount of latency also starts increasing. It starts happening
17:3217 minutes, 32 secondsvery slowly at first but after a point it starts increasing dramatically like this right and this particular
17:4017 minutes, 40 secondsrelationship between throughput and latency. This is a very interesting concept in performance engineering and
17:4717 minutes, 47 secondsof course we'll talk about this more in the next sections of this video. Now let us jump into more intuitive concepts
17:5417 minutes, 54 secondsabout performance and scaling. So let's talk about a ice cream shop. Right?
Chapter 6: Utilization & The Latency Curve
18:0118 minutes, 1 secondThere is an ice cream shop and there is someone at the shop wearing a cap and
18:0718 minutes, 7 secondshe's giving out ice creams. Right? So it is a Sunday evening and you go to this
18:1418 minutes, 14 secondsparticular ice cream shop and when you walk into the shop the shop is completely empty and you go to the
18:2118 minutes, 21 secondscounter, you ask for an ice cream, you pay the bill and you instantly get an ice cream. this ice cream gets transferred to you and since you got the ice cream you are very happy very happy.
18:3118 minutes, 31 secondsAnyway, the point of this example was you made a request and since there was no one at the shop, your request was
18:3918 minutes, 39 secondsresponded instantly. So this is the situation of low utilization with low latency. Low utilization because the
18:4618 minutes, 46 secondsshop was empty. The worker, the owner, whoever was giving out the ice cream, they were not really working very hard.
18:5418 minutes, 54 secondsSo low utilization of resources and also low latency because you got your request served instantly. So this situation was
19:0319 minutes, 3 secondsvery low latency. Now let's imagine it is Tuesday lunchtime and you go into the
19:0919 minutes, 9 secondssame shop. There is the worker hat giving out ice creams. But this time you are not alone here. This time there is a
19:1819 minutes, 18 secondshuge rush. Since it is a weekday, everyone wants to have an ice cream.
19:2119 minutes, 21 secondsThere is a huge rush and you are somewhere in the line. This one in the blue with a grumpy face. This is you. By the way, you are standing here and
19:2919 minutes, 29 secondsyou're waiting for your request. So in this particular case, even if this worker, this ice cream shop worker, even
19:3719 minutes, 37 secondsif he works exactly at the same speed, preparing each ice cream in the same 2
19:4419 minutes, 44 secondsminutes as before. For each ice cream, it takes around 2 minutes to prepare. It takes a long time for you because you
19:5019 minutes, 50 secondsare waiting for others to get their ice creams first. Now the concept that I want to that I want you to pay attention
20:0020 minutesto is the workers execution rate. The workers work rate has not reduced at all. Previously they used to take 2
20:0820 minutes, 8 secondsminutes to make a single ice cream and right now they are also working at the same pace at the same rate. But for you
20:1520 minutes, 15 secondsthe perceived weight time the actual wait time has increased significantly because you have to wait for the others
20:2220 minutes, 22 secondsto get their ice creams. Now talking about actual relevant stuff talking about backend engineering your backend systems your servers they act in the
20:3220 minutes, 32 secondsexact same way when the utilization of the resources of CPU memory whatever when the utilization is low the request
20:4020 minutes, 40 secondscomes and the response is sent back almost immediately. The CPU grabs each request, processes it, and returns the
20:4820 minutes, 48 secondsresponse instantly. But as more number of requests come, each request waits for the request that is ahead of it to
20:5720 minutes, 57 secondscomplete until it gets its chance. And they all start forming a queue- like structure. So the higher the
21:0421 minutes, 4 secondsutilization, the higher the utilization, the longer the queue and also the longer
21:1121 minutes, 11 secondsthe wait time, the longer the each request waits. Okay. Now talking about all of this, the metric that I wanted to
21:2021 minutes, 20 secondscome to was this one which is utilization.
21:2521 minutes, 25 secondsUtilization which in formal definition in formal technical definition is the percentage of your system the percentage
21:3421 minutes, 34 secondsof your systems capacity that is currently at use that is currently running actively. So at 0% utilization
21:4221 minutes, 42 secondsyou'll say that your system is idle. It is not doing anything. It is not making use of any of its resources. And at 100%
21:5021 minutes, 50 secondsof utilization, your system is maxed out of course and it cannot do anything else and it is at the brink of collapse. Now
21:5821 minutes, 58 secondsan interesting relationship that I wanted to show here is the relationship between utilization and latency. Let's
22:0722 minutes, 7 secondssay this is the utilization in our x-axis and this is latency. Now the
22:1522 minutes, 15 secondscounterintuitive relationship here is as our utilization increases. This is the relationship that we intuitively expect
22:2422 minutes, 24 secondsfrom our system. The more utilization that we have, the more latency will experience a linear growth. But what
22:3122 minutes, 31 secondshappens at 100% utilization of our system? It does not stay linear anymore.
22:3722 minutes, 37 secondsThe more we are growing towards 100% utilization starting from let's say 1 to 100 this is how the curve starts look
22:4522 minutes, 45 secondslike it starts growing exponentially instead of growing like this it starts growing like this right this is a very
22:5222 minutes, 52 secondscounterintuitive relationship between latency and utilization and also very important to wrap our head around the
23:0123 minutes, 1 secondconcept of performance and scaling. This is something that you should keep in mind. We'll come back to this or we'll connect our concepts to this eventually.
23:1023 minutes, 10 secondsSo again taking about a very irrelevant example or analogy here to make it more digestible. Let's say we have our
23:1823 minutes, 18 secondshighway right? Let's say this is our highway national highway. When we say that our highway is at 50% capacity. So
23:2723 minutes, 27 secondslet's say these are the cars. Let's I'll make it as blue. These are our cars.
23:3323 minutes, 33 secondsOkay. We can say that this is at 50% capacity. There is enough space for each car to overtake other cars and you know
23:4123 minutes, 41 secondsgo on its way. So around at 50% capacity the traffic flows pretty smoothly in our
23:4823 minutes, 48 secondshighway. The cars they can maintain speed and everyone reaches their destination in time in a very predictable time. Now at 80% capacity
23:5723 minutes, 57 secondslet's say we add more cars here or more cars more. Now what happens? you will start noticing some slowdowns, right?
24:0424 minutes, 4 secondsBecause the overtaking is not as straightforward, at least not without compromising your safety. Again, we
24:1024 minutes, 10 secondsdon't safety here. But the problem is you cannot change your lanes as often now because there are way too many cars
24:1924 minutes, 19 secondshere and you have to think twice before you change your lanes and you have to strategize how to go from here to here and all these different aspects that
24:2724 minutes, 27 secondscome into play. Now let's say we raise it to 90%. We add more cars here. Now what happens? This traffic now becomes
24:3524 minutes, 35 secondsvery unpredictable. Sometimes it will flow when the cars are perfectly aligned with all the gaps. So each one can make
24:4424 minutes, 44 secondsperfect turns and they can through. But sometimes when we have very impatient people on the road, the traffic will
24:5124 minutes, 51 secondsjam, right? Because everyone wants to pass through. No one wants to give way to anyone. Now it has become very predictable depending on the mood of the
25:0025 minutespeople depending on a very unpredictable out of control phenomenon of nature. Our traffic can either pass through or it
25:0825 minutes, 8 secondscan jam. Every time someone breaks, every time someone changes lane, every time someone starts merging, you'll see
25:1525 minutes, 15 secondsa ripple effect when everyone behind that car will start honking and they cannot move anymore. Anyway, at 100%
25:2425 minutes, 24 secondscapacity, let's say you have cars at every spot now. There is no space to move anymore. Now, at this point, no one can move. Your whole pathway is blocked.
25:3425 minutes, 34 secondsNo one can move on our highway anymore.
25:3725 minutes, 37 secondsSo, that is a very irrelevant but very intuitive understanding of utilization and latency that we can think about to
25:4625 minutes, 46 secondsmake sense of our systems. Of course, when we are talking about these abstract analogies of highways, restaurants and
25:5225 minutes, 52 secondscafes, these very simplified examples, it all makes sense. But the moment you start putting all those concepts into
26:0026 minutesthe context of computing, it starts becoming a little unintuitive. Anyway, you can do a onetoone mapping in this
26:0726 minutes, 7 secondscase for the relationship between utilization and latency. Now the whole point of this analogy, the whole point of the graph showing utilization and the
26:1626 minutes, 16 secondslatency and the exponential growth relationship between them. The point of all of this is the realization that you
26:2326 minutes, 23 secondshave to come to at some point in your back end engineering career is you cannot run your systems at 100%
26:3126 minutes, 31 secondsutilization and also expect them to perform well or at least perform in any kind of capacity. you need some amount
26:4026 minutes, 40 secondsof headroom, some amount of capacity that is able to absorb the traffic or in this case that is able to absorb the
26:4826 minutes, 48 secondsrequest traffic. So usually in the wild or in real world production systems you'll see that most systems run at 60
26:5726 minutes, 57 secondsto 80% utilization and reserving the 20% for a buffer in case there are any
27:0427 minutes, 4 secondsamount of traffic spikes. Another reason to keep this buffer or keep this headroom is because the property of
27:1227 minutes, 12 secondstraffic is not very linear. It is not like a metronome. Every second you'll get this number of fixed amount of
27:2027 minutes, 20 secondsrequests. That never happens. The varying nature of traffic is they come in bursts. Right? This is also a term you'll hear a lot when you're talking
27:2927 minutes, 29 secondsabout performance and scaling. Traffic always comes in bursts. Which means that at 1 minute a lot of requests will start
27:3627 minutes, 36 secondsshowing up in your server and another minute there are zero requests. Then after half an hour you'll get a thousand other requests. So this is how the real
27:4527 minutes, 45 secondsworld traffic works at scale. So even if your average traffic that is well below the capacity which is like 50% or even
27:5427 minutes, 54 seconds40%, these bursts when they happen they can instantly do the spike and you can easily go above 100%. And if you don't
28:0428 minutes, 4 secondshave that additional buffer that additional headroom for all these traffic spikes your system will obviously crash. So that is the reason
28:1128 minutes, 11 secondsuh understanding utilization understanding the exponential relationship of latency with utilization and the realization that you should
28:1928 minutes, 19 secondsnever and you can never run your systems at 100% utilization. There should always be some amount of headroom. There should always be some amount of buffer for your
28:2828 minutes, 28 secondssystems resources. Right? That is the whole point of all this discussion at least the first part of our discussion.
28:3528 minutes, 35 secondsWe have not even started with our scaling and performance talks. I'm just intuitively building the mental models so that you can connect the dots on your
28:4328 minutes, 43 secondsown instead of just mugging up all these vertical scaling, horizontal scaling, all these concepts that people just throw at you whenever they are talking about system design and performance.
28:5328 minutes, 53 secondsOkay. Next, when you say your system is slow, it means that something specific in your system is causing the slowness.
Chapter 7: Finding Bottlenecks: Measure, Don't Guess
29:0229 minutes, 2 secondsRight? That's what we mean when you say our system is slow. and finding that particular something whichever is
29:0929 minutes, 9 secondscausing this slowness that is called as identifying the bottleneck. Bottleneck.
29:1629 minutes, 16 secondsLet me a couple of circles here. This is another important terminology another jargon that you have to remember or at
29:2429 minutes, 24 secondsleast should be able to identify when it shows up again. All right. Of course this sounds obvious but in practice when
29:3229 minutes, 32 secondswe are working with backend engineering we often skip this particular step which is finding that specific part of our
29:4129 minutes, 41 secondssystem which is causing the delay which is causing the slowness also called as bottleneck and we start just jumping
29:4829 minutes, 48 secondsinto solutions. We start jumping into all the standard by the book practices which are supposed to be implemented
29:5529 minutes, 55 secondswhenever we encounter slowness in our system. Whenever we encounter a system lagging, we do things like uh we just go
30:0230 minutes, 2 secondsahead and add caching because we just know from all the different resources that every time you encounter any amount
30:1130 minutes, 11 secondsof latency, every time you encounter some kind of bottleneck, just go ahead and add caching. That is the solution to pretty much all kind of latency related
30:2030 minutes, 20 secondsproblems that we have always heard and always learned. Or if our database seems to be the problem, we what we do, we
30:2830 minutes, 28 secondslet's say we are running Postgress version 16, let's upgrade it to Postgress version 18. Let's just upgrade stuff. Let's just upgrade our packages.
30:3730 minutes, 37 secondsOr if our server is seeming like it is the bottleneck, then let's add more servers. Right? In other words, we also
30:4530 minutes, 45 secondscall it as horizontal scaling. And sometimes we do get lucky. Sometimes all this stuff, all these buy the book
30:5330 minutes, 53 secondssolutions, they often help. But more often we spend days or weeks implementing solution to a problem that
31:0131 minutes, 1 secondwe do not actually have. While the actual bottleneck the actual specific part of our system that completely
31:0831 minutes, 8 secondsremains ignored and even after implementing our solution our system still remains slow because the reason
31:1531 minutes, 15 secondsthe system was slow there still out there and still causing the slowness to put this in perspective let's say we
31:2231 minutes, 22 secondshave an API which is / products and it is something let's say a patch call
31:2831 minutes, 28 secondswhich is we are calling this API with a product ID path parameter and there's a
31:3531 minutes, 35 secondspatch call to update a specific product with some amount of information from our front end. So let's say we have this API
31:4431 minutes, 44 secondsand we note that this particular API is appearing to be a little slow and the first thing that comes to our mind and
31:5231 minutes, 52 secondsin fact my mind is most likely the database is the problem right because well the database is always the problem
32:0032 minutesand what we do we go ahead and add caching let's say we just add radius to our stack and we add a caching function
32:0832 minutes, 8 secondsin front of this API to speed up of was now that I think about it caching an update function does not make any sense.
32:1632 minutes, 16 secondsSo let's say this was not a patch call.
32:1832 minutes, 18 secondsThis was a get call, right? We are fetching the details of a product. And to make this API appear a little faster, we go ahead and implement caching in our service and add it in front of this API.
32:3032 minutes, 30 secondsAnd we spend one week implementing caching a system and adding it in front of our database. And we go ahead and
32:3832 minutes, 38 secondsdeploy this change to our production servers. And we observe and what we observe the API is still slow. After doing all this, after spending a week on
32:4732 minutes, 47 secondsfinding the solution and implementing this solution, our API still appears to be slow. So this time we think that
32:5532 minutes, 55 secondsokay, let's get a little deep into the problem. Instead of just assuming our database was the problem, let's add
33:0133 minutes, 1 secondactual logs in our code. So we go ahead and add timing measurements in our code.
33:0833 minutes, 8 secondsWhen does the request arrive in our system? When do we actually call the database query? When do we call the caching? etc etc etc. We add very
33:1633 minutes, 16 secondsgranular timing functions across our codebase at least for this function. And what do we discover? We discover that
33:2433 minutes, 24 secondsthis particular database query it only takes around 10 milliseconds. And this newly added radius cache. This takes 5
33:3433 minutes, 34 secondsmillconds. But what we additionally discover is a logging function. a logging function in our particular API
33:4333 minutes, 43 secondsin our particular service function. The function that we are measuring the timing of this logging function writes
33:5033 minutes, 50 secondsto a remote logging service something like elastic search or whatever logging service that we use which is not really
33:5733 minutes, 57 secondsa problem. We often have to make use of a remote logging service. But the problem was this was happening
34:0434 minutes, 4 secondssynchronously growously which means that instead of doing it concurrently or parallelly whatever you want to call in
34:1234 minutes, 12 secondsthe next video of this playlist we are going to very extensively cover concurrency and parallelism. So I'll not get too deep into the technicalities of
34:2134 minutes, 21 secondsthe difference between the two. But we can just on a very high level on a very oversimplified level assume that instead of doing it in a parallel way. What we
34:2934 minutes, 29 secondsdo we block this request. We make this API call or whatever request or whatever transmission format that we have to log
34:3834 minutes, 38 secondsthis in our remote logging service. Then we resume our service. Then we resume our API. And this whole thing takes
34:4634 minutes, 46 secondsaround 500 milliseconds. And in the end what we realized the database was never a problem because without actually
34:5534 minutes, 55 secondsmeasuring what is causing the problem we just went by the books and implemented caching because every time we are having
35:0235 minutes, 2 secondsproblems with any kind of latency. We have learned this that just go ahead and add caching. That's why we were not able
35:0935 minutes, 9 secondsto catch the real issue the catch the actual culprit which was causing the latency which was our logging service.
35:1635 minutes, 16 secondsAnd in fact it was the synchronous nature of our logging service which was causing the actual latency. In the same
35:2335 minutes, 23 secondsway there are a lot of cases when all these unintuitive components of our whole API workflow which is causing the
35:3235 minutes, 32 secondsactual latency. But mostly we just blame our database. We just blame our indexing strategy. We just blame our caching
35:3935 minutes, 39 secondsstrategy. whatever uh the very obvious ones instead of actually measuring each part each component of our whole workflow and finding out the root cause
35:4835 minutes, 48 secondsthat is the reason often when we encounter some kind of latency in our API we'll start investigating first into
35:5535 minutes, 55 secondsour database query even though the actual culprit might be something like a JSON serialization step or an XML
36:0236 minutes, 2 secondsserialization step or maybe the whole workflow of the API is fast the code is fast but the latency Laty is caused
36:1036 minutes, 10 secondsbecause the response payload is huge and the network transmission here is actually causing the latency. So the
36:1736 minutes, 17 secondslesson in this part of the discussion is without measuring you should never guess which component which part of your
36:2536 minutes, 25 secondsworkflow is actually causing the latency which is actually adding your milliseconds number. So every time you are talking about performance, never guess, always measure, right?
36:3636 minutes, 36 secondsMeasurement is very important whenever we are talking about performance and scaling and optimization. And since we
Chapter 8: Profiling & Distributed Tracing
36:4336 minutes, 43 secondsare talking about measuring stuff, another important concept that comes here is profiling. You might have already heard this which falls under a
36:5236 minutes, 52 secondslittle advanced category. But this is something that you should also know of.
36:5736 minutes, 57 secondsThis is also uh something that you have access to and that should be in your arsenal whenever you are trying to debug
37:0437 minutes, 4 secondsperformance related stuff. So profiling to explain it, it is the practice of measuring where your application where
37:1337 minutes, 13 secondsyour system actually spends its time. So these profilers they attach to your running application and during runtime
37:2137 minutes, 21 secondsduring actual processing actual request serving and what they do they start recording a sample of that request
37:2837 minutes, 28 secondsresponse data and monitoring exactly what happens at every corner of your system. Things like which functions are executing when they started executing
37:3737 minutes, 37 secondswhen they gave a response and recording all these different numbers from end to end. Now the output of a profiler can be
37:4637 minutes, 46 secondsvery overwhelming because there are thousands of functions and each accounting for some fraction of total
37:5337 minutes, 53 secondstime etc etc. So we have a tool called flame graph a flame graph which makes this whole output of the profiler a
38:0238 minutes, 2 secondslittle more digestible. So flame graphs what they do they show you the call stack over time. Call stack is basically the function execution. So all the
38:1138 minutes, 11 secondsvariables that went to it the output etc etc. So functions that take more time they appear a little wider in the graph
38:1938 minutes, 19 secondsso that you can pay a little more attention to those functions and functions that are called by other functions they appear stacked on top.
38:2838 minutes, 28 secondsRight? Another thing that you can take a look at. So if you take a visual look without reading into the output of the
38:3438 minutes, 34 secondsprofiler, you can make a guess about where your application spends most time on. But the first time you take a look
38:4338 minutes, 43 secondsat your profiler output, you'll be surprised because the bottleneck in most real world applications, the bottleneck
38:5238 minutes, 52 secondsis never where you expect. You will assume that your bottleneck is your complex business logic, right? The
38:5938 minutes, 59 secondsCPUbound task is often the business logic. But the actual time that your application is spending on is serializing the JSON. While you're
39:0839 minutes, 8 secondsexpecting your application to be spending most time on database queries, the actual culprit was you calling an
39:1639 minutes, 16 secondsexternal API call in a loop, right? All these things start showing up when you start measuring your application end to
39:2239 minutes, 22 secondsend. But the profiler is in my experience not very good at IO bound task. IOB bound tasks are basically all
39:3039 minutes, 30 secondsthese things which is database queries, file handling, serialization or making external API calls. All these different
39:3839 minutes, 38 secondskinds of tasks are called IObound tasks which deals with input output and waiting for the results of input output.
39:4539 minutes, 45 secondsBut the profilers are actually more useful at measuring CPUbound tasks where your application is actually using CPU
39:5439 minutes, 54 secondscycles where it is actually performing some kind of computation. But most of the time our backend applications uh
40:0240 minutes, 2 secondswhen we are talking about performance problems are IO bound. It is always some kind of input output problem whether it is at the database level or external
40:1040 minutes, 10 secondsservice or or cues whatever mostly those are the culprits whenever we are talking about performance stuff unless you deal
40:1740 minutes, 17 secondswith things like image processing or machine learning related calculations and all where there are metrics
40:2440 minutes, 24 secondsmanipulations and etc etc mostly in a typical SAS applications it's always the IO bound task that cause performance
40:3240 minutes, 32 secondsrelated problems and CPU profilers they are not very good at catching all these IO bound task or at least measuring them
40:4140 minutes, 41 secondsand that is the reason we have another tool at our disposal which is called distributed tracing and this falls under
40:4840 minutes, 48 secondsthe category of observability. Now tracing what it means is it let's say a request came into your system. So
40:5640 minutes, 56 secondsfollowing that particular request as it flows through your system and it records at what time it entered this particular
41:0441 minutes, 4 secondscomponent at what time it started the database query at what time it started executing this particular function at what time it left the function what time
41:1241 minutes, 12 secondsit started making this particular external API call all these things it starts measuring. So after you have
41:1941 minutes, 19 secondsspent setting up distributed tracing in your API in your application, you will see things like your particular request
41:2641 minutes, 26 secondswhich which was this one products/ product ID let's say in this case five.
41:3241 minutes, 32 secondsThis spent only two milliseconds in your actual business code in your API logic but it spent around 800 milliseconds at
41:4241 minutes, 42 secondsyour database query level. And now that you have this particular data, you can focus on your database query right. But
41:4941 minutes, 49 secondshaving these numbers at what level at what component and at what element we are spending the most time on to find
41:5841 minutes, 58 secondsout this we have to implement a distributed tracing in our application.
42:0242 minutes, 2 secondsThis is a very useful tool for measuring different kinds of latencies in our API very quickly. where it's due. Databases
42:1142 minutes, 11 secondsare typically uh the bottlenecks in most of the backend applications at least when we are trying to optimize our
42:1842 minutes, 18 secondsperformance. Databases are one of the first things that we take a look at and there are good reasons for this because
42:2642 minutes, 26 secondsdatabases typically they do the hard work. They store the data whatever data that we have they store it on disk
42:3542 minutes, 35 secondsdurably to persist that data so that every time we boot our system that data is available to us and same for insertion updation deletion and
42:4442 minutes, 44 secondseverything by also making sure there are no crashes and there are no failures.
42:5042 minutes, 50 secondsThey also give us the guarantee of consistency by handling things like concurrent reads, concurrent writes,
Chapter 9: The N+1 Query Problem
42:5742 minutes, 57 secondslocking a lot of advanced concepts and a lot of advanced uh research go into databases every day and they also
43:0543 minutes, 5 secondsexecute complex queries across millions and billions of rows and all of this does take some time. So we cannot really
43:1343 minutes, 13 secondsblame databases directly for all our performance problems. There are some common uh lowhanging fruits when it
43:2143 minutes, 21 secondscomes to the typical performance related problem that we face related to our databases. The first one which is a very
43:2943 minutes, 29 secondsnotorious problem which is n +1 query problem. So in order to understand this, let's say you are a front-end engineer
43:3843 minutes, 38 secondsand you are on the client side working on a react app and you are working on a blog application and in order to show a
43:4743 minutes, 47 secondslist of 20 blogs around 20 blogs in the homepage you have to make a API call but
43:5443 minutes, 54 secondsfor each of those posts or each of those blogs you also need to show the author's name here and the author's name is not
44:0444 minutes, 4 secondsavailable in the uh in the list API where we are getting the list of all these blogs details in there we do not
44:1344 minutes, 13 secondsget the details for the author of a particular post of a particular blog for that what you do you make the first API
44:2244 minutes, 22 secondscall where you fetch the whole list and then in a loop for each of those blog
44:2844 minutes, 28 secondsposts let's say items here you make another API to fetch the author. So for
44:3544 minutes, 35 seconds20 blogs you make 20 API calls here 20 author API calls and total how many API
44:4344 minutes, 43 secondscalls you did which was 21 API calls for showing this single page. Now this pattern of fetching data, this pattern
44:5244 minutes, 52 secondsof accessing data is called n +1 query because you do the first query the first
45:0045 minutesquery to get n items and then you do n queries to fetch details about those n it single piece of detail. Now imagine
45:0845 minutes, 8 secondsfor 20 you had to make around 21 API calls. For 100 similarly you'll have to
45:1645 minutes, 16 secondsmake 10 and1 API calls. For 1,000 you'll have to make, 101 API calls. On the y-axis if you see the number of API
45:2545 minutes, 25 secondscalls that you need to make and on the x-axis you see the number of items that you need to show then it grows linearly
45:3345 minutes, 33 secondswith the number of items. So what is the problem here? Now of course there is an obvious problem the the number of items that you need to show and the number of
45:4245 minutes, 42 secondsnetwork calls that we need to make should not be related in a linear relationship. So any engineer can u feel
45:5045 minutes, 50 secondsthat there is something wrong here. We should not be making thousand requests for showing thousand items. But even if
45:5745 minutes, 57 secondswe ignore the obvious problem, the second problem is each database query has some amount of overhead because
46:0546 minutes, 5 secondsthere is a network involved which is used to transmit the request and response across starting from your
46:1246 minutes, 12 secondsapplication server to your database server back and forth. And for this request transmission before this happens
46:2046 minutes, 20 secondsthere is also a TCP connection layer or if you use connection pooling then u will not have to do that. But assuming
46:2846 minutes, 28 secondsuh you are getting a new connection for this then there is also a TCP connection um setup layer. There is the TCP connection setup overhead. Even after
46:3746 minutes, 37 secondsthe request the query reaches your database the database also has to parse the query. it has to plan its execution.
46:4746 minutes, 47 secondsIt has to actually execute the query and then it has to return the results back to your application. So even if let's
46:5446 minutes, 54 secondssay one query only takes 5 milliseconds which is extremely fast but for showing a,000 items and you're making thousand
47:0447 minutes, 4 secondsrequests which means a,000 queries which will end up taking 5,000 millconds or 5
47:1047 minutes, 10 secondsseconds. So for 5 seconds your users users who are using your blog application they are seeing a loader for
47:1847 minutes, 18 seconds5 seconds straight is not a very good user experience at least by the standards of 2025. Now what is the solution here? The solution is pretty
47:2747 minutes, 27 secondsobvious. We don't uh even have to go into the mechanics of it which is fetching data in bulk. Right? Instead of
47:3447 minutes, 34 secondsmaking thousand API calls for thousand items, we should be able to fetch all those thousand items in a single
47:4247 minutes, 42 secondsrequest. So in our case instead of making uh a thousand or a 100 API calls a 100 different requests for fetching
47:5047 minutes, 50 secondsthe author details you collect all the author ids in a single array or a single list whatever data structure that you
47:5847 minutes, 58 secondsuse in your programming language and you fetch all of those in a single request in a single query. So now it will be one
48:0648 minutes, 6 secondsquery to fetch all the posts and another query to fetch all the authors of those posts. Two queries in total. It does not
48:1448 minutes, 14 secondsmatter whether you have to show 20 blog post or you have to show 100 blog post or you have to show thousand blog post.
48:2148 minutes, 21 secondsYou'll always need to make only two API calls. If you don't see it in the perspective of front end, if you see in
48:2948 minutes, 29 secondsthe perspective of your server, so far we've been talking in the context of your front end or your react app making
48:3648 minutes, 36 secondsan API call to your server to fetch the post to fetch the author information etc. Even if you forget about this part because server does not really store the
48:4648 minutes, 46 secondsdata in any way. The server uses the database to store its data. So every time you are fetching a list of posts, the server is actually fetching those
48:5448 minutes, 54 secondslist of posts from the database. In same way, every time you are fetching the author's information, the server is fetching it from the database. The N +1
49:0249 minutes, 2 secondsquery problem is actually at our server level, not at our front end level. So traditionally one of the problems with
49:0949 minutes, 9 secondsusing OMS was people used to write uh code like this. So in the so let's say
49:1549 minutes, 15 secondswe have a uh function here fetch posts and in this function what people uh used
49:2349 minutes, 23 secondsto do was db dot select posts right where user id is etc etc and fetch a
49:3049 minutes, 30 secondslist of all the posts right this is an array of posts then in a for loop for
49:3649 minutes, 36 secondspost in posts fetch or select author from users where user id equals to
49:4549 minutes, 45 secondsauthor ID something like this. So in a for loop they used to run and fetch the information of all the others. Now this was traditionally called the n +1 query
49:5449 minutes, 54 secondsproblem because when we are talking in the context of database your server your back end is actually the front end for your database and the n plus1 query
50:0350 minutes, 3 secondsproblem traditionally happened at our server level not at our front end level.
50:0750 minutes, 7 secondsthe front end uh example was just to uh make it more intuitive. But this is where the actual problem was. But in a
50:1450 minutes, 14 secondslot of modern OMS, for example, if you take a look at Django, you can use things like select related for fetching
50:2350 minutes, 23 secondsall the data related to your foreign key relationships or you can also do prefetch related for doing things like
50:3150 minutes, 31 secondsmany relationship. Same way if you are using Ruby in Rails then it has something like includes and if you're
50:3950 minutes, 39 secondsusing a TypeScript type OM then it has things like left join and select right in pretty much every OM does not matter
50:4750 minutes, 47 secondsyou are using Prisma drizzle all of these warms have primitives to bulk fetch or to fetch data using joins right
50:5750 minutes, 57 secondsif you are using SQL queries raw SQL queries of course the solution is to use join joints, left joints or inner joints
51:0451 minutes, 4 secondsor whatever. But if you're purely expressing your data fetching logic in terms of your OM then there are
51:1251 minutes, 12 secondsprimitives available in your OM's uh level to fetch all the related data using foreign keys. And the solution was
51:1951 minutes, 19 secondsthis. Instead of fetching whatever data that you need in a loop using your OM, you should instruct your OM to fetch or
51:2851 minutes, 28 secondsprefetch all the data that you need in bulk before you run the query, right?
51:3251 minutes, 32 secondsWhich is much more efficient which only runs around two queries or a single SQL query instead of doing a,000 queries or
51:4051 minutes, 40 secondsthousand items. Now the problem of N +1 query was very apparent using OMS is
51:4751 minutes, 47 secondsbecause OMS give you this this way of accessing data using your programming languages types and constructs. So
51:5551 minutes, 55 secondssomething like this which is like posts equals to await db dot select dot posts
52:0452 minutes, 4 secondswhere etc etc. Now after running this statement you have an array of posts.
52:0952 minutes, 9 secondsNow by intuition you'll do something like for post in post await fetch author information etc. Now it looks like
52:1852 minutes, 18 secondsnormal code to you. It looks like uh your typescript code but since you are using an OM and the OM has its own way
52:2652 minutes, 26 secondsof fetching data which in turn uses raw SQL queries behind the scenes but since it looks very familiar a programming
52:3452 minutes, 34 secondslanguage constructs we don't think about how exactly the OM executes all these statements behind the scenes that's why
52:4152 minutes, 41 secondsin modern OM there is an option to u print the actual SQL queries that it is running behind the scenes. So that while
52:4952 minutes, 49 secondsdevelopment you can debug whether this is the SQL query pattern that you actually want to execute or do you want to make any modification or do you want
52:5852 minutes, 58 secondsto write your own raw SQLs. So anyway the problem of n +1 query is something
53:0553 minutes, 5 secondsto be aware of and something uh to look out for whenever you are using OMS and databases. Always try to use joins and
53:1453 minutes, 14 secondsyour OM's bulk fetch constructs to avoid the N plus problem. Now moving on the second and the most relevant concept
53:2253 minutes, 22 secondswhen it comes to database and performance is indexes. Indexes every single engineer knows this. The most
53:3053 minutes, 30 secondscommon source of database performance problems involves indexes or to be more specific the lack of indexes the absence
53:3953 minutes, 39 secondsof indexes. So uh people who are familiar with indexes there is nothing much to explain there. You have to
53:4553 minutes, 45 secondsunderstand your uh data access patterns through your application observability framework and then accordingly you have
53:5353 minutes, 53 secondsto add indexes to different different tables so that the uh access is a little faster. But uh just to give a brief
Chapter 10: Database Indexes Deep Dive
54:0054 minutesabout what exactly are indexes whenever we talk about databases and indexes and the explanation for it. This is a very
54:0854 minutes, 8 secondscommon uh example that people come up with which is the example of a library.
54:1354 minutes, 13 secondsSo imagine a library which has around a million books in different different shells, different different sections, different different brooms, different
54:2154 minutes, 21 secondsdifferent floors. But there is no catalog. There is no way to track down which kind of books lives in which floor, which section and which shelf. So
54:3054 minutes, 30 secondsif a new customer comes or a new excited reader comes to your library and they ask for a book by a specific author,
54:4054 minutes, 40 secondsright? Someone comes to your library and says they want to explore all the books of the author John Green. Now since you
54:4854 minutes, 48 secondsas a librarian do not maintain any kind of catalog whatsoever, you only have one choice. Walk through the entire library
54:5654 minutes, 56 secondsexamining every single book and uh collecting all of that and giving the user a box which contains all the books
55:0355 minutes, 3 secondsof geometry. And of course there is a problem with that one. It takes a long time probably uh 3 days until you're
55:1255 minutes, 12 secondsdone. And the second is if the user comes the second time asking for the same request asking for all the books of
55:2055 minutes, 20 secondsJohn Green or a second user comes asking for the same request again your 3-day adventure starts you start collecting all the books of John Green again since
55:2855 minutes, 28 secondsuh after the user reads them or after the user is done with all the books you put it back in random order in the
55:3655 minutes, 36 secondsshelves again. Anyway, so now that you have some kind of a very irrelevant intuition there, what we are trying to
55:4455 minutes, 44 secondsexplain with this library example is the the activity of going through your whole library, examining each book to make
55:5255 minutes, 52 secondssure that this is the book that you want. This whole process is called a sequential scan also called as full
56:0056 minutestable scan which means exactly what it sounds like going through each row of a table to find out if this is the row
56:0856 minutes, 8 secondsthat you want if this is the row that you want and collecting them one by one and returning the results to the user.
56:1456 minutes, 14 secondsOf course since we are talking about computing and databases it does not take 3 days to get the results. It usually
56:2156 minutes, 21 secondstakes somewhere between 1,000 milliseconds or 2 seconds if it is a very large table. But still from the
56:2856 minutes, 28 secondsstandards of our modern uh performance, this is still slow. So what what is the solution here? Going back to our library
56:3656 minutes, 36 secondsexample, if we as librarians, we maintain a catalog. A catalog which is organized by the author's name. Let's
56:4556 minutes, 45 secondssay there are all the authors in the alphabet A, B, C, N, and with the J. We have John Green and with that we also
56:5356 minutes, 53 secondsstore the locations of all the books of John Green and where are they exactly stored in our library and once we have
57:0057 minutesthat information we directly go to all the places all the shelves all the sections in our library and fetch all the books and return it to our user
57:0857 minutes, 8 secondswhich takes around 2 to 3 minutes depending on how big your library is. So mapping it back to our database context
57:1757 minutes, 17 secondsthis is what an index is. It is typically a data structure and usually it is a B tree index. There are other
57:2457 minutes, 24 secondstypes of indexes called hash index and all but for this particular use case that we talked about we use the database
57:3157 minutes, 31 secondsuses a B tree index a B tree data structure and what is the property of this particular data structure. It
57:3857 minutes, 38 secondsmaintains a sorted copy a sorted copy of all the values of a column. Let's say uh
57:4657 minutes, 46 secondsB indexed our posts table with the value of author id. So starting from here like 1 2 3 4 and all. It will maintain this list and the pointer to all the books.
57:5857 minutes, 58 secondsSince author ID is a foreign key there.
58:0058 minutesSo when you search by a particular column let's say we want all the books of author three. Then using this pointer relationship, we can instantly get
58:0858 minutes, 8 secondsaccess to all the books of that particular author. Instead of your database having to scan each and every
58:1558 minutes, 15 secondssingle row, it knows exactly which rows it needs to fetch before. So of course as compared to the full table scan or
58:2358 minutes, 23 secondsthe sequential scan, this is a much faster operation. So the operation depending on how many rows that you had in the first place. For a million rows,
58:3158 minutes, 31 secondsit takes around 4 seconds to find all the books for that author. Then with an index in place, it will take somewhere
58:4058 minutes, 40 secondslike 40 milliseconds or 100 millcond under 100 millconds, which is a huge performance improvement. But with index,
58:4858 minutes, 48 secondsthere is another important fact that you have to keep in mind, which is indexes are not free. They are not a one-stop
58:5758 minutes, 57 secondssolution to all your database performance problems because indexes have their own cost. The cost is cost.
59:0559 minutes, 5 secondsFirst, each index it takes some amount of space. Of course, if it wants to store this sorted list with all the
59:1359 minutes, 13 secondspointers and all the information to fetch all the rows etc etc. Then it has to store that information somewhere. And
59:2159 minutes, 21 secondsdepending on how large your table is, how many rows that your table has the indexes the size of the indexed data
59:3059 minutes, 30 secondswill also grow. So that is the cost factor. The second one is the more problematic one is that every index in
59:3859 minutes, 38 secondsour indexed data, our indexed collection here, it also has to be updated every time you do an insert or update or a
59:4759 minutes, 47 secondsdelete row operation on your primary table. the table of whose column you have indexed. Every time you do an insert, update or delete operation on
59:5559 minutes, 55 secondsthat table, your indexed data structure also has to be updated. Since it has to be in sync with all these operations so
1:00:021 hour, 2 secondsthat when you run a select query, it can appropriately fetch the data without being out of sync with the current state
1:00:101 hour, 10 secondsof your table. So this is the second and more problematic factor of using indexes. So if to improve your
1:00:191 hour, 19 secondsperformance what you did for every column of your table you went ahead and created an index for that and every time
1:00:261 hour, 26 secondsyou do an insert update or delete operation on that table all the indexed data structure has to be updated and you'll see huge latency numbers all your
1:00:351 hour, 35 secondsright operations especially they will slow down significantly because every time they do a right operation they have to update all these index data
1:00:441 hour, 44 secondsstructures one by one. So uh to find the solution for this as I had already explained in the database video instead
1:00:501 hour, 50 secondsof defining the indexes of course uh at the start of your migration when you're creating new tables you can go ahead and
1:00:581 hour, 58 secondsadd one or two indexes for fields that you know that are going to be part of the query because by default the ID
1:01:061 hour, 1 minute, 6 secondsfield the primary key of a table is already indexed by the database at least that is the case for posgress so you do
1:01:141 hour, 1 minute, 14 secondsnot have to explicitly index the ID field. You search by ID then it is going to use the index to find that particular
1:01:211 hour, 1 minute, 21 secondsrow. But if it is any other column, let's say we are talking about our books table, then the ID column of the books table is already indexed. But you have
1:01:301 hour, 1 minute, 30 secondsto manually index the author ID field, the authority column. And since we know that the author ID is such a useful
1:01:391 hour, 1 minute, 39 secondscolumn to search books by, we can go ahead and add an index for author ID while we are defining our table only uh
1:01:471 hour, 1 minute, 47 secondsbefore we even write our APIs because it is such a common use case searching all the books of an author. But some of the
1:01:551 hour, 1 minute, 55 secondsnonobvious use cases where we are not really sure whether a particular column is going to be part of many queries or
1:02:031 hour, 2 minutes, 3 secondsis going to be part of many joins because in joins also uh indexes are used. So if we are not very confident,
1:02:111 hour, 2 minutes, 11 secondswe are not very sure about that then we should wait. We should actually uh monitor our app. We should take a look
1:02:181 hour, 2 minutes, 18 secondsat our logs at our traces and after we know for sure after we have the data that these particular API endpoints are
1:02:251 hour, 2 minutes, 25 secondsbeing hit most frequently and using distributed tracing we find out that this particular database query is having
1:02:331 hour, 2 minutes, 33 secondsthis amount of latency because of the absence of uh an index on the ISBN number field that is the reason we have
1:02:421 hour, 2 minutes, 42 secondsto index the ISBN number field ISBN number column. So this is how in a real production system we decide which
1:02:491 hour, 2 minutes, 49 secondscolumns exactly we should index unless they are very obvious like the authority columns because indexes have a huge
1:02:581 hour, 2 minutes, 58 secondsoverhead you should be very cautious and not be very generous when you are defining different indexes on your table. Two other things that also come
1:03:071 hour, 3 minutes, 7 secondshere since we are talking about indexes is uh composite index and also covering
1:03:141 hour, 3 minutes, 14 secondsindex. It is important to understand the difference between these two whenever we are talking about database indexes. So I'll just mention it in brief. Composite
1:03:231 hour, 3 minutes, 23 secondsindex basically uh means that it covers multiple columns column one column two.
1:03:291 hour, 3 minutes, 29 secondsSo for example, if you frequently query by both user ID and the column created
1:03:361 hour, 3 minutes, 36 secondsat created at then a composite index on a structure like this user ID, comma
1:03:431 hour, 3 minutes, 43 secondscreated at this will help you optimize that particular query better than creating indexes on these two
1:03:521 hour, 3 minutes, 52 secondsseparately. Of course the order of creating this index also matters. The user ID comes first then comes the
1:03:591 hour, 3 minutes, 59 secondscreated at. Because when you create a composite index like this with the order of user ID and created at, it anyway
1:04:071 hour, 4 minutes, 7 secondshelps you with a query where both user ID and created at is used. But even if both are not used, if even if you are
1:04:161 hour, 4 minutes, 16 secondsonly querying by user ID, this index still applies because this is the order that you have applied it. But if you only query by created at this index will
1:04:251 hour, 4 minutes, 25 secondsnot be applied. So the ordering of defining or creating this index matters.
1:04:311 hour, 4 minutes, 31 secondsSo that's about composite index. Now what is covering index? Let's say we have a table called uh departments
1:04:391 hour, 4 minutes, 39 secondsdepartments and our uh internal sales team frequently adds departments or updates department deletes department
1:04:471 hour, 4 minutes, 47 secondsetc depending on the client requirements. Now the department's table has let's say a 100 different columns
1:04:551 hour, 4 minutes, 55 secondsbut the only column that we need is the name of the department which we show uh in our front end in our client app in
1:05:031 hour, 5 minutes, 3 secondsour web app and also the ID of the department. Since we only need these two columns what we can do we can use a covering index to index the name column.
1:05:121 hour, 5 minutes, 12 secondsAnd what happens when you use the covering index is whenever you make a query which only involves the name of
1:05:191 hour, 5 minutes, 19 secondsthe department the database can serve all the data that we need from the index does not have to go back to the actual
1:05:271 hour, 5 minutes, 27 secondstable contents and fetch the data. All the data will be available in the index only and we can serve that from there.
1:05:341 hour, 5 minutes, 34 secondsSame way you can add multiple columns but of course storing more data in the index makes the size of the index even bigger. You have to carefully analyze if
1:05:421 hour, 5 minutes, 42 secondsthis is worth it or not. But the question that you can ask in the end is how do you know how do you actually know uh which field to index at your database
1:05:511 hour, 5 minutes, 51 secondslevel. Let's say using distributed tracing you found out that this particular query select dash from dash
1:05:581 hour, 5 minutes, 58 secondsjoin this these tables and with the group I having whatever your complex query this is this complex query. How do you exactly know uh which column in all
1:06:081 hour, 6 minutes, 8 secondsthis that you have to index? This is very simple. A lot of databases offer this very useful tool which is called
1:06:151 hour, 6 minutes, 15 secondsanalyze or explain analyze. Whenever you are running your query, if you add explain analyze before the start of this
1:06:221 hour, 6 minutes, 22 secondsquery, what happens? The database shows you how exactly the database was able to fetch all the data from uh which table
1:06:311 hour, 6 minutes, 31 secondsit started, what table it joined with, what index it exactly used for fetching that particular piece of data and you'll
1:06:391 hour, 6 minutes, 39 secondsfind all the internal details of how the whole query plan was executed from start to end. And you can just take a look at
1:06:481 hour, 6 minutes, 48 secondsthat query plan and you can find out uh what are the columns for which we are doing a sequential scan or a full table
1:06:571 hour, 6 minutes, 57 secondsscan. there are no indexes being used and uh you can guess that if the rows of this table are in thousands or millions
1:07:061 hour, 7 minutes, 6 secondsthen this might be the cause of latency and you can add an index here and even after adding an index you can run the same excellent analyze query the second
1:07:141 hour, 7 minutes, 14 secondstime and you can check whether our database is able to use this particular index or not if it is able to use that
Chapter 11: Connection Pooling (Internal vs External)
1:07:221 hour, 7 minutes, 22 secondsparticular index. So instead of showing full table scan or instead of showing sequential scan it will show you index scan and your query should naturally
1:07:301 hour, 7 minutes, 30 secondsfeel much faster. So by using this measuring techniques using distributed tracing to find out the exact database
1:07:371 hour, 7 minutes, 37 secondsquery and then using explain analyze to find the exact columns you can find out the key of your performance problems in
1:07:461 hour, 7 minutes, 46 secondsyour database. That's all about indexes when we talk about databases. Next overhead that comes is the cost of
1:07:541 hour, 7 minutes, 54 secondsconnections. One of the realizations that you'll have once you start scaling your back end is the realization that
1:08:011 hour, 8 minutes, 1 secondyour database connections they are not as cheap as you thought because when we are working in local they are so cheap
1:08:091 hour, 8 minutes, 9 secondsthat we never even have to think about database connections or their relations to uh performance overhead. But
1:08:171 hour, 8 minutes, 17 seconds[clears throat] when you start scaling you'll see that database connections they can get very expensive at scale. So in order to understand that let's talk a little bit about database connections.
1:08:281 hour, 8 minutes, 28 secondsLet's say we have our server here. So our server and this is our database.
1:08:361 hour, 8 minutes, 36 secondsWhat exactly happens when your application or your backend connects to your database? How does this whole connection work? To explain it simply,
1:08:451 hour, 8 minutes, 45 secondsit establishes what we call as a TCP connection. Now TCP connection itself is a uh three-way handshake process. You
1:08:531 hour, 8 minutes, 53 secondssend a SIM, there is an act, there is a SIN or whatever which goes into the network engineering domain. But just so you know, we establish what we call as a
1:09:021 hour, 9 minutes, 2 secondsTCP connection and we uh use three-way handshake for that TCP connection. After it has established this TCP connection,
1:09:101 hour, 9 minutes, 10 secondsit performs any kind of authentication if there are any necessary then it negotiates the encryption algorithms
1:09:181 hour, 9 minutes, 18 secondslike private key, public key and all that infrastructure. Then it sets up a session state for the data access. Then
1:09:261 hour, 9 minutes, 26 secondsthe database actually allocates some amount of memory for this connection. Some megabytes or MBs for starting out.
1:09:341 hour, 9 minutes, 34 secondsSo this is all the things that happen each time your server establishes a new connection with your database. All these
1:09:431 hour, 9 minutes, 43 secondsthings happen one by one and of course all these things take time and resources. So the point that we are
1:09:511 hour, 9 minutes, 51 secondstrying to make here is if your application if your back end establishes a new connection for every single
1:09:581 hour, 9 minutes, 58 secondsdatabase operation and instantly closes it once it is done with that particular single operation then this whole cost of
1:10:071 hour, 10 minutes, 7 secondssetting up a database connection you'll keep paying it repeatedly again and again and here you are going to pay with
1:10:151 hour, 10 minutes, 15 secondsthe cost of latency latency of setting up a connection every time you get a new HTTP request, every time you have to
1:10:221 hour, 10 minutes, 22 secondsmake a new database query. The second thing is the databases limit because the database also has a limit for number of
1:10:311 hour, 10 minutes, 31 secondsconnections that you can establish with it. A typical Postgress database has a limit on let's say a fewund connections
1:10:391 hour, 10 minutes, 39 seconds500 or 600 depending on how large of a memory how large of a CPU that you have configured for the database. But talking
1:10:471 hour, 10 minutes, 47 secondsin general you have let's say around 500 or 400 to 500 connections of limit. So if your application has a traffic spike
1:10:561 hour, 10 minutes, 56 secondsor if it's a busy day some kind of sale happening then your back end can easily exhaust all the database connections since it is going to uh deal with all
1:11:051 hour, 11 minutes, 5 secondsthese different HTTP requests concurrently dealing with 500 or thousands or u 10 thousands of requests in a second or minute it will easily
1:11:141 hour, 11 minutes, 14 secondsexhaust your databases connection limit and your database will crash. So in order to prevent this particular problem
1:11:211 hour, 11 minutes, 21 secondsof exhausting the connection limit and the first one is the paying the cost factor every time we want to make a new
1:11:291 hour, 11 minutes, 29 secondsdatabase query creating a new database connection. To avoid those two issues what people have come up with is the
1:11:361 hour, 11 minutes, 36 secondsconcept of connection pooling. A very important concept when we are talking about performance and scaling. Now
1:11:441 hour, 11 minutes, 44 secondsconnection pooling solves both of these problems. the problem of having to establish a new connection with our database every time we want to uh make a
1:11:511 hour, 11 minutes, 51 secondsnew database and the second thing is the the danger the potential of exhausting our database connection limit and how
1:12:001 hour, 12 minutesdoes it help us. So instead of establishing a new connection with our database every time we want to make a new query what we do we interact with a
1:12:081 hour, 12 minutes, 8 secondsmiddleman which we call as the database pool. This is our server. This is our database. And instead of uh directly
1:12:161 hour, 12 minutes, 16 secondsinteracting with our database, we interact with the pool. And what does this pool do? These connection pools, they in turn send our request to the
1:12:251 hour, 12 minutes, 25 secondsdatabase in a more optimized because what a pool does, it maintains a set of connections. Instead of repeatedly
1:12:331 hour, 12 minutes, 33 secondsopening a new connection and closing it, it maintains a set of open connections, set of idle connections or whatever we call in the terminology of pools.
1:12:421 hour, 12 minutes, 42 secondsBasically a set of connections it has readym made for us. So when our server when our back end needs to interact with
1:12:491 hour, 12 minutes, 49 secondsour database what we do our server asks for a connection asks to borrow a single connection from our pool and it takes
1:12:591 hour, 12 minutes, 59 secondsthat connection and using that connection it makes the database query which is the result after it is done it gives the connection back to the pool.
1:13:071 hour, 13 minutes, 7 secondsSo after that instead of closing the connection after we are done with our query the pool keeps the connection open depending on your configuration uh it
1:13:151 hour, 13 minutes, 15 secondsdepends uh how long the pool will keep the connection open but it will keep the connection open for some time that you can assume so that the next time we want
1:13:251 hour, 13 minutes, 25 secondsto make a new database query it will reuse the same connection instead of creating a new connection to our database. By using this pool architecture we got rid of those two
1:13:331 hour, 13 minutes, 33 secondsproblems. Even when we are talking about uh database pooling, there are two types of pooling patterns. One is using
1:13:411 hour, 13 minutes, 41 secondsinternal what is say and the second one is external pooling. Internal pooling just means uh usually these days all the
1:13:501 hour, 13 minutes, 50 secondsmodern database drivers. They provide pooling at your applications level. they the database driver itself maintains a
1:13:581 hour, 13 minutes, 58 secondspool of connections and you interact with that pool to uh make database queries and give it back and all. It is called internal because it is specific
1:14:061 hour, 14 minutes, 6 secondsto your server and since in our modern uh web application structure we don't have a single server when we want to
1:14:141 hour, 14 minutes, 14 secondsscale we add multiple servers. So for each of these servers since we are using internal pooling they will have a pool
1:14:221 hour, 14 minutes, 22 secondsof connections. Now the problem with this is the way we configure our uh scaling the scaling of our server. This
1:14:291 hour, 14 minutes, 29 secondsis called horizontal scaling. When you add more instances of our server when our traffic spikes, right? So the one
1:14:371 hour, 14 minutes, 37 secondsscenario one problematic scenario here is let's say our traffic spikes at this point and uh our Kubernetes autoscaling
1:14:461 hour, 14 minutes, 46 secondsinfrastructure what it did it added two more instances. So each server maintains a pool of let's say uh 150 connections
1:14:551 hour, 14 minutes, 55 secondsat a time and since we added three instances that is 150 150 150 which is around 450 connection atoms that you can
1:15:041 hour, 15 minutes, 4 secondsassume or the 450 is the maximum amount of connection that we will be able to push to. Now the problem is our database
1:15:121 hour, 15 minutes, 12 secondscan only handle 300 connections and now the moment the traffic spikes again and
1:15:191 hour, 15 minutes, 19 secondswe push to let's say 400 connections between all these three instances of our back end of our server our database is
1:15:271 hour, 15 minutes, 27 secondsgoing to crash because we exhausted the pool limit and that is the reason we have external poolers. So for Postgress
1:15:341 hour, 15 minutes, 34 secondsa very popular external pooler is called PG bouncer. Take a look at PG bouncer. G bouncer a very lightweight connection
1:15:431 hour, 15 minutes, 43 secondspooler for posgress. It is also open source. You can take a look at this. But the whole idea of PG bouncer is let's say we explore the same scenario again.
1:15:531 hour, 15 minutes, 53 secondsWe have a traffic spike and our Kubernetes autoscaler added two more instances of servers. But this time
1:16:001 hour, 16 minutesinstead of each server having its own internal pool of connections, what happens? We configure an external PG
1:16:071 hour, 16 minutes, 7 secondsbouncer pooler which maintains a pool of let's say 250 or 300 connections and all
1:16:141 hour, 16 minutes, 14 secondsthe instances of our server they interact with this pooler. Since this is an external pooler, all of them have access to this using some kind of
1:16:221 hour, 16 minutes, 22 secondsnetworking. And this in turn deals with our database. And now we will not be exhausting our database limit because
1:16:291 hour, 16 minutes, 29 secondssince this single pool interacts with all the instances of our server, there will never be a scenario where we will
1:16:361 hour, 16 minutes, 36 secondsexhaust our connection pool without realizing because a spike in our traffic. So that is the difference between internal pooling and external
1:16:431 hour, 16 minutes, 43 secondspooling. When we are scaling, when we go to production, we usually prefer configuring an external pooler, something like PG bouncer as compared to
1:16:521 hour, 16 minutes, 52 secondsinternal pooling, especially if we are aware of our uh traffic spike patterns and with that we have covered some of
1:17:011 hour, 17 minutes, 1 secondthe important performance related concerns when we are talking about databases. The first one was N plus1
1:17:081 hour, 17 minutes, 8 secondsquery problem. The second one was the indexing strategy, what to do, what not to do. And the third one was the
1:17:151 hour, 17 minutes, 15 secondsoverhead of creating, establishing and destroying connections again and again and the importance of using pooling for
1:17:221 hour, 17 minutes, 22 secondsperformance. So by this point you have already optimized your queries, you have added all the appropriate indexes and
1:17:311 hour, 17 minutes, 31 secondsyou have configured your connection pool. But still your database is the bottleneck. Still you are seeing latency
Chapter 12: Caching Strategies & Invalidation
1:17:401 hour, 17 minutes, 40 secondsat your database level. Now at this point the obvious next step should be caching. Of course we have discussed a
1:17:481 hour, 17 minutes, 48 secondslot about caching in the caching video in this playlist. So we are not going to go too deep into the mechanics of
1:17:561 hour, 17 minutes, 56 secondscaching. But we'll still have to discuss caching since we are talking about performance and scaling. We cannot do
1:18:041 hour, 18 minutes, 4 secondsthat without mentioning caching since that is such an integral part of our performance or our systems performance.
1:18:111 hour, 18 minutes, 11 secondsThe idea of caching is beautifully simple which is store the results of any expensive operation. Let's say in our
1:18:201 hour, 18 minutes, 20 secondscase the expensive operation is the database layer. So whatever expensive operation whatever complex queries that
1:18:271 hour, 18 minutes, 27 secondswe are running here we take the result of this and we store it in radius or any kind of caching solution that you use.
1:18:341 hour, 18 minutes, 34 secondsSo the next time a request comes instead of going through all these complex queries we do a detour here and we check
1:18:421 hour, 18 minutes, 42 secondsif our caching layer already has the result of this particular complex query or not. If it has then we directly
1:18:491 hour, 18 minutes, 49 secondsreturn that response instead of going through this path which let's say takes around 500 milliseconds or let's say 800
1:18:561 hour, 18 minutes, 56 secondsmillconds. But if we return the same response from our caching layer it takes around 50 mconds. So with just one move
1:19:051 hour, 19 minutes, 5 secondswe were able to reduce the perceived latency from 800 mconds to 50 mconds.
1:19:121 hour, 19 minutes, 12 secondsThat's the part about caching that all of us all the engineers know this the very obvious use case of caching. But
1:19:201 hour, 19 minutes, 20 secondswhile we are discussing about caching, one of the most common disadvantages of using caching or one of the most
1:19:291 hour, 19 minutes, 29 secondsproblematic situation while using caching is cache invalidation. There is a famous code around here which is there
1:19:361 hour, 19 minutes, 36 secondsare only two difficult problems in programming. One is naming things, naming your variables, naming your functions, naming your classes. And the
1:19:451 hour, 19 minutes, 45 secondssecond one is cache invalidation. And that is not an exaggeration. If you have personally implemented multi-layer
1:19:531 hour, 19 minutes, 53 secondscaching in your system, cache invalidation is a very difficult problem because of the fact that it touches upon
1:20:001 hour, 20 minutesso many layers starting from your servers to CDNs, your client's browsers and whatever comes between that things
1:20:081 hour, 20 minutes, 8 secondslike reverse proxy and all these things when the actual data for example in our case when the result of this particular
1:20:171 hour, 20 minutes, 17 secondscomplex query which we were running through SQL on top of our database. This data, this underlying data actually changes. We cannot serve the same old
1:20:261 hour, 20 minutes, 26 secondscached data anymore. We have to invalidate that cache somehow and keeping this cache data in sync with our
1:20:351 hour, 20 minutes, 35 secondsoriginal data which lives in our database. That is the difficult problem that we are talking about. So in order to deal with cache invalidation, we have
1:20:441 hour, 20 minutes, 44 secondsprimarily two techniques that we regularly use. The first one is timebased expiration and the second one
1:20:501 hour, 20 minutes, 50 secondsis event based invalidation. First one is time based invalidation and second one is event based invalidation. Time based invalidation is pretty
1:20:591 hour, 20 minutes, 59 secondsstraightforward. We decide beforehand that we want to keep this cache valid for this amount of time. Let's say for 5
1:21:081 hour, 21 minutes, 8 secondsminutes or 10 minutes. After this amount of time, this cache should expire and the next time a new request comes, we
1:21:161 hour, 21 minutes, 16 secondsshould consult with the original source of data instead of taking the cash data.
1:21:201 hour, 21 minutes, 20 secondsThat's what we mean by time based invalidation. But of course the problem here with time based invalidation is
1:21:271 hour, 21 minutes, 27 secondsfiguring out the optimal amount of time for our expiration for our automatic expiration which depends on our users
1:21:341 hour, 21 minutes, 34 secondsaccess patterns the frequency with which our API is hit and that again differs from endpoint to endpoint and from
1:21:421 hour, 21 minutes, 42 secondsservice to service. So we have to take into account a lot of these things before deciding on the optimal amount of time for automatic cache invalidation.
1:21:521 hour, 21 minutes, 52 secondsThe second technique that we have is event based invalidation. This one is much more simpler. This basically means
1:21:591 hour, 21 minutes, 59 secondsthat every time we make a change to our original data, for example, let's say we were caching the result of a user's
1:22:081 hour, 22 minutes, 8 secondsprofile. So every time an update operation happens on top of this user's profile every time the user updates
1:22:161 hour, 22 minutes, 16 secondstheir name their email or any kind of preference in that same endpoint in that same handler code after updating the
1:22:241 hour, 22 minutes, 24 secondsuser's data in our database we go ahead and we invalidate this cache or we just delete this cache. So the next time we
1:22:321 hour, 22 minutes, 32 secondshit the get endpoint for getting our user profile, we'll check if there is a cache entry for this user's profile. And
1:22:401 hour, 22 minutes, 40 secondssince we have already deleted this cache entry since there was an update operation on top of user's profile, we do not find a cached entry. And because
1:22:481 hour, 22 minutes, 48 secondsof that, we consult our original source which is a database and we fetch the user's details from the database and return it in the response. And this way
1:22:561 hour, 22 minutes, 56 secondswe do not have to guess. We do not have to predict the optimal amount of time for automatic invalidation and we know
1:23:041 hour, 23 minutes, 4 secondsexactly at what point we need to invalidate the cache. But another small problem with this is at your at code
1:23:121 hour, 23 minutes, 12 secondslevel at every instance where you are updating your user's profile data you have to remember to also invalidate your
1:23:201 hour, 23 minutes, 20 secondscache since there is no automatic expiry. If you forget even one instance where you are not invalidating the cache
1:23:281 hour, 23 minutes, 28 secondsthen there is a risk of showing stale data to your user. So both of these methods have their pros and cons. That's about the problem of cache invalidation.
1:23:381 hour, 23 minutes, 38 secondsNow talking about caching where does your cache actually live? What is the location of your cache? Now here there
1:23:451 hour, 23 minutes, 45 secondsare two options. The first one is called local caching and the second one is distributed caching. Local caching
1:23:531 hour, 23 minutes, 53 secondsbasically means that instead of storing your cache in any external service, you create a data structure, something like
1:24:021 hour, 24 minutes, 2 secondsa dictionary or a map and you cache whatever values that you want to cache inside that map and you keep that in
1:24:091 hour, 24 minutes, 9 secondsyour own server's memory. But the problem with that is if you have 10 instances of your server, each server will hold a map which will maintain its
1:24:181 hour, 24 minutes, 18 secondsown local cache. Now there are 10 different server instances and for each server there is a copy of it own local
1:24:271 hour, 24 minutes, 27 secondscache. Now you have the problem of cache inconsistency between all these 10 servers. When we say distributed
1:24:341 hour, 24 minutes, 34 secondscaching, what do we mean by using an external service something like radius or memcached whatever external service
1:24:421 hour, 24 minutes, 42 secondsthat you typically use? There is also the modern option which is called Valky.
1:24:471 hour, 24 minutes, 47 secondsThe advantage of using a distributed caching service or an external caching services. Now even if you have 10
1:24:551 hour, 24 minutes, 55 secondsinstances of your server, all of them are communicating with the same caching server, right? So you don't have the problem of cache inconsistency anymore.
1:25:051 hour, 25 minutes, 5 secondsBut the con here is getting the value of cache now requires a network round. The
1:25:121 hour, 25 minutes, 12 secondsdistance between this and this can cause some amount of latency here. When it is in memory caching, it is almost instant.
1:25:191 hour, 25 minutes, 19 secondsWe are talking about 2 to 3 milliseconds of latency depending on how large your payload is and what kind of
1:25:261 hour, 25 minutes, 26 secondsserialization that you use. But when there is a network roundtrip involved, even if it is an internal network, we are still talking about 50 mconds of
1:25:351 hour, 25 minutes, 35 secondslatency at least. So what many systems use, they use what we call as tiered caching, a small local cache for the
1:25:441 hour, 25 minutes, 44 secondshottest data. And by hottest data we mean the data that is of course this will differ depending on what kind of
1:25:511 hour, 25 minutes, 51 secondscaching algorithm that you're using whether you are taking into account the last used value or the most frequently
1:25:581 hour, 25 minutes, 58 secondsused value as a but the hottest data is in the sense the data that is in demand the most that is kept in the local cache
1:26:061 hour, 26 minutes, 6 secondsand as an upstream server to that we have our distributed cache something like radius. So when some function, some
1:26:141 hour, 26 minutes, 14 secondsrequest needs some kind of data, it first goes to the local cache, checks if the local cache has it or not, and then it goes to the global cache or the
1:26:231 hour, 26 minutes, 23 secondsexternal cache. And depending on the request configuration, depending on our algorithms configuration, after it
1:26:301 hour, 26 minutes, 30 secondsfetches the cached item from our global cache, it can decide whether to store that value in our local cache or not depending on how hot that data is.
1:26:411 hour, 26 minutes, 41 secondsAnother important thing when talking about caching is the caching patterns.
1:26:461 hour, 26 minutes, 46 secondsPrimarily we use three kinds of patterns. Cash aside, right through then right behind. Caching pattern basically
1:26:531 hour, 26 minutes, 53 secondsmeans that at what point do we actually go ahead and cache the data? How do we decide which pattern that we should use?
1:27:021 hour, 27 minutes, 2 secondsAnd to answer that question over the time people have come up with different different techniques and depending on what kind of access pattern that your
1:27:111 hour, 27 minutes, 11 secondsapplication has, what kind of access pattern that your users have and what kind of access pattern that that particular endpoint has, you will end up
1:27:201 hour, 27 minutes, 20 secondsusing either of these three or more caching patterns. Now the first one which is the cash aside pattern. This is
1:27:271 hour, 27 minutes, 27 secondsthe mostly used pattern. This is the pattern that we implement even if we don't know that this is the name of that pattern which is the cash aside pattern
1:27:361 hour, 27 minutes, 36 secondswhich basically means that let's say we have our database here there is a complex query that need to run for our
1:27:431 hour, 27 minutes, 43 secondsendpoint which is / users/ user ids in this case two. So the request comes first it checks our caching layer let's
1:27:521 hour, 27 minutes, 52 secondssay this is our caching layer. First, it checks if the result of this user's profile is inside our cache or not. If
1:28:011 hour, 28 minutes, 1 secondit is found inside the cache, then it is returned as a response immediately. If it does not find it in the cache, then
1:28:081 hour, 28 minutes, 8 secondsit consults our database. It runs this complex query, finds the result, saves it in the cache, and then finally
1:28:151 hour, 28 minutes, 15 secondsreturns the response. Similarly, when some kind of update operation happens [clears throat] on this user, our application code explicitly goes ahead
1:28:241 hour, 28 minutes, 24 secondsand deletes that particular cache entry or invalidates that particular cache entry so that the next time a new
1:28:311 hour, 28 minutes, 31 secondsrequest comes for the get endpoint of our users, it does not find a cache entry so that it goes to the database
1:28:381 hour, 28 minutes, 38 secondsand finds fresh data so that we never end up serving stale data to our users.
1:28:441 hour, 28 minutes, 44 secondsThis whole pattern is called the cache aside pattern or the lazy loading pattern is the mostly used pattern in
1:28:511 hour, 28 minutes, 51 secondsbackend engineering and also the most intuitive pattern. Same when we say write to it means that instead of
1:28:581 hour, 28 minutes, 58 secondsinvalidating or deleting the entry in our cache every time a user's information is updated in our database what happens every time a write
1:29:061 hour, 29 minutes, 6 secondsoperation is completed on our database what we do instead of just updating the database and invalidating our cache this
1:29:141 hour, 29 minutes, 14 secondspattern updates both the cache and the database at the same time. So instead of invalidating it just updates the cache
1:29:211 hour, 29 minutes, 21 secondsentry and that's why we call it write through cache. The advantage of this is obviously there is never a cache miss.
1:29:281 hour, 29 minutes, 28 secondsWe are always going to find a cache entry for our users profile details. But the disadvantage for this is our write
1:29:371 hour, 29 minutes, 37 secondsoperation takes a few milliseconds more because we need to write to our database and to our caching layer at the same
1:29:441 hour, 29 minutes, 44 secondstime before we can return a successful response. And finally we have write behind. This takes a clever approach
1:29:521 hour, 29 minutes, 52 secondssince in the earlier approach there was the problem of latency because we had to write both to our database layer and our caching layer before we returned a
1:30:001 hour, 30 minutessuccessful response. What happens in the write behind pattern is whenever there is an update operation in this case let's say we are updating the name of
1:30:091 hour, 30 minutes, 9 secondsthe user. So instead of updating both the database and our caching layer, what we do? We update our caching layer.
1:30:151 hour, 30 minutes, 15 secondsSince updating any kind of operation on our caching layer is extremely fast, we finish this operation and return a
1:30:231 hour, 30 minutes, 23 secondssuccessful response and asynchronously update the value in our database. Now with this pattern, we can mitigate the
1:30:301 hour, 30 minutes, 30 secondsrisk of latency of updating both the database and the caching layer. But the problem with this is if for some reason our database operation fails. Now our
1:30:401 hour, 30 minutes, 40 secondscaching layer and our database layer are in inconsistent state. So those are a few caching patterns that you should be
1:30:471 hour, 30 minutes, 47 secondsaware of while thinking about scaling and performance. One last topic that we should cover under the caching section
1:30:561 hour, 30 minutes, 56 secondsis the number which we call as cash hit rate. This particular metric basically says that what percentage of your
Chapter 13: Cache Hit Ratio
1:31:051 hour, 31 minutes, 5 secondsrequests are successfully able to get the information that they want from our caching layer and how many of them are
1:31:131 hour, 31 minutes, 13 secondsnot able to get that information and they have to consult the original source. If you say you have 90% cache it
1:31:201 hour, 31 minutes, 20 secondsrate, it means that 90% of your requests are able to successfully get a response from the caching layer and only 10% of
1:31:291 hour, 31 minutes, 29 secondsthe requests have to get to the original source which is our database since they did not find the response that they were
1:31:371 hour, 31 minutes, 37 secondslooking for from the caching layer. Of course, 90% is a very good cach rate for a system. If you have very low cash
1:31:441 hour, 31 minutes, 44 secondsrate, if you have cash rate of something like 20%. It means that even though you have implemented a caching layer, but
1:31:511 hour, 31 minutes, 51 secondsyour caching algorithm or your caching pattern, there is an issue somewhere that you need to find and fix. So what
1:31:581 hour, 31 minutes, 58 secondsare the factors that actually affect our cached ratio? Some of the important ones are first is your TTL, the automatic
1:32:071 hour, 32 minutes, 7 secondsexpiry property that we set on our cash entries. If you have a very large TTL then that will in turn affect your cash
1:32:151 hour, 32 minutes, 15 secondsat leio because since a lot of items are living in your cash for a long time there is a good chance that they will
1:32:241 hour, 32 minutes, 24 secondsget a hit sometime in the future. But with a large TTL there is also the risk of stailness. If you set a very large
1:32:311 hour, 32 minutes, 31 secondsTTL let's say something like 7 days then that completely defeats the purpose of setting a TTL in the first place. Now you have to actively fight the problem
1:32:401 hour, 32 minutes, 40 secondsof stailness. The second factor for your cache it rate is the cache size. This matters because the larger your memory
1:32:481 hour, 32 minutes, 48 secondsis the larger your caches size is the more amount of data that it can hold and the more amount of hit that it can take
1:32:561 hour, 32 minutes, 56 secondsright it is pretty obvious. Third is your data access patterns. If you don't understand which endpoints of your
1:33:041 hour, 33 minutes, 4 secondsapplication of your back end are frequently accessed and at what time these endpoints are frequently accessed
1:33:111 hour, 33 minutes, 11 secondsbasically if you don't understand your users behavior then your caching algorithm your caching patterns your
1:33:181 hour, 33 minutes, 18 secondscaching strategy is not going to work and you will not see a very good cash hit ratio something like 80% or 70%.
1:33:261 hour, 33 minutes, 26 secondsSince you don't understand your users and the cash hit ratio directly depends on how deeply you understand the
1:33:331 hour, 33 minutes, 33 secondsbehavior of your platform at least the behavior of your users or their access patterns. So that is another factor that
Chapter 14: Vertical Scaling (Scaling Up)
1:33:401 hour, 33 minutes, 40 secondsaffects your cachid ratio and that's all about caching. Now moving on, let's talk a little bit about scaling directly
1:33:481 hour, 33 minutes, 48 secondsinstead of all the factors that affect scaling. Let's talk directly about scaling a little bit. Since this is a
1:33:551 hour, 33 minutes, 55 secondsvideo about scaling and performance literally we have to talk about the the obvious parts the standard textbook
1:34:041 hour, 34 minutes, 4 secondsanswers of scaling which is vertical scaling and horizontal scaling. Now to reach there the primary question that
1:34:121 hour, 34 minutes, 12 secondsleads us there is your application runs on top of servers and as your traffic
1:34:191 hour, 34 minutes, 19 secondsgrows as your user base grows those servers and the resources that these servers have they start becoming
1:34:271 hour, 34 minutes, 27 secondsinsufficient and over the time you'll need more and more and more capacity. So how do you actually get it? To answer
1:34:341 hour, 34 minutes, 34 secondsthis particular question, how do you get more and more capacity? That's where we have come up with these two broad categories of scaling. So there are two
1:34:431 hour, 34 minutes, 43 secondsfundamental approaches of scaling. The first one is vertical scaling. Second one is horizontal scaling. Now vertical
1:34:511 hour, 34 minutes, 51 secondsscaling, this is also called as scaling up. So you can imagine it as scaling up
1:34:591 hour, 34 minutes, 59 secondsin the sense increasing the height of your server or making your server more and more powerful. So that is one intuitive way of imagining vertical
1:35:071 hour, 35 minutes, 7 secondsscaling which basically means that you take your old server and in order to make that a little more powerful you replace that with a bigger server with a little more powerful server literally.
1:35:181 hour, 35 minutes, 18 secondsAnd how do you do that? using a couple of obvious hardware upgrades. First, CPU. You can go ahead and add more and
1:35:261 hour, 35 minutes, 26 secondsmore cores 2 4 8 etc. Second, memory, which means your random access memory and your primary memory, whatever you
1:35:351 hour, 35 minutes, 35 secondscall it, the fastest kind of memory. You go ahead and add more and more memory to it. So, initially, if it was 2 GB, you
1:35:421 hour, 35 minutes, 42 secondsmake it 4 GB, then 8 GB, then 16, then 28, 32, whatever your server's needs are. Third, you can also scale it up by
1:35:501 hour, 35 minutes, 50 secondsstorage. If previously you had 30 GB of storage, you make it 300 GB, then 1 DB and so on. Fourth is the network card.
1:36:001 hour, 36 minutesOf course, in storage, you can also go ahead with SSDs, NVM SSDs, etc., which offer a much faster access time with
1:36:081 hour, 36 minutes, 8 secondsmodern technologies. And lastly, the network card, the modern network cards which offer 10 Gbps and all which will
1:36:161 hour, 36 minutes, 16 secondsoffer you more capability to handle internet traffic. Now the beauty of vertical scaling or just adding more and
1:36:251 hour, 36 minutes, 25 secondsmore power to your server is its simplicity and the intuitiveness. Your architecture, your systems architecture,
1:36:321 hour, 36 minutes, 32 secondsyour your backends architecture, it does not change at all. You don't have to think about statelessness and all this
1:36:401 hour, 36 minutes, 40 secondsdifferent code level stuff. Just go ahead and upgrade your machine. As simple as that. Your code does not change. And a server with twice as many
1:36:491 hour, 36 minutes, 49 secondsCPUs as compared to before can handle roughly twice as many requests. Right?
1:36:541 hour, 36 minutes, 54 secondsThat's just simple math. Same for the memory. A server with twice as much RAM can cache in local twice as much data.
1:37:021 hour, 37 minutes, 2 secondsRight? everything you can just go ahead and multiply with two. Your capacity is literally multiplied by two depending on how you are upgrading. If you are if you
1:37:101 hour, 37 minutes, 10 secondshad 16 GB of RAM and you made it 32GB, now we can say your caching capacity has been increased the multiple of two. And
1:37:191 hour, 37 minutes, 19 secondsfor this simplicity and the intuitiveness for a lot of applications, vertical scaling makes a lot of sense.
1:37:271 hour, 37 minutes, 27 secondsAnd even if you take a look at it economically, a server with twice as much power typically costs less than two
1:37:351 hour, 37 minutes, 35 secondsservers of half of its size. And on top of that, you also avoid the operational overhead of managing multiple machines
1:37:441 hour, 37 minutes, 44 secondswith things like security, backup and maintenance, configuring load balancers and handling distributed state. There is a lot of complexity when we are going to
1:37:531 hour, 37 minutes, 53 secondstalk about horizontal scaling or adding more instances to your server. Now the question is if vertical scaling is so
1:38:001 hour, 38 minutessimple and it is so intuitive why is not every company doing this? Why is not every single engineer is doing it? And
1:38:081 hour, 38 minutes, 8 secondsthe answer to that is vertical scaling has hard limits. What kind of limits?
1:38:141 hour, 38 minutes, 14 secondslimits because no matter how much money that you spend there is always going to be a ceiling on how powerful a machine
1:38:231 hour, 38 minutes, 23 secondscan be and that ceiling is at the hardware level because cloud providers even if you take a look at GCP or
1:38:321 hour, 38 minutes, 32 secondsdigital ocean whatever that you're using they do offer very large instances depending on your use case but at some
1:38:401 hour, 38 minutes, 40 secondspoint you are going to reach the biggest machine that they offer with let's say 32 cores or whatever the biggest machine
1:38:471 hour, 38 minutes, 47 secondsof Aless is and what do you do after that if you need more capacity if you're getting more user traffic if you're
1:38:541 hour, 38 minutes, 54 secondsgetting more requirements to scale even after that what do you do you cannot scale vertically any further there is a
1:39:011 hour, 39 minutes, 1 secondhard limit and you have already hit that limit the second thing the first thing is the hard limit the second thing is
1:39:081 hour, 39 minutes, 8 secondsthe single point of failure which means that if one very powerful server with 32
1:39:161 hour, 39 minutes, 16 secondscores with 96 GB of RAM you have a very powerful a beast of a machine but if
1:39:231 hour, 39 minutes, 23 secondsyour server crashes for some reason maybe it is a a dependency related issue or some kind of issue servers crash
1:39:301 hour, 39 minutes, 30 secondsevery day for a lot of reasons so let's say this vertical server that you have which is very powerful in itself but it
1:39:371 hour, 39 minutes, 37 secondscrashes for some reason and for that whole window let's say your application crashed for 2 hours when you are not
1:39:451 hour, 39 minutes, 45 secondsavailable. For those 2 hours, your application, your platform is completely unavailable. Your service is completely
1:39:521 hour, 39 minutes, 52 secondsunavailable. Of course, you can mitigate this particular risk of unavailability with things like standby servers or
Chapter 15: Horizontal Scaling (Scaling Out)
1:40:001 hour, 40 minutesautomatic failovers. But still the fact remains that one single server does not matter how powerful, it creates this
1:40:091 hour, 40 minutes, 9 secondsrisk of single point of failure. And the last thing is no geoic distribution which means that even
1:40:161 hour, 40 minutes, 16 secondsthough your server has 32 cores 96 GB of RAM but let's say your server resides in USA and 40% of your user base is in
1:40:261 hour, 40 minutes, 26 secondsIndia what happens then 40% of your user base they experience increased amount of latency as compared to the 60% of your
1:40:351 hour, 40 minutes, 35 secondsuser base. Even though this is one of the major chunks of your user base, since you have a single server which is a vertical server, even though a very
1:40:431 hour, 40 minutes, 43 secondspowerful server, you cannot do anything to decrease this latency that your users regularly experience. Because of all
1:40:511 hour, 40 minutes, 51 secondsthese things, even though vertical scaling makes a lot of sense, vertical scaling is very intuitive and it is very simple. does not require any kind of
1:41:001 hour, 41 minutesprogramming complexity, core level complexity or management maintenance level complexity. There are major disadvantages here. That's why the
1:41:091 hour, 41 minutes, 9 secondsmajority of the tech community or companies have moved towards the other solution of scaling which is horizontal
1:41:181 hour, 41 minutes, 18 secondsscaling which takes the completely different approach. Instead of taking one machine and adding more and more and more powerful to that machine, making it
1:41:271 hour, 41 minutes, 27 secondsscale vertically, what horizontal scaling does, instead of instead of adding more and more powerful servers by replacing the existing servers, we just
1:41:351 hour, 41 minutes, 35 secondsadd more instances, more counts of that same server horizontally, which means all these servers work together to cater
1:41:441 hour, 41 minutes, 44 secondsto our growing user traffic. Instead of one powerful machine serving all your user base, you have multiple mediumsized
1:41:531 hour, 41 minutes, 53 secondsmedium powerful machine serving your whole user base. There are also some very clear theoretical advantages here. And I say theoretical for a reason.
1:42:011 hour, 42 minutes, 1 secondWe'll come back to this. One of the theoretical advantage, the mathematical advantage is if one server can take,000
1:42:081 hour, 42 minutes, 8 secondsrequests per second, then if you have five servers, then you have the capability to take 5,000 requests per second. one of the clear wins, one of
1:42:171 hour, 42 minutes, 17 secondsthe clear advantages of horizontal scaling. Same way if suddenly you have a big campaign coming, then the only thing
1:42:241 hour, 42 minutes, 24 secondsthat you have to do is add more number of servers or more number of instances.
1:42:291 hour, 42 minutes, 29 secondsIf you need more, just keep adding, keep adding, keep adding. You can just keep scaling horizontally as much as possible. You never ever hit a hard
1:42:371 hour, 42 minutes, 37 secondslimit because there is no limit on how many servers that you can configure to work together to serve your user base or
1:42:461 hour, 42 minutes, 46 secondsyour user traffic. The other advantage is the redundancy which means that if one of your server fails then it has no
1:42:551 hour, 42 minutes, 55 secondseffect on your user traffic. Your services do not stop because whatever user traffic that you have at that moment they get equally distributed
1:43:041 hour, 43 minutes, 4 secondsamong all the other service all the other instances that are available. Even though one of your instance go down there are other instances to take its
1:43:131 hour, 43 minutes, 13 secondsplace to serve to your traffic. Third thing which was one of the major disadvantage of vertical scaling was
1:43:201 hour, 43 minutes, 20 secondsagain geographic distribution. Since you are just adding more and more servers to your stack horizontally, what you can
1:43:281 hour, 43 minutes, 28 secondsdo, you can add all these instances from different different geographic locations and they can together form a network and
1:43:351 hour, 43 minutes, 35 secondsusing some technology something like a load balancer which we'll talk about in a little bit which will take a request
1:43:421 hour, 43 minutes, 42 secondsand depending on the user's location it will pass that request to the nearest server. And because of this setup, you
1:43:501 hour, 43 minutes, 50 secondscan have minimum amount of latency in serving your users. That is another clear win for horizontal scaling. Now
1:43:581 hour, 43 minutes, 58 secondscoming to the disadvantages. Of course, there cannot be only pros and pros of horizontal scaling. If that was the
1:44:051 hour, 44 minutes, 5 secondscase, then we wouldn't have even mentioned the existence of vertical scaling, right? Everyone would have just gone and implemented horizontal scaling.
1:44:141 hour, 44 minutes, 14 secondsNow the disadvantages of horizontal scaling lies in its complexity. The same complexity that vertical scaling
1:44:221 hour, 44 minutes, 22 secondscompletely avoids. One of the primary question the one of the first questions that you have the moment you start
1:44:291 hour, 44 minutes, 29 secondsadding one more instance of your server or two more instant or 10 more instance is how do you distribute the requests among all your servers. What you need?
1:44:381 hour, 44 minutes, 38 secondsYou need some kind of a load balancer.
1:44:421 hour, 44 minutes, 42 secondsNow that is introduction of a completely new component, a completely new element in your stack, in your network stack, in
1:44:491 hour, 44 minutes, 49 secondsyour infrastructure stack. And the addition of a new element means that addition of more complexity in your infrastructure. So by using a load
1:44:581 hour, 44 minutes, 58 secondsbalancer, you can distribute the traffic among all your servers. Now that you have a load balancer, you also need to choose what kind of load balancing
1:45:071 hour, 45 minutes, 7 secondsalgorithm that you want to go with, right? Another decision that you have to make, another choice that you have to make. Then the next question is how do
1:45:151 hour, 45 minutes, 15 secondsyou keep all your servers in sync? For example, if the user updates, the user goes ahead and updates its name in
1:45:241 hour, 45 minutes, 24 secondsserver one, then how does the server two know that there was an update for the user in server one? Next question is
1:45:321 hour, 45 minutes, 32 secondswhat happens when the network the network that keeps all these servers connected that enables all these servers to communicate with each other. What
1:45:411 hour, 45 minutes, 41 secondshappens when this network fails? How do these servers communicate with each other? And in turn, what if they start making conflicting decisions? Since this
1:45:501 hour, 45 minutes, 50 secondscommunication medium failed, they will start making decisions which might be redundant with the other server or it might be conflicting with the other
1:45:581 hour, 45 minutes, 58 secondsserver. or what happens when you have let's say three server instances and one of the server instances dies. How do you
1:46:061 hour, 46 minutes, 6 secondsknow that this particular server is not available anymore and how do you pick that particular incident and how do you
1:46:131 hour, 46 minutes, 13 secondsdecide at what point we need to route the request to these two servers and stop routing the request to this server
1:46:201 hour, 46 minutes, 20 secondsand how do you decide at what point we need to start routing the request back to this server the moment it starts coming online. That is another question
1:46:291 hour, 46 minutes, 29 secondsthat you might ask. Of course, all these questions that I mentioned here, all of them have answers. We have already figured out the answers to all these
1:46:371 hour, 46 minutes, 37 secondsquestions. But all these answers are complex and they involve some amount of tradeoff because we are talking about
1:46:461 hour, 46 minutes, 46 secondsdistributed computing here. We are talking about distributed systems and distributed systems they do not really
1:46:531 hour, 46 minutes, 53 secondsget rid of problems for us. they just transform one set of problem to a completely different set of problems by
1:47:001 hour, 47 minutesmaking a certain amount of trade-off and sometimes these new set of problems are more favorable to us as compared to the
1:47:091 hour, 47 minutes, 9 secondsoriginal set of problems and that's why original set of problems and sometimes the original set of problems are more solvable as compared to the new set of
1:47:181 hour, 47 minutes, 18 secondsproblems and using this comparison of which set of problems that you want to deal with which set of questions that you want to answer.

Sync to video time
```
