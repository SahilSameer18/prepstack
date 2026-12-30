# Video 01 — Roadmap for backend from first principles

- Creator: Sriniously.
- Playlist entry/source label: 1 / 1.
- Video ID: `0Rwb4Xmlcwc`.
- Canonical source: https://www.youtube.com/watch?v=0Rwb4Xmlcwc
- Supplied link: https://www.youtube.com/watch?v=0Rwb4Xmlcwc&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=1&t=420s
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 31:24 (owner-supplied playlist metadata).
- Provenance: complete text copied from the owner's attached `Pasted text.txt`; the source filename and video link identify this intake. The supplied link seeks to 07:00, while the transcript begins at 00:00.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: Roadmap intro
0:000 secondsbackend engineering is a very wide scope and when I say backend engineering it is
0:077 secondsmuch more than building a set of crud apis the way I think backend engineering is about building reliable scalable fall
0:1515 secondstolerant and maintainable code bases and efficient systems and if one were to start today
0:2525 secondsto learn back in development there are a lot of resources and at least 1,00
0:3131 secondsresources but how do you decide what to learn how do you prioritize how do you see the big picture when and how all
0:3939 secondsthese different concepts come together and this is the reason it takes people years to get their head around a lot of these Concepts and principles because
0:4848 secondspeople primarily start with a limited scope of training uh whether it is from a college or a boot camp or a simple cop
0:5656 secondscourse and they eventually build onp top of that with trial and error and with help of other developers over time now I
1:041 minute, 4 secondsam a backend engineer and I have faced this struggle initially when I started out I had to constantly search for
1:121 minute, 12 secondsresources learn from other developers I have read a lot of books on backend development I have studied hundreds of
1:191 minute, 19 secondsopen- source code bases to see how people in the industry are building stuff and it was a very timec consuming
1:261 minute, 26 secondsprocedure and the second problem is people start with backend development from a particular language or Frameworks
1:341 minute, 34 secondspoint of view it could be Express or spring boot or Ruby on Rails and the problem with that is you look at the
1:431 minute, 43 secondsproblems that you solve with the lens of your particular language and ecosystem and there are blind spots in that let's imagine you have to switch to a
1:521 minute, 52 secondsdifferent language let's say you were working with rubyan rails for years and one day your company decided to migrate to golang for performance reasons in
2:002 minutesthat situation how much of your knowledge can you transfer if you don't understand the underlying systems so
2:082 minutes, 8 secondshere I have decided to put together a comprehensive list of videos which are based on foundational concepts of a backend system and these are from
2:172 minutes, 17 secondsvarious books that I've read over the years the open source code base we'll start with a very high level understanding of how backend systems
Chapter 2: A high-level understanding
2:242 minutes, 24 secondswork behind the scenes we'll look at how request from browser flows through different hops the network firewalls
2:312 minutes, 31 secondsover the internet and how it is routed to our backend server that is situated in a remote AWS server and how it
2:392 minutes, 39 secondsresponds to that request and we'll look at what the response looks like and that should give us a pretty vivid idea of
2:472 minutes, 47 secondshow systems communicate how a client communicates with a server and how the server responds from there we'll move to
Chapter 3: HTTP protocol
2:532 minutes, 53 secondsunderstanding HTTP protocol what is the role it plays and how the communication is established through HTTP and how HTTP
3:033 minutes, 3 secondsraw messages look like and what are the HTTP headers what are the role of the headers the different types of headers like request headers or representational
3:123 minutes, 12 secondsheaders General headers and security headers and we'll look at different types of HTTP methods like get method post put delete and when to use them and
3:213 minutes, 21 secondswhat are the semantics and what are the principles behind them we'll look at what is the cost flow and how does it
3:283 minutes, 28 secondswork we'll look at how simple request defers from a pre-flight request and how a pre-flight request FL looks like from our browser to the server and back to
3:363 minutes, 36 secondsour browser we'll look at HTTP responses the structure of it and different status codes that server returns and when to
3:443 minutes, 44 secondsreturn which type of code and what are the most commonly used HTTP status codes then we'll look at HTTP caching what are the different types of caching
3:533 minutes, 53 secondstechniques using HTTP we have eags we have uh max age headers then we'll look at the differences between http 1. 1 and
4:004 minutesHTTP 2.0 and HTTP 3.0 and what are the differences between them we will look at how content negotiation looks like between client and server using
4:084 minutes, 8 secondsdifferent headers we'll see how persistent connections work in HTTP we'll look at HTTP compression different types of compression techniques like
4:154 minutes, 15 secondsgzip and deflate and BR and which is the commonly used technique we'll see the security aspect of it the SSL TLS and
4:244 minutes, 24 secondshtps then we'll move on to routing how routing Maps URLs to server side logic and what is the connection between routing and HTTP methods different
Chapter 4: Routing
4:324 minutes, 32 secondscomponents of routes like path parameters and query parameters different types of routes static routes Dynamic routes nested routes
4:404 minutes, 40 secondshierarchical routes catchall Wild Card routes and regular expression based routes how to do API versioning using HTTP different types of versioning
4:484 minutes, 48 secondstechniques we'll see what is the best way to deprecate it outout and what are the best practices in the industry we look at the benefits of Route grouping
4:554 minutes, 55 secondsand how it helps with versioning permissions and shared middleware we'll see how to secure routes how to optimize route matching performance then we'll
Chapter 5: Serialisation and deserialisation
5:045 minutes, 4 secondsmove on to serialization and der serialization this basically means how before sending it over to the network our server translates the data into a
5:125 minutes, 12 secondsparticular format and after receiving the data from uh let's say client over the internet and how and how it translates the data received from the
5:215 minutes, 21 secondsclient over the internet to its own native format that is called DC realization and we will see what is the need of it and how it helps with the
5:285 minutes, 28 secondsinteroperability standard the different formats that are used in serialization der serialization we have text based formats which is Json or XML we have
5:375 minutes, 37 secondsbinary formats which is prot off and what are the performance differences between these two and when to use which one we'll look at how different
5:455 minutes, 45 secondsprogramming languages Implement serialization and der serialization we will explore a popular text based format for serialization and der serialization which is Json the structure of Json the
5:545 minutes, 54 secondsdifferent data types like strings numbers booleans arrays and objects how realization of nested objects and collections are handled in Json how DC
6:026 minutes, 2 secondsserializing into data structures the native data structures works like in let's say python dictionary or goang structs or JavaScript object what are
6:116 minutes, 11 secondsthe common errors while dealing with Json like handling missing or extra Fields dealing with null values or date serialization issues and time zone
6:196 minutes, 19 secondsissues and how to implement custom serialization while before sending or serializing data into Json we'll look at
6:276 minutes, 27 secondserror handling and serialization der serialization for example invalid data data conversion errors unknown Fields look at the security concerns if it like
6:346 minutes, 34 secondsinjection attacks why to do validation before DC realization and validating Json schemas before processing data
6:426 minutes, 42 secondsusing Json schema validation we'll see the performance aspect of it like reducing the serialized data through compression and eliminating unnecessary
6:506 minutes, 50 secondsFields like serialization performance between text based and binary formats like Json versus protuff the tradeoffs between readability and performance
6:586 minutes, 58 secondsbecause in text based format you can easily check the payload and see that does not work the same in binary formats but binary formats are faster so when
7:077 minutes, 7 secondsyou you use a binary format and when you use a text Bas format that is a valid trade-off then we'll move to authentication and authorization why do we use it different types of
Chapter 6: Authentication and authorisation
7:167 minutes, 16 secondsauthentication like State full State L we have basic authentication better token authentications we'll look at sessions jws cookies we'll Deep dive on
7:257 minutes, 25 secondsoo protocol and open ID connect we'll see how API keys work how multiactor authentications work what is salting
7:337 minutes, 33 secondshashing and different cryptographic techniques used in authorization we'll explore aack rback reback we'll look at
7:407 minutes, 40 secondswhat are the best practices in security like securing cookies avoiding csrf xss mitm like audit logging which basically
7:497 minutes, 49 secondsmeans recording authentication authorization events for Audits and monitoring failed login attempts privilege escalation and access to
7:577 minutes, 57 secondssensitive resources we'll look at a skating authenticated related error messages preventing information leakage to attackers through detailed error
8:048 minutes, 4 secondsmessages like handling edge cases for example consistency in responses across different failure modes like rate limiting and account lockout we'll see
8:128 minutes, 12 secondshow to avoid timing attacks for example attackers can exploit time differences in error responses to infer valid credentials for example an error for a
8:218 minutes, 21 secondswrong password might take longer than an error for a valid username because to check for a password you have to do some kind of hashing uh or uh some use some
8:318 minutes, 31 secondskind of cryptographic technique which takes a little bit of time so people can General the tiny bit of timing difference between them and guess
8:408 minutes, 40 secondspasswords even though that's very difficult but we don't want to keep any security Halls then the next topic we'll explore is validation and transformation
Chapter 7: Validation and transformation
8:488 minutes, 48 secondsthe different types of validation like syntactic validation for example checking whether resting is a email or not whether it is a valid phone number
8:558 minutes, 55 secondsor not or whether it is a valid date format or not there is semantic valid for example a date uh a date of birth
9:029 minutes, 2 secondscannot be in the future or the age of a person should be between one and 120 these are called semantic validations
9:109 minutes, 10 secondsthen we have type validation for example checking the input values match expected types whether it is a string or not whether it is an integer or not whether
9:199 minutes, 19 secondsit is an array or not whether it is an object or not these types of checks are called type validation we'll see what are the best practices for validation
9:269 minutes, 26 secondswhat is the difference between client side validation and what is the of server side validation the importance of server side validation even if client side validation is already implemented
9:359 minutes, 35 secondsbecause client side validation improves user experience by providing instant feedback but server side validation is the true security implementation because
9:439 minutes, 43 secondsthat is the gateway to your business logic we'll look at the importance of failing fast by reducing unnecessary processing by returning early and we'll
9:519 minutes, 51 secondslook at uh why to keep consistency between front end validation and backend validation then there is Transformations for example type casting converting
9:599 minutes, 59 secondsstring to number or number to string because uh in query parameters or path parameters whatever we receive is a string but let's say we are expecting an
10:0810 minutes, 8 secondsID field which is a number so before we send it to our handlers we have to convert that string into a number so that step is called a transformation which we have to take care of in our
10:1710 minutes, 17 secondsvalidation Pipeline and different date formats for example the front end might send a different format or we might be
10:2310 minutes, 23 secondsexpecting a time stamp so that also has to taken care of in the validation pipeline then there is normalization for
10:3110 minutes, 31 secondsexample converting an email to lower case or trimming white space from a string or adding country code to a phone number these are called normalizations
10:3910 minutes, 39 secondsthen there is sanitization for security issues for example we have to sanitize a string that is submitted by the user to
10:4610 minutes, 46 secondsprevent attacks like SQL injection then there is complex validation Logic for example relationships let's say User submitted a form and it has two Fields
10:5510 minutes, 55 secondsone is password and another is confirm password so we have to check whether the two strings are the same or not so that is a relationship based validation then
11:0411 minutes, 4 secondsthere is conditional validation so let's say in the form there are two Fields one is partner name and the second is
11:1111 minutes, 11 secondsmarried which is a Boolean true or false so a partner field might only be required if the married is true so that is a conditional validation so these
11:2011 minutes, 20 secondskinds of checks we have to do then there is chain validation like converting a string to lower case then roving special characters and then checking its length
11:2811 minutes, 28 secondsthen we'll look at error handling in validation like sending meaningful error messages to front end so that the user can fix them and aggregating all
11:3511 minutes, 35 secondsvalidation errors in one response for client side display or Aus skating error messages so instead of saying invalid password we'll have to say invalid
11:4311 minutes, 43 secondscredentials to prevent different types of attacks then we will see how to gracefully handle failed Transformations for example an invalid Json and a failed
11:5211 minutes, 52 secondsdate conversion and how to let the user know in a meaningful message then we'll look at the performance trade-offs of validation and how to optimize it by
12:0012 minutesreturning early avoiding redundant validations then our next topic is going to be middleware we'll look at what is a
Chapter 8: Middlewares
12:0812 minutes, 8 secondsmiddleware and when to use them what are the common use cases of middlewares the role of a middleware in a request cycle for example a pre-quest middleware or a
12:1712 minutes, 17 secondspost response middleware the flow of middlewares for example techniques like chaining a middleware is executed in a sequence passing control to the next
12:2412 minutes, 24 secondsmiddleware until request reaches its final Handler how to order middleware is appropriate for example we have to go in this order we have to log the request we
12:3212 minutes, 32 secondshave to check whether the user is authenticated or not we have to do validation and we have to do route handling and then we have to do error
12:4012 minutes, 40 secondshandling so this order matters in middleware flow we'll see how the next function Works in middleware and exiting
12:4712 minutes, 47 secondsmiddleware early how middleware can SE circuit the request pipeline by handling 404 errors we'll look at some of the common middlewares like security
12:5512 minutes, 55 secondsmiddlewares which add security headers like X content type or strict Transport Security or content security policy or
13:0213 minutes, 2 secondsmiddlewares which add appropriate course headers to every single request or response and middleware to avoid csrf
13:1013 minutes, 10 secondsattack middleware to rate limit then we have authentication middleware to reuse the route protecting logic across our
13:1813 minutes, 18 secondsapps then we have logging and monitoring middlewares for request logging or structur logging for observability or easier debugging in production then we
13:2613 minutes, 26 secondshave error handling middlewares which catches and form mats application Level errors for consistent API responses then we have compression or performance
13:3413 minutes, 34 secondsrelated middlewares which basically compresses response bodies to reduce the size of data sent over the networks then we have data passing middleware passing
13:4113 minutes, 41 secondsincoming request bodies like Json URL encoded forms and file uploads handles multiplatform data for the file uploads then we'll look at the performance and
13:4913 minutes, 49 secondsscalability aspect of middleware like what are the best practices to keep middlewares lightweight and efficient ensuring middleware is applied in the
13:5713 minutes, 57 secondscorrect order or how how middleware order can affect the performance and security of the application the next topic is going to be request context
Chapter 9: Request context
14:0514 minutes, 5 secondsrequest context basically means the metadata that is often passed through application middlewares controllers and
14:1214 minutes, 12 secondsservices it is kind of a request coped State right the state is only valid for that request so here we'll explore the
14:2014 minutes, 20 secondslife cycle of a request maintaining State for the duration of a request sharing data across different layers of the application without coupling how
14:2814 minutes, 28 secondscontext provides a temporary request scoped State we look at what are the different components of a request context the request metadata for example
14:3514 minutes, 35 secondsthe HTTP method the URL headers the query parameters and the body and there is the session and user information for example in the authentication middleware
14:4314 minutes, 43 secondswe fetch the user information and then we add it to the request context so for that request scope the users information is injected into the context then we
14:5214 minutes, 52 secondshave tracking and loging information like unique request IDs or Trace IDs then we have request specific data like custom data in injected during the
14:5914 minutes, 59 secondsrequest life cycle like caching data permission checks we'll look at what are the use cases for example authentication rate limiting tracing logging we'll
15:0715 minutes, 7 secondsexplore the connection between middlewares and request contexts we'll see what are the different types of timeouts the request timeouts custom timeouts cancellation signals we'll see
15:1515 minutes, 15 secondswhat are the best practices like keeping it lightweight to prevent memory overhead ensuring context data is cleaned up after request life cycle to prevent memory leaks avoiding tightly
15:2415 minutes, 24 secondscoupling components through context or over relying on it for passing data then we'll move to handlers and controllers the MVC pattern and what handlers and
Chapter 10: Handlers, controllers and services
15:3215 minutes, 32 secondscontrollers and services the responsibilities of all of them and reducing code with middleware then we have centralized error handling in
15:3915 minutes, 39 secondshandlers and consistent success and error message formats and how to implement them in controllers then we'll look at the different types of crud
Chapter 11: CRUD deepdive
15:4715 minutes, 47 secondsoperations like how cud operations map HTTP methods and what are the common apis associated with each method for example post method is usually used for
15:5615 minutes, 56 secondscreation and submissions and the status code is usually 2011 created or a400 if it's a bad request and get requests are
16:0516 minutes, 5 secondsusually associated with fetching a list of resources or fetching a single resource and we have put and Patch to update resources and delete to delete
16:1416 minutes, 14 secondsresources we look at how to implement pagination and how to implement a search API how to do sorting and how to do
16:2116 minutes, 21 secondsfiltering and we'll see what are the best practices for example strict validation consistent response formatting limiting payload redacting
16:2916 minutes, 29 secondssensitive Fields error handling authentication and authorization then we'll explore what is the restful architecture and what are the best
Chapter 12: RESTful architecture and best practices
16:3616 minutes, 36 secondspractices for implementing rest apis the principle of Designing apis around resources and sticking to sttp semantics
16:4416 minutes, 44 secondsand best practices for filtering and pagination uh what are the different types of versioning like URI versioning header versioning query string media
16:5216 minutes, 52 secondstype we'll see how to design apis with open API spec in mind you'll see content negotiation capturing exceptions and
16:5916 minutes, 59 secondsproviding meaningful messages supporting client side caching e taxs and optimizing large requests and responses after that we'll move on to a very
Chapter 13: Databases
17:0817 minutes, 8 secondsimportant topic which are databases in databases we'll look at relational and non-relational what are the differences and to when to use which we look at some
17:1617 minutes, 16 secondsof the theoretical Concepts like acid and cap theorem we'll take a look at basic quering and joints and database design best practices like schema design
17:2517 minutes, 25 secondsindexing we look at different optimization methods like query optimization caching connection pooling then we have data Integrity like
17:3317 minutes, 33 secondsconstraints and validations transactions and concurrency we'll see how ORS work whether to use an orm what are the
17:4017 minutes, 40 secondstradeoffs and we'll look at what are database migrations that we'll move on to business logic layer which is also called BL what is the role of it what
Chapter 14: Business logic layer (BLL)
17:4817 minutes, 48 secondsare the different layers of a request cycle for example we have validation layer we have routing we have middlewares and we have handl and controls which all of them fall under
17:5717 minutes, 57 secondspresentation layer because they they deal with users data whether it is accepting users data or sending a user
18:0418 minutes, 4 secondsdata so those are part of a presentation layer after that we have business logic layer which is the middle one which
18:1118 minutes, 11 secondsdeals with our Core Business logic and after that we have the data access layer which deals with databases perform
18:1918 minutes, 19 secondssquaring or inserts or deletions and business logic layer uses the data access layer behind the scenes we'll look at different design principles like
18:2618 minutes, 26 secondsseparation of concerns single responsibility open close dependency inversion what are the components of a business logic layer for example we have
18:3318 minutes, 33 secondsServices we have domain models which represent core entities like a user or an order then we have business tools then we have business validation logic
18:4218 minutes, 42 secondswe'll look at service layer design best practices we'll look at how to handle errors properly and how to propagate those errors from our service layer to
18:5018 minutes, 50 secondsour presentation layer after that we have caching we'll discuss what is the need of caching and how it differs from database persistence what are the different types of caching we have
Chapter 15: Caching
18:5818 minutes, 58 secondsmemory caching browser caching database caching and what is the need of client side caching and server side caching the different caching strategies for example
19:0619 minutes, 6 secondscash aside right through right behind or right back read through the different cash eviction strategies for example lru
19:1419 minutes, 14 secondslfu TTL and fifo need for cash invalidation like manual Cash invalidation Time To Live invalidation or event bash invalidation the different
19:2319 minutes, 23 secondslevels of caching level one which is in memory level two which is Network distributed and there is is the hierarchical caching which combines
19:3219 minutes, 32 secondslevel one and level two caching strategies where frequently used data is stored in a fast small cach which is the level one cache and the less frequently
19:4019 minutes, 40 secondsused data is stored in a slower or large cach which is the level two cache we'll see how caching for web apps looks like that is caching static assets or caching
19:4819 minutes, 48 secondsAPI responses using headers we'll see how to cach with databases for example query caching like storing the results
19:5519 minutes, 55 secondsof heavy joints in redis and look at Cash hit and cash Miss ratio and how to optimize them after that we'll move on
Chapter 16: Transactional emails
20:0420 minutes, 4 secondsto transactional emails what are the use of them what are the common use cases the anatomy of a transactional email the subject the preheader the body header
20:1220 minutes, 12 secondsmain content CTA footer and how to personalize with different Dynamic parameters then we have task queuing and scheduling what are the common use cases
Chapter 17: Task queuing and scheduling
20:2120 minutes, 21 secondsfor example queuing might be used for sending emails or processing image files and third party API integration like Payment Processing or web hooks or
20:2920 minutes, 29 secondsoffloading heavy computation like badge processing for example a user clicks a button to clear all my data so to clear
20:3620 minutes, 36 secondsall the users data we have to call we have to execute different queries for different tables to clear all the users data and that might take some time so
20:4520 minutes, 45 secondsinstead of blocking the request we return the response instantly and we trigger a background job by pushing into the task Cube we'll look at scheduling
20:5220 minutes, 52 secondswhat are the use cases for example for example running database backups recurring notifications and reminders data synchronization or maintenance
21:0121 minutes, 1 secondrelated issues for example clearing logs or caches the different components of a task Q There is the producer Q consumer
21:0921 minutes, 9 secondsbroker backend the flow of a task dependency for example it might be chain dependency or it might have parent child
21:1621 minutes, 16 secondsrelationship we look at task groups executing multiple task concurrently and waiting for all of them to complete at the same time we look at how to handle
21:2321 minutes, 23 secondserrors and Implement retries in task use we'll look at task prioritization and and rate limiting for example giving importance to task like Payment
21:3121 minutes, 31 secondsProcessing before you process task like sending notifications after that we'll move on to elastic search why do we use elastic search and how does it work
Chapter 18: Elasticsearch
21:3921 minutes, 39 secondsbehind the scenes the different techniques that are used for example inverted index term frequency and inverse document frequency segments and
21:4621 minutes, 46 secondsshards what are the use cases of elastic search for example providing a type ahead experience or log analytics or social media search for example full
21:5521 minutes, 55 secondstext search for user profiles posts comments we'll see how to create and manage indexes we'll see how to search and query different types of searching
22:0322 minutes, 3 secondsbasic searching full text search relevance scoring we'll see how to optimize search performance by tweaking text versus keyword Fields understanding
22:1022 minutes, 10 secondsanalyzers and boosting and pagination we'll take a look at some of the advanced search patterns for example filtering aggregation fuzzy search then
22:1822 minutes, 18 secondswe'll see how kibana works and how to use elastic search in a user friendly way and different best practices for example defining field mappings
22:2622 minutes, 26 secondsexplicitly optimizing the number number of shards indexing data in batches and avoiding wild cards then we have error handling the different types of errors
Chapter 19: Error handling
22:3522 minutes, 35 secondsin our apps could be syntax errors runtime errors logical errors and different error handling strategies for
22:4122 minutes, 41 secondsexample fail safe or fail fast graceful degradation or prevention of Errors different practices for error handling for example catching early not
22:4922 minutes, 49 secondsswallowing errors custom error types failing gracefully logging errors and using stack traces we'll look at how Global error handlers work we'll see how
22:5722 minutes, 57 secondsto appropriate handle user facing errors like providing friendly error messages and providing actionable feedbacks we'll see the importance of monitoring and
23:0523 minutes, 5 secondslogging in error handling and different tools like Sentry or elk stack and different error alerts like email based
23:1423 minutes, 14 secondsalerts and slack based alerts after that we have config management what is exactly config management and how does
Chapter 20: Config management
23:2023 minutes, 20 secondsit help with flexibility and decouples environment specific settings from application logic and what are the use cases for example example different
23:2923 minutes, 29 secondsenvironments using config management safely managing sensitive data such as API Keys database passwords and private certificates dynamically enabling and
23:3823 minutes, 38 secondsdisabling features without changing codebase what are the best practices of config management different types of configs for example static configs like
23:4623 minutes, 46 secondsDB credentials and API end points Dynamic configs like feature Flags rate limits and sensitive configs like
23:5323 minutes, 53 secondscredentials tokens secrets and different sources of configs for example it could be EnV file or Json or yaml and what are
24:0124 minutes, 1 secondthe differences between using environment variables versus command line Flags versus static files after that we have logging monitoring and
Chapter 21: Logging, monitoring and observability
24:0924 minutes, 9 secondsobservability a very important topic we'll see what are the differences between logging tracing monitoring and observability the different types of
24:1624 minutes, 16 secondslogging like system logging application access security logs the different levels of logs like debug info one error
24:2424 minutes, 24 secondsfatal and we'll see the difference between structured logging and un structure logging and the best practices for logging like centralized logging log
24:3324 minutes, 33 secondsrotation and retention contextual and meaningful logs and avoiding sensitive data like passwords and API Keys then we will look at monitoring different types
24:4124 minutes, 41 secondsof monitoring like infrastructure monitoring application performance monitoring uptime monitoring the different tools that are used in monitoring like Prometheus grafana and
24:5024 minutes, 50 secondshow to manage alerts and notifications by defining thresholds creating alerts and avoiding alert fatigue by only
24:5724 minutes, 57 secondscreating action alerts and ensuring that alerts are meaningful and necessary then we'll take a look at observability the three pillars of observability which are
25:0625 minutes, 6 secondslogs metrics and traces the best practices around it the security and compliance of log management after that we'll move on to graceful shutdown why
Chapter 22: Graceful shutdown
25:1425 minutes, 14 secondsdo we need graceful shutdown and how does it work behind the scenes what are the different use cases for example you might need it when server restarts or or
25:2325 minutes, 23 secondsscaling in Cloud environments or microservices or long running jobs how it works like signal handling sigor signant and sill signals what are the
25:3225 minutes, 32 secondsdifferent steps of graceful shutdown for example it starts with capturing a signal and then it stops accepting requests then it completes an inflight
25:4125 minutes, 41 secondsrequests and then it closes external resources like database connections or any open files Etc and at last it
25:4825 minutes, 48 secondsterminates the app after that we'll move on to security the different aspects of security in a backend code base avoiding different security attacks like SQL
Chapter 23: Security
25:5625 minutes, 56 secondsinjection no SQL injection xss csrf broken authentication insecure deserialization and principles of a
26:0426 minutes, 4 secondssecure software design for example least privilege defense in depth fail secure defaults separation of Duties security
26:1126 minutes, 11 secondsby Design then we'll look at the importance of input validation and sanitization and rate limits and content security policy course and same side
26:2026 minutes, 20 secondscookie and the importance of monitoring events after that we have scaling and performance the different metrics of performance like response time resource
Chapter 24: Scaling and performance
26:2826 minutes, 28 secondsutilization identifying bottlenecks caching and database optimization for example avoiding n plus1 query problems
26:3526 minutes, 35 secondsand ensuring proper use of joints and using lazy loading where appropriate then we have using database indexes to
26:4226 minutes, 42 secondsspeed of read operations on frequent VAR Fields like indexing foreign keys or search Fields how to process data in batches to minimize database load and
26:5126 minutes, 51 secondsimprove performance for large data sets how to avoid memory leaks like closing file handles database connections or cleaning of after a long process
26:5926 minutes, 59 secondsminimizing Network overhead by reducing payload size and using compression we'll look at how to do performance testing and profiling we look at some of the
27:0727 minutes, 7 secondsbest practices for writing performant code like focusing on writing clear and maintainable code first without premature optimization and writing
27:1527 minutes, 15 secondsmodular code to make it easier to optimize individual components without affecting the entire system ensuring that if a particular resources under
27:2227 minutes, 22 secondsload are unavailable the system degrades gracefully without crashing and how to offload non critical tasks like sending emails or logging to background
27:3127 minutes, 31 secondsprocesses or task use to free of resources for more critical operations then we have concurrency and parallelism what are the difference between
Chapter 25: Concurrency and parallelism
27:3927 minutes, 39 secondsconcurrency and parallelism and how concurrency helps in IO bound task and how parallelism helps in CPU bound tasks then we have object storage and large
Chapter 26: Object storage and large files
27:4727 minutes, 47 secondsfiles we'll look at some of the common use cases when we use object storage like awss 3 and how to manage large
27:5427 minutes, 54 secondsfiles with chunking and streaming and we'll look at multiart file uploads then we have realtime backend systems where we take a look at web sockets or servers
Chapter 27: Real-time backend systems
28:0328 minutes, 3 secondsand events and pubs of architecture to that we have testing and code quality here we take a look at different types of testing unit testing integration
Chapter 28: Testing and code quality
28:1228 minutes, 12 secondstesting end to end testing functional testing regression testing performance testing load and stress testing user acceptance testing security testing
28:2128 minutes, 21 secondswe'll take a look at what is test driven development how to automate test in cicd environments how to manage code quality with external linting and formatting
28:2928 minutes, 29 secondstools and what are the measures of code quality and coverage like quality metrics like cyclomatic complexity which measures complexity of a function by
28:3728 minutes, 37 secondscounting the number of possible paths through the code and we have maintainability index which basically quantifies how easy it is to maintain a
28:4528 minutes, 45 secondscode based on the complexity lines of code and other factors then we'll take a look at a very interesting set of principles which is called 12 Factor app
Chapter 29: 12 factor app
28:5328 minutes, 53 secondsafter that we'll move on to open API standards what is the need of this standards and why should we stick to it what are the benefits of it what are the
Chapter 30: OpenAPI standards
29:0229 minutes, 2 secondsuse cases like documentation Automation and the ecosystem surrounding it like Swagger Corden postmen and what is the
29:0929 minutes, 9 secondshistory the Swagger to open API transition and what are the different versions that are currently active and what are the key concepts of open API
29:1829 minutes, 18 secondsdocuments for example there is API pass the request and response definition there is parameters there is schemas and what is the structure of an OPN API
29:2729 minutes, 27 secondsdocument there is metadata there is paths there is components there is security definitions and there is responses we'll see what are the new
29:3529 minutes, 35 secondsfeatures of open API 3.0 and 3.1 what are the tools surrounding open API for example Swagger UI Cen Postman what are
29:4229 minutes, 42 secondsthe best practices like avoiding duplication and sticking to standards we'll look at a very interesting
29:4929 minutes, 49 secondsdevelopment method which is API First Development where you define your open API standard or write your open API spec first and then you start creating the
29:5729 minutes, 57 secondsapis after that we'll move on to web hooks what are the use cases of web hooks by like sending notification third party Integrations what are the
Chapter 31: Webhooks
30:0430 minutes, 4 secondsdifferences between API versus web hook for the same use case for example for API we might have to use polling which is client side initiated compared to web
30:1230 minutes, 12 secondshooks which is pushing is server initiated what are the key components of web hooks for example the web hook URL event triggers payload HTTP method the
30:2130 minutes, 21 secondsresponse handling what are the best practices surrounding web hooks like web hook signature verification like using http PS and quick response retry logic
30:3030 minutes, 30 secondslogging how to test web hooks with enro real world use cases like STP Payment Processing GitHub web hook slack Discord
30:3730 minutes, 37 secondsTWU Etc and at last we'll take a look at what are some devops Concepts and backend engineer should be familiar with for example some of the Core Concepts
Chapter 32: DevOps for backend engineers
30:4630 minutes, 46 secondslike continuous integration continuous delivery continuous deployment the devops practices like infrastructure is
30:5330 minutes, 53 secondscode config management Version Control the different tools surrounding devops for example creating containers with Docker or orchestrating container with
31:0131 minutes, 1 secondkubernetes and cicd pipelines and how to scale your service horizontal scaling versus vertical scaling and different
31:1031 minutes, 10 secondsdeployment strategies like red green deployment rolling deployment Etc and that's about it this is all the concepts
31:1731 minutes, 17 secondsthat we are going to cover in the next 30 or 40 videos so stay tuned

Sync to video time
```
