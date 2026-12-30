# Video 19 — Graceful Shutdown

- Creator: Sriniously.
- Playlist entry/source label: 19 / 19 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 35:56 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `b576912b-da0d-4870-b15a-744dad5cb0ef`), including 10 chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: The problem of shutdowns
0:000 secondsLet's picture a very realistic scenario.
0:033 secondsYou're in the middle of processing a critical payment transaction and suddenly your server needs to restart
0:1111 secondsfor a deployment. Someone pushed something to the production environment and your server needs to deploy itself.
0:2020 secondsAnd of course, we have uh techniques like zero downtime deployment etc. which
0:2626 secondsmakes sure that our existing server does not go down before our new server, the server with our new code comes up and is
0:3636 secondsready to receive traffic. Those mechanisms are there. But at some point when our new server is ready to go
0:4444 secondsonline, is ready to receive traffic, our old server has to shut down. It has to stop receiving traffic and the
0:5252 secondstransition will happen to the new server. During that moment we are talking about that part that critical
0:5959 secondsmoment and you are in the middle of a transaction. Let's say you are in the middle of a e-commerce transaction you are buying something from Amazon or
1:071 minute, 7 secondsFlipkart and Amazon server or Flipkart server needs to restart for some kind of deployment. Now the question is what
1:151 minute, 15 secondsexactly happens to that payment and does it get lost in the digital world or does
1:231 minute, 23 secondsthe customer you do you get charged twice because of some kind of race condition. All these scenarios you have
1:311 minute, 31 secondsto think about as a backend engineer and this is not a new problem. This problem has been around since the start of
1:391 minute, 39 secondsservers and backends. And of course we already have a solution and that solution is called graceful shutdown and
1:471 minute, 47 secondsit is exactly as the name sounds. We want to stop our server gracefully. We don't want to stop abruptly suddenly.
1:561 minute, 56 secondsThat is the whole idea and of course there are some surrounding concepts some surrounding concepts to understand so
2:042 minutes, 4 secondsthat you have your foundations clear why we are doing this etc. So if we want to oversimplify what graceful shutdown
2:122 minutes, 12 secondsmeans for our server, it we can basically say that we want to teach our server, we want to teach our back end good manners in the sense cannot stop
2:202 minutes, 20 secondsabruptly when it is between a transition into a new deployment. It has to perform some kind of steps, some kind of good
2:272 minutes, 27 secondsmanner in the sense it cannot just slam the door when it is time to leave, when it is time to shut down. Instead, your
2:352 minutes, 35 secondsback end, your application, it politely finishes whatever it is doing. It finishes its ongoing conversations, says
2:422 minutes, 42 secondsgoodbye to all the guests and cleans up after itself, then finally closes the door. That's what we mean by good
2:502 minutes, 50 secondsmanners. When you have guests over, when you're talking to them, when it's 9:00, when it's time to go to sleep, you don't just push your guests out of the door
2:592 minutes, 59 secondsand slam the door on their face. There are some steps you have to perform. So it's similar in that way. And in this
3:053 minutes, 5 secondsvideo, we'll talk about the art and the science of making your backend applications as good manner, as
3:153 minutes, 15 secondsefficient as possible. And worrying about graceful shutdown will give your application a very good user experience
3:243 minutes, 24 secondsand also avoid issues like data corruption like we just talked about. If you are in between a transaction some
3:313 minutes, 31 secondskind of payment transaction then we can avoid issues like double charging the customer and the transaction getting
3:373 minutes, 37 secondslost and processing refunds etc. Let's start with the first concept which is process life cycle management. Now we
Chapter 2: Process lifecycle
3:463 minutes, 46 secondsare talking about this because your back end is an application which will run as a process in some kind of server in some
3:543 minutes, 54 secondskind of computer. So every application runs in a server within a process. This is an important thing. It runs within a
4:034 minutes, 3 secondsprocess. If you are familiar with operating system concepts, then uh it will make sense to you. Otherwise, not a big deal. You can just learn the term
4:104 minutes, 10 secondswhich is called process. Whatever you run, everything that runs in an operating system runs as a process. And
4:174 minutes, 17 secondslike all the living things, every process has a life cycle. when it starts, how it starts, when it ends, and
4:244 minutes, 24 secondshow it ends. So in a way they're born when the process starts and they live while the process is executing and they
4:334 minutes, 33 secondsdie when the process is terminated. This whole thing is called the life cycle of a process. Now for implementing or
4:414 minutes, 41 secondsunderstanding graceful shutdown, we have to understand this process life cycle because that is very closely connected to how graceful shutdown is implemented.
4:494 minutes, 49 secondsSo this is our OS, the operating system where our process is running, our application is running. When your
4:574 minutes, 57 secondsoperating system decides that it's time for your application to stop running, it does not just pull the plug, right? It
5:045 minutes, 4 secondsdoes not just kill the process. It follows a established protocol, an established protocol of communication.
5:115 minutes, 11 secondshow to communicate with the process to say that it's time for you to stop and we are going to follow these these these steps and then we are going to stop it.
5:205 minutes, 20 secondsSo you can imagine it like a conversation between your operating system and your application which is running inside a process in your
5:285 minutes, 28 secondsoperating system. To simplify it, your operating system sends a message in the conversation like hey it's time for you to stop and your application returns a
5:375 minutes, 37 secondsmessage that okay give me a few minutes or give me a few seconds realistically speaking then I'll stop myself or you
5:455 minutes, 45 secondscan stop me and of course this conversation does not happen through text we are talking about programs here so they don't understand text and this
5:545 minutes, 54 secondswhole communication between your application and your operating system.
6:006 minutesThis whole communication this happens through a concept called signals. Now signals are an important concept in Unix
Chapter 3: Interprocess communication
6:096 minutes, 9 secondsoperating system. When I say Unix operating system, we mean all the Linux operating system whatever you're
6:166 minutes, 16 secondsfamiliar with the Arch Linux, Ubuntu etc. and also Macs. Mac has also
6:236 minutes, 23 secondsoriginated from a Unix core a Unix kernel and mostly when we are talking about servers we mean Linux only because
6:326 minutes, 32 seconds99% of the time you'll see uh whenever we deploy our application in some kind of server some kind of cloud provider it
6:396 minutes, 39 secondsusually selects a Linux operating system and deploys your application there you'll never see Windows except for some
6:466 minutes, 46 secondsspecialized use cases like Windows server etc mostly we use Linux based operating systems for deploying our
6:536 minutes, 53 secondsservers. Now, Unix operating systems they have this concept called signals which is used for IPC. Again, if you are
7:017 minutes, 1 seconda computer science students, you'll know this term is called interprocess communication. Simply speaking, this is a technique using which two processes
7:107 minutes, 10 secondscan communicate with each other with some established protocol which you don't have to worry about. Now, the way
7:167 minutes, 16 secondsit works is you have your application here, right? It is running inside a process. This is a process. Your
7:257 minutes, 25 secondsapplication is running inside a process and it registers some handlers. And what do we mean by handlers? Handlers are basically uh you can imagine some kind
7:337 minutes, 33 secondsof code which waits and which is continuously running behind the scenes and it is waiting for a waiting for some
7:427 minutes, 42 secondskind of communication some kind of signal from your application for these signals right these operating system
7:507 minutes, 50 secondsconcepts of communicating between two processes these are called signals and your application registers creates some
7:587 minutes, 58 secondskind of handlers that detects Whenever these signals come and then it does something and we'll talk about what
8:058 minutes, 5 secondsit does exactly and these handlers they basically say that they're basically telling to your operating system that
8:128 minutes, 12 secondswhen you want me to stop send me this specific message. Of course you cannot say that just stop. That does not work.
8:208 minutes, 20 secondsIt is text which is just human readable. So it has to be some kind of message.
8:268 minutes, 26 secondsWe'll talk about what kind of message it is. that your handlers your application using or through its handler saying that
8:338 minutes, 33 secondswhenever you want me to stop you have to send me this specific message and I'll handle it appropriately. I'll handle
8:418 minutes, 41 secondsI'll stop myself using predefined protocols using predefined steps. Let's talk about these signals. What do I
Chapter 4: Polite termination signals
8:498 minutes, 49 secondsmean? There are two major types of signals we'll talk about but one is sig term and the second one is sig kill this
8:588 minutes, 58 secondspart this sig this basically means signal this also means signal and these are the commands you can say one is for
9:069 minutes, 6 secondstermination one is for cl we'll soon talk about what is the difference between them now let's talk about the first one which is sig term now as I
9:149 minutes, 14 secondssaid sig the first part means obviously signal and the second part means terminate terminate Now sick term signal
9:229 minutes, 22 secondswhich means terminate. It is a polite way for your operating system to ask your application to shut down. It is not
9:309 minutes, 30 secondsan extreme way. It is just a some kind of nudge. So imagine you are standing and someone just comes from behind and
9:379 minutes, 37 secondsjust pokes at your shoulder like hey you can imagine the sigtom signal something like that. It is a very gentle nudge and
9:469 minutes, 46 secondsit means that whenever your operating system sends a s term signal to your application it means that hey excuse me
9:539 minutes, 53 secondscould you please finish up and leave right it is a very gentle request and because of that your application your
10:0010 minutesback end has an opportunity to complete whatever it is already doing right it it it does not have to leave that moment
10:0810 minutes, 8 secondsonly it has some kind of window we'll talk about what kind of window it has some kind window a few seconds to complete whatever it is doing. Now what
10:1710 minutes, 17 secondsit might be doing? So since we are talking about back end an HTTP back end it might be processing some requests
10:2510 minutes, 25 secondsthat is the primary thing your back end does your client your front end whatever your client have some kind of app some kind of web app some kind of chrome
10:3410 minutes, 34 secondsextension whatever your client is it sends HTTP requests to your back end and your back end processes those and returns some kind of response at a
10:4310 minutes, 43 secondsrandom point of time your back end is probably processing let's say 10 or 12 requests And if your application is big
10:5010 minutes, 50 secondsenough, let's say it is processing around 500 or 600 requests concurrently at one point of time. So when it gets a
10:5810 minutes, 58 secondssdum signal, it's time for it to finish processing those requests. Let's write it down whatever it does. First, finish
11:0811 minutes, 8 secondsexisting requests. That's the first thing. Second, clean up resources. We'll talk about what does cleanup actually
11:1611 minutes, 16 secondsmean for your back end. And the third is exit. Now we'll talk about we'll go deep into one and two just a bit after we
11:2411 minutes, 24 secondstalk about both summ. But for now let's just keep it very high level. Now we already understood that sik term is a
11:3311 minutes, 33 secondsvery gentle request from your operating system to your application to your back end to finish up whatever it is doing and clean up resources and leave
11:4011 minutes, 40 secondsgracefully. So who exactly uses this kind of signal? Now this signal is mostly used by deployment systems or
11:4911 minutes, 49 secondsprocess managers or orchestration platforms like Kubernetes etc. Basically any kind of system that you have established for managing your process.
11:5911 minutes, 59 secondsIt can be a Kubernetes or something like systemd or or PM2 if you are familiar with PM2 process manager. So these
12:0712 minutes, 7 secondsthings these systems these tools they use this signal which is sig term to properly let your application finish
12:1512 minutes, 15 secondswhatever it is doing and clean up and leave gracefully. Second I forgot about another important signal which is sig
Chapter 5: Handling SIGINT interrupts
12:2412 minutes, 24 secondsint. We have the kind of signal which is second as I said the first part this is called signal and this is for this case
12:3412 minutes, 34 secondsis an interrupt an interrupt. Now when does this happen? If you are a developer you probably already using this which is
12:4212 minutes, 42 secondsthe most famous use case of this signal is control + c. If you have worked with any kind of command line applications,
12:5012 minutes, 50 secondsany kind of terminal based applications then you have most probably used this uh some kind of process is running some kind of task is running and if you want
12:5812 minutes, 58 secondsto abruptly close it at that moment you can press Ctrl C in your keyboard and that process is instantly stopped. Say
13:0513 minutes, 5 secondsfor example here I am running a back end a backend process in my local of course it is a go based back end and this is
13:1413 minutes, 14 secondscurrently running it is ready to accept request and it is serving any kind of client that is sending request to it now if I want to close it what do I do I
13:2313 minutes, 23 secondsjust press control and c in my keyboard and here you can see that we have of course implemented graceful shutdown for this application that's why we are
13:3113 minutes, 31 secondslogging whatever is happening in our app but For now, let's focus on this part where it says that a signal has been
13:4013 minutes, 40 secondsreceived and the signal type is an interrupt signal. As we saw, this requires a user a developer to press
13:4913 minutes, 49 secondssome key in this case control C using a keyboard. This is mostly used during development environments. We as
13:5713 minutes, 57 secondsdevelopers mostly use it process to process communication. when process to process communication is happening they normally don't use it since a sig
14:0614 minutes, 6 secondsinterrupt based signal uh requires some kind of key press control C. So it is also called a user initiated shutdown
14:1514 minutes, 15 secondsand in pretty much all the cases you want to handle the signal sig int the same way you are handling sig turn. If
14:2414 minutes, 24 secondsyou think about it, it makes sense. It does not matter whether your process, whether your back end is running in a development environment in your local
14:3114 minutes, 31 secondsand you want to stop it using Ctrl C versus if it is running in your cloud provider in let's say it is running
14:4014 minutes, 40 secondsinside an AWS EC2 instance and you are using a process manager called PM2 is a process manager and you have deployed
14:4814 minutes, 48 secondsyour back end in a EC2 instance. So when there is time to stop your application,
14:5514 minutes, 55 secondsyou'll be using PM2 in some kind of programmatic way or manually. And PM2 will send a signal to your back end
15:0215 minutes, 2 secondswhich will be SIG term signal. As I said, sig int signal will be used by developers because it requires a key press. Sig term signal will be used by
15:1215 minutes, 12 secondsprograms. In both these cases, we will want to handle our shutdown process the same way. It does not really matter if a
15:2015 minutes, 20 secondshuman is initiating it or a program is initiating it. The what matters is the intention we want to shut down. So we
15:2715 minutes, 27 secondswant to shut down in a clean way, a graceful way. Now let's talk about the final thing which is let's write it in
15:3415 minutes, 34 secondsred since it is a kill signal which is sig kill. As I said the first part means signal and the second part is the actual
Chapter 6: The kill signal
15:4215 minutes, 42 secondscommand which is a kill command and it is exactly as it sounds like we want to instantly kill the application. The
15:5015 minutes, 50 secondsinteresting thing about this signal is this cannot be caught or it cannot also be ignored which means that in our
15:5715 minutes, 57 secondsapplication we cannot register some kind of handler and those handlers will be able to do some kind of tasks. they will
16:0516 minutes, 5 secondsbe able to do some kind of cleanup etc etc when they receive s kill signal that will not happen because this particular
16:1316 minutes, 13 secondskind of signal it cannot be detected by our application our application is not given that kind of permission right that
16:2116 minutes, 21 secondskind of capability or also it cannot be ignored which means that you cannot say since I was not able to detect it which
16:2916 minutes, 29 secondsbasically means that I'll just ignore it we don't have to really stop that also does not happen. So if your application
16:3616 minutes, 36 secondsis sent a kill signal, it will not be able to detect it and it has to stop at
16:4316 minutes, 43 secondsthat particular moment. Nothing else happens. It just stops. That's why it is called a kill signal. You can imagine it
16:5016 minutes, 50 secondsas a nuclear option. This is the equivalent of instead of doing this, clicking on your system icon and
16:5916 minutes, 59 secondsclicking on shutdown, you what you do, you just go to your power plug and you just pull the plug. That's it. Your
17:0617 minutes, 6 secondscomputer just dies. That is exactly how signal works. And this is why graceful shutdown is an important concept. If you
17:1417 minutes, 14 secondsdon't respond, if you don't respect the polite signals and what do I mean by polite signals? Sit term and sing int.
17:2317 minutes, 23 secondsThese are the polite signals which let you to finish whatever you are doing which let you to clean up and which let you to gracefully exit. If you don't
17:3117 minutes, 31 secondsrespect those signals then eventually of course you will receive a kill signal.
17:3617 minutes, 36 secondsSo you will have to stop and you don't even get the opportunity to clean up after yourself. Now that we have a very
17:4417 minutes, 44 secondshigh level idea about uh three different kinds of signals the polite signals, the impolite signals and what exactly
17:5017 minutes, 50 secondshappens. Let's talk about two important things here that we briefly talked about. The first one is what does it
Chapter 7: Connection draining
17:5917 minutes, 59 secondsmean by finishing existing requests and what does it mean by cleaning up resources. Right? These are the two important steps which happens during a
18:0718 minutes, 7 secondsgraceful shutdown process. The first important part of a graceful shutdown which is stopping on the-fly request. What do we mean by on the-fly requests?
18:1618 minutes, 16 secondsYour HTTP server your back end it is able to cater to or it is able to process multiple requests at the same
18:2418 minutes, 24 secondstime or concurrently basically. So when it is time to stop your back end, when it is time to stop your server, at that
18:3318 minutes, 33 secondspoint it is possible that your back end is already processing a couple of requests. Now it can be 10, 12 or it can
18:4118 minutes, 41 secondsbe hundreds or it can be thousands depending on the scale of your server.
18:4518 minutes, 45 secondsAnd that's what you mean by on the-ly requests. The requests which are already getting processed by your server at a
18:5218 minutes, 52 secondsparticular time. Now to understand this, you can imagine a restaurant. Let's say you have gone to a restaurant with your
18:5918 minutes, 59 secondsfriends and for some reason the restaurant has to close whether it is time for it to close it is the closing time let's say something like 10:30 11
19:0819 minutes, 8 secondsin the night or some other reason but the point is the restaurant has to close what exactly happens the the restaurant
19:1419 minutes, 14 secondsowners they cannot just come up and turn all the lights off and they cannot just throw you out of the restaurant right not a good idea instead what happens the
19:2319 minutes, 23 secondsrestaurant owners they will Ask someone at the reception or at the gate to stop allowing new customers, right? Stop
19:3219 minutes, 32 secondsallowing new people to get into the restaurant first. That's the first step that happens. You don't want new customers that you have to deal with
19:4019 minutes, 40 secondsthat you have to say no to. First thing that you have to take care of. Second thing is they will announce to all the
19:4719 minutes, 47 secondsexisting customers, all the existing uh people in the restaurant who are already having their meal. They'll announce to them that it is time for us to close up.
19:5619 minutes, 56 secondsYou have let's say 15 minutes, 20 minutes so that you can finish your meal. Take your time. 15 20 minutes
20:0420 minutes, 4 secondsshould be more than enough to finish whatever you're having and then please leave the restaurant, pay your bills, of
20:1020 minutes, 10 secondscourse, pay your bills and pay your tips and leave the restaurant. That's exactly how it plays out in this situation. Now
20:1920 minutes, 19 secondsimagine the same situation for our back end for our application and we call that process as connection draining which
20:2720 minutes, 27 secondsmeans that when your application receives a shutdown signal. Now it can be sig term sent from some kind of
20:3520 minutes, 35 secondsprocess or it can be a sig int sent from a control c based process from some kind
20:4320 minutes, 43 secondsof developer. Right? The first thing that it has to do is stop accepting new connections. As I said, the first thing
20:5120 minutes, 51 secondsthat you have to do is stop letting new customers get into the restaurant. Same way, the first thing your application has to do is stop accepting new
21:0021 minutesconnections, which makes the whole situations more messy, more difficult to deal with. That's the first thing. stop accepting new connections, new requests
21:0921 minutes, 9 secondsfrom any kind of client so that we can deal with the existing connections, the existing requests that are already being processed by our server and we let them
21:1821 minutes, 18 secondsfinish as soon as possible. Now the implementation of connection draining this will obviously be different
21:2521 minutes, 25 secondsdepending on the architecture of the application that we're dealing with. So for example for HTTP servers for our
21:3321 minutes, 33 secondsback end the core back end the HTTP back end this will mean that it has to stop accepting new HTTP requests from any
21:4121 minutes, 41 secondskind of client and allow inflight requests on the fly requests the existing requests to finish to complete.
21:4921 minutes, 49 secondsThe same way if we are talking about a database application now as we have already discussed in the previous videos database is also a backend it can be
21:5821 minutes, 58 secondsimagined as a back end. It is a back end just not in the sense that we talk about when we are talking about an HTTP back
22:0422 minutes, 4 secondsend but it is still a back end. It is it is still an application. Now for a database based application what it has
22:1222 minutes, 12 secondsto do it has to finish all the existing queries or all the existing transactions and it has to stop taking new
22:2022 minutes, 20 secondstransaction or taking uh new queries into execution before it closes the connection. Same way for a websocket
22:2822 minutes, 28 secondsbased connections it has to first notify the clients that it is closing then close the socket. It cannot just close
22:3622 minutes, 36 secondsthe socket abruptly. So depending on the application architecture HTTP back end database websocket the the technical
22:4422 minutes, 44 secondssteps of implementing graceful shutdown will be different but the highle idea is the same. Stop accepting new
22:5122 minutes, 51 secondsconnections. Stop accepting new requests. finish the existing ones and then close the connection. Three-step process. Now, the problem here is the
23:0023 minuteschallenge with connection draining is the timing of it because you want to give the existing connections enough
23:0823 minutes, 8 secondstime to complete their work but you cannot really wait as long as they need.
23:1323 minutes, 13 secondsThere should be some kind of limit. So most production systems, most backend systems, they will implement some kind
23:2023 minutes, 20 secondsof timeout mechanism will have some kind of timeout. For example, 30 seconds or let's say 60 seconds. It depends on you.
23:2823 minutes, 28 secondsMostly the common thing is 30 seconds.
23:3123 minutes, 31 secondsAnd this will be the maximum duration your system will wait for you. After that, we'll just stop, right? We'll give
23:3823 minutes, 38 secondsyou 30 seconds to finish whatever requests that you are processing. And most of the time, it is fine if you're not accepting new requests. If you're
23:4523 minutes, 45 secondsnot accepting new connections, then 30 seconds should be more than enough to finish up all the existing requests. But if for some reason for some kind of
23:5423 minutes, 54 secondsblocking operation, you cannot finish within this window, then we'll be forcefully stopped. We do have a backup
24:0124 minutes, 1 secondplan. We cannot just wait for our system for our back end to process all the requests and by taking as long as it needs, right? We cannot let that happen.
24:0924 minutes, 9 secondsThere has to be some kind of limit and the timeout is that hard limit. you have exactly this amount of time to finish
24:1624 minutes, 16 secondswhatever you are doing. Now choosing this timeout also creates a very interesting design consideration because
Chapter 8: Setting timeouts
24:2424 minutes, 24 secondsthe question is how long exactly should you wait. If it is too short then you risk interrupting actual legitimate
24:3324 minutes, 33 secondsoperations. But if it is too long your whole shutdown process it becomes very sluggish and it it eventually impacts
24:4324 minutes, 43 secondsyour deployment speed your system responsiveness. So the time the amount of timeout it depends on your
24:5124 minutes, 51 secondsapplication's typical request duration and your operational requirements. So this is not a hard and fast rule 30
24:5924 minutes, 59 secondsseconds 60 seconds you have to understand your systems the kind of requests that you are processing if it is normal if you are talking about
25:0725 minutes, 7 secondstraditional normal back end then 30 seconds should be more than enough but we are talking about websockets or if we are talking about other more complicated
25:1525 minutes, 15 secondsarchitectures then you have to understand your system and decide a timeout which suits you and your system
25:2325 minutes, 23 secondsaccordingly. This whole connection training also requires some kind of coordination between your load balancers and your service discovery systems which
25:3125 minutes, 31 secondsmeans that it also has to work with your health check systems and registering and dregistering with your service discovery. Now these are a little
25:4025 minutes, 40 secondsadvanced stuff. Service discovery basically means that if you have deployed a set of applications let's say your backend your database your elastic
25:4825 minutes, 48 secondssearch instance after deployment how they connect with each other how they communicate with each other this part of
25:5525 minutes, 55 secondsthe workflow is the responsibility of your service discovery tool service discovery mechanism anyway moving on the
26:0326 minutes, 3 secondssecond thing that we talked about is cleanup or resource cleanup if you are working on your desk You have a working
26:1126 minutes, 11 secondsarea and it is time for you to leave the house or it is time for you to go to sleep. Before you leave your desk, you do some kind of clean up, right? If you
26:1926 minutes, 19 secondshave been having your coffee, you take out the cup and put it in the sink or if you manage some of our cables, etc.,
26:2626 minutes, 26 secondsetc., like we all have some kind of tiny cleanup stuff before we leave our desks.
26:3126 minutes, 31 secondsSame in the context of our backend application. When we say resources, it means that things like file handles or
26:3926 minutes, 39 secondsnetwork connections or database connections or temporary files or caches or any other system resources that the
26:4826 minutes, 48 secondsapplication had acquired during its execution, it has to let go of those.
Chapter 9: Resource cleanup
26:5326 minutes, 53 secondsFor example, uh when your application was running, when your back end was running, you tried to access a particular location in your file system.
27:0127 minutes, 1 secondAnd the way file system access works with back end with programs is you have to send a signal to your operating
27:0827 minutes, 8 secondssystem. It provides you a handle to that file. There is a protocol the way a process a backend application can access
27:1627 minutes, 16 secondsthe underlying file system. But speaking at a very high level, you get a kind of handle to your file system which you
27:2427 minutes, 24 secondshave to let go which you have to clean up at some point otherwise that handle will keep running and you will acquire
27:3127 minutes, 31 secondsmore and more and more memory which basically means that you'll keep eating your RAM random access memory and at some point you will run out of it.
27:4027 minutes, 40 secondsRight? So cleaning up after your file handles is important. But the most common kind of resource cleanup that
27:4827 minutes, 48 secondswe'll see is cleaning up after a network connections. The our operating system or OS which is the mediator. Let's say you
27:5727 minutes, 57 secondshave your application here or your back end here and this is the internet. You receive all kind of requests but all the
28:0628 minutes, 6 secondsrequests they go through your operating system before it reaches your application. Your operating system which is the actual driver which receives all
28:1528 minutes, 15 secondsthe requests from your network card and provides you right. So obviously it it will have all the knowledge about all the network connections that you have
28:2328 minutes, 23 secondsand typically operating systems they limit the number of file handles as I already said and also network
28:3128 minutes, 31 secondsconnections a particular process can have open simultaneously. The same way if you don't clean up your file handles
28:3828 minutes, 38 secondsyou will run out of memory. The same way network connections also if you don't give up a network connection after dealing with it then eventually you will
28:4728 minutes, 47 secondsrun out of memory or you will face some kind of performance issues. If we are talking about database connections before your application shuts down or
28:5528 minutes, 55 secondsbefore your backend process is shut down the database transactions that your backend was dealing with they either
29:0329 minutes, 3 secondshave to be committed or rolled back explicitly by your application. If you don't then those transactions might get
29:1129 minutes, 11 secondsinto an inconsistent state which might lead to things like deadlocks or data corruption and all different kinds of
29:1829 minutes, 18 secondsissues. Right? These these are things that we mean when we say resource cleanup file handles, database connections, network connections etc.
29:2629 minutes, 26 secondsAnd one thing to keep in mind is when we are cleaning up after our resources in our whole graceful shutdown workflow, we
29:3529 minutes, 35 secondswant to clean up resources in the reverse order of the way we acquired them. So let's say here you established
29:4329 minutes, 43 secondsa radius connection, then you established your DB connection and whatever. So when you are giving up your resources, you should go the reverse
29:5229 minutes, 52 secondsorder. And why do we need to do this? So that we can prevent situations where we are not cleaning up a resource. We are
29:5929 minutes, 59 secondsnot cleaning up an operation which depends on the previous operation.
30:0330 minutes, 3 secondsRight? That's the reason we clean up the resources in the reverse order of the way we acquired. Right? That is another thing that you have to keep in mind when
30:1230 minutes, 12 secondsyou are implementing your graceful shutdown. I know that we typically avoid looking at code in this particular series. But just to give you some kind
Chapter 10: Implementation example
30:2030 minutes, 20 secondsof context, you don't have to understand this code. I just want to show a pretty practical and realistic example so that we don't have just a very hollow
30:2930 minutes, 29 secondsunderstanding of the graceful shutdown procedure. Now we'll quickly just go through the whole thing that we just discussed. But this time we'll just look
30:3630 minutes, 36 secondsat the code. Now as I said the first thing that you do is we want to register some kind of handler which will wait for some kind of signals. So this is what we are doing. Again this is a golang code.
30:4730 minutes, 47 secondsYou don't have to understand it. You just follow the narrative and that's more than enough. Now here at this step we are registering a handler during using some kind of context which is a
30:5630 minutes, 56 secondsgolang concept but we are waiting for interrupts from our operating system.
31:0131 minutes, 1 secondAnd if we receive an interrupt we call this function which is a shutdown function which is a graceful shutdown function. And what do we mean by
31:0931 minutes, 9 secondsgracefully shutdown? Let's go inside this. What do we see first? What we are doing? We are shutting down our HTTP server. Since this is a back end
31:1731 minutes, 17 secondsapplication, the core part of this is the HTTP engine. The first thing that we're doing is we are calling a method which is provided by our frameworks.
31:2531 minutes, 25 secondsTypically, whatever framework, whatever library that you are using for your HTTP server, they provide you with some kind of function so that when you call it,
31:3331 minutes, 33 secondsthey internally the library internally stops receiving additional connections and cleans up and finishes whatever the
31:4031 minutes, 40 secondsexisting connection it has. Then this function finishes. Then what we doing?
31:4531 minutes, 45 secondswe are closing our database. Same way the database also it stops receiving additional queries, additional transactions and it finishes the
31:5131 minutes, 51 secondsexisting ones and it gives up whatever handle it has, whatever database connections it has. As you already know
31:5931 minutes, 59 secondsthe way our backend and our database connect is through TCP through TCP connections. You can imagine this is our
32:0732 minutes, 7 secondsapp, this is our back end and this is our database right kind of database. The way these can connect is through TCP.
32:1632 minutes, 16 secondsThis is the TCP protocol. So for our back end to connect to our database, it has to have a TCP connection which is an
32:2632 minutes, 26 secondsactive connection running. That's the only way our back end can connect to our database. It can communicate with our database. Of course when we are talking
32:3332 minutes, 33 secondsabout pooling database pooling we have a number of these connections active with our database and we use a particular
32:4232 minutes, 42 secondsconnection from this pool of connections to communicate with our database. When we want to close the database connections the database first has to
32:5032 minutes, 50 secondsstop accepting new queries using these connections using these paths. It will finish whatever existing queries existing transaction that is already
32:5832 minutes, 58 secondsprocessing. Then we'll start closing all these paths one by one. That is exactly what we mean by cleaning up our database
33:0733 minutes, 7 secondsresources and in the end we are also cleaning up our background job processing server which is using radius.
33:1433 minutes, 14 secondsSo internally this function also closes our radius connection and after all this we have successfully gracefully shut
33:2233 minutes, 22 secondsdown. So if you want to take a look at this, let's say, let me just clear this and let's start our server first task
33:3033 minutes, 30 secondsrun and let me press Ctrl C which will send an interrupt signal to our back end. Then it can initiate the graceful shutdown procedure. So I pressed Ctrl C.
33:4333 minutes, 43 secondsIt took some time since there are no in-flight requests. This is a pretty locally run back end. It was able to
33:5133 minutes, 51 secondsshut down instantly but it still we saw that it still took around 1 second of time before it could properly shut down.
33:5833 minutes, 58 secondsSo if you look at the logs we can see that for starting our server we the logs were connected to the database starting our background job server and finally we
34:0634 minutes, 6 secondsstarted our server. This was our start log up to this point. All of this were our start logs. Then at this point as
34:1534 minutes, 15 secondsyou can see the control C here when we pressed our control C the first thing that we did is we closed our database connection closed our database
34:2334 minutes, 23 secondsconnection we stop our background job processing server all these logs are coming from async Q which is the background job processing library that
34:3134 minutes, 31 secondswe we are using so when it received the shutdown signal when we called the method which shuts down all the radius
34:3934 minutes, 39 secondsconnections whatever that it internally does it also logged some messages like starting gracefully shutdown waiting for
34:4634 minutes, 46 secondsall workers to finish all workers have finished and exiting and finally we log a message that the server has exited properly and that's how we stop our
34:5534 minutes, 55 secondsserver so this whole workflow is called the process life cycle starting and the running phase and the stopping phase and
35:0335 minutes, 3 secondsthis part is called the graceful shutdown procedure this is very important especially when we are deploying our applications when we don't
35:1135 minutes, 11 secondswant to risk corrupting our inflight requests and corrupting our workflows, any kind of workflows and providing a very good a very delightful user
35:2035 minutes, 20 secondsexperience to our customers to our users. So that's pretty much all you need to understand about graceful shutdown. You don't really have to
35:2835 minutes, 28 secondsunderstand the code because most probably you'll be using some kind of library some kind of framework can be nodej can be go it can be rust and
35:3535 minutes, 35 secondspython and most of the frameworks they have these code available which you can just copy and paste for implementing the graceful shutdown workflow. But it is
35:4435 minutes, 44 secondsimportant that you understand what exactly happens when you do gracefully shutdown and why it is important. That's
35:5235 minutes, 52 secondswhy we talked so much about it in this

Sync to video time
```
