# Video 06 — What is Routing in Backend? How Requests Find Their Way Home

- Creator: Sriniously.
- Playlist entry/source label: 6 / 6 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 24:04 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `a5d2e5a7-7eae-4661-93de-bd9a7b8dea64`), including its chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: Introduction to Routing
0:000 secondsnext we have is routing in the previous video we talked about different HTTP methods and how they are important in
0:077 secondsthe HTTP semantic so in a way all these HTTP methods they describe your intent which we already talked about and you
0:1414 secondscan say these HTTP methods they express the what of a request your intent your action what do
0:2323 secondsyou want to do on that particular resource or what do you want to tell your server that your intention is whether you want to fetch some data or
0:3232 secondsadd some data or update some data or delete some data and the role of routing is it expresses the where of a request
0:4040 secondswhere do you want to send your intention where or which resource you want to perform your action or your intent on
0:4848 secondsyou need to tell the server where do you want to go for example you have a request and the method is get right your
0:5656 secondsintention is fetching or getting some data from the server and your route path or the URL path is
1:051 minute, 5 secondsslash users and the server sends you an array of
1:121 minute, 12 secondsusers okay so what you're saying is I want to fetch some data you want to fetch some data your action is fetching
1:211 minute, 21 secondsand from where or what kind of data right this is the resource this is the route whatever you want to call it and
1:311 minute, 31 secondsthe combination of these two your intention your action and your route the URL parameters the address the server
1:411 minute, 41 secondstakes this and this and Maps it to a particular Handler or a set of instructions and it performs all the
1:471 minute, 47 secondsbusiness Logic the database operations and whatever is needed and returns you the data and to summarize it you can say
1:551 minute, 55 secondsthat routing is basically mapping URL parameters to a server side logic and and that's all there is to it and here
Chapter 2: Demonstrating Static Routes
2:022 minutes, 2 secondswe have our familiar BB Suite interface and we have a react app which we will use to demonstrate some of these routing
2:102 minutes, 10 secondsConcepts so I'll just go ahead and fire some apis and then we can jump in and do some analysis so the first request was a
2:172 minutes, 17 secondsget request and if you look at the request and response this part we are already familiar with this is the HTTP
2:252 minutes, 25 secondsmethod this is our intent or the action we want to perform which is get or patching now the this part this is what
2:352 minutes, 35 secondswe call the route right the address of our request where do you want to go in the server which is in this case / API
2:442 minutes, 44 secondsSL books books is called a resource and we'll learn more about resource when we study about rest API concepts for now we
2:512 minutes, 51 secondscan just assume this is a route right and this is a route so this is our action this is the address you want to go to in the server and when we send
3:003 minutesthis request and the request goes through the server responds with this data right whatever the responses it does not matter and for the sake of this
3:093 minutes, 9 secondsdemo we are just sending some fillers but typically this is what happens you send a request the server does some kind of authentication if it's there then it
3:163 minutes, 16 secondssends the data and then in the next request which is a post request here the intention is post the HTTP method is
3:243 minutes, 24 secondspost the route is still the same/ API SL books the request goes through it creates another book or whatever the
3:333 minutes, 33 secondsresources and it returns all the resources again in the response right so if you notice here in the previous
3:403 minutes, 40 secondsrequest and in this request this route part is the same so what happened is in the previous request the request was a
3:463 minutes, 46 secondsget method and the route was SL API SL books and in this request it's a post
3:553 minutes, 55 secondsmethod right and the route is still the same/ API Das books so what happens in the server is these two things the
4:034 minutes, 3 secondsmethod and the route these two things are kind of a key which map to a particular Handler in the server right
4:114 minutes, 11 secondsthe server first checks what the method is then it checks the route and it concatenates these two and forms a
4:184 minutes, 18 secondsunique routing logic right this is a unique path and this is another unique path these two will never Clash right
4:254 minutes, 25 secondsthese methods they differentiate between the two routes and now that we know what what basic routing is we can jump into different types of routing right and the
Chapter 3: Understanding Dynamic Routes
4:354 minutes, 35 secondsfirst two examples that we discussed the/ API SL books for get and post these kind of routing or routes are called
4:434 minutes, 43 secondsStatic routes right and why are they call static routes for obvious reasons because they don't have any variable parameters inside the route and what do
4:514 minutes, 51 secondsI mean by variable for example this part SL aa/ books this will stay consistent this is a constant right we don't have
4:594 minutes, 59 secondsto think about a dynamic parameter inside this route this is constant we are always going to use this string /
5:065 minutes, 6 secondsAPI / books whenever we make the request nothing changes in that and it is always going to return this kind of response
5:145 minutes, 14 secondsthat's why it's called a static route it's a constant or it's a particular string which never changes and it always returns the same kind of data so in that
5:235 minutes, 23 secondscase what is a dynamic route so let's fire these two requests now
5:305 minutes, 30 secondsand if we look at the first one so here if you see the method is get and the route is/ API SL users sl12 3 and in
5:385 minutes, 38 secondsthis case this is supposed to express the ID of the user the application of this API endpoint is we can fetch details of a one particular user using
5:475 minutes, 47 secondsthe ID of the user inside the route parameter and when we make this request the server can extract this particular
5:555 minutes, 55 secondsID from the route path and it can do whatever operation it wants to do like fetching the user from the database and returning the details of the user in
6:036 minutes, 3 secondsthis case we just the server is just fetching the user ID and returning it in the response to express that it got the user ID from the route since in this
6:116 minutes, 11 secondsvideo we are not going to get too much into the code and we just want to understand the concepts behind it but just to give you an idea this is what
6:196 minutes, 19 secondsthe the route matching part in the server looks like the server is basically saying let's say the Handler is called route or let's say it's
6:276 minutes, 27 secondscalled R right R do get and in the matching part it is
6:356 minutes, 35 secondssaying it's a string slash API SL
6:426 minutes, 42 secondsusers slash colon ID this part matches the method in the
6:526 minutes, 52 secondsserver and this part this part matches the route so the server is saying if any request with the method get
7:007 minutesand with the route slash API SL users and in the next part any kind of string
7:077 minutes, 7 secondsright this Fallen ID it basically means any kind of string that comes in this format routed to this Handler whatever
7:147 minutes, 14 secondsHandler is waiting to respond to that kind of route right so the thing to remember is uh this convention you'll find in any kind of servers it does not
7:227 minutes, 22 secondsmatter it's Java or python or nodejs or goang rust it does not matter this just
7:307 minutes, 30 secondsa convention find this is what I've seen the industrywide practices mostly colon which says it's a dynamic parameter that the user is going to send in place of ID
7:387 minutes, 38 secondsthe use of this is when the request comes in our case request was / API SL users and /1 23 the request got routed
7:487 minutes, 48 secondsto this part it matched with the get right we we were sending a get request and in the next part it matched the
7:557 minutes, 55 secondsfirst / API then the next one/ users and it's a string right it looks like a number but in route parameters or in
8:048 minutes, 4 secondsroute paths whatever uh number special characters everything is converted into a string so this thing this gets
8:118 minutes, 11 secondsinserted into this slot this Dynamic parameter slot which we are calling as ID if you read it it's clearly readable
Chapter 4: Query Parameters
8:198 minutes, 19 secondsright you can read it like you're saying patch me some data because it's get and where is that data that is in/ API SL
8:298 minutes, 29 secondsuser and whose data that is it is with of the user with ID 1 2 3 right it's clearly readable that's the whole idea of rest
8:388 minutes, 38 secondsapis because it it it provides a human readable construct to routing this is called a dynamic route and the
8:458 minutes, 45 secondsterminology that we use is this part is called a route parameter or path parameter that is something to remember we have like two different types of
8:538 minutes, 53 secondsparameters that's a little confusing one is these kinds of parameters these kinds of dynamic parameters are called path
9:009 minutesparameters because they go right after the forward slash right it is part of the route that's why they are called path parameters or route parameters and
9:099 minutes, 9 secondsthe next one we have query param so for this we can just type out something let's
9:149 minutes, 14 secondssay some value and let's hit this
9:209 minutes, 20 secondsAPI and we if we look into this API this is what it looks like this is the method
9:279 minutes, 27 secondsand this is the route right this whole part is the route basically the route is/ API SL
9:379 minutes, 37 secondssearch question mark query equals to sum plus
9:469 minutes, 46 secondsvalue and now I realize this is more readable here than here but anyway we'll make do so this part we understand right
9:559 minutes, 55 secondsthis is the route / API SL search this is the address that we want to go into the this is the part that server uses to
10:0410 minutes, 4 secondsmatch including the method and this route this is the part the server uses to match it to some Handler and it
10:1110 minutes, 11 secondsperforms the logic and returns some data which is not important the thing to focus here is the query part here the
10:1810 minutes, 18 secondsquestion mark and the key and the value this is called query parameter that's the terminology and next is the
10:2510 minutes, 25 secondsapplication why do we use it because in post requests or in put requests we have
10:3210 minutes, 32 secondsthe body of the request right we get to use the body and we can use the body to send some kind of data send parameters
10:4010 minutes, 40 secondsthat we want to attach into the request we have some kind of container to send some user defined values into the server
10:4710 minutes, 47 secondsbut in case of get request in rest API get requests don't have a body you want to send some value in the get request so
10:5510 minutes, 55 secondslet's say you can say that we can send those values in the path parameters right but path parameters serve a
11:0411 minutes, 4 secondsparticular purpose right they serve as a semantic expression right in the previous request that we saw we were
11:1011 minutes, 10 secondssaying SL API SL users SL1 23 and the semantic meaning here is we want to
11:1811 minutes, 18 secondsfetch the details of a user whose ID is 1 2 that is the semantic expression in the path parameter but if we want to say
11:2511 minutes, 25 secondswe want to call this API which is/ API / search and we want to say the search value is some random value uh that the
11:3211 minutes, 32 secondsuser has typed into the input box how do you want to send it let's suppose we want to send it in the path parameter what will it look like SL API SL search
11:4111 minutes, 41 secondsand Slash the value in this case it will be some value some value technically technically
11:5111 minutes, 51 secondsit's possible you can do this but it's it's very hard to maintain and it it it defeats the whole purpose of rest API right providing semantic Expressions to
12:0012 minutesAP end points it defeats the whole purpose that's why we have this concept called query parameters in query
12:0712 minutes, 7 secondsparameters we can send a set of key value pairs in a request typically we use it with get request because we don't
12:1412 minutes, 14 secondshave a body to send data in so in get request we get these thing called query parameters which are key value pairs
12:2212 minutes, 22 secondsthat we can send to the server to let to send some kind of metadata about the request for example let's say it's a
12:3112 minutes, 31 secondsrequest about fetching paginated data you want to petch a list of books which are paginated we have not gotten into
12:3912 minutes, 39 secondspagination yet but I'm pretty sure you must have encountered it at some point they basically look like this so let's
Chapter 5: Nested Routing
12:4612 minutes, 46 secondssay it's a endpoint which fetches a list of books in paged format so it looks
12:5312 minutes, 53 secondssomething like this SL API SL books and when you hit it the server returns an
13:0113 minutes, 1 secondobject or a Json and inside data you have whatever the a list of an array of
13:1013 minutes, 10 secondsbooks and it returns some a set of metadata about the response right and it
13:1713 minutes, 17 secondslooks something like this like total current
13:2313 minutes, 23 secondspage and total Pages things like this it depends on the implementation but something like this
13:3113 minutes, 31 secondsso the purpose of this is and you also have a limit here purpose of this is the
13:3813 minutes, 38 secondsserver will paginate the data the response and it will send a chunk of data let's say the limit is 20 there's
13:4513 minutes, 45 secondssome kind of default limit so what the server will do is it will send 20 books from the start and it will let you know
13:5313 minutes, 53 secondshow many books are there in total let's say 100 books and what is the current page which is the page one and what are the total pages and if you divide 100 by
14:0114 minutes, 1 second20 it will be like five pages right these are all the kinds of values you'll receive from the server and the client can use these parameters use this
14:1014 minutes, 10 secondsresponse metadata to make the subsequent requests accordingly according to the client's needs how how can it fetch the
14:1714 minutes, 17 secondsnext page in the next page it can do/ API SL books and in the query parameter
14:2414 minutes, 24 secondsit can do page equals to two right because by default the server send the page one we did not have to send any
14:3214 minutes, 32 secondsrequest any query parameter for the value of page or limit but in the second request we want do we want to tell the server that we want the response for
14:4014 minutes, 40 secondspage two so in a get request we can send that information using query parameters this is one application usually API send different kinds of parameters in the
14:4714 minutes, 47 secondsquery for example you want to filter by some user defin parameter you want to sort it what is the order you want to sort in whether it is ascending or
14:5614 minutes, 56 secondsdescending all these kinds of information will go inside query parameters in in the form of key value so that is basically the uses and the
15:0515 minutes, 5 secondsdefinition of quy parameters and this is what the API typically looks like next we have is nested route this is not
Chapter 6: Versioning and Deprecation
15:1215 minutes, 12 secondsreally a type of routing it's just a practice that you will see everywhere because in rest apis for a semantic
15:2015 minutes, 20 secondsexpression we often have to resort to nesting right nesting different types of resources and the nested route is typically the result of that and if we
15:2915 minutes, 29 secondshit this API and want to see what it looks like this is what the request and response looks like so what it says is
15:3615 minutes, 36 secondsis is the get request and this is the route uh we can say this is the static part of the route and this is one Dynamic route parameter or path
15:4515 minutes, 45 secondsparameter and this is the second Dynamic path parameter and the application of this is and why do we do this because
15:5315 minutes, 53 secondsagain to express the semantic meaning so what we are saying here is we want to do a get operation on
16:0116 minutes, 1 secondthis route right let's say/ API / users with the user whose ID is 1 2 3
16:1016 minutes, 10 secondsyou want to fetch the details of this user so semantically the first part expresses that we are fetching
16:1716 minutes, 17 secondsinformation or data which is related to this user and the second part says we are again fetching the posts of that
16:2416 minutes, 24 secondsuser and to go one level deep again you are fetching a a particular post which is the post with ID 456 we can stop at
16:3316 minutes, 33 secondsdifferent phases here okay let's see so the first part the static part is/ API SL users this is a static part and this
16:4216 minutes, 42 secondsin itself is one route which we saw earlier it it it returns a result right
16:4816 minutes, 48 secondsif you do/ API SL users it will return list of all users because that's the Handler of that match is doing right if
16:5716 minutes, 57 secondswe go one level deep again/ API SL users SL1 23 and this is a unique route in
17:0617 minutes, 6 secondsitself because we added a dynamic parameter and in the server s side it will see the get method and it will match with a different Handler right and
17:1417 minutes, 14 secondsthat Handler will return the information of this user whose ID is 1 12 3 so this
17:2117 minutes, 21 secondsis one level of nesting we can go further which is/ API SL users SL SL1 23
17:3017 minutes, 30 secondsand/ posts and now at this point what the Ser will seees it's a get method and we are
17:3817 minutes, 38 secondsit will match with a Handler which returns all posts of a particular user
17:4517 minutes, 45 secondsbecause we stopped here right and this expresses a different meaning altogether we are fetching the posts of
17:5417 minutes, 54 secondsa user with ID 1 2 3 all the users posts right and and in this demo what we are
18:0018 minutesdoing is SL API SL users SL1 23 SL posts
18:0918 minutes, 9 secondsSL 456 and what this is saying we want to
18:1518 minutes, 15 secondsfetch data of user with ID 1 123 what do we want to fetch we want to fetch the posts and not all post we want
18:2418 minutes, 24 secondsto fetch a particular post with the ID 456 so for obvious reasons this is called a nested route right because we
18:3218 minutes, 32 secondsNest different types of information in different levels to express different semantic meanings and it results in
18:4118 minutes, 41 secondsdifferent kinds of responses all right that's all there is to it in nested routing it's pretty convenient and you will see it getting used pretty much
18:5018 minutes, 50 secondseverywhere if the API is even has a medium level of complexity next up we have an interesting concept called route versioning and deprecation so let's just
Chapter 7: Catch-All Route
18:5918 minutes, 59 secondsfire these two apis and we'll jump into the concept of that okay so if you look into
19:0719 minutes, 7 secondsthis so this looks pretty much like our earlier request except it has this
19:1319 minutes, 13 secondskeyword which is V1 it it says API slv1 SL products and if you look at the
19:2119 minutes, 21 secondssecond request it says V2 right so this is called route versioning it is a very
19:2919 minutes, 29 secondscommon practice in API endpoints uh servers which has a rest API uh
19:3519 minutes, 35 secondsinterface and the the use of this is if we look at these two requests and responses for that we'll understand why
19:4419 minutes, 44 secondsdo we use versioning in servers right in API endpoints if you look at the response of this we are saying / API
19:5319 minutes, 53 secondsslv1 products and this is what the response looks like it has field data and and it has an array and each array
20:0120 minutes, 1 secondhas an object Json with ID name price ID name price right and in the second
20:0920 minutes, 9 secondsrequest which is the V2 request we have again data and we have ID title price
20:1520 minutes, 15 secondsright in the first one we had ID name price in the second one we have ID title price and now it is a pretty trivial
20:2320 minutes, 23 secondsexample usually the use of versioning is let's say you have an API endpoint and you are returning data in a particular
20:2920 minutes, 29 secondsformat right and later on new requirements came in let's say you were earlier serving a web app and future in
20:3720 minutes, 37 secondsthe future you are serving a react native app right an Android app or a flutter app for that entity or that device you had to change the response of
20:4420 minutes, 44 secondsyour data so your first option is changing the whole route right changing the whole route matching part so let's
20:5120 minutes, 51 secondssay you can say/ API SL new products right or what you can do is you can add that to your versioning you can say in
21:0021 minutesthe version one of our API we were serving responses in this format and new requirements came in and in version two we are serving in this format one thing
21:0921 minutes, 9 secondsit expresses your intention very clearly you have the version one of response your version one of response and you have version 2f response the second part
21:1821 minutes, 18 secondsis you did not have to change your whole route you did not have to do/ API SL new products using this versioning concept
21:2721 minutes, 27 secondsyou can even eventually deprecate V1 you can let's say uh send a notice to your front end Engineers that after the V2 is
21:3521 minutes, 35 secondsreleased V1 is deprecated so in the next release all the engineers can eventually migrate to V2 so they have this window a
21:4521 minutes, 45 secondsparticular window where they have the opportunity to migrate the request endpoints to the V2 format and
21:5321 minutes, 53 secondseventually you will completely get rid of V1 and you'll make the V2 to V1 right so you have a very stable and complete
22:0122 minutes, 1 secondworkflow to add new structure to your API endpoints add breaking changes to your API endpoints using this workflow
22:0922 minutes, 9 secondsand your engineers your client have window where they have the opportunity to migrate into the new structure that's
22:1622 minutes, 16 secondsthe use of route versioning and deprecation in the end we have something called catch all route so if we hit
Chapter 8: Conclusion
22:2622 minutes, 26 secondsthis and if we look at the request and in response so we what we are doing here is
22:3322 minutes, 33 secondswe are sending requests to a route which the server does not serve for right we are doing SL a/ V3 SL products at this
22:4222 minutes, 42 secondspoint the server does not serve responses for this route right it does not have an Handler it does not cater to requests coming into this endpoint so
22:5122 minutes, 51 secondstypically what the server will do is in the end after serving all the different routes and all the methods uh associated
22:5822 minutes, 58 secondswith those route in the end it will do is slash star whatever request after going through all the previous route matching
23:0723 minutes, 7 secondsalgorithms whatever request reaches here this part it will be mapped to a Handler and that Handler will send a
23:1523 minutes, 15 secondsuserfriendly message that this route which you are requesting this route does not exist right this route are not found
23:2323 minutes, 23 secondsso instead of just sending a null response which is the default Behavior if you don't do a catch all handling we
23:3123 minutes, 31 secondsare just sending a userfriendly message to let the client know that we don't cater to this endpoint that's all catch all route is about and with that we have
23:3923 minutes, 39 secondscovered pretty much all the concepts that one needs to know before diving deep into different kinds of routing and
23:4723 minutes, 47 secondsall the components of routing like query parameters path parameters and all the nested Dynamic parameters and that's all
23:5523 minutes, 55 secondspretty much you need to know to get into a backend code base and and understand the routing parts and make changes to it
24:0124 minutes, 1 secondand add new things

Sync to video time
```
