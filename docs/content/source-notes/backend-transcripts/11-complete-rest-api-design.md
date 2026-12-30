# Video 11 — Complete REST API Design

- Creator: Sriniously.
- Playlist entry/source label: 11 / 11 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 2:03:34 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `af978e4d-092c-43c2-9472-394c5e8cf8c4`), including 15 chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: Introduction to API design
0:000 secondsAPI design is something that as a backend engineer you will spend a lot of time working on and thinking about and
0:088 secondsit is one of the most important videos in this playlist and in this video we are going to talk a lot about uh
0:1717 secondsdesigning apis a lot of Concepts surrounding uh apis in general and we'll be mostly focusing on rest API there are
0:2626 secondsdifferent technologies that people use to build API uh we have RPC calls and we have graphql
0:3636 secondsetc etc so in this one we are going to only focus on rest API one of the most used API standards now the problem with
0:4646 secondsAPI design is we have all these resources and we also have this common standard which is called a rest API or
0:5555 secondsrestful API standard and years of research and many many developers particularly backend Engineers
1:021 minute, 2 secondsexperience over the years and but still even now when someone who is learning
1:081 minute, 8 secondsbackend or in the early stages of their journey into backend engineering they still get confused by certain questions
1:171 minute, 17 secondsquestions like should the URI path segment be plural or singular or when updating a resource should you call
1:251 minute, 25 secondspatch or should you call put right different different http methods and also if it's a non- crud operation
1:341 minute, 34 secondsmeaning if it's not a fetch operation or create operation or an update operation or a delete operation it's it's a custom
1:421 minute, 42 secondsaction something that you want the server to perform it's called an action call so which method should you use
1:501 minute, 50 secondssince it it sounds like update should you go with patch orput or since it's creating something should you post etc
1:571 minute, 57 secondsetc like questions like these and also what uh HTTP status code to use for
2:042 minutes, 4 secondsdifferent different scenarios a lot of questions like this even now we still get confused about all these questions
2:112 minutes, 11 secondsand the reason is when people were developing these standards uh these widespread HTTP API standards the state
2:202 minutes, 20 secondsof the internet and the state of the web and the state of the clients and the state of the servers were very different
2:282 minutes, 28 secondsfrom what we have today and and previously when these standards were being developed we were heavily using
2:362 minutes, 36 secondsMPS also known as uh multi-page applications and these days if you uh
2:432 minutes, 43 secondsare aware of the front end side of the ecosystem then we heavily make use of single page applications know where in
2:512 minutes, 51 secondsthe first API call the browser makes a request and downloads all the JavaScript that is required required and it
3:003 minutesperforms all the routing on the client side using the browser's path and URL etc etc it's a completely client side a
3:083 minutes, 8 secondsclient heavy application now the purpose of this video uh is to standardize not
3:153 minutes, 15 secondsto create new standards but as the standards already exist to extract certain rules and guidelines from this
3:233 minutes, 23 secondsexisting standards we aim to stick to these guidelines to make it as convenient as possible possible for
3:313 minutes, 31 secondseveryone to follow A single standard and a consistent styling pattern when designing apis know designing apis
3:403 minutes, 40 secondsdesigning payloads and documentation etc etc everything surrounding API design this way we won't have to question these
3:483 minutes, 48 secondsissues anymore these common issues that backend Engineers face in day-to-day lives we can simply move forward with
3:563 minutes, 56 secondsour development now we already have this standard in place and by sticking to them we can focus on our business logic
4:034 minutes, 3 secondsinstead of worrying about whether our API is restful or not or whether we are following the latest industry standards or not etc etc so in this video we will
4:124 minutes, 12 secondsexplore API design from end to end starting from how to design your resources how to design your routes how to return success responses how to
4:204 minutes, 20 secondsreturn error responses which status code to use what kind of data to accept and much much more essentially everything
4:274 minutes, 27 secondsrelated to API design so that we can concentrate on our business logic after this video we can move on from standards
4:354 minutes, 35 secondsand we'll get into execution phase now before we start about the technical stuff the actual API designing part
4:434 minutes, 43 secondslet's talk a little bit about the history of where we are coming from and why we are talking about it so that we
Chapter 2: History and core constraints
4:514 minutes, 51 secondshave a little more context so in 1990 Tim berners Le started a project called
4:574 minutes, 57 secondsthe worldwide web to share knowledge with the whole world that was the initial motivation for starting what we
5:065 minutes, 6 secondscall as Internet today and this project was built to facilitate the sharing of knowledge and information globally and
5:165 minutes, 16 secondswith that goal team mesly within a year or so invented all these different
5:235 minutes, 23 secondsconcepts or Technologies first one URI what we call as uniform resource
5:295 minutes, 29 secondsidentifier second one HTTP the HTTP protocol that uh we use
5:365 minutes, 36 secondsunderneath to communicate between client and servers we have already covered how HTTP works and etc etc in previous video
5:435 minutes, 43 secondsso you can check that out third HTML HTML is basically the markup language
5:505 minutes, 50 secondswhich we use to construct web pages what you can call is the skeleton of a page
5:575 minutes, 57 secondsfourth the first web server fifth the first web browser and sixth the first
6:066 minutes, 6 secondswhat you see is what you get editor an HTML editor which was built directly
6:146 minutes, 14 secondsinto the browser now he built all these things which we still use today by the
6:216 minutes, 21 secondsway and we use the advanced and the more developed version of all these
6:276 minutes, 27 secondsTechnologies we still use Uris we still use make use of HTTP protocols now uh it started with HTTP 1.1 then now we have
6:376 minutes, 37 secondsHTTP 2.0 and 3.0 etc etc we still make use of HTML right we still use HTML we have a
6:456 minutes, 45 secondslot of different types of web servers these days we have a lot of different types of browsers these days etc etc and we also have the browsers uh in built
6:536 minutes, 53 secondsHTML editor right so he invented and he came up with all these new technologies and Concepts within an year or so but
7:027 minutes, 2 secondssoon now the problem arises the problem was the project which was known as the
7:127 minutes, 12 secondsworldwide web was headed towards breakdown because of the exponential growth of its user base within a short
7:197 minutes, 19 secondsperiod of time a lot of users a lot of people started using this new technology which is known as the worldwide web and
7:277 minutes, 27 secondsthe Creator uh Team Bal Le he had not accounted for all this uh scale all this
7:347 minutes, 34 secondsnumber of users when he was building the project this was not accounted for so to scale the web to accommodate this large
7:437 minutes, 43 secondsuser base new techniques standards and components had to be introduced the previous one the all the mindsets and
7:537 minutes, 53 secondsall the Technologies and all the planning that went behind creating or coming up with all these Technologies
7:597 minutes, 59 secondswas not enough to scale the web to account for the huge user base that it was acquiring every day it was scaling
8:088 minutes, 8 secondsexponentially now at this point we have one other major contributor to the project web so around
8:168 minutes, 16 seconds1993 Roy Fielding the co-founder of the Apache HTTP server project became concerned about the web scalability
8:258 minutes, 25 secondsproblem that we just talked about the web was not ready to accommodate this large user base the thousands and
8:328 minutes, 32 secondsthousands of users and people that were using the worldwide web project every day to address this issue uh and make
8:408 minutes, 40 secondsthe worldwide web more scalable he proposed a couple of constraints that could help achieve the
8:478 minutes, 47 secondsgoal and these constraints are number one client server which we still follow by the way the client server model this
8:568 minutes, 56 secondsconstraint basically emphasizes the separation of con concerns between the client and the server the client handles
9:049 minutes, 4 secondsall the user interface the user experience while the server manages data storage and business logic which we also
9:119 minutes, 11 secondscall as the front end and back end this separation allows each component to evolve independently and to improve
9:219 minutes, 21 secondsscalability that's the first constraint the second constraint is uniform interface this constraint simplifies the
9:299 minutes, 29 secondsoverall system architecture by establishing a standardized way a standardized way of components different
9:379 minutes, 37 secondsdifferent components that the web comprises of to communicate with each other it also includes uh four subc
9:469 minutes, 46 secondsconstraints which are called resource identification resource manipulation through
9:529 minutes, 52 secondsrepresentation self-descriptive messages and Hyper media as the engine of application State we have also sub constraints under this one the uniform
10:0110 minutes, 1 secondinterface the philosophy of uniform interface the uniformity provides a consistent interface across all the
10:0810 minutes, 8 secondsservices third one layered system now this says that the architecture composed of hierarchical layers and each layer
10:1710 minutes, 17 secondscan only see and interact with the immediate layer below it and this allows for better scalability security and the
10:2410 minutes, 24 secondsability to add intermediate components like load balancers and prox servers Etc
10:3110 minutes, 31 secondswhich we use today to scale our web applications to cater to millions of
10:3710 minutes, 37 secondsusers right and and this happens without affecting the system's core functionality now fourth cach cach uh
10:4610 minutes, 46 secondsresponses from the server must be explicitly labeled as the cachable or non-cashable that's what this constraint says the server should label different
10:5510 minutes, 55 secondsdifferent responses as whether it should be cached or not by the client and when
11:0111 minutes, 1 secondthe clients need they can cash the responses which helps reduce the server load uh improve Network efficiency and
11:1011 minutes, 10 secondsenhance the user experience by providing faster response times now fifth one is stateless now stateless we have already
Chapter 3: Understanding REST principles
11:1911 minutes, 19 secondscovered in a much more depth in the previous video I think it was the HTTP video uh this basically means that each
11:2711 minutes, 27 secondsrequest from the client to the server must contain all the information necessary to understand the and process
11:3511 minutes, 35 secondsthe request the server basically will not remember what your previous request was about with each request you have to
11:4211 minutes, 42 secondsinclude all the information necessary uh so that the server can identify you and the server can take your data understand
11:5011 minutes, 50 secondsit and process it that's what stateless means and the server does not store any client context between requests and this
11:5911 minutes, 59 secondsin turn improves reliability scalability and visibility since any server can handle the request let's say you are
12:0612 minutes, 6 secondsscaling your web application and you have added two more servers and there is a load balancer in between which
12:1412 minutes, 14 secondsforwards your traffic depending on different different algorithm like round robin etc etc and because of this
12:2012 minutes, 20 secondsstateless constraint all the servers can process request from the same client
12:2712 minutes, 27 secondsbecause of the statelessness nature of the web because all the requests consist all the information that the server
12:3512 minutes, 35 secondsneeds to process the data and the sixth one which is code on demand this is an
12:4212 minutes, 42 secondsoptional one uh which means that servers can temporarily extend client functionality by transferring executable
12:4912 minutes, 49 secondscode like JavaScript to the client and this is only an optional constraint in rest architecture because it provides
12:5812 minutes, 58 secondsflexibility to add client side functionality when we need it uh while maintaining other constraints and etc etc this is not something you will see
13:0713 minutes, 7 secondsgetting used heavily these six are basically all the constraints that Roy Fielding came up with to solve the
13:1613 minutes, 16 secondsproblem of scalability in web and later on Fielding worked with Team Berner Le
13:2313 minutes, 23 secondsand both of them together worked to increase the scalability of web and and to standardize their designs and
13:3213 minutes, 32 secondstogether they wrote a specification for the new version of HTTP which we today
13:3913 minutes, 39 secondsknow as HTTP 1.1 the first major version the first standard version of the HTTP
13:4613 minutes, 46 secondsprotocol and then in the year 2000 after the scalability crisis of web was avered
13:5413 minutes, 54 secondsFielding Roy Fielding named and described the web's architecture style in his PhD dissertation and it was
14:0314 minutes, 3 secondscalled as rest representational State transfer which was Roy fielding's PhD dissertation that was the name that
14:1214 minutes, 12 secondsFielding gave to his description of the web architectural style and which today
14:1814 minutes, 18 secondswe know as rest apis and if you go and search Roy Fielding rest paper you can
14:2714 minutes, 27 secondsdirectly open this and and read the first document that was written about
14:3414 minutes, 34 secondsRest apis by ra fielding and you can get more insight more context and what uh LED them to come up with all these
14:4314 minutes, 43 secondspatterns come up with all these Concepts etc etc right it is a must read if you are a backend engineer reading this gives you a lot of context about where
14:5214 minutes, 52 secondsall these Technologies originated from all these Technologies patterns standards that we have today okay great
15:0015 minutesnow that brings us to why is it called a rest API what does it actually mean if
Chapter 4: URL structure and design
15:0815 minutes, 8 secondsyou read the paper that was uh written by Roy Fielding you'll definitely get the idea why was he calling it rest
15:1515 minutes, 15 secondsarchitecture or restful architecture or rest API but if you want to make it brief why the name rest why the name
15:2515 minutes, 25 secondsrepresentational State transfer then we can up with some points number one is
15:3415 minutes, 34 secondsrepresentational the first part of this name r which means representation this basically means that resources on the
15:4315 minutes, 43 secondsinternet resources on the web which means data or objects are represented in a specific
15:4915 minutes, 49 secondsformat they have a specific representation depending on the specific servers and specific clients and these
15:5815 minutes, 58 secondsrepresentations can be in various formats it can be in Json that is the most popular uh representation format that we have these
16:0616 minutes, 6 secondsdays but we also have XML and we also have HTML so different
16:1416 minutes, 14 secondsdifferent representations depending on different different context for example a server to server communication will depend on the Json based representation
16:2316 minutes, 23 secondswhile a server to client based communication depend on the HTML ml based communication right that's what
16:3116 minutes, 31 secondsrepresentation means when we are talking about web's architecture the rest API architecture the same resource can have
16:3916 minutes, 39 secondsdifferent representation based on the client's needs so a user for example let's say we have a user resource which
16:4816 minutes, 48 secondsmight have different different fields an ID field a name field a created at field
16:5516 minutes, 55 secondsetc etc so let's say we have a user resource a database resource let's
17:0317 minutes, 3 secondsassume so a user resource this can have different different representation depending on different different clients let's say this can be represented as a
17:1217 minutes, 12 secondsJson right for an API client let's say another server is making a request to get this object or get this resource
17:1917 minutes, 19 secondsthen this can have a Json based representation but if we want to send some uh UI data to the browser then we
17:2917 minutes, 29 secondscan represent this as an HTML document or as some kind of HTML representation right for the client which is a web
17:3717 minutes, 37 secondsbrowser so that's what we mean by representational in the restful architecture coming back to the second part state representational state
17:4617 minutes, 46 secondstransfer so what do we mean by state here State basically refers to the current condition or attributes of a
17:5417 minutes, 54 secondsparticular resource the current property of a resource the state of the resource and each resource let's say we had a
18:0218 minutes, 2 secondsuser resource here so each resource has a state that can be transferred between client and server and the state is
18:1118 minutes, 11 secondsdriven by the resource representation so taking an example let's say we have a uh
18:1818 minutes, 18 secondse-commerce site let's say we have Amazon we have Amazon and we have a shopping cart in the cart we have a couple of
18:2618 minutes, 26 secondsitems so a shopping cart State includes all the items the quantities of the
18:3218 minutes, 32 secondsitems and the total price so that we can call as a state of a particular resource
18:3918 minutes, 39 secondsof a particular module that we have in our web application that is transferred between a client and a server with each
18:4718 minutes, 47 secondsAPI call and the last part which is transfer representational State transfer
18:5518 minutes, 55 secondsthe third part talks about transfer what does transfer mean so transfer basically indicates the movement of resource the
19:0319 minutes, 3 secondsmovement of resource representations between client and server so obviously since we have a client server model the
19:1019 minutes, 10 secondsprimary intention of that is sending data between client and server and the client and server can exchange different
19:1719 minutes, 17 secondsrepresentations of the same resource we have a client here and we have a server here and the transfer of data happens uh
19:2619 minutes, 26 secondsthrough a common standard which is HTTP and we have uh different different
19:3319 minutes, 33 secondsmethods associated with that which is get post uh put delete patch options
19:4019 minutes, 40 secondshead etc etc right we have all these different different uh methods which we use to send data between client and
19:4919 minutes, 49 secondsserver for example when you get a web page when you uh send a get request to a server for a web page you are
19:5719 minutes, 57 secondstransferring a repres presentation from server to client using an common HTTP method which is get so when we combine
20:0720 minutes, 7 secondsthis when we combine all these three elements uh which is called representational State transfer or also
20:1520 minutes, 15 secondsknown as rest or restful or rest API this describes an architectural style
20:2120 minutes, 21 secondswhere one resources are representated in different formats we have different different formats we have J on we have
20:2920 minutes, 29 secondsHTML we have XML etc etc first thing is resources have different different formats second the state of these
20:3620 minutes, 36 secondsresources can be transferred between server and client client and server first is the format of the resource the
20:4320 minutes, 43 secondssecond is the state of the resource third clients and servers communicate between each other by sharing these
20:5120 minutes, 51 secondsrepresentations of a resource okay the representations can be different but the idea is client and server communicate
20:5920 minutes, 59 secondswith each other using these representations and third the system this whole system follows specific
21:0621 minutes, 6 secondsconstraints specific constraints to make the whole workflow more scalable right which we have already discussed so
21:1421 minutes, 14 secondsthat's what we mean by restful API or rest architecture that's the history
21:2221 minutes, 22 secondsbehind uh where and when and how we came up with this whole architecture this
21:2921 minutes, 29 secondswhole model of representing resources and transferring resources between client and servers and different
21:3621 minutes, 36 secondsdifferent formats etc etc right this is all the theory that you need to understand on a very high level you don't need to remember any of it but
21:4521 minutes, 45 secondsthis gives you a little bit of context of where and how we came up with all these things and where are we currently
Chapter 5: API route conventions
21:5321 minutes, 53 secondslet's start with a URL and this is what a typical high level structure of a URL
22:0022 minuteslooks like know in any website that we visit this part what we call is the scheme uh whether it can be HTTP or it
22:0922 minutes, 9 secondscan be https the secure version the encrypted version then we have the authority or the domain it can also have
22:1722 minutes, 17 secondsa subdomain but in this case we have the main domain which is sly.
22:2222 minutes, 22 secondsXYZ then we have the resource or the path so this part uh uh is called the
22:2922 minutes, 29 secondsresource that we are trying to access and this symbol the forward slash symbol represents a hierarchical relationship
22:3922 minutes, 39 secondsbetween different resources and then we have the query parameters which we use
22:4522 minutes, 45 secondsin usually get apis to pass some kind of key value pairs to give more information
22:5222 minutes, 52 secondsto server about uh some kind of filters parameters etc etc then we have
23:0123 minutes, 1 secondfragments uh this section usually uh navigates you to a particular section of
23:0723 minutes, 7 secondsa web page if this is present in the URL when you first time navigate to a web page if you have a fragment then the
23:1723 minutes, 17 secondsbrowser Scrolls you to that part of the page okay so this is what a typical uh
23:2323 minutes, 23 secondswebsite URL looks like now we since we are talking about apis and best apis starting from this what would a an API
23:3223 minutes, 32 secondsURL or an API route will look like so we can start from this we will obviously
23:3923 minutes, 39 secondshave the scheme so let's imagine we have the encrypted version the secure version htps then we will have a subdomain so
23:4723 minutes, 47 secondsI'm talking about the industri standard right this is not a rule uh this is more of a standard or best practices that
23:5523 minutes, 55 secondsmost companies follow uh when they are implementing when they're creating their backends so usually it starts with a
24:0224 minutes, 2 secondssubdomain of the main with a subdomain of API so API dot let's say example
24:1224 minutes, 12 secondsexample.com okay this is the subdomain part subdomain part then we have
24:2024 minutes, 20 secondsversioning most apis implement or follow some kind of versioning pattern and usually through routes so this will
24:2824 minutes, 28 secondsfollow something like V1 or V2 etc etc then we reach the path or the resource
24:3524 minutes, 35 secondsthat we are trying to access so let's imagine it is a it is an API which is
24:4224 minutes, 42 secondslike good reads if you are aware of good read it's a platform where there are a lot of books there are a lot of authors
24:5124 minutes, 51 secondsand books are associated with authors you can provide your reviews feedbacks etc etc it's a whole community about
24:5824 minutes, 58 secondsreaders and authors and books Etc if this API is of good RS then an apaa
25:0725 minutes, 7 secondswhich fetches all the list of books will have something of a structure like this so then we write the name of the
25:1525 minutes, 15 secondsresource so book now the first rule is in an API when you're designing a route
25:2325 minutes, 23 secondswhen you're designing an API in the path segment whatever resource that you you are providing whatever resource your
25:3125 minutes, 31 secondsclient is trying to access or whatever resource the backend is serving that should always be in the plural form it
25:3925 minutes, 39 secondsis a standard that all the resources in your path segment of the URL should be of plural form so ideally it should be
25:4725 minutes, 47 secondsbooks okay then we have this API uh which has the subdomain api. example.com SL we have the versioning here and then
25:5525 minutes, 55 secondswe have books this is an API to list all the books to fetch the list of all books
26:0226 minutes, 2 secondssimilarly we can have another API so let's say we remove this this this let's
26:1026 minutes, 10 secondssay we have another AP which fetches a single book so up to this point we have
26:1926 minutes, 19 secondsbit constant right uh of course the we can have different different versions of the same API but for the sake of this
26:2826 minutes, 28 secondsexample let's imagine up to this point we are in the version one only and this part is constant we will have the scheme
26:3526 minutes, 35 secondshttps then we will have the subdomain api. example.com then we'll have the version in which is the V1 but in the
26:4326 minutes, 43 secondssecond API we want to fetch the information for a single book so what will the path look like now there is one
26:5026 minutes, 50 secondsmistake here which most people do is since we are fetching the information of single book uh people make this as a
26:5826 minutes, 58 secondssingular now right they make this slash book or then whatever the book ID etc etc you should not do that because um
27:0727 minutes, 7 secondseven though you are fetching the information of a single book but the resource that it is concerned about this
27:1427 minutes, 14 secondsresource which is the book resource that is represented as a plural noun when we
27:2227 minutes, 22 secondsare dealing with path segments in the URL so even if this is about a single book we have to put we have to make it
27:3027 minutes, 30 secondsplural here so it will still be books then we have the ID now uh since we are
27:3827 minutes, 38 secondstalking about URLs one thing that you have to uh keep in mind when you're are designing apis are the readability the
27:4627 minutes, 46 secondsrepresentation of URLs in browsers or different different client environments couple of things that you have to
27:5427 minutes, 54 secondsremember is you should not put spaces or under scores etc etc these characters in
28:0028 minutesa URL whether it can be a uh slug or whether it can be an ID know whatever
28:0728 minutes, 7 secondspart that you're dealing with for a route you should not put spaces or underscores in a URL the thumb roll is
28:1628 minutes, 16 secondsif you have a phrase which has spaces and you want to put that into the URL let's say uh we have this API and we
28:2428 minutes, 24 secondswant to fetch the information of a single book and we want to fet the information using the slug of the book
28:3028 minutes, 30 secondsnow slug is basically the name or some property of the book let's say the name
28:3828 minutes, 38 secondsof this book is Harry Potter the name of this book is Harry Potter now the slug
28:4528 minutes, 45 secondsof this book will be a human readable representation of some property of that
28:5328 minutes, 53 secondsresource which is ideal to put inside a URL which means first thing that we do to
29:0129 minutes, 1 secondconvert this into a slug is we make all of this a small case even though we can put Capital case but because the URL
29:1029 minutes, 10 secondswill be traveling to different different environments it will travel to different server environments different client environments different operating system
29:1829 minutes, 18 secondswe don't want to mess with the case mismatch etc etc right so first thing that we'll do is we make both of this as
29:2729 minutes, 27 secondssmaller is the first change is the part okay this is the first change second every time we have a space we will
29:3629 minutes, 36 secondsreplace that with a hyphen now we have the final slug which is Harry Potter and
29:4329 minutes, 43 secondsnow we can put this into a URL so/ book SL Harry Potter one thing that I
29:5129 minutes, 51 secondsmentioned a while bag is I said whenever we use this character the forward SL character in a URL uh uh in an API route
29:5929 minutes, 59 secondsin a path segment this means there is a hierarchical relationship between these resources so for example this API this
30:0930 minutes, 9 secondssays that we have a resource a collection of resource which are called books in our server in our database or
30:1930 minutes, 19 secondswherever your storage is and that is the first level of hierarchy the second level of hierarchy is we want to access
30:2730 minutes, 27 secondsone particular resource from that collection of resource that resides in our database or some kind of storage so
30:3630 minutes, 36 secondsthis is what I meant whenever we use the path segment you have to uh think of this as a hierarchical relationship
30:4430 minutes, 44 secondsbetween different resources okay so I think that's pretty much all the primer about URLs uh that we need to talk about
30:5230 minutes, 52 secondsright now we'll of course explore more about how to design your routes in different different apis when we get to the demo part okay so
Chapter 6: HTTP methods and idempotency
31:0031 minutesmoving on another important concept that we have when we are talking about restas is em potency this is a very important
31:1031 minutes, 10 secondstheoretical concept uh of course it has a practical implication but the concept of item potency basically means the
31:1931 minutes, 19 secondsproperty of certain operations in which performing the same action multiple times has the same effect as performing
31:2731 minutes, 27 secondsit once which means an action which you have performed using an API call it does not matter how many times you perform that
31:3531 minutes, 35 secondsaction the effect the side effect the change that happens in that environment Remains the Same it does not matter how
31:4431 minutes, 44 secondsmany times you perform that action that's what we mean by em potency so in this context in the context uh where we
31:5131 minutes, 51 secondsare talking about rest apis item potency basically means it does not matter how many times the client performs a
32:0032 minutesparticular request the outcome the result of that request in the server environment Remains the Same so even if
32:0832 minutes, 8 secondsI call an API once or I call the API thousand times the outcome of that the
32:1532 minutes, 15 secondsresult of that should be the same if we call a particular API or a particular action is item poent now as you already
32:2432 minutes, 24 secondsknow when talking about different different actions that we can perform using API calls we come to the concept
32:3332 minutes, 33 secondsof HTTP methods and in the previous video of HTTP we have already discussed this in depth what are the different
32:4132 minutes, 41 secondstypes of methods how they work what are the properties Etc ET so we have around five major kinds of methods that we use
32:4932 minutes, 49 secondsto handle different different data operations okay we have get we have post
32:5632 minutes, 56 secondswe have put we have patch and we have delete okay these are the five major methods we have other methods also head
33:0433 minutes, 4 secondsand options etc etc which um head is used to patch the headers information and options is used to uh options is
33:1333 minutes, 13 secondsused in our course flow to find out whether the origin is allowed or not etc etc right but majorly these are the five
33:2133 minutes, 21 secondskinds of methods that we use for data transfer between clients and servers now relating the concept of emut see two s
33:2933 minutes, 29 secondsmethods uh gives us a lot of insights into which method should we use in which
33:3433 minutes, 34 secondscontext okay now the get call which we usually use to fetch some information
33:4233 minutes, 42 secondsfrom the server now this method is used to retrieve data from a server and it is
33:4933 minutes, 49 secondsem potent a get method or a get action on a server is considered as item poent because it does not matter how many
33:5833 minutes, 58 secondstimes you perform a get request you will get the same outcome right let's say we in the previous example we are fetching
34:0534 minutes, 5 secondsa list of books we fetching a list of books so it does not matter how many times you call this API you'll get a
34:1334 minutes, 13 secondslist of books and now you must be thinking what if uh while you're are making these API calls someone else creates another book and the result
34:2234 minutes, 22 secondschanges the response of the API changes in the subsequent calls of the G and and that's true but that is not what we
34:3134 minutes, 31 secondsconsider when we are talking about item poent item poent basically means from the client using an API call what side effect can you cause in the server and
34:4034 minutes, 40 secondswhether that side effect is different with each API call or that remains same during the first API call or the 1,000
34:4834 minutes, 48 secondsAPI call okay now and because of that reason the get call is considered item poent it does not matter how many times
34:5634 minutes, 56 secondsyou fetch some information you do not make any change with your API call in the server environment okay it is just a
35:0535 minutes, 5 secondsfetch operation that's why the get is called an item Buton method similarly the patch method and the put method
35:1335 minutes, 13 secondsthese two methods that we generally use to update some data in the server to update a particular resource or a part
35:2235 minutes, 22 secondsof a resource we use patch when we up we want to update a part of a resource let's say a single single field or two three fields of a resource in the server
35:3135 minutes, 31 secondsin that case we use patch we use put when we want to completely replace the representation of resource in the server
35:3835 minutes, 38 secondsusing the client payload so let's say we have a user object in the server it has
35:4435 minutes, 44 secondsID it has name it has created at etc etc and for an update operation if we want
35:5235 minutes, 52 secondsto update the name of the user if you want to use the p method then we can just send the name field with the new
36:0136 minutes, 1 secondvalue of the name and the server will handle it accordingly it will just update the name but using put method
36:0936 minutes, 9 secondswhat it does we have to send both the ID the name the created all the fields in that payload so that the server can take
36:1736 minutes, 17 secondsthat payload and completely replace it with whatever instance of that user object the server has currently now it
36:2436 minutes, 24 secondsis true that um most of the time put and Patch is used interchangeably and that
36:3136 minutes, 31 secondsis fine that is fine to some extent uh as long as you using your API internally
36:3936 minutes, 39 secondsbut let's imagine you are building some kind of public API in that case you have to implement your API specs in a way
36:4836 minutes, 48 secondsthat sticks to the standard as much as it can so that other people other Engineers who want to integrate your API
36:5636 minutes, 56 secondsdo not get confused because they assume that you are following a standard but you are not so if you are using put when
37:0537 minutes, 5 secondsyou should be using patch then that gives some kind of wrong assumption and it might be a confusing situation but
37:1337 minutes, 13 secondsagain it does not cause as much of a harm because obviously from the behavior of the a people can tell whether it is a
37:2137 minutes, 21 secondspatch operation happening or I put operation but yes uh you should always try to stick to the standard stick to
37:2737 minutes, 27 secondsthe semantic standard that the rest a offers so if you want to update a particular resource partially then use
37:3537 minutes, 35 secondspatch if you want to completely replace the representation of a resource then use put okay now patch and put are also
37:4537 minutes, 45 secondscalled as emed because let's say we are updating the name of the user with a new value let's say the previous name of the
37:5337 minutes, 53 secondsuser was a and we want to replace it with the new payload which is B okay so
38:0038 minuteswe make our first API call and we send this payload okay and the name of the
38:0738 minutes, 7 secondsuser becomes from A to B that's the side effect that we caused using our API in the first API call what happens in the
38:1438 minutes, 14 secondssecond API call the name of the user is already B but we make the same API call with the same payload now from B it
38:2238 minutes, 22 secondsagain changes to B okay now that continues it does not matter how many times you all that API it can be thousand it can be million but the
38:3038 minutes, 30 secondsresult will be same after each operation the state of the user Remains the Same the name is still B you are not causing
38:3838 minutes, 38 secondsdifferent side effects with each API call that's the reason patch andp put any kind of update operation with the
38:4638 minutes, 46 secondssame payload will obviously be item now we have ruled out get and patch and put
38:5338 minutes, 53 secondsas uted methods next up is delete now what do you think delete is whether it is item button or not now imagine again
39:0139 minutes, 1 secondwe have this user object uh which has an ID name and created at field and we make
39:0839 minutes, 8 secondsa delete API call to the server and we deleted this user this user does not exist that is the result of the first
39:1739 minutes, 17 secondsAPI call what happens in the second API call you make the same request to delete the API uh to delete the user which has
39:2639 minutes, 26 secondsthe ID as one okay you made the same API call in the first payload with the user ID one and you are making the same API
39:3539 minutes, 35 secondscall again with the user ID on you want to delete this user in the second API call since this user is already deleted
39:4339 minutes, 43 secondsthe server checks your payload it checks whether the user exists or not and it sends you an error that this user does
39:5039 minutes, 50 secondsnot exist it sends you a 404 error since you are trying to perform some action on an entity which does not exist that's
39:5939 minutes, 59 secondsthe reason you are getting a 404 error but did you cause any side effect in the second AP go you did not because in the
40:0640 minutes, 6 secondsfirst API call you deleted the user in the second API call nothing really happened the server just checked whether the user exists or not and it send you
40:1440 minutes, 14 secondsan error but nothing really changed no state of the entity changed in the
40:2040 minutes, 20 secondsserver it it had no side effects that's the reason it does not matter how many times you call this delete API call
40:2840 minutes, 28 secondsyou can call it a million times you'll get the same error million times that this user does not exist you only made
40:3540 minutes, 35 secondsthe change in the first API call and that's the reason delete is also considered as an item poent method at
40:4140 minutes, 41 secondslast we reach post now this is the only method in the HTTP semantics which is
40:5040 minutes, 50 secondsconsidered as a nonm poent method because when we use a post request
40:5740 minutes, 57 secondsusually the post request is used when we want to create a new resource or a new entity in the server so taking from our
41:0641 minutes, 6 secondsprevious example which was a book API if you want to create a new book we want to
41:1241 minutes, 12 secondsadd a new book to our inventory in that case we'll send the name of the book and
41:1941 minutes, 19 secondssome kind of description some kind of um weight Dimensions Etc different different properties of the book and we
41:2741 minutes, 27 secondswill take this payload put it in the body and we send this to the server in a
41:3441 minutes, 34 secondspost call and the server receives it it takes the payload and it performs some kind of database operation and in it
41:4341 minutes, 43 secondsinserts that uh entity into the database it creates a new book now that's that's
41:5041 minutes, 50 secondswhat happened in the first AP call in the second API call let's imagine you made the same payload with the same name description ion bit Dimensions etc etc
41:5941 minutes, 59 secondsyou just took the Cur of that request and you executed that Cur again you made the same API call again what happens now
42:0742 minutes, 7 secondsthere is a chance that um in this API the name has to be
42:1442 minutes, 14 secondsunique if that is one condition that your server is following or your database is following then you might get
42:2242 minutes, 22 secondsan error which is the name cannot be duplicate ET but for the sake of this example and it
42:3042 minutes, 30 secondsfor the sake of real world scenario it is often the case that names can be duplicated right multiple books can have
42:3842 minutes, 38 secondsthe same name right the that's that's the reason we differentiate between different books from their IDs not from
42:4642 minutes, 46 secondsthe names so that's the reason uh when you make the same API call in the second time what happens the server takes your
42:5442 minutes, 54 secondspayload it performs the same operation and it inserts it into the database now you have the second book with the same information right but with a different
43:0243 minutes, 2 secondsID IDs are usually generated at the database level uh whether uu ID or some kind of Serial value 1 2 3 4 ET IDs are
43:0943 minutes, 9 secondsgenerated at the database level that's the reason you can have multiple books with the same kind of properties name description weight Dimensions etc etc
43:1743 minutes, 17 secondsbut the IDS will be different that's the reason an error does not occur that's the second API call and this is the pattern with each API call you are
43:2643 minutes, 26 secondscreating a new book and when you if you call this API a thousand times you'll have a thousand new books now what we
43:3543 minutes, 35 secondsdiscussed what is the property of what is the condition of idency the side effects that you cause in the server
43:4243 minutes, 42 secondsshould not be different with each request right but it's the opposite happening for the Post calls right with
43:5043 minutes, 50 secondseach API call you are creating a new book the side effects are changing and that's the reason post request post methods are are called nonm poent
43:5943 minutes, 59 secondsMethods now one more thing about post is whenever we have a noncured operation an
44:0544 minutes, 5 secondsoperation an action that does not fall under any of the methods that is defined by HTTP spec right it is not a fetch
44:1444 minutes, 14 secondsoperation it is not an update operation not a create operation not a delete operation it does not fall under any of the methods in that scenario because of
44:2344 minutes, 23 secondsthe existence of scenarios like these the s spec the rest AP spec has made the
44:3044 minutes, 30 secondspost method as open-ended which means whenever you find yourself in a scenario where you cannot put some action
44:3944 minutes, 39 secondssome uh action in any of the existing methods then you can put that under the post call in the post method so let's
44:4844 minutes, 48 secondsimagine we have an API which uh says we which is like send email okay we have
44:5644 minutes, 56 secondsthis AP and when we call this we can send an email to a client so let's say
45:0445 minutes, 4 secondsthe payload the body of this API call looks something like this target is some email address right and when we make
45:1245 minutes, 12 secondsthis API call the server takes it and extracts the payload the target email and sends the
45:2045 minutes, 20 secondsemail that is basically the functionality of this API now the point that I'm trying to make here is what
45:2745 minutes, 27 secondsHTTP method that you would assign to this action or this API because it say
45:3345 minutes, 33 secondssend email but is this a fetch operation it's not right it is some kind of action we want to tell the server that do
45:4245 minutes, 42 secondsperform this action whether it is a create operation it's not it's not an update or delete operation either that's
45:4945 minutes, 49 secondsthe reason it is called a custom action in the HTTP or rest AP terminology so whenever we have scenarios like is
45:5745 minutes, 57 secondswhenever we have custom actions the operations or API calls which we cannot categorize under any of the Curr
46:0546 minutes, 5 secondsoperations those are the situations that we can make use of the post method which is meant to be used for custom actions
46:1446 minutes, 14 secondsas for the rest TP specification okay and that's pretty much all about HTTP methods uh when we are talking about
46:2246 minutes, 22 secondsrest apis now let's move on to some demo right how exactly do you start with your API
Chapter 7: API design workflow
46:3046 minutes, 30 secondsdesign how do you actually design the interface for your API the interface that other clients whether it is server
46:3946 minutes, 39 secondsbased clients or browser based clients any kind of clients can uh talk to can interact the first thing if you are a
46:4846 minutes, 48 secondsbackend engineer the first thing before you start coding before you write any of the business Logic the first thing you
46:5646 minutes, 56 secondsshould do uh while creating an API is designing the interface for the API the interface should be intuitive it should be
47:0547 minutes, 5 secondsdelightful to use and it should not be vague it should follow most of the standards of uh rest apis and the reason
47:1447 minutes, 14 secondsfor that is the reason for following standards the reason for
47:2147 minutes, 21 secondsfollowing restful standards is to eliminate uh confus usion eliminate
47:2847 minutes, 28 secondsassumptions or any kind of human related errors in your whole workflow what that
47:3647 minutes, 36 secondsmeans is let's say you are designing your apis and you did not follow any of
47:4347 minutes, 43 secondsthe standards and uh whenever you should have used put you used uh post and you
47:5147 minutes, 51 secondsused delete operation to perform fetch operation ET ET you messed up the AP interface completely intentionally now
47:5947 minutes, 59 secondsas a result someone the consumer whoever that is any engineer who is integrating your API the only way the only way for
48:0948 minutes, 9 secondsthem to find out all the behavior of your API starting from the successful Behavior and the error behavior and how
48:1748 minutes, 17 secondsthe payloads are structured how the data is structured and what uh method to call ET the complete API integration workflow
48:2748 minutes, 27 secondsfor them to figure it out completely they have only two options they have to either read your code if it is open
48:3448 minutes, 34 secondssource or it is someone within your organization who has access to your code or they have to try out different
48:4148 minutes, 41 secondsmethods and see as a result of the deoration if it is expected or not and you can see that that that's a lot of
48:5048 minutes, 50 secondsroom for error a lot of room for confusions and assumption etc etc now having a common standard and following a
48:5948 minutes, 59 secondsparticular standard in your workflows especially when you're designing API interfaces gives you and all the
49:0649 minutes, 6 secondsconsumers of your apis the advantage that they do not have to do any kind of guess work most of the behaviors are
49:1449 minutes, 14 secondsalready defined in the standard so assuming that assuming the standards are
49:2049 minutes, 20 secondsuh at least 80% followed in most cases the the effort and the time to integrate
49:2749 minutes, 27 secondsthe API decreases a lot when you follow standards and uh there are less bugs there are less confusions and there are
49:3649 minutes, 36 secondsless synup calls with the uh whoever is integrating your apas Etc ET because all the uh you have been following all the
49:4449 minutes, 44 secondsstandards the documentations are in place you have an interactive API uh playground etc etc now there is almost
49:5149 minutes, 51 secondsno room for errors or confusions right that is the advantage of following standards following best practices so
49:5849 minutes, 58 secondsthat the creator of the API and the consumer of the API already have some some kind of knowledge that this API
50:0750 minutes, 7 secondswill have these kinds of behaviors and there is no guess for involved there the first thing what is the first thing that
50:1450 minutes, 14 secondsyou should do as a backend engineer when you are creating an API you should start with is from your UI design interface it
50:2250 minutes, 22 secondscould be uh figma or any other kind of software that your designer or your
50:2950 minutes, 29 secondsproduct team uses to build wireframes or uh user stories etc etc now that's the place you should start with when you're
50:3750 minutes, 37 secondsdesigning an API because when you follow the wireframe you have an idea that how
50:4450 minutes, 44 secondsthe end user not the frontend engineer the engineer F consumer API will interact with it you but you will have
50:5250 minutes, 52 secondsan idea that how the end user the users who are going to use your platform are going to interact with data in general
51:0251 minutes, 2 secondsso uh usually this is how it works you have your users they interact with your platform the platform is built by your
51:1151 minutes, 11 secondsfront end engineer and your front-end engineer consumes whatever API that you have built and you in turn interact with
51:2051 minutes, 20 secondsdifferent different databases Etc as like you know the DB level so in a way when you look at the W frames the
51:2751 minutes, 27 secondsdesigns of how the users are going to interact with your platform you have a
51:3451 minutes, 34 secondsvery good understanding of how the user the first level of consumption are
51:4151 minutes, 41 secondsrelated to the last the low level of uh consumption which is the database right
51:4951 minutes, 49 secondsand forgetting about all this middlemen that comes into play whenever uh we have the whole SAS platform Etc
51:5851 minutes, 58 secondsonce you have the clarity on how your users are related to your data and
52:0452 minutes, 4 secondsthat's an excellent point to start your actual API interface design because at this point you will find out what are
Chapter 8: Resource and schema design
52:1352 minutes, 13 secondsthe resources so since we are talking about restas the first important concept the first important
52:2052 minutes, 20 secondsentity uh that we should cover is resources now the resources are basically any any kind of nouns that you
52:2952 minutes, 29 secondscan identify from your wireframes or by talking to your clients by understanding the requirements after you understood
52:3752 minutes, 37 secondsall the requirements whether by um from the whether from the wireframes or from talking to different people the product
52:4452 minutes, 44 secondspeople or client people etc etc once you have the requirements from those requirements whatever noun you can find okay of of course this is an
52:5352 minutes, 53 secondsoversimplified uh definition of what are resource in a backend workflow but mostly this rule works this is a kind of
53:0353 minutes, 3 secondsa thumb rule so whatever nouns you can find from there are your resources so
53:0953 minutes, 9 secondsimagine it is a uh project you are working on a project which is a project
53:1753 minutes, 17 secondsmanagement SAS a project management platform okay uh something like uh jira
53:2453 minutes, 24 secondsor linear etc etc you working on a product which is similar to J linear which is a project management platform
53:3253 minutes, 32 secondsnow after going through all the wireframes all the figma designs and after talking to your clients your product people you can analyze your
53:4053 minutes, 40 secondsrequirements and you can find out some of the nouns that come up in those requirements what could be some of the nouns the obvious ones are since this is
53:4953 minutes, 49 secondsa project management platform it will have projects right this is the first noun what is the second noun your users
53:5853 minutes, 58 secondsobviously it's a project management platform it will have users users are another noun then you can have
54:0554 minutes, 5 secondsorganizations users can be part of different different organization so that is another uh resource that you can come
54:1254 minutes, 12 secondsup with then each project will have tasks associated with it there is another noun then uh task can be um
54:2154 minutes, 21 secondsorganized with different different tags so tags are another noun similarly as you can see the pattern once you have
54:2954 minutes, 29 secondsanalyzed your figma designs you can easily come up with these resources and you can note it down and once you have
54:3654 minutes, 36 secondsall the resources noted down you have figured out uh what are the different different resources that your back end that your platform will have okay the
54:4554 minutes, 45 secondsnouns the top level entities after this uh usually you jump into the database
54:5254 minutes, 52 secondsschema right since uh this video is only about the rest DPA side of it which usually comes after you have done with
55:0055 minutesyour DB schema designs the next video of course deals with uh all the DV schema designs and different different concepts
55:0655 minutes, 6 secondsof databases so we'll skip this part how you design your DV schema how you um
55:1455 minutes, 14 secondsinteract with your databases all the concepts surrounding Etc ET we'll leave this for the next video we'll focus only on the rest of part this is what the
55:2255 minutes, 22 secondsworkflow looks like once you have identified all the resources from your fig designs you jump into your DB schema design and after you done with your DB
55:3155 minutes, 31 secondsschema design you get to your API interface design part since we are not talking about uh the DB schema design and all in this video we'll just do a
55:4055 minutes, 40 secondsvery quick uh schema design so that we can continue to the rest API phase of the API design workflow since we have
55:4955 minutes, 49 secondsskipped the database schema design part which we'll cover in the next video Let's imagine you are done with your databas schema design and you have these
55:5855 minutes, 58 secondsthree tables okay uh since it's a project management platform you started with these three tables you have the organization table where you will keep
56:0656 minutes, 6 secondstrack of all the organizations that exist in your platform then you have project uh what are all the projects
56:1456 minutes, 14 secondsthat exist within an organization then you have task uh inside task you will keep uh track of what are all the tasks
56:2256 minutes, 22 secondsthat are created inside a project so for the sake of this demo and for the sake of this video uh we are building the API
56:3256 minutes, 32 secondsinterface for a project management platform and we will get started with this schema design we have an organization table we have a project
56:3956 minutes, 39 secondstable have task table with this we will start our API design now the next thing to do we have already uh gone through
56:4856 minutes, 48 secondsour figma designs and understood all the requirements we have come up with all the nouns all the resources that we have to create and using the resources we
56:5656 minutes, 56 secondshave created all the database schemas and now we have database tables now we have we already know the resources of
57:0457 minutes, 4 secondsour platform now we need to create apis for that the next thing to do since we already have this schema the next thing
57:1257 minutes, 12 secondsto do is finding out what are the actions that a client a typical client
57:1957 minutes, 19 secondswho will interact with your API needs to perform on our server what are the actions and you can get started uh with
57:2857 minutes, 28 secondssome template actions using our crud API endpoints right uh a typical resource will have fetchall uh get a single
57:3657 minutes, 36 secondsresource update delete create etc etc right using that you will you will list out all the actions that you need to uh
57:4557 minutes, 45 secondsthe users need to perform using your API which we usually call is CR operations create read update and delete and after
57:5357 minutes, 53 secondsyou know all the actions you'll jum jump into the API interface design part and for the API interface design part we'll
58:0258 minutes, 2 secondsuse this Tool uh which is called insomnia uh it's an alternative to postman it is an alternative to postman
58:1158 minutes, 11 secondsbut it has lesser features and it's a lighter in weight as compared to postman so we'll make use of this tool to uh
58:2058 minutes, 20 secondsdesign the interface of our API what should the API of this platforms look like right remember we are designing the
58:2858 minutes, 28 secondsinterface for this API which means that uh we are designing how clients who are going to consume our API who are going
58:3758 minutes, 37 secondsto integrate our API what the apis will look like how they will interact with etc etc right the interface point we are
58:4558 minutes, 45 secondsdesigning the interface Point not the execution point which includes writing whatever programming language that
58:5258 minutes, 52 secondsyou're writing your server in etc etc your actual business logic your database interactions Etc ET we are not going to cover that in this part we
59:0159 minutes, 1 secondare only going to be concerned about the design of your API okay with that uh
Chapter 9: Implementing CRUD operations
59:0859 minutes, 8 secondslet's start so we have identified three uh major resources in our API which are uh organization project and task right
59:1859 minutes, 18 secondsso we have to design API surrounding these three resources starting with organization and we have also identified
59:2559 minutes, 25 secondswhat are the actions that clients need to perform with our a so according to those we have come up with five
59:3359 minutes, 33 secondsdifferent kinds of actions for organization uh create organization get all organizations get a single organization and update organization
59:4259 minutes, 42 secondsdelete organization etc etc right so let's start how the AP will look like I will create a new HTTP request so the
59:5159 minutes, 51 secondsfirst let's design the get all organizations AP so it is it will be a get API because we are doing a fetch
59:5859 minutes, 58 secondsoperation right now the next thing is we'll write the URL of our server now this is subject to change uh when you go
1:00:071 hour, 7 secondsto production uh the domain will change the scheme will change from HTTP to https and since I am running it in Local
1:00:141 hour, 14 secondsHost the scheme is HTTP and the domain is Local Host and my server is running on Port
1:00:211 hour, 21 seconds3000 that's that and since it is just a demo we have not uh integrated versioning here but usually uh apis will
1:00:291 hour, 29 secondshave some kind of versions here/ V1 then the actual path will come but here we are not doing versioning as of now so we
1:00:371 hour, 37 secondsare done with the URL part now comes the important part the actual route the actual path segment which is going to um
1:00:441 hour, 44 secondsidentify what is that that we are trying to fetch from the server since it is an API so let's rename this to list
1:00:541 hour, 54 secondsorganizations right list all organization so this is what it looks like right as I already said uh we
1:01:021 hour, 1 minute, 2 secondsdon't put Capital case in the path segment so we write organization and we have already mentioned that uh it should
1:01:111 hour, 1 minute, 11 secondsalways be plural the resource part so it will be organizations this is what a
1:01:171 hour, 1 minute, 17 secondstypical list uh resource API looks like you have the domain you have the versioning if it exists and then uh the
1:01:261 hour, 1 minute, 26 secondsresource name in plural so this is ideally the list API and when we call
1:01:331 hour, 1 minute, 33 secondsthis we are getting the empty response okay the empty response so let's jump into the second API uh which is the
1:01:421 hour, 1 minute, 42 secondscreate organization AP then we'll have a better idea about how the get one works right create organization and this will
1:01:501 hour, 1 minute, 50 secondsbe a post operation because we are creating a resource in the server right it's a create operation that's why we
1:01:571 hour, 1 minute, 57 secondsare using the method post uh let's just copy this and paste this now here our
1:02:071 hour, 2 minutes, 7 secondsURL looks pretty much the same for list organizations and for create organization and the reason for that is
1:02:161 hour, 2 minutes, 16 secondsthe server differentiates between these two API calls using the HTTP method if it is a post method then this route goes
1:02:251 hour, 2 minutes, 25 secondstowards the controller which handles creating an organization and if it is a get call with the same URL it goes to
1:02:321 hour, 2 minutes, 32 secondsthe controller which deals with listing all the organizations right so this is what a typical create operation for a particular resource looks like uh we
1:02:411 hour, 2 minutes, 41 secondshave the as usual the servers address and Slash the name of the resource in
1:02:481 hour, 2 minutes, 48 secondsplural form okay now this is a post call so we have to attach the payload the
1:02:551 hour, 2 minutes, 55 secondsdata that the server needs to create an organization so if we look at the organization schema we have to exclude
1:03:041 hour, 3 minutes, 4 secondsthese three Fields these are database handled Fields right the ID the created it and updated it these are handled from
1:03:121 hour, 3 minutes, 12 secondsthe server side so we exclude these from the payload now these three Fields the name the status and the description
1:03:221 hour, 3 minutes, 22 secondsthese three Fields can be passed from the client side using a pay Lo so let's pass these three name status and
1:03:291 hour, 3 minutes, 29 secondsdescription name will provide as Arc one status since it's a Json payload we have
1:03:361 hour, 3 minutes, 36 secondsto wrap all the fields in double codes so second is status status let's say is
1:03:431 hour, 3 minutes, 43 secondsactive and the last one is description is some some description right and these
1:03:491 hour, 3 minutes, 49 secondsare payload and when we run this we get this right we have have an ID which is
1:03:571 hour, 3 minutes, 57 secondscreated in the server s side and we have the created at which is also created in the server site and then we have the
1:04:041 hour, 4 minutes, 4 secondsname status and description which we had passed in the payload that is provided here so this is the first thing that we
1:04:121 hour, 4 minutes, 12 secondsshould notice here in a typical post API call uh after calling the response is
1:04:181 hour, 4 minutes, 18 secondsusually 2011 which we return when we create a resource in the server if a new resource is created cre then we return
1:04:261 hour, 4 minutes, 26 secondsthe status code AS 2011 which means U created okay and then we return the
1:04:331 hour, 4 minutes, 33 secondsnewly created entity as it is in the success response that's why we have received the newly created organization
1:04:401 hour, 4 minutes, 40 secondshere okay this is what the typical post interaction looks like now going back to our earlier list organization when we
1:04:501 hour, 4 minutes, 50 secondscall this now now we are getting the entry the organization that we created the organization that we created just
1:04:571 hour, 4 minutes, 57 secondsnow using the post call okay here the status code is 200 because 200 uh we return 200 status code when it is a
1:05:061 hour, 5 minutes, 6 secondssuccessful response 2011 is when we create something but 20 is when it is just a success response we are sending
1:05:141 hour, 5 minutes, 14 secondssome kind of data etc etc right this another thing to focus here is What's Happening Here uh we have a data
1:05:231 hour, 5 minutes, 23 secondsfield we have a total field we have a page field we have total Pages etc etc and this thing is called pagination the
1:05:321 hour, 5 minutes, 32 secondsterminology is pagination and why do we actually need pagination the need for pagination pagination is basically a
1:05:411 hour, 5 minutes, 41 secondstechnique uh which is used in server side when uh we are doing some kind of API call where a list of a particular
1:05:501 hour, 5 minutes, 50 secondsresources returned in this case we are requesting a list of organizations whenever we have an API call like this which returns a list of some kind of
1:05:581 hour, 5 minutes, 58 secondsresource and depending on the requirement we use this technique we implement this technique which is called pagination what it does it does not
1:06:061 hour, 6 minutes, 6 secondsreturn all the resources that exist in the database in the server side in that particular request right it returns a
1:06:141 hour, 6 minutes, 14 secondsparticular portion of the data in the response okay and since at this point we
1:06:221 hour, 6 minutes, 22 secondsonly have one organization so I cannot uh show you the difference but we'll create a couple of organization we'll see how the pagination works right so
1:06:291 hour, 6 minutes, 29 secondslet's understand the theory first so this is the this is why we use pagination if we have a lot of data in
1:06:361 hour, 6 minutes, 36 secondsthe database and when the client makes an API call so we only return a particular portion of that data in the
1:06:441 hour, 6 minutes, 44 secondsresponse so that first thing Json serialization and deserialization as we have already covered in the previous uh
1:06:521 hour, 6 minutes, 52 secondssome video that is a heavy operation right so if we let's say send a, organization in the response so
1:07:011 hour, 7 minutes, 1 secondserializing a th000 organizations into a payload which is transferable across uh
1:07:081 hour, 7 minutes, 8 secondsinternet is a resource heavy task right it can introduce some kind of delay in
1:07:151 hour, 7 minutes, 15 secondsour API it can have some kind of performance impact so that is one reason the second is if the server takes a
1:07:231 hour, 7 minutes, 23 secondslittle longer to send the response then the client uh the whatever the front end platform that is requesting that is
1:07:301 hour, 7 minutes, 30 secondsusing this API that will also have some kind of perceived delay and the user the end user who is using the platform they
1:07:391 hour, 7 minutes, 39 secondswill notice the difference right they will notice there is some kind of 3 seconds and 4 seconds of delay that is happening because the client is fetching
1:07:461 hour, 7 minutes, 46 secondsa thousand organizations in the list API call even though even though the on the first look on the first look when
1:07:551 hour, 7 minutes, 55 secondssomeone is using the platform they will only see let's say a 10 or 20 organization right if they want to see
1:08:031 hour, 8 minutes, 3 secondsmore organization they'll obviously have to scroll right now because of that kind of scenario people have come up with
1:08:101 hour, 8 minutes, 10 secondsthis technique called page nation in page Nation what happens in the initial call you return some portion of data usually from the first and sorted by
1:08:191 hour, 8 minutes, 19 secondssome parameter let's say the created parameter you return the latest 10 organization in the first API call right
1:08:291 hour, 8 minutes, 29 secondsthen when the user the end user clicks on page two or if it's an infinite scroll Scrolls down you make another API
1:08:371 hour, 8 minutes, 37 secondscall and you say this part I already have give me the next portion this portion of the data right and then you
1:08:461 hour, 8 minutes, 46 secondstake this and you show it to the user similarly when the user goes on page three you ask for this portion and you s this data and this is how it works at at
1:08:551 hour, 8 minutes, 55 secondsonce you only fetch let's say 20 or 30 organizations and show it to the user so the user is also not overwhelmed network
1:09:031 hour, 9 minutes, 3 secondsis not overwhelmed and the client in server perform better and that is the advantage of pation and this is often
1:09:101 hour, 9 minutes, 10 secondsused whenever we are implementing some kind of list API so in this case we are listing organizations right that's why
1:09:191 hour, 9 minutes, 19 secondswe have implemented pagination here now the second thing to notice here is what are the fields that we are returning
1:09:261 hour, 9 minutes, 26 secondsfrom in a pag response the first part is data whatever portion of the data we have to return that we return in the
1:09:331 hour, 9 minutes, 33 secondsdata field the second is total now this total field Returns the total count of all the organizations that is in the
1:09:431 hour, 9 minutes, 43 secondsdatabase and using this information the client can s some kind of metadata to
1:09:491 hour, 9 minutes, 49 secondsthe user that um you have around 50 organization but at this page you are
1:09:551 hour, 9 minutes, 55 secondsonly viewing 10 right it can show some kind of UI like this 10 or 50 something something so for representation purpose
1:10:021 hour, 10 minutes, 2 secondsfor UI purpose we return a field which which uh shows the total count of all
1:10:091 hour, 10 minutes, 9 secondsthe resources that exist in our database which is independent of what portion of the data we are returning it is
1:10:161 hour, 10 minutes, 16 secondsindependent of the page response next is we return the Page Field uh which page which portion of data that the server is
Chapter 10: Pagination and sorting
1:10:251 hour, 10 minutes, 25 secondsis returning for this response this response which page it is associated with which portion it is right we have
1:10:331 hour, 10 minutes, 33 secondsto assign some kind of number some kind of identifier the portion of the data that we are asking from the server
1:10:411 hour, 10 minutes, 41 secondsthat's the reason we call it a page and in this the server is saying this response is for page one you are doing
1:10:501 hour, 10 minutes, 50 secondspage one then we return total Pages how many pages in total there are and we can use this to show some kind of nice UI
1:10:581 hour, 10 minutes, 58 secondsinteractions or uh if it's an infinite scroll we can check for each time we are making the API call we can check whether
1:11:061 hour, 11 minutes, 6 secondsuh the page and the total Pages if they are both same then we stop making the API call so because now that we know
1:11:131 hour, 11 minutes, 13 secondsthat uh we have reached the end of the pages right so this also provides some nice functionalities it helps the front
1:11:221 hour, 11 minutes, 22 secondsend make some decisions about whether to make the next API call or not etc etc this is what a typical paginated
1:11:311 hour, 11 minutes, 31 secondsresponse looks like now let's go to the create a and create a few more organizations right let say organization
1:11:391 hour, 11 minutes, 39 seconds2 oration three organization 4 oration five okay we've created Five
1:11:471 hour, 11 minutes, 47 secondsorganizations and when we go to the list API and we call this we're getting all five now that we have
1:11:551 hour, 11 minutes, 55 secondsaround five organizations how do we access let's see how the pageon actually works and how the client can ask for
1:12:041 hour, 12 minutes, 4 secondsdifferent different portions of the data using different different parameters since it is a get call the only way we can send data from client to server some
1:12:131 hour, 12 minutes, 13 secondskind of payload data is using query parameters now the server takes two kind of parameters for controlling how the
1:12:211 hour, 12 minutes, 21 secondspagination works the first one is limit limit basically means what is the count of data that you want in each response
1:12:291 hour, 12 minutes, 29 secondssince we have five entries five organizations what if we do limit is two
1:12:361 hour, 12 minutes, 36 secondseach time we only want two organizations right the second parameter is page which portion of the data that you want by
1:12:451 hour, 12 minutes, 45 secondsdefault if we don't send page and limit the server should and remember since we are in designing the interface try to
1:12:541 hour, 12 minutes, 54 secondsfocus what are the points uh the server should Implement right if the client does not send anything in limited page the server should set some kind of
1:13:031 hour, 13 minutes, 3 secondsdefault values for these so by default the server sets the value of page as one
1:13:101 hour, 13 minutes, 10 secondsif the client does not send any kind of uh parameter in the page parameter same way the limit will be set to something
1:13:171 hour, 13 minutes, 17 secondslike 10 or 20 if the client does not send it but here we are explicitly sending it so let's make this request
1:13:251 hour, 13 minutes, 25 secondswhat happens when we do limit two and when we make this request the server returned us two organizations sorted by
1:13:321 hour, 13 minutes, 32 secondscreated at know the latest organizations that's why we are getting organization five and organization four because that's the order that we created we
1:13:411 hour, 13 minutes, 41 secondsfirst created organization 4 then organization 5 that's why we are getting in this order okay second in total the
1:13:481 hour, 13 minutes, 48 secondsserver is returning how many entries are present in the database yes we have five organizations but we are returning two
1:13:561 hour, 13 minutes, 56 secondsokay because the client has passed the limit as two then which portion of the data that the server is returning which is which page the server is returning
1:14:051 hour, 14 minutes, 5 secondswhich is page one and how many pages are there in total there are three pages because if the limit is two and the
1:14:141 hour, 14 minutes, 14 secondstotal number of organizations are five then then to send all the data to
1:14:211 hour, 14 minutes, 21 secondsclients the server has to make three pages in The First page there will be two entries in the second page there will be two entries in the last page there will be one entry okay that's how
1:14:301 hour, 14 minutes, 30 secondspation works so when we do page as two and we keep the limit as two and then we make this request this is what we get we
1:14:401 hour, 14 minutes, 40 secondsget organization 3 and organization two in the response basically we have this
1:14:471 hour, 14 minutes, 47 secondswhole data portion where we have let's say uh organization 5 4 3 2 and one when
1:14:551 hour, 14 minutes, 55 secondswe make page as one we get organization five and organization 4 basically this
1:15:021 hour, 15 minutes, 2 secondsportion when we make Pages two we get this portion right three and two and at
1:15:091 hour, 15 minutes, 9 secondsthe last when we'll make page three we should ideally get only the organization one because in the in the last page
1:15:171 hour, 15 minutes, 17 secondsthere is only one entry let's change this to page three and we got organization one and single
1:15:251 hour, 15 minutes, 25 secondsresponse because we are asking give us the page three the last portion of the data so the total is five the current
1:15:331 hour, 15 minutes, 33 secondspage is three and the total pages is three okay these are basically the metadata about what is the current state
1:15:411 hour, 15 minutes, 41 secondsof pation and this is how the client can and the client should interact with your apis right you should allow for a limit
1:15:491 hour, 15 minutes, 49 secondsparameter and a page parameter so that the client can uh conditionally and programmatically access different different portions of the data so that's
Chapter 11: Filtering and custom actions
1:15:571 hour, 15 minutes, 57 secondspretty much all about pagination how the server should Implement pagination okay a typical list API also has other
1:16:061 hour, 16 minutes, 6 secondsparameters let's say let's get rid of this okay let's get rid of these we don't want to uh look at page Nation
1:16:131 hour, 16 minutes, 13 secondsanymore and when we send this we get all the five organization because by default the server sets the limit s 10 or some random value because even if the client
1:16:221 hour, 16 minutes, 22 secondsdoes not send anything in the limit parameter the server should set some number as limit and page one as default
1:16:311 hour, 16 minutes, 31 secondsparameters right now let's talk about sort in a typical list API we a server
1:16:381 hour, 16 minutes, 38 secondsshould also support sorting and this is how it looks like we can pass one parameter for defining by which field we
1:16:481 hour, 16 minutes, 48 secondswant to sort by okay it is typically written as sord by and here we can provide the name of the field that we
1:16:551 hour, 16 minutes, 55 secondswant to sort by so here let's say we want to sort by name we are saying we want to sort by name okay and when we
1:17:031 hour, 17 minutes, 3 secondssend this you're getting oration 5 4 3 2 1 okay no difference as of now now let's
1:17:111 hour, 17 minutes, 11 secondsadd another parameter which is called sort order and here let's send ascending and when
1:17:201 hour, 17 minutes, 20 secondswe do that here as you can see by default the server was returning all the
1:17:271 hour, 17 minutes, 27 secondsorganizations in the descending order so by now you should have realized this rule the rule that the server should
1:17:361 hour, 17 minutes, 36 secondsideally ideally take as many as it can s defaults and by S defaults I mean it
1:17:441 hour, 17 minutes, 44 secondsshould not depend on the client to send obvious fields for example in a list API by default even if the client does not
1:17:531 hour, 17 minutes, 53 secondssend anything we still got a response right we did not get any validation error that you are missing this parameter you're missing the page parameter um that made our whole
1:18:021 hour, 18 minutes, 2 secondsexperience way better because we did not have to pass obvious Fields obvious fields are such as page if the client
1:18:101 hour, 18 minutes, 10 secondsdoes not pass the any explicit page the server should set the default pages one
1:18:171 hour, 18 minutes, 17 secondssimilarly for limit if limit is not passed you should set a default limit either 10 or 20 something okay same way
1:18:261 hour, 18 minutes, 26 secondseven if the client does not do any kind of manual or explicit sorting the server should do some kind of sorting by
1:18:351 hour, 18 minutes, 35 secondsdefault so that the response of the data does not change between different different API calls if you don't sort by
1:18:431 hour, 18 minutes, 43 secondssome parameter in the server before sending the response each time the client makes an API call it will get the response in a random order because the
1:18:511 hour, 18 minutes, 51 secondsdatabase does not store and entries in any kind of sequence you have to explicitly do sorts that's the reason by
1:19:001 hour, 19 minutesdefault if you're creating an API especially a list API you should have some kind of default sort parameters so
1:19:081 hour, 19 minutes, 8 secondsby default what uh we usually do we take the created at field take the created at
1:19:151 hour, 19 minutes, 15 secondsfield and we sort by this field and sort by what order we sort by descending order now this is the natural state the
1:19:231 hour, 19 minutes, 23 secondsdefault state of sort even if the client does not pass anything because it's a obvious response right we want to list
1:19:321 hour, 19 minutes, 32 secondsall the entities all the resources in the descending order of their creation basically all the latest entries right
1:19:401 hour, 19 minutes, 40 secondsthat is a natural thing to assume from the server side that's the reason this is considered a s default when it comes
1:19:481 hour, 19 minutes, 48 secondsto sorting scenarios in list apis but if the client does want to do some kind kind of explicit setting the server
1:19:561 hour, 19 minutes, 56 secondsshould also support two parameters for sorts one is sort by by which field of
1:20:041 hour, 20 minutes, 4 secondsthe resource that you want to sort by it can be name it can be status it can be ID Etc it depends on your implementation
1:20:121 hour, 20 minutes, 12 secondsbut it should have some uh fields from the resource entry same way uh we should take another parameter which is called
1:20:201 hour, 20 minutes, 20 secondssort order what order the client wants the sort to happen in by default again even if the client passes a sort by
1:20:291 hour, 20 minutes, 29 secondsfield you will still have to set the default that sort order if not passed you should set it as descending that is
1:20:361 hour, 20 minutes, 36 secondsthe reason when we did not pass any sort order we still got our data our response sorted by name in descending order
1:20:441 hour, 20 minutes, 44 secondsbecause descending is the default state of sort order that the server sets even if the client does not send any sort
1:20:521 hour, 20 minutes, 52 secondsorders but if the client sends ascending as sort order then the server takes that into account it takes the field it sorts
1:21:011 hour, 21 minutes, 1 secondnames in ascending order that's why we got organization 1 2 3 4 5 in the ascending order this is how sorting is
1:21:091 hour, 21 minutes, 9 secondsimplemented in a typical list API we have covered page naations we have covered sorting there is one last thing that is usually supported in a list API
1:21:191 hour, 21 minutes, 19 secondswhich is called filtering so let's remove this and and what filtering means
1:21:251 hour, 21 minutes, 25 secondsis um even if it's a list API the client wants to filter that list by some
1:21:321 hour, 21 minutes, 32 secondsparameters right so let's say let's go and create an organization in the body we see organization as six and in the
1:21:421 hour, 21 minutes, 42 secondsstatus instead of active we do archived and we create this and this is created and we got a 2011 response now we go to
1:21:511 hour, 21 minutes, 51 secondslist and when we send this we are getting this or oration six the latest one right and the status is archived now
Chapter 12: Advanced API implementation
1:21:591 hour, 21 minutes, 59 secondswhat if the client has some kind of button some kind of switch using which the user can filter the list by saying I
1:22:091 hour, 22 minutes, 9 secondsonly want all the organizations whose statuses are active or whose statuses are archived basically some kind of
1:22:171 hour, 22 minutes, 17 secondsfilter functionality and this is how we add support for filteration in a typical list API so so we take the name of the
1:22:261 hour, 22 minutes, 26 secondsfield uh so let's say the client wants to filter by status so we add a parameter which called status and inside
1:22:341 hour, 22 minutes, 34 secondsthis the client can pass what is the status that it wants to filter by so if
1:22:421 hour, 22 minutes, 42 secondswe pass archived and when we send this we only get the list of all the organizations whose status is archived
1:22:511 hour, 22 minutes, 51 secondssame way if you pass active and when we send this we only got all the organizations which has the status as
1:22:591 hour, 22 minutes, 59 secondsactive and this is called filter okay and is just one field we can also filter
1:23:061 hour, 23 minutes, 6 secondsby other fields so let's say uh we add another parameter and the filter is name
1:23:131 hour, 23 minutes, 13 secondsone the list of all the organizations whose name is let's say or and when we send this we are getting only one
1:23:201 hour, 23 minutes, 20 secondsresponse because um in this scenario in this example we only have one organization which has the name r for
1:23:281 hour, 23 minutes, 28 secondsand that's the reason the API is returning this okay so with that we have covered pagination filtering and sorting
1:23:371 hour, 23 minutes, 37 secondsall the features that a typical list API should have okay now moving on let's
1:23:441 hour, 23 minutes, 44 secondscreate an update API create a new request and it is a patch request right
1:23:511 hour, 23 minutes, 51 secondsthe thing is I have personally not used used a put implementation of an update
1:23:571 hour, 23 minutes, 57 secondsAPA as much because usually what we do we take some fields of a resource of an entity and we want to update those we
1:24:061 hour, 24 minutes, 6 secondsnever want to replace the whole entity with a payload that is passed from the client okay uh it it was usually a
1:24:141 hour, 24 minutes, 14 secondspractice when we were building MPS or multi-page applications but in the single page applications where the data
1:24:211 hour, 24 minutes, 21 secondsis mostly Json heavy we usually pass partial fields of a resource and we only want to update those fields so mostly
1:24:311 hour, 24 minutes, 31 secondsyou will see patch getting used for update appear instead of put and that is usually best practice because um if it's
1:24:391 hour, 24 minutes, 39 secondspartial Fields then patch conveys that semantic meaning in a better way as compared to put which is a little
1:24:461 hour, 24 minutes, 46 secondsconfusing uh but mostly developers use put and Patch interchangeably so try to stick to the standards uh you patch
1:24:541 hour, 24 minutes, 54 secondswhenever you are updating partial Fields oft a resource okay it's a patch request and we have to uh provide the servers
1:25:011 hour, 25 minutes, 1 secondURL so the servers URL is this one paste it here organizations now which
1:25:081 hour, 25 minutes, 8 secondsorganization that we want to update so this is where a dynamic parameter comes into play we have already explored what
1:25:151 hour, 25 minutes, 15 secondsare Dynamic parameters etc etc and our routing video so for now we'll just go ahead and use it so Dynamic parameter is
1:25:231 hour, 25 minutes, 23 secondsusually uh some kind of string that we can arbitrarily pass so let's fetch the
1:25:301 hour, 25 minutes, 30 secondslist and let's say we want to update this we want to update the status of organization 6 so let's copy the ID and
1:25:381 hour, 25 minutes, 38 secondswe take the ID and let's rename this to date organization okay and as usual this
1:25:461 hour, 25 minutes, 46 secondsis the server's address we have the path which is the plural form of the resource organizations and after this we write to
1:25:541 hour, 25 minutes, 54 secondsthe slash we paste the idid of the organization and this is a valid route for a patch API con okay we want to
1:26:031 hour, 26 minutes, 3 secondsupdate a single organization that's why we are passing the ID of the organization in the dynamic parameter now the pass request takes a body and
1:26:121 hour, 26 minutes, 12 secondswe'll send a Json inside the Json want to update the status of the organization
1:26:191 hour, 26 minutes, 19 secondsand the status is the existing status is archived we want to make get active Okay
1:26:251 hour, 26 minutes, 25 secondsand let's call this and we call this we are getting the organization six and the
1:26:321 hour, 26 minutes, 32 secondsstatus is active we are successfully updated it the updated the value of the status field and when we go to the list
1:26:401 hour, 26 minutes, 40 secondsAPI call and we call this we are getting the status is active for organization 6 now uh the typical response for an
1:26:491 hour, 26 minutes, 49 secondsupdate or a patch API call the success response is uh the client sends the payload in the body and the server sends
1:26:571 hour, 26 minutes, 57 secondsa 200 response since it did not create any resource it is a successful API call that's why it is sending 200 the
1:27:051 hour, 27 minutes, 5 secondsresponse the success response and in the response we are sending the updated data of the organization okay this is what
1:27:131 hour, 27 minutes, 13 secondsthe typical practice looks like for a patch IPI call now similarly what if we want to fetch the information of a
1:27:221 hour, 27 minutes, 22 secondssingle organization we want to patch the information so that's why it'll be a get call so let's first copy copy this and
1:27:291 hour, 27 minutes, 29 secondscreate a new request let's rename this to get okay get AR and this is a get
1:27:371 hour, 27 minutes, 37 secondscall and let's paste this one and getting the information of a single organization and updating the
1:27:451 hour, 27 minutes, 45 secondsinformation of a single organization and deleting a single organizations mostly what you will see all these three apis the get update and delete for aing
1:27:541 hour, 27 minutes, 54 secondssingle organization the route will look similar we'll have the server address we'll have the path parameter with the
1:28:011 hour, 28 minutes, 1 secondplural form of the resource and with a slash with a forward slash we'll have the ID in the dynamic parameters place
1:28:081 hour, 28 minutes, 8 secondsokay this is what the route will look like and since it's a get call we uh don't pass any body or anything and we
1:28:161 hour, 28 minutes, 16 secondscan just execute it and we got the information of the organization we have passed the ID of the organization 6 and we got the organization six with status
1:28:251 hour, 28 minutes, 25 secondscode 200 because it is just a successful response we did not create anything we just fetched information okay at last we
1:28:331 hour, 28 minutes, 33 secondshave a delete call we want to delete an organization so let's uh create an HTTP
1:28:391 hour, 28 minutes, 39 secondsrequest and rename this to Arc and the method is delete let's paste this as I
1:28:471 hour, 28 minutes, 47 secondssaid the get call update call and delete call of a single organization apis will look similar the route will look similar
1:28:551 hour, 28 minutes, 55 secondsthe only thing that will differentiate them is the method whether it is a get method whether it is a patch method or
1:29:021 hour, 29 minutes, 2 secondsit is a delete method okay and we are not sending anybody we are just sending the ID of the organization in the
1:29:091 hour, 29 minutes, 9 secondsdynamic parameter and we execute this and when we execute this we do not get anything uh the response is empty but we
1:29:171 hour, 29 minutes, 17 secondsgot a different status code which is which is 204 which means no content the server is
1:29:241 hour, 29 minutes, 24 secondssaying that whatever uh operation that you're trying to do it was successful that's why the status code starts with
1:29:321 hour, 29 minutes, 32 seconds200 series right 200 series all the codes in the 200 series are success responses whatever you're trying to do
1:29:401 hour, 29 minutes, 40 secondsyou trying to delete a resource that was successful but there is no content I can send you because it is a delete
1:29:471 hour, 29 minutes, 47 secondsoperation and it is successful you successfully deleted the organization there is no information about the
1:29:541 hour, 29 minutes, 54 secondsorganization that I can send you that's what the server is saying that's why we did not get any response in the response of the delete API call and this is the
1:30:031 hour, 30 minutes, 3 secondsusual practice whenever we have a delete API call uh we send an empty response with status code 204 and now when we go
1:30:111 hour, 30 minutes, 11 secondsback and we get the list organization we are getting the organization from organization 5 because we deleted the
1:30:181 hour, 30 minutes, 18 secondsorganization six and what happens uh when we come to the get call the get single organization API call and we run
1:30:261 hour, 30 minutes, 26 secondsthis we are getting organization not found as an error message and in the status code in the status code we are
1:30:351 hour, 30 minutes, 35 secondsgetting 404 so this is an ideal use case for status 404 which basically says that
1:30:441 hour, 30 minutes, 44 secondsyou are requesting a particular entity you are requesting a particular entity a particular resource which has the ID
1:30:511 hour, 30 minutes, 51 secondsthis one and that resource does not exist in the server since we have already deleted this that does not exist
1:30:581 hour, 30 minutes, 58 secondsin the server that's why we are wrting returning error code of 404 which means resource not pound okay but in the list
1:31:081 hour, 31 minutes, 8 secondsAPI call we do not get any error even if there are no organizations in the list it is empty we still do not get an error
1:31:171 hour, 31 minutes, 17 secondsbecause in list API call we are not requesting for a particular resource we are requesting a list list of the
1:31:241 hour, 31 minutes, 24 secondsresource right a list of organizations that is the reason we never send four or4 responses in list API calls a 404
1:31:331 hour, 31 minutes, 33 secondsresponse is usually sent when the client is sending a particular resource ID okay a particular resource a single resource
1:31:421 hour, 31 minutes, 42 secondsor a bunch of resource in different different representations when the client request for a particular number of resources or
1:31:491 hour, 31 minutes, 49 secondsa single resource that is the use case when we should send a 404 but if it is a list API call and we don't have any data let's say the filter
1:31:581 hour, 31 minutes, 58 secondsdoes not match any data let's say in the params we pass a filter so we pass status filter and here instead of active
1:32:071 hour, 32 minutes, 7 secondsand archived we pass some uh random value some random value and when we
1:32:141 hour, 32 minutes, 14 secondsexecute this we are getting data as an empty array and total is zero page one
1:32:211 hour, 32 minutes, 21 secondstotal Pages zero this is the kind of response we get in a list API call this response code is still 200 because it is
1:32:291 hour, 32 minutes, 29 secondsa this is a list API call if you notice this we are not requesting a particular organization a particular resource that
1:32:371 hour, 32 minutes, 37 secondsis the reason we should not throw 404 here even if we have no data for this filter we do not say resource not found
1:32:451 hour, 32 minutes, 45 secondswe say the data is empty this is a thumb rule that you have to remember that if it's a list API call and there is no
1:32:531 hour, 32 minutes, 53 secondsdata you should return an empty array with 200 response instead of returning 404 404 is only return When the client
1:33:001 hour, 33 minutesis requesting for a particular entity which does not exist in the server okay with that we have covered all the CED
1:33:071 hour, 33 minutes, 7 secondsoperations C basically means create read in the read we have get and list we have update and we have delete cow operations
1:33:161 hour, 33 minutes, 16 secondswe have covered all the crow operations and this is how the typical crowd operations based API design interface will look like now what we have a custom
Chapter 13: Consistent API design patterns
1:33:241 hour, 33 minutes, 24 secondsaction by custom action I mean we want to perform some action on the server which does not fall under any of these
1:33:341 hour, 33 minutes, 34 secondscategories it is not a create operation it is not a get operation or an update or a delete operation it is a particular action that we want to perform on a
1:33:431 hour, 33 minutes, 43 secondssingle organization entry let's say this is organization five and we want to Archive organization 5 okay now
1:33:521 hour, 33 minutes, 52 secondsarchiving an organization you can on the first look you can imagine that if we update the status
1:33:591 hour, 33 minutes, 59 secondsfield of an organization to status archived then it is archived right so
1:34:051 hour, 34 minutes, 5 secondsideally it should fall under patch right but that is not the case you want to perform some action you want don't want
1:34:141 hour, 34 minutes, 14 secondsto update an entity even though at the end of the day it is updating the entity uh you are updating organization five
1:34:211 hour, 34 minutes, 21 secondsfrom status active to archived but at the end of the day it is an custom action because let's say you want to
1:34:291 hour, 34 minutes, 29 secondsArchive organization five right you want to make the status from active to archived now this is the action that you
1:34:381 hour, 34 minutes, 38 secondswant to perform but you cannot simply just update the status field because when an organization is archived a lot
1:34:451 hour, 34 minutes, 45 secondsof operations will have to be performed maybe all the projects that resides under that organization will also have
1:34:521 hour, 34 minutes, 52 secondsto get get removed get deleted or some kind of operation maybe the users that are involved in that organization have
1:35:001 hour, 35 minutesto be sent notifications or they have to be sent emails right and all the tasks that fall under all the projects that
1:35:091 hour, 35 minutes, 9 secondsfall under all the organization they have to be deleted right lot of actions have to be performed from server side when a particular organization is
1:35:181 hour, 35 minutes, 18 secondsarchived that is the reason updating the status field of an organization from active to archived is not actually
1:35:261 hour, 35 minutes, 26 secondsarchiving an organization it at the end of the day is an custom action you want to Archive an organization so now we
1:35:341 hour, 35 minutes, 34 secondshave a use case where we want to perform some kind of custom action in this case
1:35:411 hour, 35 minutes, 41 secondsthe action is want to Archive a particular organization you want to perform this custom action on the server
1:35:481 hour, 35 minutes, 48 secondsside for a particular organization right now as I have mentioned before whenever we have a use case which does not fall
1:35:571 hour, 35 minutes, 57 secondsunder any of the crud flows it is not a create get delete or update method then
1:36:031 hour, 36 minutes, 3 secondswe can use post with the custom action to construct an API call to execute that
1:36:101 hour, 36 minutes, 10 secondscustom action in the server set so let's do that in the next API we'll create a
1:36:171 hour, 36 minutes, 17 secondsnew request and let's rename this to Archive archive organization right and
1:36:251 hour, 36 minutes, 25 secondshere from the name also you can see that up until here we have crud endpoints we
1:36:321 hour, 36 minutes, 32 secondshave delete get update create list right from the names you can see that these are crud operations but at the end we
1:36:391 hour, 36 minutes, 39 secondshave archive this is not a cud operation that's why we are classifying it as a custom action okay now how do you
1:36:471 hour, 36 minutes, 47 secondsperform customer action we make it a post call we make it a post call then we
1:36:541 hour, 36 minutes, 54 secondstake uh let's say uh let's execute this let's remove this and the ID of
1:37:011 hour, 37 minutes, 1 secondoranization 5 is this we take this ID let's paste this here and before that we need the servers address for that this
1:37:101 hour, 37 minutes, 10 secondsone is the address let's spacee this here and here we have the service address here there is the root path with
1:37:181 hour, 37 minutes, 18 secondsthe organizations then we have passed which organization like we want to Archive organization five that's why we
1:37:271 hour, 37 minutes, 27 secondsare passing the ID of organization five then at last we want to write the action that we want to perform so in this case
1:37:351 hour, 37 minutes, 35 secondsit is an archive operation this is an archive action we have written archive now we have the route ready okay and if
1:37:441 hour, 37 minutes, 44 secondsyou notice here this completely follows a hierarchical relationship that we had uh mentioned earlier we have the service
1:37:531 hour, 37 minutes, 53 secondsaddress so ignore this part from this path segment we can see that we have all organizations inside all organization we
1:38:001 hour, 38 minuteshave a single particular organization and for that organization we want to perform some action so it is a clear
1:38:071 hour, 38 minutes, 7 secondshierarchical path that your API endpoint should ideally fall now when we execute this we are getting a response and in
1:38:151 hour, 38 minutes, 15 secondsthe response we have the organization five and the status is archived we have made organization five from status
1:38:241 hour, 38 minutes, 24 secondsactive to status archived as a custom action with post end point right and even though we have used post here we
1:38:321 hour, 38 minutes, 32 secondsstill got the Response Code as 200 that's the reason you should not blindly assume that every post call will have
1:38:401 hour, 38 minutes, 40 secondsthe Response Code of 2011 which is the creator Response Code because there could be also custom actions custom
1:38:481 hour, 38 minutes, 48 secondsactions like these which will return 200 because they did not create any resource they will return 200 for custom API
1:38:561 hour, 38 minutes, 56 secondscalls for custom action based API calls okay now with that we have covered all the API endpoints for the schema for the
1:39:051 hour, 39 minutes, 5 secondsdata model organizations okay now with that we have covered all the API end points for organization this schema now
1:39:141 hour, 39 minutes, 14 secondslet's move on to projects right we will do this one more time uh so that you can internalize all the patterns that we are
1:39:221 hour, 39 minutes, 22 secondsusing while while designing our endpoints all the patterns that we are using while designing the interface of
1:39:291 hour, 39 minutes, 29 secondsour API okay okay so now let's continue designing all the apas for projects
1:39:371 hour, 39 minutes, 37 secondsright projects endpoints so going back to insomnia uh what I've done here I have created a folder called org and I've
1:39:461 hour, 39 minutes, 46 secondsmoved all the organization based endpoints inside the org folder so that it's easier to manage now that we'll be creating
1:39:531 hour, 39 minutes, 53 secondsall the endpoints for projects this part is categorized as organization endpoints now we can minimize this create another
1:40:011 hour, 40 minutes, 1 secondfolder and we'll name this as project and under this let's this let's create
1:40:081 hour, 40 minutes, 8 secondsour first request which will be a post request and this time we'll do this L still faster since I've already
1:40:161 hour, 40 minutes, 16 secondsexplained all the concepts behind it in the previous endpoint creation flows so this time we'll just uh Focus Fus on the
Chapter 14: Project resource endpoints
1:40:231 hour, 40 minutes, 23 secondspatterns but we'll move faster so we have the servers address which is htdp
1:40:301 hour, 40 minutes, 30 secondsLocal Host and the port is 3,000 slash since we are designing now
1:40:381 hour, 40 minutes, 38 secondsthe endpoint for project that's why as our pattern says the plural form of the
1:40:441 hour, 40 minutes, 44 secondsresource in small case which gives us projects okay now this is for the post
1:40:531 hour, 40 minutes, 53 secondsAP call okay now this route is ready now now what should go in the body since post request uh we are creating a new
1:41:021 hour, 41 minutes, 2 secondsproject what should go in the body a Json payload in the Json payload we can basically send name organization ID
1:41:121 hour, 41 minutes, 12 secondsstatus description because the ID created at and updated at are server handle fields we do not uh accept that
1:41:191 hour, 41 minutes, 19 secondsfrom the client payload we are only accepting name organization ID status and description so name will be some
1:41:261 hour, 41 minutes, 26 secondsproject name then organization ID will be some organization ID that is already existing and the status will be let's say planned and the description will be
1:41:351 hour, 41 minutes, 35 secondssome kind of description okay so let's come here and name is let's say project
1:41:431 hour, 41 minutes, 43 secondsone then we have organization id id is some random ID for
1:41:511 hour, 41 minutes, 51 secondsnow let's not worry about that then we have status let's say it is planned and
1:41:591 hour, 41 minutes, 59 secondsin the end we have description the description we can pass some back okay now we have the payload ready now
1:42:081 hour, 42 minutes, 8 secondsanother thing to notice here is any kind of Json payloads whether it is a Json uh any kind of Json data whether it is a
1:42:151 hour, 42 minutes, 15 secondspayload that we send from client to server or it is a response that we receive from server to client it should
1:42:221 hour, 42 minutes, 22 secondsalways follow the fields should always follow camel case right that is a common
1:42:291 hour, 42 minutes, 29 secondsstandard when it comes to Json so that is something you have to keep in mind whether you are accepting payloads or you are giving responses from server
1:42:371 hour, 42 minutes, 37 secondsside always try to stick to Json standards if you are using Json as your calization format uh that way uh clients
1:42:461 hour, 42 minutes, 46 secondsdo not have to do a lot of guess work because it is already established pattern that Json Fields always follow
1:42:531 hour, 42 minutes, 53 secondscamel case okay now let's hit this and we got a status 2011 because a new
1:43:011 hour, 43 minutes, 1 secondproject is created and we got all the um fields that we have passed and the project entity that is created the
1:43:091 hour, 43 minutes, 9 secondstypical create a using post let's go ahead and let's create another request and it will be a let's rename this to
1:43:181 hour, 43 minutes, 18 secondscreate project and we'll name this one to list project okay and this will be as
1:43:271 hour, 43 minutes, 27 secondsusual a get call and we can copy the route of the post call because as I've
1:43:331 hour, 43 minutes, 33 secondsalready mentioned the routes of create a resource and list resource will most of
1:43:401 hour, 43 minutes, 40 secondsthe time look similar and the routes of get a single resource update a single resource and delete a single resource
1:43:481 hour, 43 minutes, 48 secondswill most of the time look similar because of the semantic meaning that comes with them right so we don't have
1:43:551 hour, 43 minutes, 55 secondsto make any other changes here it is a list call and when we send this the server senses all the projects that is
1:44:041 hour, 44 minutes, 4 secondsinside the database okay so in the create one we can create a few more project
1:44:111 hour, 44 minutes, 11 secondstwo project 3 and in the list we can go ahead and we can do different different
1:44:181 hour, 44 minutes, 18 secondsparameters can pass limit as one right if you pass limit is one we only get one
1:44:251 hour, 44 minutes, 25 secondsresponse but when we add page with limit and the page is two here we are getting
1:44:321 hour, 44 minutes, 32 secondsproject three but when we are sending limit one and page two we'll ideally get project two because it is the next
1:44:401 hour, 44 minutes, 40 secondsportion of the data that we are fetching from the server similarly this will also have sorts this will also have filters that we have already discussed in the
1:44:481 hour, 44 minutes, 48 secondsprevious endpoint while we are uh dealing with list organizations endo right we have create projects and we have list projects now another thing I
1:44:571 hour, 44 minutes, 57 secondswant to mention here is when you are designing apis uh for a particular platform right as long as you are inside
1:45:051 hour, 45 minutes, 5 secondsa single project so all the apis inside that project does not matter what the resources are here we have two resources
1:45:141 hour, 45 minutes, 14 secondswe have organization and we have project but across different resources your query parameters and your Json payload
1:45:211 hour, 45 minutes, 21 secondsshould look similar and what I mean by that is let's say in the create organization if you see the body you can
1:45:301 hour, 45 minutes, 30 secondssee the name uh the project has an organization has name and it has description and we are expecting those
1:45:371 hour, 45 minutes, 37 secondsfields from the client now similarly in the create project also we have name and we also have description that we are expecting from the client now the point
1:45:461 hour, 45 minutes, 46 secondsI'm trying to make here is you should always try to be consistent when it comes to the Json payloads so so in the
1:45:541 hour, 45 minutes, 54 secondscreate organization API you made description the key of description like this so in the create project API also
1:46:011 hour, 46 minutes, 1 secondwe have to uh you should keep the key similar you should not like go ahead and
1:46:081 hour, 46 minutes, 8 secondsDSC right this also expresses that this field is associated with the description field but since you already have an API
1:46:171 hour, 46 minutes, 17 secondswhere the Json payload contains a description field from that point on all all the apis that you design should
1:46:241 hour, 46 minutes, 24 secondsfollow a consistent pattern and if it's a description field then you should only uh then you should try to match that you
1:46:331 hour, 46 minutes, 33 secondsshould not try to rename Fields when the context is the same because because
1:46:401 hour, 46 minutes, 40 secondsusually what happens when a front end engineer when some kind of client right they integrate your API they consume one
Chapter 15: API best practices summary
1:46:491 hour, 46 minutes, 49 secondsAPI they integrate one API and from that point on that frontend engineer that uh client they make a lot of assumptions of
1:46:581 hour, 46 minutes, 58 secondshow your API functions they make assumptions that let's say this is a create organization API right from this
1:47:051 hour, 47 minutes, 5 secondspoint on when they want to integrate the project endpoints they will make a lot of assumptions that the since the
1:47:131 hour, 47 minutes, 13 secondsproject also has a name field since the project also has a description field this is what the payload will look like for a project and it did look like that
1:47:211 hour, 47 minutes, 21 secondsbecause that's the way you have designed it but imagine if you made the description field as
1:47:281 hour, 47 minutes, 28 secondsDSC and the client the front end engineer without looking at the docs without looking at the specs of your API
1:47:351 hour, 47 minutes, 35 secondsthey executed the API right with the description field and they get a validation error now of course uh during development these kind of these kinds of
1:47:441 hour, 47 minutes, 44 secondsthings happen and that's totally fine but the point is you should not waste um the people who are integrating your AP
1:47:531 hour, 47 minutes, 53 secondsyou should not waste their time and you should not waste their effort you should not make them do guess work right your
1:48:001 hour, 48 minutesAPI should always follow a consistent pattern whether it comes to routes or whether it comes to payloads whether it comes to responses always follow
1:48:081 hour, 48 minutes, 8 secondsconsistent pattern once you create an API stick to that standard whatever styling that you have followed stick to that not make arbitrary decisions across
1:48:181 hour, 48 minutes, 18 secondsdifferent different resources for different different end points right always be consistent that's one of the most important characteristic of a good
1:48:261 hour, 48 minutes, 26 secondsbackend engineer the consistency of styling when it comes to API design similarly for list for create
1:48:361 hour, 48 minutes, 36 secondsorganization here we followed this pattern where uh the route is organizations the plural form of the resource now for the projects part let's
1:48:451 hour, 48 minutes, 45 secondssay if we had did just project right now the person who is integrating your API
1:48:511 hour, 48 minutes, 51 secondsjudging and assuming from your create organization API they'll they'll assume that the create project API must also
1:49:001 hour, 49 minutesfollow the plural form right because that's what the organizations API followed so if you do not follow the
1:49:071 hour, 49 minutes, 7 secondssame style if you do not be consistent then they'll also get an error at that then they have to figure out they have to read the specs they have to read the
1:49:151 hour, 49 minutes, 15 secondsdocumentation etc etc right which is a lot of drag and that is the reason uh that is the importance of sticking
1:49:221 hour, 49 minutes, 22 secondssticking to a particular style sticking to a global standard now let's move on let's create the rest of the apis we
1:49:311 hour, 49 minutes, 31 secondsalso have a get API let's create the rest of the apis we also have a get
1:49:371 hour, 49 minutes, 37 secondsproject API so what we can do copy this let paste this we have projects and up
1:49:441 hour, 49 minutes, 44 secondsto this point we have to pass the project ID because it is a single project fetching API it is a get API which fetches a single projects that's
1:49:531 hour, 49 minutes, 53 secondswhy in the dynamic parameter you have to pass the ID of the project now let's execute this uh list projects and list
1:50:021 hour, 50 minutes, 2 secondsthis parameters and execute this let's copy some ID and in this let's rename
1:50:091 hour, 50 minutes, 9 secondsthis one to project and let's paste this ID and when we execute this we got the response for a single project right
1:50:181 hour, 50 minutes, 18 secondsideally uh with the Response Code of 200 similarly let's go ahead and create the
1:50:271 hour, 50 minutes, 27 secondsupdate API let's rename this project okay and here also we can let's copy the
1:50:341 hour, 50 minutes, 34 secondsget project and here we can paste it as I've already mentioned the routes of get single resource update single resource
1:50:421 hour, 50 minutes, 42 secondsand delete single resource will always look similar because of the semantic meaning that they represent behind the scenes now this is an update API so will
1:50:521 hour, 50 minutes, 52 secondsdo patch because we are sending partial Fields right and this will re require some kind of body so this what should we
1:51:001 hour, 51 minutesupdate the description let's update the description we are say the description is the existing description is some random value we'll change it so in the
1:51:091 hour, 51 minutes, 9 secondsbody we can send partial Fields so we just need to send the value of the new description field and here we can say
1:51:181 hour, 51 minutes, 18 secondsthat new description okay and when we send this we get a 20 when we send this we got a 200 response because it is a
1:51:261 hour, 51 minutes, 26 secondspatch request and we got the updated entity and as you can see the description is new description yeah that's the typical behavior of patch
1:51:351 hour, 51 minutes, 35 secondssimilarly let's implement the delete request this one inside project new request and let's rename let's rename
1:51:451 hour, 51 minutes, 45 secondsthis to delete project okay and we can just copy this because it is a single
1:51:521 hour, 51 minutes, 52 secondsproject API and we make this method as delete and there will be no body Etc
1:51:591 hour, 51 minutes, 59 secondsright and I can send this and as usual since it is a delete method we got a 204
1:52:071 hour, 52 minutes, 7 secondsno content response and there is nothing in the response because it is a delete request and at last we have a custom
1:52:151 hour, 52 minutes, 15 secondsaction so in case of project we have a requirement that the client the front end can clone a particular project and
1:52:241 hour, 52 minutes, 24 secondswhen they clone it what happens that project all the values of that project gets cloned and a new project with a
1:52:321 hour, 52 minutes, 32 secondsdifferent ID is created in the database with that other operations might also get executed in the server side which we
1:52:391 hour, 52 minutes, 39 secondsdon't know about that is the reason it is a custom action and it is not a create action we could have also done
1:52:461 hour, 52 minutes, 46 secondsthat uh the client would also call the create project API and it could take all the values from the existing project it
1:52:541 hour, 52 minutes, 54 secondscould pass uh all of them in the payload and create a new project with the all the same values it could simulate a
1:53:011 hour, 53 minutes, 1 secondcloning operation but but we don't know what clone means on the server side right if project clone can also mean
1:53:101 hour, 53 minutes, 10 secondsthat we have to take all the tasks that are inside that project and we have to also clone them right and maybe we have
1:53:191 hour, 53 minutes, 19 secondsto send an email to the owner of the project that your project have cloned ET right the server maybe has to perform a
1:53:271 hour, 53 minutes, 27 secondslot of other operations when a project is cloned that is the reason we cannot simulate cloning operation using just a
1:53:341 hour, 53 minutes, 34 secondscreate project API right we have to explicitly create an endo uh with a custom action for cloning
1:53:431 hour, 53 minutes, 43 secondsokay so let's go ahead and do that let's create a new one let's rename this clone
1:53:511 hour, 53 minutes, 51 secondsproject and this will be post call as you already know all the custom actions which do not fall under any crud operations are categorized under post
1:54:001 hour, 54 minutesbecause post is an open-ended method when it comes to rest APS specification so let's copy this one because the route
1:54:091 hour, 54 minutes, 9 secondswill be similar we want to clone this particular project right let's paste this at the end we just write the name of the action this is how we designed a
1:54:181 hour, 54 minutes, 18 secondscustom action based API we have the servers address we have the resource in the plural form
1:54:261 hour, 54 minutes, 26 secondswe have the particular resource that we want to perform the action on and at last the name of the action this is what the structure of the API looks like and
1:54:341 hour, 54 minutes, 34 secondsit does not have any payload uh for this use case but maybe you can take payloads maybe you can take um some fields that
1:54:421 hour, 54 minutes, 42 secondsthe client wants to override for a clone operation okay now when we execute this we get a project not found and 404
1:54:491 hour, 54 minutes, 49 secondsresponse because we already deleted this project so let's go ahead and pick up a new project and replace this ID and then
1:54:571 hour, 54 minutes, 57 secondswe execute this and we got it 20 one response now as I said you cannot assume
1:55:051 hour, 55 minutes, 5 secondsfrom the method that since this the post method it will be a 20 1 response or
1:55:131 hour, 55 minutes, 13 secondssince it is a custom action it cannot return 2011 because depending on what happens on the server side the Response
1:55:201 hour, 55 minutes, 20 secondsCode might change because during in cloning the server creates a new project that's why the server returned a
1:55:281 hour, 55 minutes, 28 secondsresponse which says 2011 which means I created a new resource for you okay we got a 2011
1:55:341 hour, 55 minutes, 34 secondsresponse and the newly created resource and the name is Project to clone and all the fields that are similar to the
1:55:431 hour, 55 minutes, 43 secondsproject 2 entry that we had next this is the custom action based API for projects
1:55:491 hour, 55 minutes, 49 secondsendpoint and with that all end points of project resource are completed hopefully by now you are able to establish all the
1:55:581 hour, 55 minutes, 58 secondspatterns that goes behind designing all these apis and if you were to design all the apis for task so you would follow
1:56:071 hour, 56 minutes, 7 secondsthe same kind of pattern right you'll have a list API you'll have a get single task API you'll have delete update and you'll have some kind of Uh custom
1:56:151 hour, 56 minutes, 15 secondsaction right the patterns are same does not matter how many resources do you have the patterns still remain the same
1:56:231 hour, 56 minutes, 23 secondswith these patterns you can go out and design as many apis as you want right the basics are the same the foundation
1:56:301 hour, 56 minutes, 30 secondsis still the same now with that out of the way there are a couple of things that you have to keep in mind while you
1:56:371 hour, 56 minutes, 37 secondsare creating your apas to provide a good experience to whoever is integrating your apas and whoever is maintaining
1:56:451 hour, 56 minutes, 45 secondsyour apas always try to provide an interactive documentation for your apas uh for for example start integrating
1:56:541 hour, 56 minutes, 54 secondsSwagger tools like Swagger API which provide uh an interactive playground for trying out your apas right start
1:57:031 hour, 57 minutes, 3 secondsplanning that from your initial planning so that even so that you can use it to test your apas and whoever is
1:57:101 hour, 57 minutes, 10 secondsintegrating your apas they can use it as a form of documentation and as a form of testing right that's the first thing
1:57:171 hour, 57 minutes, 17 secondsthis is very important and one of the most important things that sets part as a backend engineer how consistently and
1:57:251 hour, 57 minutes, 25 secondshow frequently you uh create maintain and update your open API or Swagger
1:57:321 hour, 57 minutes, 32 secondsdocumentation second thing is make your apis intuitive and consistent which I've already mentioned all your routes all
1:57:421 hour, 57 minutes, 42 secondsthe patterns when it comes to your Dynamic parameters when you or custom actions or Json payloads all of them
1:57:481 hour, 57 minutes, 48 secondsshould follow a single pattern so if your following the global pattern the global standards of rest API then that's
1:57:561 hour, 57 minutes, 56 secondsgreat right but even if you're not following that for some reason for some random reason that I cannot understand
1:58:041 hour, 58 minutes, 4 secondseven if you cannot follow it but follow something right and stick to it do not
1:58:111 hour, 58 minutes, 11 secondschange your styling do not change your patterns of your API in different different end points across different
1:58:171 hour, 58 minutes, 17 secondsdifferent resources right that is a huge pain point for or whoever is trying to integrate your apis keep the behavior
1:58:261 hour, 58 minutes, 26 secondskeep the data format keep the naming everything consistent and intuitive third provide CN defaults and by this I
1:58:331 hour, 58 minutes, 33 secondsmean uh as we saw in the pag generation API right even if the client does not pass a default page the server sets the
1:58:411 hour, 58 minutes, 41 secondsdefault page as one if the client does not pass a limit parameter the default limit is 10 or 20 if the client does not
1:58:501 hour, 58 minutes, 50 secondspart pass a sort field the default field is created at if the sort order is not passed the default sort order is
1:58:581 hour, 58 minutes, 58 secondsdescending similarly for post calls let's say there is a post operation in that case only require the amount of
1:59:071 hour, 59 minutes, 7 secondsinformation that you absolutely need to create that entity otherwise provide some same defaults so even if it's a uh
1:59:161 hour, 59 minutes, 16 secondspost call there are some fields for example in our earlier create organization API there is a field for
1:59:231 hour, 59 minutes, 23 secondsstatus if you see here the organization has a field for status which can have active or archived but judging from the
1:59:321 hour, 59 minutes, 32 secondsbusiness logic judging from common sense right you can assume that when an organization is created by default it
1:59:411 hour, 59 minutes, 41 secondsshould be in active state right so from the client if the client does not pass the status field the server should by
1:59:491 hour, 59 minutes, 49 secondsdefault set the status as active because it is a same default that part you can assume and it is a safe assumption so
1:59:581 hour, 59 minutes, 58 secondsfor feels like status you can take some status entry which makes most sense for
2:00:062 hours, 6 secondsyour use case and provide that as a same default so that for creating an organization even if the client just
2:00:132 hours, 13 secondspasses name and a description and since the description is optional here even if the client just passes a name this
2:00:212 hours, 21 secondsorganization is is successfully created with status active because on the server side you have provided same defaults that's what we mean by same defaults
2:00:302 hours, 30 secondsboth in get a calls in post a calls similarly always avoid abbreviations uh
2:00:362 hours, 36 secondslike DEC for description etc etc right because the amount of information you
2:00:432 hours, 43 secondshave while creating apis while creating the interface for your apas is not the same amount of information that the people will have who are integrating
2:00:512 hours, 51 secondsyour apis right so you cannot assume that if you provided some kind of abbreviation or some kind of short form
2:01:002 hours, 1 minuteof a field the people will be able to understand that and will be able to provide a appropriate entry for that
2:01:092 hours, 1 minute, 9 secondsfield and that is the reason keep your peels whether it is payloads or whether it is query parameters keep them
2:01:172 hours, 1 minute, 17 secondsintuitive keep them readable and do not use use abbreviations and stuff right now these are just a couple of things
2:01:262 hours, 1 minute, 26 secondsthat you have to keep in mind while designing your API interfaces and that is pretty much all that I have about API
2:01:332 hours, 1 minute, 33 secondsdesigning uh hopefully it will help you uh make decisions make good decisions make decisions faster and stick to a
2:01:422 hours, 1 minute, 42 secondsparticular standards so that it is easier for people who are maintaining your apis and it is easier for people who are integrating and consuming your
2:01:492 hours, 1 minute, 49 secondsapis in the future as a backend engineer that's your responsibility to provide delightful to provide intuitive apis and
2:01:592 hours, 1 minute, 59 secondsalways remember that an API a rest API at least is designed in the initial form
2:02:052 hours, 2 minutes, 5 secondsit is not coded or it is not programmed right away at the first at the first phase of the API creation it is
2:02:142 hours, 2 minutes, 14 secondsdesigned you have to make a lot of decisions to design your apis you cannot right away jump into programming that is
2:02:212 hours, 2 minutes, 21 secondsthe reason if you start uh with an open API playground like Swagger or some kind of um API clients like insomnia or
2:02:302 hours, 2 minutes, 30 secondsPostman to design the interface for your apis it will provide you more insights into how your clients or how the
2:02:382 hours, 2 minutes, 38 secondsconsumers of your apis are going to use it and that will make you think and that will make you make your apis in a much
2:02:462 hours, 2 minutes, 46 secondsbetter way in a much more intuitive way and that is the reason before getting into the coding part the programming of the
2:02:542 hours, 2 minutes, 54 secondsAPI part regardless of the programming language that you're using whether it is go whether it is notes or any other language you should dedicate a separate
2:03:032 hours, 3 minutes, 3 secondssession a separate session for just designing your interface the designing the interface for your apis without
2:03:102 hours, 3 minutes, 10 secondsthinking about programming languages that's the reason in this video we did not uh talk about programming languages or language specific or framework
2:03:182 hours, 3 minutes, 18 secondsspecific implementation at all right we only focused on designing the interface for our apis with this we'll end this
2:03:262 hours, 3 minutes, 26 secondsvideo and ideally and hopefully you should be able to create delightful and intuitive apas from now on

Sync to video time
```
