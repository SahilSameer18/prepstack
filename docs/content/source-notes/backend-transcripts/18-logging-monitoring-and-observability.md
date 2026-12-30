# Video 18 — Logging, Monitoring and Observability

- Creator: Sriniously.
- Playlist entry/source label: 18 / 18 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 39:51 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `b3b4231d-4e05-40f5-8f45-a254c20c9bc5`), including 11 chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: Introduction to observability
0:000 secondsLogging, monitoring and observability.
0:022 secondsThis is a huge topic and each portion itself. If we talk about logging or if we talk about monitoring and if we talk
0:1010 secondsabout observability, they themselves are deserving enough to get their own discussion, get their own video. But
0:1818 secondsthis is also one of those topics where not everything is predecided. Uh there are no rules. It's more of a spectrum.
0:2626 secondsThese are obviously practices logging, monitoring and observability. I will get to why do we need this and what are these exactly but these are practices
0:3434 secondswhich most companies most individuals startups they implement in a spectrum.
0:4141 secondsWe can never say that our product our company follows all the good logging monitoring and observability practices.
0:5050 secondsThere is no such thing as that. So given that we just wanted to put that information out there so that we don't
0:5656 secondsuh feel intimidated uh later on when we see all these different different keywords practices products and tools
1:041 minute, 4 secondsthat get used all over the industry. Now what is what are these terms? What is logging? What is monitoring and what is
Chapter 2: Why distributed systems need it
1:121 minute, 12 secondsobservability? uh as I said this since this is a huge topic I don't want to spend hours discussing these uh even
1:191 minute, 19 secondsthough we can spend hours uh these topics are huge but we'll keep this to limited since uh these are more of a
1:261 minute, 26 secondspractices than theory I'll also show more code in this video even though from the start of this series I have kept
1:341 minute, 34 secondsthis as a rule that we won't look at code but this is one of those videos where if you don't look at code this
1:411 minute, 41 secondsdoes not really make any sense All these practices they are pretty closely related to code, how we implement them,
1:481 minute, 48 secondshow we follow these practices. That's why we'll look at code how these work in a real application. Now coming back to
1:551 minute, 55 secondswhy do we need this? Now since we know that uh these days in modern uh internet all our backend applications, all our
2:032 minutes, 3 secondsfullstack applications they run in a distributed environment and they run in different different servers. They run in
2:102 minutes, 10 secondsdifferent different regions and our users are spread across the whole world.
2:152 minutes, 15 secondsGiven these scenarios, we need practices, we need tools and we need methodologies so that we can keep track
2:232 minutes, 23 secondsof what's happening in all our services, in all our infrastructure tools and everything. And what do I mean by keep
2:312 minutes, 31 secondstrack? There are a couple of uh parameters we can keep track of. There are a lot of parameters but we can boil them down to some of the important ones.
Chapter 3: The fundamentals of logging
2:402 minutes, 40 secondsNow logging basically means we record record. So it's kind of a record all the
2:472 minutes, 47 secondsevents that are happening in our application. Again these practices login monitoring and observability these also
2:552 minutes, 55 secondsapply for front-end applications your web applications but we will keep the discussion limited to backend applications. As I was saying, logging
3:043 minutes, 4 secondsis basically recording all the important events, all the suspicious events, all the security related events. Pretty much
3:133 minutes, 13 secondsevery important event that happens in our application, in our back end application, we want to record that
3:203 minutes, 20 secondsevent with some metadata. Metadata basically means what was the user ID which triggered this particular request
3:283 minutes, 28 secondsand what was the latency of this request and what particular method what particular function was triggered for this request and all these different
3:363 minutes, 36 secondsdifferent media that will come in handy when we are actually trying to understand our system. So the first
3:433 minutes, 43 secondsthing the first component of this whole methodology is logging which is basically recording all the events from
3:513 minutes, 51 secondsthe whole life cycle of requests and our application execution. The second thing is monitoring. Monitoring basically is exactly the same as the way it sounds.
Chapter 4: Monitoring system health
4:024 minutes, 2 secondsWe want some way of keeping track. We cannot simplify it more than that. We want to monitor the state of all our
4:104 minutes, 10 secondsapplications, our backend application and different components of our backend application. The server's CPU, the server's uh memory, how many requests
4:204 minutes, 20 secondsthe server is processing per second at this particular time and what is the state of our database connections, how
4:284 minutes, 28 secondsmany database connections are open because we are using database pooling etc. Monitoring basically means having realtime data about our system. Not
4:364 minutes, 36 secondsexactly real time but a few minutes differing because one thing about logging monitoring and observability all these practices these data even though
4:464 minutes, 46 secondsthere are tools where we can monitor in real time with a few milliseconds few seconds deferring but usually without
4:544 minutes, 54 secondstraditional tools without traditional practices there is some kind of delay because uh we don't want to overwhelm our whole logging monitoring and
5:015 minutes, 1 secondobservability systems with constant data with every millisecond with every second. So there is some kind of delay around 10 second or 15 seconds.
5:105 minutes, 10 secondsMonitoring basically means that having real time data real time we mean 10 15 seconds of delay. Having realtime data
5:195 minutes, 19 secondsabout the state of our system that's all about monitoring and the next is observability. Now observability is in
Chapter 5: The three pillars of observability
5:285 minutes, 28 secondsitself includes a lot of other practices and if you go by uh theoretical terms
5:345 minutes, 34 secondsobservability has uh three pillars. We like to call them as pillars because a system a backend system is can only be
5:445 minutes, 44 secondscalled observable if all these three practices if all these three components are in place. So those are one is
5:525 minutes, 52 secondsbasically logs. second metrics and third is traces. Now logs we already know logs
6:006 minutesare basically record of all the important event that is happening across our uh request life cycle our
6:086 minutes, 8 secondsapplication startup application ending the whole phase metrics metrics is
6:156 minutes, 15 secondssomething which closely relates to monitoring I'll come back to this part a little later and same way traces traces
6:246 minutes, 24 secondsyou can imagine traces as transactions a trace basically means that we want some way of tracking at what point a request
6:336 minutes, 33 secondsoriginated from one system. It can be a front- end system. It can be a load balancer or it can be starting from your
6:406 minutes, 40 secondsbackend application. From that point on, what are all the components? Uh let's say if you have a handler layer, you
6:486 minutes, 48 secondshave a service layer, you have a validation layer, you have a repository layer and then the database layer. Using
6:556 minutes, 55 secondstraces we can track uh when a request originated where it originated from and we can track all these components that
7:047 minutes, 4 secondsit touched through while our backend application is was executing this particular request. A trace is basically
7:127 minutes, 12 secondsa transaction including all the different components that it involves.
7:177 minutes, 17 secondsBasically we'll come back to more formal definitions and more explanations a little later on but just for the
7:257 minutes, 25 secondsstarting part I gave a very high level introduction to logging monitoring and observability on a very high level now
7:327 minutes, 32 secondsthis whole practice of observability is uh pretty modern a few years it's only been a few years using a traditional
7:407 minutes, 40 secondsmonitoring let's say decade back the primary form of preventing errors or catching errors or any kind of error
7:497 minutes, 49 secondshandling on an infrastructure level was mostly dependent on monitoring practices. But the problem with that is
7:567 minutes, 56 secondsmonitoring only tells you uh that there is a problem. We have different different tools. We have different different workflows to set up alerts
8:068 minutes, 6 secondsusing graphana. We'll come back to what are the tools we have available in our arsenal. But using all these tools, using all these monitoring
8:148 minutes, 14 secondsmethodologies, we can know we'll know that there are issues in our application and we'll get alerts and everything. But
8:228 minutes, 22 secondsthat's pretty much it. Uh we cannot really do anything about it. We'll just get informed that there is something wrong with your application. And with
8:308 minutes, 30 secondsthis whole new movement of observability, it will inform you that there is something wrong with your application. But it will also tell you
8:378 minutes, 37 secondsexactly what is wrong with your application given that you have followed all the observability practices. You have implemented logs, you have
8:448 minutes, 44 secondsimplemented metrics and you have implemented traces. But that is the oneline definition and explanation of observability. Now let's uh drill down
8:538 minutes, 53 secondson different different components. The logging, monitoring and observability part. So the first one was logging and as I said logging is the practice of
Chapter 6: Debugging workflow
9:029 minutes, 2 secondsrecording all the important events in our whole application life cycle.
9:069 minutes, 6 secondsExamples like let's say a user logs in or we execute a database query or
9:139 minutes, 13 secondssomething fails and we log that error with time stamp with the user ID with the database query and everything all the context that we need to debug that
9:229 minutes, 22 secondserror. You can think of logs as kind of a journal or a diary your backend
9:299 minutes, 29 secondsapplication maintains so that when the time comes we will know what happened when happened and exactly why it
9:379 minutes, 37 secondssimilarly monitoring monitoring as I said it's uh getting real time data getting basically continuously checking
9:469 minutes, 46 secondsthe health and the performance of your system and tracking the patterns over
9:529 minutes, 52 secondstime and giving an aggregation data that uh these this was the performance this was the behavior of your application
10:0010 minutesover time including the current time right that is all about monitoring and the third one is observability we can
10:0710 minutes, 7 secondscall uh a system as observable if we can determine the internal state of the application by looking at different
10:1510 minutes, 15 secondsdifferent parameters by looking at the external outputs that's when we call that a system is observable. Now, how do all these three things work together?
10:2710 minutes, 27 secondsThey work together because each of them produce one concrete parameter that is useful when we are debugging our system, when we want to understand our system.
10:3810 minutes, 38 secondsFor example, using logs, we will know that what happened, what exactly happened. Using monitoring, we'll know
10:4610 minutes, 46 secondsabout metrics. We'll talk more about what exactly this term metrics mean. But
10:5210 minutes, 52 secondsusing metrics we'll know about patterns and trends. Now the third one using
10:5810 minutes, 58 secondsobservability we'll find traces. Traces is linked with observability. Traces as I said they are transactions and using
11:0711 minutes, 7 secondsthese we can find out the interaction of different components component interactions. So this is uh if you have
11:1611 minutes, 16 secondsalready worked in a production system which implements proper logging monitoring and observability this is how it works. Let's say we have uh set up
11:2511 minutes, 25 secondssome alert parameters that if our error rate goes beyond 80%. Something like
11:3111 minutes, 31 secondsthis then we'll get an message in Slack that something is wrong with your API
11:3711 minutes, 37 secondsservice. You should look into that. And from there we'll go to metrics. In metrics we'll see that metric is
11:4511 minutes, 45 secondsbasically different different parameters different different realtime parameters and historical parameters that we can
11:5311 minutes, 53 secondstrack about our system. Some of the examples are how many requests we have processed. How many requests have failed
12:0112 minutes, 1 secondand failed basically means any request which gave the status code is more than
12:0812 minutes, 8 seconds200. We can consider that as failed request. Similarly, if let's say your application deals with to-do list, then
12:1612 minutes, 16 secondshow many to-dos we have created and how many of them failed. All these things, all these concrete numbers, when you're
12:2512 minutes, 25 secondstalking about numbers over either historical data or the current numbers in the last 30 minutes, in the last 1 hour, these things are called metrics
12:3312 minutes, 33 secondsand we can preddecide these when we are configuring our whole logging monitoring and observable system. We can configure these things that these are the metrics
12:4212 minutes, 42 secondsthat we care about both in our code and in our logging monitoring and observability whatever tool that we are using. So if you get an alert because
12:5112 minutes, 51 secondsyour error rate just went above 80%. We get an error in slack using some kind of web hook then from there you'll look at
13:0013 minutesthe metrics and in the metrics you'll see that you are getting more errors is your error rate is more than 80%. From
13:0713 minutes, 7 secondsthere you will jump into usually in systems uh whatever system that you are using either we have open source tools
13:1513 minutes, 15 secondslike graphana prometheus and jagger for traces and same way we have other tools
13:2313 minutes, 23 secondslike new relic which is something that we will see in this video which is kind of a one-stop solution if you don't want
13:3013 minutes, 30 secondsto go to the opensource route configuring all the opensource applications etc. So you if you're using something like Grafana which is an open
13:3813 minutes, 38 secondssource tool or New Relic dashboard is a proprietary software from the metrics we can immediately find the logs let's say
13:4613 minutes, 46 secondsit says from the metric it says that your error rate is more than 80%. And it will also show you that these are the logs related to that metric. Basically
13:5413 minutes, 54 secondsall the failed logs and from the logs you can directly jump into traces. Let's say you saw a log where it says 500
14:0214 minutes, 2 secondssomething and when you click on this it'll also show you traces. Basically for this log the request started at this
14:0914 minutes, 9 secondsfunction and then it traveled to this function then it traveled to this function and it failed at this particular point. And using this whole
14:1714 minutes, 17 secondsworkflow you can find out exactly where things went wrong and you can instantly debug it. And that is the whole benefit
14:2514 minutes, 25 secondsof implementing this whole logging, monitoring and observability in your backend systems. Next up, we'll talk a
14:3314 minutes, 33 secondslittle more about different different concepts in logging concepts in monitoring and different concepts in observability. But before that, let me
14:4114 minutes, 41 secondstell you a little bit about the sponsor of this video is Seala. Seala is a platform as a service provider. If you
Chapter 7: Platform as a service options
14:5014 minutes, 50 secondshave used services like Netlifi, Versel, Heroku, then there's an alternative to that. In Savala, you can deploy full
14:5814 minutes, 58 secondsstack applications and you can also deploy your databases. You can also deploy custom applications. Let's say we were talking about observability a while
15:0715 minutes, 7 secondsback. So if you want to deploy Graphfana or Prometheus and Jagger and open telemetry collectors then you can deploy
15:1615 minutes, 16 secondsall those applications by dockerizing them and you can connect all these applications to your back end using
15:2315 minutes, 23 secondstheir internal network if you deploy them in the same region. After deploying the first time, you can connect your
15:3015 minutes, 30 secondsGitHub repository and the next time you push something to whatever your main branch is, it gets autodeployed using a
15:3915 minutes, 39 secondsGitHub bot. Savala uses Kubernetes under the hood uh using GCP with their premium network tier to completely abstract away
15:4815 minutes, 48 secondsall the complexity that you have to deal with if you had to do all these deployments manually using AWS or any
15:5515 minutes, 55 secondskind of cloud providers. You never have to touch any kind of YAML files or manage any kind of containers. The
16:0216 minutes, 2 secondsplatform supports three kind of build options. We have Nyx packs which by default supports more than 20 languages
16:1016 minutes, 10 secondswith better resource efficiency than traditional build packs. It also supports build packs for compatibility
16:1716 minutes, 17 secondswith Heroku. If your infrastructure is already in Heroku, then it also supports build packs so that your migration is as
16:2516 minutes, 25 secondssmooth as possible. And if you want to go the custom way, it also supports deploying your applications to docker file and giving yourself the complete
16:3216 minutes, 32 secondscontrol about how you want to configure and how you want to deploy your applications. It also provides this very useful feature if you are working in a
16:4016 minutes, 40 secondsteam which is preview deployments. If you have used versel before, they also offer the similar kind of feature. And
16:4816 minutes, 48 secondspreview deployments basically means if someone one of the team members raise a PR then you will instantly get a domain and you can click on the domain and you
16:5616 minutes, 56 secondscan actually use your application with the all the changes from the new PR and then you can decide whether to merge the
17:0417 minutes, 4 secondsPR or to request for more changes and this comes in very handy if you are working in a team and also if you are a
17:1217 minutes, 12 secondsoneperson team you can quickly become more productive with this kind workflow.
17:1817 minutes, 18 secondsAll your applications run on Google's infrastructure with Cloudflare's edge network. Your static assets get cached
17:2617 minutes, 26 secondsacross 260 plus points of presence using the Cloudflare's edge network. The internal communication between services
17:3417 minutes, 34 secondsare free and the bandwidth costs is 33% less than Versel at just 0.10
17:4317 minutes, 43 secondsper GB. So if that sounds interesting to you, if that sounds more cost effective to you, then you can get started with
17:5217 minutes, 52 secondsSavala by signing up with the below link you'll find in the description and you'll get $50 worth of credit free to
18:0118 minutes, 1 secondtry it out and decide for yourself if it makes sense or not. You'll stop spending hours fighting deployment and you'll
18:0818 minutes, 8 secondsactually start shipping features. Now coming back to our discussion logging. Let's talk a little bit about logging.
Chapter 8: Log levels and formatting
18:1718 minutes, 17 secondsWhat are the things that you have to keep in mind? Again this is very informal talk. We are not going to go with the definitions and all the
18:2518 minutes, 25 secondsdifferent tools and components that you have to know about. I'll keep it practical. Whatever you have to know to get started and to get to far enough so
18:3418 minutes, 34 secondsthat you can figure things out for yourself. And the first thing when we are talking about logging is levels.
18:4018 minutes, 40 secondsLogging levels this is something that you will see a lot in production systems when we are logging a particular event
18:4718 minutes, 47 secondsusually if uh your library supports that which it should then we assign a particular level to that log and these
18:5518 minutes, 55 secondslevels are usually let's say something like debug or info or warn let's say
19:0219 minutes, 2 secondserror or fat. These are the most common ones. At debug, we use the log level debug when we are in development and we are trying to basically debug something.
19:1319 minutes, 13 secondsWe are trying to troubleshoot something and we need as much details about the behavior of the systems as possible.
19:2019 minutes, 20 secondsThese debug logs can be a bit overwhelming. So that's why we only care about debug logs uh in development. We
19:2819 minutes, 28 secondsusually disable it in production. Then comes the info logs. Uh these are general application operations. The business events let's say you have a
19:3619 minutes, 36 secondsto-do application then if a to-do gets created then we use log.info to log that
19:4319 minutes, 43 secondsevent general information or successful operations any kind of successful operation we can use the info level.
19:5019 minutes, 50 secondsSame way warning uh these are events uh which are in between info and error.
19:5619 minutes, 56 secondsThis is not a successful operation and this is also not critical enough that we want to add it as an error. For example,
20:0520 minutes, 5 secondsif for a user the authentication fails then we just log that event as a warning that this user has typed a wrong
20:1420 minutes, 14 secondspassword but this is not an error. This is not our fault. Right? So in those cases we can use the warn level. Same
20:2120 minutes, 21 secondsway for errors. Any kind of errors you can imagine the validation errors or if your database query fails all kinds of errors we log it as errors. This is the
20:3020 minutes, 30 secondsmost common one. One of the reasons we use logging in the first place. Then comes the fatal. The fatal is uh pretty
20:3720 minutes, 37 secondsserious. Once you log something with the level fatal, your application mostly stops and it restarts depending on your
20:4520 minutes, 45 secondsinfrastructure configurations. But fatal basically means that this is a very serious bug, a very serious issue and your application is shutting down. And
20:5420 minutes, 54 secondsthat's all about levels. And we'll go through the code to get more intuition about log levels and everything. But
21:0121 minutes, 1 secondlet's just get through the theory part first and we'll see what it looks like.
21:0621 minutes, 6 secondsThen comes structured versus unstructured logs. We usually log in two
21:1421 minutes, 14 secondsdifferent kinds of ways. The first kind is console logs. When you are in your development environment, when you are
21:2121 minutes, 21 secondsrunning your back end in your local, then we want to log whatever logs that we are recording throughout our
21:2921 minutes, 29 secondsapplication running. We want to log those in our console. Wherever you are running in your VS code console, in your terminal, whatever console, we want to
21:3821 minutes, 38 secondslog them. And we want to log them in a readable way in a more attractive way because it's easier to understand. It's
21:4621 minutes, 46 secondseasier to spot issues and it's easier to fix them. So during development we want to keep the logs readable. We want to keep the logs attractive with colors and
21:5521 minutes, 55 secondsall. And we want to make it human readable in the sense it should be plain text. The same way structural logging.
Chapter 9: Implementing monitoring in Go
22:0222 minutes, 2 secondsStructural logging basically means JSON is the most popular format for structural logging. Instead of printing human readable text what we do we print
22:1122 minutes, 11 secondsthe error in JSON format and it will have all the parameters that what is the status of the error what is the message
22:1822 minutes, 18 secondsof the error and all these things but if we do this in development environment uh it's hard to read and it's easy to miss
22:2722 minutes, 27 secondsissues miss errors in our system that's why we use JSON logging or structured logging in our production systems
22:3522 minutes, 35 secondsbecause in our production system. All these logs are either depending on your
22:4222 minutes, 42 secondsconfiguration are either getting parsed through some kind of log management application. Let's say we have ELK stack
22:5022 minutes, 50 secondsor if you are using the open-source tools like Loki, Promptale, Graphana, the whole graphana stack. All these logs
22:5822 minutes, 58 secondsare getting parsed. If they are in text format, then all these tools they'll have a hard time parsing it and they'll face a lot of errors. which is not
23:0623 minutes, 6 secondsefficient enough to parse a line of text and extract valuable parameters like the user ID, the request ID and things like
23:1423 minutes, 14 secondsthat. That's why in production system we log in JSON format so that it's easy to parse and it's easy to extract all the
23:2223 minutes, 22 secondsvaluable information. That's all about structured and unstructured logging. In development we use unstructured logging to make it userfriendly to make it easy
23:3023 minutes, 30 secondsto spot errors in development environment. In production, we log in JSON format so that it's easier for our
23:3823 minutes, 38 secondstools, the log management tools to parse our logs and give us the valuable insights. Since we are mostly talking about practices, I think it is better to
23:4723 minutes, 47 secondsto show how they actually work instead of just talking in theory. Even though that's the whole point of this series,
23:5423 minutes, 54 secondswe'll make an exception for this video so that we have an easier understanding about this all complicated logging,
24:0124 minutes, 1 secondmonitoring and observability. This is the code of a to-do application and the back end is written in Go and this
24:0924 minutes, 9 secondsapplication tries to follow all the practices the logging monitoring and observability and we are using a tool
24:1624 minutes, 16 secondscalled New Relic. If we look up new relic, this is a complete solution for logging, monitoring and observability
24:2524 minutes, 25 secondsneeds of different different systems. We also have tools called graphana which is actually the front end part the
24:3324 minutes, 33 secondsdashboard part and the back end is usually dealt with Prometheus which actually builds all these metrics and
24:4024 minutes, 40 secondsall. These are the tools that's used in most of the enterprises. the graphana stack that we like to call with
24:4924 minutes, 49 secondsPrometheus, Graphfana, Promptale and Jagger for traces. But if you want a
24:5624 minutes, 56 secondssimple integration, a simple workflow, then something like New Relic makes more sense. If you don't have the team size,
25:0425 minutes, 4 secondsif you don't have the resources to maintain all these different open-source tools, then you can definitely go for something like New Relic. And that's
25:1225 minutes, 12 secondsexactly what I have done in for this application. Configuring all these logging, monitoring and observability is pretty complicated. If you don't have
25:2125 minutes, 21 secondsthe experience, if you don't have the time for it, then going with a proprietary solution makes more sense.
25:2825 minutes, 28 secondsSo with that context, let me show how we have implemented logging monitoring and observability in this system. How they actually work and with this we'll
25:3725 minutes, 37 secondsunderstand how different different parts of logging monitoring and observability work. So the first part if we see so
25:4525 minutes, 45 secondsanother thing is uh please don't try to understand the code don't try to uh memorize the code and don't get
25:5225 minutes, 52 secondsoverwhelmed the whole point of this video is just to show how the operations work how the practices work in the logging monitoring and observability
26:0026 minutestopic not the code but we are just using the code. This is the file which creates a new logger before our application
26:0926 minutes, 9 secondsstarts and it has a couple of configurations. The first thing that I want to show because we just talked
26:1626 minutes, 16 secondsabout is different different levels of logging. We have a function called get log level which basically checks if we
26:2326 minutes, 23 secondsare in development mode which means that we are running in our local or if we are in production mode which means that we
26:3126 minutes, 31 secondshave deployed our application it's running in our infrastructure depending on that it either returns an info level
26:3826 minutes, 38 secondsor a debug level because in local we want more logs for debugging purpose and in production we want just the
26:4626 minutes, 46 secondsinformation related logs And using this function we can filter out we can configure that. The second thing is the structured versus unstructured logging
26:5526 minutes, 55 secondsthing. By default we have set the logging format as console because it is a development environment. But let's say
27:0427 minutes, 4 secondswe change it to JSON. And here instead of local we make it to now if we start
27:1127 minutes, 11 secondsthe server task. As you can see that we are getting all the logs in JSON format and it's great for production environments but it's not very readable.
27:2227 minutes, 22 secondsIf we go ahead and change it back to the development setup from env. This is what
27:2927 minutes, 29 secondsthe development blogs look like as this is definitely more readable in our local environment. We can clearly see that the
27:3727 minutes, 37 secondsfirst log is about connecting to database. The second one started the background job server and the third one
27:4327 minutes, 43 secondsis starting the server right as compared to the earlier uh JSON format which is not very easy to understand but it's
27:5127 minutes, 51 secondsdefinitely easy to parse for other tools. Now the second thing that we talked about was monitoring and for that
27:5927 minutes, 59 secondsto work what we have done if we go to the router we have set up this middleware called uh Newelic middleware.
28:0728 minutes, 7 secondsIf we go inside that is basically initializing a new middleware with wrapping our whole app. What happens
Chapter 10: Instrumenting code for traces
28:1528 minutes, 15 secondsexactly with this middleware is if we look at the source code every time a new request comes it does something the it
28:2328 minutes, 23 secondsinstruments the whole request. Now if you are talking about observability two terms you'll hear very frequently. One
28:3228 minutes, 32 secondsis instrumentation. The second one is open telemetry. Instrumentation is basically the practice of actually
28:3928 minutes, 39 secondsmeasuring different different attributes of your function which is closely related to when we call a system observable. The second thing is open telemetry. Open telemetry is a standard.
28:5128 minutes, 51 secondsIt is a recent addition and it provides a whole ecosystem of tools and SDKs and
28:5928 minutes, 59 secondsbest practices and resources so that you can properly instrument your application. It does not matter what
29:0629 minutes, 6 secondslanguage that you're using whether it is NodeJS or Golang, Python does not matter. The community has built enough
29:1429 minutes, 14 secondsAPIs, SDKs and tools for all the languages, all the major languages and it is an open standard even though we
29:2229 minutes, 22 secondsare using a proprietary tool like uh New Relic. We can definitely integrate an open telemetry collector so that we can
29:3029 minutes, 30 secondshave more control about how we are instrumenting our requests, how we are instrumenting our components. That is a
29:3629 minutes, 36 secondsside note. If we take a look at one function which is called create to-do.
29:4329 minutes, 43 secondsIt is a service which creates a new to-do. And if you try to track down what exactly are we doing with the whole
29:5129 minutes, 51 secondslogging monitoring and observability workflow in the first statement after the function starts executing we are
29:5929 minutes, 59 secondstaking out the transaction which we have put inside a context. We have a middleware which is called enhanced
30:0830 minutes, 8 secondstracing. And when this middleware is first triggered during the life cycle of
30:1630 minutes, 16 secondsa request, this is the first point of contact. Here we create a new transaction using we create a new transaction using the new relic method
30:2630 minutes, 26 secondsand we add some of the parameters like the service name which we take from our configuration. Then the environment
30:3330 minutes, 33 secondswhether it is local or production the IP address and the user agent the request ID we fetch the request ID and the user
30:4130 minutes, 41 secondsID the user email tenant ID etc. All the information that we need during our
30:4830 minutes, 48 secondslogs, our traces, we add it inside this transaction and then what we do, we add this particular transaction into our
30:5630 minutes, 56 secondscontext. So that when the request reaches the service method which is this method, we already have a transaction which we have saved inside our context.
31:0731 minutes, 7 secondsWe can use that transaction to proceed further. What happens with this workflow is a single request will have a trace
31:1631 minutes, 16 secondswhich will start from that middleware where we are creating the transaction then it will reach the validation layer then it will reach the service layer and
31:2431 minutes, 24 secondsall of this will be a single instance of a trace and that's how we'll be able to debug our issues. So in the first
31:3331 minutes, 33 secondsstatement we try to take out the transaction from our context and this statement basically means that when this function returns we want to end this
31:4131 minutes, 41 secondstransaction for this particular segment which is the to-do create service. Then since we service layer we want to add
31:4831 minutes, 48 secondstwo more attributes to this particular transaction. The user ID and the title of the to-do that the user has requested
31:5731 minutes, 57 secondsfor. Then comes our login. As we have discussed before, we want to log every single important event in our
32:0432 minutes, 4 secondsapplication. That's why at this point we are logging that we are performing an operation which is called create to-do.
32:1232 minutes, 12 secondsThis is the title of that to-do and we want to log this particular event. Same way if a priority is passed in the
32:2032 minutes, 20 secondspayload, the request payload that the user has sent, we are adding this attribute also to that transaction. It
32:2832 minutes, 28 secondsis available in the trace and we are also logging that. Then we are logging a message which is of info level that we
32:3532 minutes, 35 secondsare initiating the process of creating a new to-do and here we are doing some kind of validation with the children and
32:4232 minutes, 42 secondsparent relation. Same way here at this point we execute the database operation which creates the to-do and if we face
32:5032 minutes, 50 secondsany kind of error at this point we are logging that error again with the level of error we are adding this error to our
32:5932 minutes, 59 secondstrace using this particular transaction and we are also adding the attribute that this operation create so that we
33:0633 minutes, 6 secondscan know that for this operation the result is an error but if it is successful ful then we are adding that
33:1533 minutes, 15 secondsthe operation is create and we have created a to-do with this particular ID.
33:2033 minutes, 20 secondsWe are also adding a log with the level debug. We are printing logs with the
33:2733 minutes, 27 secondsdebug level that a to-do was created successfully with this particular ID.
33:3233 minutes, 32 secondsThis will not be visible in our production systems or our production log. And finally we are logging another
33:4133 minutes, 41 secondsimportant event which is a business event log for the operation to-do is created and all the associated metadata
33:5033 minutes, 50 secondswith it. The ID of the to-do with the title, the category ID and the priority.
33:5533 minutes, 55 secondsAnd this is how a workflow looks like with all the logging and observability.
34:0034 minutesAnd we'll see the monitoring part just a bit in our New Relic dashboard. So going back let me change it back to JSON so
Chapter 11: Reviewing data in New Relic
34:0934 minutes, 9 secondsthat these logs are visible in our New Relic dashboard and I have made the log
34:1634 minutes, 16 secondsas JSON and change the value to production for the server. Uh this is the dashboard of New Relic and if we
34:2634 minutes, 26 secondsclick on our application these are some of the data error rates that transaction
34:3334 minutes, 33 secondstime etc etc. Since there was no activity in the last 30 minutes, there was no data to display here. But let's
34:4134 minutes, 41 secondstrigger some requests here. Say for get all to-dos. This is the open API interface where we can test our APIs.
34:5034 minutes, 50 secondsAnd if we let if we fire this API a couple of times since we have not provided any token, we are getting an
34:5834 minutes, 58 secondserror of unauthorized. But we want to check if this error gets logged in our dashboard. trigger this a couple of
35:0535 minutes, 5 secondstimes. Then going back, go to errors in our dashboard. Let's do a refresh here
35:1235 minutes, 12 secondsand going to the HTTP error type. Now here we can see that uh we have got a
35:1935 minutes, 19 secondscouple of unauthorized errors and these are the related logs as we have discussed before in our whole logging,
35:2635 minutes, 26 secondsmonitoring and observability setup. All these things work together so that we have a complete understanding of our
35:3335 minutes, 33 secondssystem so that we can debug better. So coming from our metrics, these things are called metrics. If we go here, if we
35:4135 minutes, 41 secondsgo to the summary part, these are called the metrics. What is the average transaction time, the throughput, the
35:4935 minutes, 49 secondserrors, these are the metrics, actual numbers that we can see so that we can quantify the state of our system. And
35:5735 minutes, 57 secondsfrom the metrics, let's say from error, it's around 80% average. From the errors, we can find the logs. And if we
36:0536 minutes, 5 secondsclick on this log, the unauthorized part, we can see all the information that was associated with this log. This
36:1336 minutes, 13 secondsis the name of our application. There's the environment that was running on.
36:1836 minutes, 18 secondsThis is the error code who is unauthorized, the host name, the IP, the level of the error, the message, what is
36:2636 minutes, 26 secondsthe method, the get method, what is the API route that we are trying to fetch, which is the /todos part and the span
36:3536 minutes, 35 secondsID, the timestamp and everything related to this log. This part is called a log. And this is also connected to a trace.
36:4436 minutes, 44 secondsAs I said, we have three pillars. One is logging, second is metrics and the third one is traces. Now if we click on this,
36:5336 minutes, 53 secondsthis is the whole trace that we can look more into and get more information from here. Similarly, if we want to take a
37:0137 minutes, 1 secondlook at our transactions in transactions, we have in code uh at this part we are talking about transaction and we are adding more attributes.
37:1037 minutes, 10 secondstransaction and the whole path of the transaction that was getting tracked here and we can track and we can see the results of all those transaction from
37:1937 minutes, 19 secondsthis dashboard. So if we click on this /todos we can get all these different data for this particular transaction
37:2837 minutes, 28 secondsdifferent error rate the different response time and all these different data. Similarly, if we click on the go
37:3537 minutes, 35 secondsruntime, we can get more information about the system where our application backend application is actually running.
37:4337 minutes, 43 secondsThis is the garbage collection time, the memory uses which is just 3 MB, the throughput and the average response time
37:5137 minutes, 51 secondsand all these different things. So, this is what I wanted to show in this video.
37:5737 minutes, 57 secondsThe whole discussion about logging, monitoring and observability. This is just a practice and we implement these
38:0538 minutes, 5 secondspractices in a spectrum. We cannot say that a system is completely observable.
38:1038 minutes, 10 secondsIt is logging and monitoring the 100% of the parameters. But we implement this in a spectrum and we have different
38:1838 minutes, 18 secondsdifferent tools to record and measure them. If we are going with the open source route, we have Graphana, we have
38:2638 minutes, 26 secondsLoki, we have Prometheus, Jagger for the traces. And if we are going with a proprietary software so that our whole
38:3438 minutes, 34 secondssetup is a little more simplified then we have services like Newelic data dog etc etc. And using these services
38:4238 minutes, 42 secondswhether it is opensource or it is proprietary we can get all these different information about the state of our service the state of our application
38:5138 minutes, 51 secondsthe state of our infrastructure different interaction of different different components and everything we can imagine. Of course, we have to
38:5938 minutes, 59 secondsactually implement that as we saw in our code to have that result in the first place. But assuming that we have done
39:0739 minutes, 7 secondseverything from our part in the code side, we'll have a complete understanding, a complete dashboard view in whatever software that we are using,
39:1539 minutes, 15 secondsit does not matter. But this whole workflow of logging, monitoring and observability is a collective effort.
39:2239 minutes, 22 secondsYou as a developer have to do it on code level and the infrastructure people the devops people they also have to have the
39:3139 minutes, 31 secondscorrect setup so that they can collect they can monitor all these metrics and they can collect all these logs and traces. So that's all there is to talk
39:4039 minutes, 40 secondsabout logging monitoring and observability. There is not particularly skill that you have to learn but you have to keep in mind that this is a very
39:4839 minutes, 48 secondsimportant part of any production

Sync to video time
```
