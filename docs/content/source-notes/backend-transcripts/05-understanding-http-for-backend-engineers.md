# Video 05 — Understanding HTTP for backend engineers, where it all starts

- Creator: Sriniously.
- Playlist entry/source label: 5 / 5 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 1:18:13 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `c6d49fd1-e63a-4157-bd44-ed18936f8401`), including its chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: Intro
0:000 secondsbackend is huge and if we start discussing every single component that could be part of it we will be stuck here for years so what we will do is we
0:088 secondswill only discuss those topics which are used in majority of the code bases let's say 90% of them with that in mind let's
Chapter 2: HTTP intro
0:1515 secondstalk about HTTP protocol the medium through which our browsers talk to our servers either to send data or to
0:2222 secondsreceive data from it and as I said there are a lot of other ways and protocols which clients and servers use to
0:2929 secondscommunicate with each other and HTTP being one of the most used ones we will focus on that now there are two ideas
0:3636 secondswhich are at the heart of HTTP protocol the first one being tessness what does it mean tessness basically means it has
0:4646 secondsno memory of past interactions so each HTTP request carries all the necessary information for the server to process it
0:5454 secondssuch as headers or URLs and methods which we will see in a bit and after the server responds it forgets about the request if a client makes another
1:021 minute, 2 secondsrequest the server treats it as a new and unrelated event and it also means self-contained requests since the server
1:101 minute, 10 secondsdoes not remember pass requests each request must include all the necessary data such as authentication tokens or
1:171 minute, 17 secondssession information to handle that specific interaction for example in the case of accessing a user profile the
1:241 minute, 24 secondsclient has to provide credentials like cookies or tokens on every request for for the server to know which user is
1:311 minute, 31 secondsrequesting the data so what are the benefits of that what are the benefits of this stateless model the obvious one
1:381 minute, 38 secondsbeing Simplicity stateless design simplifies server architecture because the server does not need to store session information which would
1:461 minute, 46 secondsotherwise require additional resources and complexity and it also means scalability stateless protocol makes it
1:541 minute, 54 secondseasy to distribute request across multiple servers because no single server need needs to keep track of a session and if the server crashes it
2:032 minutes, 3 secondsdoes not affect the state of a client interaction as there is no session or memory of a request that needs to be restored and having said that because
2:132 minutes, 13 secondsHTTP is stateless developers often Implement State management techniques like cookies or sessions or tokens to
2:202 minutes, 20 secondsmaintain continuity in interactions where needed like user logins or shopping cards and we'll explore those
2:282 minutes, 28 secondssoon in this series and the second idea is client server model in a typical HTTP request flow there is a client and there
2:362 minutes, 36 secondsis a server always the client typically is a web browser or an application which initiates the communication by sending a
2:442 minutes, 44 secondsrequest to the server the client is responsible for for providing all information needed by the server such as the URL of the resource or the headers
2:542 minutes, 54 secondsand everything and then there is a server which hosts resources like websites or
3:013 minutes, 1 secondapis or other content and waits for incoming requests from the clients when the server receives a request it
3:083 minutes, 8 secondsprocesses it and sends back the appropriate response such as a web page or data or error message or a Json file
3:173 minutes, 17 secondsor a text file or any other kind of content now the thing to remember here is HTTP protocol states that
3:243 minutes, 24 secondscommunication is always initiated by the client to get some kind of resp response by the server and throughout our
3:323 minutes, 32 secondsdiscussion we can go ahead and safely assume that HTTP and https are interchangeable because https to
3:413 minutes, 41 secondsoversimplify it just a more secure version of HTTP but the underlying principles are the same with more
3:483 minutes, 48 secondssecurity features like encryption and security certificates or TLS stuff like that which boarders too much into the
3:563 minutes, 56 secondsnetwork engineering domain also to send some kind of request or receive some kind of response first the client and
4:044 minutes, 4 secondsthe server need to establish some kind of connection mechanism right otherwise how are they going to communicate what
4:114 minutes, 11 secondsis the medium of the communication and for that sgtp uses TCP TCP which is a protocol which is a
4:204 minutes, 20 secondstransmission protocol essentially HTTP does not require the underlying transport protocol to be connection based it only requires it to be reliable
4:284 minutes, 28 secondsand not lose message messages at minimum presenting an error in such cases and among the two most common transport protocols on the internet which are TCP
4:374 minutes, 37 secondsand UDP TCP is considered to be more reliable HTTP therefore relies on the TCP standard which is connection based
4:454 minutes, 45 secondsnow this is called an OSI model which is often referred when we are talking about sending and receiving data over a
4:524 minutes, 52 secondsnetwork right and we as backend Engineers often deal with this layer the top layer the layer 7even application
5:015 minutes, 1 secondlayer and so a lot of discussions for example the recent one which we talked about the TCP handshake and establishing
5:105 minutes, 10 secondsconnections and TLS encryptions they often border into these layers so they are mostly network
5:195 minutes, 19 secondsengineering concepts of course it's it's good to know about those but if we start exploring those it'll be a rabbit hole
5:265 minutes, 26 secondsand we'll have to cover a lot of Concepts right so what we'll do is we'll focus on the application layer with a brief about you know what happens in the
5:355 minutes, 35 secondsnetor layer like as I said HTTP uses TCP and TCP uses something like a 3-way handshake which if you're curious about
5:445 minutes, 44 secondsyou can just look up and study more on that now throughout the years we had different versions of HTTP which kept
Chapter 3: Evolution of HTTP
5:525 minutes, 52 secondsredefining how clients and servers send and receive data right in sttp 1.0 each request opened a new connection this led
6:016 minutes, 1 secondto inefficiencies since a connection had to be established and closed for every request and response which slowed
6:076 minutes, 7 secondsperformance in HTTP 1.1 they introduced something called as persistent connections allowing multiple request
6:156 minutes, 15 secondsand responses over the same connection over the same TCP connection that was established before sending the request which significantly improved performance
6:236 minutes, 23 secondsit also added stuff like chunk transfer encoding and better caching mechanisms in SCP 2.0 they introduced multiplexing
6:326 minutes, 32 secondsallowing multiple requests or responses over a single collection it uses something called binary framing instead of text and supports header compression
6:406 minutes, 40 secondswith Edge pack or and server push allowing servers to send resources before the client requests them now in
6:476 minutes, 47 secondssttp 3.0 built on quick protocol a transport layer protocol over UDP right instead of TCP it is designed over UDP
6:566 minutes, 56 secondswhich improved performance with faster connection establishment reduce latency and better handling of packet loss it
7:047 minutes, 4 secondsalso continues to support multiplexing without head ofline blocking which is still an issue in HTTP 2.0 now again that's a rabbit hole if you get too much
7:137 minutes, 13 secondsinto the network stuff all we need to remember is that from all these discussions that client and servers
7:217 minutes, 21 secondsestablished some kind of network connection and messages are sent and received that's all you need to remember
Chapter 4: HTTP messages
7:297 minutes, 29 secondsfor now now that we mentioned message let's look at what HTTP messages look like request messages or response
7:367 minutes, 36 secondsmessages a request message is basically the one that is sent by the client and a response message is the one that is received by the client from the server
7:457 minutes, 45 secondsso this is what a request message looks like in HTTP and this is what a response message looks like I intentionally took
7:537 minutes, 53 secondsmore complex messages which had more parameters and so that we can cover different different components one by one so on a high level I'll just explain
8:028 minutes, 2 secondswhat is what in this right this part this is called a request method this is the resource URL the one we are
8:098 minutes, 9 secondsrequesting from the server this is the HTTP version which says we are using HTTP version 1.1 which is the currently
8:168 minutes, 16 secondsthe most used one this is the host right which is our domain the front ends domain and these
8:268 minutes, 26 secondsare this all of these things these are called headers right we will talk about headers soon there will be a blank line
8:348 minutes, 34 secondshere after all the headers to signify that the headers are over and body starts this is called a request body
8:428 minutes, 42 secondssome information the client wants to send to a server right and in the response message again we have the HTTP
8:518 minutes, 51 secondsversion have the status code and the value of the status code which basically means the status code 200 means okay
8:598 minutes, 59 secondsright and we have again some response headers after that there is a blank line and we have the response
9:079 minutes, 7 secondsbody so let's talk about HTTP headers first this is very important since it's the major part of the request here and
Chapter 5: Why do we need HTTP headers
9:169 minutes, 16 secondsthe responses on a high level what we can see is headers are basically key value pairs key value pairs of different different parameters that is sent over
9:259 minutes, 25 secondsrequest or received over a response that is the first definition and the next question is why do we need headers why
9:339 minutes, 33 secondsnot send the all these values in the you know the URL or we have this request body here why send why create a
9:419 minutes, 41 secondsdifferent section just for sending more information or more met data about the request or the response why create
9:499 minutes, 49 secondsanother level of abstraction and in order to understand that let's take a real life example we send Parcels right
9:569 minutes, 56 secondsciers and we receive them the address of about the phone number of the recipient and different details right the the
10:0410 minutes, 4 secondsstate the the PIN code and all of these things do we keep it inside the package
10:1110 minutes, 11 secondsor do we write it on top and we write it on top why because the one who is taking
10:1910 minutes, 19 secondsthe parcel from the sender and to the receiver they need to know different informations in order to
10:2610 minutes, 26 secondssuccessfully transmit the package through different modes of transmission and if we kept all those information
10:3510 minutes, 35 secondsinside the parcel they have to open that right and which does not make any sense but just for the sake of the example
10:4310 minutes, 43 secondsthey have to open that and they have to see who is the recipient again and again so let's say another person wants to see the address so again they have to open
10:5210 minutes, 52 secondsthat so keeping the metadata the address and the information of the recipient on top of the parel uh gives a quick way of
11:0211 minutes, 2 secondschecking different metadata about the package sdtp headers can be thought of something like that but they have more uses before we go into the use cases
11:1111 minutes, 11 secondslet's see what are some different kinds of headers that we see so as you can see there are a lot of different types of headers so can we categorize them can we
11:2011 minutes, 20 secondscategorize them and different types of headers so let's see the first category can be request headers which are sent by the client to the server to provide some
Chapter 6: Types of HTTP headers
11:2811 minutes, 28 secondskind of information about the request itself it could be user agent which identifies what kind of client is that
11:3511 minutes, 35 secondsit is a browser or it is a it is Postman or it is some kind of server or it's a
11:4211 minutes, 42 secondsmobile app we have authorization which sends different credentials like bar token to the server to identify the user
11:4911 minutes, 49 secondsyou have accept headers which provides informations like what kind of content we are expecting whether it is a Json whether it is a text whether it is an
11:5811 minutes, 58 secondsHTML file so request headers help server understand the client's environment its preferences and its capabilities then we
12:0712 minutes, 7 secondshave General headers which are used in both request and responses which have some metadata about the message itself
12:1512 minutes, 15 secondsfor example the date of the message and different caching mechanisms like no cache or max age and the connection
12:2412 minutes, 24 secondsinformation whether to keep it alive or to close it so General header have some kind of information about the request
12:3212 minutes, 32 secondsmessage or the response message then we have representation headers which primarily deal with the representation of the resource being transmitted
12:3912 minutes, 39 secondswhether it could be a request body or a response message the content type describes the media type of the request
12:4712 minutes, 47 secondsor the response it could be Json or it could be HTML the content length describ the size of the resource in bites the
12:5412 minutes, 54 secondscontent encoding specifies any encoding like G or D flare then we have eag a unique identifier which is mostly used
13:0313 minutes, 3 secondsfor caching so representation headers provides information about the body of the message or the response ensuring the
13:1013 minutes, 10 secondsclients and servers know how to interpret and process request or the response then we have security headers which are used to enhance the security
13:1813 minutes, 18 secondsof the request and response by controlling behaviors like content loading cookies and encryption hsts ensures that the client only
13:2613 minutes, 26 secondscommunicates with the server over https preventing protocol downgrade attack content security policy restricts the sources from which content like
13:3513 minutes, 35 secondsJavaScript or css and images can be loaded helping prevent cross site scripting attacks x-frame options prevents the web page from being
13:4313 minutes, 43 secondsembedded in iframe mitigating clickjacking attack X content type options ensures that the browser does not try to guess the mime type of the
13:5113 minutes, 51 secondscontent preventing MIM type sniffing attack that cookie with HTTP only or secure Flags secures cookies by making
13:5813 minutes, 58 secondsthem inaccessible with JavaScript and ensuring they are sent over https so security headers helps protect the
14:0514 minutes, 5 secondsclient and server from a variety of attacks by controlling how the browser behaves with resources and enforcing
14:1214 minutes, 12 secondssecurity policies now there are two ideas that we see here while talking about HTTP headers one is
14:1914 minutes, 19 secondsextensibility HTTP is highly extensible because headers can be easily added or customized without altering the
14:2714 minutes, 27 secondsunderlying protocol right we only have to add some kind of metadata and the whole flow of the interaction changes depending on that
14:3714 minutes, 37 secondsnow headers can be defined and used for various purposes making HTTP adaptable to new technologies and use cases for
14:4414 minutes, 44 secondsinstance security enhancements as we just talked about headers like strict Transport Security and Force Security connections custom headers developers
14:5114 minutes, 51 secondscan create custom headers like X custom header for specific application for their own use cases content negotiation
14:5914 minutes, 59 secondsthe accept and the accept language and accept encoding headers allows servers to serve different versions of the content depending on the client's
15:0715 minutes, 7 secondspreference so the next part is the idea of remote control sgtp headers act as kind of a remote control on the server
15:1415 minutes, 14 secondsside they allow the client to send instructions or preferences to the server influencing how the server
15:2215 minutes, 22 secondsresponds or processes requests for example content Ty negotiations clients can request specific formats using
15:3015 minutes, 30 secondsaccept header and the server can respond with the appropriate format if the client says I want the HTML format the server sends the HTML and if the client
15:3815 minutes, 38 secondssays they want Json then the server sends the Json format then caching and expiration control the server can use
15:4615 minutes, 46 secondsheaders like cach control or expires to control how long a resource should be cached by the client then authentication
15:5415 minutes, 54 secondsthe client can authenticate itself to the server through authorization header influencing Access Control decisions
16:0016 minutesright so these provide more capabilities on top of our messages which are very
16:0716 minutes, 7 secondsuseful in a lot of instances now we have some kind of idea about the headers in HTTP and we will explore them in more
16:1616 minutes, 16 secondsdepth when we are going through the demos let's move on to the next component of a HTTP message right the HTTP method HTTP methods exist to
Chapter 7: HTTP methods
16:2516 minutes, 25 secondsrepresent different kinds of actions that a CL client like a browser or an API consumer can request on a server
16:3316 minutes, 33 secondsinstead of every request doing the same thing methods Define the intent the keyword note here is the
16:4216 minutes, 42 secondsintent the intent of the interaction this gives clear semantic
16:4916 minutes, 49 secondsmeaning to each type of action and it is pretty intuitive in that sense we use get request to fetch some kind of data
16:5716 minutes, 57 secondsfrom the server and it should not modify anything on the server use post to create some data in the server and post
17:0417 minutes, 4 secondsrequest have a body which makes sense because how else would you send the user data to the server then we have
17:1217 minutes, 12 secondspatch which is used to update some data for example you have a users profile page where they can update their name
17:1917 minutes, 19 secondsand this also has a request body to send the data to the server we also have put which is also used to update data but
17:2917 minutes, 29 secondswhat sets it apart from patch is whatever data that comes in request body should completely replace the previous
17:3617 minutes, 36 secondsinstance basically patch can be thought of as an append action or a selective replacement while put is a complete
17:4317 minutes, 43 secondsreplacement even though a lot of times developers use put when they should be using patch and go against the semantics
17:5117 minutes, 51 secondsso the thumb rule is always use patch unless you have a specific use case for put then we have delete method and as
17:5817 minutes, 58 secondsthe name suggests we use this to delete some kind of resource from the server and one prevalent idea that we have in
Chapter 8: Idempotent vs non-idempotent
18:0718 minutes, 7 secondsthe context of HTTP methods is the idea of EMP poent and nonm poent and what the
18:1418 minutes, 14 secondsidea of important means is these HTTP methods can be called multiple times and
18:2118 minutes, 21 secondswe can expect the same kind of result for example we generally consider the methods get or put
18:3018 minutes, 30 secondsor delete in the category of it poent methods because just think about it
18:3718 minutes, 37 secondsyou're trying to fetch some data from the server right it does not matter how many times you fetch it the data should be same you should not be able to modify
18:4618 minutes, 46 secondsany kind of data in the server so get is obviously impotent and then we have put because put completely replaces the
18:5418 minutes, 54 secondsresource in the server so it does not matter how many times you replace an old with the new data it will the result
19:0219 minutes, 2 secondswill be the same right so that is also considered as important then we have delete you can only delete a resource
19:0919 minutes, 9 secondsfrom the server once because after that it is already deleted you cannot perform the action multiple times and expect different results right the result will
19:1719 minutes, 17 secondsalways be the same the resource can only be deleted once and then we have the idea of nonmutant usually we consider
19:2619 minutes, 26 secondspost request to be non important because once you submit a request to create some data let's
19:3419 minutes, 34 secondssay uh a user can create a note using your app right they submitted a post request to create a new note and the
19:4319 minutes, 43 secondsfirst time they submit the request the request goes through the response is successful and a new note is created and when they do it a second time we create
19:5219 minutes, 52 secondsa new note right there are two different results for the same kind of request so that's why we consider post to be a
20:0020 minutesnon-idempotent method because it produces different results for the same kind of request after all the sgtp
Chapter 9: OPTIONS method and CORS workflow
20:0820 minutes, 8 secondsmethods we have one other method which is called the options method and this has a very interesting use case which is
20:1520 minutes, 15 secondsused in the course flow right we discussed this before in brief the
20:2220 minutes, 22 secondscourse flow which is part of the same origin policy which browsers have now
20:2820 minutes, 28 secondsoptions method this method you probably won't use directly as a developer but you will see them once in a while in your browser network tab in pre-flight
20:3820 minutes, 38 secondsrequests so the options method is used to fetch the capabilities of the server for a cross origin request also known as
20:4720 minutes, 47 secondscourse which is used because browsers have same origin policy which means by default browsers follow the same origin
20:5520 minutes, 55 secondspolicy which restricts web pages from making requests to a domain different from theirs different from the one
21:0321 minutes, 3 secondsserving the web page and course is a security mechanism enforced by browsers to control how web applications interact
21:1221 minutes, 12 secondswith resources hosted on different domains which are cross origin and without course browsers block
21:2121 minutes, 21 secondsthe request made from a web application running on one origin like example.com to a different origin like API another
21:2921 minutes, 29 secondsexample.com for security reasons course allows servers to specify who can access their resources and how in a cross
21:3721 minutes, 37 secondsorigin request there are primarily two types of flows one is a simple request flow and another one is a pre-f flighter
21:4421 minutes, 44 secondsrequest flow first let's look at the simple request imagine our client our frontend is at the Domain example.com and our server is at the Domain api.
21:5421 minutes, 54 secondsexample.com and we make a get request which looks something like like this this is how the flow looks like the client sends a request the browser
22:0322 minutes, 3 secondsautomatically adds the origin header to indicate the origin of the request the request uses a simple method which are
22:0922 minutes, 9 secondsusually get post or head and then it reaches the server the server checks for
22:1622 minutes, 16 secondsthe origin header against it C policy if the origin is allowed the server includes the access
22:2422 minutes, 24 secondscontrol allow origin header in the response and it sends the response response the server responds with the resource and includes the necessary
22:3222 minutes, 32 secondscourse headers for example Access Control allow origin header and this is what the response looks like it has the appropriate course header which the
22:4022 minutes, 40 secondsbrowser looks for while it passes the response it sees that our domain which is the example.com is different from the
22:4722 minutes, 47 secondshost domain which is the api. another domain.com and since these two are different the browser checks whether the
22:5522 minutes, 55 secondsserver's response has this header or not whether it responds with this particular header Access Control allow origin if
23:0323 minutes, 3 secondsthe server responds with the domain of the client example.com or it could also respond with star which means allow all
23:1223 minutes, 12 secondsOrigins right if either of those two conditions are true then the browser lets the response go through to the
23:2023 minutes, 20 secondsclient to whatever the JavaScript client requesting the resource and imagine imagine if the response looked like this
23:2723 minutes, 27 secondsthe client sent the request the server got the request and assuming the server did not add the corresponding course
23:3523 minutes, 35 secondsheaders or assuming the server did not allow this particular domain as the client then what the server does it
23:4323 minutes, 43 secondsexcludes this particular header from the response so the response looks something like this and when the browser finally
23:5023 minutes, 50 secondsparses it it sees that it sees the absence of this header and what it does it blocks the this particular response
23:5823 minutes, 58 secondsfrom being passed you will get an error in our console and we will see the error in the network tab as a course error and
24:0624 minutes, 6 secondsthis is how a simple request flow looks like next we have a pre-lighted request flow for a cross origin request and how
24:1524 minutes, 15 secondsdoes a browser distinguish between a simple request flow and a pre-lighted request flow so these are the three
24:2224 minutes, 22 secondsconditions the browser checks before it decides it has to do a PF flight request which basically means it has to do a
24:3024 minutes, 30 secondsrequest before the original request to inquire some stuff to inquire some capabilities and to let the server know
24:3724 minutes, 37 secondsabout some capabilities right and when does a request qualify as a pre-lighted request one is the method is not get
24:4624 minutes, 46 secondspost or head example it is a put request or a delete request and it is a either or situation right it either of these
24:5424 minutes, 54 secondsconditions have to be true then it will be considered as a pre-lighted request so the first condition is obviously it has to be cross Surin request which
25:0125 minutes, 1 secondmeans our domain and the server domain has to be different and the second condition is one of these three and
25:0825 minutes, 8 secondsafter that it will be a c request and inside that it will be a pre-lighted request so the first condition is it has
25:1525 minutes, 15 secondsto be either a put request or a delete request or the request includes some nons simple headers nons simple headers
25:2325 minutes, 23 secondsare basically anything apart from our general headers or request headers so one example could be an authorization
25:3025 minutes, 30 secondsheader or some custom headers right and the third one is or the request has a
25:3725 minutes, 37 secondscontent type other than application form URL encoded or multiart or text plan
25:4525 minutes, 45 secondsthese are called General content types or simple content types so if assuming
25:5125 minutes, 51 secondsour application our client request the data to be in Json
25:5825 minutes, 58 secondsin that case it will be considered as a pre-lighted request and if you are a frontend engineer or a backend engineer you know that mostly we deal with Json
26:0626 minutes, 6 secondsdata right so most of our requests are considered as a pre-lighted requests these are the three conditions either of
26:1326 minutes, 13 secondsthem have to be satisfied before we move on before the browser moves on to make a pre-flight request what does a
26:2026 minutes, 20 secondspre-flight request looks like this is when we finally see the use of options method right a pre-flight request is
26:2826 minutes, 28 secondsmade with an options method and pre- flight request looks something like this it has the method as options it has the
26:3626 minutes, 36 secondsappropriate resource URL and the HTTP version it has the host header which is the header of our API the origin the
26:4526 minutes, 45 secondsdomain of the front end and this header Access Control request method so it is basically asking the server whether this
26:5426 minutes, 54 secondsmethod is supported for this URL or not so it is saying I am making a cross origin request and do you support this
27:0227 minutes, 2 secondsput method for this route right and it also asks whether you support this particular header or not if it is needed
27:1127 minutes, 11 secondsand the browser sends the options request to the server the request does not include actual data right this does
27:1727 minutes, 17 secondsnot include any request body or anything it is just a general inquiry to the server about its capabilities and after
27:2627 minutes, 26 secondsthat if the server is is properly handling course flow if the server supports cross origin requests it
27:3427 minutes, 34 secondsresponds something like this and if the server does not handle cost request then it won't respond with this and the
27:4227 minutes, 42 secondsrequest will be automatically blocked by the browser and if it does handle it it requests with something like this what it says is this is the status code of
27:5127 minutes, 51 secondsthe response which means there is no content this is just a general information we use 204 when there is no content then these are the four
27:5927 minutes, 59 secondsimportant headers it responds with the first one is the access control allow origin it says yes I allow the client's
28:0828 minutes, 8 secondsdomain which is example.com as a cross origin as a valid cross origin request right it can either respond with this or
28:1728 minutes, 17 secondsit can respond with a star which basically means I allow all types of clients to make request to me this is the one valid condition it is browser
28:2628 minutes, 26 secondschecks it the next is we asked whether you allow put request for this resource or not so the server says yes I allow
28:3328 minutes, 33 secondsthese two different kinds of methods it is the put method and delete method for this resource for this particular route
28:4128 minutes, 41 secondsright and the browser checks it off the next one is we asked whether you allow authorization header and the server says yes I allow authorization header and
28:4928 minutes, 49 secondsthen it is also checked off and the last one is Access Control maxage what this means is the server says don't make make
28:5828 minutes, 58 secondsany more pre-flight request to me right it says these these configs whatever I responded with these will be the same
29:0629 minutes, 6 secondsfor at least the next 24 hours so you don't have to keep making more pre-flight requests for every route before you send the original request so
29:1529 minutes, 15 secondsthis saves some bandwidth for both our servers and clients so this is the pre-flight request that the browser makes and the server responds with the
29:2429 minutes, 24 secondsappropriate headers the browser checks off all these conditions and then the browser sends the final request which is the original request that the client
29:3229 minutes, 32 secondswanted to make and the server responds according to the original request with whatever the operations are required this is how the typical course flow
29:4129 minutes, 41 secondslooks like and now that we understood the theory let let's look at a real demo okay now before we start let me make
Chapter 10: CORS demo with burp suite
29:4929 minutes, 49 secondsthis clear that we won't be looking at any code because as I said we are learning from first principles and the
29:5729 minutes, 57 secondsrule for that is we try to understand the concepts first how the underlying mechanism Works
30:0330 minutes, 3 secondsbefore we dive into code before we understand the how but first we have to understand what for all these demos that
30:1230 minutes, 12 secondswe are going to do in this video and and all the other videos in this series we won't be looking at any code it does not
30:1930 minutes, 19 secondsmatter what language the server is written in what framework it is written in I'll explain what I am changing in
30:2730 minutes, 27 secondsthe server what I have done in the server for all it matters it can be implemented in any language that's that
30:3330 minutes, 33 secondsand this is a tool it's called burp suit and it is used by ethical hackers if you
30:4130 minutes, 41 secondsmay it has a lot of features as you can see but primarily what we are going to use it for is HTTP intercepting or
30:5030 minutes, 50 secondsvisualizing HTTP traffic and it offers a quite a nice set of features for that
30:5630 minutes, 56 secondswith that what I have here is I have a simple front end app again it could be in any language and what I want to show
31:0531 minutes, 5 secondsis one for our course flow one is the simple request and one is the pre-light request and how they look like in actual
31:1431 minutes, 14 secondsbrowser environment so let's fire the first simple request okay so we got this response
31:2331 minutes, 23 secondsthat we are rendering here and let's inspect the request and response for now right if you go here this is what the
31:3231 minutes, 32 secondsrequest and response looks like right we already took a look at all these components right the method and the URL and all these headers and the response
31:4231 minutes, 42 secondsthe status code and the response headers the response body so let's focus on the course here what is the first parameter
31:4931 minutes, 49 secondsfor a request to be considered as a cross origin request by the browser the first thing is the origin so this is our
31:5731 minutes, 57 secondslocal host file 173 and the host right this is our apis
32:0432 minutes, 4 secondswhich is running on the port 3,000 of Local Host since the host and the origin are running on different ports in Local
32:1432 minutes, 14 secondsHost by the browser this is considered as a cross origin request and according to the same origin policy we can only
32:2232 minutes, 22 secondsmake request from Local Host 5173 to Local Host 5173 right since we not it is
32:2932 minutes, 29 secondsconsidered as a cross origin request the headers to focus here is origin header let me minimize
32:3732 minutes, 37 secondsthis so the the headers to focus here is the origin header which is our origin the front end origin and the host the
32:4632 minutes, 46 secondsdomain or the port that you want to connect to which is the apis right for the request these are the two important
32:5432 minutes, 54 secondsheaders now let's go to the response now the thing to f Focus here is this header right as I had explained the browser
33:0233 minutes, 2 secondsmakes a cross origin request and when it gets the response it checks whether it has the access control allow origin
33:1033 minutes, 10 secondsheader or not or whether it has the appropriate port or the domain so it has the front ends Port right the
33:1933 minutes, 19 seconds5173 or it could also have star so in that case the browser lets the response through and and it does not block it
33:2733 minutes, 27 secondssince according to the core sets this response is now expected right this response is now allowed and now that's
33:3633 minutes, 36 secondswhy we are able to get the response and now we are able to render it in our front end right let's see what happens
33:4333 minutes, 43 secondsif you remove this header like this Access Control allow origin header from the server for a simple request let me
33:5133 minutes, 51 secondsjust go and make this change okay I have went ahead and made the change in the server now it won't return the appri corer Access Control allow origin Let me
34:0034 minutesrefresh this and let's clear this history so that we can focus on the particular request now let's fire the same request
34:0834 minutes, 8 secondsagain and before we do let's disable caching so that we can see what a new request looks like right so let me fire
34:1634 minutes, 16 secondsthis the browser blocked this response right it says course error and why let's
34:2234 minutes, 22 secondsinspect this request and response so here if you see we have a cross origin
34:2934 minutes, 29 secondsrequest because our origin is 5173 and the host is 3001 and the server does not
34:3734 minutes, 37 secondsreturn an access control allow origin header right because we removed it and for that reason the browser has blocked
34:4434 minutes, 44 secondsthe request because of course error so this is how the simple request flow looks like and now let's move on to our
34:5134 minutes, 51 secondspre-lighted request right okay I have gone ahead and enabled the course again so that we can test the pre-flight
34:5734 minutes, 57 secondsrequest flow okay let me fire this all right as you can see here the
35:0635 minutes, 6 secondsfirst request that went through was the options request right the pre-flight request and then the original request went through let's look at them one by
35:1535 minutes, 15 secondsone how the whole flow looked like okay for the pre-flight request as we have already discussed the method was options
35:2335 minutes, 23 secondsand it is a cross origin request because the referrer and the origin are different ports right and for
35:3235 minutes, 32 secondsthat what the server responded with it responded with status code 204 no content because it is just a general
35:4035 minutes, 40 secondsinquiry right pre-flight requests are General inquiries they don't have request bodies or response bodies and
35:4735 minutes, 47 secondsthe server responded with Access Control allow origin with the front ends domain or Port right this makes the browser
35:5635 minutes, 56 secondsallow the response wants to go through that is the first condition and before that let's see why a pre-flight request
36:0336 minutes, 3 secondswas fired right why why this was not considered a simple request he investigate the original request what was the conditions it is not a simple
36:1136 minutes, 11 secondsmethod which is get post or head right that is that was one of the conditions so it is already satisfied but let's
36:1836 minutes, 18 secondslook at others it also has a authorization header that also counts it out of a simple request right that is
36:2536 minutes, 25 secondsthe second one and the third one is the content type is application Json and it is sending a Json request body right all
36:3436 minutes, 34 secondsthe three conditions are satisfied but even if one of them was satisfied it would have still fired a pre-flight request for this let's go back to our
36:4336 minutes, 43 secondsoptions pre-light request analysis the first one was it allowed the client's domain so that the browser lets the
36:5136 minutes, 51 secondsresponse to go through the second one Access Control allowed methods so the server says all these methods get
37:0037 minutespost put delete these methods are allowed for the server it lets the client know the capabilities of the server the third thing is Access Control
37:0937 minutes, 9 secondsallowed headers it says these are the two headers which are not simple headers that are supported by the server which
37:1637 minutes, 16 secondsis the content type and authorization since the client asked for them if you look at this Access Control request
37:2537 minutes, 25 secondsmethod put the client is asking with the pre-flight request whether the put method is allowed or not and whether the
37:3237 minutes, 32 secondsthese two headers authorization and content type these two headers are allowed or not so for that the server is
37:3937 minutes, 39 secondsresponding with these headers it says get post put delete is allowed it also says content type and authorization is
37:4637 minutes, 46 secondsalso allowed we have also set the max age for the access control to zero for testing purposes right because if you
37:5337 minutes, 53 secondscach this for let's say 5 minutes then pre-flight request be fired that's why this is used for and the content length
38:0138 minutes, 1 secondis zero because there is no content since the pre-flight request was successful it returned 204 it is a
38:0838 minutes, 8 secondssuccess status code the browser let the response go through and it fired the original request it is the put method
38:1538 minutes, 15 secondsand this is the original request it has put method the resource URL the origin
38:2238 minutes, 22 secondsand the authorization header the host the request body and it responded with a
38:2938 minutes, 29 secondsresponse body right and that's how the pre-flight request flow looks like so the simple request and the pre-flight
38:3638 minutes, 36 secondsrequest flow combined they make the whole course flow and this is all you have to understand how course Works
38:4438 minutes, 44 secondsbehind the scenes and why these headers are important and how browsers react to them okay moving on the next component
Chapter 11: Response status codes
38:5338 minutes, 53 secondsthat I want to cover is response codes this part this 200 okay what are these
39:0039 minutesand why are they needed HTTP response codes exist to communicate the result of a request in a standardized way know you
39:0839 minutes, 8 secondscan just look at the response code and see whether the request was successful or not or what is the state of the
39:1539 minutes, 15 secondsserver without looking into the body or without judging from the response message that okay so if the request was successful then I would have expected
39:2439 minutes, 24 secondsthis structure if the request was unsuccessful then I would have expected this structure if the server crashed then I would have expected a null object
39:3239 minutes, 32 secondsright we don't have to make those decisions we can judge by these status Cotes so they quickly inform the client
39:4039 minutes, 40 secondswhether the request was successful resulted in an error or requires further action they also help clients handle errors by providing specific codes to
39:4939 minutes, 49 secondsidentify the problem for example unauthorized access will return 401 so now the clients can check whether it is
39:5639 minutes, 56 seconds40 one and it can log the user out saying you have to log in again right those kinds of actions they can be
40:0340 minutes, 3 secondsjudged with response codes or imagine let's say it was a bad request error because of some invalid value through a
40:1040 minutes, 10 secondsform submission then the client can ask their user to make changes to their form submission and resubmit right depending
40:1840 minutes, 18 secondson those status code which was like 400 also standardization HTTP response codes are standardized across all web services
40:2640 minutes, 26 secondsenabling consistency in how servers communicate with different clients regardless of the platform or language
40:3440 minutes, 34 secondsused it does not matter whether you are making a server in python or golang or rust or JavaScript or Ruby you have to
40:4240 minutes, 42 secondsfollow this standard if the request was successful you have to return to 200 if the if you created something you have to return to1 these are the standards and
40:5040 minutes, 50 secondsyou have to follow them now before HTTP status course clients would have to guess the outcome of a request based on the content of the response as I said
40:5840 minutes, 58 secondsleading to inconsistencies and inefficiencies HTTP status code solve this by providing a universal language
41:0541 minutes, 5 secondsthat all clients and servers understand streamlining interactions and error handling on a high level response codes are three-digit numbers they could
41:1441 minutes, 14 secondseither start with 1 2 3 4 or five and depending on the starting digit we
41:2141 minutes, 21 secondscategorize them as different level of errors or different types of errors on a high level the digits starting with one are
41:3041 minutes, 30 secondsinformational responses two are success responses three are redirection five are server errors four are client errors
41:3741 minutes, 37 secondsresponse codes starting with one this code is sent by the server to indicate that it has received the headers and the client can proceed to send the request
41:4641 minutes, 46 secondsbody and when is it used commonly used in large uploads the client sends the headers first and if the server is okay
41:5441 minutes, 54 secondswith the request it sends a 100 Contin so the client can send and the rest of the body also there is which is which is
42:0142 minutes, 1 secondused for switching protocols right we have a use case for that this indicates that the server is switching protocols as requested by the client such as
42:0942 minutes, 9 secondsupgrading from HTTP to websocket this is not the mostly used response codes that you will encounter on your day-to-day
42:1642 minutes, 16 secondslife so let's focus on these four which you'll see a lot of times especially 2 4 and 5 200 series as you know are used
42:2642 minutes, 26 secondsfor success responses and under that we have three mostly used ones one is 200 and
42:3442 minutes, 34 seconds2011 and 204 200 is the most common code it indicates that the request was successful and the server is returning
42:4242 minutes, 42 secondsthe requested resource or performing the requested action for example successful get request where a resource is retrieved
42:5042 minutes, 50 seconds2011 it indicates that the request has been fulfilled and resulted in a creation of a new resource for example
42:5742 minutes, 57 secondspost request or new form submissions that's where servers use this response to indicate that the a new resource has
43:0443 minutes, 4 secondsbeen created then we have 204 that we just saw in a course flow when we send
43:1143 minutes, 11 secondsoptions request a pre-flight request and the server responds with 204 saying that there is no content but these are the information in the form of headers this
43:2043 minutes, 20 secondsalso indicates that the request was successful but there is no content we also sometimes use it for delete delete request right the client makes a delete
43:2943 minutes, 29 secondsrequest you delete the particular resource but the server says okay I've deleted it but there is no content to return right you can just assume that
43:3743 minutes, 37 secondsthe request was successful then we have 300 and in 300 the mostly used ones are 31
43:4543 minutes, 45 seconds302 and 304 301 means moved permanently which means the requested
43:5443 minutes, 54 secondsresource has been permanently moved to a new UR URL and the future request should use this new URL for example let's say
44:0244 minutes, 2 secondsinitially you had a route called user and eventually you decided to move
44:0944 minutes, 9 secondsthat route to slash person so in order to maintain backwards compatibility so that old users or old applications that
44:1844 minutes, 18 secondsare still using this route don't break what you do is you add a 301 response
44:2444 minutes, 24 secondsfor this routes and read direct then to the/ person route so it is a permanent
44:3144 minutes, 31 secondsredirect the next one is 302 which means temporary redirect the requested resource is temporarily located at a
44:3844 minutes, 38 secondsdifferent URL but the client should continue to use the original URL for future request so when do we use this let's imagine you are running a campaign
44:4644 minutes, 46 secondsor something and for those couple of hours you want to redir redirect a particular route to a new route for
44:5544 minutes, 55 secondscatching new traffic or showing a different UI or something like that but you don't want to stick to that right
45:0245 minutes, 2 secondsyou want to revert the changes so you want to say to the client that for for now I'm making a redirect but later on
45:0945 minutes, 9 secondsyou should use the original route only and then we have 34 which says not modified it indicates that the resource has not been modified
45:1945 minutes, 19 secondssince the last time the client requested it and this we will see soon in a bit in a uh when we explore our caching demo
45:2745 minutes, 27 secondsand when do we use it this is mostly used in conjunction with conditional get request to allow efficient caching right when we are using e tax to let the
45:3545 minutes, 35 secondsclient know that the uh response is not modified it should use the cached one only instead of downloading the new response so it just says that it is not
45:4445 minutes, 44 secondsmodified so you should keep using your old response the cach response then we have the 400 series errors and as a
45:5245 minutes, 52 secondsbackend engineer I think you will mostly deal with these errors because these are the client errors or errors that are
46:0046 minutestriggered because of something some behavior from client so let's see what are the common ones the first one is
46:1046 minutes, 10 seconds400 and what this means is it says bad request and when does it Trigger or when should we fire it for example when the
46:1946 minutes, 19 secondsclient sends invalid data or illogical data or something related to data right for example you are expecting a number
46:2746 minutes, 27 secondsand the client sends an array or a string right you are expecting an email but the client sends a phone number something like that it's a bad request
46:3746 minutes, 37 secondsthat's what it says and you're letting the client know that there is something wrong with your request format so fix it and make a new request the next one is
46:4646 minutes, 46 seconds401 which is which means unauthorized when should you fire this when a request requires authentication but the client
46:5346 minutes, 53 secondshas either failed to provide valid credentials or is not authenticated at all so let's say you are expecting a JWT
47:0147 minutes, 1 secondtoken and either if the JWT token has expired or if the client has not send the token in the first place so in those
47:0947 minutes, 9 secondsscenarios you want to say that you are unauthorized that's when you respond with this status code 401 next up we have
47:1747 minutes, 17 seconds403 and it says forbidden which means the server understood the request but it refuses to authorize and this can happen
47:2747 minutes, 27 secondseven if the client is authenticated for example when a user tries to access a resource they don't have permission to access so let's say you are user a and
47:3547 minutes, 35 secondsyou are trying to delete a resource of user B so that's when the server says you don't have the necessary permissions
47:4247 minutes, 42 secondsto perform this action so you are forbidden 403 next up we have 404 and it means not found I think this is the most
47:5047 minutes, 50 secondsfamous status code 404 this is fired when the client requests a resource that is unavailable
47:5747 minutes, 57 secondseither because the URL is incorrect or the resource has been deleted so in those cases the service is 404 it is not
48:0448 minutes, 4 secondsfound then we have 405 which means method not allowed when does it get fired when an invalid HTTP method is use
48:1348 minutes, 13 secondssuch as trying to put to a resource that only accepts get or post this often happens because of typos right we are
48:2148 minutes, 21 secondsworking on front end and instead of doing a put request we do a patch request or instead of doing a post request we do a put request so in those
48:2948 minutes, 29 secondsscenarios server says 405 which means method not allowed then we have 409 which means conflict this has a
48:3848 minutes, 38 secondsnumber of use cases one of which we can imagine is let's say in your app you are allowing users to create folders right
48:4748 minutes, 47 secondsand the condition is the folder names has to be unique they cannot create two folders with the same name when they try to create a new folder when they submit
48:5648 minutes, 56 secondsa post request you check whether the folder is already existing or not if it is you can respond with this error 409
49:0449 minutes, 4 secondsconflict so the client will understand that a folder with that name already exists and it should try with a new
49:1149 minutes, 11 secondsfolder name right it means conflict and at last we have 4 to9 which means too
49:1849 minutes, 18 secondsmany requests and this is mostly used when we are trying to rate limit uh the client's request rate limit basically
49:2549 minutes, 25 secondsmeans if client tries to make too many requests in a particular interval let's say in your server you have configured
49:3349 minutes, 33 secondsit to allow at most 60 requests for a client in 1 second and if the client
49:4049 minutes, 40 secondstries to exceed that you can respond with this response code which ISS 429 too many requests okay let's move on to
49:4949 minutes, 49 secondsthe 500 series and we have the most famous one which is the 500 which means internal server error this is often used
49:5849 minutes, 58 secondsfor unexpected conditions in server something some process broke or some exceptions were raised which were not
50:0650 minutes, 6 secondshandled in the server so something unexpected happened at the server so instead of you know just returning a
50:1350 minutes, 13 secondsempty response or just breaking or hanging the request we respond with 500 internal server errors the client knows
50:2150 minutes, 21 secondsthat something went wrong with the server then we have 501 which means not implemented for example example when the server does not support the requested
50:2950 minutes, 29 secondsHTTP method or functionality but it plans to edit soon so that's when we add a 501 which means currently it is not
50:3750 minutes, 37 secondssupported it might be in the future right so we are trying to get that intention through to the client so that
50:4550 minutes, 45 secondsit is not implemented yet then we have 502 right it means bad gateway we
50:5250 minutes, 52 secondsusually see this in Proxes like NX it means when a server acts as a proxy like in a load balance system or reverse
50:5950 minutes, 59 secondsproxy and Upstream server returns an invalid response so that's when 52 is returned this is not something we uh
51:0851 minutes, 8 secondsreturn intentionally this is handled mostly by Proxes and load balancers then we have 503s which means service unavailable
51:1751 minutes, 17 secondswhen the service is down when the service is temporarily unable to handle the request such as during high traffic or when it is going maintenance so
51:2651 minutes, 26 secondsthat's when you return 503 to let the client know that the service is unavailable right now and it should try
51:3351 minutes, 33 secondsagain later at last we have 504 which means gway time out it is
51:4051 minutes, 40 secondssimilar to 502 but this specifically means that the Upstream server failed to respond within timeout period let's say
51:4951 minutes, 49 secondsyou have you're using enginex and enginex could not get a response from our original server which is running behind it so that's when ninx responds
51:5851 minutes, 58 secondswith 504 Gateway timeout that it did not receive any response from our original server that's why it says timeout okay
52:0552 minutes, 5 secondsthat's all that's pretty much all the response codes you need to know to work with 95% of use cases now in order to
52:1352 minutes, 13 secondssolidify our understanding let's look at a quick demo where we look at some of these responses okay now again we have a
Chapter 12: Response status codes demo
52:2152 minutes, 21 secondsfriend end app for this demo where we are trying to emulate some of the response resp CES and there is a server running which will respond with
52:2952 minutes, 29 secondsdifferent status codes right okay so what we'll do is let's just fire all of these requests then we will examine what
52:3752 minutes, 37 secondsthe responses look like so let me go ahead and
52:4552 minutes, 45 secondsokay created this one one
53:0153 minutes, 1 secondall right we have fired all these requests let's go through one by one so as you can see we have all these options request before each original request
53:1053 minutes, 10 secondsbecause because these are cross original requests the browser need to do pre-flight request to support those let's go through all the original
53:1753 minutes, 17 secondsrequests one by one to see what are the responses looks like okay the first one was 200 okay as I said this is a
53:2553 minutes, 25 secondssuccessful respon which means request was successful right the status code is 200 and the next one
53:3353 minutes, 33 secondsis a post request which says 2011 which means created and This Server response even though it is a mock request and a
53:4253 minutes, 42 secondsmock response this is what usually it looks like the resource was created successfully and and the status code is 2011 then we have 401 bad request says
53:5353 minutes, 53 secondsbad request missing required data then we have have then we have 401 which means unauthorized which which
54:0154 minutes, 1 secondtypically means either you have not included the token the JWT token or the cookie or whatever authentication
54:0854 minutes, 8 secondsmechanism you're using whether you are not you have not included that or even if you have it has expired or it is not
54:1654 minutes, 16 secondsvalid anymore next we have forbidden which means you're trying to perform some action which are not authorized to
54:2454 minutes, 24 secondsdo right that's why it says 40 through forbidden you do not have access next up we have 404 which means not found and
54:3254 minutes, 32 secondsthe server says something like not found the requested resource could not be found next we have 409 conflict which is
54:4154 minutes, 41 secondsresource already exists so this could happen when as our previous example maybe you already have a folder and you're trying to create a folder with
54:4954 minutes, 49 secondswith the same name again so that's why the server says resource already exists right then we have internal server
54:5854 minutes, 58 secondserror which is 500 and the server just says internal server error without letting the client know too much of the
55:0555 minutes, 5 secondsinformation for security reasons then we have 503 service unavailable please try again later right that's pretty much
55:1355 minutes, 13 secondscovers most of the status Cotes that we have discussed and that we saw in this demo okay moving on let's explore
Chapter 13: HTTP caching
55:2255 minutes, 22 secondsanother interesting concept HTTP caching what does http caching mean HTTP caching is a technique to store copies of
55:2955 minutes, 29 secondsresponses for reuse reducing the need to repeated request to the server this improves load time reduces uh bandwidth
55:3755 minutes, 37 secondsand decreases server load right because the client does not need to download a lot of data and the server does not need to send a lot of data if the data is not
55:4555 minutes, 45 secondschanged this client can just reuse the old data right that's what caching means reusing the old data if the data is not
55:5255 minutes, 52 secondschanged in order to understand this let's just go through a demo instead of of going it theoretically how it looks like practically in a browser
56:0056 minutesenvironment okay let's go to the request cycle and understand how caching works by following the trail let let me just
56:0956 minutes, 9 secondsdo a refresh so when we first render the page we are doing a fetch operation so let's start from there okay we fired all
56:1756 minutes, 17 secondsthese requests and what you want is the last one right because these are just uh JavaScript files and CSS and stuff okay
56:2656 minutes, 26 secondsokay what happened in the last request Let's see we did a get request to this
56:3356 minutes, 33 secondsendpoint API resource and there is nothing else in the request headers that we should focus on right now right let
56:4156 minutes, 41 secondscome let's come to the response what did the server respond with the first important thing is this one cache
56:4856 minutes, 48 secondscontrol what it says is you should maintain the cash for this resource for maximum 10 seconds right this is the
56:5756 minutes, 57 secondsfirst important header the next is e tag e tag is basically a hash so for the
57:0557 minutes, 5 secondssake of this example we are using a random number but eags are usually hashes which are computed from a
57:1257 minutes, 12 secondsresponse for example the server might have taken this response hashed it and sent us that hash in the form of E tag
57:2057 minutes, 20 secondsright and we will see what is the use of that in the next request the next important header is last modified with this what the server is trying to say is
57:2957 minutes, 29 secondsthis is the last time this request was modified and judging from this time and date we can decide whether we should use
57:3657 minutes, 36 secondsthe old resource the cash resource or request for a new one these are the three important headers that we are
57:4357 minutes, 43 secondsgoing to use for caching okay so that is the initial request and in this request the server responded with a 200 along
57:5257 minutes, 52 secondswith the requested resource whatever that is we won't focus on that we are just seeing there is a response body all
57:5957 minutes, 59 secondsright what happens when we do a fetch operation for the same resource right let's do a
58:0958 minutes, 9 secondsfetch okay what happened here let's look at the response let's focus on the request first we are again doing a get
58:1858 minutes, 18 secondsrequest to this end point and now the headers to focus in the request is this
58:2458 minutes, 24 secondsthese two headers if none match and if modified since what we are trying to say to the server is if the E tag the hashed
58:3358 minutes, 33 secondsversion of the response object the E tag of the requested resource is not the same as this one which we have with us
58:4158 minutes, 41 secondsin the browser or if the request has been modified after this which means we have the outdated version right we are
58:4958 minutes, 49 secondssaying if the eag does not match or if the request has been modified after this then send us a new resource then send us
58:5858 minutes, 58 secondsthe updated resource otherwise I will just use my cach version which I have with me in the browser cache and to that
59:0559 minutes, 5 secondswhat server says is it responds with 304 not modified and we just talked about
59:1259 minutes, 12 secondsdifferent response codes right and 304 meant the requested resource has not been modified ever since what the server
59:1959 minutes, 19 secondsdid was it checked the if none match header which is which is the eag and it also checked the last modified and since
59:2759 minutes, 27 secondsthe resource matched either the eag or the last modified it send the client a
59:3459 minutes, 34 seconds304 response which means the requested resource has not been modified ever since from the last time you fetched it
59:4159 minutes, 41 secondsso you can use you can go ahead and use your cast version let's update the resource for now let's clear
59:4959 minutes, 49 secondsthis and let's fire an update resource okay what what happened here
59:5759 minutes, 57 secondslet's explore the first request okay ideally we should have done a patch request or put request but for the sake
1:00:051 hour, 5 secondsof this example again we just fired a request a post request okay we updated the resource and the server responded
1:00:121 hour, 12 secondswith 200 okay and it also sent us a new e tag right 2943 and after that the
1:00:191 hour, 19 secondsclient did a new get request in this as you can see the client sent the old dag
1:00:251 hour, 25 secondswhich which was 3141 our cast version so client did a get request with the old eag and the last modified sense to the
1:00:351 hour, 35 secondsserver and the server responded with 200 instead of 304 because the resource has been modified after that right because
1:00:421 hour, 42 secondswe did a update resource request and the server responded with 2943 which is the
1:00:501 hour, 50 secondsupdated e tag the last modified Etc and let's go ahead again do a fet
1:00:591 hour, 59 secondsrequest okay and what do we have here we are again using the eag that was just provided by the server in this request
1:01:081 hour, 1 minute, 8 secondsright this was 200 and the server provided as with a new e tag we are using that e tag and the last modified
1:01:171 hour, 1 minute, 17 secondsvalue and we are doing another get request so the server checked it again and since it is the latest version of the resource it again responded with 304
1:01:251 hour, 1 minute, 25 secondsfor not modified so this is how you handle caching using the HTTP protocol using different headers in server and
1:01:341 hour, 1 minute, 34 secondsclient even though in a production setting it gets a lot complicated because the server has to manually Implement and manage all these e tags
1:01:431 hour, 1 minute, 43 secondsand if by mistake forgot to update an e tag right then the client will continue to use the cast version with the
1:01:501 hour, 1 minute, 50 secondsoutdated resource which is not a good idea nowadays we have better Solutions for caching right for example react
1:01:581 hour, 1 minute, 58 secondsquery which is a complete client side caching so the client has the complete power over when it wants to use a cach
1:02:061 hour, 2 minutes, 6 secondsresource and when it wants to refetch right at what interval and all these powerful capabilities which is in my
1:02:141 hour, 2 minutes, 14 secondsopinion a much better solution compared to the traditional HTTP based caching but it is good to know that we have this
1:02:231 hour, 2 minutes, 23 secondsoption if our use cases simple enough then we can go ahead and use HTTP based caching moving on another important
Chapter 14: HTTP content negotiation
1:02:321 hour, 2 minutes, 32 secondstopic that usually comes up in client server model in HTTP is content negotiation we already looked at some of
1:02:401 hour, 2 minutes, 40 secondsthese headers for example accept the content type application gson Etc so this is an important topic to understand
1:02:491 hour, 2 minutes, 49 secondshow clients and servers exchange information about different types and and coding and representation of the
1:02:571 hour, 2 minutes, 57 secondscontent this is basically a mechanism using which client and server agree on the best format to exchange data the
1:03:061 hour, 3 minutes, 6 secondsclient can indicate its preferred format like Json or XML or HTML and the server will try to respond with a compatible
1:03:151 hour, 3 minutes, 15 secondsformat or if not available a fallback format that is the whole idea to look at a high level we have generally three
1:03:221 hour, 3 minutes, 22 secondstypes of content negotiation one is a med type which means the client specifies the desired format through the
1:03:291 hour, 3 minutes, 29 secondsaccept header which is application Json or XML then we have the language negotiation the client requests content
1:03:371 hour, 3 minutes, 37 secondsin a specific language using the accept language header uh it could be English or Spanish then we have encoding
1:03:451 hour, 3 minutes, 45 secondsnegotiation right the client specifies which encoding it supports using the accept encoding header like gz or
1:03:541 hour, 3 minutes, 54 secondsdeflate and the server responds with that compression format we have a topic which is HTTP compression which is also
1:04:031 hour, 4 minutes, 3 secondspart of this topic only so we will quickly see that also in the demo that's the whole idea and let's just jump into the demo to understand how it works and
1:04:111 hour, 4 minutes, 11 secondsagain there is a server running which will help us understand different types of content negotiation and this is a frontend client through which we will
1:04:191 hour, 4 minutes, 19 secondscommunicate with our server so let's just try out different types of requests and we'll see how the headers differ and how the responses differ depending on
1:04:281 hour, 4 minutes, 28 secondsthe types of headers the client is sending okay let's first just try the default one which is which is a language
1:04:341 hour, 4 minutes, 34 secondsis English the format is Json and the preferred encoding is jip so let's do F FD source and this is what the request
1:04:431 hour, 4 minutes, 43 secondsand response looks like okay so it was a get request to this endpoint and what we said is the
1:04:531 hour, 4 minutes, 53 secondslanguage we are saying is English we are sending that information using the accept language header that we prefer
1:05:011 hour, 5 minutes, 1 secondthe English language then what we are saying is the format is Json right we send that with accept application Json
1:05:091 hour, 5 minutes, 9 secondsand there is the encoding header right that we are saying accept encoding the browser supports these kinds of
1:05:171 hour, 5 minutes, 17 secondsencodings right JZ defl VR and zsd so we said we are expecting English and in
1:05:231 hour, 5 minutes, 23 secondsJson format so this how this is how the server responded it it is sending us a Json
1:05:311 hour, 5 minutes, 31 secondsand it is in English so let's trve one thing let's make it to Spanish and see how the response
1:05:381 hour, 5 minutes, 38 secondsdiffers I made it Spanish and add did another fetch okay so let's see how this differs
1:05:461 hour, 5 minutes, 46 secondsin this the only thing that changed was instead of accept language English in the header the client said accepted
1:05:531 hour, 5 minutes, 53 secondslanguage is Spanish so depending on on that the server was able to update the response so instead of sending it in English since the client prefers Spanish
1:06:021 hour, 6 minutes, 2 secondsthe server responded with Spanish and what if we change the format from Json to XML and we do a
1:06:111 hour, 6 minutes, 11 secondsFetch and we look at this what change here we are saying we accepted format is XML and the accepted language is Spanish
1:06:211 hour, 6 minutes, 21 secondsthis is the XML format and the language is Spanish and on a high level this these are the benefits of using content
1:06:291 hour, 6 minutes, 29 secondsnegotiation based headers right the client can let the server know what are its preferences whether it is the data
1:06:361 hour, 6 minutes, 36 secondsformat or the language of the data and depending on that the server can decide to send according to that format it can
1:06:451 hour, 6 minutes, 45 secondsmake the life of the client Easier by sticking to the preferences those are the primarily two type of content negotiations while we are discussing
Chapter 15: HTTP compression
1:06:541 hour, 6 minutes, 54 secondscontent negotiation there is one interesting topic which falls under the same umbrella which is HTTP based compression it could be either gzip
1:07:011 hour, 7 minutes, 1 seconddeflate or other formats right so let's look at why do we need compression and how does it work so now what I've done
1:07:101 hour, 7 minutes, 10 secondsis I've gone ahead and replace the Json response with a very large file file of
1:07:151 hour, 7 minutes, 15 seconds11,000 entries now let's file the request okay this is the response
1:07:251 hour, 7 minutes, 25 secondsresponse and the size is 3.8 M since it's a very large file and let's look
1:07:321 hour, 7 minutes, 32 secondshow the response looks like this is what it looks like because we are compressing the file on the
1:07:401 hour, 7 minutes, 40 secondsserver side with gzip encoding right here it says content encoding is gzip because the client says it accepts
1:07:491 hour, 7 minutes, 49 secondsencoding of gzip one of the encoding formats now why do we use it to show that let me just go and disable
1:07:581 hour, 7 minutes, 58 secondscompression in the server side okay and now that I have disabled the compression let's fire the same request
1:08:091 hour, 8 minutes, 9 secondsagain and as you can see the significant increase in the size it's the same file right it's the same file with 11,000
1:08:171 hour, 8 minutes, 17 secondsentries and because we are using compression the file size was 3.8 MB and now that we have disabled it the file
1:08:251 hour, 8 minutes, 25 secondssize becomes 26 M that's a huge increase in size and imagine every client having
1:08:321 hour, 8 minutes, 32 secondsto download that file it it it caes a lot of based of bandwidth and that is why we need compression so that if the
1:08:401 hour, 8 minutes, 40 secondsresponse size is very large we can compress it to a format and on the client side the browser can decompress
1:08:481 hour, 8 minutes, 48 secondsit and it will get the same response and this is another important topic which we
Chapter 16: Persistend connections and keep-alive
1:08:551 hour, 8 minutes, 55 secondswon't really work with it's good to know that it exists behind the scenes in the early days of HTTP specifically HTTP 1.0
1:09:041 hour, 9 minutes, 4 secondseach request response cycle required a separate connection to the server now this created inefficiencies since
1:09:111 hour, 9 minutes, 11 secondsestablishing and closing TCP connections is resource intensive and slow to address this persistent connections were
1:09:191 hour, 9 minutes, 19 secondsintroduced in HTTP 1.1 now with persistent connections a single TCP connection can be reused for for
1:09:251 hour, 9 minutes, 25 secondsmultiple requests and responses avoiding the overhead of opening and closing a collection for every interaction and for
1:09:341 hour, 9 minutes, 34 secondsachieving that they introduced this header called keep alive keep alive is the mechanism that enables persistent
1:09:421 hour, 9 minutes, 42 secondsconnections it allows the client and server to reuse the same connection for multiple request responses until one of
1:09:501 hour, 9 minutes, 50 secondsthem decides to close it so what are some key points to remember here in sttp 1.1 connections are persistent by
1:09:571 hour, 9 minutes, 57 secondsdefault we won't have to do anything explicitly about them meaning they remain open for further requests unless
1:10:041 hour, 10 minutes, 4 secondsexplicitly closed and multiple SB request and responses can be sent over a single connection this reduces latency
1:10:121 hour, 10 minutes, 12 secondsand saves resources as fewer connection need to be established now the second thing is the keep alive header while
1:10:191 hour, 10 minutes, 19 secondspersistent connections are default in HTTP 1.1 the connection keep alive header is it's still sometimes used to
1:10:261 hour, 10 minutes, 26 secondsexplicitly ask the server to keep the connection open this header can also include option like how long the
1:10:331 hour, 10 minutes, 33 secondsconnection should remain open with a timeout or how many requests can be sent before the connection is closed with the
1:10:411 hour, 10 minutes, 41 secondsmax value now the third thing is when connection is set to close and when that is specified the connection is closed
1:10:481 hour, 10 minutes, 48 secondsafter the response is sent this is the behavior in HTTP 1.0 by default and it can still explicitly enforced in HTTP
1:10:561 hour, 10 minutes, 56 seconds1.1 that is some amount of information you just have to understand but you usually won't be working with them the default values work fine one last topic
Chapter 17: Multipart data and chunked transfer
1:11:051 hour, 11 minutes, 5 secondsthat I want to cover is handling large request and responses how server takes
1:11:121 hour, 11 minutes, 12 secondsin large request like Files video files image files audio files any kind of file which are very large compared to our
1:11:201 hour, 11 minutes, 20 secondstypical Json and how client can receive large responses in the same way so let's just jump into the demo and see how it
1:11:291 hour, 11 minutes, 29 secondsusually works now here we have two examples in one we will see how clients can send large request to the server and
1:11:381 hour, 11 minutes, 38 secondsin the second one we'll see how servers can send large responses to the client first one is multiart request multiart
1:11:461 hour, 11 minutes, 46 secondsis usually used for sending large files or any kind of files to the server from the client and the difference between
1:11:531 hour, 11 minutes, 53 secondsour typical Json request body is in multiart request the file the data of the file the binary data is transferred
1:12:011 hour, 12 minutes, 1 secondto the server in Parts in different parts that's why it is called multiart request so let's see how it looks like I
1:12:091 hour, 12 minutes, 9 secondshave selected a picture and let's click on upload file now let's look at the response of
1:12:181 hour, 12 minutes, 18 secondsthis here is what the request looks like it is a post request and we are specifying a Content length and our
1:12:261 hour, 12 minutes, 26 secondscontent type is multiart form data and this is the important part the boundary
1:12:331 hour, 12 minutes, 33 secondsand why we need this is since our binary data the binary data of the file is
1:12:401 hour, 12 minutes, 40 secondstransferred in parts we want to specify what is going to be the delimit what will separate the parts right we need
1:12:481 hour, 12 minutes, 48 secondssome kind of code that will separate the parts so we are saying this will be our delimiter and if we do a search
1:12:591 hour, 12 minutes, 59 secondshere we have the delimeter at the start of the binary data and the next occurrence
1:13:051 hour, 13 minutes, 5 secondsis at the end of it when the all the binary data ends in the request body right that is the use of the boundary
1:13:141 hour, 13 minutes, 14 secondsparameter and that is how we transfer a large file to the server and the server can read the file responds with the some
1:13:221 hour, 13 minutes, 22 secondsdetails of the file in order to say that the upload was successful the idea is whenever we want to transfer large files to the server we should use multiart
1:13:321 hour, 13 minutes, 32 secondsrequests okay now the second thing is receiving large responses from the server for this demo I have used a large
1:13:411 hour, 13 minutes, 41 secondstext file in the server side and we want to stream the data to the client side in chunks that's what we want to do so
1:13:501 hour, 13 minutes, 50 secondslet's start the so let's start the request and see how it looks like click on stream
1:13:571 hour, 13 minutes, 57 secondsdata so as you can see this is the first chunk okay so if you go
1:14:091 hour, 14 minutes, 9 secondshere you can see that we are receiving chunks continuously from the server in different different requests so the request is pretty much a normal request
1:14:181 hour, 14 minutes, 18 secondsit is a get request let's look at the response what the response looks like these are the three important things that we have to to consider one is
1:14:261 hour, 14 minutes, 26 secondscontent type it is saying that it is not a text content right it is a text event stream which says it will stream the
1:14:341 hour, 14 minutes, 34 secondsdata to the client through different events and the second one is the connection keep alive it says keep the connection alive until all the data is
1:14:421 hour, 14 minutes, 42 secondssent and if is here we are still receiving the chunks and we can keep scrolling and scrolling and until the file is completely transferred the
1:14:511 hour, 14 minutes, 51 secondsserver will keep sending the data in chunks and how does it work because of these headers the content type text
1:14:581 hour, 14 minutes, 58 secondsevent stream and the connection keep live right and the client keeps appending all the data that it is receiving from the server and
1:15:061 hour, 15 minutes, 6 secondsconstructing this whole text file and that is how we transfer a large file
1:15:131 hour, 15 minutes, 13 secondsfrom a server to the client using chunk transfer or text event stream and the last thing before we end this lesson I
Chapter 18: SSL, TLS and HTTPS
1:15:211 hour, 15 minutes, 21 secondsjust want to give a brief idea about what these terms mean SSL or TLS or https even though we don't explicitly
1:15:281 hour, 15 minutes, 28 secondswork with them it's good to know what are these SSL was the original protocol for securing Communications between
1:15:361 hour, 15 minutes, 36 secondsclient like a web browser and server it encrypts data so that the sensitive information like passwords or credit
1:15:441 hour, 15 minutes, 44 secondscard numbers cannot be intercepted by attackers right it was the original encryption mechanism between clients and
1:15:501 hour, 15 minutes, 50 secondsserver now currently SSL is outdated due to some some security vulnerabilities and has been replaced by TLS so this is
1:16:001 hour, 16 minutesthe modern version of the encryption that client and servers use for data transmission TLS is a modern and more secure version of SSL it encrypts data
1:16:091 hour, 16 minutes, 9 secondsin transit ensuring that any data sent between the client and server is protected from interception and
1:16:161 hour, 16 minutes, 16 secondstampering how it works is TLS uses certificates to authenticate the server and establish an encrypted connection preventing Eve dropping and data bries
1:16:261 hour, 16 minutes, 26 secondsTLS is continuously updated with newer versions offering better security the current recommended version is TLS 1.
1:16:341 hour, 16 minutes, 34 secondsand what is https then https is basically HTTP but more secutive
1:16:411 hour, 16 minutes, 41 secondsfeatures which is which are provided by SSL or TLS initially it was SSL and now
1:16:481 hour, 16 minutes, 48 secondsit is TLS the underlying mechanism is TLS and https is the one which uses TLS
1:16:561 hour, 16 minutes, 56 secondshow it works is when you visit a website using https TLS encrypts the communication
1:17:021 hour, 17 minutes, 2 secondsbetween your browser and the server this protects sensitive data like login credentials from being intercepted by the attackers and that much information
1:17:111 hour, 17 minutes, 11 secondsis more than enough on this topic that's all you need to know about TLS and sdps to work on application Level great we
1:17:201 hour, 17 minutes, 20 secondstalked about a lot of stuff I hope you're able to digest that and I hope you rewatch some of the sections so that
1:17:281 hour, 17 minutes, 28 secondsyou are able to internalize all of them and overally this is all you need to know about HTTP at least of course there
1:17:371 hour, 17 minutes, 37 secondsare more stuff to read if you want on HTTP or TLS or PCP protocol different different components of HTTP but in
1:17:451 hour, 17 minutes, 45 secondsorder to work on backend systems if you understand this much if you internalize this much and you can visualize the
1:17:531 hour, 17 minutes, 53 secondswhole flow of all the the components that we talked about today then you're good to go you'll be able to understand all you need to understand and you'll be
1:18:011 hour, 18 minutes, 1 secondable to debug most of the stuff now that you understand how the system works behind the scenes and what are the components that come into play in
1:18:091 hour, 18 minutes, 9 secondsdifferent different flows that's all about http

Sync to video time
```
