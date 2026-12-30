# Video 10 — What are controllers, services, repositories, middlewares and request context?

- Creator: Sriniously.
- Playlist entry/source label: 10 / 10 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 59:57 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `4b6fab9e-dc75-4de0-a334-e0d197dab756`), including eight chapter labels and timestamps through 59:54.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: Introduction to backends
0:000 secondsin this video we are going to cover three topics handl services and repository pattern middle a and request
0:088 secondscontext initially the plan was to cover each Topic in different different videos
0:1414 secondsso this was supposed to be three videos but since these three topics are so
0:2222 secondsclosely related with each other in fact pretty much all the topics are closely related to each other since we are talking about backends here but I cannot
0:3131 secondsgo ahead and make a 100 hours video right so in this case these are in this case these are very closely rated to
0:3838 secondseach other and it'll be easier to explain all three of them in the same context instead of repeating the same
0:4646 secondsthing again and again in different different videos and that's the reason we are going to cover all three of the topics in this same video now let's talk
0:5555 secondsabout handlers services and repositories I know that I have talked about this topic in different different videos I
1:021 minute, 2 secondshave mentioned it in fact I have even explained it a little bit in other videos so it might sound a little bit uh
1:091 minute, 9 secondsrepetitive but uh I have never officially covered this topic so this is the time that we can do that okay so
1:191 minute, 19 secondslet's start with client and server we have our client here and we have say
Chapter 2: Request lifecycle overview
1:271 minute, 27 secondsserver here okay this is our client and server and we communicate with each
1:331 minute, 33 secondsother over HTTP now when a client sends a request when it sends a request it reaches our server so the moment it
1:421 minute, 42 secondsreaches our server and until the moment it receives a response there are a lot
1:491 minute, 49 secondsof things happening uh in the server and we call that a request life cycle we already talked about the
1:571 minute, 57 secondsrequest life cycle external to the server like what happens at this point the sending the request and sending the
2:042 minutes, 4 secondsresponse but we have not covered the request life cycle inside the server what happens inside the server throughout the life cycle of the request
2:122 minutes, 12 secondsso let's cover that what happens now the request reaches here and we have our
2:212 minutes, 21 secondsentry point the entry point of the server the entry the moment our operating system forwards that
2:292 minutes, 29 secondsparticular h P request to the particular Port it can be 3,000 it can be 4,000 any
2:352 minutes, 35 secondsport that your server is running your operating system forwards that request to your server and the request reaches your server that is the entry point of
2:442 minutes, 44 secondsyour request now what happens your server must be doing some kind of listen on some particular port and that's how
2:512 minutes, 51 secondsit gets the request at the start of the request what happens we have routing after the request reaches our server
2:592 minutes, 59 secondsentry point we have routing mechanisms we have different different routes for example users then we have users sl12
3:083 minutes, 8 secondsthree we have Dynamic routes and etc etc we have already talked about routing and all it reaches our routing algorithm and
3:163 minutes, 16 secondsdepending on the routing algorithm we map that request to a particular Handler Handler is basically
3:253 minutes, 25 secondsany function that we have predefined that is supposed to handle the request of that API we have mapped some kind of
3:343 minutes, 34 secondsfunction for this as a Handler for this route now we have the concept of
3:423 minutes, 42 secondshandlers or controllers services and repositories and why do we have three separate components why don't we only
3:503 minutes, 50 secondshave a single Handler which does all the stuff and the thing is we can have that there is no uh requirement that we have
3:583 minutes, 58 secondsto separate out the responsibilities into three different components there is no hard requirement it is just a design pattern
4:064 minutes, 6 secondsso that your code base is scalable it is more maintainable and it is easier to add features and it is easier to debug
4:154 minutes, 15 secondsthings right now let's see what are the responsibilities of these three components the first level once we get
Chapter 3: Handler responsibilities
4:214 minutes, 21 secondsthe request here uh from the routing algorithm it reaches the Handler or the controller so we have here Handler slash
4:314 minutes, 31 secondscontroller okay what is the responsibility of this we get the request and in pretty much all the
4:384 minutes, 38 secondsservers does not matter you're dealing with goang or nodejs or python those are the three languages that I have
4:454 minutes, 45 secondspersonally used so I'm not aware how the pattern Works in other language but I'm pretty sure is is an established pattern right uh in each Handler you will
4:544 minutes, 54 secondsreceive at least two objects or two variables depending on what programming language that you are using you'll receive two
5:035 minutes, 3 secondsobjects or two variables one is the request object one is the response
5:105 minutes, 10 secondsobject and the Handler can take out values from that HTTP request from the request object and it can send responses
5:205 minutes, 20 secondsand it can modify response headers etc etc using the response object this is why we get these two objects and we
5:285 minutes, 28 secondsdon't necessar add these two objects ourselves the the runtime the programming language that you are using
5:365 minutes, 36 secondsif you're using go then go provides these two objects to you uh by default
5:435 minutes, 43 secondson your handlers parameters and similarly for noes also if you're using Express or anything like that you will get this request and response provided
5:515 minutes, 51 secondsto you you don't have to add them you will get them for each request now what happens at the entry point of Handler what is the first thing that comes to
6:006 minutesyour mind that we need to find what is the request about we already know that what is this API supposed to do because
6:086 minutes, 8 secondsthis API was routed to a particular route above here and we got this in this particular handle so we know that what
6:166 minutes, 16 secondsparticular API that this client is trying to call we already have that part of the information now we want to take
6:246 minutes, 24 secondsout different different values so that we can process the request and send a response accordingly we can do different
6:326 minutes, 32 secondsuh database operations we can do external Logics we can do external API calls we can do uh we can send emails we can send notifications we can do a lot
6:416 minutes, 41 secondsof things inside our uh processing logic and we have to send a response or we don't have to send a response depending
6:486 minutes, 48 secondson what kind of request it is if it is a delete request then uh restful standards say that you have to send a response
6:576 minutes, 57 secondscode of 204 no content uh with an empty response body depending on that we can
7:047 minutes, 4 secondsdecide what response now at the entry point what is the first thing that comes to your mind that you have to take out
7:117 minutes, 11 secondsthe data from this request object that is the first responsibility of a Handler of a controller so this is what you have
7:207 minutes, 20 secondsto keep in mind again this is not a necessary requirement you can do everything in your Handler SL controller but in a typical backend architecture
7:297 minutes, 29 secondsthis is how how we structure it to make it more skillable now the first entry point of your controller or Handler your responsibility is taking out the data
7:387 minutes, 38 secondsfrom the request object depending on what kind of request it is if it is a get request if it is a get request you
7:457 minutes, 45 secondshave to take out the query params right if it is a post request you have to take out the request body similarly for
7:537 minutes, 53 secondsdelete we can take out the request body and for put or patch we can also take out the request body depending on what
8:028 minutes, 2 secondskind of request that is we can take out the request body that is the first responsibility of a Handler or a controller now we've already talked
8:098 minutes, 9 secondsabout serialization and deserialization and there is the reason we are following this order we are trying to trace the uh
8:188 minutes, 18 secondsflow of the request from top to bottom right the request started from the client and that's why the first thing
8:258 minutes, 25 secondsthat we covered was how HTTP life cycle work works right then we went into uh
8:338 minutes, 33 secondsrouting then we went to serialization and deserialization then validation and Transformations etc etc right we are
8:408 minutes, 40 secondsfollowing the request from the top until it reaches our repository or our
8:468 minutes, 46 secondsdatabase layer okay we already know that we have do some kind of serialization and deserialization at this point
8:548 minutes, 54 secondsbecause the request the client sends a request and that request is serialized into a Json format because it has to
9:019 minutes, 1 secondtravel over the internet and Json is a serializable format that is used across
9:089 minutes, 8 secondsfront end and backend boundaries and there are other serialization formats but Json is the most popular one as of
9:169 minutes, 16 secondsnow okay now the first thing that we have to do in the controller layer depending on your programming languages
Chapter 4: Validation and transformation
9:239 minutes, 23 secondsthe implementations might be different but this is a common pattern the first thing that you have to do is
9:309 minutes, 30 secondsdeserialize the Json object that you received from the request into your
9:369 minutes, 36 secondsnative data format now if it is a node just backend then you might not necessarily do this step there will be a
9:449 minutes, 44 secondsmiddleware somewhere somewhere Upstream before the routing happens which derealize all the Json into JavaScript
9:529 minutes, 52 secondsobjects right that's why we have Json do body parer ET ET middle in our node J apps so that's that's why we don't
10:0010 minutesnecessarily do the Step at the Handler layer but in other programming languages like go or python we have to do this
10:0710 minutes, 7 secondsstep explicitly we have to deserialize whatever Json that we receive in the request into a our native format so if
10:1610 minutes, 16 secondsit's a go app we have to deserialize into a native struct if it is a python app we have to deserialize into a
10:2510 minutes, 25 secondsdictionary or a class and similarly for rust we can disiz into a struct etc etc
10:3210 minutes, 32 secondsright we have to take the Json data and convert into a format that we can understand that our programming language
10:4010 minutes, 40 secondscan understand that it has to follow its native data format this the first thing that the Handler does takes out the data
10:4810 minutes, 48 secondsfrom the request object and it deserializes into the native format of the programming language that you are
10:5610 minutes, 56 secondsusing that is the first step okay this is also called binding depending on what
11:0311 minutes, 3 secondsframework that you are using but most of the Frameworks use this terminology which is called binding the request body
11:1111 minutes, 11 secondsinto your native format and and at this step if the deserialization fails or
11:1711 minutes, 17 secondssome error occurs then we send a request uh we send a response to the client with
11:2411 minutes, 24 secondsthe status code of 400 which is bad request use the error code of 400 to tell the
11:3311 minutes, 33 secondsclient that this request is not valid something is wrong with this request payload right we send the 4and request
11:4211 minutes, 42 secondsand we terminate the request at this point we don't continue we don't proceed ahead right first thing now second thing
11:5111 minutes, 51 secondsand again I am talking about an ideal production grid backend pattern now okay
11:5811 minutes, 58 secondsdepending on on the implementation you might not have a validation layer but we have already talked about validation and transformation in a previous video and
12:0712 minutes, 7 secondsthe advice is you should validate everything that is coming inside your server from an external client
12:1412 minutes, 14 secondseverything starting from your path parameters to your request body to your request uh query parameters etc etc
12:2312 minutes, 23 secondseverything that you can validate and be as specific as possible while you're validating it we have already covered these things in
12:3112 minutes, 31 secondsour validation transformation video now that's the second thing that happens here once we have deserialized the data
12:3812 minutes, 38 secondsinto a native format now we understand the data our programming language can make sense of the data it cannot make
12:4512 minutes, 45 secondssense of the Json data because uh that is a serializable format and not every programming language JavaScript has a
12:5212 minutes, 52 secondsvery good support for Json because Json is inspired by the JavaScript object and it has first support for Json but then
13:0113 minutes, 1 secondyou come to other programming languages you don't have as uh smooth integration with Json we have to do a lot of manual
13:0913 minutes, 9 secondsprocessing right now at the second step we do validations and Transformations we take the data that we have bound here to
13:1813 minutes, 18 secondsour native format let's say we are using go programming lger now we have a struct if you are using python now we have a
13:2613 minutes, 26 secondsclass or a dictionary which contains all the data that the client has sent but in
13:3313 minutes, 33 secondsour own programming language format the client is using JavaScript it has sent using Json but now we have a struct in
13:4113 minutes, 41 secondsgo which contains the same data in a different representation but with the same values now we take that data and we
13:5013 minutes, 50 secondsvalidate it we validate it we make sure that all the data that the client has sent it is in the expected format all
13:5813 minutes, 58 secondsthe mandatory values are sent all the values that are sent are in the expected format there is no malicious intent
14:0614 minutes, 6 secondsthere is no uh missing values etc etc everything that we do in a validation pipeline after we validate it we also
14:1614 minutes, 16 secondsoptionally do a transformation what does transformation mean transformation is basically after we validate the data
14:2314 minutes, 23 secondsthat has come from the client we do some kind of modifications to make it convenient for our server to process the
14:3014 minutes, 30 secondsdata for example we can set defaults let's say we have a get AP we have a get
14:3714 minutes, 37 secondsAPI where we are fetching all the books we are fetching all the books and there
14:4314 minutes, 43 secondsis a query parameter the client can send which is sort and in the value can be
14:5014 minutes, 50 secondsname or by date the created date of the book right these are the values that the
14:5614 minutes, 56 secondsclient can send and the require mment is and this is a good pattern that you should establish in your backend apps
15:0415 minutes, 4 secondsthat query parameters you should try your best to do all the query parameters optional right that should be your
15:1215 minutes, 12 secondsrequirement that is a good pattern to establish early in your API design and we'll cover all about API designs all the best practices restful architecture
15:2115 minutes, 21 secondsand everything in the next video that is all about API designs and principles and how to think about apis how to design
15:2815 minutes, 28 secondsdesign them etc etc so there you'll have all your doubts cleared about this how to structure this how to uh start about
15:3615 minutes, 36 secondsthis but just a info for the sake of this video that you should try to make all your query parameters in your apis
15:4415 minutes, 44 secondsoptional and coming back to transformation let's say this is the requirement the client can send two values in the sort query parameter
15:5215 minutes, 52 secondseither name or date and if the client sends name you have to sort all the books by the name of the book books or
16:0016 minutesif it sends date then you have to sort by the date of the book at what date that book was created now in the
16:0716 minutes, 7 secondstransformation pipeline let's say uh this request went through the validation and client did not send any query parameters it just send CL books that is
16:1616 minutes, 16 secondsthe URL it did not send any query parameters in the validation pipeline it goes through because you have made all
16:2316 minutes, 23 secondsthe query parameters optional as a good pattern so the validation pipeline succeeds you don't get any errors you don't send any 400 bad request errors to
16:3216 minutes, 32 secondsyour client it goes through now it reaches your transformation pipeline now you want to uh make it convenient for
16:4016 minutes, 40 secondsyour database layer to process the data and that is the reason in the transformation pattern what you can do
16:4716 minutes, 47 secondsif the client has not sent any query parameters you can set defaults you can set defaults here which means in the
16:5516 minutes, 55 secondstransformation pipeline what you will do you will check if there is if there are no query parameters passed you set the
17:0317 minutes, 3 secondsvalue of sort as dat or depending on the requirements you can also set it to name that's why we use transformation
17:1117 minutes, 11 secondspipeline so that we can do a couple of operations on the data that we have received from the client before it goes
17:1817 minutes, 18 secondsto the database layer or before it goes to the service layer so that we can make it more intuitive and more uh convenient
17:2717 minutes, 27 secondsfor our down stream layers to process the data in a more expected way let's say we did not pass anything then the
17:3417 minutes, 34 secondsservice layer has to check if the S field is passed or not if it not passed then do this if it is passed then do
17:4117 minutes, 41 secondsthis then we have a condition Branch there so a lot of inconvenience but still doing this makes your code a lot
17:4917 minutes, 49 secondsmore readable it makes your code follow an expected path of processing that's why we have validation and transformation byeline we won't go too
17:5717 minutes, 57 secondsdeep into this we have already covered about this in the previous video that's the second thing your Handler does now you have taken out the request object
18:0518 minutes, 5 secondsthe request information from the request object then we have validated the data you have transformed the data according
18:1218 minutes, 12 secondsto your convenience now you have a solid data format that is ready to get processed that is ready to get processed
18:2118 minutes, 21 secondsby your Downstream layers now at this point what happens the controller layer controller layer calls the service layer
Chapter 5: Service layer role
18:3018 minutes, 30 secondswith all the data that it has properly validated and transformed it passes that data to the service layer and all the
18:3818 minutes, 38 secondsinformation that the service layer might need to process the data for example the authentication information like user ID
18:4518 minutes, 45 secondsthe user permissions etc etc pass all those data and then the service layer starts processing now what happens in
18:5318 minutes, 53 secondsthe service layer now the service layer ideally should not deal with any kind of
19:0119 minutes, 1 secondHTTP related stuff we try to limit all the HTTP related stuff in the controller layer for good reasons that we'll
19:0819 minutes, 8 secondsexplore a a little bit later now the service layer is just a function you can think of service layer just a just a
19:1719 minutes, 17 secondsfunction that has nothing to do with any kind of backend frontend interaction or such if you take a look at your service
19:2519 minutes, 25 secondsmethod then from one look you should not not be able to tell that this is a function that is being used in an API
19:3419 minutes, 34 secondsthat is a good pattern to follow your service layer should be in isolated manner should be doing all the processing and then returning the data
19:4219 minutes, 42 secondsit should take some data process it and returns and data without worrying about what Response Code to return to the
19:5019 minutes, 50 secondsclient what kind of data it is receiving should the validation etc etc you should not have to worry about all those stuff that is the responsibility of the
19:5819 minutes, 58 secondsHandler layer that's where we draw the line the responsibility line okay now what happens in the service layer it
20:0520 minutes, 5 secondstakes all the data that is needed to process uh that is needed to do all the operations that we want to do then what
20:1320 minutes, 13 secondsit does it calls the repository method for your database operations if that is needed there are of course service
20:2020 minutes, 20 secondsmethods for example if this service is only supposed to send an email to some client or to some user then what does in
20:2920 minutes, 29 secondsthe data it might be receiving the email address and it takes that email address it executes the logic which sends the
20:3720 minutes, 37 secondsemail to the client and it then returns a response that looks something like
20:4320 minutes, 43 secondsthis success is true to your Handler back it can also do something like this without calling the repository method we
20:5120 minutes, 51 secondsalso have services like this or if it needs to deal with databases whether it needs to persist some data or whether it
20:5820 minutes, 58 secondsneeds to fet some data from the database then it uses the repository layer for that kind of information now at this
Chapter 6: Repository pattern
21:0721 minutes, 7 secondspoint what happens we have the repository we have the repository layer or the database layer depending on what
21:1421 minutes, 14 secondsterminology that you and your team is using the r again takes the data whatever data that needs to be inserted
21:2221 minutes, 22 secondsor whatever data that needs to be fetched now all the requirements of the data for example we received the parameter sort from Upstream from
21:3121 minutes, 31 secondsour Handler which either has a value name or has a value date it takes the data service layer takes the data from the Handler and it passes the data to
21:4021 minutes, 40 secondsthe repository layer and the repository layer takes the data and it construct the database query the sole
21:4821 minutes, 48 secondsresponsibility of repository layer is it takes whatever the data that has to be inserted or it takes all the filtering data the Sorting data whatever data that
21:5621 minutes, 56 secondsis needed to fetch dat from database takes all the data it constructs the database query and it returns whatever
22:0422 minutes, 4 secondsthe result that was return return by the database it has a single responsibility take some data performs a database
22:1222 minutes, 12 secondsoperation returns it again the requirement is one repository method should only return one kind of data
22:1922 minutes, 19 secondswhich means let's say uh you have two repository methods one for getting all books and one for getting a single book
22:2722 minutes, 27 secondsthen ideally you should not pass an optional parameter in the same function and depending on the optional parameter
22:3522 minutes, 35 secondsyou should not return a single book or you should not return all books you should not do that repository methods have a single responsibility if that
22:4322 minutes, 43 secondsrepository method uh needs to return all books then it should return all books and if needs to return a single book
22:5022 minutes, 50 secondsthen it needs to take the idea of that book and it needs to return the single book that's how you should design your repository methods so that the service
22:5922 minutes, 59 secondslayer we have the service layer here the service layer has also service layer also has the responsibility to
23:0723 minutes, 7 secondsorchestrate which means it can take the different different data that is returned by the different different repository methods and it can like merge
23:1523 minutes, 15 secondsthose data take the necessary fields for different different results and it can return that data to the Handler okay that's the responsibility of the service
23:2323 minutes, 23 secondslayer a service layer can use multiple repository methods it can do different different operations to merge different types of data from the database and ET
23:3223 minutes, 32 secondsET a service layer can do a lot of things inside this a one service method but a repository method should do a
23:3923 minutes, 39 secondssingle thing is fetch some data depending on the requirements or insert some data depending on the requirement or delete some data depending on the
23:4623 minutes, 46 secondsrequirement okay and service layer orchestrates different different repository method or it does external API calling it sends notification it
23:5523 minutes, 55 secondssends like an email to your user Etc ET it does everything that an API needs to do all the actual processing of the API
24:0424 minutes, 4 secondshappens in the service layer handlers deal with data formats the input data formats the output data formats the
24:1324 minutes, 13 secondsactual processing happens in the service layer all the database calls happens in the repository layer that's how we
24:1924 minutes, 19 secondsisolate the three layers okay now the service layer called the repository layer for fetching all the books
24:2724 minutes, 27 secondsdepending on the S parameter it got the response from the repository layer and it returned that response to our Handler or to our
24:3524 minutes, 35 secondscontroller and we are back from the service layer the controller layer called the service layer and it returned
24:4324 minutes, 43 secondsthe data the service layer returned data and now we are back at the controller layer okay now what all happened one we
24:5124 minutes, 51 secondsdid The Binding of the data from the request in the controller layer we did validations and transformation s okay
25:0025 minutesthird thing what did did call service layer which did the actual processing of the data fourth we got the data what the
25:0925 minutes, 9 secondsnext thing to do send response to the client so as you can see the controller
25:1525 minutes, 15 secondslayer actually controls the data flow from client to server from server to client it got the data it did some
25:2425 minutes, 24 secondsvalidation transformation processed the data and now it will send the response an appropriate response back to our user back to the client and depending on the
25:3325 minutes, 33 secondssuccess or failure of the service method whether we were able to process the data or not the controller layer decides on a
25:4225 minutes, 42 secondsappropriate response code it can be 200 codes uh it can be 200 2011 204 depending on the success it can be any
25:5125 minutes, 51 secondsof the 200 series codes or if there was a failure then it can also be 400 if it is a class failure it will be 400 if it
26:0026 minutesis a server failure it can also be 500 and it is the responsibility of the controller layer to decide an appropriate response code and send an
26:0826 minutes, 8 secondsappropriate error message if it was an error or send an appropriate success message with the success data in this
26:1626 minutes, 16 secondscase it it will return all the books an array of books with a response code of
26:2326 minutes, 23 seconds200 because it it was successfully able to fetch all the books and then it will send the data back to the client that's
26:3126 minutes, 31 secondshow the request life cycle looks for a single API call and that's how handlers
26:3726 minutes, 37 secondsSL controllers services and repositories integrate or cooperate with each other
26:4426 minutes, 44 secondsto process data from a client and send an appropriate response back that's how we that's how cut next up we have
Chapter 7: Middleware implementation
26:5226 minutes, 52 secondsmiddleware in the same context now where do middleware come in in this whole picture of a request life cycle now
27:0227 minutes, 2 secondslet's do the whole request life cycle again but this time we'll use middle ver and we'll understand how middle W work and where do they actually come in okay
27:1027 minutes, 10 secondswe have a client let's not imagine client now let's say we get the request from a client now the moment we get a
27:1927 minutes, 19 secondsrequest the moment the request uh reaches our entry point the moment the operating system forwards our request to
27:2727 minutes, 27 secondsthe entry point our server from that moment on we can have different different
27:3427 minutes, 34 secondsfunctions different different functions in between like let's imagine these are break points these are boundaries of
27:4127 minutes, 41 secondsdifferent different functions and we can have this function then somewhere we can have our routing route matching stuff
27:4927 minutes, 49 secondswhere we forward a particular API call depending on which route it wants to go we can have routing here then again
27:5827 minutes, 58 secondsafter routing we can also have middle wees here right these are just different different boundaries here then we'll
28:0528 minutes, 5 secondshave our Handler service repository access then after this also we can have
28:1328 minutes, 13 secondsmiddle here until the response is sent back to the client now let's imagine What's Happening Here what are these
28:2228 minutes, 22 secondsboundaries okay we have this boundaries we we are already familiar about this part we are doing a routing here and
28:2928 minutes, 29 secondsthis part we that we just saw that the Handler takes the request it takes out the unnecessary data it does validation
28:3728 minutes, 37 secondstransformation it calls the service layer service layer does the processing by using the repository layer for database operations then it sends the
28:4428 minutes, 44 secondsresponse back then the Handler sends the response back to the client we already understood this part and this part now
28:5228 minutes, 52 secondswhat are these things what are these functions that are coming in between we call these functions middle ver and from
29:0029 minutesthe name you can take some meaning out of it that these functions are supposed to be executed somewhere in the middle
29:0929 minutes, 9 secondssomewhere in the middle of what in the middle of these things in the middle of routing in the middle of Handler services and repositories and in the
29:1729 minutes, 17 secondsmiddle of sending the response back to the client these functions are executed in the middle boundaries of different
29:2529 minutes, 25 secondsdifferent execution environments or different different exec context that's why they are called middlewares now why
29:3229 minutes, 32 secondsdo we use them what do they actually do middlewares also like normal handlers that we have already discussed that an
29:4129 minutes, 41 secondsHandler typically a Handler receives two things a request and a response by
29:4929 minutes, 49 secondsdefault in its parameters which is provided by our programming language or our framework or our library whatever
29:5729 minutes, 57 secondsthat we are using using to build our server these two objects request object and the response object that is provided
30:0530 minutes, 5 secondsto the Handler by default by the runtime environment in case of middlewares also since these are also one kind of
30:1330 minutes, 13 secondshandlers but with a one additional capability these also get a request
30:2030 minutes, 20 secondsthese also get a response object but these also get another thing called next next is a function and we'll come back
30:2930 minutes, 29 secondsto next soon these are the three things a typical middleware gets by default from the runtime from the language run
30:3730 minutes, 37 secondstime it gets three things one the request object one the response object to modifying the response and stuff and one is the next function and the use of
30:4530 minutes, 45 secondsnext function is we have these boundaries that we saw that there can be one middleware there can be another middleware and then there is the routing
30:5330 minutes, 53 secondsthen there is the multiple middle here or there cannot be a middle from the routing we can straight up go to Handler
31:0131 minutes, 1 secondright we can also skip these middlewares all the middle Wares are optional that's something you have to keep in mind middlewares are optional functions that
31:1031 minutes, 10 secondsdepending on your requirement that you can Implement that you can execute these things may be there and they may not be
31:1731 minutes, 17 secondsthere okay depending on your requirement middlewares receive three objects which are request response and next next is a
31:2531 minutes, 25 secondsfunction which is basically passes the the execution from one middleware to the next middleware to cross this boundary
31:3231 minutes, 32 secondsfrom one middleware to next middleware the runtime gives us one function called Next and as the name sounds we are just
31:3931 minutes, 39 secondsproceeding to the next mid l or the next execution function we cannot always say the next middleware because if we focus
31:4931 minutes, 49 secondson this execution this is going from one middleware to our routing or if you focus on here this going from one
31:5731 minutes, 57 secondsmiddleware to our handl that's why next function passes the execution to the next context whatever context next is
32:0532 minutes, 5 secondssupposed to process the request or is supposed to process the response next function call that okay that's the use
32:1332 minutes, 13 secondsof next function it just passes the execution to the next processing context that's all about next okay now since a
32:2332 minutes, 23 secondsmiddleware receives a request object and a response object you can already imagine that a middleware can take out
32:3132 minutes, 31 secondsvalues from your request and it can send a response back to the client from this point only the request may not reach our
32:3932 minutes, 39 secondsrouting part the request may not reach after the routing algorithm and it may not reach to the handlers Which is far
32:4832 minutes, 48 secondsahead in the request life cycle this middleware can do some logic and it can send a response back to the client from
32:5532 minutes, 55 secondsthis point on so okay because it receives a response object from the runtime that is the capability of a
33:0333 minutes, 3 secondsmiddleware it can take values out from request it can modify the values of the request and it can also send back a response to the client that's the
33:1233 minutes, 12 secondscapabilities of a middleware now why do we use middlewares okay why not do everything in the handlers only why do
33:2033 minutes, 20 secondswe use different different things now the obvious answer is because the same reason we use functions why do we use
33:2733 minutes, 27 secondsfunctions so that we don't have to write the same set of lines the same set of lines of execution all the time in
33:3633 minutes, 36 secondsdifferent different places we can just write those few lines in one function we can pack that in in one environment then
33:4533 minutes, 45 secondswe can call that function again and again in different different places depending on our requirement you can
33:5233 minutes, 52 secondspass different different parameter to it and change the order of the execution or the uh result of the execution but we can reuse that code in different
34:0034 minutesdifferent places that's the reason we use functions in programming same way we use middleware so that we can do some
34:0934 minutes, 9 secondslogic in our whole API request life cycle again and again in different different request so as a backend
34:1834 minutes, 18 secondsapplication your app receives thousands or depending on the scale depending on the popularity of your platform it might
34:2634 minutes, 26 secondsbe receiving thousands and millions and billions of requests every day and because of that you have to do some kind of common operations you have to do some
34:3334 minutes, 33 secondskind of uh security operations logging operations and authentication operations and data passing operations for all
34:4134 minutes, 41 secondsthose requests now you also as a huge backend application you also have hundreds and sometimes thousands of API
34:4934 minutes, 49 secondsend points now for each API endpoint you will have handlers there is no way avoiding that you have to write different different handlers for
34:5634 minutes, 56 secondsdifferent different API points that is there now if we don't have middlewares we have to perform the same set of
35:0535 minutes, 5 secondsoperations for each Handler we have to duplicate that code for each Handler and at this point you might also say that we
35:1335 minutes, 13 secondscan write a function and we can call that function in every Handler you can do that but this that is still some kind
35:2035 minutes, 20 secondsof duplication that you have to call that function in every Handler that is the reason to minimize that code
35:2835 minutes, 28 secondsduplication to minimize that redundancy we delegate the responsibility of dealing with some common operations
35:3635 minutes, 36 secondswhether it is security whether it is logging whether it is Data passing whether it is compression all these different different common operations we
35:4335 minutes, 43 secondsdelegate those parts to a different component of our request life cycle and we call that middleware functions
35:5135 minutes, 51 secondsmiddleware functions because they will be placed in the middle before it reaches the appropriate component before it reaches the Handler
35:5835 minutes, 58 secondsand they will do these common operations and depending on the result of those operations it can they can even send a response back to the client before that
36:0636 minutes, 6 secondsrequest reaches our handlers so that we don't waste our precious server resources that's I use middleware number
36:1536 minutes, 15 secondsone uh requirement being to reduce code duplication now the second thing to keep in mind is the order of middleware is
36:2436 minutes, 24 secondsimportant this order is important because as a request from our client reaches here at the enter point and
36:3136 minutes, 31 secondsstarting from this every middleware using next function passes the execution to the next middleware okay it passes this to the next middleware then it
36:3936 minutes, 39 secondspasses to routing then routing passes the execution to the next middleware then then then then then then until a
36:4636 minutes, 46 secondsresponse is sent back to the client this all happens using the next MW can use next function to pass the execution to
36:5336 minutes, 53 secondsthe next middle if there is one this order of passing the execution to all the different different middle is
37:0037 minutesimportant that's how our request will be processed the order is important now these are some examples where we use
37:0837 minutes, 8 secondsmiddleware typically in a backend application for let's say security purpose security purpose can be let's say we have different different
37:1637 minutes, 16 secondsmaterials let's say we have course then we have security headers to add security headers
37:2437 minutes, 24 secondsthen we have authentication middleware then we have rate limit let's see what each of these middlewares do then we'll understand why they are a
37:3237 minutes, 32 secondsmiddleware instead of a common function we have already understood course uh course U is basically a security
37:3937 minutes, 39 secondsmechanism a privacy mechanism followed by the browsers which states that your application that is running in the
37:4637 minutes, 46 secondsbrowser cannot access resources outside of your own origin which means if you have domain example.com then you can
37:5437 minutes, 54 secondsonly access resources from example.com that is a restriction browser poses on
38:0038 minutesyou as a client now to um bypass that not bypass necessarily but if the resource the remote resource sends a
38:0838 minutes, 8 secondsheader remote resource sends an appropriate header which says that your client is allowed to access the
38:1638 minutes, 16 secondsresources from this server in that case the browser won't block the response won't block that request that's why we
38:2438 minutes, 24 secondshave course so that we can limit what kind of clients at least web apps can communicate with our servers okay now on
38:3338 minutes, 33 secondsthe server side what happens is your server gets the request from the client and it has to check the origin of the
38:4038 minutes, 40 secondsrequest where it is coming from that is automatically given to us by our runtime we receive an origin value from where
38:4838 minutes, 48 secondsthe request is coming from and depending on the origin value and depending on what are the origins that we are
38:5738 minutes, 57 secondsallowing to communicate with us we can set some headers if it is an allowed origin that is if it is the front end
39:0639 minutes, 6 secondsdomain that is our frontend platform that is trying to communicate with our backend platform if that condition is true if it is our frontend platform in
39:1539 minutes, 15 secondsthat case we want to add the appropriate headers we have covered this whole workflow in our HTTP video right in the
39:2239 minutes, 22 secondsback end from first principles uh playlist that you can watch to understand how the course flow works we don't want to go too deep into this
39:3039 minutes, 30 secondssince it is about a different topic now you want to add this particular headers that will tell the browsers that it is
39:3839 minutes, 38 secondsallowed this request should be allowed in the same origin policy now we want that to happen if the origin matches our
39:4639 minutes, 46 secondsfrontend origin if that condition passes through we and want to add those headers and then we want to pass that on to the
39:5339 minutes, 53 secondsnext middleware as we have already seen as we have already seen here each middleware does something and passes that request to the next middleware or
40:0040 minutesit can send the response back to the client at this point in the course middleware what happens it gets the request it takes out the origin It
40:0940 minutes, 9 secondschecks if it is our front end domain if it is our front end domain it adds some headers to our response to our response
40:1840 minutes, 18 secondsobject it adds our some response headers that there is the allowed Origins and Etc then it passes that to the next
40:2640 minutes, 26 secondsexecution environment or for the next middleware okay if it does not match then we don't add any headers and the browser will block the request by
40:3440 minutes, 34 secondsdefault when we send the response back to the client okay now the question is why did we make this as a middleware
40:4140 minutes, 41 secondsbecause this is a function that needs to happen that needs to get executed for
40:4740 minutes, 47 secondseach API call that our server will receive that is the first requirement we
40:5440 minutes, 54 secondswant to reduce the code duplication it needs to deal with the request object or the response object in this case it it deals with both it takes the origin out
41:0341 minutes, 3 secondsof the request it modifies the response headers that is a second requirement there is some code that needs to run for each request and it needs to deal with the request and response object that's
41:1241 minutes, 12 secondswhy me made this a middleware so that we don't have to do this for each Handler okay this is the perfect requirement for
41:2041 minutes, 20 secondsa middleware that's why course is usually implemented in the middleware layer not in the Handler layer okay
41:2741 minutes, 27 secondssimilarly we have security headers from the server we can set different different security headers for example content security policy etc etc and we
41:3641 minutes, 36 secondswant to set that for each API call that we receive that's why we also made this a middleware it gets the request it adds
41:4541 minutes, 45 secondsthe appropriate security headers and it forwards that to the next middleware similarly we have authentication we make authentication as
41:5441 minutes, 54 secondsa middleware because we don't want to duplicate the function of getting the token uh usually when we authenticate we
42:0142 minutes, 1 secondtake the token if you have seen the authentication authorization video in the pack in from first principles playlist then you'll understand this
42:0842 minutes, 8 secondsusually in authentication we take some kind of token can be JW it can be S ID Etc from the request object and from the
42:1742 minutes, 17 secondsheaders or from the payload or whatever your implementation is we do some kind of logic to verify whether it is proper
42:2542 minutes, 25 secondscredentials or not whether it is a proper token or not depending on the success or failure of that if it is a
42:3242 minutes, 32 secondsfailure then we send a 401 unauthorized error code to the client right from here
42:4042 minutes, 40 secondswithout going to our Handler layers without forwarding the request to the next middleware we immediately send an
42:4742 minutes, 47 secondserror code back to the client and we terminate the request right there or if it was a success what we do we authenticate we take out whatever
42:5642 minutes, 56 secondsdetails is is needed for example the user ID or the permission or the role of the user whether the user is admin or
43:0543 minutes, 5 secondsnot etc etc we take this we add this to our request context and that's the reason the request context is our next
43:1343 minutes, 13 secondstopic of discussion we add this information to our request context and we forward it to our next middleware we don't um send the response back to the
43:2243 minutes, 22 secondsclient immediately that we do only in case of failures that's the reason we make authentication as a middleware so
43:2943 minutes, 29 secondsthat for each request and for each request it verifies the credentials or the token and accordingly it terminates
43:3843 minutes, 38 secondsthe execution or it passes the execution with the appropriate metadata like user ID and user role to the next middleware
43:4543 minutes, 45 secondssimilarly rate limits rate limits we Implement so that one client cannot do a lot of request in a short amount of time
43:5443 minutes, 54 secondswe pred decide a reasonable number request that a client can send in a particular period and we add a
44:0344 minutes, 3 secondsmiddleware which checks that we do that with IP addresses we check that whether this IP address has made more than 30
44:1144 minutes, 11 secondsAPI calls in the last 2 seconds something like that we decide the threshold ourselves we decide the thresholds of the time and what time
44:1944 minutes, 19 secondsperiod we want to check we also decide the threshold of the API calls whether it is 30 API calls whether it is 500 API calls etc etc and according to that we
44:2844 minutes, 28 secondsImplement our rate limit if the client exceeds the limit what we do we send an error code of 429 which basically we send when there
44:3744 minutes, 37 secondsare too many requests from the client we send an error code of 4 to9 back to the client saying there are too many rquest in the short period of time if the
44:4644 minutes, 46 secondsclient has not exceeded the limits then we pass the execution to the next middle a using the next function okay that's
44:5344 minutes, 53 secondshow that's some of the examples of the security medal similarly we have logging middlewares and monitoring logging middlewares logging and monitoring
45:0145 minutes, 1 secondmiddlewares which basically every time we get an HTTP request let's say we got got a get request okay we can do some
45:0945 minutes, 9 secondskind of logging in our server uh in our terminal or whether a log file so that we can later on it helps us debug
45:1745 minutes, 17 secondsinformation it helps us in reports ET Etc to track different different parameters for each request this
45:2445 minutes, 24 secondsmiddleware gets different different parameters out of that request for example what is the path we are trying to access which is users uh what is the
45:3345 minutes, 33 secondsrequest method which is get what are the query parameters what is the request board ET we can log a lot of information for each request so that it's easier to
45:4245 minutes, 42 secondsdeug and it's easier to audit and etc etc okay that is the example of logging middle we also have Global error
45:5045 minutes, 50 secondshandling and this is very important uh you feel every backend application should some kind of should have some kind of global error handling so that
45:5745 minutes, 57 secondswhat happens it does not matter uh at what point some error occurs in your application it can happen in the Handler
46:0546 minutes, 5 secondslayer it can happen in the service layer or it can happen in any of the middlewares that are executing in between in between different different function boundaries in all these
46:1446 minutes, 14 secondsdifferent different execution environments does not matter at what point an error occurs this middle lay can get that error it will get that
46:2246 minutes, 22 secondserror uh that generic error whatever happened and from that what it can do it can find out whether this is a client
46:3046 minutes, 30 secondserror or not we can Define different different parameters or different different fields inside the errors to indicate whether this error was a client
46:3846 minutes, 38 secondserror or this was a server error something went wrong in our server execution depending on that it can send a 400 errors or 500 errors and it can
46:4846 minutes, 48 secondssend a properly structured error message which usually has a message or some kind of code so that the front end can render
46:5646 minutes, 56 secondsdifferent different uh userfriendly messages depending on the code or the ID sometimes also called ID and the status
47:0547 minutes, 5 secondsback to our client so the goal of the global error handling middleware is it takes out an unstructured error from
47:1247 minutes, 12 secondsanywhere from our app and since it is a middleware it has access to that and because of the nature of global error
47:2047 minutes, 20 secondshandling middleware usually what we do in our middleware life cycle we have different different middleware at different different points right it is the entry point this is the first
47:2847 minutes, 28 secondsmiddleware that happens and this is the last middleware usually what happens we keep the error handling middleware at the last we send a response back to our
47:3647 minutes, 36 secondsclient because in all these different different executions error might happen in any of these cases so the last
47:4347 minutes, 43 secondsmiddleware can get that it can check whether some error occurred if it did then it can properly structure that error and send a properly structured
47:5247 minutes, 52 secondserror message back to the client that's the reason we use error middleware error close Global error handling middleware at the last point of our execution as
48:0048 minutesthe last middleware and as I said The Ordering of middleware is important because if you use error middleware
48:0848 minutes, 8 secondssomewhere in the middle then if some error happens in our Handler at this point then the error middleware won't
48:1548 minutes, 15 secondshave access to that error because the execution of that middleware was happening here but our error occurred
48:2248 minutes, 22 secondssomewhere in the here and the request flows this way okay it flows one way we cannot get the error back here that's
48:3148 minutes, 31 secondsthe reason we should think more about how we are ordering our middlewares now coming back we similarly have compression middle so that uh if you
48:4048 minutes, 40 secondshave a large response let's say we have a Json which has thousands and thousands of fields we can use some kind of compression algorithm like G etc etc to
48:4948 minutes, 49 secondscompress that response and send the response back typically modern browsers have the capability to decompress that
48:5648 minutes, 56 secondsresponse back to a format that browsers can understand that clients can understand so that during the transit a
49:0449 minutes, 4 secondscompressed format is in use but during the client dation process that compressed format is again converted
49:1249 minutes, 12 secondsinto a proper client form for example a JavaScript project etc etc right we also use middle in case of compression Etc
49:2049 minutes, 20 secondssimilarly for data passing the process of serialization and deserialization we can also delegate that to a middleware so that we don't have to do that in
49:2949 minutes, 29 secondsdifferent different handlers of course that depends on the requirement of your backend on your code base and what are the standards that you use what are the
49:3749 minutes, 37 secondsstyling standards that you are using but you can also do that you can delegate the validation transformation into a different middleware the data passing
49:4649 minutes, 46 secondsThe Binding of data the serialization and deserialization data to a different middleware so these are all the examples of how middlewares work and as I said
49:5449 minutes, 54 secondsThe Ordering of middleware is important that's the reason typically in our rec life cycle the first middleware that
50:0050 minutesgets executed is course because if it is coming from An Origin that is not supposed to have access to your server
50:0950 minutes, 9 secondsin that case you want to find out that information at the early stage of your request so that you can terminate the request right here that's the reason
50:1850 minutes, 18 secondscourse is executed the early face then we usually execute some kind of logging middleware then we have
50:2650 minutes, 26 secondsauthentication then at the end we have Global error handling as I said The Ordering of middleware is important depending on how you're structuring your
50:3550 minutes, 35 secondsapplication and what are your requirements you should spend some time in thinking at what order these requests
50:4350 minutes, 43 secondshas to be modified or at what order the request life cycle should follow to provide a appropriate experience to the
50:5250 minutes, 52 secondsclient which is making the API call and that's pretty much all about middle now somewhere at this point somewhere at
Chapter 8: Request context usage
51:0051 minutesthis point we talked about the authentication middleware and how it stores some kind of information like the
51:0751 minutes, 7 secondsuser ID and the user role in some kind of storage and it passes that to the next middleware uh to the next Handler
51:1451 minutes, 14 secondsokay and that part is called a request context is called a request context request context is also something that
51:2351 minutes, 23 secondsyou will see in a lot of backend applications uh does not whether we are using nodejs or goang or python etc etc
51:3151 minutes, 31 secondsevery framework every language every Library provides some kind of request context implementation uh request context can be an abstract concept um
51:4051 minutes, 40 secondsbut it it is also a concrete implementation the implementation logic might vary depending on what language or
51:4851 minutes, 48 secondsenvironment that you're using but this concept kind of Remains the Same across different different languages so what is this concept exactly request concept is
51:5651 minutes, 56 secondsbasically some kind of storage or some kind of state that is scoped for a particular request that is scoped for a
52:0452 minutes, 4 secondsparticular request that is limited to a particular request so each request so let's say you have a server you have a
52:1152 minutes, 11 secondsclient a client across the worlds you have hundreds and thousands of clients and each of them send different different different different requests
52:1952 minutes, 19 secondshundreds and thousands of requests for each client each of these API calls each of this request will will have a context
52:2852 minutes, 28 secondsattached to them depending on the implementation of your HTTP server okay each of them will have some kind of
52:3552 minutes, 35 secondscontext and why do we have this context so that we can have some kind of storage
52:4252 minutes, 42 secondsor some kind of state attached which is accessible across our middleware and
52:4952 minutes, 49 secondsHandler boundary so as you saw somewhere early here when the request reaches here and until the response is sent back to
52:5752 minutes, 57 secondsthe client there are different different function boundaries usually we have different different middlewares that are processing here there's a course middleware there's a logging middleware
53:0553 minutes, 5 secondsthen we have routing then we have authentication middleware then we have some kind of middleware that is limited to the application okay some kind of
53:1353 minutes, 13 secondspermission checks then we have the Handler logic then at the end we have Global error handling mod etc etc until response is sent back to the client we
53:2253 minutes, 22 secondshave different different middlewares now a context a context is typically some kind of storage usually a key value pair
53:3153 minutes, 31 secondswe store some kind of key value pairs inside the context so that this information is accessible by all these
53:3953 minutes, 39 secondsdifferent different execution environments it is accessible in all these middlewares now this middleware can set some value in this context now
53:4853 minutes, 48 secondsthis value will be accessible to this middleware at this point without explicitly passing those values directly
53:5653 minutes, 56 secondswith without coupling the system together too closely that's the reason we have some kind of state which is accessible by all these middlewares and
54:0454 minutes, 4 secondsall these handlers all of them receive this context this context or also called as a state which is limited to this
54:1154 minutes, 11 secondsrequest and is accessible by all the execution environments all the middlewares all the handlers etc etc
54:1954 minutes, 19 secondsokay so that our system is not closely coupled we have this state this is accessible by all of them which is modifiable by all of them some kind of
54:2754 minutes, 27 secondsstorage for the sake of convenience so in this example what we did in the authentication middleware what we did we
54:3554 minutes, 35 secondsverified the credentials of the user if it was a login attempt it was the first time the user was logging in we verified
54:4454 minutes, 44 secondsthe credentials the email and the password and and if it was successful we created a user if it was an already
54:5254 minutes, 52 secondsexisting user we took out the user ID and we also took out the role the role
54:5854 minutes, 58 secondscan be user or admin or sales any role right depending on your RB implementation we have already discussed
55:0655 minutes, 6 secondsRB in our authentication and authorization video from there you can uh understand what are roles and why do use them and also about different
55:1555 minutes, 15 secondsdifferent authentication methods okay so we have some kind of authentication mechanism and using which after the authentication is successful we have
55:2355 minutes, 23 secondsdifferent different information you have the ID of the user for our platform we have the role of the user whether it is
55:2955 minutes, 29 secondsa user it is admin Etc have a sales or different permissions whether the user has read permission for the resource
55:3855 minutes, 38 secondswhether it is a write permission etc etc all this metadata about the request and it is only limited to this request this
55:4755 minutes, 47 secondsparticular HTTP request this will be store in the context so that let's say your authentication middleware set these
55:5555 minutes, 55 secondsvalues in inside the context so later on Downstream your handlers your handlers
56:0156 minutes, 1 secondwhich is going to insert so it is a API which is a post API to the slash books
56:0856 minutes, 8 secondsendpoint so what your Handler can do somewhere Upstream your authentication middleware uh verified the credentials
56:1656 minutes, 16 secondsof the user verified the token of the user and it found out these information and it saved those information in the request context now what happens in the
56:2556 minutes, 25 secondsHandler when the execution reaches your Handler the Handler can take out this information the user ID the user role
56:3456 minutes, 34 secondsetc etc and what it can do it want to insert a book it want to insert a book into the database so a
56:4256 minutes, 42 secondsbook table might have a field called user ID so instead of taking the value of user ID from the client from the user
56:5156 minutes, 51 secondspayload instead of doing that what we do we take the user ID from the authentic ation information from the result of the
56:5956 minutes, 59 secondssuccessful authentication we can take out who is the user that is making this API call and that's how we take the user
57:0657 minutes, 6 secondsID and we insert that into the database and why do we do this because if we take the user ID from the client a client with a malicious intent client with a
57:1557 minutes, 15 secondsmalicious intent can send the user ID of some other user to do unexpected operations in our server that's the
57:2357 minutes, 23 secondsreason when we want to access the user ID we want to store or when we want to check different different user related information we take that information out
57:3157 minutes, 31 secondsof the authentication middleware we save that into a context and in the downstream methods in the handlers and
57:3857 minutes, 38 secondsin the next middlewares we take that user ID and we perform different different permission checks in the database layer or in different different
57:4557 minutes, 45 secondsRB layers depending on that information whether the user has permission to insert a book or not we can take that
57:5257 minutes, 52 secondsfrom this if the user is an user if the user is an admin so all in all a context is just a shared
58:0058 minutesstate that is accessible to all the middlewares and handlers so that our system is not closely coupled and we
58:0758 minutes, 7 secondshave some kind of state some kind of storage that is limited to one request similarly uh we can use uh the request
58:1558 minutes, 15 secondscontext to store the request ID so initially somewhere Upstream we can have a middleware which let's say somewhere
58:2458 minutes, 24 secondshere we have have a middle a somewhere here where we generate a unique ID let's say a uu ID we generate a uu ID and save
58:3358 minutes, 33 secondsthat in the context so throughout the execution of this request life cycle we use this particular ID we take that out
58:4158 minutes, 41 secondsfrom our context and we use that in different different information we can log the ID here and we can use the ID to
58:4858 minutes, 48 secondsmake API calls to different different uh Services let's say it's a microservice architecture so we can take that ID and we can
58:5658 minutes, 56 secondscall that API with this ID in somewhere in the header let's say x request ID or something like that so that when we are
59:0559 minutes, 5 secondsauditing our logs or when we are reviewing our logs when we are debugging something we can trace the request where
59:1259 minutes, 12 secondsit started from which service it started from all all the services that it called etc etc right and we can do that because
59:2059 minutes, 20 secondswe have a shared state which is called request context where we can save information for that request okay that is another example of when we
59:2859 minutes, 28 secondsuse request context request context we also use to send cancellation signals and abort signals and deadlines to our
59:3859 minutes, 38 secondsDownstream external services so that our service does not hang up perpetually these are all the use cases
59:4659 minutes, 46 secondsof request contexts that we typically have in a backin server so that's all about uh handlers Services repositories
59:5459 minutes, 54 secondsmiddlewares and request context

Sync to video time
```
