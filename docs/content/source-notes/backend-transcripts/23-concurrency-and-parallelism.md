# Video 23 (source 22) — Concurrency & Parallelism: IO Bound vs CPU Bound

- Creator: Sriniously.
- Playlist entry/source label: 23 / 22 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 1:28:06 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `af50bc9e-868e-4b50-b081-e9261060998a`), including 14 chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: Introduction: Why Concurrency Matters
0:000 secondsEvery backend system that you will ever build all of them will have one common requirement which is it needs to be able
0:088 secondsto handle multiple things at once because if you have a web server an HTTP based web server which is what we mean
0:1717 secondsin this context when we are saying a backend application if you have a web server which can only process one request which is coming from a web
0:2626 secondsbrowser. If your server can only process one request like that coming from a user at a time then all the other say
0:3434 secondsthousand users who are also trying to send their request they either have to wait or they will get an error that the server is busy processing one request.
0:4343 secondsSo you'll have to wait and that of course that is a very impossible situation and it will not work in a
0:5050 secondsactual production application where we have thousands of users. So understanding how our servers and in
0:5757 secondsturn how our operating system can do multiple things at once and all the different ways that different
1:051 minute, 5 secondsprogramming languages and different runtimes like NodeJS or Python or Rust or Go. The way they let you handle this
1:121 minute, 12 secondsor the way they let you express this requirement of yours to be able to handle multiple things that plays a very
1:191 minute, 19 secondsimportant role in forming your mental model while you're building your application. This particular video has nothing [music] to do with any kind of
1:281 minute, 28 secondstechnique or any kind of tips or any kind of concrete actionable items that you can just watch the video and go
1:361 minute, 36 secondsahead and implement that. But this is important in the sense that you can form a mental model about how your back end
1:441 minute, 44 secondsprocess your requests, process all the requests that are coming from your client and how it can perform multiple tasks. Having that level of
1:531 minute, 53 secondsunderstanding will help you debug things. It will help you structure your application a little better and will help you forming the bigger architectural decisions down the length.
2:042 minutes, 4 secondsMost of us when we are learning to create [music] these backend systems, we learn from our respective programming
2:102 minutes, 10 secondslanguages APIs or its documentation that keywords like async and await. Using this will help us make things concurrent
2:202 minutes, 20 secondsor will help us make things work together and using threads. They help us
2:262 minutes, 26 secondsparallelize our executions. But we don't really understand what these keywords actually do behind the scenes. and how
2:342 minutes, 34 secondsthey actually help us on a mechanical level. We know that they help us and it works and we can go a long way without
2:422 minutes, 42 secondsunderstanding how they work and the mechanics of it. But it's always good to understand how they work to get one step
2:502 minutes, 50 secondsahead in understanding your systems. So in this video what I want to do is I want to at least I will try to give a
Chapter 2: The Cost of Not Using Concurrency
2:572 minutes, 57 secondsclear mental model of how things work from ground up starting from the root level to handling or interacting with
3:063 minutes, 6 secondsyour application code. Okay. So with that premise we can start. So one particular scenario that you can relate
3:133 minutes, 13 secondsto or one particular scenario that you will face in your day-to-day life as a backend engineer is dealing with requests because of course that's where
3:223 minutes, 22 secondsall of it starts. So let's start from there. We have a browser let's say a single client. We have a user and it is
3:283 minutes, 28 secondsusing Chrome to make a request to our server. This is our backend server and we have all this routing layer, service
3:363 minutes, 36 secondslayer, handler layer, repository layer that you already know. But the gist is we receive a request from our client and
3:443 minutes, 44 secondswe need to process it. And to process it, what do we mean? We need to make some kind of database interaction. This
3:513 minutes, 51 secondsis our database. We need to make some kind of query, wait for the response while our database does its own
3:583 minutes, 58 secondsexecution, its own processing, and send the response back. That's what a typical API call looks like. Now, let's talk
4:054 minutes, 5 secondsabout this time. be sending a query to our database and the time [music] when we are waiting for our database to process that request. Now talking about
4:144 minutes, 14 secondsthis particular time on a local network while you are running your server in a local host this processing time might take somewhere around 1 to 2 millconds
4:234 minutes, 23 secondsassuming it's a very simple database query and going further with that logic let's say we have deployed it in production and our database is in a
4:314 minutes, 31 secondsdifferent availability zone so this same query might take somewhere around 20 to 30 milliseconds and if our database is
4:404 minutes, 40 secondsin a different region itself Then the same query might take somewhere around 90 to 100 millconds if it's a very far
4:484 minutes, 48 secondsregion. And now my question is while the server is waiting this time basically either [clears throat] 2 millconds or 30
4:564 minutes, 56 secondsmconds or 100 millconds during this time what is our server doing right that is the question that we are trying to
5:025 minutes, 2 secondsanswer in this video. Now going by our naive approach assuming that our server can handle only one request at a time
5:115 minutes, 11 secondswhich was the premise that we established at the start of this video.
5:145 minutes, 14 secondsSo if we go by that premise if our server is processing synchronously which means line by line execution without any
5:225 minutes, 22 secondskind of concurrency then during this 2 milliseconds or 30 mconds or 100 millconds our server is doing nothing.
5:305 minutes, 30 secondsthe CPU of our server is completely idle. That's what we say in technical terms while it is waiting for our databases network packets to arrive.
5:405 minutes, 40 secondsRight? So let's let's try to quantify let's try to give some numbers to this amount of waste that we are causing by
5:485 minutes, 48 secondskeeping our server CPU idle. So a modern CPU, the kind of CPUs that we have access to today, the kind of CPUs that we work with today, they can execute
Chapter 3: IO Bound vs CPU Bound Operations
5:575 minutes, 57 secondsaround roughly speaking 3 billion instructions per second, which means 3
6:046 minutes, 4 secondsmillion instructions per millisecond. So we are saying that our server is waiting and sitting idle for 100 millisecond
6:136 minutes, 13 secondsstraight while it is waiting for the response from our database. It could have executed 300 million instructions.
6:226 minutes, 22 seconds300 million instructions it could have executed but instead since we are only processing one request at a time how
6:306 minutes, 30 secondsmany instructions it ended up processing ended up executing zero. So this is the amount of waste that you'll cause by not
6:396 minutes, 39 secondsmaking your program concurrent by not doing multiple things at once. Now let's try to quantify it even further. A
6:466 minutes, 46 secondstypical mid to complex level API call it will involve three to five database queries. It might also call one to
6:546 minutes, 54 secondsexternal services like sending emails or interacting with radius to get things from the cache or insert things into the
7:027 minutes, 2 secondscache. And each of these operation so in total let's say there are five operations involving external services whether it is database or email provider
7:117 minutes, 11 secondsor radius. So in total the API call involved five different network operations and if we say on average if
7:197 minutes, 19 secondsit spent 50 milliseconds waiting for each of the network's response then in total it spent around 250 milliseconds
7:287 minutes, 28 secondswaiting for network's response basically or in other words we say waiting for IO input output all these operations
7:367 minutes, 36 secondswhether we are dealing with network or we are dealing with files or we are dealing with standard input or standard
7:437 minutes, 43 secondsoutput like input from keyboard or showing on display etc etc. So all these operations are categorized as input
7:507 minutes, 50 secondsoutput operations. But this is only the time your server spent waiting for the responses of different different network
7:577 minutes, 57 secondscalls. But your server also did some amount of CPU level processing, right?
8:028 minutes, 2 secondsAnd that was only 10 milliseconds. It only used the CPU for 10 mconds. But for the rest of the 250 mconds, it just
8:118 minutes, 11 secondswaited for the responses of different different network calls. Which means that your server your server's resources
8:188 minutes, 18 secondsyour server's hardware resources CPU and memory they were idle 95% of the time you were not using any of your
8:268 minutes, 26 secondscomputer's hardware 95% of the time and this is exactly the problem concurrency tries to solve while we are building our
8:368 minutes, 36 secondsbackend applications if you notice most of the times or more than half of the times our application our program it
8:448 minutes, 44 secondseither waits for the database response or it waits for external API calls like email cache etc etc or it waits for file
8:538 minutes, 53 secondssystem right if it is dealing with temporary files or file uploading file downloading etc etc all these which we
9:019 minutes, 1 secondcall as IO more than 70% of the time in a typical backend application is spent on IO and what is the use of concurrency
9:109 minutes, 10 secondsusing this mechanism called concurrency which means to oversimplify doing multiple things at once. So using this
9:179 minutes, 17 secondsmechanism concurrency we are able to make use of our CPU or our memory to do additional things to do the other things
9:269 minutes, 26 secondswhile it is waiting for the network calls. So for the 70% of the time when it is waiting for the responses of the
9:339 minutes, 33 secondsnetwork calls we say that while we wait for these network calls you can use the CPU you can use the memory for other things. We'll talk about what are those
9:429 minutes, 42 secondsother things but that's the problem concurrency tries to solve. We have one terminology out of the way. Now let's
Chapter 4: Concurrency vs Parallelism Explained
9:499 minutes, 49 secondstackle the other one which is parallelism which is often confused with concurrency and for good reasons. So at one side we have parallelism and another
9:589 minutes, 58 secondsside which is concurrency. What does parallelism mean? It is exactly what it sounds like. So we say that a program is
10:0610 minutes, 6 secondsparallel when it is able to execute multiple instructions. at the same time at the same moment which means that to
10:1410 minutes, 14 secondsachieve parallelism we need hardware level support. So if you say that your program is executing instructions
10:2110 minutes, 21 secondsparallelly it means it needs two CPU cores at least so that it can at the same moment execute two different
10:2810 minutes, 28 secondsinstructions at the same time because one CPU core can only execute one instructions at one moment. That is the
10:3610 minutes, 36 secondslimitation that we have. It is not really a limitation and you will not really see it as a limitation once we are done with this video. But that's the
10:4410 minutes, 44 secondsconstraint that we have which is your CPU one CPU can only execute one instruction at one moment of time. So to
10:5110 minutes, 51 secondsachieve parallelism you need hardware level support which means at least two cores of CPU to execute two different instructions at the same time. That's
10:5810 minutes, 58 secondswhat we mean by parallelism. It is very intuitive to understand. Now concurrency is a little tricky. Concurrency also
11:0511 minutes, 5 secondsmeans that we are doing multiple things at once. But the difference is we can also achieve concurrency with only one
11:1411 minutes, 14 secondscore of CPU because concurrency is primarily about structuring our program.
11:1911 minutes, 19 secondsIt is about creating our program in a way that we can start, pause, resume multiple instructions at any moment of
11:2811 minutes, 28 secondstime so that it feels like we are doing multiple things [music] even though at one moment of time we are only using one CPU core to do or to execute one
11:3711 minutes, 37 secondsinstructions at that moment. But since we have structured our program or our operating system or our programming
11:4411 minutes, 44 secondslanguage runtime enables us with its feature so that we can write our programs in a way so that one instruction can start here then it can
11:5311 minutes, 53 secondsgo to some other thing while some other instruction is processing and then again this one comes back. So so this is all about structure that is the difference between parallelism and concurrency.
12:0312 minutes, 3 secondsWe'll talk more about this and try to clear as much confusion as possible. But that is the most simplified definitions
12:1012 minutes, 10 seconds[music]
12:1112 minutes, 11 secondsof parallelism and concurrency. So to express it in one way, parallelism is about doing multiple things at once
12:1912 minutes, 19 secondswhile concurrency is about dealing with multiple things at once. Even though we are doing one thing at a time, but we're dealing with multiple things at once. If
12:2812 minutes, 28 secondswe want to visualize it. So let's say this is our timeline and these are our
12:3512 minutes, 35 secondsmillisecond scales. This is 1. This is 10. This is 20, 30, 40, 50 and 60. This
12:4312 minutes, 43 secondsis how time passes in one direction. Now we have two different requests. This is request A and this is request B which
12:5312 minutes, 53 secondslet's say arrived at the same time which we got these two requests at the same time. Now this is the timeline of request A and this is the timeline of
13:0213 minutes, 2 secondsrequest B. So the moment request A arrived in our server we started processing it. So we did let's say some
13:0913 minutes, 9 secondsvalidation here some routing logic some JSON D serialization etc etc. So all of this requires CPU work. So for the first
13:1813 minutes, 18 seconds5 milliseconds right let's say this is half this is 5 millconds. So up till here we used our CPU. So let's imagine
13:2613 minutes, 26 secondsfor this example we have only one core of circuit. We used our CPU for the first 5 milliseconds and meanwhile
13:3313 minutes, 33 secondsrequest B was waiting and after this we wanted to make a database query. Of course most of the API calls we have to make some amount of database
13:4113 minutes, 41 secondsinteraction. So after 5 seconds of processing we needed some response from our database. So till here to let's say
13:4913 minutes, 49 secondswe took around 40 mconds. This is the time that we are waiting for our databases response. Now after 5
13:5613 minutes, 56 secondsmilliseconds, we don't need the CPU anymore. So the moment we leave the CPU or the moment we don't need the CPU
14:0314 minutes, 3 secondsanymore because we are waiting for an IO response a network response that's when our operating system scheduleuler or a
14:1014 minutes, 10 secondsprogramming language runtime whatever is handling thisuling it takes the request B and gives it the access to CPU so that
14:1814 minutes, 18 secondsit can start processing and it can start using the CPU. So from 5 millisecond point the request B got access to the
14:2614 minutes, 26 secondsCPU. So let's say it took around 15 millisecond since it had a lot of processing some kind of validation some kind of a long recursion loop whatever.
14:3614 minutes, 36 secondsSo it took around till 15 the CPU slice for 15 millconds it used the CPU and
14:4414 minutes, 44 secondsafter 15 mconds again it also had to make some kind of database interaction then again it also started waiting for
14:5114 minutes, 51 secondsthe IO. So it also waited till 50. This is the time it is waiting for the database to respond back. Now at 40
15:0015 minutesmilliseconds our database return the response for request A. But it's not like the moment our database responds
15:0715 minutes, 7 secondsback the CPU will be given instantly to request A. So there will be some kind of shoulduling logic or some kind of priority based logic. So up till here
Chapter 5: Visualizing Concurrent Request Handling
15:1615 minutes, 16 secondseven though our database was not really processing but our request A did not get the CPU but at exactly 50 milliseconds
15:2415 minutes, 24 secondspoint our request A gets the CPU back and now again it does some kind of processing using the CPU let's say it
15:3115 minutes, 31 secondstries to filter out some values etc. Now it is done at this point. It just responds back to our client. And same way after request A is done with it.
15:4115 minutes, 41 secondsMeanwhile the request B the database response for request B is also returned and it also does some kind of processing and returns the respond back. Now the
15:4915 minutes, 49 secondspoint that I want to bring your attention is while request A was given the access to CPU the request B was
15:5815 minutes, 58 secondswaiting. It did not get [music] any kind of CPU access and only after request A was paused or at least it was suspended
16:0616 minutes, 6 secondsbecause it was waiting for IIO. It was waiting for a network's response after that request B was given access to CPU.
16:1316 minutes, 13 secondsThen only it started using the CPU for any kind of processing. That's the only point that I wanted to make. Even though
16:1916 minutes, 19 secondswe had one core, we still did not waste any amount of CPU. Of course, we have oversimplified it with two requests. But
16:2716 minutes, 27 secondsat a time, our server is not just dealing with requests. It's also trying to log messages to our standard output,
16:3416 minutes, 34 secondswhich is also an IO process, right? It is also trying to send telemetry data, which means external API calls. It is
16:4216 minutes, 42 secondsalso trying to run background jobs, hundreds of different things it tries to do. And you can imagine this CPU access
16:4916 minutes, 49 secondsbeing divided across all these demands for CPU. and the requests or any kind of
16:5616 minutes, 56 secondstask which requires any kind of network response or any kind of IO response they just wait while the CPU just jumps around does the processing work and the
17:0517 minutes, 5 secondsmoment that particular task or that particular job or that particular process whatever you want to call it the moment it starts requiring some kind of
17:1217 minutes, 12 secondsIO response it jumps from that and goes to some other process so this is how concurrency works and this is how we
17:1917 minutes, 19 secondsdon't waste our CPU cycles now Since we had only one core even though both of these requests for a client's
17:2817 minutes, 28 secondsperspective both of these requests are currently processing right they are both the request B has not ended yet it's not
17:3517 minutes, 35 secondsit has not thrown any kind of error for a client's perspective from a highle perspective both of them are currently
17:4217 minutes, 42 secondsin progress that's what we say but at this moment of time the moment you zoom in the moment you look at the time slice
17:5017 minutes, 50 secondsat one time window only one request is being processed by the CPU even though both of them are in progress even though
17:5717 minutes, 57 secondswe are doing multiple things but at a point of time we are only doing one. So this is exactly the definition of
18:0418 minutes, 4 secondsconcurrency. But if we were to imagine how parallelism looks like as compared to concurrency, then this will change.
18:1118 minutes, 11 secondsRequest Arived, it got CPU and request B arrived. And now that we have two cores, let's imagine for the sake of the parallelism example. The moment request
18:2018 minutes, 20 secondsB arrives, since we have another core available, the request B also gets a CPU slice and it also starts processing. So
18:2718 minutes, 27 secondsin case of parallelism also, both of the requests are currently in progress. But the difference is at this particular
18:3418 minutes, 34 secondstime window we are not doing just one thing. We are doing both of these things at the same time the same time window and that's what parallelism looks like.
18:4318 minutes, 43 secondsNow coming back to the practical question why does it matter? Why does it matter for us to understand this the the concept of IO and the concept of CPU?
18:5418 minutes, 54 secondsWhat is IO bound and what is CPU bound? Why do we need to understand this?
18:5818 minutes, 58 secondsBecause as we have already said most of the things that happens in a requests life cycle in a typical API call are
19:0619 minutes, 6 secondsthings that are IO bound. This means things that are waiting for some kind of external resources rather than doing
19:1319 minutes, 13 secondsactual computation. And the only time that we use the CPU is when we are doing actual computation when we are executing
Chapter 6: Threading Model Deep Dive
19:2119 minutes, 21 secondsinstructions in our CPU core. rest of the things things like interacting with the database interacting with file system interacting with logging standard
19:2819 minutes, 28 secondsinput standard output everything requires IIO which means sending the request waiting for the response to come back so we call those kinds of things IO
19:3719 minutes, 37 secondsbound and when we are actually doing computation let's say you are validating so you are actually going through the JSON bytes you're checking the values
19:4419 minutes, 44 secondsyou're comparing stuff you're adding stuff while you are doing that you're doing actual computation you're using CPU cycles we call that CPU bound so
19:5219 minutes, 52 secondsthat is the difference between IObound and CPUbound and most of our backend applications they are IO bound for IO
19:5919 minutes, 59 secondsbound tasks one thing which is mandatory is concurrence otherwise as we have already said it it cannot function if it only process one request per second
20:0820 minutes, 8 secondsyou're wasting 95% of your resources and that's just not reasonable because you want to handle as many requests simultaneously as possible and while
20:1720 minutes, 17 secondsyou're doing that you want to keep the CPU busy with other requests actual computing so it does not matter whether you have one CPU core or eight. The
20:2620 minutes, 26 secondsbottleneck is always going to be IO when we are dealing with backend applications. But there are some kind of workloads which we call as CPUbound. The
20:3520 minutes, 35 secondsthings that I already mentioned like validations or JSON dialing etc. They are CPUbound but they are not as heavily CPU bound. You will not notice it.
20:4420 minutes, 44 secondsThey'll mostly be finished in one or 2 milliseconds because our CPUs are that fast. But some of the heavy CPUbound operations are things like image
20:5320 minutes, 53 secondsprocessing because in image processing or graphics there are a lot of matrix multiplication and heavy computation tasks which use a lot of CPU cycles.
21:0121 minutes, 1 secondSame way if you are dealing with encryption in our authentication middleware we are verifying a JWT token.
21:0821 minutes, 8 secondsSo while we are doing that we are dealing with encryption and very low-level computation that also is CPUbound because it uses a lot of CPU cycles to process or to crunch numbers.
21:1921 minutes, 19 secondsSo for CPUbound tasks what is more beneficial is parallelism because you want to use CPU you want to finish all
21:2721 minutes, 27 secondsthese tasks you want to finish executing all these instructions as fast as possible and parallelism using multiple
21:3421 minutes, 34 secondsCPU cores to finish these executions is always faster as compared to concurrency where you only use CPU for one
21:4121 minutes, 41 secondsinstruction at a time in your backend system of course you need both you need concurrency so that you can handle your
21:4821 minutes, 48 secondsIO bound workloads. You can deal with multiple database connections. You can deal with external API calls. You can deal with file system. You can do
21:5521 minutes, 55 secondslogging. You can deal with background jobs etc. All these different IO bound workloads. But you also need parallelism so that you can do all these heavy tasks
22:0422 minutes, 4 secondsor any kind of computation based operations as fast as possible. But one thing to remember is most of the back end applications are mostly IO bound.
22:1322 minutes, 13 secondsthey are not CPUbound unless you are doing some niche work of video encoding or encryption etc etc. Now let's talk
22:2122 minutes, 21 secondsabout how do computers actually do multiple different things at once. What are the technical elements that come
22:2822 minutes, 28 secondsinto play to make this possible and fundamentally looking there are majorly only two ways. First is using threads
22:3622 minutes, 36 secondsand second event loops. So every concurrency feature that you encounter in any of your programming languages. So
22:4322 minutes, 43 secondsif you work with go then it is go routines or if you work with javascript or typescript or nodejs it is asyncate
22:5122 minutes, 51 secondsor if you work with java it's virtual threads. All of these concurrency primitives that we are aware of in all
22:5822 minutes, 58 secondsour programming languages that we work with on our day-to-day basis. All of them build on these two mechanisms mostly. It's not like they use threads
23:0723 minutes, 7 secondsdirectly but the primitives that have been built they are either built on top of threads or the concept of event
23:1523 minutes, 15 secondsloops. We'll talk about what these two mean. That's what it all boils down to.
23:1823 minutes, 18 secondsSo let's talk about threads first. So to simplify thread can be considered as an independent piece of execution by your
Chapter 7: Thread Overhead & Context Switching
23:2823 minutes, 28 secondsoperating system. We are not talking in the context of programming languages yet. But thread is a feature that is given by your operating system to run a
23:3723 minutes, 37 secondssingle and independent piece of execution in your CPU obviously. So when you create a thread or uh a piece of
23:4423 minutes, 44 secondslogic, a piece of program which will be run independently on top of your operating system, your operating system
23:5123 minutes, 51 secondsallocates or it creates or it assigns a couple of things. First is stack. And what do we use the stack for? For
23:5923 minutes, 59 secondskeeping track of our function calls. For example, if it starts with a main function, then main function called
24:0624 minutes, 6 secondsanother function like get users, we'll keep pushing different function calls which was called after which in the
24:1324 minutes, 13 secondsorder into the stack. Same way we also keep our local variables. If we have a function, let's say we have a main
24:2024 minutes, 20 secondsfunction and here we say let a equals to 3, then this variable that we created, this variable that we assigned, the
24:2924 minutes, 29 secondsmemory for this will be inside our stack and apart from stack OS also creates an instruction pointer and what is the use
24:3724 minutes, 37 secondsof instruction pointer to keep track of where exactly we are in our execution workflow in the code. So it keeps a
24:4524 minutes, 45 secondspointer to that so that it can come back to it after the context switch. Now one critical property, one behavior of threads and it is an important property
24:5424 minutes, 54 secondsbecause this is where it differs from other models of concurrency like event loop and all which is the the the piece
25:0125 minutes, 1 secondof logic also called as a scheduleuler which decides if we have multiple threads let's say 1 2 3 which thread
25:1025 minutes, 10 secondsstops which thread starts and which thread blocks resumes all these things is decided by a scheduleuler and the important property is this scheduleuler is controlled by our operating system.
25:2025 minutes, 20 secondsThat is an important property because in the later part we'll discuss how a certain programming language runtimes they also have a scheduleuler on top of
25:2925 minutes, 29 secondsour operating system scheduleuler to make things more efficient to make things more lightweight. But traditionally speaking threads are scheduled using a scheduleuler which is
25:3725 minutes, 37 secondscontrolled by our operating system. So what does the scheduleuler actually do?
25:4125 minutes, 41 secondsIt gives each of the thread a time or a time slice for doing what? for some amount of processing using our CPU. So
25:4925 minutes, 49 secondseach thread is given a time slice for a particular amount of CPU processing capability and usually it's in milliseconds. It might be less also but
25:5825 minutes, 58 secondswe measure it in terms of milliseconds and let's say if it assigns somewhere like 2 millconds to each thread preigned
26:0626 minutes, 6 secondsthen after 2 milliseconds the scheduleuler will go ahead and pause this particular thread. It will save the state of it like what was the last
26:1426 minutes, 14 secondsinstruction that it was trying to execute. It will save that information and it will switch to another thread to start processing that and after another 2 millconds it will switch to thread 3.
26:2526 minutes, 25 secondsSo that's how the basic schedule shoulder algorithm works. We will not go into operating system should schedule shoulder algorithms and all. It's it's a
26:3326 minutes, 33 secondshuge topic. People have written books about it. If you are interested more to learn about threads and operating system shoulduling and everything then you can
26:4126 minutes, 41 secondsread a book. One of the most popular books is this one operating system three easy pieces. A very good book to give
26:4926 minutes, 49 secondsyou that that intuition that understanding of how our operating systems actually work. Then you can make more sense of all these abstractions of our programming language concurrency.
26:5826 minutes, 58 secondsBut anyway that's optional. That's your choice if you want to go down that path.
27:0327 minutes, 3 secondsAnd another thing is this type of shoulduling after a given time the shoulduler pausing a thread and starting the execution of another thread. This is
27:1227 minutes, 12 secondscalled preemptive shoulduling because threads or executions are preempted or stopped before they're finished whether
27:2027 minutes, 20 secondsthey like it or not. It's not in their control. So coming back to our IO problem when a thread let's say it it
27:2827 minutes, 28 secondsperforms a blocking operation. What do we mean by blocking operation? which means any kind of operation any kind of activity where the CPU cannot do
27:3627 minutes, 36 secondsanything right the CPU is useless which is any kind of input output operation or any kind of operation which deals with
27:4427 minutes, 44 secondsdevices for example we've already talked about things like logging or network calls which is basically dealing with
27:5127 minutes, 51 secondsyour network card dealing with packets TCP HTTP and all these things same goes on database calls database call is also
28:0028 minuteskind of a network call only But no it can be considered as a major category.
28:0428 minutes, 4 secondsSo all these things we already know are blocking calls or IO calls where CPU is useless. CPU cannot do anything. CPU can only do raw processing, crunching
28:1328 minutes, 13 secondsnumbers, crunching information, all these things. So whenever a thread encounters any kind of blocking operation, it goes ahead and it tells
28:2128 minutes, 21 secondsyour operating system that I have encountered an a blocking operation, an IO operation. So I cannot really do anything until that completes. So what
28:2928 minutes, 29 secondsyour operating system does it marks that particular thread let's say in this case it is thread number one so it marks that
28:3628 minutes, 36 secondsas blocked as in it cannot be processed by CPU at the moment and it switches to a different thread is thread number two
28:4428 minutes, 44 secondsand when the IO of thread number one completes let's say it was a database query if the database comes back with a
28:5028 minutes, 50 secondsresponse then this becomes runnable again it's not like it will instantly the moment we get the response it will
28:5728 minutes, 57 secondsagain get the CPU processing capability but it will be put in a state some state so that the scheduleuler can pick it up
29:0629 minutes, 6 secondsagain when it gets the opportunity another important property of threads which I should also mention is if we
29:1329 minutes, 13 secondshave two processes I don't think we talked about processes yet let's say we have process one and process two so
29:2029 minutes, 20 secondsevery time you run your program it can only run as a process as a process of your operating system So if you have two
29:2829 minutes, 28 secondsprocess even though they are from the same program or the same code if you have two processes then the thread from process one is isolated from a thread
29:3829 minutes, 38 secondsfrom process two right it makes sense because of security reasons because of memory corruption reasons and they cannot see each other's memory. That is
29:4629 minutes, 46 secondsa very important point to remember. But if we have two threads let's say in process one these are the processes and
29:5429 minutes, 54 secondsthese are threads let's say. But if we have a thread two for process one, then these people can share memory. All
30:0230 minutes, 2 secondsright. And what do we mean by memory in the first place? Memory like the heap or global variables in your program or
30:1030 minutes, 10 secondsanything that gets allocated dynamically. The interesting thing here is if thread one allocates let's say a
30:1830 minutes, 18 secondsan object or a strct if you're dealing with Go or an object if you are dealing with JavaScript. If thread one allocates
30:2430 minutes, 24 secondsan object or a strct in the heap or in memory then thread two can also access that particular object using a pointer using the address of that object. Okay.
30:3630 minutes, 36 secondsAnother important feature of threads.
30:3830 minutes, 38 secondsTwo threads can access the memory of each other as long as they are in the same process. This particular memory
30:4630 minutes, 46 secondssharing this is very powerful because threads two different threads they can communicate by simply reading and writing to the same memory place or the
30:5530 minutes, 55 secondssame data structure or the same variable whatever data structure that we are talking about it can be a map it can be a particular variable global variable or
31:0231 minutes, 2 secondsany kind of storage. So the communication happens through shared memory and since all of this happens
31:1031 minutes, 10 secondsthrough pointers because they know the exact address of that particular variable that particular map in the
31:1731 minutes, 17 secondsmemory there is no kind of copy no kind of serialization anything that's why the access the thread access is also pretty
31:2631 minutes, 26 secondsfast but this particular property of threads and the fact that threads communicate by sharing the memory This
31:3431 minutes, 34 secondscan become very dangerous and we'll discuss that part the dangerous part in the later part of this video. But the point here is if you have multiple CPU
31:4331 minutes, 43 secondscores you have let's say two CPU cores then multiple threads thread 1 and thread 2 they can actually execute in
31:5231 minutes, 52 secondsparallel at the same time window. Let's say 0 to 50 millisecond. Both of these threads can run in two different CPU
32:0032 minutescores at the same time. We're not talking about concurrency. We are talking about parallelism now. Same way if you have four cores then four threads
32:0832 minutes, 8 secondscan run in parallel. And as you have already discussed using this kind of parallelism truly can speed up any kind
32:1432 minutes, 14 secondsof CPU bound work that your program is trying to perform. But one discussion that always happens when we are talking
32:2232 minutes, 22 secondsabout thread is the cost or also called as an overhead of using threads. What kind of overheads that we're talking
32:2932 minutes, 29 secondsabout? The first one is memory. As we have already discussed, each thread whenever our operating system creates a new thread, it's also creating a new
32:3832 minutes, 38 secondsstack for that thread for pushing function calls, variables and all these things. And this particular stack size
32:4632 minutes, 46 secondson an operating system like Linux, it can be somewhere around 8 mgabytes. Even though most of the memory in this 8
32:5432 minutes, 54 secondsmgabytes is just virtual memory, the actual physical space is not assigned until it is needed. So that feature is
33:0333 minutes, 3 secondsthere. That feature is provided by the operating system. But it still comes with some megabytes of memory the actual physical space. So even if you are
33:1133 minutes, 11 secondstalking about kilobytes of space for stack, let's say your programming language or your framework, it creates a new thread for each request it gets.
33:2033 minutes, 20 secondsEven though no kind of framework does that but assuming it deals with HTTP requests that way using a new thread so
33:2833 minutes, 28 secondsthat they can work concurrently and sometimes they can also work parallelly.
33:3233 minutes, 32 secondsSo if you get 10,000 requests during a traffic spike, which means 10,000 threads, 10,000 native operating system
33:4133 minutes, 41 secondsthreads and assuming each one has around like 500 KB or even 1 MB, we're talking about 10,000 and more than around 8 or 9
33:4933 minutes, 49 secondsGB of memory just to deal with HTTP requests. Your server also needs memory for a lot of different kinds of tasks, hundreds of different kinds of tasks.
33:5733 minutes, 57 secondsthey will quickly run out of memory and your program is eventually going to crash or your server might also eventually going to crash. So this thing
34:0534 minutes, 5 secondsis already clear that thread is very memory heavy because of the requirement that each thread comes with a cost of
34:1234 minutes, 12 secondscreating a particular stack of some kilobytes or some megabytes. Second kind of overhead is the creation overhead. So
34:1934 minutes, 19 secondsevery time we want to create a thread, every time our programming language or our framework wants to create a thread, it has to make a system call to our
34:2834 minutes, 28 secondsoperating system kernel. And once the kernel receives this system call, it does a couple of things. things like setting up the stack as you already
34:3634 minutes, 36 secondsdiscussed, allocating different data structures that it needs to internally manage this particular thread, things like instruction pointers. Then at last
34:4534 minutes, 45 secondsadding it to the scheduleuler to schedule it, pause it and block it etc etc in different different phases. Now all these things can take somewhere from a few microconds to a few milliseconds.
34:5734 minutes, 57 secondsNow that's that does not sound like a lot of time in terms of human perception but when we are talking about function calls we are talking about running our
35:0535 minutes, 5 secondsprograms this this is a major overhead this can be a major cause of latency that's about the creation overhead of threads. Then the last one which is the
35:1435 minutes, 14 secondsmost important one and the major cause of latency most of the times is the context switch. So imagining we have
35:2235 minutes, 22 secondsthree threads going on and we have a scheduleuler here. So every time our schedule shoulder wants to switch from thread one to thread two or thread two
35:3035 minutes, 30 secondsto thread three or thread two to thread one or thread three to thread two whatever any kind of switch from one thread to another. First thing it has to save the current threads CPU registers.
35:4235 minutes, 42 secondsThen it also has to update all kind of bookkeeping to keep track of the state.
35:4835 minutes, 48 secondsThen it has to select the next set that it wants to run. then fetch all the saved registers of that thread, the
35:5635 minutes, 56 secondsthread that it wants to run currently and the bookkeeping, the state management, all that. So restore and all
36:0336 minutes, 3 secondsthese things can take somewhere around 1 to 10 microconds in our modern hardware at least. So if we have four cores of
36:1136 minutes, 11 secondsCPUs and you have around 100 threads, so this scheduleuler, our operating system scheduleuler has to constantly juggle
36:1836 minutes, 18 secondsbetween them like and constantly switch between them. And we are talking about microsconds and milliseconds of context switching time for each switch depending
36:2736 minutes, 27 secondson where is your data whether it is CPU cache or not. And if we are talking about thousand threads then this context
36:3436 minutes, 34 secondsswitch time can go beyond milliseconds and milliseconds of time. And the context switch time is primarily very unproductive. We are not really doing anything. It's just a maintenance work.
36:4536 minutes, 45 secondsIt's just work that needs to happen before the actual work happens, the actual processing happens. So all these milliseconds and milliseconds of CPU
36:5436 minutes, 54 secondstime that you are wasting on context switch can be spent on actual programs processing and making the program faster
37:0137 minutes, 1 secondand this is one of those reasons threads per request at least this kind of model has always struggled in terms of high
37:0937 minutes, 9 secondsconcurrency high concurrency requirements. Now the second method that our operating system has to do multiple things at once. The first one that we
Chapter 8: Event Loop Model Deep Dive
37:1837 minutes, 18 secondsdiscussed was threading using threads to do multiple things at once. The second one is the event loop model. Now the number one difference that we can see in
37:2637 minutes, 26 secondsthe event loop model at least is instead of having multiple threads to do multiple things at once. In the event loop model we usually have one thread
37:3537 minutes, 35 secondsand that one thread and using this mechanism of waiting and using callbacks and all these thing that we'll discuss.
37:4337 minutes, 43 secondsIt does all these multiple things but it does not solely depend on the number of threads to do multiple things at once.
37:5037 minutes, 50 secondsSo usually we have only one thread and the key differentiation here is the the number one thing that we have to keep in
37:5737 minutes, 57 secondsmind is we can never block the event loop and what do we mean by not blocking the event loop. So when a particular
38:0638 minutes, 6 secondstask let's say the request A it needs to do some kind of database query. So this request a instead of blocking and
38:1338 minutes, 13 secondswaiting for the response of the database it says that okay I want the result of this database it says that to the program to the event loop using the
38:2238 minutes, 22 secondsprimitives of your language mostly it's using the async syntax it says that okay I want the result of this particular
38:2938 minutes, 29 secondsdatabase query from this function and it says when we finally get the response back from our database then only resume
38:3738 minutes, 37 secondsmy functionality until then I am handing of the control of CPU execution so that you can run other things. The moment it
38:4438 minutes, 44 secondsdoes that it is pushed into a queue. Now event loop has multiple cues and multiple algorithms priorities and all these things that is a completely
38:5238 minutes, 52 secondsdifferent topic of discussion but you can imagine it as a simple queue. So the moment some kind of IO happens using the
38:5938 minutes, 59 secondsevent loop mechanism the task hands over the control back to the event loop and it pauses until the IO is complete. So
39:0639 minutes, 6 secondsthe event loop keeps track of all these tasks that are currently waiting for any kind of CPU processing but they are
39:1439 minutes, 14 secondsblocked because of some kind of IO operation. To support this functionality the programming languages cannot themselves implement this. The operating
39:2139 minutes, 21 secondssystem has to support this. So in Linux we use something called eol provided by the Linux operating system. Same way for
39:3039 minutes, 30 secondsMac OS operating system we use something like KQ. So all these things that are provided by our operating system they make event loop possible to to make
39:3939 minutes, 39 secondsconcurrency easy basically and using these things the event loop can monitor all these thousand different connections
39:4639 minutes, 46 secondsat the same time in a loop. So every time the iteration of a loop runs it checks whether the IO operation is
39:5439 minutes, 54 secondscomplete or not. If it is complete then it puts that task back into the queue depending on the priority of course and it resumes its functionality resumes by
40:0240 minutes, 2 secondsgiving it more CPU processing time. So on every loop iteration check for IO operation completion then run call back
40:1140 minutes, 11 secondsthen back to the loop. This is how the event loop works in a very oversimplified way. And because of this setup, because of this singlethreaded
40:1940 minutes, 19 secondscall back and loop based setup of our event loop architecture, we can have a lot of efficiency. When it comes to
40:2640 minutes, 26 secondsIObound problems, you have to remember that when it comes to CPUbound problem, the more the number of threads, the faster our program is going to execute.
40:3640 minutes, 36 secondsBut when it comes to IO bound problems, it does not matter how many threads that you have. In fact, the more number of threads, the more amount of context
40:4440 minutes, 44 secondsswitching it happens. and eventually your program becomes slower. So for concurrent workloads as we have already discussed and for IO bound workloads
40:5340 minutes, 53 secondsevent loop works better. Event loop is more efficient as compared to the threading model. Threading based concurrency. No kind of context
41:0141 minutes, 1 secondswitching happens here because you only have single thread. There is no multiple megabytes and gigabytes of stack memory because you only have single thread. So
41:1041 minutes, 10 secondsa lot of problems related to memory and latency and context switching comes down because of the fact that we are only using single thread for performing our event loop. But what is the trade-off?
41:2041 minutes, 20 secondsThe trade-off is you can never block the event loop. For example, if your code in your programming language, if you do
41:2741 minutes, 27 secondssomething which is CPU intensive or CPUbound task which takes let's say 100 milliseconds or more. So during this time your event loop completely stops.
41:3841 minutes, 38 secondsIt cannot do anything. it just waits for that particular task to finish. That's why in an event loop based architecture
41:4641 minutes, 46 secondsin an event loop based concurrency handling mechanism our priority is always to not block our event loop ever.
41:5441 minutes, 54 secondsAnyway coming back. So our priority when we are dealing with event loop based architecture our callbacks whatever we execute after IO or the CPU processing
42:0442 minutes, 4 secondspart they have to be fast and usually talking realistically in a most of our backend applications in SAS backend
42:1142 minutes, 11 secondsapplications. We do not really have any kind of task which takes like 100 millconds and any kind of tasks which
42:1842 minutes, 18 secondsare this amount of CPU bound. mostly only if you are dealing with animations and images, video rendering or ML
42:2742 minutes, 27 secondsworkloads all these things then only you take this much time but in a typical backend SAS workload the latency is
42:3442 minutes, 34 secondsalways because of IObound stuff and this is the reason because of this limitation because of this constraint of event loop
42:4242 minutes, 42 secondsbased architecture any language which uses event loop for example JavaScript they make use of these callbacks promises
42:5042 minutes, 50 secondsand async weight all these primitives all these primitives are basically syntactic sugars all these convenient
42:5742 minutes, 57 secondsfunctions so that you have the right mental model of how your program is going to work you do not write any kind
Chapter 9: Async/Await Explained
43:0543 minutes, 5 secondsof blocking operation so that you get in the way of your event loop so all these primitives that is provided to us by JavaScript and it can be the same for
43:1343 minutes, 13 secondsother programming languages also asynch primitives they they just help you to to to to give up your control at particular
43:2143 minutes, 21 secondsIO bound operations at particular points for example the moment you start a database query you write await right or the moment you make some kind of API
43:3043 minutes, 30 secondscall you write await and the moment you write await you're saying that okay I'm giving up control of my CPU slice or my
43:3743 minutes, 37 secondsprocessing so that when this particular network operation is complete I will be given back the CPU processing capability so that I can finish this particular
43:4543 minutes, 45 secondsfunction. So these are all syntactic sugars or syntactic convenient functions so that it is easy for you to deal with
43:5243 minutes, 52 secondsthe event loop. Let's understand how in the context of a back end in the context of a backend dealing with different different requests at the same time and
44:0244 minutes, 2 secondsdoing different IO operations like database operations works in different different concurrency models. how it works in a threading model, how it works
44:0944 minutes, 9 secondsin the event loop model and how it works with languages like Go which uses a different kind of setup which we'll discuss. So this is how it works with
44:1844 minutes, 18 secondsthe first kind of setup which is the threading model. We use multiple threads to do multiple things at once. So imagine we are dealing with two
44:2644 minutes, 26 secondsrequests. One is request A and one is request B. The first thing that happens is our back end receives a request which
44:3444 minutes, 34 secondsis request A. And the first thing that you do after receiving a request is we parse whatever the JSON body or whatever
44:4144 minutes, 41 secondsthe query parameters that are being sent in that particular request and which is a CPU operation because it deals with parsing bytes and loading it to memory
44:4944 minutes, 49 secondsand all these things. Okay, so this is pretty much straightforward. Then what happens after we are done with all the parsing and all the validation etc etc
44:5744 minutes, 57 secondswe want to make a database call and this is what our query looks like. Select star from users. This particular handler deals with returning all the users from
45:0545 minutes, 5 secondsour database and sending it back to the client sending back to the front and for that we want to run this particular database query which is select star from
45:1445 minutes, 14 secondsusers. Now to go a little deeper into how this particular query works in phases. In the first phase, we establish
45:2245 minutes, 22 secondsa TCP connection with the database or if we have a pool, we get a connection from the pool and use that connection to send some bytes. The information that you
45:3045 minutes, 30 secondswant to receive this particular query, we send it over to our database. We have a database which our back end talks to and we send this query to our database.
45:3845 minutes, 38 secondsNow after we send it, we have a socket using which we are communicating with our database and we use that socket for the read operation or basically we are
45:4645 minutes, 46 secondswaiting for any kind of response from our database using this function read on our database socket which is a blocking operation which is an IO operation the
45:5545 minutes, 55 secondskind of operation that we've been discussing for so long any kind of operation which our CPU does not have any power over or it it it does not have
46:0346 minutes, 3 secondsthe capacity to do anything in that situation because it mostly depends on external things. So in this case this is one of those function which is IObound.
46:1146 minutes, 11 secondsSo we have to wait for the response from our database and the moment it happens as we have already discussed that the
46:1846 minutes, 18 secondsmoment our thread blocks in a threading model based concurrency the moment our thread blocks the task tells our operating systemuler that since this
46:2746 minutes, 27 secondsthread one is blocked we have to switch to a different thread. Since we are trying to do multiple things at once the moment something blocks because of IO we
46:3546 minutes, 35 secondshave to switch to a different task. So while we are dealing with request A, our back end also receives request number B.
46:4146 minutes, 41 secondsSo we switch to request B and we start executing that. And the same thing we do, we get the request, we do the routing, we do the body parsing, load it
46:5046 minutes, 50 secondsinto the memory, load it into a strct or object or whatever your programming language provides and then we do the validation transformation whatever we
46:5746 minutes, 57 secondswant and then we want to do a database query. Now this time we want to fetch all the orders from our system and return it to our front end. So same
47:0547 minutes, 5 secondsthing we establish a connection to our database and we send this particular query in the form of bytes to our
47:1147 minutes, 11 secondsdatabase in using a TCP connection. Then on the same connection socket we call read and we wait for the response. Then again this is an IO block operation.
47:2247 minutes, 22 secondsThis is an IO bound operation and our CPU cannot do anything. So again this task tells the scheduleuler that we are blocked. So we have to switch to a
47:3047 minutes, 30 secondsdifferent thread and then our OS scheduleuler checks that if we have a another thread which is thread number
47:3747 minutes, 37 secondsthree. So in this case if you are creating a new thread per request or if you have a another thread available then
47:4447 minutes, 44 secondsit will switch to thread three and will do the same kind of thing again. If there are no threads then it will just wait and block everything until one of
47:5247 minutes, 52 secondsthese IO operations are complete. One of these database responses are received back. The moment we receive some kind of network packets from our network card,
48:0148 minutes, 1 secondthen OS goes ahead. Our OS schedule should scheduleuler whichever is dealing with all this pausing resuming of task and threads. It goes ahead and wakes up
48:0948 minutes, 9 secondsthread one that okay uh we have received our response back. You can start executing the rest of the logic that you have which is a CPU operation. So at
48:1748 minutes, 17 secondsthis point the database has returned the response. Now it continues the remaining of the functionality which is like
48:2448 minutes, 24 secondsprocess the query results. It receives some kind of bytes from the database. It takes that bytes and it reads it, parses it and loads it into some kind of memory
48:3348 minutes, 33 secondswhich is a native data structure of that programming language. So if you're dealing with JavaScript, it might load it into objects or an array of objects.
48:4248 minutes, 42 secondsIn Python, it might load it into a dictionary. In Go, it might load it into a strct. So that's what we do. Serialize it into our own data structure so that we can read it in the process phase.
48:5248 minutes, 52 secondsThen we take that our own data structure our own something like strruct object dictionary whatever we have whatever programming language that we have then
49:0049 minuteswe take that and we serialize it into a JSON since we have to send it over the network we have to make a network call
49:0749 minutes, 7 secondsan HTTP call we have to serialize into JSON assuming that's what you're using for your serialization standard after that we send the response back and this
49:1549 minutes, 15 secondsparticular thread which was executing request A this goes back to the pool of threads that we have if If we try to imagine it as a code, let's say we are
49:2449 minutes, 24 secondsusing Python as our programming language. Then this is what it would look like. We have a function which called handle request. It is the handler which deals with this particular
49:3249 minutes, 32 secondsendpoint. And here we make a database query. We want to fetch a single user from our database. So we are seeing select star from users where ID is this
49:4149 minutes, 41 secondsas a parameter. We are passing the ID of the user. And the moment we do this, this becomes a IO operation or a network
49:4849 minutes, 48 secondscall. So at this point our thread blocks right assuming that we are doing a threading based execution. It is not async aait based execution that which
49:5749 minutes, 57 secondsyou might be more familiar with. So this is a threading model. So we don't use any kind of async aait or the event loop based architecture. So the moment we do
50:0550 minutes, 5 secondsit our thread blocks whichever thread was executing this particular function it blocks and switches over to another thread if that exists or it waits for
50:1450 minutes, 14 secondsthe response back from our database. And the moment it gets the response back from our database gets the CPU processing time again and it starts
50:2250 minutes, 22 secondsexecuting and returns the response back to whatever the parent function is. So this blocking operation at this point if we take a look while we are reading the
Chapter 10: Virtual Threads & Goroutines (Go Runtime)
50:3050 minutes, 30 secondscode as a human it looks like okay this executes and then this executes and since it all happens in microconds or milliseconds it looks like okay we are
50:3950 minutes, 39 secondsjust going from line by line it's all sequential but the blocking operation is not visible to us. the the the the switch between different threads that is
50:4850 minutes, 48 secondsnot visible to us but it is happening behind the scenes. So this is how a threading model based multiple request
50:5450 minutes, 54 secondshandling works. Now let's look at how an event loop based multiple request handling would look like. So first we have request a the similar kind of setup
51:0351 minutes, 3 secondsthat we had with threading. There is not much of difference when it comes to the sequence of operation that happened or
51:1151 minutes, 11 secondsthe result that we got using threading and kind of results that we'll get while using event loop. There is not much of a
51:1851 minutes, 18 secondsdifference there but the difference lies in the pausing the blocking and the resuming of operations and how efficient
51:2651 minutes, 26 secondsit is. So first we get the request number a and as usually we will parse that particular request for any kind of body query parameter etc etc so that we
51:3551 minutes, 35 secondsunderstand what exactly the client wants from us. Then we start our database query. So same kind of setup we
51:4351 minutes, 43 secondsestablish a connection with our database using TCP connection. We send all those bytes and we register a call back. Now this is how it it differentiates. We'll
51:5351 minutes, 53 secondslook at the code of how this looks like in a bit. But what we are saying in an event loop based architecture at the point of where we are giving up control
52:0252 minutes, 2 secondsback to our operating system saying that okay this operation is now waiting for an IO response that is the reason I'm
52:0952 minutes, 9 secondsgiving up control so that you can execute more tasks while I am waiting for IO using a CPU processing and that
52:1752 minutes, 17 secondsit does by registering a call back. So it says so something like db.query query it runs this and it also passes a
52:2552 minutes, 25 secondsfunction a piece of logic and we call this a call back which means once the result of bitquery returns we want to
52:3452 minutes, 34 secondsrun this piece of function that's why we are calling it as a call back okay that's how the event loop based architecture works it all works on top
52:4352 minutes, 43 secondsof call back sludge okay now the moment it does that it it returns and what do we mean by return it's not like we will
52:5052 minutes, 50 secondsreturn the response of that HTTP request no it basically switches to another task while we were parsing request A let's
52:5952 minutes, 59 secondsimagine request B also arrives so the moment request A pauses for IO the moment request A hands over the control
53:0753 minutes, 7 secondsof CPU processing because of the IO blocking we pick up request B as in the event loop picks up request B okay now
53:1453 minutes, 14 secondsit does the same thing it passes the HTTP request it makes a different database query with the TCP connection and It establishes or it registers a
53:2353 minutes, 23 secondsdifferent call back a different piece of logic that it wants to run for request B and again it switches. Now while this is
53:3053 minutes, 30 secondshappening how does it check that whether the database response of request A is completed or not. That's why we call it
53:3753 minutes, 37 secondsas a loop. So you can imagine a loop is running. In each iteration it checks whether the IO of A is completed or not whether the IO of B is completed or not.
53:4753 minutes, 47 secondsSo each iteration of that loop you can imagine it as a infinite loop and it keeps running the loop keeps running that's why we call it as an event loop
53:5553 minutes, 55 secondsand with each iteration it checks whether the IO operations are complete or not the ones for which we have registered our call backs for which we
54:0454 minutes, 4 secondshave a particular piece of function that we want to run when that particular IO response is back and how does it monitor
54:1154 minutes, 11 secondsthis how does it wait for all these IO responses how does it know whether they are complete or not using OS OS level functions as we have already mentioned
54:1954 minutes, 19 secondsfor Linux it's using eole for Mac OS it's using KQ and something for Windows right and using these it becomes very
54:2754 minutes, 27 secondsefficient to check for all these IO responses in each iteration so let's say after a couple of iterations of event loop while it is doing other things like
54:3554 minutes, 35 secondslogging things to a standard output or doing some kind of email sending etc etc in a couple of iterations it saw that the DB response of request B has been
54:4454 minutes, 44 secondscompleted okay so what happens the eole connection monitoring it returns it returns and it says that socket B is now
54:5254 minutes, 52 secondsreadable. So the database socket from which we were expecting bytes back some kind of response back now it is readable. So the moment we do that the
55:0155 minutes, 1 secondcall back that it had registered the piece of function that it had said that after the database query returns the response for request B we want to run
55:1055 minutes, 10 secondsthis piece of logic the one that we had registered now it starts running that using event loop and it does all the different kind of processing loading
55:1955 minutes, 19 secondsdata into the data structure as we did in our setting model and returns the result back to the client after doing the JSON serialization etc all the
55:2855 minutes, 28 secondsboiler plate stuff after that the database response for request A also comes back and we run the call back for request A and we send it back as a
55:3655 minutes, 36 secondsresponse back to our browser. Now, now it all looks kind of the same. The only difference is instead of pausing the
55:4355 minutes, 43 secondsthread and resuming the operation from the instruction that we're running at that particular point of time before
55:5055 minutes, 50 secondspausing. The way we pause and unpause in an event loop based architecture is using callbacks. And when we use
55:5755 minutes, 57 secondsthreading model use make use of operating systems native data structures operating system native instruction pointers all these heavy data structures
56:0556 minutes, 5 secondsto resume our operation. But in an event loop based architecture use callbacks to resume our operation back. Now if you
56:1356 minutes, 13 secondstry to see the code of how an event loop based concurrency looks like this is a JavaScript code where we are using event
56:2156 minutes, 21 secondsloop to perform concurrency or basically dealing with multiple requests at once.
56:2556 minutes, 25 secondsSo this is what it looks like before ES6 JavaScript version. This is how we used to do concurrency the upper part where
56:3456 minutes, 34 secondswe have a function we are receiving the request and the function to send response back some kind of abstraction
56:4156 minutes, 41 secondsover request of JSON. So we are calling this function which is our database driver which has the database connection this TCB connection handling logic. So
56:4956 minutes, 49 secondsthis is our query select star from users and we want to fetch a particular user ID which we are receiving in our request. Now in the third parameter as
56:5656 minutes, 56 secondsyou can see we are passing a function an anonymous function and we are saying that after this particular piece of
57:0357 minutes, 3 secondslogic runs this particular IO response is received right so after our event loop receives the response back from our
57:1157 minutes, 11 secondsdatabase the result of that is going to be available in this function if there are some errors it will be in the first
57:1857 minutes, 18 secondsparameter and the result is going to be available in the second parameter and we can use that value in this particular particular call back. So this is what we
57:2657 minutes, 26 secondsmean by call back. A particular piece of logic that we provide beforehand to our event loop. So that the moment this
57:3457 minutes, 34 secondsparticular piece of logic returns some response, we run this function. So once we get the user, we send it back to our client using this send response function
57:4357 minutes, 43 secondsusing these parameters. Right? This is what it used to look like. Now with modern JavaScript after ES6, this is what it looks like using async commit.
57:5257 minutes, 52 secondsSo we have the similar function and we run this database query and we pass the user id but there are no callbacks.
57:5957 minutes, 59 secondsOkay, we are just using two more keywords. One is async, the second one is await. This async await based syntax
58:0758 minutes, 7 secondsis just a syntactic sugar on top of callback. So I don't want to go too deep into the JavaScript ecosystem. But the
58:1458 minutes, 14 secondsthe problem with this kind of setup the call back based setup the reason we came up with this async aait based syntax is let's imagine you want to do another
58:2358 minutes, 23 secondsdatabase query and another API call after you get the response from this particular database. So in the call back you have to write another database query
58:3258 minutes, 32 secondsright select star from orders or whatever then for that again you have to pass a call back and if you have let's say five or six of these async
58:4058 minutes, 40 secondsoperations six of these IO bound operations and for each of those you'll have to pass a call back so after a point it will start looking like this
58:4858 minutes, 48 secondsokay there are more and more nested functions inside each of these and that continued for a long time before we came up with this async. So previously we
58:5758 minutes, 57 secondsused to have these kinds of functions where we had a lot of these nested callbacks. So to prevent that to make it more readable they came up with this
59:0659 minutes, 6 secondsasync await based syntax which is just a syntactic sugar and by that I mean the moment you write await whatever comes
59:1459 minutes, 14 secondsafter that at least in the context of this function I don't mean in the context of the whole program for this function the moment you write await
59:2259 minutes, 22 secondswhatever comes after that until the completion of this function until the last line of the function that you can imagine is being passed as a call back
59:3159 minutes, 31 secondsto this IO blocking operation. So this is same as writing this but when we write like this we can do multiple IO
59:3959 minutes, 39 secondsblocking operation and we won't have any nested call backs. The idea is the same.
59:4359 minutes, 43 secondsThe moment you write await you hand over your control to the event loop saying that until we get the response back from our database you can do other stuff and
59:5259 minutes, 52 secondsthe moment you get a response back you can continue from this point. Okay. And your event loop handles all that using a single thread. There are no context
1:00:001 hourswitching and no expensive stack memory allocating by your operating system. So everything happens in a very efficient manner and a very lightweight manner.
1:00:111 hour, 11 secondsThat's why event loop is considered more efficient than the threading model as long as we are talking about IO bound
1:00:191 hour, 19 secondsoperations. We are not talking about CPUbound operations. For CPUbound operations, threading will always be faster than event loop. Next, let's take
1:00:261 hour, 26 secondsa look at another interesting concurrency model which is not exactly threading and not event loop. Also, it
1:00:351 hour, 35 secondsuses something else. We can consider it as a virtual thread. And we call it virtual thread and not thread because
1:00:441 hour, 44 secondswhen we say thread, it is a an operation an entity which is managed natively by your operating system. It is not
1:00:521 hour, 52 secondssomething that your programming language or your programming runtime handles. The facility is managed by your operating system which we already know is
1:01:001 hour, 1 minuteconsidered heavy because there is a lot of overhead related to memory creating and switching. So, Go uses a different
1:01:081 hour, 1 minute, 8 secondsapproach which we consider as a virtual thread. But you will not see this term being used when you're working with Go
1:01:151 hour, 1 minute, 15 secondsor when you're reading documentation of Go or anywhere. They don't call it virtual thread. they call it a go routine. Okay. So the conceptually they
1:01:241 hour, 1 minute, 24 secondscan be considered as a virtual thread but they are called go routines and the moment you start a go program it it runs
1:01:311 hour, 1 minute, 31 secondsas a go routine and that go routine the main go routine can also create other go routines while it is running. Okay. So that's how the go programming language
1:01:401 hour, 1 minute, 40 secondsworks. We'll not go too deep into go in this video. We'll just focus on the concurrency model of how go concurrency
1:01:471 hour, 1 minute, 47 secondsworks. So one interesting thing with Go is as a backend language when you are using Go the standard library Go creates
1:01:561 hour, 1 minute, 56 secondsa new Go routine which is a virtual thread for each request and in the start of this video at least when we were talking about the threading model we
1:02:051 hour, 2 minutes, 5 secondsdiscussed that create if you create a separate thread for each of the requests that you're receiving then you might run out of memory because each thread comes
1:02:141 hour, 2 minutes, 14 secondswith some megabytes of overhead and eventually if to create like let's say 10,000 threads or 20,000 threads eventually you'll run out of memory
1:02:221 hour, 2 minutes, 22 secondsbecause threads are very expensive but if you take a look at go's code the standard libraries code the source code
1:02:301 hour, 2 minutes, 30 secondsof the go programming language then there is this function which is the serve function this is the function which basically accepts all the incoming
1:02:381 hour, 2 minutes, 38 secondsconnections listens for new connections and it creates a new goin for each new HTTP request that it receives and it
1:02:461 hour, 2 minutes, 46 secondsassigns a handle handler a particular handler that you had configured beforehand while writing code and it assigns that handler to deal with that
1:02:541 hour, 2 minutes, 54 secondsrequest. So if you go to this line at the end you can see that it is creating a new go routine in go programming
1:03:011 hour, 3 minutes, 1 secondlanguage you can use this keyword called go to create a new go routine or create a new virtual thread and whatever function that you pass after writing
1:03:091 hour, 3 minutes, 9 secondsthis keyword that will run as a new virtual thread or as a new go routine.
1:03:151 hour, 3 minutes, 15 secondsSo go programming language by default it creates a new go routine for each request it receives. We are talking in
1:03:221 hour, 3 minutes, 22 secondsthe context of back end now. So imagine this scenario we have two requests request A and B and first we receive
1:03:301 hour, 3 minutes, 30 secondsrequest A it created a new go routine our programming language runtime and then we got request B it created another
1:03:381 hour, 3 minutes, 38 secondsgo routine. Okay now we do the same kind of stuff. We parse the request we do validation transformation. We load it
1:03:451 hour, 3 minutes, 45 secondsinto memory by d serializing into a strct and all those stuff. Then we get into the database stuff. Same we do the TCP connection stuff. We convert our SQL
Chapter 11: How Async/Await Works Under the Hood (State Machines)
1:03:551 hour, 3 minutes, 55 secondsquery into bytes. We send those bytes and wait for network. Now the moment that happens, we know that this is a IO
1:04:011 hour, 4 minutes, 1 secondblock operation. Right? Same for go routine 2 also. We do all this stuff and the moment we run the database query, this is an IO block operation. The
1:04:101 hour, 4 minutes, 10 secondsmoment it happens the go runtime scheduleuler we'll talk about what this is we're not talking about OS shoulduler
1:04:171 hour, 4 minutes, 17 secondsit's not anuler which is provided by our operating system it is go runtime's own scheduleuler it pauses this particular
1:04:251 hour, 4 minutes, 25 secondsgo routine the same way our osuler our operating system scheduleuler pauses a particular thread switches the context
1:04:321 hour, 4 minutes, 32 secondsgoes to the next thread and start executing the go runtime shoulduler does something similar but instead of dealing with actual ual operating system level
1:04:411 hour, 4 minutes, 41 secondsthreads. It deals with go routines which are kind of a virtual thread which only exist in the context of go runtime.
1:04:481 hour, 4 minutes, 48 secondsOkay. Now same thing happens the moment some kind of IO operation starts and we start waiting for the response the go
1:04:561 hour, 4 minutes, 56 secondsschedule shoulduler it pauses that function and it moves on to some other go routine right the go routine two maybe or go routin 3 if there are
1:05:041 hour, 5 minutes, 4 secondsthousand go routines because for each request we are spinning up a new go routine we may be switching into any of those thousand go routines that does not
1:05:131 hour, 5 minutes, 13 secondsmatter okay now let's talk a little bit about the go runtime shoulduler how does it network. If you remember the
1:05:201 hour, 5 minutes, 20 secondsthreading model, which you should because we literally talked about it 10 minutes back, it is exactly the same which happened on this layer, the
1:05:281 hour, 5 minutes, 28 secondsoperating system level threads which we only had a limited amount of for good reasons because threads are expensive.
1:05:351 hour, 5 minutes, 35 secondsThey come with a lot of overhead overhead like creating overhead, switching overhead and the memory overhead of maintaining all the stacks.
1:05:431 hour, 5 minutes, 43 secondsSo we already know this model of execution creating and using different operating system level threads to do
1:05:511 hour, 5 minutes, 51 secondsmultiple things and it usually relates to how many CPU cores that you have because in one CPU core only one thread
1:05:581 hour, 5 minutes, 58 secondscan execute at a time. Okay, it is not necessary that the number of threads are directly related to the number of CPU
1:06:051 hour, 6 minutes, 5 secondscores that you have. So even if you have one CPU core, you can have four threads but at a time only one thread will be executing in your CPU. We already know
1:06:141 hour, 6 minutes, 14 secondsthis layer of execution how threads work, how the context switch happens, how threads are created, a new stack is
1:06:211 hour, 6 minutes, 21 secondsallocated, the instruction pointer is created and the data structures are created to maintain the state of the thread and all these things. Right? This
1:06:301 hour, 6 minutes, 30 secondslayer now comes another layer, the go routines layer or the go runtime scheduleuler. Now this is not related to
1:06:381 hour, 6 minutes, 38 secondsour operating system. This is something which comes with the Go programming language. This is embedded. Now this is where the magic happens and this is why
1:06:471 hour, 6 minutes, 47 secondsGo is such an efficient language when it comes to both CPU and IO. Even though it is not using an event loop based
1:06:541 hour, 6 minutes, 54 secondsarchitecture but because of this Go runtime scheduleuler based architecture, it manages IO operations so efficiently.
1:07:021 hour, 7 minutes, 2 secondsSo this is how it works. For each operating system thread there is a flag that you can set while starting a go
1:07:081 hour, 7 minutes, 8 secondsprogram which is go max which means how many threads that you want to create by default how many CPU cores you have that
1:07:161 hour, 7 minutes, 16 secondsmany threads are created right so let's imagine you have four CPU cores and four operating system threads are created now
1:07:231 hour, 7 minutes, 23 secondsyou're capped at four threads for your go program that's the first fact and these are those four threads m1 m2 m3
1:07:311 hour, 7 minutes, 31 secondsand m4 now for each time you create a new go routine the go runtime shoulduler it assigns that particular go routine or
1:07:391 hour, 7 minutes, 39 secondsit pushes that particular go routine into one of these cues. So each operating system thread you can imagine
1:07:461 hour, 7 minutes, 46 secondsit as a queue and depending on some algorithm your go runtimeul it pushes go routines into these cues. So one
1:07:541 hour, 7 minutes, 54 secondsoperating system thread will be dealing with multiple go routines at once. So instead of dealing or instead of creating, pausing, switching all these
1:08:031 hour, 8 minutes, 3 secondsthings on operating system level threads, now you're dealing with go routines. You're still doing the resuming operation, the switching
1:08:101 hour, 8 minutes, 10 secondsoperation and the memory thing, all those things. But now it's much more lightweight because the go runtime is handling it. And when you actually
1:08:191 hour, 8 minutes, 19 secondsswitch from one go to other, it is usually just a pointer switch, which means you just take the pointer and you point it to something else. Okay? And
1:08:281 hour, 8 minutes, 28 secondsthat thing is pretty lightweight. So for that reason at a time we can spin up like thousands and millions of go
1:08:351 hour, 8 minutes, 35 secondsroutines depending of course you'll run out of memory at some point but compared to the number of threads that you can
1:08:421 hour, 8 minutes, 42 secondscreate the operating system level threads you can create 100 times more go routines because the mapping happens
1:08:491 hour, 8 minutes, 49 secondslike this. So going back to our earlier example, let's say there are two requests, two HTTP requests and since we
1:08:561 hour, 8 minutes, 56 secondscreate a new go routine and this is the reason the go HTTP package creates a new go routine for each request because go
1:09:031 hour, 9 minutes, 3 secondsroutines are so lightweight that we do not care. We can afford to create a new go routine for each request. So if G1 is
1:09:111 hour, 9 minutes, 11 secondsblocked for some kind of IO operation, for any kind of database operation, the M1 thread, the M1 OS level thread, now
1:09:181 hour, 9 minutes, 18 secondsthe execution of course happens on the OS level thread, which means at a single point of time, the OS level thread M1
1:09:261 hour, 9 minutes, 26 secondstakes one of these go routines and it runs it. The moment G1 blocks, go routin one blocks, it pauses G1, which means
1:09:331 hour, 9 minutes, 33 secondsthe go runtime pauses G1 and M1 starts running G2 now. Okay. And if we take a look at the code of how a particular go
1:09:411 hour, 9 minutes, 41 secondshandler would look like. This is what it looks like. We have a function here and it takes the request returns a response and this is the database query. We are
1:09:481 hour, 9 minutes, 48 secondsrunning this function DB.query. This is our query. Select star from users where ID equal to this. We are passing the user ID in the second parameter. And the
1:09:551 hour, 9 minutes, 55 secondsmoment we do this this particular go routine whatever go routine that was executing this function it pauses and the go scheduleuler picks up another go
1:10:041 hour, 10 minutes, 4 secondsroutine. Maybe it's another request or maybe it's a logging operation or whatever and it starts executing that and when this response comes back this
1:10:131 hour, 10 minutes, 13 secondsparticular go routin which was paused because of this IO operation now it starts executing again and it sends a response back to the client. Now, okay.
1:10:221 hour, 10 minutes, 22 secondsSo, the distinction, the primary distinction here is the virtual thread method is kind of the same as the
1:10:291 hour, 10 minutes, 29 secondsthreading model, but we are dealing with another layer of abstraction. Instead of operating system leveler, we are using
1:10:361 hour, 10 minutes, 36 secondsthe go scheduleuler. Instead of operating system threads, we are using the virtual threads also called as go routines. And that is the reason it is
1:10:441 hour, 10 minutes, 44 secondsso lightweight. Another thing that causes a lot of confusion at least in the event loop model is how does the async await keyword works because in
1:10:521 hour, 10 minutes, 52 secondsdifferent different programming languages like Python, JavaScript, Rust and all that. So let me talk a little bit about that. Consider this particular
1:10:591 hour, 10 minutes, 59 secondsfunction. We have a function here which is fetch user data and the parameter is a user ID. We take that user ID. We run
1:11:071 hour, 11 minutes, 7 secondsthe first query, the database query which is to get the user DB.get user. We pass the user ID and we await that which means this is a blocking operation and
1:11:161 hour, 11 minutes, 16 secondsby writing await in front of this function we are saying that we are giving up the processing to our event
1:11:221 hour, 11 minutes, 22 secondsloop until this is completed and all this should be put into a call back function which will only run after we
1:11:301 hour, 11 minutes, 30 secondsget the response back from this function. Okay. Now the moment we get the response back from this function this call back all the code after this
1:11:371 hour, 11 minutes, 37 secondsline this starts executing again we have a database call here. So we hand over our control back to the event loop and
1:11:451 hour, 11 minutes, 45 secondswe start waiting for the response of this and this will be put into a call back which will only get executed after we get the response back from this
1:11:521 hour, 11 minutes, 52 secondsfunction and after we get the response back from this function we take the result and return it back. So this is what it means from all the discussions
1:12:001 hour, 12 minutesthat we have done so far. To make it a little more technical how our programming language deals with it, you
1:12:071 hour, 12 minutes, 7 secondscan imagine it as a state machine. So the same function we can convert it into this function. Now the signature is the
1:12:151 hour, 12 minutes, 15 secondssame. We have a function the name is fetch user data and the parameter is a user ID. So we can imagine an async function as a state machine which
1:12:231 hour, 12 minutes, 23 secondsinteracts with the event loop. Let's say for user ID while running this function we passed user ID as 1 2 3 and we start
1:12:311 hour, 12 minutes, 31 secondsexecuting. In the first step our state is zero. We are initializing a variable called state and while starting out it
1:12:381 hour, 12 minutes, 38 secondsis zero. And we also have two more variables to store the users and also to store orders. Then we define another
1:12:461 hour, 12 minutes, 46 secondsfunction inside this function and which we will keep returning again and again.
1:12:501 hour, 12 minutes, 50 secondsAnd since in JavaScript functions are a first class citizens you can return functions from other functions. So we define this function which is called step and we return that after defining.
1:13:011 hour, 13 minutes, 1 secondNow when this function runs what happens we have a switch statement here and depending on which state we are in we
1:13:081 hour, 13 minutes, 8 secondsrun that particular state. Okay. So by default in the first execution run the value is zero. So in case zero the
1:13:151 hour, 13 minutes, 15 secondsmoment we enter the execution we make it as state one. Okay we increment the value of state to one. And this is where
1:13:231 hour, 13 minutes, 23 secondsthe IO blocking operation comes. We call this database function and we pass it the parameter. And in the then statement
1:13:311 hour, 13 minutes, 31 secondswhich is the call back part. We are assigning whatever results come back from the database query and we are assigning it to user since we are trying to fetch the user in the first place.
1:13:411 hour, 13 minutes, 41 secondsAnd we go to the next step. And since this is a state machine kind of setup and the caller when it runs this function so during this state transition
1:13:501 hour, 13 minutes, 50 secondsso in the first await the moment we write the first await keyword we are running this part the first state which
1:13:561 hour, 13 minutes, 56 secondsis the state equals to zero and after this completes we hand over the transition part when this part completes
1:14:041 hour, 14 minutes, 4 secondsand before this part starts the state machine execution one starts during this time our event loop is free is not executing this function function. Of
1:14:131 hour, 14 minutes, 13 secondscourse, it is executing other racing functions or other racing functions, but it is not executing this function. And after we get the result of database,
1:14:211 hour, 14 minutes, 21 secondsafter we get the user back, we transition into into state machine execution one. Then again, we do it the
1:14:281 hour, 14 minutes, 28 secondsvalue two, we call this async function in the call back. We assign the result to orders variable and when we
1:14:361 hour, 14 minutes, 36 secondstransition into the next state and after the event loop pauses and then the result of this returns and we go to the
1:14:431 hour, 14 minutes, 43 secondsexecution two and finally we return user and orders. So you can imagine this is kind of how your programming language
1:14:511 hour, 14 minutes, 51 secondsruntime executing async functions as a state machine. It goes from one state to another every time we use an await
1:15:001 hour, 15 minuteskeyword. If you understand the state machine kind of setup, a couple of things that become clear is one why can
1:15:071 hour, 15 minutes, 7 secondswe only use await inside async functions. Why? Because this function the moment you write async in front of
1:15:151 hour, 15 minutes, 15 secondsthat function that has to be transformed into a state machine. That's why if a function is not marked as async you cannot use the await keyword. Both of them work together as a state machine.
1:15:261 hour, 15 minutes, 26 secondsSecond, why blocking the event loop is so bad? Because if you block the event loop, which means that state machine
Chapter 12: Race Conditions & Shared State Problems
1:15:341 hour, 15 minutes, 34 secondswill never get to go to the next state, it cannot go from state zero to state one, from state one to state two. So
1:15:401 hour, 15 minutes, 40 secondsit's important that we never block the event loop. Right? Of course, you don't have to internalize all these things.
1:15:471 hour, 15 minutes, 47 secondsYou don't have to understand deeply all these things. How your programming language runtime converts async functions into state machines. How all these concurrency primitives works
1:15:561 hour, 15 minutes, 56 secondsbehind the scenes. But it it it helps if you do understand it. And like any system concurrency also comes with its
1:16:041 hour, 16 minutes, 4 secondsown set of problems. And most of the time all the different kinds of problems, different categories of problems that are caused due to
1:16:131 hour, 16 minutes, 13 secondsconcurrency is because of this single reason which is shared state or shared memory. To understand a few of these
1:16:201 hour, 16 minutes, 20 secondsproblems, let's take this very simple example which is a counter example. And what we are trying to do, we have two
1:16:271 hour, 16 minutes, 27 secondsdifferent threads and they are trying to update a variable which is this counter variable which starts with the value of
1:16:351 hour, 16 minutes, 35 secondszero and they try to update this variable at the same time or simultaneously in a concurrent way. Now to take a variable and increment its
1:16:441 hour, 16 minutes, 44 secondsvalue with one a thread has to perform three different operations. First, it has to read the current value of the
1:16:521 hour, 16 minutes, 52 secondscounter into a register into a CPU register. Before it can perform any kind of operation, it has to read the current value. Then once it has read the value
1:17:021 hour, 17 minutes, 2 secondsof the counter into the register, it needs to add one. Now the value of that register becomes one. Once that is done,
1:17:091 hour, 17 minutes, 9 secondsfinally it can take the value of this register which is one and write it back to the counter variable which is this
1:17:161 hour, 17 minutes, 16 secondsone. So to increment the value with one, it has to perform three different operations. Now imagine this kind of
1:17:241 hour, 17 minutes, 24 secondsscenario where two different threads are trying to increment the value at the same time. And this is a timeline. So
1:17:311 hour, 17 minutes, 31 secondsyou can imagine it as millisecond 1, 2, 3 or second 1, second 2, second or any kind of time unit as you want. So at
1:17:391 hour, 17 minutes, 39 secondsmillisecond 1, f a started first as a step one read the value of this counter variable into the memory which is the
1:17:471 hour, 17 minutes, 47 secondsvalue of zero. And at the same time at millisecond 2 before thread A could even increment its value in its register
1:17:551 hour, 17 minutes, 55 secondsthread B read the value of the counter variable into the memory which is the value of zero. And at millisecond 3
1:18:021 hour, 18 minutes, 2 secondsthread A incremented its own resistors value one. And at millisecond 4, thread B did the same thing. It increased the
1:18:101 hour, 18 minutes, 10 secondsit added one to the register value. Then finally at millisecond 5, thread A wrote the value of one into the counter
1:18:181 hour, 18 minutes, 18 secondsvariable. So now the value of counter variable is 1 at millisecond 5. Now at last at millisecond 6 the last operation
1:18:271 hour, 18 minutes, 27 secondsthat happens is thread B after it has increased the value of its own register it takes that value which is value one
1:18:361 hour, 18 minutes, 36 secondsand it writes it back to the counter variable. So ideally since both of these threads are working on this single
1:18:431 hour, 18 minutes, 43 secondsvariable and they are trying to increment its value. Ideally after running all these operations we should expect the value of two for the counter
1:18:521 hour, 18 minutes, 52 secondsvariable. But because these two threads are interacting or trying to increment the value of a single shared variable
1:19:011 hour, 19 minutes, 1 secondand their operations are intertwined in different different milliseconds. we get the final value of one. And this problem
1:19:091 hour, 19 minutes, 9 secondsis called a lost update problem which happens when two different threads try to operate or try to work on a single
1:19:171 hour, 19 minutes, 17 secondsshared variable. And because of this the increment of one of the thread was completely lost. This is what we call as
1:19:241 hour, 19 minutes, 24 secondsa race condition. And at this point you might say that if I use a programming language like JavaScript which has a
1:19:321 hour, 19 minutes, 32 secondssingle thread and I use async aait so I should not worry about the problem of race condition or any other problem which happens due to concurrency. Right.
1:19:421 hour, 19 minutes, 42 secondsUnfortunately in async await based setup for example this code where what we are doing we have a variable which is the
1:19:501 hour, 19 minutes, 50 secondsvariable of balance and with the initial value of 100 and we have a function which called withdraw which takes the
1:19:561 hour, 19 minutes, 56 secondsparameter of amount. First here what we check we check if the value of balance is greater than or equal to amount is
1:20:051 hour, 20 minutes, 5 secondsthe parameter that we are passed and balance is the global variable. If yes, then we call this function which is process withdrawal which maybe executes
1:20:141 hour, 20 minutes, 14 secondsa database query. That's why we have to write await. This is an async function.
1:20:181 hour, 20 minutes, 18 secondsAnd finally, after this is done, we take the global variable and we subtract the value amount from our balance because we
1:20:261 hour, 20 minutes, 26 secondswithdrew that amount from our global balance. Okay, this is how it works. So imagine we called the withdraw function twice in some location in our program.
1:20:361 hour, 20 minutes, 36 secondsAnd when we do that, we can imagine a situation like this. So we have our balance variable. So we are just trying to visualize whatever function that we
1:20:451 hour, 20 minutes, 45 secondsjust saw in our JavaScript using async of it. Okay. So this is the execution of the first withdraw function call and
1:20:521 hour, 20 minutes, 52 secondsthis is the execution of the second withdraw function call. We pass the amount 100 in both of these and now we can track how they execute. So in both
1:21:001 hour, 21 minutesof these instances let's say this started executing first since this is a concurrent setup this started executing first and the first thing that we do is
1:21:091 hour, 21 minutes, 9 secondswe compare and what do we compare? We compare the amount with the balance to check if we have the balance to perform
1:21:171 hour, 21 minutes, 17 secondsthe withdraw then we allow it. So we checked if 100 is either greater or equal to 100 which is true because 100 equals to 100 and we come inside and
1:21:261 hour, 21 minutes, 26 secondshere we have to perform an async function and because of that we started executing this async function and the
1:21:331 hour, 21 minutes, 33 secondsand the moment we do that we have to take the control and give it back to our event loop because that's how event loop based architecture works. Okay. And here
1:21:411 hour, 21 minutes, 41 secondsat this point we give up control and the moment we give up control the second function started executing. We can imagine and here we again compared the
1:21:501 hour, 21 minutes, 50 secondsvalue which is if 100 is greater than or equals to 100. So true and we came inside again we started with this async
1:21:581 hour, 21 minutes, 58 secondsfunction and gave the control back and the moment we gave the control back we came back to this function because this is how concurrent setups work. Every
1:22:071 hour, 22 minutes, 7 secondstime you call await, you give up control of your CPU so that your program can go and execute something else while you are
1:22:151 hour, 22 minutes, 15 secondswaiting for your casing function to finish or your database call to finish.
1:22:201 hour, 22 minutes, 20 secondsSo when we come here, this was successful and we update the value of balance 100 minus 100 and the balance is now zero. After we are done with this,
1:22:291 hour, 22 minutes, 29 secondswe come back to this. By this time, the database has responded back. Now at this line by the time we start executing this
1:22:361 hour, 22 minutes, 36 secondsthe value of balance is already zero and since this check that we made if we had done this check after the value of
1:22:441 hour, 22 minutes, 44 secondsbalance became zero this would not have been true we would not have entered into this function and since this check
1:22:521 hour, 22 minutes, 52 secondshappened in between this execution now we are in this situation what happens by the time we start executing this line
1:22:591 hour, 22 minutes, 59 secondswhich is the balance deduction line here the value of balance balance is already zero because we ran this and now the
1:23:061 hour, 23 minutes, 6 secondsvalue of balance is 0. So now what happens instead of 100 - 100 it becomes 0 - 100. So the value of balance is now
1:23:131 hour, 23 minutes, 13 secondsminus 100 which is an inappropriate value which is not a valid value for this function. So even if you use a
1:23:221 hour, 23 minutes, 22 secondssingle threaded async awaitbased setup you are still not free from race conditions because this kind of
Chapter 13: Solutions: Locks, Mutexes & Channels
1:23:301 hour, 23 minutes, 30 secondssituations can also happen. So what is the solution? How do we prevent race conditions? This is again one of those topics which can go very deep and you
1:23:391 hour, 23 minutes, 39 secondscan read more about different different race condition prevention mechanisms that we have available in the operating system book. But some of the most famous
1:23:461 hour, 23 minutes, 46 secondsones that I will just give a brief about is first locks or mutexes. So this is how it works. Imagining we are using
1:23:551 hour, 23 minutes, 55 secondsPython as our programming language and we are using this library called threading to use the locking mechanism.
1:24:021 hour, 24 minutes, 2 secondsSo we have a function which is the increment function that we are just talking about and before we start executing or before we actually perform
1:24:101 hour, 24 minutes, 10 secondsthis operation the write operation what we do we acquire a lock which means that this particular statement whatever is
1:24:181 hour, 24 minutes, 18 secondsinside this this is also called as mutual exclusion in technical language.
1:24:231 hour, 24 minutes, 23 secondsSo this area while we have this lock only one thread can enter into this area. The moment one thread acquires a
1:24:301 hour, 24 minutes, 30 secondslock and goes inside all the other threads which are called to execute the same function they have to wait to get the lock and they will only get the lock
1:24:391 hour, 24 minutes, 39 secondsafter this first function is done with it. So with this kind of setup we can avoid race condition to certain extent.
1:24:461 hour, 24 minutes, 46 secondsThere are also other techniques, other mechanisms using which we can avoid race conditions etc etc. Like in in Go programming language especially there is
1:24:541 hour, 24 minutes, 54 secondsa primitive called channels where instead of depending on a particular global variable or depending on a shared
1:25:021 hour, 25 minutes, 2 secondsvariable where uh different go routines or different threads virtual threads whatever you want to call different independent executions can update that
1:25:111 hour, 25 minutes, 11 secondsparticular variable. what you do these different threads these different go routines they pass messages and only one
1:25:191 hour, 25 minutes, 19 secondsparticular go routine updates the value of that variable. So channels are another modern solution to the problem
1:25:261 hour, 25 minutes, 26 secondsof race conditions. So over the time a lot of people have come up with a lot of solutions for all the different problems
1:25:331 hour, 25 minutes, 33 secondsrelated to concurrency. But this video is not about the the technicalities of dealing with concurrency and the
1:25:401 hour, 25 minutes, 40 secondsproblems that come with it. Is mostly to wrap our head around one single concept which is what is IO bound and what is
1:25:481 hour, 25 minutes, 48 secondsCPUbound. That's the only goal of this video. It does not matter whether you understand all these threads, logs, concurrency etc or not. As long as you
1:25:571 hour, 25 minutes, 57 secondsunderstand the concept of IO bound and CPUbound, this video has been successful. Okay. Now let's summarize everything that we discussed in this
Chapter 14: Summary & Key Takeaways
1:26:051 hour, 26 minutes, 5 secondsvideo. For any kind of IO bound workloads which requires a high amount of concurrency things like web servers,
1:26:121 hour, 26 minutes, 12 secondsAPI gateways, services that make a lot of API calls to other services, all these things. These kinds of primitives prove a lot more efficient as compared
1:26:201 hour, 26 minutes, 20 secondsto the threading model which is like things like async aait or go routines which is the virtual threads for go
1:26:271 hour, 26 minutes, 27 secondsruntime and also if you're using Java Java also has virtual threads in the modern versions of it. Same way for
1:26:341 hour, 26 minutes, 34 secondsCPUbound workloads which means any kind of numbers processing or string manipulation, image manipulation, video
1:26:421 hour, 26 minutes, 42 secondsmanipulation, any kind of core processing, crunching numbers, crunching bytes into the memory, out of the memory or any kind of processing that you can
1:26:501 hour, 26 minutes, 50 secondsimagine which happens in our CPU which is performed by the CPU that is called CPUbound workloads and in those cases
1:26:581 hour, 26 minutes, 58 secondsthreads with parallelism is more efficient as compared to our event loop based architecture. So all in all,
1:27:051 hour, 27 minutes, 5 secondsconcurrency lets your program stay productive to not waste CPU cycles while it is waiting for any kind of IO. IO in
1:27:141 hour, 27 minutes, 14 secondsthe sense any kind of work which is not handled by the CPU. It can be interacting with your network card to
1:27:211 hour, 27 minutes, 21 secondssend and receive packets to interact with your input output standard input output or making any kind of external
1:27:281 hour, 27 minutes, 28 secondsAPI calls dealing with databases. All these things these are called IO or input output and parallelism. It lets
1:27:351 hour, 27 minutes, 35 secondsyou use multiple CPU cores to do multiple things at the same moment of time. And most of the backend work that
1:27:431 hour, 27 minutes, 43 secondsyou will see it will lean heavier on the concurrency side not on the parallelism side. But again
1:27:511 hour, 27 minutes, 51 secondsthere are cases where you might need both or you might need parallelism more than you need concurrency. But as long as you understand the difference between
1:27:591 hour, 27 minutes, 59 secondsthem you should be able to make the right decision. You should be able to choose the right tools for your use

Sync to video time
```
