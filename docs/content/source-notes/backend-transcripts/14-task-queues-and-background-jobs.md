# Video 14 — Task queues and background jobs

- Creator: Sriniously.
- Playlist entry/source label: 14 / 14 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 55:47 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `63a68890-113f-4593-9c62-43f2caec8d70`), including 6 chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: Introduction to background jobs
0:000 secondsIn this video, we are going to talk about background jobs or background tasks. If you are a back-end developer,
0:099 secondsunderstanding background jobs is very important so that you can build scalable and responsive applications or
0:1717 secondsresponsive backends. So what exactly is a background task and why should you really care? So a background task is
0:2525 secondsbasically any piece of code that runs outside of the request response life
0:3232 secondscycle, right? This is our request, this is our response and this is our client.
0:3939 secondsThis is our server, right? any piece of code or any logic, any workflow which runs outside of this whole interaction,
0:4848 secondsthis whole client server interaction or the request response life cycle that we call as background job or a background
0:5757 secondstask. Which means that whatever that you are doing here outside of the request response life cycle, this does not need
1:071 minute, 7 secondsto happen immediately, right? This is not a missionritical task that needs to
1:141 minute, 14 secondsbe responded immediately after calling it. This is not synchronous and that is the reason we can offload it to a
1:211 minute, 21 secondsseparate process and finish however we have programmed it to finish. Right?
1:271 minute, 27 secondsHowever we have programmed it to respond to whatever client or to whatever separate process. Why exactly do we need them? Right? So let's take an example.
1:391 minute, 39 secondsLet's say you have an user and you have a platform some kind of SAS platform.
1:441 minute, 44 secondsThe user comes to your platform and they sign up. They sign up to your platform which means they type their email, they
1:511 minute, 51 secondstype their name, they type their password etc. and they make a request and that request is made by your front
2:002 minutesend whichever UI is represented to the user and your front end makes a request or an API call to your server to your
2:092 minutes, 9 secondsback end and your server does whatever processing whatever validation etc it needs to do for the email for the
2:182 minutes, 18 secondspassword for the length of the password for the complexity of the password etc and after that is successful. What it
2:252 minutes, 25 secondsneeds to do? It needs to send an email to that user to this user. So that if
2:332 minutes, 33 secondsyou have ever signed up to different platforms, you must have noticed this workflow that whenever you sign up to their platform, you give them your
2:422 minutes, 42 secondsemail, you give them a password and they send a verification email to your
2:492 minutes, 49 secondsprovided email so that they can verify that whatever email that you have provided that actually belongs to you
2:572 minutes, 57 secondsand you're not providing any random email that you don't actually own, right? That is one of the ways to verify
3:053 minutes, 5 secondsthat you own the email. What they do, they send a verification email which contains either a link which you can
3:133 minutes, 13 secondsclick on and that redirects you to the front end and it asks you to provide a new password etc etc or it can also
3:223 minutes, 22 secondsprovide you a code right a sixdigit code or 8digit code that you need to type
3:303 minutes, 30 secondsinto the front-end interface right some kind of one-time password so this is how the workflow
3:373 minutes, 37 secondslooks like and when you sign up to a new platform. Now the point to focus here is the user comes to your platform they
3:443 minutes, 44 secondstype their email they type their name the username whatever and they click on sign up and your front end makes a request an API call to your back end and
3:533 minutes, 53 secondsyour back end does whatever the initial processing it needs to do and then it sends an email to the user. Now this is
4:014 minutes, 1 secondthe task that we want to focus here the sending the email to the user and this
4:074 minutes, 7 secondsis one of the examples of a workflow or a task that we usually offload to
4:144 minutes, 14 secondsbackground processes and the reason being when you want to send an email to user what actually happens is you are
4:244 minutes, 24 secondssubscribed or you are using some third-party application right? Some third party platform to send your email,
4:334 minutes, 33 secondssome email provider, right? It can be a provider, some modern providers like resend, bravo. There are a lot of email
4:414 minutes, 41 secondsproviders that we use and how it actually works is you construct whatever
4:494 minutes, 49 secondsthe content of your email is. Uh let's say you have an HTML template that you
4:564 minutes, 56 secondswant to send to the user and you fill the template with whatever code or whatever link that you want to send to
5:035 minutes, 3 secondsactually verify the email and you take that HTML template and you provide what is the email address that you want to
5:125 minutes, 12 secondssend to. This is the email address of the user and you provide the subject you provide
5:195 minutes, 19 secondswhich email that you want to send from etc etc right whatever the default parameters is for sending an email
5:265 minutes, 26 secondsthrough an email provider to an SMTP provider and you make an API call to a different service your back end makes an
5:355 minutes, 35 secondsanother API call to the server of whatever email provider that you're using recent mail gun etc etc Now that
5:435 minutes, 43 secondsserver processes your email. It checks whatever it needs to check whether you own this email, whether you have the correct API key, etc., etc. And if
5:525 minutes, 52 secondseverything is successful, it sends the email. However, that server has configured to send emails and it sends
6:006 minutesthe response back to your server that whether the email sending was successful or not or whether it was a failure or
6:076 minutes, 7 secondsnot, etc., etc. Now the reason we want to offload this to a background task offloading this particular interaction
6:166 minutes, 16 secondsyou your back end calling another back end or another server for sending the email is because this server may not be
6:246 minutes, 24 secondsas responsive as our own server right because we don't have control over other
6:316 minutes, 31 secondsservers and for some reason for some kind of traffic spike or some kind of service downtime etc. There can be a lot
6:406 minutes, 40 secondsof reasons. So for some reason let's say this service is down and assuming we were not doing this whole email sending
6:496 minutes, 49 secondsworkflow in a background job. We were doing it synchronously. What happens?
6:536 minutes, 53 secondsYour server server does all the processing. It makes the database calls.
6:586 minutes, 58 secondsIt stores the initial data of the user in the database and it creates a verification code etc etc and it calls
7:067 minutes, 6 secondsthis API and this API call fails. So there can be multiple parts here. One is
7:157 minutes, 15 secondsif you are not properly handling the error of this API failing and because of
7:237 minutes, 23 secondsthat what happens this API call this whole the user signing up this API call
7:307 minutes, 30 secondsthis also fails if you don't have proper error handling for this API right the email sending it this API and that gives
7:387 minutes, 38 secondsa very bad user experience if your signup API fails itself now the second thing is let's say you have proper error
7:467 minutes, 46 secondshandling in place and if you do have that then only this interaction fails right the signup API itself works
7:567 minutes, 56 secondsproperly but this interaction fails and even in that case the signup is successful and in the front end you are
8:048 minutes, 4 secondsshowing that we have sent you a verification email and you can use that to verify your account right but Since
8:148 minutes, 14 secondsthis never actually succeeded and you told the user that we have already sent the email. So that again gives a very
8:238 minutes, 23 secondsbad user experience. Now what they have to do they have to come again to the platform and they have to if you have the functionality. they can click on
8:318 minutes, 31 secondsresend email and again if the recend email resend email now that is a different API call and by then if the
8:408 minutes, 40 secondsservice is up then all good you can resend the email and they can verify the account and if the service is still down
8:488 minutes, 48 secondsthen again this part of the API is failed and you show the user that we have sent you an email again right and
8:578 minutes, 57 secondsetc etc you can imagine how that experience goes So that's how it works in a synchronous
9:059 minutes, 5 secondsworkflow when you do all the processing in the same process that your API is working in in the same request response
9:139 minutes, 13 secondslife cycle. Now imagining let's say let's go to a different diagram we have a user they come to your front-end
Chapter 2: How background tasks work
9:219 minutes, 21 secondsplatform they type their name type their email and your front end platform makes that request to your server right now
9:299 minutes, 29 secondsthe server does the all the initial processing then what it does at last after doing all the processing etc
9:379 minutes, 37 secondsgenerating the verification code constructing the email instead of sending the email or instead of calling the API
9:459 minutes, 45 secondsof the email provider to send the email in the same method in the same function in the same request in the same request
9:529 minutes, 52 secondsresponse life cycle. What it does, it takes all the content, all the information that we need to send the
9:599 minutes, 59 secondsemail and it packages that into some format. Let's say a JSON format like it
10:0610 minutes, 6 secondsserializes it into a JSON format. All the information that we need to send the email and it injects it into some kind
10:1510 minutes, 15 secondsof Q, right? Some kind of Q. We have a lot of tasks here or maybe the queue is empty at this point. does not matter but
10:2410 minutes, 24 secondsit pushes this task into a queue and what it does after it pushes the task
10:3210 minutes, 32 secondsinto the queue the API call does not happen at that point it just says that this is a new task this is a new
10:3910 minutes, 39 secondsfunction call that we need to trigger or that we need to execute at some point at
10:4710 minutes, 47 secondssomewhere we don't know that yet right and it pushes that into the cube And after that it returns and by return we
10:5510 minutes, 55 secondsmean returns some kind of success status code either 20 0 or 201 depending on whatever semantics that you're using and
11:0311 minutes, 3 secondsbecause of this workflow what happens the user signs up and your front end makes the API call and they immediately see that screen
11:1211 minutes, 12 secondsthat we have sent a verification email to your provided email. So you can use the link in that email to verify your
11:2011 minutes, 20 secondsaccount and that takes care of creating the task part. Coming to a different side of this execution. Let's say here
11:2811 minutes, 28 secondsafter we created the task and pushed it into the queue. Now what happens on this
11:3511 minutes, 35 secondsside of the task Q is there are consumers or depending on which framework or which language that you're
11:4211 minutes, 42 secondsusing there are consumers or there are workers etc. What they do they take out
11:4911 minutes, 49 secondsthis particular task from this queue and depending on the configuration and there can be a lot of different types of
11:5711 minutes, 57 secondsconfiguration and depending on what kind of scale that you're executing if you have different different types of nodes different nodes for producers different
12:0512 minutes, 5 secondsnodes for consumers but we are talking in a very high level overview to understand how the workflow exactly
12:1212 minutes, 12 secondsworks what they do they take out this task from the queue some kind of consumer. And when I say consumer, what
12:2012 minutes, 20 secondswe mean is a program that runs in a different process from our main process from our main backend application.
12:3012 minutes, 30 secondsRight? this different process it picks up this particular task and since we had serialized the all the information in
12:3912 minutes, 39 secondsthe task into some kind of format let's say JSON format here it des serializes into whatever the native language format
12:4612 minutes, 46 secondsis let's say if it's Python it des serializes into a dictionary if it's JavaScript it des serializes into an
12:5412 minutes, 54 secondsobject if it's go it des serializes into a strct right you get the idea des serializ it and it has now a native
13:0313 minutes, 3 secondsformat for all that data that it needs to perform that kind of task. Now there can be different different configs here.
13:1113 minutes, 11 secondsLet's say you have pushed the email into the email sending queue, right? There can be a different queue for sending
13:1913 minutes, 19 secondsnotifications, for sending inapp notifications or for sending push notifications to mobiles. Right? Now
13:2613 minutes, 26 secondsdifferent types of consumers pick up different tasks from different cues right those all can be configurable
13:3413 minutes, 34 secondsdepending on what library or what framework that you're using. Now since it is a email sending queue our email
13:4113 minutes, 41 secondsconsumer or email worker picked up this task and it was in JSON format it des serializes serialized into a native
13:4913 minutes, 49 secondsformat and now it has all the information that it needs to perform the task. Now what happens it has all the
13:5613 minutes, 56 secondsinformation and beforehand what we do in that consumer side we configure from
14:0314 minutes, 3 secondswhich queue we want to pick up the task from and we also configure what kind of data that we are expecting to receive
14:1114 minutes, 11 secondsfrom the task right and that falls under the d serialization layer of the consumer then what happens we also
14:1914 minutes, 19 secondsregister a method or a handler which is the code that actually runs when we
14:2614 minutes, 26 secondsprovide it the data that it needs to use for running, right? Which is basically
14:3314 minutes, 33 secondsthe same workflow or the same function that we're running synchronously when we
14:3914 minutes, 39 secondsdid not have a background job, right? B which basically means here at this point what we do we take all the information
14:4814 minutes, 48 secondsthat we need for sending the email which is the HTML template the sender email
14:5514 minutes, 55 secondsthe receiver email the subject etc and the user ID the user information for adding the user first name for adding
15:0415 minutes, 4 secondsthe user's email etc etc now it has all the data it needs to send the email now what it happens It calls the API for
15:1315 minutes, 13 secondssending the email from different different email providers depending on which email provider that you are using.
15:2015 minutes, 20 secondsIt can be recent, it can be mail gun, it can be bravo. Right now this consumer
15:2615 minutes, 26 secondsthis finally calls the API which sends the user the email. Now usually what
15:3415 minutes, 34 secondshappens this all this processing it happens between a few seconds or even milliseconds if there are not a lot of
15:4215 minutes, 42 secondstasks in the queue. So latency is not a problem when you are trying to send an
15:5015 minutes, 50 secondsemail right because the expiry of let's say verification emails are usually 15
15:5715 minutes, 57 secondsminutes or 20 minutes and since our email will be delivered in milliseconds or max to max under 5 to 10 seconds if
16:0516 minutes, 5 secondsyou have a lot of traffic and you have a lot of tasks in your queue right what happens this consumer causes pay and
16:1416 minutes, 14 secondsthis service sends the email and the user receives the email and they can now verify their account. And in a different
16:2116 minutes, 21 secondsscenario, what happens since we assumed in the previous example that if this service was down and our email sending
16:3116 minutes, 31 secondsthis API call fails, right? this API call fails. What happens now is since this API failed, this consumer process,
16:4116 minutes, 41 secondsthis consumer function that the handler that we registered with the consumer, this also fails, which means our task,
16:4816 minutes, 48 secondsthis particular task has failed. At this point, if we were processing synchronously, our the request response
16:5716 minutes, 57 secondslife cycle breaks and we return some kind of code. Since it's an server error, we return a 500 internal server
17:0517 minutes, 5 secondserror. Now that it's happening in the background, what happens if a task fails and depending on what framework that
17:1217 minutes, 12 secondsyou're using? If you're using Python, you have something like celery. If you're using NodeJS, you have something like Bullmq. In Go, you have something
17:2217 minutes, 22 secondslike async Q. Right? Depending on what library or what framework that you're using for all this background task
17:2917 minutes, 29 secondsprocessing, background task execution, when a task fails, it is again injected into the queue for retrying. And for
17:3817 minutes, 38 secondsretries, we have different different algorithms. One of the popular algorithm is exponential back off which basically
17:4617 minutes, 46 secondsmeans after a task fails, it will try after let's say 1 minute, it'll retry that task. If it again fails, it will
17:5417 minutes, 54 secondstry after 2 minutes. It will increase the time. It will increase the whole
18:0118 minutes, 1 secondtime every time the task fails. And of course, we have a maximum amount of retries that we have configured
18:0818 minutes, 8 secondsbeforehand. Let's say five times. So after it fails the second time, we'll try after 4 minutes. After it fails the third time, we'll try after 8 minutes.
18:1718 minutes, 17 secondsAnd usually if you're using an email provider, a big email provider like recent or mail gun, the services don't
18:2518 minutes, 25 secondsgo down or your APIs don't fail for like 4 minutes, 8 minutes straight. Usually
18:3218 minutes, 32 secondsthe downtime will be in seconds or milliseconds. So for those cases, it
18:3918 minutes, 39 secondsmight fail let's say once or max twice, but the third time it'll most likely
18:4618 minutes, 46 secondssucceed. the service, the external service will be back up again and your email sending will be successful and the
18:5318 minutes, 53 secondsuser will receive the email. And since we offloaded this whole email sending workflow to a background task even if
19:0219 minutes, 2 secondsthe external service was down, we were able to send the email successfully with all this retrying mechanism etc. And
19:1119 minutes, 11 secondsthat is another advantage of using background task processing because of this very convenient functionalities
19:1919 minutes, 19 secondslike retrying mechanisms and failure detection etc etc. So now we have a very general idea about how background task processing works and why do we use them?
Chapter 3: Technical architecture
19:3219 minutes, 32 secondsWhat are the advantages? One of the advantage is the faster processing time, the responsiveness of our backend
19:4019 minutes, 40 secondsapplication so that we don't block our actual API call because of some external service or because of some heavy
19:4719 minutes, 47 secondsprocessing. And second is we have retrying mechanisms for tasks which are prone to failing. Now to summarize
19:5419 minutes, 54 secondsbackground tasks allow you to offload time consuming and non-critical operations and because of that your
20:0320 minutes, 3 secondsbackend application your actual backend API calls they are responsive they prevent timeouts because of dependency
20:1120 minutes, 11 secondson external services and it significantly improves your overall user experience. Now what are some major
20:2020 minutes, 20 secondsexamples or what are some major kind of tasks that we usually in a typical SAS applications offload to background. One which we already saw is sending emails.
20:3320 minutes, 33 secondsSending emails since it depends on an external service we offloaded to a background task which we already
20:4020 minutes, 40 secondsdiscussed the whole workflow of. The second is processing images or videos.
20:4720 minutes, 47 secondsSo if you have a workflow where the user uploads an image and what you have to do
20:5420 minutes, 54 secondsis you have to take that image and you have to resize it or you have to resize it into different different format so
21:0221 minutes, 2 secondsthat the image can be optimized for delivery depending on the network conditions of the user or the device of
21:0921 minutes, 9 secondsthe user. Since in mobile smartphones we usually need smaller size images and in
21:1721 minutes, 17 secondsdesktop applications in big size 2 XL XL etc. we need big images for all these kinds of tasks processing images or
21:2521 minutes, 25 secondsprocessing videos can be offloaded to background. Third we have generating
21:3221 minutes, 32 secondsgenerating reports. So if you are running some kind of enterprise application, enterprise SAS application, let's say take an example of a project
21:4121 minutes, 41 secondsmanagement application. So you have to send weekly reports or daily reports or monthly reports depending on your
21:4921 minutes, 49 secondsconfiguration of the user. represent reports which are basically PDF files, emails of all the stats, all the process
21:5921 minutes, 59 secondstask, all the completed task, all the pending task, all the pendings task in a sprint etc etc. In a typical project management application, you have to
22:0722 minutes, 7 secondsconstruct a email with all the content directly in the HTML format or in a PDF format. You have to generate that report
22:1522 minutes, 15 secondsin the PDF format and you have to send the email daily at midnight at 12:00 weekly on Sunday at 12:00 etc. Right?
22:2422 minutes, 24 secondsFor these kinds of tasks also we offload them to backgrounds using chron jobs.
22:3022 minutes, 30 secondsRight? And if you're using a framework or a library like salary bulmq they also have features for scheduled task so that
22:3922 minutes, 39 secondsyou can configure a particular date a particular time and those task will be executed again and again on those
22:4822 minutes, 48 secondsparticular intervals. Those features are provided by different different libraries or again sending push notifications. Push notification
22:5622 minutes, 56 secondsbasically means all the notification that you receive in your smartphone right on your notification bar from
23:0423 minutes, 4 secondsdifferent apps. If you have apps like Swiggy, Zumato, you receive these notifications to order food or your
23:1323 minutes, 13 secondsdelivery guy has reached a restaurant etc etc. Right? These are called push notifications that your user receive in the smartphone directly in the
23:2023 minutes, 20 secondsnotification panel instead of inside the app. And usually how it works is you
23:2723 minutes, 27 secondshave a back end. Let's say the Zumato or Swiggy, they have the back end. Whenever you install the app in your phone, let's
23:3523 minutes, 35 secondssay you install the Swiggy app in your phone, your device is registered under this push notification service. And
23:4323 minutes, 43 secondsusually it is provided by your operating system. So Google has their own push notification service and Apple has their own push notification service etc etc.
23:5523 minutes, 55 secondsNow what happens your back end has to store this devices some kind of code in their database and whenever they want to
24:0324 minutes, 3 secondssend a particular notification to a particular device. They have to make a service call to Google or Apple
24:1124 minutes, 11 secondsdepending on which operating system their user is using. And these external services like Google and Apple, they actually send the notification to you.
24:2024 minutes, 20 secondsNot the back end cannot send the notification directly to your phone. It is done by your operating system, right?
24:2624 minutes, 26 secondsOperating system service. The back end actually stores the code of your device in the database and it uses that to send
24:3424 minutes, 34 secondsyou a notification. So since this workflow also involves making an API call making a service call to a
24:4124 minutes, 41 secondsdifferent service external service we also offload this to a background task.
24:4724 minutes, 47 secondsNow these are some of the major examples of when do we actually use background tasks in a typical backend application.
24:5524 minutes, 55 secondsNow let's get a little technical and understand what exactly is a task Q and
25:0325 minutes, 3 secondshow do they actually work. Now to go by definition, a task Q is just a system
25:1025 minutes, 10 secondsfor managing and distributing background jobs or tasks. And this is actually the
25:1925 minutes, 19 secondsmechanism, the behind thescenes technology that enables you to offload task to reliably hand off the work that
25:2825 minutes, 28 secondsyou want to do in the background to a separate process. Right? This is the core let's say engine that works behind
25:3525 minutes, 35 secondsthe scenes to enable this whole workflow. Now the core idea is you have a producer which is your application
25:4425 minutes, 44 secondscode. It can be NodeJS code or Python code or Golang code right depending on what language you're using what
25:5225 minutes, 52 secondsframework that you're using your application code which creates the task which creates the task and pushes that
26:0226 minutes, 2 secondsinto the queue the queue this is the task Q this is called the producer the responsibility of the producer the work
26:1126 minutes, 11 secondsof the producer is it will create the task And that creation process will have all the information the consumer the
26:2026 minutes, 20 secondsworker will need to process or execute the task. So the producer will take all that information and it will serialize
26:2726 minutes, 27 secondsit into a JSON format or any other kind of serializable any other kind of serializable format that your framework
26:3526 minutes, 35 secondsor the your library uses. It serializes that data it creates the task and it pushes that into the cube. That is all
26:4326 minutes, 43 secondsthe work of a producer. Then on the other side you have the consumer. You have the consumer which basically runs
26:5126 minutes, 51 secondsin a different process. It can be in the same backend application code or it can be a separate codebase also right? It
26:5826 minutes, 58 secondsruns in a different process and what it does it picks out those tasks and it actually runs them. it executes those
27:0727 minutes, 7 secondstasks depending on what is the execution code or what is the handler that you have registered for a particular task.
27:1627 minutes, 16 secondsThis is how the whole interaction works on a very high level. So this is like imagine a to-do list for your back end.
27:2327 minutes, 23 secondsYour application code adds the tasks into the to-do list and the workers or the consumers they pick them off one by
27:3127 minutes, 31 secondsone and they execute them. Right? a to-do list for your backend application.
27:3627 minutes, 36 secondsSo technically speaking on a high level the producer this part it creates a task and the task might contain information
27:4427 minutes, 44 secondslike the user ID or the user profile information like the name of the user the email of the user that we'll need
27:5127 minutes, 51 secondsfor processing that task. it'll have all the information and if it is an image processing task it will have the image
27:5927 minutes, 59 secondsor if it is a report sending task it will have all the data that it needs to send the report etc etc right and the
28:0628 minutes, 6 secondsproducer this process of pushing the task into the queue it is called nqing
28:1428 minutes, 14 secondsright if you are familiar with data structures and algorithms the process of pushing a new item into the queue it is
28:2228 minutes, 22 secondscalled and queuing the task which means adding a new item to the task. Now this
28:2828 minutes, 28 secondspart this is called a broker. The queue is also called a broker. Now this is responsible for storing these tasks
28:3728 minutes, 37 secondsuntil a worker is ready to process them which happens on the this side other side. So this is like a temporary
28:4428 minutes, 44 secondsholding area until consumers or workers can pick up these tasks and start processing. And this part the consumer
28:5228 minutes, 52 secondsor the worker this runs in a separate process or a separate thread. The technicalities can be different
29:0029 minutesdepending on what language what framework and what library that you're using but the core fundamentals remain the same. This consumer, it runs in a
29:0829 minutes, 8 secondsseparate process. And the way it picks these tasks is it constantly monitors the queue for new items, for new items
29:1729 minutes, 17 secondsbeing pushed into the queue. And when it sees a new task, when it finds a new task, it dqes it. The process of taking
29:2629 minutes, 26 secondsout an item from a queue, it's called DQing. And it dqes that task and it
29:3329 minutes, 33 secondsstarts executing it. So that is the highlevel technical overview of how a task Q actually works. Now going a
29:4329 minutes, 43 secondslittle more deep. When a task is NQed, a task this is called NQ and is called DQ.
29:5329 minutes, 53 secondsThis is also called the broker. Right?
29:5829 minutes, 58 secondsSo when a task is NQed, it is serializable. It is serialized into a JSON format. Right? This is an important
30:0630 minutes, 6 secondspart of ENQing a task. Now this underlying system this Q so far we've been talking in a very abstract way like
30:1330 minutes, 13 secondstask Q etc. Usually these are technologies. So speaking of examples,
30:2030 minutes, 20 secondsthis can be technologies like Rabbit MQ or Radius,
30:2730 minutes, 27 secondsPubSub, right? Radius has a very useful module called publisher and subscriber
30:3530 minutes, 35 secondsmodule which are usually used for implementing task use, right? Or it can
30:4230 minutes, 42 secondsbe SGS which is a managed queuing service from AWS. Right? If you are considering scaling your task management
30:5130 minutes, 51 secondsor task processing system to different nodes which are spread across the whole world then Amazon SQS is a good solution
31:0031 minuteswhich is managed service provided by AWS which are deployed in multiple regions
31:0731 minutes, 7 secondsso that you have a very scalable and a very responsible task processing system in place. So this queue this broker
31:1531 minutes, 15 secondswhich actually stores the task right this is usually managed by an underlying technology like rabbit MQ or radius
31:2431 minutes, 24 secondspubsub etc. So what happens is when the worker or when the consumer it completes
31:3131 minutes, 31 secondsthe task it sends an acknowledgement an acknowledgement back to the queue. This tells a Q that the task was successfully
31:4131 minutes, 41 secondsprocessed and it can be removed. But if it does not send an acknowledgement, the Q can decide depending on different
31:5031 minutes, 50 secondsparameters that whether the task was unresponsive in that case it will try a different retrying mechanism. If the
31:5831 minutes, 58 secondstask failed in that case it will try a different retrying mechanism. Right? All these frameworks like celery, bulmq,
32:0632 minutes, 6 secondsasyncq, all these very popular frameworks for task processing. They have all the features in place to manage all these different kinds of edge cases.
32:1532 minutes, 15 secondsIn this whole interaction, we also have a concept called visibility timeout which basically means that this is the
32:2432 minutes, 24 secondsperiod this whole workflow. This visibility timeout is the period when a task is considered in progress, right?
32:3232 minutes, 32 secondsby a consumer or by a worker. And if the worker or the consumer it does not
32:3932 minutes, 39 secondsacknowledge the task, it does not send the acknowledgement signal back to the queue within that timeout, right?
32:4732 minutes, 47 secondsWhatever timeout we have configured depending on a configuration. If it does not the worker, the consumer does not send an acknowledgement signal within
32:5532 minutes, 55 secondsthe timeout probably because it crashed or probably because the external service hung up. It can be a lot of reasons.
33:0133 minutes, 1 secondWhat the Q will do is the Q will make the task. It will take the task and it will make it available to other
33:1033 minutes, 10 secondsconsumers or other workers so that the task does not get lost in the whole interaction. And the reason being since
33:1833 minutes, 18 secondsthe way our task processing systems work is we the publisher pushes a task into the queue and consumers take out task
33:2733 minutes, 27 secondsfrom the queue. they process it and the cues remove the task from the queue.
33:3233 minutes, 32 secondsRight? And since the consumer already took out a particular task from the queue and it was not able to acknowledge the success or the failure of the task.
33:4533 minutes, 45 secondsWe don't want the task to get lost in the whole interaction. That's why we have this feature called visibility
33:5133 minutes, 51 secondstimeout. uh because of that the Q ensures that our task don't get lost and
33:5833 minutes, 58 secondswhen a consumer or when a worker is not able to send a particular acknowledgement signal it will make that
34:0534 minutes, 5 secondsparticular task available to other consumers or other workers so that they can start processing. So someone has to
34:1234 minutes, 12 secondssend an acknowledgement signal back to the queue to mark a particular task either as success or failure. Now let's
Chapter 4: Types of background tasks
34:2034 minutes, 20 secondstalk about different kinds of tasks that we usually encounter in a backend application. So the first example is
34:2934 minutes, 29 secondspretty simple that we have already seen one of task which means uh something happens in your in your request request
34:3734 minutes, 37 secondsresponse life cycle and you want to perform a single task which is like a trigger depending on a particular
34:4534 minutes, 45 secondsscenario we want to execute a particular function in background. So sending an email is a good example of one of task.
34:5334 minutes, 53 secondsA user registered. You want to send them a verification email. The verification was successful. You want to send them an welcome email. And someone wants to
35:0235 minutes, 2 secondsreset their password. You want to send them an email so that using that link they can reset their password. Let's say it's a social media application and
35:1135 minutes, 11 secondssomeone texted you and you want to send them send the user a notification. So that's again a one-off task, right? So
35:1835 minutes, 18 secondsthese are examples of one-off task which you will encounter more frequently as compared to other task. But other tasks also have their place. Then we have
35:2735 minutes, 27 secondsrecurring tasks. Recurring tasks are basically tasks which have to be executed periodically in specific
35:3635 minutes, 36 secondsintervals. And examples of that can be sending a particular report, sending daily reports or sending monthly reports
35:4535 minutes, 45 secondsor sending annual reports to your users for whatever the stats in that quarter, in that year or in that month or in that
35:5335 minutes, 53 secondsday etc. Recurring task also can contain cleanup or maintenance jobs. So let's say you have an authentication system in
36:0236 minutes, 2 secondsplace and for authenticating users you use stateful technologies and for implementing stateful authentication you
36:1136 minutes, 11 secondshave to store all the sessions of the user in your database in the sessions table and what happens as the user logs
36:1936 minutes, 19 secondsin logs out logs in logs out for a long time they have a lot of abandoned or a lot of orphan sessions which are not
36:2836 minutes, 28 secondsreally active but they're still in your database since you never actually deleted them. So you have a task or a
36:3636 minutes, 36 secondsrecurring task which executes let's say in every 3 months or in every 2 months or in every month end of the month or
36:4636 minutes, 46 secondsstarting of the month what it does it goes through all the orphan sessions all the sessions which are not active and it's been a long
36:5436 minutes, 54 secondstime. So you actually go and delete them from your database. so that you have some free storage. The orphan sessions
37:0337 minutes, 3 secondsare not taking unused space in your database. So those are some examples of recurring tasks. Then we also have chain
37:1137 minutes, 11 secondstasks. Chain task basically have parent child relationship between different different kinds of task. So let's say
37:2037 minutes, 20 secondsyou have an LMS platform. LMS means learning management system. So some of the popular LMS platforms are let's say
37:2937 minutes, 29 secondsUdemy etc. Right now let's imagine you have an LMS platform of your own and
37:3637 minutes, 36 secondswhat happens the user the instructor whoever is creating courses in that platform they can come into the platform
37:4537 minutes, 45 secondsand they can create a new course and for creating a new course what do they have to do? What they have to do is they have to upload videos. they have to upload
37:5437 minutes, 54 secondsvideos into the platform. Right? Now a typical workflow of uploading videos into an LMS platform might look like the
38:0338 minutes, 3 secondsuser comes they click on upload video and they select the video that they want to upload and they click enter and the
38:1038 minutes, 10 secondsvideo starts uploading and the technically how it works is the front end takes that video and it immediately
38:1838 minutes, 18 secondsthe back end immediately sends an acknowledgement so that the request is not blocked but the uploading process is
38:2638 minutes, 26 secondsin progress. address right it can be uploaded to S3 using a pre-signed URL right the implementation can be
38:3438 minutes, 34 secondsdifferent after the video is uploaded it number of tasks can be triggered the first task can be the video has to be
38:4238 minutes, 42 secondstaken and it has to be processed so that the video is available in different different resolutions depending on the
38:5038 minutes, 50 secondsnetwork condition of the user or the device of the user etc right the video has to be encoded to different formats
38:5838 minutes, 58 secondsto cater to a wide range of network conditions and a wide range of devices.
39:0339 minutes, 3 secondsSo that is your first task and after that video is processed and second task has to be triggered which depends on the
39:1239 minutes, 12 secondsfirst task which is the video has to be encoded first. Now the second task is the thumbnails for that video has to be
39:1939 minutes, 19 secondsgenerated right after the video is encoded to a particular format so that that video can be served efficiently
39:2739 minutes, 27 secondsfrom different different CDNs uh content delivery networks or whatever platforms that you're using. After the video is
39:3539 minutes, 35 secondsencoded then we have to trigger a different task so that the thumbnails for that video has to be generated.
39:4239 minutes, 42 secondsAfter the thumbnail has been generated, now we have to trigger another task which is those thumbnail images they
39:5039 minutes, 50 secondshave to be processed so that we have different different resolutions of the same thumbnail images for different
39:5839 minutes, 58 secondsnetwork conditions and for different devices. Now this thumbnail image processing task depends on thumbnail
40:0540 minutes, 5 secondsgeneration task. But at the same time after the video is encoded at the same time we started the thumbnail generation
40:1340 minutes, 13 secondstask we can parallelly start another task which is transcription generation right the audio transcription generation
40:2240 minutes, 22 secondsto show to the user when the video is playing the basically the subtitles. Now this task the audio transcription
40:3040 minutes, 30 secondsgeneration and this task the thumbnail generation since they are not dependent on each other they can be started parallelly but they both depend on the
40:3840 minutes, 38 secondstask that the video has to be encoded first. So this kind of interaction this
40:4540 minutes, 45 secondskind of task chaining this is what we mean when we say chain task or tasks
40:5240 minutes, 52 secondswhich have a parent child relationship right or some kind of hierarchy. A particular task can only be triggered
40:5940 minutes, 59 secondsonce the parent task is triggered and successfully completed first. Right?
41:0541 minutes, 5 secondsThose are examples of chain task. Then we have batch tasks. So one example of batch task from a real world example is
41:1441 minutes, 14 secondslet's say you have a SAS and you have a button where the user can click on
41:2041 minutes, 20 secondsdelete account right a lot of SAS platforms offer this feature where you can delete your account now what happens
41:2941 minutes, 29 secondswhen the user actually deletes that account you don't actually the front end cannot just make an API call and the
41:3641 minutes, 36 secondsback end cannot just go through all the data of the user in in the database and they cannot just delete it in the same
41:4241 minutes, 42 secondsrequest, right? Since if it's a big platform, the user might have a lot of
41:4941 minutes, 49 secondsdata, right? And they might have data in a database which are spread across different different shards or different
41:5741 minutes, 57 secondsdifferent regions etc. Right? There can be a lot of different types of conditions and lot of different types of data of a user that we have in the
42:0442 minutes, 4 secondsplatform and all of those cannot be deleted in a single request response
42:1142 minutes, 11 secondslife cycle. Even if it can be deleted, it might take let's say more than 40 or 50 seconds or let's say worst case more
42:2042 minutes, 20 secondsthan a minute, right? And we cannot stall or we cannot block an API call for that long. And for that reason what
42:3042 minutes, 30 secondshappens whenever the delete account API call is made what we do we immediately respond back with a successful uh
42:3842 minutes, 38 secondsresponse like 200 and we say that your account deletion task is in progress and
42:4542 minutes, 45 secondsthe user is logged out from the platform and they are given some kind of grace period that you have 3 days or you have
42:5442 minutes, 54 seconds7 days to log back into the account and cancel the deletion process or the account will be permanently deleted
43:0143 minutes, 1 secondafter the end of 3 days. That can be one use case or the second use case is let's say you don't have a grace period.
43:0843 minutes, 8 secondsYou're not a big platform like AWS. In that case, what you do the moment the delete account API call is made the
43:1743 minutes, 17 secondsfront end immediately receives the successful response that the back end sends back and it logs the user out. And
43:2543 minutes, 25 secondsfor that user the account is deleted permanently from our platform. But what exactly happens is the back end takes
43:3443 minutes, 34 secondswhenever the back end receives the delete account API call. What it does?
43:3843 minutes, 38 secondsIt creates a task which is delete account and it pushes that task into the queue and it immediately responds back a
43:4543 minutes, 45 secondssuccessful response like 200 and the front end does it job. And for the back
43:5243 minutes, 52 secondsend what happens the consumer which is responsible for actually performing the task of deleting an account it picks
44:0144 minutes, 1 secondthat task from the queue and it starts the deletion process which might be going through all the resources of the
44:0844 minutes, 8 secondsuser. Let's say if it's a project management application going through all the projects where the user is the owner. So removing all the entities of
44:1844 minutes, 18 secondsthe user from that project and then deleting the profile of the user, deleting the assets of the user like
44:2544 minutes, 25 secondslogos, cover images and then at last actually deleting the user account, right? Then sending some kind of email
44:3344 minutes, 33 secondsto the user that your account has been deleted etc etc. So all of those things happen in background which means our API
44:4044 minutes, 40 secondscall is not blocked and that is an example of batch tasks right because it involves calling a lot of task from a
Chapter 5: Design considerations
44:4844 minutes, 48 secondssingle task. So delete account task itself can call a lot of tasks for deleting the entities of the user
44:5744 minutes, 57 secondsdeleting the assets of the user right those can be batch task triggering a lot of task from a single task. Another example of a batch task can be let's say
45:0645 minutes, 6 secondsat 12:00 or midnight or at the end of the week you have to send report to a particular user. Now since you are a big
45:1545 minutes, 15 secondsplatform you have a lot of users. So at the same time you trigger a lot of tasks let's say thousands of tasks which all
45:2245 minutes, 22 secondsdo the same thing generating a report and sending to the user but since it happens for a lot of user that also we
45:3045 minutes, 30 secondscan consider as a batch tasks right sending thousands of reports to thousands of users at a particular interval right those are some of the
45:3845 minutes, 38 secondsdifferent types of background tasks that we usually deal with now these are some of the design considerations s that you
Chapter 6: Best practices and summary
45:4745 minutes, 47 secondshave to account for when working with task use or working with background task especially when we are talking about
45:5645 minutes, 56 secondsscale when you're talking about thousands of users when it's a big platform you're managing the back end of a big platform and it's concerned about
46:0346 minutes, 3 secondsthe background task processing first thing is it potency this basically means that whatever task that you're creating
46:1046 minutes, 10 secondsthat you are executing you have to design them in a way that they can be safely executed multiple times without
46:1846 minutes, 18 secondscausing any side effects. Right? In case of let's say failure of the task. Let's
46:2546 minutes, 25 secondssay for example in our delete account task you have in your in our delete account task in a typical delete account
46:3546 minutes, 35 secondstask what you do is we go through all the resources all the entities of the user uh in the database and we start
46:4246 minutes, 42 secondsremoving them or we start setting them null etc etc depending on our requirements. Now the what we mean by
46:4946 minutes, 49 secondsAdamency in that context is you have to do all of them in a particular transaction right a particular
46:5746 minutes, 57 secondstransaction so that what happens let's say you start deleting stuff from the database and down the road something
47:0547 minutes, 5 secondsfails right it can be something related to database or it can be an external service call right calling an API
47:1347 minutes, 13 secondsgetting some kind of data of the user etc right it can be anything at this point. If something fails here, if you
47:2047 minutes, 20 secondsare executing all of this in a single transaction, what you can do it? You can do a custom roll back, right? A manual
47:2747 minutes, 27 secondsroll back. So what happens since this task has failed when the next time the
47:3447 minutes, 34 secondsthe task Q retries this task, we start from scratch, right? We start from 0%
47:4147 minutes, 41 secondscompletion. And this is what we mean by item potent. You have to design your tasks in a way that they don't cause any
47:4847 minutes, 48 secondsside effects in case something fails down the line and you have to retry that task from scratch. Same way error
47:5647 minutes, 56 secondshandling you have to make sure that you have very robust and very extensive error handling in place especially in
48:0548 minutes, 5 secondstasks management systems because everything is happening in a different process right so you have to make sure you don't miss anything you don't miss
48:1448 minutes, 14 secondsany bottlenecks you don't miss any edge cases etc etc right so you have to implement robust error handling to catch
48:2248 minutes, 22 secondsand to log errors also to redry failed tasks. Right? So this is very important
48:2948 minutes, 29 secondsin a task management system. Then you have to set up proper monitoring. And what we mean by monitoring is you have
48:3848 minutes, 38 secondsto track the status of how many tasks that you currently have in your queue. What are the number of successful tasks?
48:4548 minutes, 45 secondsWhat are the number of failed tasks? And what is the major reason of failed task?
48:4948 minutes, 49 secondsIt is. Is it some kind of external service or is it some kind of internal error etc etc right at any point you
48:5648 minutes, 56 secondshave to have the complete view of what is the status of your whole task management system so you can use
49:0449 minutes, 4 secondstechnology like Prometheus right using graphana and tools like that so every time a new task is created you can in
49:1349 minutes, 13 secondsinsert a new metrics we'll cover things like metrics instrumentation elastic elk stag etc etc all these things related to
49:2249 minutes, 22 secondslogs traces monitoring in a different video but we use this technique called
49:2949 minutes, 29 secondsmetrics where every time something happens some kind of trigger we create a new metrics and we insert it into some
49:3649 minutes, 36 secondskind of stack in this case we have graphana to monitor what are the different metrics currently that our back back end application have and we
49:4549 minutes, 45 secondshave ways to persist those metrics in disk different replication techniques etc etc. Right? So for your task
49:5349 minutes, 53 secondsprocessing system you have to have all these monitoring techniques in place so that at all times you can monitor what is the status of your system. Same way
50:0250 minutes, 2 secondsyou have to design your system in a way that it scales so that down the lane if you require more processing power right
50:1250 minutes, 12 secondslet's say you your user base spiked and you have to cater to more users now double the amount of users now so what
50:2050 minutes, 20 secondsyou have to do is you have to add more number of consumers right so you have to design it in a way that down the lane you can scale your consumers
50:2950 minutes, 29 secondshorizontally right you can add more nodes to your consumer customer so that the processing remains as responsive as
50:3650 minutes, 36 secondsever. Same way if you require ordering you have to make sure that whatever library, whatever framework, whatever task you that you are using, they
50:4450 minutes, 44 secondssupport ordered delivery. Right? Tasks have to be executed in a particular order. You have to make sure that your
50:5250 minutes, 52 secondsparticular library or framework supports that. Same way we also have rate limiting. So if your task interact with external services, you have to implement
51:0151 minutes, 1 secondproper rate limiting to prevent overloading those services, right?
51:0551 minutes, 5 secondsBecause those services also charge you for number of API calls and they also have their own API rate limiting or
51:1351 minutes, 13 secondstechnique etc etc right so you have to take this also into consideration while designing your
51:2051 minutes, 20 secondstasks. So these are some of the design considerations you have to keep in mind when you're working with a task management or background task management
51:2851 minutes, 28 secondssystem. Now talking about some of the best practices that I can recommend from my own experience of dealing with these
51:3551 minutes, 35 secondstask background task management systems is the first thing is keep your task small and focused which basically means
51:4351 minutes, 43 secondsa single task should only be concerned about a single processing unit. Right?
51:4951 minutes, 49 secondsYou should not do a lot of things in a single task. So you have to design your task in a way that you have to divide
51:5751 minutes, 57 secondsthe responsibilities between different tasks so that if one task fails it does not affect other tasks. If the one task
52:0752 minutes, 7 secondsone processing is dependent on a different task then what you can do is you can go for chain task right. You can
52:1452 minutes, 14 secondshave a parent child relationship so that a task can be scaled in that way so that
52:2152 minutes, 21 secondseven if the child fails the parent does not fail right the child failing is a different task. So the retrying
52:2852 minutes, 28 secondsmechanism can handle that with exponential backoff or whatever. But if you do a lot of things in a single task,
52:3652 minutes, 36 secondswhat happens is even if the topmost processing is successful but somewhere down the lane something fails then the whole thing has to be repeated all over
52:4452 minutes, 44 secondsagain right and if you're trying to add a lot of stuff into a single task then that wastes a lot of processing power of
52:5452 minutes, 54 secondsyour CPU of your consumer of your server right so if you keep your task focused and small it's easier to scale it's
53:0253 minutes, 2 secondseasier to avoid bugs and it's easier to monitor them, right? And it's also easier for your queue to implement different mechanisms like retries, etc.
53:1353 minutes, 13 secondsSame way, always try to avoid longunning tasks. If you have a task that takes a long time to complete, break it down to smaller and more manageable chunks.
53:2453 minutes, 24 secondsRight? As I said, this is something similar to the above point. If you have a task which is doing a lot of stuff
53:3153 minutes, 31 secondsthen of course it's going to take a lot of time which is a signal to you that it's about time that you divide this
53:3953 minutes, 39 secondsparticular task into different task either different tasks which are concurrently processed or different tasks which have a parent child
53:4853 minutes, 48 secondsrelationship depending on your requirements. Same way using proper error handling and logging. This is as I said one of the most important things when we are dealing with background task
53:5653 minutes, 56 secondsprocessing. You have to have proper error handling in place so that you give a chance to your queue for retrying and
54:0554 minutes, 5 secondsyou have all the information you need to debug whatever happened in your task which made it fail or whether it is an
54:1554 minutes, 15 secondsexternal service whether it is an internal error or everything. So you need all these error handling techniques or logging techniques so that it's
54:2354 minutes, 23 secondseasier for you to debug things. It's easier for you to monitor things to find out where the problem is and it's also
54:3154 minutes, 31 secondseasier for the queue to perform various retrying mechanisms. And at last you have to constantly monitor Q length and
54:4054 minutes, 40 secondsworker health which basically means you have to have proper alerting systems in place so that if the Q length exceeds a
54:4854 minutes, 48 secondsparticular limit you have to come up with different techniques to make it more scalable or if some of the workers are going down for some reason you have
54:5654 minutes, 56 secondsto debug them what exactly is the error that is causing them to go down etc etc.
55:0255 minutes, 2 secondsYou have to have proper alerting mechanism so that at all times you are aware that your system your whole task
55:0955 minutes, 9 secondsbackground task management systems is running smoothly. Now to recap, background tasks are essential for
55:1655 minutes, 16 secondsbuilding scalable for building reliable and responsive backend applications and they allow you to offload time consuming
55:2555 minutes, 25 secondsand non-critical operations to improve the user experience and to prevent timeouts and to enable redrawing
55:3355 minutes, 33 secondsmechanisms for dependency on external services and for heavy processing tasks
55:4155 minutes, 41 secondsThat's pretty much all about task use that you need to know as a back end engineer.

Sync to video time
```
