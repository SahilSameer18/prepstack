# Video 24 (source 23) — Object Storage - Everything You Need to Know: Part -1

- Creator: Sriniously.
- Playlist entry/source label: 24 / 23 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 1:29:29 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `9e739009-5ecc-4025-8536-ca2236d15ac2`), including 27 chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.
- Mixed page capture: the supplied paste also contains navigation, a description/topic and timestamp index, comments, and recommended-video listings. These are preserved as source context, not treated as transcript speech or verified claims. The transcript begins at `Chapter 1: Introduction: the backend you already have`.

## Supplied page text and transcript

```text


IN

Skip navigation
sriniously backend playlist




Create

1

Avatar image
History
Playlists
Watch Later
23. Object Storage - Everything You Need to Know: Part -1
Auto-dubbed
Sriniously
Sriniously
95.4k subscribers

Subscribe

895




45,344 views  27 Aug 2026  23k hype points
A comprehensive guide to object storage for backend engineers. Why it exists, what an object really is, and how a file actually gets from a browser into a bucket.

We cover:
Why the naive design (save to disk, store the path) breaks in production
The six problems object storage exists to solve
Block storage vs file systems vs object storage
What an object is: key, value, system and user metadata
Why folders are an illusion, and how to design a key
The data plane and the metadata plane
Eleven nines: replication vs erasure coding
Conditional writes: If-None-Match, If-Match and the 412
Pre-signed URLs, POST policies, the two-phase upload flow and CORS

Timestamps:
0:00 Introduction: the backend you already have
0:51 The naive design: save the file, store the path
3:54 Where it breaks: size, memory and the 4 GB video
6:51 Ephemeral disks and three instances
9:54 Why object storage exists
10:39 Problem 1: the disk is ephemeral
13:50 Problem 2: horizontal scaling
18:05 Problem 4: durability
20:29 Problem 5: downloads through your server
25:03 Three kinds of storage: block, file, object
31:25 Object storage: the interface
32:29 The trade-offs, and what you get back
38:06 What an object actually is
39:46 Folders are an illusion
43:52 Designing the key
49:12 Behind the interface: the two planes
56:34 Eleven nines and erasure coding
59:37 The metadata plane
1:03:09 Conditional writes: If-None-Match and If-Match
1:10:32 Getting the file in: two architectures
1:11:43 The buffering trap, and streaming
1:15:35 The ceiling you cannot stream past
1:16:42 Pre-signed URLs
1:20:54 The hole in a signed URL: POST policies
1:24:42 The two-phase flow: telling your database
1:26:50 Cleanup: the uploads that never finish
1:28:21 CORS

Join the Discord community:   / discord  

#backend #nodejs #golang #softwareengineering
Sriniously examines the common, yet problematic, approach of storing user files directly on a server's local file system. The discussion explores why this method fails in scalable, containerized environments and introduces object storage as a specialized solution to handle data durability, horizontal scaling, and the challenges of managing large files in modern backend architectures.
Summary

Ask
Get answers, explore topics and more

Ask questions
Chapters

View all
Transcript
Follow along using the transcript.


Show transcript
Video details
Date
27 Aug 2026
Views
45,344
Likes
895
164 Comments
sahil sameer siddique
Add a comment…

@KaiDeep-e2o
4 months ago
Sir, on the 8th lecture, I was thinking today about “7 months, sir, not uploading,” and thought, “Is he well?” And in the night, you dropped this. Very, very much thank you. Very few people have mastery in backend, and I can say you are one of them.

Thank you very much. Much respect.

One request: I know this video requires a lot of effort, and the knowledge is very vast, but please upload more frequently.

25


Reply


6 replies

@disastermaster4226
4 months ago
Can argue that I Never waited so restlessly for anything else in life

51


Reply


@MustafizurRahamanChowdhury
4 months ago
The backend legend is back...plz complete this playlists. ❤❤

23


Reply


@SaniKumar-i4b1g
4 months ago
Wake up , Mr. Srinivas just dropped another masterpiece

14


Reply


@pavbyte
4 months ago
A video after 7 months, much awaited though

12


Reply


@xanity-07
4 months ago
It takes so much effort to actually create this type of content its not just "moving on to the next topic" I say this as a whole we very much appreciate your efforts to educate us on becoming better engineers.

10


Reply


@0bugs_bunny
4 months ago
part -1?
Bro, please post more often, and also playlist stuffs.
Love your teaching

11


Reply


@khanhuzaif4986
4 months ago
Sir your vids are like promotional events of big companies we are so addicted to it that we were waiting for one every day.

5


Reply


@rogxbeast7743
4 months ago
The quality has gotten way better 

7


Reply


@suryaprakash-sh5bf
3 months ago
bro what are you using to make your vids , like the animation and drawing part , any specific tool ?



Reply


@MrPaaradoxx
3 months ago
1:22:28 We can even enforce the mime type right? Like it can be a single png/jpeg file & not anything else.



Reply


@aarushrathore1276
4 months ago
okay not now but in future i will be going deep into backend and dist systems, i wanted to know how much breadth and depth this playlist covers, would be helpful if you guys can give wrt some sde level but i plan to do ddia and database internals book alongside this too. Also i understand that there is no learning until you build things and that is why what i will do but just wanted to get an idea about the scope of the playlist. Because i will go into GO (no pun intended) in depth (partially because MIT course on dist systems has assignments in GO ) but apart from it I want to be competent enough to take on large scale tasks/codebases or project (which is suppose comes after experience, I just want to speed it up :).

1


Reply


@socialmedia5173
4 months ago
what tool are you using here for recroding and how remotion is working here? how the slides are moving as you talk?



Reply


@rehanbhatti5843
4 months ago
which tool u used for this video?



Reply


@shivamdeolankar4453
3 months ago
Can you provide a checklist for each of the topic names in a separate website for all videos so anyone revising can go through quick overview any day later.



Reply


@manthansinghshekhawat
4 months ago
Hey, the video quality keeps getting better. You're one of the gems of this community — thanks for all your hard work and support. Keep it up!

3


Reply


@azadhussain9245
3 months ago
27:28 i think Blob storage supports concurrent access by multiple machines. It is not limited to one machine at a time.



Reply


@prathammsinghh
2 months ago
Implementation playlist of nodejs and golang



Reply


@milanprajapati7729
1 month ago
Awesome content, really helpful.
Can you share the notes from these lectures that you used to teach us.



Reply


@the_ritesh_patel
1 month ago
day 20 of learning backend



Reply

    
Transcript


Search transcript

Chapter 1: Introduction: the backend you already have
0:000 secondsOkay, so far we have talked about a lot of things. You have built a back end and it works well on a lot of ends. It has
0:099 secondsauthentication, it has database, it has your handlers, your services, your repositories, pretty much everything
0:1616 secondsthat we have discussed so far in this playlist. Now let's imagine a real life scenario where a new requirement comes
0:2424 secondsin for your back end. And what is that requirement? pretty straightforward and practical. You have users in your
0:3333 secondssystem. You have users in your database and they need to upload files and the files can be for many reasons but let's
0:4242 secondsimagine a very basic scenario. They want to update their profile picture, right?
0:4646 secondsThat's the whole requirement of why they need to upload files. Now starting from there if you want to implement this
Chapter 2: The naive design: save the file, store the path
0:5454 secondslet's follow our intuition without knowing the right way without uh knowing what is the production grade way and
1:031 minute, 3 secondswhat is the textbook way what comes to our mind what is the intuitive way what is the naive way of doing this we are
1:111 minute, 11 secondsgetting a file and we need to store it somewhere the first thing that will come to our mind is that you will take Take
1:201 minute, 20 secondsthat file and you'll take it how the front end browser sends you the file using something called as form data which is what we use for sending files.
1:311 minute, 31 secondsThen you extract that from the request from the form data and you save it somewhere in your local file system.
1:391 minute, 39 secondsWhy? Because it is a file and where do we save files in our local file system?
1:441 minute, 44 secondsbecause we are running a back end on top of a system, a physical system which has its own memory. It has its own CPU and
1:521 minute, 52 secondsits own storage. So naturally we have it in the storage which is a file system.
1:591 minute, 59 secondsSo assuming it is a Linux file system because that's where most of the servers are deployed. It can be something like a
2:052 minutes, 5 secondsFS or ext4 or any typical file system that you might encounter in the wild.
2:112 minutes, 11 secondsAfter saving the file somewhere in our local file system, the next obvious thing to do is record where we stored
2:192 minutes, 19 secondsit. After the user has uploaded the file, naturally the next request is going to be to fetch the file back so
2:262 minutes, 26 secondsthat the browser can render it and they can see the profile picture in their page. So we need to record the path of
2:352 minutes, 35 secondswhere we stored that file in our back end. So we save the file in the file system, record the path in a database
2:422 minutes, 42 secondsand we are done. This is the most intuitive and naive way we can imagine of handling files in a typical back end.
2:512 minutes, 51 secondsAnd from my very obvious stone, you have probably already guessed that this is the wrong way. But let's keep at it.
3:003 minutesLet's let's still humor ourselves and see how and where it goes. And I have to
3:063 minutes, 6 secondsmention here that even right after storing it in the next second when the user requests a file back there is a
3:143 minutes, 14 secondsvery good chance that our whole flow our whole intuition breaks here which I'll come back to for the sake of the
3:213 minutes, 21 secondsexplanation. Let's keep going. Let's not come to the list of problems yet. We'll explore the list of problems one by one.
3:293 minutes, 29 secondsOkay. Let's assume that you have stored the file and the path in the database and everything worked. In the next
3:373 minutes, 37 secondsrequest when the user requested their profile details, they got the path or the file which is stored in the local
3:453 minutes, 45 secondsfile system and you were able to send the file back to the user and they were able to render it in the browser in
3:523 minutes, 52 secondstheir prov. Okay, happy case. Now let's come to the first problem. Not technically the first problem but the
Chapter 3: Where it breaks: size, memory and the 4 GB video
3:593 minutes, 59 secondsfirst simple and obvious problem because let's not get into the whole complicated uh distributed system problem yet. Let's
4:064 minutes, 6 secondsstart with the obvious one which is the size of the file. Typically when users upload for their profile pictures they
4:144 minutes, 14 secondsare small somewhere from 300 KB to a max of 10 MB and if they have taken the
4:224 minutes, 22 secondspicture from their iPhones it can be in that range. If it is from a very fancy mirrorless camera then it can be let's
4:304 minutes, 30 secondssay 15 MB to 20 MB but still small comparatively most of the time everything fits into your servers memory
4:374 minutes, 37 secondsand there is no traffic spike of any sort. So things work out pretty well. So now that you have a pattern for dealing
4:464 minutes, 46 secondswith files in your back end a new requirement comes in and here you have to deal with videos. This can be
4:544 minutes, 54 secondssomething like uh if you are a social media site, the videos are probably for their feed for users to post in their
5:015 minutes, 1 secondfeed or if it is some kind of a messaging feature. Users want to send videos to other users. In any case, you
5:095 minutes, 9 secondsneed to deal with files and videos which are typically very large. They can be as
5:165 minutes, 16 secondssmall as a few megabytes or as big as a few gigabytes. So let's say you use the same pattern of getting the file from
5:245 minutes, 24 secondsthe form data, saving it in your local file system and saving the path in the database for the video also. Now imagine
5:335 minutes, 33 secondsour first problematic scenario, the size based problem of this whole pattern.
5:385 minutes, 38 secondsLet's say a user uploads a 4GB video to your server and they want to post that video in their feed. So they need to
5:475 minutes, 47 secondsupload that video. The moment that video reaches your server, the moment you start processing the request, a lot of
5:565 minutes, 56 secondsthings happen and most of those things are bad as you can guess. Talking about a server, let's say you are a midsize
6:046 minutes, 4 secondsstartup and each instance of your server is around 4GB. We'll get to the multi-
6:106 minutes, 10 secondsinstance part in a bit. And the instance that starts processing this request is
6:176 minutes, 17 secondsprovisioned with 4G of total memory. And since your server has only 4 GB of total memory and your framework, whatever you
6:256 minutes, 25 secondsare using very helpfully reads that entire file into memory and hands it to you. So for obvious reasons, your server
6:336 minutes, 33 secondsruns out of memory because it reads the whole file into memory. Your memory is empty and the container gets killed instantly. So assuming you have set up
6:426 minutes, 42 secondsthe whole production grade scaling infrastructure which we have discussed in our past videos, your container automatically restarts. The moment it
Chapter 4: Ephemeral disks and three instances
6:516 minutes, 51 secondsrestarts, every file that was ever uploaded to this instance that you had stored in your local file system is gone
6:596 minutes, 59 secondscompletely. The profile pictures, the videos and everything is wiped clean.
7:047 minutes, 4 secondsWhy? Because containers file systems are what we call as ephemeral. meaning the storage is not persistent and not
7:137 minutes, 13 secondspermanent. It only lasts up to the point when the container is restarted. The moment it gets restarted, everything
7:217 minutes, 21 secondsgets wiped. And since we talked about the scaling in our previous video, we're assuming that you have scaled your backend instances to let's say three
7:297 minutes, 29 secondsinstances last month only to deal with your user traffic and to deal with your load. And turns out that even the files
7:387 minutes, 38 secondsthat did survive because they got uploaded to other instances, they only survive in those instances. This
7:467 minutes, 46 secondsparticular instance that we're talking about which got killed and restarted, it cannot access those files. So
7:537 minutes, 53 secondsstatistically speaking, one out of every three requests for a profile picture returns a 404 status not found error. So
8:028 minutes, 2 secondswhat went wrong? Why did this happen? It was because of one wrong assumption that we made which is that a file is
8:118 minutes, 11 secondssomething our application owns which is not true. A file is a data that is that
8:188 minutes, 18 secondsthat has a completely different shape from the data that we are used to dealing with which is mostly JSON. Your
8:268 minutes, 26 secondsserver 95% of the time it deals with JSON and files are completely different from that. They have a completely
8:338 minutes, 33 secondsdifferent access pattern. a completely different cost profile and for obvious reasons for the failures that we just
8:408 minutes, 40 secondsnoticed they need a completely different kind of storage system and that is the topic of this video because this
8:498 minutes, 49 secondsparticular storage system is called object storage and in this video we are going to talk about object storage and
8:568 minutes, 56 secondswe'll see what object storage actually is why does it exist what are the trade-offs of using it and all sorts of
9:049 minutes, 4 secondsstuff. We'll look at how it works behind the scenes. How exactly your data the the bytes that are getting transferred
9:129 minutes, 12 secondsis actually laid out in your physical drives. And of course, we are going to solve the whole user uploading files to your server problem properly the
9:219 minutes, 21 secondsproduction way which is to answer in one word using pre-signed URLs and the whole workflows around that. We'll also talk
9:299 minutes, 29 secondsabout large files, how to deal with them using multiart uploads and resumable uploads. We'll talk about download size,
9:389 minutes, 38 secondsrange requests, how video seeking actually works and the whole cost profile because this is one of those
9:459 minutes, 45 secondsareas of backend engineering where cost is something that you have to keep in mind when you are dealing with files.
9:539 minutes, 53 secondsNow, as usual, before we get to the core topic, we have to cover a little bit of the surrounding area. Before before we
Chapter 5: Why object storage exists
10:0210 minutes, 2 secondstalk about object storage and what it actually is, let's spend some time on why it exists. Because if you don't know
10:1010 minutes, 10 secondswhat exactly is the problem that it is solving, what exactly is the pain point it is fixing, then all the concepts that
10:1810 minutes, 18 secondswe are going to cover, they will mostly sound vague. they will mostly sound theoretical and we'll have no motivation
10:2410 minutes, 24 secondsto learn about a new technology to solve the problem that we already have. So
10:3110 minutes, 31 secondslet's break let's divide our motivation into a couple of problems and we'll cover one problem at a time. Now the
Chapter 6: Problem 1: the disk is ephemeral
10:3910 minutes, 39 secondsnumber one problem that is your service disk is ephemeral which you just saw and
10:4610 minutes, 46 secondswe have already covered that what ephemeral means. It means that everything all the memory the primary
10:5510 minutes, 55 secondsmemory secondary memory whatever you are storing inside the server that only lasts till you restart your container
11:0311 minutes, 3 secondstill the next restart. That is more or less what ephemeral means. So if you are deploying your servers your backends
11:1011 minutes, 10 secondswith docker and kubernetes with any of the modern platform as a service providers like railway render and if you
11:1811 minutes, 18 secondsare going serverless then platforms like versel netifi there are a lot of them and we have pretty much covered all
11:2511 minutes, 25 secondsthese platforms deployments kubernetes docker all this stuff in one of our previous videos but anyway the point is
11:3411 minutes, 34 secondsif you are deploying with docker and cubern Kubernetes, then your application is running inside a container. And as we
11:4111 minutes, 41 secondsjust saw, the container's file system only exists as long as the container exists because every time a container is
11:5011 minutes, 50 secondskilled or every time a container is restarted, a new container is booted up.
11:5511 minutes, 55 secondsIn place of that, the image is the same, the container image is the same, but the container instance is completely new.
12:0312 minutes, 3 secondsAnd that is one of the reasons we call it as stateless. Typically during deployment when you push your code for
12:1112 minutes, 11 secondsCI/CD deployments, you deploy a new version of the image with the latest version of your code and the old
12:1812 minutes, 18 secondscontainer is destroyed. It is killed and it is replaced with a completely new container created from the latest version of your Docker image which has
12:2712 minutes, 27 secondsthe latest code of your application or your back end. Now this particular image, this docker image, it does not contain your users files. So every
12:3512 minutes, 35 secondssingle time you deploy all of your users files, if you're storing them inside the container file system, they are completely wiped. So at this point, if
12:4412 minutes, 44 secondsyou are already familiar with how Docker, Kubernetes, and the whole container ecosystem works, you already
12:5212 minutes, 52 secondshave a partial solution in mind, which is attaching a persistent volume. Now we have not covered Docker, Kubernetes and
13:0013 minutesthe whole infrastructure world in this playlist yet which is probably going to the last video of this playlist. But a persistent volume is basically any
13:0813 minutes, 8 secondsstorage that you attach to a container for this precise problem that we just saw the femoralness of the container.
13:1613 minutes, 16 secondsNot the problem of storing users files in the file system. That is not what it is for even though you can use it. But
13:2513 minutes, 25 secondsthe problem of avoiding the issues of whatever the storage being ephemeral that is the solution persistent volumes
13:3313 minutes, 33 secondsprovide anyway if you are thinking about persistent volumes which is fine you can do that but even if you are using
13:4113 minutes, 41 secondspersistent volumes it is still going to fail on problems two and three which
13:4813 minutes, 48 secondswe'll cover shortly. Now the second problem is horizontal scaling. If you have watched the previous videos and
Chapter 7: Problem 2: horizontal scaling
13:5513 minutes, 55 secondsyour memory is still fresh even though it should not be it's almost been a decade since I uploaded the last video but we have talked about all the scaling
14:0414 minutes, 4 secondsperformance and all this stuff. So let's say you have three instances of your server behind a load balancer which is a
14:1214 minutes, 12 secondscompletely normal thing to do and we have discussed this in the scaling video. So a user uploads a file and the
14:1914 minutes, 19 secondsload balancer happens to route that request to instance number one. The file is returned to the instance one's disk,
14:2814 minutes, 28 secondsits local file system because we are still on the knife problem. We have not gotten to the production way yet. So 2 minutes later, the same user requests
14:3714 minutes, 37 secondsthat file back because they uploaded the file, navigated away to some other page or they walked away from the screen.
14:4414 minutes, 44 secondsWhatever happened they came back after 2 minutes and requested the file back which basically means that uh the browser is trying to render the profile
14:5214 minutes, 52 secondspicture and it is asking for the files data. So that goes through the load balancer because it is the first point
14:5914 minutes, 59 secondsof contact for our infrastructure. Now the load balancer usually has algorithms for how to route requests to different
15:0715 minutes, 7 secondsinstances. Let's say the algorithm that was in use in this scenario was very simple a roundroin algorithm which means
15:1615 minutes, 16 secondsthat it just rotates in order in a particular order between all three instances which means that the next time
15:2515 minutes, 25 secondsthis request goes to instance number three for some reason because the last request went to instance number two. Now the problem is that instance three has
15:3415 minutes, 34 secondsno idea that this particular file that the user is requesting it exists. That means that the server is going to return
15:4015 minutes, 40 seconds404 not found. And the more you scale out or the more horizontal scaling that you do meaning the more instances of
15:5015 minutes, 50 secondsyour server that you keep adding because of your user load and your traffic for whatever reason the worse it is going to
15:5615 minutes, 56 secondsget. The probability of hitting the correct instance out of all these instances depending on the algorithm the
16:0416 minutes, 4 secondsload balancer is using is more or less one divided by number of instances and storing files on the instances local
16:1316 minutes, 13 secondsfile system. It breaks the single most important property of a horizontally scalable server which is statelessness.
16:2116 minutes, 21 secondsYour server should never hold any state that other servers do not have. Great.
16:2816 minutes, 28 secondsNow comes the third problem. The disk is of a fixed size and growing or increasing in size is a vertical
16:3516 minutes, 35 secondsoperation which means that you cannot keep adding more disks to your server.
16:4116 minutes, 41 secondsYou just have to increase the capacity of your existing disks because as your traffic grows you can add more instances of your server to your infrastructure.
16:5116 minutes, 51 secondsBut disk is something that you have to increase vertically not horizontally. So for a disk you can only grow by making
16:5816 minutes, 58 secondsthe disk bigger which usually means that you'll have some downtime. Why? Because you have to disable the existing disk
17:0617 minutes, 6 secondsincrease the size and attach the new disk with all the data copied more or less these are going to be the steps in any cloud infrastructure. Basically a
17:1517 minutes, 15 secondsresize operation on your disk. And another problem attached to that is there is always going to be a ceiling
17:2317 minutes, 23 secondswhich means that there is always going to be a maximum size of the disk that you can add depending on the cloud provider that you are using. Meanwhile
17:3217 minutes, 32 secondsfiles that are getting uploaded by your users are pretty much the fastest growing data in almost every application
17:4017 minutes, 40 secondsthat you can imagine. A lot of users can upload a lot of files at any instant at any time throughout the day. So let's
17:4917 minutes, 49 secondssay thousand users uploading 100 MB each is going to be 100 GB a month of growth forever and that is not going to shrink
17:5817 minutes, 58 secondsbecause the number of times people delete their files is far less than the times they upload. Okay. Now the fourth
Chapter 8: Problem 4: durability
18:0618 minutes, 6 secondsproblem is durability because your server has one disk and if that disk dies and discs do die in real life for a
18:1518 minutes, 15 secondslot of reasons including power failure some kind of hardware crash even our personal system our personal laptops
18:2218 minutes, 22 secondseven their discs failed sometimes. So it is a completely normal and expected operation that can happen at any time.
18:3018 minutes, 30 secondsSo if your disk dies which contains all your users files all of those files are gone since that was the only copy and
18:3918 minutes, 39 secondshere I want to introduce two terms availability and durability. What is availability? Availability means that
18:4718 minutes, 47 secondswhether you can reach a particular piece of data right now. But durability means whether your data still exists somewhere
18:5618 minutes, 56 secondssomewhere in the world. If one copy of your data exists somewhere then we can call it durable. And the reason we are
19:0419 minutes, 4 secondsintroducing these terms now is to explain that you can recover from an availability problem by waiting. That's
19:1219 minutes, 12 secondsthe worst case scenario. If your server is unavailable or it has some kind of latency problem, your users just have to wait and eventually the problem will go
19:2119 minutes, 21 secondsaway with some kind of fix and they will get their data at that point of time.
19:2619 minutes, 26 secondsBut you cannot say the same for a durability problem. You cannot recover from a durability problem. At least not by waiting because that data is gone.
19:3619 minutes, 36 secondsThat pile is gone from existence. And pretty much everywhere in our tech industry, the only solution to
19:4419 minutes, 44 secondsdurability is replication, which is just a fancy term of keeping some piece or some backup of your data somewhere else.
19:5319 minutes, 53 secondsSo at any point there should be multiple copies of your data and the moment you have these backups these copies you also
20:0020 minuteshave things like check sums and you also need background processes that can detect when there is some kind of data
20:0820 minutes, 8 secondscorruption and they need to fix it and all these very hard engineering problems replication check sums repair processes
20:1520 minutes, 15 secondsit's a completely different engineering area and is a very big area which is not something that you want to tackle or
20:2220 minutes, 22 secondseven think about when you're building your small to-do app. So, not worth the trouble. The fifth problem is that let's
Chapter 9: Problem 5: downloads through your server
20:3120 minutes, 31 secondslet's forget about the uploads for a while. Let's talk about downloads. After saving the file, your server has to send
20:3820 minutes, 38 secondsthe file back whenever a user requests it. Serving or sending a file back to
20:4520 minutes, 45 secondsthe user is also an operation which involves your back end. So let's say a file is of 50 MB and you have a user on
20:5420 minutes, 54 secondsa mobile connection with a internet speed of let's say around 2 MB per second 2 mgabits per second not 2
21:0221 minutes, 2 secondsmgabytes now that download the download from the mobile is going to take around 3.5 minutes and for those 3.5 minutes
21:1221 minutes, 12 secondsone of your servers workers if you are using something like go then one of your go routines and if you are using something like nodej is then one of your
21:2021 minutes, 20 secondsevent loop workers. Whatever language runtime that you're using, whatever concurrency primitive that you're using, that thing, that worker is just sitting
21:2821 minutes, 28 secondsthere and it is doing nothing but copying data, copying bytes very slowly to a internet deprived phone thousands
21:3821 minutes, 38 secondsof miles away. That's the only thing that is doing. And the reason it is a problem is your server is not built for
21:4621 minutes, 46 secondsthat job. I mean of course it can do that job and they they do it all the time but that's not the best use of its time because it is not a content
21:5421 minutes, 54 secondsdelivery network. CDN exist just to solve this problem and in this case your server it is a very expensive very slow
22:0222 minutes, 2 secondscontent delivery network with probably a let's say 100 concurrent connection limit and we discussed this shortly in
22:1022 minutes, 10 secondsour concurrency video that your server at any point of time is doing two different kinds of work either it is IO
22:1822 minutes, 18 secondsbound or it is CPUbound what does CPUbound mean it means that it is using the CPU simply ly speaking and doing
22:2722 minutes, 27 secondssome kind of processing that requires CPU. It is involving the actual CPU coursees. And what does IOB bound mean?
22:3322 minutes, 33 secondsIt means it is either sending to some other component like a database or a external client, external API, external
22:4122 minutes, 41 secondsserver or reading files from your file system or something. It is either sending some data or waiting for data
22:4822 minutes, 48 secondsfrom any of these. And we already know that we don't like IO bound work. We should avoid it as much as we can if we
22:5622 minutes, 56 secondscan manage to do that. Okay. Now finally the sixth problem which is a little hard to wrap our head around that is files
23:0523 minutes, 5 secondsand database rows they have no transaction between them which means that they are two completely different
23:1223 minutes, 12 secondssystems. They have no control over each other. And why are we saying this? Let's imagine a scenario where you write the
23:2123 minutes, 21 secondsfile to disk and then take the path of that file where it is stored in the disk and insert that as a row into your
23:2923 minutes, 29 secondsdatabase. If the insertion fails, you have a file on your disk but you don't have a corresponding database row. So
23:3623 minutes, 36 secondsthe users have no way to access it. that file is completely orphan and in the worst case scenario it costs you just
23:4423 minutes, 44 secondsmore money because of that uh orphan storage. But if we flip the scenario, you do it the other way. You insert the
23:5323 minutes, 53 secondsrow into your database first right after getting the file and then you try to create the file on your disk in your local file system. And if the file creation fails, writing to disk fails.
24:0524 minutes, 5 secondsNow you have a row in your database with a column with a path which is invalid.
24:1124 minutes, 11 secondsSo every time the user tries to fetch their profile picture, your server tries to access that file from that path and it throws an error. So depending on your
24:2024 minutes, 20 secondserror handling logic, they either get a 500 or something like 404. And the reason we have this scenario this uh
24:2624 minutes, 26 secondsfile system and database syncing scenario is that we don't have any kind of transaction. We don't have a way to
24:3424 minutes, 34 secondsensure that either both the operations happen or both fail. We don't have any control over both the systems at the
24:4224 minutes, 42 secondssame time. And we'll come back to this particular problem later in the video because there is a pattern for it. And
24:4924 minutes, 49 secondsright now I just want you to notice that this problem does not really go away when we start using the object storage.
24:5624 minutes, 56 secondsBut it just becomes a little easier to solve. But object storage is not a direct solution for this problem. Now
Chapter 10: Three kinds of storage: block, file, object
25:0325 minutes, 3 secondsthat we have established our intuitive approach, our naive approach which breaks in production at scale to understand a little bit about the
25:1225 minutes, 12 secondscontext of the problem, we need to go one level down and we need to ask a question. What are the different kinds
25:1925 minutes, 19 secondsof storage that are available to us? And the answer is majorly three and each one of them has their own set of trade-offs.
25:2925 minutes, 29 secondsFirst one is block storage. The block storage it gives you a raw array of
25:3525 minutes, 35 secondsfixed size blocks. typically from some of the famous file systems that we have available like ext4bit and some of the
25:4325 minutes, 43 secondslegacy ones and for Windows if you're talking about NTFS etc. Typically these blocks are around 5 12 bytes or 4 KB
25:5225 minutes, 52 secondseach and each block has a number that's pretty much the whole interface of block storage. So at any point you can read or
26:0126 minutes, 1 secondwrite to block number let's say 9 million and it will allow you to do that and there is no concept of a file a name
26:1026 minutes, 10 secondsor a folder that is exactly what an SSD is a solid state drive and that is what
26:1726 minutes, 17 secondsservices like Amazon EBS the elastic block storage offers you. One of the primary reasons people use EBS or block
26:2626 minutes, 26 secondsstorage is that it is the lowest level interface and it is usually the fastest.
26:3226 minutes, 32 secondsThe typical latency that we see that we encounter while using the storage is in microsconds. That is why most of our
26:4026 minutes, 40 secondsdatabase systems like posgress or MySQL sit on top of this block storage. They still make use of file system but not in
26:4926 minutes, 49 secondsthe way that we use it as users. They keep some kind of direct interface between them and the block storage so
26:5726 minutes, 57 secondsthat they can keep that microcond latency that we mentioned that block storage offers. But the trade-off here is that the interface of block storage
27:0627 minutes, 6 secondsis so so basic, so primitive that you cannot really build an application on top of it directly. The second and it's a critical limitation is a block device.
27:2027 minutes, 20 secondsA block storage device can be attached to exactly one machine at a time. You cannot attach the same storage to multiple machines for any kind of
27:2927 minutes, 29 secondssharing. Now the second kind which is the file storage. Now the file storage the file system is one abstraction on
27:3727 minutes, 37 secondstop of block storage. On top of blocks, a file system can build hierarchy of things like directories or folders,
27:4627 minutes, 46 secondsfiles, paths, permissions or iodes, all these technical computer science file system stuff. And in return, it gives
27:5427 minutes, 54 secondsyou a very rich interface which is full of features. You can do a lot of operations like opening a file or
28:0128 minutes, 1 secondclosing the file, seeking to byte number 9 million or 5 million, overwriting four bytes. Exactly four bytes in the middle
28:0928 minutes, 9 secondsof a file, renaming a folder instantly and atomically locking a file, appending to it, updating it, whatever operation,
28:1728 minutes, 17 secondsall these operations that we do every single day through various applications and through our finder, our file manager or whatever. And all these operations
28:2628 minutes, 26 secondsthat I just mentioned, these are called as PZIX semantics. And what exactly is this PZIX? POSIX is just a standard a
28:3528 minutes, 35 secondsstandard for operating systems primarily and it defines all the various operations that a typical operating
28:4328 minutes, 43 secondssystem should offer and if the operating system offers most of the POSIX semantics then it is called POSIX
28:5028 minutes, 50 secondscompliant. All these operations that we just discussed are the file system category under the POSIX semantics and
28:5828 minutes, 58 secondsthey are extremely convenient and as usual convenience does come with a set of trade-offs. All these operations that
29:0629 minutes, 6 secondsare provided by our operating systems by the file system they need coordination.
29:1129 minutes, 11 secondsFor example, a rename operation which we do without even thinking twice. It has to be completely atomic. Otherwise, a
29:2029 minutes, 20 secondslot of operations, a lot of system operations will immediately break. A lot of applications and systems depend on
29:2929 minutes, 29 secondsthis property of our file system that a rename will be completely atomic in the sense it will either go successful or it
29:3929 minutes, 39 secondswill fail. There should not be any in between corrupted partial state.
29:4429 minutes, 44 secondsSimilarly, a partial write it has to be visible consistently. What does that mean? So, if you are using an editor,
29:5229 minutes, 52 secondssomething like uh VS code, Sublime Text or something like that and you start making edits to a file, you start editing your TypeScript or JavaScript or
30:0030 minuteswhatever file. The moment you start editing and before that file is saved, VS code the the the VS code process
30:0830 minutes, 8 secondswhich is currently holding the file handle for each edit it will create for that edit operation it will create a
30:1630 minutes, 16 secondstemporary file in whatever temporary file location that your operating system is offering and it will keep writing to it and only after you hit save at that
30:2630 minutes, 26 secondspoint it will create a new file move all the contents of the temporary file to the new file and delete. both the old and the temporary file. All these things
30:3530 minutes, 35 secondshappen so that at any point of time if someone tries to access the file they either get the old version, the original
30:4330 minutes, 43 secondsversion before the edit or the completely new version which is after the edit, they never get the partial state while the process is writing to
30:5030 minutes, 50 secondsit. Similarly, two processes, two applications in our operating system, if they're writing to the same file, so
30:5730 minutes, 57 secondsthey need some kind of locking. This is very famous in most of our log files where where multiple programs are trying
31:0531 minutes, 5 secondsto write to the log file and this locking and coordination. This property does not really scale across the network
31:1331 minutes, 13 secondsboundary across data centers across continents and that is exactly why network file systems like NFS they exist
31:2231 minutes, 22 secondswith of course their own set of trade-offs. Now finally the last one the third one which is object storage. Now this starts from a completely different
Chapter 11: Object storage: the interface
31:3031 minutes, 30 secondsquestion. So instead of asking how do we give people the richest possible interface or a large set of features, it
31:3931 minutes, 39 secondsasks this question that what is the absolute minimum interface we can get away with. Why? So that it can scale to
31:4931 minutes, 49 secondsunlimited capacity. It can scale to xabyte or what we call as planet scale which is just a way of saying that can
31:5731 minutes, 57 secondsscale to the extent that no other file system can at least when it comes to the coordination problem. So what exactly is
32:0532 minutes, 5 secondsthis minimum interface that it comes with basically four operations put an object with a name or upload an object
32:1332 minutes, 13 secondswith a name get an object by its name delete the object by its name and list all names. That's pretty much all of it.
32:2232 minutes, 22 secondsFour operations. That's everything that an object storage gives you when it comes to the interface. Now, let's look
Chapter 12: The trade-offs, and what you get back
32:2932 minutes, 29 secondsat the trade-offs here. First, you cannot really modify an object in place.
32:3532 minutes, 35 secondsYou cannot update or append a file or technically an object. Whatever we store
32:4232 minutes, 42 secondsin the object storage, we call it an object, not a file. We can call it a file but in a technical sense it is not
32:5032 minutes, 50 secondsreally a file. It is an object because when you call it a file you expect all the features that typically come with
32:5932 minutes, 59 secondsthe name file which an object does not offer. For example updating very much expected from a file but it is not
33:0833 minutes, 8 secondsoffered by an object. Similarly, there is no seek, there is no partial rate that the files in your operating system
33:1733 minutes, 17 secondsoffer you. So, if you want to change one bite in the middle of a 1 GB object, what you need to do, you need to
33:2433 minutes, 24 secondsdownload the whole 1GB file, make whatever changes that you want to make, then upload the whole 1GB file back with
33:3133 minutes, 31 secondsthe same key. Why? Because objects, as I said, cannot be modified. They are immutable. they can only be replaced.
33:4133 minutes, 41 secondsThen there are no real directories, no real folders. And why do I say there are no real folders? In most of our object
33:5033 minutes, 50 secondsstorage providers to give people a sense of folders, we have what we call as
33:5733 minutes, 57 secondsprefixes in the object storage world using which we can build a very minimal file folder structure. But as I said, it
34:0534 minutes, 5 secondsis just an illusion. And we'll come to why I'm saying it is just an illusion.
34:1234 minutes, 12 secondsSimilarly, there is no rename in the world of object storage. A rename means you copy the whole thing to the new name
34:2034 minutes, 20 secondsand then you delete the old one. And because of that, a rename costs you the complete size of the object that you're
34:2834 minutes, 28 secondstrying to rename. Similarly, there is no file locking like the kind of locks offered by your operating system. And if
34:3734 minutes, 37 secondswe look at the latency numbers, it is not in microsconds which is offered by your block storage and also your file
34:4534 minutes, 45 secondssystem. In object storage, it is at least a few milliseconds or even tens of milliseconds. Why? Because every single
34:5434 minutes, 54 secondsoperation that you perform in object storage is an HTTP request that is going over a network, it is crossing a network
35:0335 minutes, 3 secondsboundary to a machine that is somewhere in some data center. Now the question is with all these trade-offs, all these
35:1035 minutes, 10 secondslimitations that object storage offers, why would anyone on earth use object storage in the first place? What
35:1735 minutes, 17 secondsadvantage do they offer in return? to go over a few of them. Since there is no in
35:2435 minutes, 24 secondsplace modification, there is no object modification, there is nothing to coordinate and because of that an entire
35:3335 minutes, 33 secondsclass of distributed systems problem are completely eliminated. Second, there is no hierarchy at all. No folders, no
35:4235 minutes, 42 secondsdirectory structures. So there is no tree to maintain, no tree to lock and no tree to rebalance which all happens in
35:5035 minutes, 50 secondstypical file systems the locking the rebalancing the tree and all these things. Third, every operation is a
35:5835 minutes, 58 secondsself-contained HTTP request. And because of that, any of the 10,000 servers spread across the whole world can serve
36:0736 minutes, 7 secondsany request, which is just a way of saying that the system it scales horizontally without any limit. Then your capacity is pretty much infinite.
36:1836 minutes, 18 secondsYou never have to provision, you never have to resize, you just keep uploading your objects. And if you're using one of the famous object storage systems like
36:2736 minutes, 27 secondsAmazon S3, you also get the durability guarantee which famously called as 11 9s. We'll come to what that 11 9s mean
36:3736 minutes, 37 secondsand the whole mathematics side of it in a little bit. Every object is directly addressable via HTTP the HTTP protocol
36:4636 minutes, 46 secondswhich means that any system whether it is a browser a C video player a mobile app whatever system that speaks the H
36:5536 minutes, 55 secondsprotocol which is pretty much every single device every single system in this era they all speak HTTP whatever
37:0237 minutes, 2 secondscomputing device that you can imagine and because of that all of them all those systems can talk to can
37:1037 minutes, 10 secondscommunicate with object storage without going through any servers in between. By the way, just a footnote, this set of
37:1737 minutes, 17 secondstrade-offs that we talked about, this is not really unique to storage. If you read about distributed systems, the same
37:2537 minutes, 25 secondsset of trade-offs that we just saw is also available when it comes to caching, when it comes to stateless servers, when it comes to immutable deployments. So in
37:3437 minutes, 34 secondsdistributed systems almost every time you go to infinite scale every time you want to achieve infinite scale the
37:4237 minutes, 42 secondstradeoff that comes with it is mutability. You have to give up mutability which means that modifying a
37:5137 minutes, 51 secondsstate of something in place that's what we mean by mutability. So when it comes to the larger distributed systems ecosystem, object storage is just one of
38:0038 minutesthe purest and one of the most famous examples of that trade-off. Okay, now
Chapter 13: What an object actually is
38:0738 minutes, 7 secondsenough about the context. Let's see precisely what exactly an object is.
38:1238 minutes, 12 secondsLet's explore that part from the structure of it. So an object has four things. A key which is a string. That
38:2038 minutes, 20 secondsstring is the complete and entire identity of that object. Then a value which is just an array of bytes just a
38:2938 minutes, 29 secondsblob of bytes is binary. Then some metadata which is things like the size,
38:3638 minutes, 36 secondsthe last modified time, the content type and the e tag. And this is called system metadata. There is also a section which
38:4438 minutes, 44 secondsis called user metadata which are just uh dynamic key value pairs that you can attach as the user of the object storage
38:5338 minutes, 53 secondsfor your own server use cases. For example, if you want to record who uploaded that particular object, then you can add a field called as uploaded
39:0239 minutes, 2 secondsby where you can add the user ID which is mapped to what is stored in your database and that gets stored at the object level in the object storage. All
39:1139 minutes, 11 secondsof these objects they live inside a bucket. A bucket is the term that we use which is not exactly a folder but it is
39:2139 minutes, 21 secondssomething that exist one level up of objects. Objects are stored inside a
39:2839 minutes, 28 secondsbucket. So bucket is just a named container and the bucket name combined with the key of the object it has to be
39:3639 minutes, 36 secondsglobally unique. Which means that if we talk about a particular cloud platform like AWS, your bucket name has to be
39:4439 minutes, 44 secondsunique across the whole platform. Now let's talk about the biggest controversy or the biggest gotcha of object storage
Chapter 14: Folders are an illusion
39:5239 minutes, 52 secondswhich is there are no folders, there are no directories and there is no concept
40:0040 minutesof folders or directories. It is just an illusion. So when you look at the AWS
40:0640 minutes, 6 secondsconsole or your Cloudflare dashboard you see a folder whatever folder you have created something called let's say
40:1340 minutes, 13 secondsuploads and if you double click it there is another folder called 2026 and inside
40:2140 minutes, 21 secondsthat there is an image. This whole hierarchy is just an illusion just a lie which is created just to keep the
40:2940 minutes, 29 secondsinterface a little more intuitive because that's what we are used to. imagining our files inside a hierarchy.
40:3740 minutes, 37 secondsWhat is actually happening behind the scenes is that there is just one object and its key is the whole string which is uploads/2026/cat.png.
40:5040 minutes, 50 secondsThere is just one object and these slashes are just any character in a string that is just part of the name.
40:5840 minutes, 58 secondsThey do not really have any special value. any other character like if you want to replace with hyphen at the rate
41:0541 minutes, 5 secondsor hash or whatever you can do that it does not hold any special operational value. The directory the folder that you
41:1341 minutes, 13 secondsare seeing that is not exactly a separate object. There is no concept of a parent no nested level that is
41:2241 minutes, 22 secondshappening here. It is just one bucket with millions billions and trillions of string keys inside. That's pretty much the whole concept. to take a look at
41:3141 minutes, 31 secondsthis uh whole illusion. Let's say I put one object using AWS CLI with this name
41:3841 minutes, 38 secondsand this key has slashes in it after uploads and after 2026.
41:4541 minutes, 45 secondsNow if you look at the dashboard, it shows two folders and it pretty much invented both of them. It is just as I
41:5241 minutes, 52 secondssaid an illusion. the raw listing if we check using the CLI it shows what is
41:5941 minutes, 59 secondsactually there which is just one key one string and when I ask for the prefix
42:0642 minutes, 6 secondswith a delimiter the folder will show up in a field called common prefixes that that's array that you're seeing that is
42:1442 minutes, 14 secondsthe entire folder feature that we have if you look at this when I ask for a prefix of uploads slash and a delimiter
42:2242 minutes, 22 secondsof slash The server finds every key in the whole bucket that starts with that
42:2942 minutes, 29 secondsprefix and for each one of them it looks at the rest of the string and if the rest of the string contains the delimter
42:3842 minutes, 38 secondsit chops it from there and it reports it once as a common prefix. That's pretty
42:4442 minutes, 44 secondsmuch the whole algorithm of how it is constructing this whole idea of folders.
42:5142 minutes, 51 secondsFolders are just a group by algorithm if you can imagine it on a string. And this
42:5842 minutes, 58 secondsis exactly why moving a folder inside a bucket takes a long time and it also costs you money. Why? There is no folder
43:0643 minutes, 6 secondsto move in in the first place. There are these 40,000 individual objects and they each have to be copied to a new key and
43:1543 minutes, 15 secondsthe old ones have to be deleted. And that is the same reason you cannot have an empty folder. Why? Because the folders themselves have no identity in
43:2443 minutes, 24 secondsthe object storage. An empty folder is something which is conceptually technically impossible to exist. But
43:3243 minutes, 32 secondsthere are some tools and workflows to fake the whole empty folder thing by creating a zero byte object whose key
43:3943 minutes, 39 secondsends with a slash. And because of the algorithm does that whole chopping thing, you can technically fool the
43:4643 minutes, 46 secondssystem into having an empty folder. But internally it is just a zero byte object. Now let's talk about the design
Chapter 15: Designing the key
43:5343 minutes, 53 secondsof the key. This is one of the most common places where a back end engineer who is dealing with object storage has to make a real decision about the key.
44:0244 minutes, 2 secondsAnd since key is the entire identity of the object, there has to be some thought put into it. So rule number one which is also non-negotiable.
44:1344 minutes, 13 secondsNever use the file name that the user gave you as the key of the object.
44:1744 minutes, 17 secondsNever. Why? Because there are there are three separate reasons for this. The first one is collisions. If two users
44:2744 minutes, 27 secondsupload the same ré pdf, the second one will silently replace or destroy the
44:3444 minutes, 34 secondsfirst one's file. Why? Because the operation you use to upload a file into object storage is called a put operation
44:4144 minutes, 41 secondsfor a reason. And if you have watched the HTTP video, we already know that the put rest API operation. The put method
44:5044 minutes, 50 secondsis used when you want to replace a whole entity with another entity. That is why object storage uses the word put. They
44:5944 minutes, 59 secondsdon't use post which is for creating a new entry always. That is a promise of post. When you send a new object with
45:0745 minutes, 7 secondsthe same key, what it will do? It will overwrite whatever object that already exists with the same key and it will not
45:1645 minutes, 16 secondsthrow any error. It will not give you any warning that it replaced something. It will just do the replacing silently.
45:2245 minutes, 22 secondsSecond problem, the second reason is path traversal. A file name can contain any characters including dots and other
45:3145 minutes, 31 secondsspecial characters. And depending what you do with that downstream, this can completely escape the prefix you thought
45:4045 minutes, 40 secondsyou were writing into the folder that you are writing into and that will create other problems. And finally, if a
45:4745 minutes, 47 secondsuser is uploading a file, it can contain anything. It can contain an emoji, a right to left override character. It can
45:5445 minutes, 54 secondsalso contain null bytes. Pretty much whatever you can imagine that can come from a random user. And if something like that is present in the name then it
46:0446 minutes, 4 secondscan become a bug in your system in your back end. So what is the solution? What is the right way to design the key?
46:1046 minutes, 10 secondsGenerate the key yourself for that is the first thing. Ideally something random and store the original file name that the user gave you somewhere in your
46:1946 minutes, 19 secondsdatabase. And if you want you can also store it in the user metadata inside the object at the object storage level. The
46:2746 minutes, 27 secondsonly time that you will use this original file name is when someone asks for the same file. Second rule is for
46:3546 minutes, 35 secondsdesigning the key is anything random that you want to put inside the key.
46:4046 minutes, 40 secondsAlways put it at the front not at the back because a lot of people write keys like upload slash then a time stamp then
46:4946 minutes, 49 secondsthe ID and the problem with that is the object storage system. It partitions the
46:5546 minutes, 55 secondsindex by the key prefix. And because it's a huge sorted index, we'll talk about the index in the next section. If
47:0447 minutes, 4 secondsevery key you write in the next 1 hour starts with the same prefix and it will because you are using the time stamp,
47:1347 minutes, 13 secondsthe hour will be same for the next 1 hour. So all the files that you upload for the next 1 hour, it will keep hitting the same index partition. And
47:2247 minutes, 22 secondsthat's what people mean when they say hot partition. And typically it ends up as give throwing uh 503 slowdown errors
47:3147 minutes, 31 secondswhen there is a lot of traffic. So what is the fix? simple which is put something highly random early in the key
47:3947 minutes, 39 secondsand technically it is called high entropy which means that uh in very simple terms very random something like
47:4547 minutes, 45 secondsa UYU ID or some user ID which is generated or maybe the first few characters of a hash something like that
47:5347 minutes, 53 secondswhich is proven to be random so instead of something like date/ user/file you'll do something like user/tenant
48:0148 minutes, 1 secondID/U ID even though AW WS itself has improved the automatic partitioning a lot over the last few years. You will
48:1048 minutes, 10 secondsprobably not face this issue at your scale at a small scale but it costs you literally nothing to do it the right way
48:1948 minutes, 19 secondsfrom day one instead of trying to fix the whole strategy once you reach the scale. Now rule three which is now this
48:2648 minutes, 26 secondsis a personal one that is make the key carry the ownership. What does that mean? If your key is something like
48:3448 minutes, 34 secondstenant ID/ user ID/object ID, then your authorization check at your middleware level, it can just be a string
48:4248 minutes, 42 secondscomparison and that you can do before you even talk to the object storage or S3 and you can write your access policy
48:5148 minutes, 51 secondsso that it scopes a set of credentials to exactly one prefix. But if your keys are just random UU ids in a very flat
49:0049 minutesname space, pretty much every authorization check that you need to do, it has to go through your database. So
49:0649 minutes, 6 secondsby doing this small naming decision, you can skip one network hop. Okay, now that we know the interface, it's time to go
Chapter 16: Behind the interface: the two planes
49:1449 minutes, 14 secondsbehind the interface to find the answer to the question that when you send a put request with a 100 MB file, what exactly
49:2149 minutes, 21 secondshappens behind the scenes? The first thing that happens is your request lands on one of the thousand thousands or
49:3049 minutes, 30 secondsmillions stateless front-end nodes that is served by AWS S3. Since we are talking about AWS S3 primarily, it's one
49:3749 minutes, 37 secondsof the most famous object stoages. So, one of those nodes authenticates the request which means it recomputes the
49:4549 minutes, 45 secondssignature. We'll come back to the signature part. Now at this point the system splits into two completely
49:5249 minutes, 52 secondsseparate problems and that separation is one of the most famous core architectural idea of a object storage.
50:0250 minutes, 2 secondsSo what is that separation? Two things one metadata plane two the data plane.
50:0950 minutes, 9 secondsThe data plane's job is to take the 100 MB of bytes and store them so that they
50:1650 minutes, 16 secondssurvive they exist. they don't die. Now the metadata plane's job is to remember that the key of upload/2026/cat.png
50:2650 minutes, 26 secondsin this bucket maps to those particular pieces of data in those particular places and these two systems they have completely different characteristics.
50:3750 minutes, 37 secondsThe data plane it deals with huge volumes but very simple operations no complexity here. The metadata plane on
50:4550 minutes, 45 secondsthe other hand deals with a very small volume. It is compared to the data plane. But the number of operations are huge, countless number of operations.
50:5650 minutes, 56 secondsAnd the most important fact is it needs to be strongly consistent and extremely fast. Now pay attention to this phrase
51:0351 minutes, 3 secondswhich is strongly consistent. We'll try to cover this in a bit more thorough manner later. to explain in one
51:1151 minutes, 11 secondsparagraph. This is one of the concepts of distributed systems which is eventually consistent and strongly consistent. Strongly consistent means
51:1951 minutes, 19 secondsthat if one of the users made or uploaded a file to the storage system, then any other user doing a read
51:2851 minutes, 28 secondsoperation or trying to fetch that same file is guaranteed to get a successful result even if they do it the very next
51:3551 minutes, 35 secondssecond. That's what it means by being strongly consistent. On the other hand, eventually consistent means that if some
51:4351 minutes, 43 secondsuser adds a file, some user uploads a file, there will be some latency, there will be some delay before another user can fetch it. There will be some gap
51:5251 minutes, 52 secondsbetween the last write and the latest read. So between these two planes, the storage system and the metadata plane,
52:0052 minutesthe metadata plane is the harder engineering problem. Why? Because storing xabytes on drives has been a
52:0852 minutes, 8 secondssolved problem for decades. But maintaining a strongly consistent globally distributed sorted index over
52:1752 minutes, 17 secondshundreds and trillions of keys where a single lookup or fetch has to be just a
52:2452 minutes, 24 secondsfew milliseconds. That is a extremely hard problem to solve. Even at the scale of AWS, countless production systems
52:3352 minutes, 33 secondsthat we see today, they all depend on the single characteristic of object storage which is strongly consistent.
52:4052 minutes, 40 secondsAnd since the data plane is comparatively the easy problem to solve, let's cover that first. The naive way to
52:4852 minutes, 48 secondsmake data durable as we have already discussed is replication. These are just buzzwords. But durable just means that
52:5552 minutes, 55 secondswhether the data exists somewhere in the world or not. Whether it exists or it is completely gone and permanently deleted.
53:0553 minutes, 5 secondsThat's what durability means. At least the data exists somewhere in the system somewhere in the world. Replication
53:1253 minutes, 12 secondsbasically means that it is a different copy of that data. Intuitively speaking, if you want to make your data durable or
53:2053 minutes, 20 secondsin a simple manner of speaking, if you want to make your data available at least somewhere in this whole world,
53:2753 minutes, 27 secondsthen naturally it has to have a backup which is replication. You keep three copies on three different machines
53:3453 minutes, 34 secondsideally in three different failure domains. This means that if some kind of failure happens, it cannot affect all
53:4153 minutes, 41 secondsthe three different machines at the same time. This whole architecture works. It is pretty simple. If one machine dies, you copy the same data from another
53:5053 minutes, 50 secondsmachine. But what is the problem here is the cost. To store one pabyte of customer data, you have to buy 3 pabyte
53:5853 minutes, 58 secondsof drives, right? Because you need three copies. So that is almost 200% of overhead. And when you have billions of
54:0754 minutes, 7 secondscustomers, that is almost billions of dollars just for the replication. To solve that problem, to solve the problem
54:1554 minutes, 15 secondsof cost, these large object storage providers, they use this technique called erasure coding, which means that
54:2354 minutes, 23 secondsyou take the object and you split it into let's say 14 shards, 14 different parts and you run a mathematical
54:3254 minutes, 32 secondsformula, a mathematical transformation over these 14 different parts or shards.
54:3854 minutes, 38 secondsAnd there's this algorithm called read solomon. It's a classic algorithm and it produces six additional parts which is
54:4754 minutes, 47 secondsalso called as parity shards. So now you have 20 shards in total. You had 14 earlier and six additional parts were
54:5554 minutes, 55 secondscreated by this algorithm. Now what you do, you spread, you scatter those 20 shards across 20 different drives in
55:0355 minutes, 3 secondsdifferent racks, different sections of your data center in completely different power domains so that the power failure does not affect all the drives at once.
55:1255 minutes, 12 secondsYou keep them in different different buildings ideally. But the the special property the magical property of this
55:1955 minutes, 19 secondswhole eraser coding is is that any 14 of those 20 parts if you have even one of those parts out of the 20 any one part
55:2855 minutes, 28 secondsout of those 14 are enough to reconstruct the original object completely. It does not matter which of
55:3755 minutes, 37 secondsthe 14 parts that you have in your position but you can construct the complete object because of the
55:4455 minutes, 44 secondsalgorithm. It is pretty magical what you can do with mathematics. So let's run the numbers on this. 20 shards for 14
55:5255 minutes, 52 secondsshards of real data is about 1.43 times the overhead versus our earlier which had three times for replication. Almost
56:0156 minutes, 1 secondhalf the cost. And at the same time it can tolerate six simultaneous failures instead of two. On top of that it's also
56:0956 minutes, 9 secondscheaper because you need a less number of drives and it is more durable. But what you pay for this is the CPU.
56:1756 minutes, 17 secondsThe CPU to compute this whole parity thing, this whole algorithm plus the extra reads that you do on recovery. But
56:2556 minutes, 25 secondsthe drives are more expensive when it comes to the overall cost as compared to CPU operations. So it's a pretty good
56:3356 minutes, 33 secondstrade. Okay. Now coming back to something I mentioned earlier, AWS S3 has this famous promise of 11 9s. 11 9 of durability which means 99.9999999%.
Chapter 17: Eleven nines and erasure coding
56:4856 minutes, 48 secondsAnd what that number means is roughly speaking that if you store 10 million objects you should statistically expect
56:5856 minutes, 58 secondsto lose one of them once every 10,000 years which sounds pretty ridiculous but that's what that number means. And that
57:0757 minutes, 7 secondsnumber is calculated from the whole shard math that we did above. And one more thing that I want to mention is durability does not really mean backup.
57:1557 minutes, 15 secondsIt is something that I say to wrap your head around the whole concept to simplify the concept of durability but
57:2357 minutes, 23 secondsstrictly speaking it is not a backup. So the 11 9s that AWS S3 promises you it protects you against the drives getting
57:3257 minutes, 32 secondsdestroyed or dying but they do not protect you against the actions you take. Which means that if you run a
57:4057 minutes, 40 secondsdelete operation on a wrong prefix which you did not want to do but you did it for some system bug or some user
57:4857 minutes, 48 secondsprogrammer bug then the system will very durably very reliably and very accurately with 11 9ths of confidence
57:5857 minutes, 58 secondsdelete all your data all the data associated with the prefix. Now the distinction here I wanted to make is it
58:0558 minutes, 5 secondsis not a backup because after doing this disaster you cannot ask it since the data is durable I want my data back
58:1558 minutes, 15 secondsbecause you have a backup that is not how it works if you delete your data you are not going to get it back that's why
58:2258 minutes, 22 secondsI wanted to explain that durability does not mean backups similarly if your app has a bug and because of that it
58:3258 minutes, 32 secondsoverwrites a few objects and if that happens you can have 100% trust in the system in the storage system that it
58:4058 minutes, 40 secondswill every time store the corrupted version. It is not going to give you back the original version. So if the
58:4758 minutes, 47 secondsdata matters it is important something that you can do which is offered by AWS S3 or some of the object stoages are
58:5558 minutes, 55 secondsturn on versioning and if you do that what it gives you is if you do any kind of overwriting or some delete operation
59:0259 minutes, 2 secondson top of an object a new version of that object gets created instead of destroying or changing the old version.
59:0959 minutes, 9 secondsto deal with that wrong prefix deletion thing. What you can do is you can set up your own replication to a second bucket
59:1759 minutes, 17 secondsideally in a different cloud account in a different AWS account because if your credentials are compromised then you don't want the attacker to have access to both the accounts at the same time.
59:2859 minutes, 28 secondsSo those two things are some of the preventions that you can do to avoid cases like that. Okay. Now let's talk
Chapter 18: The metadata plane
59:3859 minutes, 38 secondsabout the hard engineering problem which is the metadata plane. Now conceptually speaking it is just a huge sorted key
59:4759 minutes, 47 secondsvalue index. You can imagine it as a distributed B tree also called as a balance tree. If you are familiar with
59:5559 minutes, 55 secondsdata structures and algorithm concepts you might have heard of B tree. B tree is also something that is heavily used by various databases. One of the most
1:00:031 hour, 3 secondsfamous data structures that we have. So you can imagine it as a distributed balance tree that maps a bucket plus the
1:00:121 hour, 12 secondskey to the location of the shards plus the size and the e tag and the content type and all of it. So the index that we
1:00:211 hour, 21 secondsare talking about is partitioned by the key range which is why we talked earlier about the hot partition issue. So
1:00:291 hour, 29 secondsbecause of that property because of that uh structure if you run a list operation on an object storage bucket let's say it
1:00:361 hour, 36 secondsis pagenated at thousand keys that is going to become very slow why because it is a range scan over a distributed
1:00:461 hour, 46 secondssorted index if you can imagine it. So range scans are fundamentally very different and they're more expensive
1:00:531 hour, 53 secondsthan a straightforward lookup. Which brings us to the single most important rule in this area which is never use a
1:01:021 hour, 1 minute, 2 secondslist operation. Never use a list method as part of the request path. And what that means is your database should be
1:01:101 hour, 1 minute, 10 secondsthe index of what files exist in your bucket. The bucket is where you store the file where the data lives. But if
1:01:191 hour, 1 minute, 19 secondsyou have to call the list objects API on top of the bucket every time to answer the question of what files exist for
1:01:271 hour, 1 minute, 27 secondsthis user in the bucket, that is something that is not going to scale very beautifully and it is going to
1:01:341 hour, 1 minute, 34 secondscause a lot of latency issues. And this property also explains why there is no atomic rename in an object storage. Why?
1:01:431 hour, 1 minute, 43 secondsbecause rename would mean that changing a key in the index while the data is still the same. Now that sounds easy but
1:01:521 hour, 1 minute, 52 secondsthe key itself decides the partition and that's why it's hard which also explains why the object storage can tell you the
1:02:001 hour, 2 minutesobject's size instantly without uh touching a single drive or checking the size of it. Historically S3 was eventually consistent which means if you
1:02:091 hour, 2 minutes, 9 secondsuploaded an object and immediately did a get request for that object you will get a 404 not found. This is because the
1:02:161 hour, 2 minutes, 16 secondsread request used to hit an index replica that is not yet updated with the latest state. That exact behavior used
1:02:251 hour, 2 minutes, 25 secondsto cause a lot of pain across a lot of industries or a lot of systems. Now starting from December 2020 the behavior
1:02:331 hour, 2 minutes, 33 secondschanged and now it is what we call as strong read after write consistency. So what that means is if you upload a file
1:02:411 hour, 2 minutes, 41 secondsit returns a 200 status even if you request the file right after the next second. So if you go through some of the
1:02:491 hour, 2 minutes, 49 secondsold blog post or old stack overflow answers you'll see a lot of people recommending things like retry loops or
1:02:561 hour, 2 minutes, 56 secondssleeps after uploading the file. so that you don't get a 404 status right after requesting it. But now that pattern is
1:03:051 hour, 3 minutes, 5 secondsuh completely outdated because S3 natively supports strongly consistent patterns now. Okay. Now let's talk about my favorite and one of the most
Chapter 19: Conditional writes: If-None-Match and If-Match
1:03:131 hour, 3 minutes, 13 secondsfascinating behaviors in object storage especially in AWS S3 which has this behavior. And this is also one of the
1:03:221 hour, 3 minutes, 22 secondsreasons there is a lot of buzz around write ahead log on top of S3 these days on Twitter. if you're active there and a
1:03:301 hour, 3 minutes, 30 secondslot of distributed systems building on top of S3 is because of this single feature which is conditional rights and
1:03:371 hour, 3 minutes, 37 secondsthis is pretty recent for the last almost 20 years object storage had no such behavior of compare and swap. So
1:03:461 hour, 3 minutes, 46 secondsfor an upload request or a put request for a file or an object it always overwrote any existing ones. So if two
1:03:541 hour, 3 minutes, 54 secondsdifferent processes wrote to the same key at the same time, one of them would silently win and the other one would
1:04:021 hour, 4 minutes, 2 secondsfail. And that is not a problem. But the problem is there was no way to detect the failure. There was no way to find
1:04:091 hour, 4 minutes, 9 secondsout which of the two process actually was successful. There was no way to define this condition programmatically.
1:04:171 hour, 4 minutes, 17 secondsThat only write this if does not already exist. only write this if it does not already exist. So that that behavior
1:04:261 hour, 4 minutes, 26 secondschanged in 2024 when S3 added the feature of conditional rights. Now you can send an upload request or a put
1:04:341 hour, 4 minutes, 34 secondsrequest with a header called if none match and set the value to star which means that create this object only if
1:04:421 hour, 4 minutes, 42 secondsthis key does not already exist. If it does exist, you get a 412 status code which means precondition failure instead
1:04:511 hour, 4 minutes, 51 secondsof it silently overwriting any existing ones. There is also another header called if match which takes an e tag and
1:05:001 hour, 5 minutesyou will use this one when you want to express the intention of replacing the object only if its current content is
1:05:091 hour, 5 minutes, 9 secondsstill what I read. And that expression helps us implement the compare and swap operation that we talked about earlier.
1:05:171 hour, 5 minutes, 17 secondsSo to explain a very simple scenario when you might need the if match header, let's imagine there are two clients,
1:05:251 hour, 5 minutes, 25 secondsclient A and client B. Client A reads the object from S3 and S3 gives it a unique E tag with some kind of
1:05:321 hour, 5 minutes, 32 secondsfingerprint. So imagine it as some kind of ID. So client A modifies the file locally. then sends a write request
1:05:421 hour, 5 minutes, 42 secondslet's say a put request which contains the if match header with the value of the original E tag it got from S3 when
1:05:501 hour, 5 minutes, 50 secondsit reaches S3 what does S3 do if the object's E tag it is sending matches the E tag S3 also contains it will be a
1:05:591 hour, 5 minutes, 59 secondssuccessful operation and S3 will commit that update and it will generate a new E tag for that but in the meantime while
1:06:071 hour, 6 minutes, 7 secondsclient A was working on the file locally and before client A's request reached S3, if client B also updated the same
1:06:161 hour, 6 minutes, 16 secondsfile, client B's update request reached the S3 before client A's request reach S3. In that case, S3 has already updated
1:06:251 hour, 6 minutes, 25 secondsthat object's E tag with client B's request. And because of that, client A's put request will fail with a 412 status,
1:06:351 hour, 6 minutes, 35 secondswhich means precondition failed. And what exactly is the benefit of this whole interaction that we talked about?
1:06:411 hour, 6 minutes, 41 secondsPreviously, depending on whose right request reached S3, either client A's or client B's, their right would have persisted. The client whose right
1:06:501 hour, 6 minutes, 50 secondsrequest reached S3 earlier would have lost their right. Now since we have this condition, client B's data which would
1:06:571 hour, 6 minutes, 57 secondshave been lost without this comparent swap feature is secure because S3 protects it using this whole if match
1:07:041 hour, 7 minutes, 4 secondsheader and E tag. If we take a look at a demo here using AWS CLI, the same command that we're tying the first one
1:07:131 hour, 7 minutes, 13 secondsreturns 200 and an E tag here. The second one when we try the same request
1:07:201 hour, 7 minutes, 20 secondsnow it returns a 412. Why? Because in the earlier one the object was already created. But since we are attaching this
1:07:291 hour, 7 minutes, 29 secondsheader which is if none match with star we are saying that only upload this
1:07:351 hour, 7 minutes, 35 secondsobject if it does not exist in the object storage. And since it already exists because of the earlier command it
1:07:441 hour, 7 minutes, 44 secondsthrows us the 412 error right in the next line. And this 412 error that you are seeing this is a huge deal. This is
1:07:521 hour, 7 minutes, 52 secondswhat we call as a distributed lock in a distributed file system concept. This whole interaction this is a huge deal
1:08:001 hour, 8 minutesfor distributed systems as I have already mentioned and a lot of systems built on top of S3 depend on it because
1:08:081 hour, 8 minutes, 8 secondsof these two headers which enable the conditional write property. Object stories now has a primitive on top of
1:08:161 hour, 8 minutes, 16 secondswhich you can build the whole coordination interaction and because of that people are doing a lot of different
1:08:231 hour, 8 minutes, 23 secondsfancy things on top of object storage like distributed systems and leader elections and even databases are using
1:08:301 hour, 8 minutes, 30 secondsobject storage for their write ahead logs. Why? Because now you can guarantee that exactly one writer wins because of
1:08:391 hour, 8 minutes, 39 secondsthis whole conditional write property and that is the number one requirement for a right ahead log. On top of that
1:08:471 hour, 8 minutes, 47 secondscombined with the strongly consistent property that we just saw of object storage they are perfect for being the
1:08:541 hour, 8 minutes, 54 secondsstorage of a right ahead log. So for the sake of this video to make it easy to visualize the scenario the immediate use
1:09:021 hour, 9 minutes, 2 secondsfor us is far simpler. So what is the immediate value? Now you can guarantee
1:09:081 hour, 9 minutes, 8 secondsthat an upload by any client by any user never silently corrupts any existing object which in turn protects you from
1:09:171 hour, 9 minutes, 17 secondsthe whole duplicate key bug that we talked about earlier. One disclaimer in the cloud market there are a lot of
1:09:241 hour, 9 minutes, 24 secondsobject storage providers and a lot of them claim to be S3 compatible. That is one term that you
1:09:321 hour, 9 minutes, 32 secondswill hear a lot in the object storage ecosystem. S3 compatible. What that means is in one line that roughly
1:09:421 hour, 9 minutes, 42 secondsspeaking that they support the same protocol as AWS S3. For example, Cloudflare R2 is called S3 compatible
1:09:501 hour, 9 minutes, 50 secondsbecause you can use the AWS SDK to interact with Cloudflare's ecosystem.
1:09:551 hour, 9 minutes, 55 secondsCloudflare R2 to be precise. That is what people mean when they say S3 compatible. The S3 compatible does not always mean that they support this
1:10:041 hour, 10 minutes, 4 secondscritical feature which is conditional right. For example, back blaze which is also a very famous consumer object
1:10:111 hour, 10 minutes, 11 secondsstorage provider but it does not support conditional write even though it is S3 compatible. So before depending on this
1:10:201 hour, 10 minutes, 20 secondscritical feature you need to check the documentation to see whether even though they are compatible the object storage
1:10:281 hour, 10 minutes, 28 secondshas the conditional feature or not conditional write feature or not. Now we get to the part where we answer how does
Chapter 20: Getting the file in: two architectures
1:10:351 hour, 10 minutes, 35 secondsa file actually get from a user's laptop into your object storage into your S3 bucket. Now there are two architectures
1:10:441 hour, 10 minutes, 44 secondsfor this. First one is through your server. This is the obvious one where the browser posts the file to your API.
1:10:521 hour, 10 minutes, 52 secondsYour back end receives it and it forwards it to the S3 bucket in the object storage. Your back end sees every bite. So it can validate the content
1:11:011 hour, 11 minutes, 1 secondproperly, scan it, compute the hash if it wants to, and it can reject it for any reason before it reaches object
1:11:081 hour, 11 minutes, 8 secondsstorage. And any kind of authorization that you'd implement here is just your normal authorization middleware. No,
1:11:161 hour, 11 minutes, 16 secondsnothing fancy. You won't have to configure any kind of additional course or anything like that. And mostly for
1:11:241 hour, 11 minutes, 24 secondssmall files like profile picture, CSV files, documents under a few megabytes, this can be fine. And we do use this
1:11:321 hour, 11 minutes, 32 secondspattern sometimes and there is no objective way to say that this is a wrong pattern because it does work for
1:11:401 hour, 11 minutes, 40 secondssmall files and there is no denying that. But there is a problem hiding in this one and the problem is buffering.
Chapter 21: The buffering trap, and streaming
1:11:481 hour, 11 minutes, 48 secondsFor example, if you call something like parse multipart form in a language like Go or you use the default body parser in
1:11:571 hour, 11 minutes, 57 secondsa node web framework, the entire file gets read into the memory into the RAM of your server. What happens with that
1:12:051 hour, 12 minutes, 5 secondsis a 100 megabyte upload is obviously 100 megabytes of memory. We already know that. So if you have 20 concurrent
1:12:141 hour, 12 minutes, 14 secondsuploads which means 20 users uploading files at the same time and each one is 100 megabytes you can easily exhaust the
1:12:231 hour, 12 minutes, 23 seconds2GB memory threshold that you have instantly and which brings us back to the same problem that we faced at the
1:12:311 hour, 12 minutes, 31 secondsbeginning of the video. Your container hits its memory limit depending on how much memory you have assigned to the container. It can also get killed
1:12:391 hour, 12 minutes, 39 secondsbecause of the out of memory error and it has to be restarted. Out of memory error is very famous for containers. The
1:12:471 hour, 12 minutes, 47 secondstricky part with this pattern is that while you are developing locally, it is not visible. This whole issue of container running out of memory. Why?
1:12:561 hour, 12 minutes, 56 secondsBecause your local development you usually test with small files or a couple of small files and your
1:13:031 hour, 13 minutes, 3 secondsconnection is usually fast connected to 100 MPS networks and your machine where you are doing the
1:13:111 hour, 13 minutes, 11 secondsdevelopment is usually very powerful more than 16 GB of RAM. So nothing really causes any problem. But the
1:13:181 hour, 13 minutes, 18 secondscorrect implementation if you are going with this pattern is to stream the data so that you never hold the whole file in
1:13:261 hour, 13 minutes, 26 secondsmemory. You read from the request body in chunks and write those chunks to the storage client using Amazon S3 SDK or
1:13:341 hour, 13 minutes, 34 secondswhatever you are using as they are arriving so that your memory usage is just one buffer, one small part of your
1:13:411 hour, 13 minutes, 41 secondswhole memory block. That is typically a few kilobytes regardless of how large the actual file is. whether it is 1
1:13:481 hour, 13 minutes, 48 secondsmgaby or 1 GB. So in go it would look something like this. You are using the multiart reader directly getting a part
1:13:561 hour, 13 minutes, 56 secondsas a reader and handing that reader to the uploader. So you are delegating without involving memory too much rather
1:14:031 hour, 14 minutes, 3 secondsthan parsing the whole form. And in pretty much every language, one safety mechanism you should have is to wrap the
1:14:131 hour, 14 minutes, 13 secondsbody in a size limit before you even begin to read anything from it. So that this whole class of error never happens.
1:14:211 hour, 14 minutes, 21 secondsIf a client sends a 4GB of data or 4 GB of file, they get cut off at your limit instead of being allowed to try. So if
1:14:301 hour, 14 minutes, 30 secondswe take a look at a demo for this whole inmemory thing, we have two servers and
1:14:361 hour, 14 minutes, 36 secondsboth of them are uploading the same 500 MB file twice and we have this program
1:14:441 hour, 14 minutes, 44 secondscalled BTOP and we are watching the process to monitor the memory. First one buffered version which means that it
1:14:511 hour, 14 minutes, 51 secondsreads the whole file into memory before sending it to storage. So as you can see the memory column on the right side it
1:14:591 hour, 14 minutes, 59 secondsis climbing as the body is arriving into the server. So by the end of it it ends
1:15:061 hour, 15 minutes, 6 secondsup folding about 500 mgabytes more than it started with. Now if you try the streaming version the same file the same
1:15:141 hour, 15 minutes, 14 secondsclient and the time is also the same which is 6 and 1/2 seconds but this one
1:15:201 hour, 15 minutes, 20 secondsonly holds a single chunk at a time. So now if you look at the memory, it is pretty flat. The line barely moves. And
1:15:291 hour, 15 minutes, 29 secondsthat is the whole difference between holding the whole file into memory and just passing it through. And even with streaming, this particular technique has
Chapter 22: The ceiling you cannot stream past
1:15:371 hour, 15 minutes, 37 secondssome limits that you cannot get around because your bandwidth is now the bottleneck. Your load balancer typically
1:15:441 hour, 15 minutes, 44 secondshas an idle timeout of let's say 60 seconds by default in most cases. And if it is a slow mobile connection, it will
1:15:521 hour, 15 minutes, 52 secondsmost likely hit the limit unless you have increased the default idle timeout.
1:15:561 hour, 15 minutes, 56 secondsSimilarly, if you are using a reverse proxy, most likely something like EngineX or Caddy or the popular ones. It
1:16:041 hour, 16 minutes, 4 secondsalso has a body size limit and EngineX is pretty notorious for the 413 error
1:16:111 hour, 16 minutes, 11 secondswhich is request entity too large. And the reason is exactly this scenario. And if you're using a serverless function or
1:16:181 hour, 16 minutes, 18 secondsan API gateway, you also have a hard payload cap of a few megabytes. And that
1:16:261 hour, 16 minutes, 26 secondsis something you cannot even raise. So all in all, this architecture works in some scenarios if you're lucky with
1:16:331 hour, 16 minutes, 33 secondssmall files for some traditional servers, but it is not recommended. It is not something that we call production
1:16:401 hour, 16 minutes, 40 secondsgrade architecture. Which brings us to the second architecture which is the pre-signed URLs which is the right architecture the right pattern to
Chapter 23: Pre-signed URLs
1:16:491 hour, 16 minutes, 49 secondsimplement it. The solution to all the problems that we saw is to let the browser talk directly to the bucket
1:16:561 hour, 16 minutes, 56 secondsinstead of us instead of us delegating or acting as a relay server. We just let the browser talk to the bucket so that
1:17:051 hour, 17 minutes, 5 secondsthe data the bytes never go through our server or touch our server. But the problem is that in most production
1:17:131 hour, 17 minutes, 13 secondssystems the bucket is private and it should be that is the right thing to do because making your bucket public is a
1:17:201 hour, 17 minutes, 20 secondsmajor security risk. So it has to be private and on top of that obviously we
1:17:281 hour, 17 minutes, 28 secondscannot really give our AWS S3 or storage credentials to the browser also directly. Now the problem is how to give
1:17:361 hour, 17 minutes, 36 secondsa client a browser permission or capability to talk to the bucket and to communicate with it without any security
1:17:451 hour, 17 minutes, 45 secondsrisk. And it needs to be able to do exactly one operation on exactly one
1:17:521 hour, 17 minutes, 52 secondskey, one object for exactly the next 5 minutes without leaking any kind of credential. And that exactly is the
1:18:011 hour, 18 minutes, 1 secondanswer this architecture has which is pre-signed UR. It's a very beautiful architecture. Solves the problem in a very graceful manner. Now a pre-signed
1:18:101 hour, 18 minutes, 10 secondsURL is just a normal URL with a bunch of query parameters. An algorithm, your
1:18:161 hour, 18 minutes, 16 secondsaccess key ID, your timestamp, an expiry which is written in seconds, a list of which headers are covered, signature
1:18:251 hour, 18 minutes, 25 secondswhich is an HMAC, a keyed hash, and it is computed over a string that describes
1:18:321 hour, 18 minutes, 32 secondsthe request which is an H method, the bucket, the key, the expiry and pretty much all of it. All of that is hashed
1:18:391 hour, 18 minutes, 39 secondswith your secret key. So looking at the flow, the browser works this way. It sends a put request to that URL and the
1:18:491 hour, 18 minutes, 49 secondsstorage service your Amazon S3 takes the request and it rebuilds the same string from it. It computes the HMAC with its
1:18:581 hour, 18 minutes, 58 secondsown copy of the secret and it tries to compare both of them. If the match then the request is passed through and it is
1:19:051 hour, 19 minutes, 5 secondsauthorized. But if the browser changes even one character of the key or the method or it tries to use it after the
1:19:131 hour, 19 minutes, 13 secondsexpiry, the recomputed hash, the recomputed signature will not match and it gets rejected. And this whole thing
1:19:201 hour, 19 minutes, 20 secondscompletely solves our problem which is the credential never leaves our server but the browser gets the capability to
1:19:281 hour, 19 minutes, 28 secondscommunicate with our bucket without any security risk. to see a demo for this presign URL thing. We have a page here,
1:19:381 hour, 19 minutes, 38 secondsa front-end app which is talking to S3 through our server. So first thing is the page asks our own server for a
1:19:461 hour, 19 minutes, 46 secondssigned URL and this is what it comes back the algorithm the credential the date an expiry of 60 seconds and the
1:19:561 hour, 19 minutes, 56 secondsheaders it covers and the signature at the end. Now we try to upload with it.
1:20:021 hour, 20 minutes, 2 secondsSo if you look at the network panel, the request is a put request straight to the bucket's own domain, not to our server and it carries no credentials at all.
1:20:141 hour, 20 minutes, 14 secondsAnd the status that comes back is 200, which means it is stored successfully.
1:20:191 hour, 20 minutes, 19 secondsNow there is a button here which when we click it simulates the whole thing which is wait 60 seconds and send exactly the
1:20:281 hour, 20 minutes, 28 secondssame request again. And when we do that we get a 403 forbidden error because the URL is dead now. And similarly if we try
1:20:381 hour, 20 minutes, 38 secondsanother experiment here which is a URL which is still alive but we change one single character of the key. That's what
1:20:461 hour, 20 minutes, 46 secondsthis button does and when we click on it the signature does not match and the bucket refuses it with the 403 error.
Chapter 24: The hole in a signed URL: POST policies
1:20:541 hour, 20 minutes, 54 secondsNow there is a bug hidden in this architecture which is you generate a pre-signed upload URL for a user who
1:21:011 hour, 21 minutes, 1 secondsays that they want to upload a profile picture. Now the question is what is stopping the user from uploading a 5GB
1:21:101 hour, 21 minutes, 10 secondsfile to that URL? Nothing because the signature covers the method the bucket
1:21:161 hour, 21 minutes, 16 secondsthe key but no one really enforces the size limit of the body. So what is the
1:21:231 hour, 21 minutes, 23 secondssolution for that? That is a pre-signed post URL with a policy. So instead of signing a URL, you sign a small JSON
1:21:321 hour, 21 minutes, 32 secondspolicy document and hand the client back a URL plus a set of form fields. And that policy form will contain the
1:21:401 hour, 21 minutes, 40 secondsconditions. What kind of conditions? The important one here is the content length range, which is a hard minimum and
1:21:471 hour, 21 minutes, 47 secondsmaximum size enforced by the object storage service itself. Our server does not have to get involved in that. We
1:21:551 hour, 21 minutes, 55 secondsdelegate that responsibility to the object storage. On top of that, you can also enforce the requirement that the content type should start with something
1:22:041 hour, 22 minutes, 4 secondslike image slash if you want. You can also enforce that the key starts with a specific prefix so that the client
1:22:111 hour, 22 minutes, 11 secondscannot write outside their folder to bypass any of the security restrictions.
1:22:171 hour, 22 minutes, 17 secondsAnd if the client violates any of these conditions, the object storage itself rejects the whole request and you will get this entity to large error. The data
1:22:271 hour, 22 minutes, 27 secondswill never get stored. This is what it looks like on the server. There are three conditions. A size range between 1
1:22:341 hour, 22 minutes, 34 secondskilob and 5 mgaby. A content type that has to start with an image and a key
1:22:411 hour, 22 minutes, 41 secondsthat has to start with this tenant and user prefix so that it cannot escape.
1:22:471 hour, 22 minutes, 47 secondsAnd on the client side, if we take a look at this, two things that we have to mention, which is the file field has to
1:22:551 hour, 22 minutes, 55 secondsbe appended last in the form data and should not set the content type on the fetch. It should let the browser set the
1:23:041 hour, 23 minutes, 4 secondsmultiart boundary itself. Now coming back to our earlier demo, we have the same page but a second tab. We have two
1:23:111 hour, 23 minutes, 11 secondsrounds. Round one, let's do the knife flow. The page asks for a pre-signed UR
1:23:181 hour, 23 minutes, 18 secondsfor a profile picture. And then instead of uploading an image of a few kilobytes, it uploads 300 megabyte file
1:23:261 hour, 23 minutes, 26 secondsinstead. So if you look at the network panel, this is an actual put request.
1:23:311 hour, 23 minutes, 31 seconds300 mgabytes of file going straight into the AWS S3 bucket. And it approves it.
1:23:371 hour, 23 minutes, 37 secondsIt takes the file. It stores it. We get the 200 status code. And now the bucket holds 314 million bytes from a URL that
1:23:471 hour, 23 minutes, 47 secondswas signed for a profile picture which is obviously wrong. Now round two the
1:23:541 hour, 23 minutes, 54 secondssame file but this time the URL comes with a policy and now if we try it we get a 400 which is entity too large and
1:24:031 hour, 24 minutes, 3 secondsnothing is stored in our S3 bucket. Now with the policy if we try with another
1:24:091 hour, 24 minutes, 9 secondsfile which is around 415 kilob image with the same policy now it goes through
1:24:181 hour, 24 minutes, 18 secondsthe file is stored because it matches the policies size condition. Similarly, if we try to enable this toggle which
1:24:271 hour, 24 minutes, 27 secondstries to upload it in a different users prefix and this time we get another error which is 403 again and S3 refuses
1:24:371 hour, 24 minutes, 37 secondsit and it also tells us the exact condition of why it failed. The last piece of the upload problem is one of
Chapter 25: The two-phase flow: telling your database
1:24:441 hour, 24 minutes, 44 secondsthe problems we discussed at the beginning of the video, which is if the browser uploads directly to the storage,
1:24:511 hour, 24 minutes, 51 secondshow does the server know about it? It will never see the upload happen, right?
1:24:561 hour, 24 minutes, 56 secondsIf the server never sees it, how will the database find about it? How will it store the path or whatever it needs to
1:25:031 hour, 25 minutes, 3 secondsfetch it the next time? Because later on when the they issue a get request to fetch their profile picture or their
1:25:111 hour, 25 minutes, 11 secondsvideo we can refer to the particular database row and column to find the S3 object storage path fetch the file from
1:25:181 hour, 25 minutes, 18 secondsthe object storage and return it. But if you don't know the exact key we cannot serve it and the answer to that is a
1:25:261 hour, 25 minutes, 26 secondstwo-phase flow. First the client the browser it asks the backend for an upload. The backend authorize it,
1:25:351 hour, 25 minutes, 35 secondsverifies it and generates the key for the object beforehand. It creates the name beforehand which is going to be the
1:25:431 hour, 25 minutes, 43 secondsidentity of the object and it writes a database row with the status pending. It also saves the key and whatever other
1:25:511 hour, 25 minutes, 51 secondsexpected conditions and constraints. In return, it sends back the pre-signed post URL back to the browser. Before any
1:25:591 hour, 25 minutes, 59 secondsdata moves from the client to the server, the database already has a record of the intent of the client with the identity of the object. Now the client, the browser starts the upload.
1:26:101 hour, 26 minutes, 10 secondsAfter the upload is finished, it calls a completion API on your back end with the upload ID it got from the phase one, not
1:26:181 hour, 26 minutes, 18 secondsthe key, the upload ID. Then the server initiates a head request, a head object to be precise, to the object storage in
1:26:261 hour, 26 minutes, 26 secondsS3. And this head call this is just a metadata call and it does not really cost anything. What it does is it
1:26:341 hour, 26 minutes, 34 secondsverifies whether the object actually exists whether the size is within the expected range and whether the content
1:26:411 hour, 26 minutes, 41 secondstype is expected or not. When all these conditions are passed in database we change the status from pending to
1:26:481 hour, 26 minutes, 48 secondssomething like completed or ready. Now a logic hole here is we need some kind of cleanup workflow some kind of cleanup
Chapter 26: Cleanup: the uploads that never finish
1:26:551 hour, 26 minutes, 55 secondspath. Why? Because some percentage of these uploads will get abandoned because of various client behaviors, connection
1:27:031 hour, 27 minutes, 3 secondserrors or browsers getting cut off from network or the tab closing whatever can happen because it is client set which we
1:27:111 hour, 27 minutes, 11 secondsdon't have any control over and if it is a slow network or a mobile network there can be hundreds of reasons why the file
1:27:181 hour, 27 minutes, 18 secondsdid not get uploaded or the file got uploaded but the completion API never got called and there are various
1:27:241 hour, 27 minutes, 24 secondsscenarios that can happen for that. And we usually have a life cycle rule on the bucket that deletes anything under the
1:27:341 hour, 27 minutes, 34 secondspending prefix after 24 hours. Usually with a small background job. We have already covered background jobs in a
1:27:411 hour, 27 minutes, 41 secondsprevious video. And that background job scans all the pending rows from the last 24 hours and it marks them as expired.
1:27:501 hour, 27 minutes, 50 secondsAnd this job is pretty important because it keeps your database and your object storage from drifting apart from the
1:27:591 hour, 27 minutes, 59 secondsissue of having different sources of truth. Because your database is the source of truth for what files exist and
1:28:071 hour, 28 minutes, 7 secondsthe bucket is the source of truth for the actual data of the files, the actual bytes. And anytime those two different
1:28:141 hour, 28 minutes, 14 secondssystems disagree, we need some kind of background job to clean that up, to resolve that.
1:28:201 hour, 28 minutes, 20 secondsOne more small thing that will help you avoid any confusion later is related to course. Whenever we are talking about the browser course will always come up.
Chapter 27: CORS
1:28:311 hour, 28 minutes, 31 secondsSo when a browser uploads directly to a different origin which is three, Cloudflare R2, back blaz B2 or whatever
1:28:401 hour, 28 minutes, 40 secondsobject storage service that you're using it is a cross origin request. That's when course gets triggered. So for that request to be successful, your object
1:28:491 hour, 28 minutes, 49 secondsstorage bucket should have a course configuration that explicitly allows the front-end site origin, your front end's
1:28:571 hour, 28 minutes, 57 secondsdomain. It should allow the put or post method and it should also expose the E
1:29:041 hour, 29 minutes, 4 secondstag header. We'll cover the use of the E tag header in the next section where we'll need this header for the multi-art
1:29:101 hour, 29 minutes, 10 secondsuploads also. So if your upload works in curl in your terminal or in Postman but
1:29:171 hour, 29 minutes, 17 secondsit fails in your browser then most likely it is because of the course and you should probably check your bucket's course policy.
Backend from first principles
Sriniously
24/31




1
true
31:24
1. Roadmap for backend from first principles
Sriniously

2
true
3:53
2. Walk the path of a true backend engineer
Sriniously

3
true
19:01
3. What is a Backend, how do they work and why do we need them?
Sriniously

4
true
10:11
4. Benefits of learning backend engineering from first principles
Sriniously

5
true
1:18:13
5. Understanding HTTP for backend engineers, where it all starts
Sriniously

6
true
24:04
6. What is Routing in Backend? How Requests Find Their Way Home
Sriniously

7
true
21:48
7. Serialization and Deserialization for backend engineers
Sriniously

8
true
1:35:57
8. Authentication and authorization for backend engineers
Sriniously

9
true
42:48
9. Validations and transformations for backend engineers
Sriniously

10
true
59:57
10. What are controllers, services, repositories, middlewares and request context?
Sriniously

11
true
2:03:34
11. Complete REST API Design
Sriniously

12
true
2:45:25
12. Mastering Databases with Postgres
Sriniously

13
true
1:04:23
13. Caching, the secret behind it all
Sriniously

14
true
55:47
14. Task queues and background jobs
Sriniously

15
true
32:08
15. Full text search using Elasticsearch for blazingly fast search
Sriniously

16
true
1:09:25
16. Error Handling and Building Fault Tolerant Systems
Sriniously

17
true
36:14
17. Production-grade Configuration Management
Sriniously

18
true
39:51
18. Logging, Monitoring and Observability
Sriniously

19
true
35:56
19. Graceful Shutdown
Sriniously

20
true
2:50:03
20. Backend Security: Everything You Need to Know
Sriniously

21
true
1:47:31
21.1. Backend Scaling and Performance Engineering: Part-1
Sriniously

22
true
2:18:11
21.2. Backend Scaling and Performance Engineering: Part-2
Sriniously

23
true
1:28:06
22. Concurrency & Parallelism: IO Bound vs CPU Bound
Sriniously

true
1:29:29
23. Object Storage - Everything You Need to Know: Part -1
Sriniously

25
true
49:37
24. Object Storage - Everything You Need to Know: Part - 2
Sriniously

26
true
51:54
25. Real-Time Backends
Sriniously

27
true
1:24:32
26. Testing for Backend Engineers: mocks, TDD and coverage
Sriniously

28
true
1:33:18
27. The Twelve-Factor App
Sriniously

29
true
43:55
28. OpenAPI: The universal contract between clients and servers
Sriniously

30
true
56:07
29. Webhooks: how the server calls you
Sriniously

31
true
1:48:26
30. DevOps for backend engineers
Sriniously


All

From the series

Related

For you

9:58
New
My Honest 4-Month Job Switch Story (2.5 YOE) — No Magic Roadmap
Engineer's Log
5.9k
2 days ago


1:03:11
New
[LIVE] How to Get Your First Job or Internship (Places Nobody Tells You About)
Sheryians Coding School
15k
Streamed 15 hr ago


26:32
New
RAG Explained: Retrieval Augmented Generation | How AI Gets Smarter
Engineering Hustles by Hukmraj
4
5 hr ago


14:44
The Most Unique DSA Roadmap You'll Find - No one tells you these tips
Mahima Hans
246k
3 wk ago
Auto-dubbed


12:35
New
How Your Authenticator App Works Without Internet | TOTP Explained
Piyush Garg
29k
1 day ago


9:40
I Wasted 1 Year on DSA Playlists.... Until I Used AI
Tarun Dilwal
66k
9 days ago


11:26
New
How to Crack TCS, Infosys, Accenture & Wipro in 2027
Genie Ashwani
65k
3 days ago


5:58
New
How to become a software developer in 2027
Engineering Digest
20k
16 hr ago


24:12
New
2027 Will Be Brutal. You Need To Be Ready!
Dhruv Rathee
25m
4 days ago


9:47
New
NEVER Forget DSA- Follow this System
Mahima Hans
72k
2 days ago
Auto-dubbed


29:49
Web Development Roadmap 2027 with AI | Beginner to Job-Ready | Step by Step
Sheryians Coding School
112k
13 days ago

33:11
Tune Kya Mere Ko Yeda Samjha Hai Kya? | Akshay Kumar, Govinda | Bhagam Bhag | Movies in Parts - 1
ShemarooMe USA
4.5m
1 yr ago

17:48
Learn Coding in 2027: Stop Following the Old Roadmap!
CodeWithHarry
1.7m
9 days ago

5:54
New
i wasted 2 Years on DSA - watching Lectures
ansh speaks
216k
1 day ago

5:26
LYRICAL: Awari Song | Ek Villain | Sidharth Malhotra | Shraddha Kapoor
T-Series
126m
12 yr ago

12:03
They were waiting for her | Priyanka Reddy Case | V4 Viral Files
V4 Viral Files
4.5m
3 mo ago

6:20
New
Commit45 New Year Challenge | Strivers SDE Sheet Challenge | Prizes worth 3.5L+
take U forward
437k
4 days ago

11:05
JUST DO this for 10 Days & Fix Your Gut Health for Life
Dr Shubham Vatsya Gastroenterology
3.1m
2 wk ago

30:02
New
AI is Doing Everything. Why Learn Anything?
Anurag Singh ProCodrr
13k
1 day ago

14:31
How To Find Job As A Software Engineer In Noida, Gurgaon? How To Find Job After BCA ,How To Find Job
Faizan BCA
54k
1 yr ago
```
