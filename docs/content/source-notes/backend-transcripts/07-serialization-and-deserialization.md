# Video 07 — Serialization and Deserialization for backend engineers

- Creator: Sriniously.
- Playlist entry/source label: 7 / 7 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 21:48 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `7edc6fc2-3659-4692-b716-e40f8637aa56`), including its chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: Client server communication
0:000 secondswhat is serialization and der serialization okay let's look at this we have already discussed this that usually we have a client let's say we have this
0:099 secondsclient it's a browser all right it's a browser let's say it's Chrome and this
0:1717 secondsis called front end right in our typical technical language and usually we
0:2525 secondscommunicate with a server that's running in your Local Host or it's running somewhere remote in
0:3333 secondscloud in AWS or gcp or Azure anywhere and the client communicates with the
0:4040 secondsserver through some means of network communication it can be through HTTP right our traditional rest API end
0:4848 secondspoints or it can be through grpc or it can be through websocket we have different means of communications for
0:5555 secondsclients and servers to communicate with each other for this example and throughout the series since we are focusing on HTTP or our traditional rest
1:041 minute, 4 secondsAPI style communication let's assume this client is a Javascript app can be a react or angular or view any JavaScript
1:121 minute, 12 secondsframework or Library it's a Javascript app usually most of the client side apps are built with JavaScript highly interactive app in order to send a
1:191 minute, 19 secondsrequest to the server the client has to make an HTTP request which we have already discussed in the previous videos
1:271 minute, 27 secondslooks something like this get etc etc the URL the
1:331 minute, 33 secondsHTTP right some domain.com slath something like this so either a
1:431 minute, 43 secondsget request or if it's a post request we have the URL and Below we have the
1:491 minute, 49 secondsheaders and below that we have the request body and this is how front end
1:561 minute, 56 secondssends the data the request with all the information that is required or the client wants to send to the server this
2:052 minutes, 5 secondsis how client sends information to the server and the server responds with some response which the client is able to
2:122 minutes, 12 secondspass and make sense of so the thing to notice here and the thing to focus here in this chapter or in this session is
2:212 minutes, 21 secondshow clients and servers can make sense of the data that is being received or the data that is being sent for example
2:292 minutes, 29 secondsin our case the client is a Javascript app and the server can be a rust app
2:362 minutes, 36 secondsright the web server is built with rust language so in
2:432 minutes, 43 secondsJavaScript let's say we are sending this object right and we have
2:502 minutes, 50 secondsname is some string we are sending this and after we
2:592 minutes, 59 secondssend this in the request body and it reaches the server which is a rust
3:063 minutes, 6 secondsserver how does the server take this data and is able to make sense of it it
3:143 minutes, 14 secondsis able to make sense of it in its own format in its own data types because
3:223 minutes, 22 secondsJavaScript and rust have completely different data types JavaScript is a completely Dynamic language it is not
3:293 minutes, 29 secondscompiled on the other side rust is very strict when it comes to types and it is a compiled language the all the data
3:373 minutes, 37 secondstypes are completely different from JavaScript so how does this happen how one data type that is transmitted over a
3:463 minutes, 46 secondsnetwork is able to reach another machine that is somewhere else in the internet and it is able to make sense of that
3:553 minutes, 55 secondsdata and perform some business logic and send some response and the client is again able to make
4:024 minutes, 2 secondssense of that response and able to show some UI or perform some business logic
4:104 minutes, 10 secondshow does this all come together so before we talk about data transmission over the Internet it's very good to have
Chapter 2: Data transmission basics
4:174 minutes, 17 secondssome knowledge about OSI model if you're a CS student you might have already come across it if you're
4:264 minutes, 26 secondsnot then you don't have to completely Master it or understand every aspect of it like IP packets or data frames etc
4:354 minutes, 35 secondsetc but having a good high level overview or a high level understanding of how
4:414 minutes, 41 secondsthese OSI layers different layers of network communicate with each other over
4:484 minutes, 48 secondsthe internet to transmit some kind of data over Hardware right we have different
4:554 minutes, 55 secondstypes of layers called application layers and network layers right there are a lot of good resources in YouTube or any other platform that you can look
5:045 minutes, 4 secondsup and just get a high level understanding of OSI model and going too deep into this is out of scope for this
5:115 minutes, 11 secondsvideo and will probably take too much time and people who are way better than me have explained this in a way better
5:195 minutes, 19 secondsformat and now assuming you have a high level understanding of OSI models or just are aware of what this model is and
5:265 minutes, 26 secondshow it helps make sense of data transmission over the internet now the layer on top is called application
5:345 minutes, 34 secondslayer and after all the layers the bottom layer is called physical layer or
5:415 minutes, 41 secondsyou can call it top call it bottom does not matter right these two are on the in the opposite end of each other right and
5:505 minutes, 50 secondsthe same thing happens on the server side here in the server we have application layer and in the bottom we have physical
5:585 minutes, 58 secondslayer and there are layers in between now imagine if you were asked to solve this
6:056 minutes, 5 secondsproblem the problem that we have two machines that are in different
6:146 minutes, 14 secondslocations and they are connected over the internet right let's say over the cloud and you are asked you have to come
6:246 minutes, 24 secondsup with some way or some technique or some protocol to go with the tech technical terminology you have to come
6:326 minutes, 32 secondsup with a way so that clients or one machine is able to send data to another
6:396 minutes, 39 secondsmachine and they should be able to parse that data and make sense of it in a way that it is language agnostic and a very
6:476 minutes, 47 secondsobvious and common solution that you might come up with is figuring out a
6:546 minutes, 54 secondscommon standard which is just a fancy way of saying you will come up with some set of
7:037 minutes, 3 secondsrules and you will ask both the clients and the server to agree that this is the standard or this is the format that the
7:127 minutes, 12 secondsclient should send the data in or the server should send the response in so that client does what it needs to do
7:197 minutes, 19 secondsduring the execution of the session of the user and when sending data to the server it transforms or converts
7:267 minutes, 26 secondswhatever the logic is from that language let's say from JavaScript to this standard this format
7:347 minutes, 34 secondsand sends it over the network and when receiving the server takes that data from that standard and converts it into
7:427 minutes, 42 secondsits own standard let's say it's rust so it converts it into a struct in Rust and
7:507 minutes, 50 secondsit understands the data format and whatever it needs to do and when sending the response it converts that data let's
7:587 minutes, 58 secondssay from rust truct into this standard this common
8:058 minutes, 5 secondsformat and sends it over the internet and again the client reads it and parses it into JavaScript and it's it's able to
8:138 minutes, 13 secondsdo whatever it needs to do this part this is a solution what is the solution the solution is coming up with a
8:228 minutes, 22 secondsserialization standard common standard that the both
8:308 minutes, 30 secondsclient and the server agree to send and receive data and to summarize this whole
Chapter 3: Serialization standards
8:368 minutes, 36 secondsthing realization and derealization is basically converting to and from data to a common format so that during
8:458 minutes, 45 secondstransmission or storage we'll get to the storage part but from this example we can say that the serialization and deserialization is basically converting
8:538 minutes, 53 secondsdata from and to a common format while transmission so that it is domain agnos tic or in this case language agnos that
9:029 minutes, 2 secondsmachines and servers and clients from different domains and different languages from different environments are able to make sense of that data and
9:119 minutes, 11 secondsare able to respond to that data and before we dive deep into the serialization standard I just want to
9:189 minutes, 18 secondsmake a note here that which I have already mentioned that backend is a huge domain and there are a lot of
9:269 minutes, 26 secondsTechnologies hundreds of technologies that is used in the industry so it's impossible to understand the concepts behind all of those Technologies what we
9:349 minutes, 34 secondswill do in this video and in this whole playlists we'll go with the most used Technologies for example for the data transmission there are a lot of
9:429 minutes, 42 secondsTechnologies getting used for example HTTP and websockets and you have
9:499 minutes, 49 secondsgrpc etc etc so we'll go with HTTP since rest apis are still the most common
9:579 minutes, 57 secondsmeans of communication over the Internet between clients and servers and as a backend engineer if you are aware of and have good experience in HTTP then you're
10:0510 minutes, 5 secondsgood to go you can learn all these other Technologies along the way you just need something which is used all of the industry to get started and get some
10:1410 minutes, 14 secondsexperience and you can learn Technologies as you progress over your career in the same way for databases we have a lot of different types of
10:2110 minutes, 21 secondsdatabases we have relational right we have non- relational in relational we have
10:2910 minutes, 29 secondspostgress we have MySQL we have sqlite right same way in non- relational we
10:3810 minutes, 38 secondshave mongodb we have Dynamo DB from
10:4710 minutes, 47 secondsAWS a lot of different options for databases but in this playlist we'll go with post gra right it's one of the most
10:5710 minutes, 57 secondspopular relational databases and is used by a lot of companies and mostly the first choice these days for a lot of
11:0411 minutes, 4 secondsstartups and Enterprise servers in the same way we have different types of serialization
11:1211 minutes, 12 secondsStandards serialization
11:1911 minutes, 19 secondsstandards and we will go with a popular one the one that gets used I won't give
11:2711 minutes, 27 secondsa number but if I had to given number I'll say 80% of the time which is
11:3411 minutes, 34 secondsJson is one of the most popular serialization and deserialization standards that gets used for client and
11:4111 minutes, 41 secondsserver communication we have other standards for serialization der serialization that
11:4911 minutes, 49 secondsdoes not necessarily gets used for HTTP communication but definitely gets used for serialization for example we have
11:5711 minutes, 57 secondsyl we have XML and inside serialization standards these three including Json and
12:0412 minutes, 4 secondsXML yaml these things are called text based
12:1312 minutes, 13 secondsserialization right we have another type of serialization standard which is called binary
12:2312 minutes, 23 secondsformat binary format and in binary format we have all again different types
12:3012 minutes, 30 secondsand the most popular one is called protuff we have other formats also like
12:3712 minutes, 37 secondsa etc etc for serialization standards we have text based and binary format and
12:4412 minutes, 44 secondsinside text base we have different types called Json yaml XML and for now we will only focus on Json since that's the most
12:5312 minutes, 53 secondspopular choice for sttb based communication between clients and servers now that's clear let's jump into
Chapter 4: Introduction to JSON
13:0013 minutesJson and this is what a typical Json object looks
13:0713 minutes, 7 secondslike so to give you a little context Json stands for JavaScript object notation and you can read more about
13:1413 minutes, 14 secondsJon's history and its Evolution from other resources but just to give an idea of Json from the looks of it and from
13:2213 minutes, 22 secondsthe behavior looks very similar to a JavaScript object and
13:2913 minutes, 29 secondsand that's why you can understand why it's name like that JavaScript object notation but it is not limited to
13:3613 minutes, 36 secondsJavaScript and it is used everywhere you will find Json in configuration files and of course uh during HTTP rest API
13:4513 minutes, 45 secondstransmission between clients and servers you will find Json in log file Json is a very popular choice for logging application data or server data during
13:5313 minutes, 53 secondsruntime it has a lot of use cases for this use case we are going to focus on transmission of course this is what a typical Json looks like in the looks of
14:0214 minutes, 2 secondsit you can understand it's completely human readable and that is one of the strong points of Json it was made to be human readable and the data types are
14:1014 minutes, 10 secondsalso pretty fundamental if you are even a little familiar with different programming concepts for example things to focus here is we have a starting CIS
14:2014 minutes, 20 secondsand then ending one and all the keys are inside double codes so this is one rule you have to follow the keys will be
14:2814 minutes, 28 secondsinside double Cotes and they will be strings you cannot make any other data type as a key keys will be inside double
14:3514 minutes, 35 secondscodes and there will be strings and in the value it can be a string or it can be a number it can be a bullion or it can be an array or it can be another
14:4414 minutes, 44 secondsobject right Json can be a nested object also for example let's say you have here an address field inside the same Json
14:5414 minutes, 54 secondsyou have a column here and you can start another crais here you can write
15:0115 minutes, 1 secondcountry you can say it's a string it's India and your phone number right phone
15:0915 minutes, 9 secondsnumber and it can be a number something 3 4 5 6 and you have to provide an ending
15:1715 minutes, 17 secondsCIS right this is the typical structure of Json that's all there is to it uh you would find a lot of Concepts in Json
15:2515 minutes, 25 secondsthese are the things you have to remember there has to been starting Braes and ending craes and the keys will
15:3315 minutes, 33 secondshave to be inside double quotes and there will there will be strings and in the value you can provide an string a
15:3915 minutes, 39 secondsnumber a bullion or an array or a nested object which will again have the same characteristics of the initial object
15:4815 minutes, 48 secondsright there'll be Keys which will be inside double quotes and there'll be strings and they will have values again
15:5515 minutes, 55 secondsin the same characteristics so that's all you need to know about Json this is one of the most popular
16:0316 minutes, 3 secondsserialization standard that we use during client and server communication so let's just see a simple demo in fact
16:1216 minutes, 12 secondslet's just see our earlier demo that we saw in the previous video and this time we'll focus on the request and response
16:2016 minutes, 20 secondsformat the serialization and deserialization format and see how it looks like pretty much looks like the same thing that we saw here but let's
16:2716 minutes, 27 secondsjust see in a real environment here we have our BP Su interface and this is the earlier demo that we saw in our previous
16:3416 minutes, 34 secondsvideo but this time we'll hit an API and focus on the data format that gets transmitted and the data format that
16:4216 minutes, 42 secondsgets received from the client and from the server so let's just hit the post API that was here post
Chapter 5: JSON in API demo
16:5016 minutes, 50 secondsbooks and let's go to http history and open this one and let's expand this and go to the
16:5816 minutes, 58 secondsrequest and L this is a post request and we are calling this path API SL books this is the data that we are sending so
17:0617 minutes, 6 secondslet's just focus on the request first here we can see our earlier discussed Json format we have a crais and we have
17:1417 minutes, 14 secondsall the keys that are double CED and those are strings and we have a number here and two strings like ID title and
17:2217 minutes, 22 secondsauthor this thing gets transmitted over the network so now one thing that I want to mention here is if you went deep into
17:3117 minutes, 31 secondsthe OSI model so you must have come across that from application layer to it gets converted into Data frames and etc
17:4017 minutes, 40 secondsetc it gets converted into IV packets and there is transmission layer and in the end it gets converted into bits with
17:4817 minutes, 48 seconds0 one 01 stuff stuff Network related stuff right so as a backend engineer the
17:5517 minutes, 55 secondsthing you have to focus here is the mental model you should have is you can assume that you have this client and you
18:0218 minutes, 2 secondshave this server right the client has to adhere to a particular standard let's say this is
18:0918 minutes, 9 secondsJson and the server has to understand this standard called Json we transmit this the server understands this and
18:1818 minutes, 18 secondsreturns some data again in Json format with respect to your knowledge of OSI model which has different different
18:2518 minutes, 25 secondslayers which the data gets converted into different different formats from data frames to IP packets to physical bits that gets transmitted D with
18:3418 minutes, 34 secondsvoltage signals over Optical F etc etc the mental model to have is in application layer gets converted into
18:4118 minutes, 41 secondsJson as a backend engineer you don't that's all your responsibility is does not matter what format it gets converted
18:4918 minutes, 49 secondsinto after this point that is not of your concern so it gets converted into different different formats and then in the end 0 1 01 and then again it reaches
18:5718 minutes, 57 secondsthe server reaches 0 1 01 that's it reads all the bits and does all the network related stuff then it again gets
19:0419 minutes, 4 secondsconverted into Json only in the server side also does not matter what the intermediary steps convert the data into that does not matter before receiving
19:1319 minutes, 13 secondsbefore in the receiving end of the server the data again gets converted into this Json format only and the
19:2019 minutes, 20 secondsserver only gets to read the Json so you don't have to worry about all the intermediary steps now that's clear this
19:2819 minutes, 28 secondsis the request Json that the client sends and the server understands this and it takes this ID and all these
19:3719 minutes, 37 secondsinformation and adds it here and responds with another Json right it's another
19:4419 minutes, 44 secondsJson so again we have the opening calias and ending calias we have one key which
19:5219 minutes, 52 secondsis an array and each array has an object again it is also in Json format you can see all the keys are in double codes and
20:0020 minutesit has values in number and string formats and this is an array and it's received by the client and the client
20:0820 minutes, 8 secondsunderstands it and if you see here we are rendering it here so the client is able to receive this data from the
20:1520 minutes, 15 secondsserver and it is able to make sense of it it is able to pass it and it is able to render it in its own way right in
20:2420 minutes, 24 secondsthis case it is Javascript but it can be PHP also etc etc right this is how Json flow looks like in client server model
20:3320 minutes, 33 secondsin real life scenarios it does not have a lot of Concepts realizing in dis realization do not have a lot of Concepts it is a phenomena in the
20:4120 minutes, 41 secondsbackend world that that exists you have to know that it exists and Json getting transmitted by the client to the server
20:4920 minutes, 49 secondsthe server passing it understanding it making sense of it and responding with appropriate data to the client and again the client passing it understanding it
20:5820 minutes, 58 secondsmaking sense of of it this whole flow is called serialization
21:0421 minutes, 4 secondsand der serialization so again to summarize
21:1221 minutes, 12 secondsserialization and deserialization are the techniques using which data is converted into a common format a
21:1921 minutes, 19 secondsstandard format so that clients can send data to the server in that format and the servers can receive that data make
21:2721 minutes, 27 secondssense of pass it and perform the business logic and send the data again in that common format so that the client can again do the same thing realization
21:3621 minutes, 36 secondsand dation are basically dealing with standard format so that data is understandable across domains and
21:4321 minutes, 43 secondslanguage that's all there is to it in serialization and deserialization

Sync to video time
```
