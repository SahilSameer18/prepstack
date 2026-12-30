# Video 16 — Error Handling and Building Fault Tolerant Systems

- Creator: Sriniously.
- Playlist entry/source label: 16 / 16 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 1:09:25 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `aeee6245-4183-4789-b783-ae11a48f3ffd`), including 11 chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: The reality of backend errors
0:000 secondsIn the world of back-end development, errors are not just problems to solve.
0:066 secondsThey are a normal part of building applications. And every developer needs to understand that errors will happen.
0:1515 secondsAnd the key is to being ready for them, being ready to detect them, being ready
0:2121 secondsto fix them. And here is a reality. Your database queries, they will sometimes fail. your external APIs, they will
0:3030 secondssometimes time out and your users will sometimes send bad data which will break your APIs if you're not ready for them
0:3939 secondsor if you are not expecting them and your business logic will hit unexpected edge cases sometimes. So the question is
0:4747 secondsnot whether errors will happen but how you will handle them when they actually do. So in this video there are no tools
0:5656 secondsthat I want to talk about. There are no frameworks, there are no examples, code snippets, nothing. It is a mindset. When
1:041 minute, 4 secondsyou are a backend engineer, when you're responsible for executing your core business logic, when you're responsible for making sure every single
1:131 minute, 13 secondstransaction, every single user activity goes seamlessly. Then you need a
1:201 minute, 20 secondsparticular mindset, a fault tolerant mindset so that you are prepared for the
1:271 minute, 27 secondsworst and you know how worse it can get and there are some things that you need
1:331 minute, 33 secondsto keep your eyes on and there are some tips on how to detect them and how to prevent them. What are the best practices people usually implement?
1:431 minute, 43 secondswhether it's a startup, whether it's a big enterprise or open-source repositories, etc., etc. Let's start
1:511 minute, 51 secondswith what are the different types of errors that you might encounter in your day-to-day life as a backend engineer.
Chapter 2: Understanding logic errors
2:002 minutesThe first type, I think this is the most common type, which logic errors. Logic errors. Now, these are the sneaky ones.
2:092 minutes, 9 secondsIt's not always very easy to detect them or to fix them. Logic errors are probably in my experience the most
2:182 minutes, 18 secondsdangerous type because they don't crash your application as such but they just make it do the wrong thing. Your code
2:262 minutes, 26 secondswhich you have written it runs fine but the results are incorrect. The results are unexpected. So to take an example let's say we have an e-commerce store.
2:382 minutes, 38 secondsyou are a back end engineer in a e-commerce kind of SAS application and this store that accidentally applies a
2:472 minutes, 47 secondsdiscount twice and that gives customers negative shipping costs. The app does not really crash in this particular
2:552 minutes, 55 secondsscenario. But now your uh platform, the platform that you are working for as an engineer, your platform is losing money
3:043 minutes, 4 secondsand it is losing money on every single order because of this one logic issue.
3:093 minutes, 9 secondsNow these errors can go unnoticed for weeks and even months while quietly causing problems if you don't you're not
3:173 minutes, 17 secondsmonitoring them or if your users are not reporting them and your platum is just facing more and more loss every single
3:263 minutes, 26 secondsweek. So when do they actually happen and why do they happen? Some of the common scenarios are for example if you
3:333 minutes, 33 secondslet's say misunderstand requirements or you implement algorithms
3:403 minutes, 40 secondsincorrectly or if you just don't think about edge cases. So these are some of
3:473 minutes, 47 secondsthe usual scenarios when logic errors occur. The first thing is misunderstanding requirements. Let's say
3:543 minutes, 54 secondsyour typical sprint cycle follows by having a one-on-one discussion with your client or with your product managers and
4:034 minutes, 3 secondsduring those discussions some of the points came across a little confusing and you noted down the requirements
4:104 minutes, 10 secondswhich were not the intended ones. So you went ahead and implemented those and that went straight to production and
4:184 minutes, 18 secondswith lack of testing it also went to the users and it started causing problems.
4:244 minutes, 24 secondsSo misunderstanding requirements is a pretty common one. Then you might have uh let's say it's a very complicated algorithm depending on the user's
4:334 minutes, 33 secondsbehavior and depending on the user's past purchase history. You are issuing different different discount codes and different different discount workflows.
4:414 minutes, 41 secondsAnd in those complicated algorithms you made uh one slight miscalculation and that in turn caused all this discount
4:504 minutes, 50 secondsrelated loss in your platform. Or it might be that you did not expect a particular user activity, a particular
4:574 minutes, 57 secondsuser behavior in a payment workflow in a discount based workflow and that caused some issue. So these are some of the
5:065 minutes, 6 secondsscenarios where logic related errors might occur and they are pretty dangerous ones. If we are talking about payments or monies or uh security in
5:155 minutes, 15 secondsthat aspect, they can corrupt data and they can produce wrong business results over time without getting detected. So
5:245 minutes, 24 secondsthat's all about logic errors. Second type is database errors. Now database errors can bring your entire system down
Chapter 3: Database error management
5:325 minutes, 32 secondssince most backend apps they rely heavily on their database. And these errors range from a simple connection
5:405 minutes, 40 secondsproblem to complex issues like deadlocks and transaction related issues. And connection errors happen when your app
5:485 minutes, 48 secondscannot talk to your database. Your back end throws a couple of 500 errors and your front end just shows empty screen everywhere. Or it can also be because
5:575 minutes, 57 secondsthe network is down and the database server is overloaded. Or you have run out of connection pools. We you make use
6:066 minutes, 6 secondsof this concept called connection pools so that your back end can hold a couple of open connections to your database
6:146 minutes, 14 secondsserver open TCP connections so that it does not have to do the whole process of TCP handshake and all every time a new
6:216 minutes, 21 secondsrequest comes. So database pooling is kind of an optimization to prevent uh TCP connection based setup costs. So in
6:306 minutes, 30 secondsa pooling based setup that can also cause an error and when these errors happen your app basically cannot really
6:386 minutes, 38 secondsfunction because your back end needs to interact with the source of the data to send something to the front end to and
6:466 minutes, 46 secondsthe front end needs something to show right. So if your database is down if your database is throwing error then your whole platform your whole app
6:556 minutes, 55 secondscannot really function properly. That's about the first kind of database errors which I just mentioned are connection
7:037 minutes, 3 secondserrors. Connection errors. Second thing can be about constraint violation. Now this is something which is not very
7:107 minutes, 10 secondsapparent. By constraint violation I mean that you are trying to perform some kind of operation which breaks the database
7:187 minutes, 18 secondsrules. For example, you might try to create a user with an email that already exists. In that case, your database just
7:257 minutes, 25 secondsthrows a unique constraint error. And if we'll come back to that in the later part of the video, but if you are not
7:327 minutes, 32 secondsproperly handling that error, the unique constraint error and you're not sending a properly formatted message to your
7:397 minutes, 39 secondsuser to your front end, then that error might bubble up to your to your main process and it might throw a 500 error
7:477 minutes, 47 secondsto your front end. So that is one kind of constraint violation, the unique constraint violation. If you're trying to create a user with the same email or
7:557 minutes, 55 secondsit can also be that you are trying to reference a customer that does not really exist in another table. For
8:018 minutes, 1 secondexample, you have two tables. One is customers and second is orders. So in
8:098 minutes, 9 secondsthe orders table you have a field called customer ID and this is a foreign key to
8:168 minutes, 16 secondsthis table and this is let's say not nullable and you are trying to insert a new record into the orders table with a
8:258 minutes, 25 secondscustomer ID which does not really exist in the customer table and since it is a foreign key and you are referencing the
8:328 minutes, 32 secondscustomers table the database throws an error if it cannot find a associated entry in the customer's table. So that
8:418 minutes, 41 secondscan also be a cause of constraint violation. And the reason for these kinds of violation, the constraint
8:488 minutes, 48 secondsviolation is usually lies in your validation layer. If you're not properly handling all the edge cases both in your
8:558 minutes, 55 secondsfront end and your back end, then these kinds of constraint violation error might occur. So that is something to
9:029 minutes, 2 secondskeep in your mind in order to avoid the database constraint violation related errors. Then you have to make your validation layer stronger. But of course
9:119 minutes, 11 secondsthe constraint violation errors like unique key errors they cannot be avoided. Only the database knows whether
9:189 minutes, 18 secondsa new entry a new email is unique or not. So for those use cases of course you have to focus on your error formatting. How to send a properly a
9:269 minutes, 26 secondsuser-friendly message to your front end so that your front end can show a proper message that try a different email this email already exists something like
9:349 minutes, 34 secondsthat. And then in the database we have another kind of error which is called query errors. Query errors basically
9:429 minutes, 42 secondshappen when your SQL is malformed. For example, you are trying to access tables that don't exist because you made a typo
9:509 minutes, 50 secondsin your SQL query. Let's say you wrote a query something like select star from customers. This is a proper query. But
9:599 minutes, 59 secondsinstead of writing this, you ended up writing something like you made a typo and that caused an error that this table
10:0710 minutes, 7 secondsthat you are trying to query from this does not really exist. So that is a error which happened because of a typo a
10:1310 minutes, 13 secondsmalformed SQL query or it can also happen when your queries are too complex and they time out etc. deadlocks.
10:2110 minutes, 21 secondsDeadlocks are another reason. Deadlocks are particularly tricky and they occur when multiple database operations are
10:3010 minutes, 30 secondswaiting for each other and they create kind of a circular dependency. Now that's where we have a dreadlock kind of
10:3710 minutes, 37 secondssituation. So that's also something you have to be worry about. Next we have external service errors. uh most of the
Chapter 4: External service failures
10:4510 minutes, 45 secondsmodern apps that we have uh these days SAS applications mostly that we are talking about they depend on a lot of
10:5210 minutes, 52 secondsexternal services external services like uh payment processors or email providers or let's say cloud storage stoages like
11:0111 minutes, 1 secondobject storage like S3 or radius or let's say you are using a external
11:0711 minutes, 7 secondsprovider something like oz0ero or clerk for your authentication system so that is also an external dependent dependency and each one of these external
11:1511 minutes, 15 secondsdependencies is a point of failure that you don't really have any control over and that is a big problem and you cannot
11:2311 minutes, 23 secondsreally avoid that. It's not like you can abandon using any external dependency that's not possible because you have to build a lot of systems from scratch a
11:3211 minutes, 32 secondslot of complex systems that people have spent years of effort on. So that is not really something that is practical. So
11:3911 minutes, 39 secondsyou have to expect that all these external services might fail and you have to be prepared that when they fail these are the things that we are going
11:4711 minutes, 47 secondsto do to make it up for our users and couple of reasons why these external services might fail. First thing is of
11:5511 minutes, 55 secondscourse network. This is how we from our backend application connect to an external services either through HTTP or
12:0212 minutes, 2 secondsthrough TCP or through websocket any other kind of connection. But the backbone the medium is of course the
12:1012 minutes, 10 secondsnetwork the internet and the internet is not really perfect. So you'll have to deal with things like connection
12:1812 minutes, 18 secondstimeouts and DNS failures and network partitions. This is affected by your
12:2612 minutes, 26 secondsrouting etc. Partitions right and you need to expect this and you need to plan for them. For example, let's say you are
12:3512 minutes, 35 secondsusing a authentication provider something like clerk or something like ozero. Another thing to keep in mind
12:4312 minutes, 43 secondswhen you're using an external provider is authentication errors happen when external services like clock or ozero
12:5112 minutes, 51 secondsthey reject request due to either because bad credentials the username password is not correct the email is not correct or expired tokens or
13:0013 minutesinsufficient permissions etc. So just because you're using an external services for your authentication is not secure enough in itself because you are
13:0913 minutes, 9 secondsusing them as an integration you still have your own back end they are not standalone and in your own back end you can cause security issues security
13:1813 minutes, 18 secondsissues like you might expose sensitive user informations in your logs etc. So that is something that you have to keep
13:2613 minutes, 26 secondsin your mind since we are talking about external dependencies authentication etc. I just thought of mentioning this point. Now, next thing is rate limiting.
13:3613 minutes, 36 secondsWhen you are using external services, let's say you are integrating some kind of AI functionality and you are using an
13:4413 minutes, 44 secondsopen AI key or you are using something like resend for your emails etc. And
13:5113 minutes, 51 secondsthese external services they pretty much all of them have this functionality called rate limiting. And rate limiting
13:5813 minutes, 58 secondsexists so that their users so our external services let's say an email provider like resend and we are their
14:0614 minutes, 6 secondsusers business users but still users we cannot abuse them. They prevent malicious users who send abnormal amount
14:1514 minutes, 15 secondsof request in a particular time frame and they have mechanisms rate limiting mechanisms implemented so that they can
14:2214 minutes, 22 secondsprevent uh users like us and users with bad intentions and for some reason let's say your platform because of some kind
14:3214 minutes, 32 secondsof user activity in your platform or let's say some kind of logic errors you ended up hitting their API a abnormal
14:3914 minutes, 39 secondsamount of times. and it started failing because and their rate limiting algorithm triggered and they started
14:4714 minutes, 47 secondsblocking you or sending you 4 to 9. So we get the response code 4 to9 when we make too many requests. It means too
14:5614 minutes, 56 secondsmany requests and you started getting this error code 429. So in these kinds of scenarios you have to expect them
15:0315 minutes, 3 secondsfrom beforehand and you have to be ready for them. And by be ready for them, I mean you have to implement strategies.
15:1015 minutes, 10 secondsStrategies like let's say exponential backoff. Exponential backup is a pretty common strategy that we usually
15:1815 minutes, 18 secondsimplement in case of rate limiting related errors. For example, once we start getting 4 to9 requests. So we have
15:2615 minutes, 26 secondsa condition in our error handling logic that if we start getting 4 to 9 then wait for a minute wait for 2 minutes
15:3415 minutes, 34 secondsthen try again. If you still get 4 to 9 then wait for double that amount of time. If we previously waited for 2 minutes now we'll wait for 4 minutes and
15:4215 minutes, 42 secondswe'll try again and until we start getting successful responses we'll keep doing this. That's why it's called an
15:5015 minutes, 50 secondsexponential backup strategy. So in order to deal with rate limiting errors you have to implement these strategies.
15:5615 minutes, 56 secondsStrategies like exponential backoff. And the last one when you are dealing with external dependency the most inevitable
16:0416 minutes, 4 secondsone is service outage or service going down. Now this we see pretty much
16:1116 minutes, 11 secondshappening every once in a while. Let's say some major cloud provider something like GCP or something like some services
16:1816 minutes, 18 secondsof AWS face some kind of issue some kind of incident and they go down and when they go down a lot of their clients go
16:2516 minutes, 25 secondsdown and we have this u chaos in the internet in the Twitter that this service is down these users are complaining etc. So external services
16:3516 minutes, 35 secondsgoing down is something we as software engineers don't really have a lot of control over. They are inevitable and
16:4416 minutes, 44 secondssometimes they go down because of unexpected incidents or sometimes they go down because of maintenance and your app your back end needs to handle these
16:5316 minutes, 53 secondskinds of errors also gracefully either with fallbacks you have to have let's say your radius service goes down then
17:0317 minutes, 3 secondsyou should have a second layer of backup something like in-memory caching or a second radius node etc like some kind of
17:1217 minutes, 12 secondsfallback so that your app can handle that gracefully and without affecting any kind of major user functionality
17:2017 minutes, 20 secondslike payments or something like order processing etc. In the next category we have and this is a famous one input
Chapter 5: Input validation best practices
17:2617 minutes, 26 secondsvalidation errors and these are something which happen because of users
17:3317 minutes, 33 secondsin our platform because of the consumers of our platform. Input validation errors happen. They happen because users uh
17:4117 minutes, 41 secondssend bad data that does not really meet our requirements, meet our system requirements, meet our rules and the
17:4817 minutes, 48 secondsvalidation layer which throws these errors. This is our first line of defense against any kind of bad data or
17:5517 minutes, 55 secondsmalicious inputs since we are detecting at the entry point in our backend application and we are just throwing errors if something does not meet our
18:0318 minutes, 3 secondsrequirements. And there are different types of rules that we usually enforce.
18:0818 minutes, 8 secondsIf you watch the validation video in this playlist, then you'll have a much deeper understanding about the different kinds of validation that we like to do.
18:1718 minutes, 17 secondsBut usually it's something like format validation where we check if let's say an email is an appropriate email format
18:2418 minutes, 24 secondsor not, whether a phone number looks like a phone number or not, or a date is an appropriate date or not, etc., etc.
18:3318 minutes, 33 secondsAnd you need to be clear even if it's some kind of custom data we need to be clear what exact format that we are
18:4018 minutes, 40 secondsexpecting and we should only accept that format for the sake of security for the sake of fall tolerance. We also have
18:4818 minutes, 48 secondsrange validations that handles numeric inputs whether the maximum amount is too high or the minimum amount is too low
18:5618 minutes, 56 secondsetc or if the string is too long or if it is too short. If the array has at least three items or if the array has
19:0419 minutes, 4 secondsmore than 100 items, things like this are called range based errors. We also have required field validation and this
19:1119 minutes, 11 secondscheck if a particular field which is mandatory for a particular operation to happen is present or not. If they are
19:1919 minutes, 19 secondsnot present then we throw an error and usually in these kinds of errors we throw a 4handed which is a bad request
19:2819 minutes, 28 secondserror from back end and these kinds of errors are the easiest ones to expect and the easiest ones to handle because
19:3619 minutes, 36 secondswe already know the requirements of our data and we just enforce those rules at the entry point of our backend
19:4319 minutes, 43 secondsapplication and if anything seems off we just throw an error right unlike the other kinds kinds of errors that we saw
19:5019 minutes, 50 secondsabove which are external dependency which we don't really have any control over logic errors which are hard to
19:5719 minutes, 57 secondsdetect. It's a validation errors are the easiest ones to handle. So make sure you have a very robust validation layer.
20:0620 minutes, 6 secondsDoes not matter what kind of backend app that you are building. Next up we also have configuration errors. What does
Chapter 6: Configuration error prevention
20:1320 minutes, 13 secondsthis mean? Configuration errors can prevent your app from starting if you have that kind of setup in your app,
20:2220 minutes, 22 secondswhich you should have. And they also can make your production environment behave unexpectedly. And these kinds of errors,
20:2920 minutes, 29 secondsconfiguration errors, they usually show up when you are moving between your development, your staging and your production environment. For example,
20:3720 minutes, 37 secondswhile development, you added a particular environment variable. Let's say something like open AI API key. You
20:4620 minutes, 46 secondsadded this in your env file and you raised APR and it is merged and you
20:5420 minutes, 54 secondsforgot to add this particular variable in whatever your production environment variable flow is whether it is manual or
21:0121 minutes, 1 secondwhether it is coming coming from AWS parameter store etc etc and you just forgot to add that there and the
21:0921 minutes, 9 secondsdeployment went successful from this point. If you forgot to add that two things can happen. If you are checking
21:1521 minutes, 15 secondsat the start of your application, you're validating the presence of all the required environment variables. If you have that kind of setup in your back
21:2321 minutes, 23 secondsend, then your app fails to start. And I think this is the best case scenario.
21:3021 minutes, 30 secondsThat's why if you are building a backend app, make sure your environment variable or your configuration settings whatever that you are reading either from
21:3821 minutes, 38 secondsenvironment variables or from remote stores whatever all these variables which are required for your app to function properly which are not
21:4721 minutes, 47 secondsoptional. Make sure you validate them at the first step before your server starts. And if any of them are missing,
21:5421 minutes, 54 secondsif any of them are corrupt, then fail your app there. So that when you make a new deployment and since most of the
22:0222 minutes, 2 secondsdeployments have kind of a setup like blue green deployment where unless the new deployment is successfully starts,
22:0922 minutes, 9 secondsthe previous deployment does not really stop. So if you push something and a new deployment starts and it fails, your
22:1722 minutes, 17 secondsprevious deployment is still running and uh your app is not really down. As compared to another scenario where
22:2422 minutes, 24 secondsyou're not doing this kind of setup setup where at the start of your app you're checking all the required environment variables, the configuration
22:3222 minutes, 32 secondsvariables are present or not and you're not throwing any kind of error. You're not stopping your app. But because of this kind of setup, what happens in your
22:4222 minutes, 42 secondsAPI handlers? API handlers which make use of this new OpenAI service to make an API call to the OpenAI servers to
22:5022 minutes, 50 secondslet's say generate some kind of image or something. So when that API is finally
22:5622 minutes, 56 secondshit by some user then uh this service is triggered and since that service tries
23:0323 minutes, 3 secondsto access this particular configuration variable which is open a API key and it cannot find it and it errors out and
23:1123 minutes, 11 secondsyour users get a 500 errors fails during runtime and this is the worst case
23:1723 minutes, 17 secondsscenario. We always prefer to crash our app at the start before it it starts to serve real users as compared to this.
23:2723 minutes, 27 secondsThis is a bad scenario is something which should not happen. So that's all about configuration errors. It happens
23:3423 minutes, 34 secondswhen we are moving between development, staging, production and it is pretty common. So in order to prevent these kinds of errors, make sure you have this
23:4223 minutes, 42 secondskind of setup where before you start your app, you are validating all your required configuration variables. In the next video in the series, we are talking
23:4923 minutes, 49 secondsabout configuration management of backend apps. So there we'll do a deep dive on what kind of configuration that we need, where to store them etc etc.
23:5823 minutes, 58 secondsBut just to give a high level advice that make sure you validate your configuration variables before your server starts so that you can avoid
24:0624 minutes, 6 secondsthese sneaky kind of errors while your application is running your while your back end is running. Now let's talk about prevention. Since we discussed
Chapter 7: Proactive error detection
24:1624 minutes, 16 secondswhat are the different kinds of errors that might happen and what are the things that you have to keep an eye on have to make a note of. Let's see what
24:2524 minutes, 25 secondswe actually can do. So in my opinion one of the best strategy is finding errors before they spread. This is the best
24:3424 minutes, 34 secondsstrategy does not matter what environment that we're talking about whether we are talking about front end backend infrastructure does not matter.
24:4024 minutes, 40 secondsFinding errors the moment they happen before they cause any actual damage that is the best strategy a any kind of
24:4824 minutes, 48 secondssystem can have the best kind of error handling. So this is the key point in this video which is the best error handling starts before error happens.
25:0125 minutes, 1 secondThis is your key strategy and it should be the best kind of error handling. It starts before errors happen. So health
25:1025 minutes, 10 secondschecks are fundamental in this. They continuously monitor your system. We typically have if you are talking about
25:1825 minutes, 18 secondsmonitoring your servers HTTP servers then we expose a endpoint something like health or something like status in an
25:2825 minutes, 28 secondsendpoint which will return some kind of generic response that it is okay. The key thing is not the response it returns
25:3525 minutes, 35 secondsthe response code is important. As long as it returns a 200 response code it means that it's running. If it's
25:4225 minutes, 42 secondsreturning something like 400 or something like 500 then something is wrong. So that's why you make use of health checks so that any external
25:5125 minutes, 51 secondsservice any external tool can keep pinging keep hitting this particular endpoint to make sure that it is active.
25:5925 minutes, 59 secondsIt is error-free. But this only checks whether they are running or not your services and your servers are running or not. But that is in itself not enough.
26:1026 minutes, 10 secondsYou should not just check if the services are running. You should also check and you should also verify that they are really doing their job. And
26:1826 minutes, 18 secondswhen we are talking about that, first thing that comes to mind is databases.
26:2326 minutes, 23 secondsTo make sure that your back end is doing its job, the primary component that comes to mind is databases. And for that we also have database based health
26:3226 minutes, 32 secondschecks. and database based health checks they test connectivity whether we are whether we can successfully connect to
26:4026 minutes, 40 secondsour databases or not and things like query performance if some of the queries which used to take let's say 500
26:4726 minutes, 47 secondsmillconds they have suddenly started taking 4 seconds or 5 seconds then there is something wrong or the data integrity
26:5526 minutes, 55 secondsthings like that a simple ping or a simple health check endpoint which only checks that our server is running or not
27:0327 minutes, 3 secondsthat in itself is not enough. Running a representative query and checking the results how much time it took and how much time it takes on average etc etc.
27:1427 minutes, 14 secondsAnd the second thing in our pack is of course the external services. Now we should also implement some kind of
27:2227 minutes, 22 secondshealth check kind of functionality for our external services to make sure that we can successfully connect to them and
27:2927 minutes, 29 secondsthey are functioning as they are supposed to function. For example, for payment processors, you can implement
27:3727 minutes, 37 secondstest transactions so that when an actual transaction happens from a user side, we already know that since the last test
27:4527 minutes, 45 secondstransaction 5 minutes back was successful, then we are good to go. when it comes to real transactions with real
27:5227 minutes, 52 secondsusers. Same way for email services, send test messages to your internal email addresses to make sure that the emails
28:0028 minutesare delivering and your connectivity can be established with the external service etc etc. Same way for authentication services, you can generate test tokens.
28:1028 minutes, 10 secondsYou can test those tokens against validation endpoints that your authentication service exposes. And that
28:1828 minutes, 18 secondsway you can verify that your authentication service is functional.
28:2228 minutes, 22 secondsAnd the last thing is core functionality. These tests basically involves that your configuration. As I mentioned just before this point that at
28:3128 minutes, 31 secondsthe start of the app we should make sure that all the required configuration variables are present. If they're not present then we are stopping at that point and showing a meaningful message
28:4028 minutes, 40 secondsso that whichever operator the wagon operator the infrastructure operator they can appropriately configure those variables and start the service again
28:4828 minutes, 48 secondssuccessfully. So making sure that the configuration is properly loaded. The caches some of the default caches the
28:5528 minutes, 55 secondscaches which are necessary to run on production workload they are populated and some of the internal data structure
29:0329 minutes, 3 secondswhether it's about configuration or about external service etc etc they are consistent. So these are called some of
29:1129 minutes, 11 secondsthe core functionality. So we should also keep an eye on these things. So all of this combined we can say that these
29:1829 minutes, 18 secondsare proactive error detection ahead of time making sure we are already prepared for all these worst case scenarios and
29:2829 minutes, 28 secondswe have methodologies to prevent them and if they occur to fix them. So that's why we call all of these as proactive
29:3729 minutes, 37 secondserror detection. Then one of the major components especially when we are talking about error handling and fault
Chapter 8: Monitoring and observability
29:4429 minutes, 44 secondstolerant systems then this is something which will always show up which is
29:5029 minutes, 50 secondsmonitoring and observability. Now this is a huge topic logging monitoring and
29:5729 minutes, 57 secondsobservability and we have I think the next to next video in this series is going to be about logging monitoring and
30:0430 minutes, 4 secondsobservability that's why I don't want to spend much time here in this video which is all about the mindset that we need to
30:1230 minutes, 12 secondsdeal with errors right it's nothing concrete just a scope to touch base upon that's why we are not going to talk much
30:1930 minutes, 19 secondsabout monitoring and observability in this video but The whole idea about monitoring is it detects errors quickly
30:2730 minutes, 27 secondsand while they are happening and it provides enough context for us to debug those errors. One point to keep in mind
30:3630 minutes, 36 secondsin that area is don't just track if for people who are already familiar with practices of monitoring and
30:4330 minutes, 43 secondsobservability. One of the advices is to don't just track error rates. Also monitor performance metrics that might
30:5130 minutes, 51 secondsindicate problems before they cause failures. One of the early telltale signs before a system is going to break
30:5830 minutes, 58 secondsis the performance implications. If you are seeing the degradation of performance in some of your services,
31:0631 minutes, 6 secondsthen it might mean that they are going to fail soon. So by monitoring performance we can successfully avoid
31:1331 minutes, 13 secondssome of the failures. Uh your monitoring setup should track different types of errors across different parts of your
31:2031 minutes, 20 secondsapplication including uh HTTP errors, database errors, external service failures, business logic errors. It
31:2831 minutes, 28 secondsshould cover everything your monitoring setup whatever service that you are using for monitoring or whatever methodology that you are implementing in
31:3631 minutes, 36 secondsyour back end. It should try to cover as many sources of errors as possible. And when we are talking about performance
31:4331 minutes, 43 secondsmetrics or performance monitoring, it should track things like response times or resource usage and throughput, your
31:5331 minutes, 53 secondsbusiness metrics monitoring. It should keep track of performance indicators, things like a sudden drop in successful
32:0132 minutes, 1 secondtransactions, assuming you are running some kind of e-commerce uh back end.
32:0632 minutes, 6 secondsThen in a scenario like where the rate of successful transaction suddenly drops and you're seeing a lot of failed transactions then it might indicate some
32:1532 minutes, 15 secondskind of technical problem even though the error rates are normal. That's why tracking business metrics metrics like transactions successful authentications
32:2432 minutes, 24 secondsetc etc that's also important. Then logging good practices they provide information you need to understand and debug errors. You should implement
32:3232 minutes, 32 secondsthings like structural logging formats like JSON logs which can be easily passed and more metadata can be added to it and tools like Graphana or Loki.
32:4332 minutes, 43 secondsThese external tools which are meant to be log aggregation tools they can take those logs the JSON logs and they can
32:5132 minutes, 51 secondsappropriately parse them and you can explore your error rates in a visual dashboard kind of setup. You can search through them, you can store them in
33:0033 minutesexternal storage etc etc. So that's pretty much all about monitoring and observability on a very high level. We are going to dive deep into that the
33:0933 minutes, 9 secondstools that are usually used etc etc in a future video but for now when it comes to error rates and a fall tolerant
33:1833 minutes, 18 secondssystem monitoring and observability is a key part to that. That's why we had to mention it here. And next up I want to
Chapter 9: Handling errors gracefully
33:2533 minutes, 25 secondstalk about some of the philosophies that have always helped me especially in the scenario of error handling or building robust systems. First thing is immediate
33:3533 minutes, 35 secondserror response. Now when an error happens your immediate response that
33:4133 minutes, 41 secondsdetermines whether it becomes a minor issue or a major failure and the
33:4833 minutes, 48 secondsstrategy depends on the error type and the context of that error. For example, for recoverable errors, things that we
33:5633 minutes, 56 secondsalready talked about the email sending workflow. Let's say you have in an external service something like resend
34:0434 minutes, 4 secondsor sending an email and that service failed. Now you are in a situation of error handling. And if you think about
34:1234 minutes, 12 secondsit, it is a recoverable error. Sending an email is not something that has to happen uh under milliseconds. We can afford some kind of delay. So in
34:2234 minutes, 22 secondsscenarios like these for recoverable errors, retry mechanisms or exponential backup strategies they are a good
34:3034 minutes, 30 secondssolution and they work well for network errors or temporary resources or let's say we have run out of database
34:3934 minutes, 39 secondsconnections in our database. So in these kinds of network errors or resource utilization kind of errors in these
34:4734 minutes, 47 secondskinds of errors retry mechanisms exponential backup strategies they work quite well from my own experience but something that you have to be careful
34:5634 minutes, 56 secondsabout is not to overwhelm already stressed systems. So should keep the error handling logic, whatever retrying
35:0435 minutes, 4 secondslogic, whatever exponential backoff logic that you're implementing, the resource overutilization logic that you have implemented, they should not add
35:1335 minutes, 13 secondsmore stress to your system since your system is already under stress. That is something that you have to keep an eye
35:2035 minutes, 20 secondson. And the second is nonreoverable errors. The first one is that we talked about sending an email or running out of
35:2735 minutes, 27 secondsdatabase connections in our pool. So those are called recoverable errors. But talking about non-reoverable errors, the
35:3435 minutes, 34 secondsstrategy that works best is containment and graceful degradation. Containment and graceful.
35:4435 minutes, 44 secondsIn this we usually do solutions like switching to cast data or disabling
35:5135 minutes, 51 secondsnon-essential features or providing alternative functionality providing some kind of backup as a fallback and
36:0136 minutes, 1 secondcontaining the scope of that damage. So that is a key strategy that we try to implement in the cases of non-reoverable
36:1136 minutes, 11 secondserrors. So that's about immediate error responses. How should you react to two different kinds of errors. One is
36:1836 minutes, 18 secondsrecoverable errors and the second is non-reoverable errors. The second thought or the second key idea is error
36:2636 minutes, 26 secondsrecovery strategies. Now this depends of course on the error nature and the functionality criticality. But automatic
36:3436 minutes, 34 secondsrecovery can handle many errors without human interventions. For example, if a service has failed and it is in a state
36:4436 minutes, 44 secondsof not responding to any kind of requests etc etc then restarting that service automatically having some kind
36:5136 minutes, 51 secondsof tool or some kind of setup in our workflow for restarting that service or that particular process works pretty
36:5936 minutes, 59 secondsmuch all the time. Then implementing cleanup functionality like cleaning up corrupted caches. If we have problem
37:0837 minutes, 8 secondsrelated to caches or switching to a backup systems that also works most of the time but you should design these
37:1637 minutes, 16 secondsthings carefully because some of the times these things might make the problems worse. You have to adopt a
37:2337 minutes, 23 secondstrial and error based strategy. Try these things. Try to reach that error threshold ahead of the time and see what
37:3137 minutes, 31 secondsworks for you. What kind of error recovery strategy works for what kind of service. Now for some other kinds of
37:3937 minutes, 39 secondsservices, manual recovery is pretty much necessary because it requires human judgment and human decision making. So
37:4837 minutes, 48 secondsfor these kinds of errors which needs a manual intervention, I should plan to document these processes. So that all
37:5737 minutes, 57 secondsyour team members and your new hires are aware of these kinds of workflows. What
38:0338 minutes, 3 secondsto do in a situation of incident or any kind of uh service failure and you should test them so that you are already
38:1138 minutes, 11 secondsprepared. you know that they are definitely going to work when the situation arises and they can be executed quickly especially in a stressful situation where taking
38:2038 minutes, 20 secondsdecisions quickly is the key to providing a better user experience to your user base and in scenarios like
38:2838 minutes, 28 secondsthese one of the key things to keep in mind is not to corrupt your data. So data recovery strategies data is the
38:3638 minutes, 36 secondsmost important part in your application because all the other things are basically the code that is running the services that are running but the only
38:4438 minutes, 44 secondstangible thing is the data that you hold the data of your user the data of all your transaction of your orders or whatever kind of platform that you are
38:5338 minutes, 53 secondsbuilding. So data integrity should be one of your number one priorities. So this should involve taking backups at
39:0139 minutes, 1 secondthe key moments and restoring from backups, replaying transaction logs using specialized recovery tools. Third
39:0839 minutes, 8 secondsthing is propagation control. Not all errors should be handled exactly the moment they occur.
39:1639 minutes, 16 secondsSometimes errors need to propagate up to higher levels when there is more context to the error. And we also use the word
39:2539 minutes, 25 secondsstack trace in scenarios like these. But you should have this kind of setup where you are intentionally bubbling up your
39:3339 minutes, 33 secondserrors to a particular process, the primary process or the secondary process. But you should have the whole bubbling workflow in your control.
39:4239 minutes, 42 secondsOtherwise, this might spread to other services or it might shut down your main service. We have this concept called
39:5039 minutes, 50 secondsexception handling in most programming languages. whether we are dealing with JavaScript or Python where we have this exception based workflow we we handle
39:5939 minutes, 59 secondserrors using try catch. So these exception handling hierarchies provide the structure for error propagation. So
40:0840 minutes, 8 secondscatching lower level exceptions and wrapping them with enough context and bubbling them up to higher level
40:1540 minutes, 15 secondsexceptions so that we have more business context so that we have enough information in our hands so that we can
40:2340 minutes, 23 secondslog the appropriate data. We can send a meaningful error to our front end or if
40:2940 minutes, 29 secondswe need to we can trigger some kind of recovery strategy at that point. So planning this whole thing bubbling up
40:3840 minutes, 38 secondsthe low-level error up to our highle process with enough context that is something which is pretty common that we
40:4640 minutes, 46 secondsimplement in pretty much all our backend applications. We also have a different name for this which is called global error handling and we'll come back to
40:5440 minutes, 54 secondsthat in the next point. So error boundaries these boundaries where the last point where we stop the errors from
41:0241 minutes, 2 secondspropagating further these error boundaries in service architecture especially they prevent errors in one
41:0941 minutes, 9 secondsservice from affecting others. So that's the reason we should aim to use separate processes and implement timeouts things
41:1741 minutes, 17 secondslike timeouts which protect service level boundaries and use things like message cues to decouple different
41:2541 minutes, 25 secondsdifferent services instead of having them in the same process. uh we should implement things like rabbit MQ different other kinds of message Q-
41:3341 minutes, 33 secondsbased architecture so that we have a asynchronous communication between two different services so that a bug in one
41:4041 minutes, 40 secondsservice does not cause the failure of another service now coming back what I like to call as the final safety net
Chapter 10: Global error handling
41:4941 minutes, 49 secondsglobal error handling final safety net is one of my favorite error handling
41:5741 minutes, 57 secondsmechanisms something which I pay a lot of attention to in pretty much every backend app that I have built with is
42:0542 minutes, 5 secondsbecause this is one of those modules which you spend a lot of time initially when you're setting your whole platform
42:1142 minutes, 11 secondsup when you are getting to know the features that you might need the services that you are using etc etc but
42:1942 minutes, 19 secondsfrom that point on you only make slight tweaks or add more conditions to check etc etc but this is a one-time effort
42:2742 minutes, 27 secondsAnd this is a single effort which pays a lot in the future, not even in the distant future, the immediate future
42:3642 minutes, 36 secondsbecause this is the most important error handling strategy you can implement in a backend app. A global error handling
42:4542 minutes, 45 secondsworkflow. So this is how it typically works. I want to explain this global error handling workflow using real life
42:5242 minutes, 52 secondsworkflows that we typically use in backend apps. So from our earlier videos that we already know in a very common
43:0143 minutes, 1 secondbackend architecture we usually have the first entry point is of course the routing layer. From there we reach the
43:1043 minutes, 10 secondshandler. The routing layer decides which handler is going to take care of a particular request. And the handler
43:1843 minutes, 18 secondsdeals with taking or extracting whatever data from that payload that we're receiving the performing operations like
43:2643 minutes, 26 secondsdes serialization and validation and binding etc etc. And once it has all the appropriate data it calls a particular
43:3543 minutes, 35 secondsservice method we call it service because in a typical service method we might make use of one or more repository
43:4343 minutes, 43 secondsmethods. So service method is basically an orchestrator for different repository methods. Now what do we mean by
43:5043 minutes, 50 secondsrepository method? These are the leaf nodes in a backend function which usually do one thing and usually that is
44:0044 minutesrunning a database query. So we might have functions like get user by id that
44:0744 minutes, 7 secondsis a repository method and a service might fetch a particular user by its ID and then it might do additional
44:1544 minutes, 15 secondsoperations like it can fetch all the users posts in the same service method by calling a different repository
44:2244 minutes, 22 secondsmethod. So one service which returns a user and all its posts can call two repository method. That's why we have
44:2944 minutes, 29 secondsmade this separation so that repository methods are unit level. We try to keep
44:3644 minutes, 36 secondstheir scope limited to one single kind of database operation and we let the
44:4344 minutes, 43 secondsservice the concerned service decide what repository method and how many repository method that it wants to call
44:5144 minutes, 51 secondsetc. So in this architecture that most back end apps follow when we are talking about error handling let's say in the
45:0045 minutesrepository layer so the route that we are talking about let's say we we have a a good readads kind of platform which is
45:0945 minutes, 9 secondsa to oversimplify it a book management book management platform and in a typical endpoint of a book management
45:1845 minutes, 18 secondsplatform that we are trying to create a new book. That's what we want to do. It is a endpoint, an API endpoint. To
45:2845 minutes, 28 secondscreate a new book and to create a new book, we want a couple of fields in our payload. The first thing is name. Then
45:3645 minutes, 36 secondsname of the book, which is a mandatory field that we need to insert into the database or let's say some optional
45:4345 minutes, 43 secondsfield called description. So these are the two fields that we need to create a new book. So there are different types of errors that can happen in this
45:5245 minutes, 52 secondsparticular API. So first thing is let's say so let's say in the entry point at this point in our handler since the
45:5945 minutes, 59 secondshandler performs operations like validation etc then validation etc and we have a business rule that the name of
46:0846 minutes, 8 secondsthe book cannot exceed more than 500 characters. We have this rule in our violation layer and the user has sent a
46:1746 minutes, 17 secondsnew book name which is around 700 characters. So the data the payload reaches our handler and in our handler
46:2646 minutes, 26 secondswhen the validation fails you want to of course error out and return a meaningful error to the user. So that is one kind
46:3346 minutes, 33 secondsof error that can happen. Now going inside we let's say passed the service layer and we finally reached the
46:4046 minutes, 40 secondsrepository layer and in the repository layer we have created a function a function called insert new book and in
46:4846 minutes, 48 secondsthat function we are running this insert query using SQL we are using posgress imagining and we try to insert this new
46:5646 minutes, 56 secondsbook but we get a database error which is a unique constraint violation error which says that a book with this
47:0547 minutes, 5 secondsparticular name already exists in our table in our books table that's why this operation cannot be performed and we get a database level error so that is a
47:1447 minutes, 14 secondsdifferent kind of error that we might get so these are the two different kinds of errors we might get in a single API endpoint but the whole point of global
47:2347 minutes, 23 secondserror handling is there are a couple of advantages to it but the pattern usually works by does not matter in what level
47:3147 minutes, 31 secondswe uh get a new error or what kind of error that is. Usually what we try to we try to bubble that error up up to our
47:4147 minutes, 41 secondsglobal error handler middleware. Usually we try to keep our global error handling in a middleware layer so that it has
47:4947 minutes, 49 secondsaccess to all the incoming requests and all the outgoing responses. So the aim
47:5647 minutes, 56 secondsis to does not matter at what layer we get a particular type of error. We try to bubble that error up. So if it is a
48:0548 minutes, 5 secondsexception handler kind of language let's say something like JavaScript or Python we just throw that error and we catch
48:1248 minutes, 12 secondsthat error in our middleware in our final error handler or if it's a language like Go where we return the
48:2048 minutes, 20 secondserror then we keep returning the error from our repository to our service to our handler until it reaches our
48:2748 minutes, 27 secondsmiddleware layer and the plan is to from all these different places that a error can arise and an error can be thrown
48:3548 minutes, 35 secondsfrom for example from our repository layer we might throw database errors from our service layer we might throw
48:4448 minutes, 44 secondsour internal errors and from our handler layer we might throw validation related errors and in every single programming
48:5248 minutes, 52 secondslanguage we have this ability to create custom errors. So in our final global error handler middleware what we try to
49:0149 minutes, 1 seconddo we read the error and depending on what kind of error that is we perform different different kinds of operation
49:0849 minutes, 8 secondsand we return a particular kind of an error response back to the user assuming it's an userfacing backend application.
49:1649 minutes, 16 secondsFor example, if it is a validation error, we return an error response back to the user with the response code of 400 and whatever validation error
49:2549 minutes, 25 secondsmessages they need to fix their data. So the first kind can be a 400 error. We
49:3249 minutes, 32 secondsreturn a new HTTP message with the response code of 400 which means bad request. And we attach all the form
49:4149 minutes, 41 secondsfield related errors or any kind of business logic error etc. and we let the user fix them that came from the handler
49:4849 minutes, 48 secondslayer. Second thing, the other scenario that we talked about where the name of the book already exists in our books
49:5549 minutes, 55 secondstable that's why our database threw us a unique constraint violation error and for that in the global error handler
50:0450 minutes, 4 secondsmiddleware we got a new error which is a database error. Now even for a database
50:1250 minutes, 12 secondserror we'll have different different ways to deal with them and different different kinds of message formats to
50:1950 minutes, 19 secondssend to the user. For example, for this use case for a unique constraint violation kind of error the ideal
50:2750 minutes, 27 secondsresponse since it is an error which was thrown because of some data sent by the
50:3450 minutes, 34 secondsuser. So ideally we can send something like a HTTP error with a response code
50:4150 minutes, 41 secondsof 400 which is for bad request. We are saying that this payload is a bad request and because in the message we
50:4950 minutes, 49 secondscan say that this is for the code HTTP code and in the message field in HTTP error we'll have an structure. So some
50:5750 minutes, 57 secondsof the usual fields in an HTTP error structure is a code the HTTP status code which is 400 in this case a message or
51:0651 minutes, 6 secondsany other form field related error data which we usually send in a array in an array of dictionaries or array of
51:1351 minutes, 13 secondsobjects or an array of JSONs. So in the message field we can say that this this book already book already exists in our
51:2251 minutes, 22 secondsdatabase or just book already exists and this we did for a unique constraint
51:2951 minutes, 29 secondsviolation error. Same way let's say there is a different API endpoint for fetching the details of a single book.
51:3851 minutes, 38 secondsSo there is a URL in the front end a user can go to this particular books and
51:4451 minutes, 44 secondsin the book 1 2 3 when this is our front end domain and when they navigate to
51:5151 minutes, 51 secondsthis particular route what we want to do we in the front end we want to show the details of the book and for the front end to be able to show the details of
52:0052 minutesthe book it has to call an API and our back end serves that API uh in a similar route in the back end also we have this particular route And the front end makes
52:0852 minutes, 8 secondsa request to this particular route the books route with the path parameter of 1 2 3. So it reaches the handler uh it goes through there is no particular
52:1752 minutes, 17 secondsvalidation that we want to do for this particular request since there is no body and the ID is a number and that
52:2452 minutes, 24 secondspasses the validation layer. It passes the service layer and it finally reaches the repository layer. In the repository layer what we do? We run a select query.
52:3352 minutes, 33 secondsSo we do select star from books where the ID of the book is 1 2 3. Right? You
52:4152 minutes, 41 secondscan add a valid SQL query here. But for the sake of this example, this is what you want to do. You want to select a particular book from the books table
52:4952 minutes, 49 secondswhose ID is 1 2 3. Now assuming that because of some malformed link or someone trying to scam our user for any
52:5752 minutes, 57 secondskind of reason the front end the user in the front end reach this particular route but this book with this ID does
53:0553 minutes, 5 secondsnot really exist in our platform and the front end made a request with this particular ID and we reached our repository layer and we ran this
53:1453 minutes, 14 secondsparticular query and because the book does not exist the database through us a
53:2153 minutes, 21 secondsno rows. So most of the drivers database drivers especially in the relational database field has this particular
53:2953 minutes, 29 secondscommon error which is no rows. If for a particular SQL query especially for a select query there are no rows for those
53:3753 minutes, 37 secondsconditions the driver will throw an error right there are no rows and what we did we just bubbled it up so that our global error handler can deal with it.
53:4753 minutes, 47 secondsSo that's why we reached here. So the first kind of error that we talked about that the global error handling middleware has to deal with is unique
53:5553 minutes, 55 secondsconstraint violation error and same way the second kind of error that we just talked about is no rows error. So the
54:0354 minutes, 3 secondsglobal error handling middle sees that it is a database error and it is not a uni constraint violation error. It is a no rows returned kind of error. So for
54:1254 minutes, 12 secondsthis use case the data the error handling middleware can see that it is a route where a particular resource with a
54:2154 minutes, 21 secondsparticular ID was requested but the database through error response and because of this it can finally deduce
54:2954 minutes, 29 secondsthat this particular resource does not really exist in our database and for that kind of scenario we have an appropriate error code which is the 404.
54:3954 minutes, 39 secondsWe use the 404 response code in HTTP errors when we are trying to request a particular resource but that resource
54:4754 minutes, 47 secondsdoes not really exist. At this point the error handling middle finally throws an error with the code 404 and the message
54:5654 minutes, 56 secondsthat the book with ID 123 does not exist. That is the second kind of database error. Another different kind
55:0355 minutes, 3 secondsof database error that comes to mind is a foreign key violation error. So let's take a scenario where we are talking
55:1055 minutes, 10 secondsabout a book management platform. So in a particular endpoint we are creating a new book with a new author and for that
55:1955 minutes, 19 secondsendpoint for that API to work successfully there has to be an existing author and we have to pass the author ID
55:2655 minutes, 26 secondsin the post payload in our body. So we send a payload with the book name, the book description which is optional and
55:3455 minutes, 34 secondsan author ID. It passes our validation layer and it finally reaches our repository layer. And in our repository layer, we are inserting we are running
55:4355 minutes, 43 secondsan insert query. Insert into books name, description, author ID with values whatever the values the user has passed.
55:5255 minutes, 52 secondsBut for some reason the user or the front end has passed an author ID which does not really exist in our database.
55:5955 minutes, 59 secondsAnd since in our database the books table for the author id field for the author ID column the constraint is it is
56:0856 minutes, 8 secondsa foreign key which references a row particular row in our authors table and since there are no authors with that
56:1656 minutes, 16 secondsparticular author ID our database throw us an error. This particular query breaches the foreign key reference violation error whatever. So that can be
56:2556 minutes, 25 secondsanother kind of database error that our global error handling middleware has to deal with. So for that scenario, what
56:3256 minutes, 32 secondscan we do? If you think about it, the front end passed a ID which does not exist. The resource does not exist in
56:4056 minutes, 40 secondsour database. So we can throw a 404 saying that this author ID does not really exist. That's all about global
56:5056 minutes, 50 secondserror handling middle. This is a final safety net that I like to call it where we can come up with and define different
56:5856 minutes, 58 secondsdifferent kinds of error that our platform has to face throughout its life cycle and we define all these rules
57:0757 minutes, 7 secondsabout how to deal with those errors and what kind of responses to return to our users. So it has two major advantages.
57:1557 minutes, 15 secondsThe first one is of course more robust and secure because it does not matter
57:2257 minutes, 22 secondswhere in which layer an error occurs. We are handling it in our final gateway in our final middleware. It is considered
57:3057 minutes, 30 secondsmore robust since there is no way we'll forget some kind of condition because if let's say for a unique constraint
57:3857 minutes, 38 secondsviolation error if we did not have a global error handling middleware and we let the layers where the error actually occurred to send a meaningful error
57:4657 minutes, 46 secondsmessage to our users in that kind of scenario. Let's say in our repository layer unique constraint violation error occurs. So it is the responsibility of
57:5557 minutes, 55 secondsthe repository layer to send a bad request error to our user saying that this book already exists in our
58:0358 minutes, 3 secondsdatabase. But for a particular repository method, let's say we forgot to add that condition and the database function through an error. And since in
58:1258 minutes, 12 secondsmost of the backend setups if a particular error is not appropriately handled or appropriately identified and
58:2058 minutes, 20 secondsdealt with what we do we convert that error into a 500 error which basically says that internal server error we don't really know what happened something just went wrong so try again sometimes later.
58:3258 minutes, 32 secondsSo the user instead of getting a meaningful error message like the book already exists in our database it will get a 500 internal server error something went wrong. So that is the
58:4058 minutes, 40 secondsproblem uh with not having a global error handler and not having all your error handling logic in a single place that sometimes we forget to add all the
58:4958 minutes, 49 secondsconditions. So in scenarios like those having a final safety net which catches all the different kinds of errors that
58:5658 minutes, 56 secondshas a possibility to arise. The second thing is connected to the same point only which is reducing redundancy. If we
59:0559 minutes, 5 secondsdon't have a central point of error handling logic, then all these different kinds of error handling logic that we
59:1259 minutes, 12 secondshave in a single file or a single function, we have to spread them out in all different layers and we have to let
59:2159 minutes, 21 secondsthat particular layer to handle those kinds of error. For example, let's say we discuss three different kinds of
59:2859 minutes, 28 secondsdatabase error that might occur in a particular SQL query. So if we did not have a centralized error handling logic
59:3659 minutes, 36 secondsthen for each repository method in every place where we are executing an SQL query we have to call a particular
59:4459 minutes, 44 secondsfunction or we have to add all these conditions that this is not a unique constant violation error. This is not a foreign key violation error etc. And if
59:5259 minutes, 52 secondsit is that error then deal with it that way. So that significantly increases the redundancy of our code and it is also
1:00:011 hour, 1 secondprone to more bugs. Those are the two major advantages of having a global error handling logic in a single place.
1:00:091 hour, 9 secondsSince we are talking about error handling, the last two things that I want to bring up is which is mostly
Chapter 11: Security implications
1:00:161 hour, 16 secondsrelated to the security aspect of error handling. So first thing that you have to keep in mind is you have to be very
1:00:241 hour, 24 secondsmindful about what kind of error messages that you are exposing to your users to your consumers. What kind of
1:00:321 hour, 32 secondsdetails are leaving your backend app which might compromise the security of your application which might expose
1:00:401 hour, 40 secondsinformation about some of your users which can fall into wrong hands and they can perform or compromise the security of your users which are equally bad.
1:00:501 hour, 50 secondsWhether it is compromising the security of your platform or compromising the security of your users, it is equally bad. In fact, compromising the security
1:00:571 hour, 57 secondsof your users is worse than your platform because that harms your goodwill, your trust in the market,
1:01:041 hour, 1 minute, 4 secondsetc., etc. Now, it can happen in a couple of places. The first one is you have to make sure that whatever default
1:01:131 hour, 1 minute, 13 secondserror handling mechanism in your back end is whether it is in the global error handler or whatever place you are keeping it in it is not leaking any kind
1:01:221 hour, 1 minute, 22 secondsof internal details back to the consumer. For example, let's say you your database threw some kind of unique
1:01:301 hour, 1 minute, 30 secondsconstraint violation error or some kind of database error which has some details about the table names or the indexes or
1:01:391 hour, 1 minute, 39 secondsthe constraint etc etc the internal details of your database. So in your global error handling middleware, if
1:01:461 hour, 1 minute, 46 secondsyou're just taking whatever error that has bubbled up from your lower layers, for example, in this case, the repository layer and you're sending that
1:01:541 hour, 1 minute, 54 secondsmessage back to the user in the message field of your error structure, then that can cause severe damage to your
1:02:011 hour, 2 minutes, 1 secondplatform. Because for advanced users, for malicious users, they can take details like your table names, your
1:02:081 hour, 2 minutes, 8 secondsconstraint names, etc., etc. from your database internal details and they can try more advanced attacks, more advanced
1:02:151 hour, 2 minutes, 15 secondsforms of SQL injection. They can just make your platform a target and they can actively come up with more and more
1:02:221 hour, 2 minutes, 22 secondsstrategies to bypass your security and it will be harder for you to prevent those kinds of attacks. So that is the
1:02:301 hour, 2 minutes, 30 secondsreason in all the error messages try to have as much control as you can over the messages. So try to understand what kind
1:02:391 hour, 2 minutes, 39 secondsof error is being thrown from whatever layer it is being thrown from and generate a message which is meant for a
1:02:481 hour, 2 minutes, 48 secondsuser. For example, as I talked about in your default error handling logic instead of throwing a 500 and attaching whatever message that bubbles up from
1:02:561 hour, 2 minutes, 56 secondsyour lower layers add 500 and in the message just say something went wrong.
1:03:011 hour, 3 minutes, 1 secondSince if you have reached 500 which is a default error handling mechanism which means that in the previously you have
1:03:091 hour, 3 minutes, 9 secondstried to check whether it is a validation layer whether it is a uniconent validation error whether it is a business error etc etc you have checked all the different kinds of
1:03:181 hour, 3 minutes, 18 secondserrors and finally you have reached this stage where you don't really know what kind of error that is. So for that kind
1:03:251 hour, 3 minutes, 25 secondsof situation you don't really want your user to know what kind of error was thrown. So it most probably has some kind of internal details in the error
1:03:331 hour, 3 minutes, 33 secondsmessage and that is why in the default error handling logic you always want to have a generic message something like
1:03:401 hour, 3 minutes, 40 secondssomething went wrong or the default error message in most library which is
1:03:471 hour, 3 minutes, 47 secondsinternal server error that is one aspect the second aspect is let's say we are dealing with a authentication or
1:03:551 hour, 3 minutes, 55 secondsauthorization module let's say it is a login endpoint you are expecting expecting an email and password and after you get the email and password
1:04:041 hour, 4 minutes, 4 secondsfrom the post request body you'll take that you'll check from the email whether a user exists or not if the user does
1:04:101 hour, 4 minutes, 10 secondsnot exist you'll send an error and then if the user exists you proceed you check whether the password is correct or not if the password is correct you'll throw
1:04:191 hour, 4 minutes, 19 secondsan error etc etc that's what comes to our mind when we think about a login endpoint but here also when we are
1:04:281 hour, 4 minutes, 28 secondstalking about error handling Something that you have to keep in mind is authentication is one of the most targeted modules in most of the apps
1:04:351 hour, 4 minutes, 35 secondsthat attackers malicious users usually like to target. So in this case you have to follow some of the security
1:04:431 hour, 4 minutes, 43 secondspractices. This particular resource which is called OAS cheat sheet. This resource has good practices and advices
1:04:511 hour, 4 minutes, 51 secondsfor a lot of different kinds of workflows. For example, authentication, you'll get these different different advices that don't do this, don't do
1:05:001 hour, 5 minutesthis, this will compromise your platform in this way, this will compromise your users in this way, etc. So, you can follow some of the security practices
1:05:081 hour, 5 minutes, 8 secondswhatever is relevant to your use case from a a resource like this. But uh the whole idea is let's say we are talking about a sign-in endpoint or a login
1:05:171 hour, 5 minutes, 17 secondsendpoint and in the first step you took the email which was provided in the body and you checked that whether a user with
1:05:241 hour, 5 minutes, 24 secondsthis particular email exists or not. So if the user does not exist with that email instead of saying a user with this
1:05:321 hour, 5 minutes, 32 secondsemail does not exist you should return an error response which says that invalid username or password invalid
1:05:391 hour, 5 minutes, 39 secondsemail or password so that we can avoid scenarios scenarios like let's say you have a malicious user who is trying to
1:05:461 hour, 5 minutes, 46 secondsbypass some of the accounts of our legit users or harmless users. So what strategy they are trying to come up
1:05:551 hour, 5 minutes, 55 secondswith? So they are trying different different email addresses and with various passwords. If you are returning
1:06:031 hour, 6 minutes, 3 secondsvery detailed error messages like a user with this email does not exist or your password is incorrect then what they can
1:06:121 hour, 6 minutes, 12 secondsdo they can implement a step-by-step approach for this attack. And what they can do first they will try different
1:06:191 hour, 6 minutes, 19 secondsdifferent emails with a single password and for each email they'll keep getting this message that a user with this email does not exist a user with this email
1:06:281 hour, 6 minutes, 28 secondsdoes not exist and finally when they hit an email for which a user exists since
1:06:341 hour, 6 minutes, 34 secondswe are naively returning error messages they will get an error message saying that your password is incorrect since
1:06:421 hour, 6 minutes, 42 secondsthey are able to find an email for which a user already exists in our platform.
1:06:481 hour, 6 minutes, 48 secondsNow they are getting an error message which says that your password is incorrect and now they have an email
1:06:551 hour, 6 minutes, 55 secondswhich they know that a particular user exist with this email. Now they can try different different passwords uh common
1:07:021 hour, 7 minutes, 2 secondspasswords which have better chances of getting a hit and with that they are able to compromise the security of our
1:07:111 hour, 7 minutes, 11 secondsplatform. So just using error messages just using the weakness in our error handling mechanism attackers malicious
1:07:191 hour, 7 minutes, 19 secondsusers can compromise our security and the security of our users. So that is the reason try to follow security best practices when it comes to error
1:07:271 hour, 7 minutes, 27 secondsmessages. And the second thing which comes to mind is especially in the aspect of security is logs. On a very
1:07:351 hour, 7 minutes, 35 secondshigh level, the idea is try to not expose the sensitive information like
1:07:411 hour, 7 minutes, 41 secondsuser's email, users passwords, their API keys or their credit card numbers, etc.,
1:07:481 hour, 7 minutes, 48 secondsetc. in your logs, logs which you think are limited to your own servers, your own infrastructure, which are not
1:07:551 hour, 7 minutes, 55 secondsgetting leaked to any kind of external malicious user. But that's not how it always works. In most of the major data
1:08:051 hour, 8 minutes, 5 secondsbreaches, what happens since major companies use external services, multiple services to manage their logs because for a particular company which
1:08:141 hour, 8 minutes, 14 secondshas a fair amount of user traffic, they generate hundreds of GBs of logs every day, right? And they have to use
1:08:211 hour, 8 minutes, 21 secondsmultiple services, storage services, analysis services, observability services, different kinds of services to manage their logs efficiently. So what
1:08:291 hour, 8 minutes, 29 secondshappens in these major data breaches the company's logs gets leaked and from these logs if they are not following
1:08:371 hour, 8 minutes, 37 secondsbest security practices like not logging users credit card numbers not logging users emails not logging users passwords
1:08:441 hour, 8 minutes, 44 secondsAPI keys etc etc that detail gets leaked and hundreds of malicious users have access to them in case of errors let's
1:08:521 hour, 8 minutes, 52 secondssay authentication error occurs you should not log any sensitive information about the user always log user's ID ID
1:08:591 hour, 8 minutes, 59 secondsinstead of their email and only correlation ID so that you have enough context. That's pretty much all I have
1:09:051 hour, 9 minutes, 5 secondsto say about error handling and creating fall tolerant systems. This is mostly theory just a couple of ways of looking
1:09:131 hour, 9 minutes, 13 secondsat systems and making the systems more robust and keeping our mind open for different kinds of errors and different kinds of error handling mechanisms.

Sync to video time
```
