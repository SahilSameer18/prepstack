# Video 29 (source 28) — OpenAPI: The universal contract between clients and servers

- Creator: Sriniously.
- Playlist entry/source label: 29 / 28 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 43:55 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `371b5b0d-f251-4274-9602-24ba743ac006`), including 12 chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: The knowledge that lives in three places
0:000 secondsIf we go back and take a look at the task project that we built in our real-time video, and we look at the route table, there are like six routes and there is a handler. What does it do?
0:1010 secondsIt takes a JSON body with three fields, task ID, to, and actor.
0:1515 secondsAnd depending on what actually happened downstream, either in the service layer or the repository layer or somewhere, we respond with different status codes.
0:2424 secondsIf it was successful, then we send something like 200, or if it was a validation error or some kind of client error, 400 or 404.
0:3333 secondsOr if something happened on our server side, some kind of bug, then it'll be 500 or 502. Okay? So depending on the result of us running the code, there can be various status codes.
0:4545 secondsAnd our front-end, the React front-end that we built, it knows all this.
0:5050 secondsIt knows that the endpoint that it has to call is /api/move, and it knows that in the body it has to pass all these three fields.
0:5858 secondsAnd it also knows that if the server returned 404, it means, that task does not exist, all these things.
1:051 minute, 5 secondsbut where does this knowledge actually live? All in all, three places. First, in our back-end handler.
1:111 minute, 11 secondsWhy? Because it is the actual code that reads the body, so it of course has the knowledge. Then second, it lives in the front-end, our React front-end or our
1:211 minute, 21 secondsJavaScript front-end's fetch call or Axios call, whatever library that you're using, because that is the calling point. The back-end is the handling point.
1:291 minute, 29 secondsAnd last, if the engineer who wrote this API or the engineer who integrated this
1:351 minute, 35 secondsAPI, they maintain some kind of document mentioning what are the specs of this API, what are the requirements, what are the expectations of this API, then it can also live in that document.
1:451 minute, 45 secondsSo three different copies of the same knowledge living in three different places. and the problem that happens here is, the syncing of all these three
1:541 minute, 54 secondsdifferent truths. For example, let's say one of your colleagues, they rename the field. In the body we have three fields. There is a field called to, and someone renames that to column.
2:042 minutes, 4 secondsWhy? Because, it is more intuitive to read and it is more technical, for whatever reason. Then they go ahead and they update the back-end handler.
2:112 minutes, 11 secondsThen, they also have to update the front-end.
2:142 minutes, 14 secondsWhy? Because otherwise the back-end is going to throw error if the field names do not match and the back-end is doing some kind of validation.
2:212 minutes, 21 secondsBut since the document does not enforce any kind of behavior, it is just for, knowledge purpose or documentation purpose, they forgot to update the document which had the specification for the API.
2:342 minutes, 34 secondsThen after, let's say, few days or a few weeks or a few months, a couple of sprints, a new engineer who is not aware of all this API specification or
2:442 minutes, 44 secondsnever interacted with this particular endpoint, they want to integrate the same API in some other page in our front-end.
2:522 minutes, 52 secondsSo what they do, they find this document which mentions the specification of the API, they refer to that. They do not refer to the source of truth, which is the back-end handler.
3:003 minutesThey refer to the document which says it is the source of truth, and they implement the API as per that. Which means instead of passing the field column, they pass as to, since that is what it is recorded in the document.
3:133 minutes, 13 secondsAnd as a result, they get a validation error from our back-end.
3:173 minutes, 17 secondsThat is the issue. That is the problem of having different sources of truths for our API endpoints.
Chapter 2: A signature for the remote call
3:253 minutes, 25 secondsAnd one thing you'll notice here is, this particular problem only arises when we are talking in the context of a different network hop, which is not within the boundary of our back-end.
3:353 minutes, 35 secondsWhy? For example, this particular problem of forgetting to rename a field or changing the contract of an endpoint or a function, this does not happen as long as we are within the boundary of our code base, within our back-end itself.
3:503 minutes, 50 secondsSo we have this particular function, in our back-end, let's say in Go, and it has a signature which says what are the fields that it is expecting as arguments, and what is going to be the return value.
4:004 minutesAnd as for that, we use that function in various places inside our back-end.
4:044 minutes, 4 secondsIn that scenario, after a few days or few weeks, if someone changes the signature of the function itself, then all the calling places where that function is being used,
4:144 minutes, 14 secondsthey will get an immediate error w-when they're compiling the program if they are passing, let's say, a struct whose field name got changed in our, function that is
4:244 minutes, 24 secondsbeing called. Similarly, if they change the type from string to integer, then also in all the places where we are calling that function, we'll get an error during
4:344 minutes, 34 secondscompile time, not during runtime, which means during development only we will realize that this is breaking, and we'll be able to fix that.
4:414 minutes, 41 secondsBut if you look at the context of a remote call, which is crossing the network
4:474 minutes, 47 secondsboundary, in this case, the HTTP protocol boundary, that does not have this kind of protection. Why? Because there is no signature.
4:544 minutes, 54 secondsSo the only way to find any issues like this, whether a field getting renamed or the data type being changed, all this can only be found during runtime.
5:045 minutes, 4 secondsWe cannot find it during compile time.
5:065 minutes, 6 secondsUnless, of course, we do all the things that we are going to discuss in this video, then there is a way to prevent that during development time.
5:135 minutes, 13 secondsThat is the idea that we are going to discuss in this complete video, which is giving the remote call also a signature.
5:205 minutes, 20 secondsThe same kind of protection that we have in a local territory inside our boundary
5:255 minutes, 25 secondsof a particular code base, we want to give the similar kind of protection across the network boundary also. So we want to freeze the signature.
5:345 minutes, 34 secondsWe want to document what are the routes that are available, what are the query parameters that a particular endpoint is expecting, what are the path parameters,
5:425 minutes, 42 secondswhat are the request body fields that our backend is expecting, down to the level of what are the data types of each field in the request body that our backend is
5:525 minutes, 52 secondsexpecting. Similarly, we'll also document what are the various kinds of responses that we can expect after calling a particular endpoint.
6:006 minutesThen the idea is to, once we document all these things in a centralized document, and it is not going to be text document or a markdown document, this is going to be
6:096 minutes, 9 secondsa, more programmatic document, which lets us enforce our contract across the network boundary. And this particular, specification is called OpenAPI.
6:196 minutes, 19 secondsSo an OpenAPI description is, just file. It can be in JSON format or in YAML format. It supports both equally.
6:286 minutes, 28 secondsAnd what does it do? It describes all our API endpoints as a list, and for
6:336 minutes, 33 secondseach endpoint, it describes every single property of that endpoint, the inputs, the outputs, and the behavior.
6:406 minutes, 40 secondsSo as usual, to get a little bit of context and a little bit of history before we start, in 2010, there was a startup with the name Wordnik, and they had an API, and they had around six engineers.
6:536 minutes, 53 secondsAnd their customers, they wanted their client SDKs, their client libraries in various languages, in Python, in PHP, in JavaScript.
7:017 minutes, 1 secondAnd for each language, they also wanted the documentation for that. And that is where the origin of OpenAPI specification came from.
7:097 minutes, 9 secondsthis is Tony Tam, the person who started this whole specification, and here he's explaining why he did it, what was his motivation?
7:167 minutes, 16 secondsTo summarize it in one sentence, his point was, we often code faster than we can document. That is the whole, motivation of coming up with this specification.
Chapter 3: One file, and the programs that read it
7:267 minutes, 26 secondsSo the initial idea is, the server should be able to describe itself in a JSON file, and then we will have various programs, various pieces of software that will read this file for various purposes.
7:387 minutes, 38 secondsLet's say there is going to be a first program which will read this file, and it will render the documentation in a, user-friendly manner with a, very intuitive, beautiful, and useful UI.
7:507 minutes, 50 secondsThen we'll also have program which will take the same documentation, the same JSON file, and it should be able to generate various client libraries.
7:587 minutes, 58 secondsFor example, in PHP, in Python, in JavaScript, in Go, Rust, whatever language. Why? Because the specification, the JSON file itself, it is just a description of our backend itself.
8:108 minutes, 10 secondsIt does not enforce any kind of language.
8:128 minutes, 12 secondsOnce you have the description, you can implement the client libraries in whatever language that you want based on the primitives of that language.
8:208 minutes, 20 secondsThe only thing that you need is a promise that this description, this file that you have, this is true about your backend.
8:288 minutes, 28 secondsAnd the reason this document is not text-based and it is, a format-based, for example, JSON or YAML, it's so that any client or any piece of software can easily
8:378 minutes, 37 secondsparse it, can understand it, can, perform various operations on it, can do search, can do formatting, whatever it wants.
8:448 minutes, 44 secondsIf we do plain text formatting, it is going to be very difficult to have all those convenient programmatic access on that document or the file.
8:538 minutes, 53 secondsSo what are the pros? What are the advantages of having this OpenAPI specification or OpenAPI file? First, it can render the documentation.
9:039 minutes, 3 secondsNow, depending on what documentation library that you're using, it can be just a read-only documentation, so that any engineer who wants to integrate that
9:129 minutes, 12 secondsparticular API, they can get a heads-up on how that particular API behaves, and they can integrate it in their language based on that documentation.
9:219 minutes, 21 secondsOr it can also be interactive, which most tools are.
9:249 minutes, 24 secondsFor example, Swagger, we have Scalar, and countless tools in the market, which give you this interactive UI where not only you see the documentation of your APIs, you can also interact with it.
9:369 minutes, 36 secondsYou can pass a sample request body, you can add your token there, and you can actually do the API call and check the response.
9:439 minutes, 43 secondsNumber two, you can also generate client libraries that call that particular API
9:499 minutes, 49 secondsbased on the descriptions provided by this specification, so that you don't have to write every single condition.
9:559 minutes, 55 secondsYou don't need to document every single property of that API.
10:0010 minutesThe library just reads that file and completely gives you, Off-the-shelf function calls, which you only need to use.
10:0710 minutes, 7 secondsYou do not need to do any kind of documentation work. Similarly, on the server side also, it can generate interfaces or any kind of,
10:1610 minutes, 16 secondsboilerplate code, which otherwise we would have to type it out ourselves and maintain it ourselves and protect it from going out of sync.
10:2410 minutes, 24 secondsOn top of that, as per our model libraries, They can also do various validations on top of the incoming request, whether the query parameters, the
10:3310 minutes, 33 secondspath parameters, the request body, whatever input that we're getting from our clients, the server can use that specification to do various validation automatically without writing the validation code ourself.
10:4410 minutes, 44 secondsThe specification, since it contains the complete source of truth, complete requirement of our server, it can do the validation for us without us writing the validation code again.
10:5410 minutes, 54 secondsSo one single file can help you in so many ways. This is the most useful, most productive thing that you can add to your code base.
11:0211 minutes, 2 secondsit does not matter. It's for back-end, it's for front-end, it's for your infrastructure. It is going to help you in every single aspect of your development and every single engineer in some way or other.
Chapter 4: What OpenAPI is, and where it came from
11:1311 minutes, 13 secondsOkay, if we open the specification itself, this is the technical definition it provides. There are three different things in that sentence.
11:2111 minutes, 21 secondsLanguage agnostic, which means the OpenAPI file, it does not care whether your server is in Go, it is in Node.js, it is in Python, Java, PHP.
11:3111 minutes, 31 secondsIt does not matter because it documents the behavior and the requirement and the outputs. It does not care about which programming language that you are going to implement the behavior in.
11:4311 minutes, 43 secondsThe next segment is humans and computers, which means the same file can help you
11:4911 minutes, 49 secondsgenerate a very convenient interactive API documentation where you can test your APIs, you can document your APIs, which is going to be used by humans.
11:5911 minutes, 59 secondsIn the same time, computers, which means your programs, your softwares, they can parse this file to generate code for themselves, to generate validations for
12:0912 minutes, 9 secondsthemselves and all the other stuff without the human having to be involved in that.
12:1412 minutes, 14 secondsAnd the third segment is without source code, documentation and traffic inspection. This is exactly what we discussed at the start of this video, that
12:2312 minutes, 23 secondsyou don't have to go read the actual implementation in your service, in your back-end. You don't have to, read a text document which might have gone stale, or
12:3312 minutes, 33 secondsyou don't have to open your network tab to check how the API works, how it responds, how it throws validation errors.
12:4012 minutes, 40 secondsYou don't have to do any of that to understand the API. You only need this one specification file.
12:4512 minutes, 45 secondsWhile discussing about OpenAPI specification, there are four different things that, usually get confused with each other. The first one is OpenAPI specification, also called as OAS.
12:5512 minutes, 55 secondsThis is the set of rules which says things like which fields should exist and, what they exactly mean.
13:0213 minutes, 2 secondsThen comes OpenAPI description, AKA OAD.
13:0613 minutes, 6 secondsThis is your file, and this file should and must obey every single rule from OpenAPI specification.
13:1213 minutes, 12 secondsAnd this file is usually called openapi.json or openapi.yaml. This is the actual physical thing. Then the OpenAPI Initiative, AKA OAI.
13:2213 minutes, 22 secondsThis is the organization which publishes the specification, the set of rules, and it maintains them, it improves them over time, and so on.
13:3113 minutes, 31 secondsThis organization is also part of the Linux Foundation, one of the, biggest open source foundations that we have.
13:3813 minutes, 38 secondsAnd the last thing is Swagger. When they started up this whole initiative of having this specification, this was the first name, the old name of our OpenAPI specification.
13:4913 minutes, 49 secondsIt used to be called Swagger. Now, Swagger does not mean OpenAPI specification.
13:5413 minutes, 54 secondsIt just means, it is just the name of one of the tools that we have, which is the interactive UI that I mentioned, where you can test your APIs, you can see the responses of your API.
14:0414 minutes, 4 secondsSo when someone says the Swagger file, they mean the OpenAPI description, the openapi.json or openapi.yaml.
14:1114 minutes, 11 secondsBut if someone says the Swagger UI, they mean the tool that actually renders that file in a, UI where you can test your APIs or document your APIs.
14:2014 minutes, 20 secondsThe file is just a JSON object. You can either write it in JSON or YAML. They both are interchangeable.
14:2814 minutes, 28 secondsThey both have the same set of features. It just depends on what tooling that you're using and w-which format the tool supports. Usually, all the tools support both the formats.
14:4014 minutes, 40 secondsSo as I said, it is interchangeable. And since YAML is the superset of JSON, most people, write YAML because JSON does not allow you to write comments in the code.
14:5014 minutes, 50 secondsYAML allows that. So here, you can see this is the JSON format and this is the YAML format for the same object, just a different format.
14:5814 minutes, 58 secondsSo in 2010, Wordnik, the company that I just mentioned, to solve their own problem of their customers Demanding various client libraries in various languages.
15:1015 minutes, 10 secondsThey built this JSON description of their own API, and they also built this page which takes that JSON file, and it builds a UI from that file itself.
15:2015 minutes, 20 secondsAnd one of the designers in their team, they named it Swagger. After a year from that, Swagger 1.0 was open sourced.
15:2715 minutes, 27 secondsThen in 2014, we had Swagger 2.0. and that is about the same time when the adoption started growing.
15:3515 minutes, 35 secondsIn 2015, a tools company called SmartBear, they bought Swagger, and eventually they donated the specification to the Linux Foundation.
15:4315 minutes, 43 secondsAnd some of the founding members here were Google, Microsoft, IBM, PayPal, and other very big companies. and this is the announcement that happened back then.
15:5215 minutes, 52 secondsThen in January 2016, the specification was renamed to OpenAPI without changing any of the content. So OpenAPI 2.0 and Swagger 2.0 means the same thing.
16:0316 minutes, 3 secondsThey have the same content. They just renamed the name of the specification.
16:0616 minutes, 6 secondsAnd today, when I'm making this video, the current version of OpenAPI specification is 3.2.0. But we still write 3.1 versions.
16:1616 minutes, 16 secondsWhy? Because every tool that is in the market today, which interacts with this OpenAPI specification for various purposes, either to render the UI for
16:2516 minutes, 25 secondsinteracting with our API documentation or to generate client libraries or to generate a type specification for our front end, all these tools that we have available, most of them are still running and only support the 3.1 version.
Chapter 5: The document: info, servers, paths
16:3916 minutes, 39 secondsOkay, now coming to the file, to the specification itself.
16:4316 minutes, 43 secondsWhat we are going to build a real description of our board, of the task board that we saw in the last video or last to last video, and then we will go through every single object that is inside that description.
16:5516 minutes, 55 secondsSo this is the smallest version of the OpenAPI description file that is possible.
17:0117 minutes, 1 secondIt has three fields, OpenAPI, which says which version of the specification that this file follows. Since there have been so many versions in the past few years,
17:1017 minutes, 10 secondsand there are still tools which work and run on particular versions, most of them are still operational.
17:1717 minutes, 17 secondsIt's not that all of them have already migrated to the 3.1 version.
17:2217 minutes, 22 secondsSo that is why specifying the version of the OpenAPI specification is important here. Then we have info, which has a title and a version.
17:2917 minutes, 29 secondsWe have parts which lists all the API endpoints that are available for this server. In this case, this is empty because we have not started adding the
17:3817 minutes, 38 secondsendpoints yet. But this is the minimum amount of, fields that you need to add to this file to call it as a valid OpenAPI description file.
17:4717 minutes, 47 secondsOne thing that is confusing here is the two different kinds of version.
17:5117 minutes, 51 secondsFirst is the OpenAPI version, which is the version of the specification, which is 3.1.1, the OpenAPI specification.
17:5817 minutes, 58 secondsThen we have a version inside the info, which is the API's version, which is our backend's version, which is internal to us.
18:0518 minutes, 5 secondsSince, if you remember the routing video, we had discussed about versioning, route versioning internal. So at the root, these are the fields that are mandatory.
18:1318 minutes, 13 secondsThe OpenAPI and info, those are the required fields.
18:1718 minutes, 17 secondsThen at least you need one out of these three, either paths or components or webhooks. Then we have servers, which says where exactly does the API live, which is what is the address of our API backend.
18:3018 minutes, 30 secondsThen we have security, which describes any features of our authentication for all the API endpoints. We also have tags here in case you want to group various, API
18:4118 minutes, 41 secondsendpoints together. Okay, now let's open a actual file, and then we will go through that. First, we have servers, and here it is a list.
18:4918 minutes, 49 secondsWhy? Because we can have more than one place where our backend is hosted. It can be our local server, which means a localhost URL.
18:5818 minutes, 58 secondsIt can be our staging server, or it can be our production server.
19:0119 minutes, 1 secondAnd since this is running in our local, we have a URL called localhost, the port of
19:0619 minutes, 6 seconds8080. And since we have documented or we have written the address of our backend API here, from here on, we only need to add the endpoints.
19:1819 minutes, 18 secondsWe do not have to write the whole address of our backend every time for each endpoint that we are going to document. That is the one convenience here.
19:2619 minutes, 26 secondsYou write the fixed base URL for your backend here, and after that, you just write the endpoints. Then we have paths.
19:3319 minutes, 33 secondsThis is a map. The keys are the endpoint paths, and every key must start with a
19:3819 minutes, 38 secondsslash. The value under each key is called a path item, and the path item basically means everything that you can do at that address, which is going to have one entry
19:4919 minutes, 49 secondsper HTTP method. So under /api/board, we have GET, and under /api/move, we have POST.
19:5719 minutes, 57 secondsthere can be other methods here also Get, post, put, patch, delete, and in some cases, head, options and all this stuff, whatever HTTP methods that we have
20:0520 minutes, 5 secondsavailable. If we have any dynamic portion in our path, for example, we have studied about path parameters, where the standard HTTP semantic is if you want to fetch a particular entity by its ID.
20:1720 minutes, 17 secondsSo instead of adding it in the query parameter or search parameter, what we do, we add it in the path parameter, which means, let's say, we want to fetch a
20:2620 minutes, 26 secondsparticular task, then the endpoint will look like, /api/tasks/one or two or three or a UUID, whatever the ID of the task is.
20:3520 minutes, 35 secondsSo since that ID portion is not something that we can document beforehand, because that is a dynamic portion which only the client can pass.
20:4320 minutes, 43 secondsSo that is what we call as a dynamic portion.
20:4720 minutes, 47 secondsand to represent dynamic portions in the OpenAPI specification, we use curly braces. Okay. Now, each method is an operation, and an operation has a summary,
Chapter 6: Operations, parameters and the request body
20:5520 minutes, 55 secondswhich is a one-liner and a description, which can be longer, and it also supports markdown if you want to add a table or some kind of markdown formatting to make it more useful or add more information.
21:0721 minutes, 7 secondsIt also has tags, so that the document, when it is rendering, it can group things.
21:1121 minutes, 11 secondsLet's say you want to group all the task-related API endpoints in one place, then you can use tags.
21:1721 minutes, 17 secondsIt has an operation ID, which is just a way to give a unique name for this operation. And the best practice is to write the operation name as
21:2821 minutes, 28 secondsfunction name. Why? Because, we will see in a bit, this is the field, the operation ID, which we write in the format of a function name.
21:3621 minutes, 36 secondsThis eventually becomes an actual function when we start using this OpenAPI file in one of our libraries, which will convert all these entries, all these operations,
21:4621 minutes, 46 secondsall these descriptions of our API endpoints to actual functions automatically. We don't have to write those functions.
21:5321 minutes, 53 secondsAnd then we will use those functions in our clients, in our browsers, in our JavaScript, React or front-end, anywhere, to interact with our API without having to
22:0222 minutes, 2 secondsdocument or without having to implement this description, these properties ourselves in our code.
22:0722 minutes, 7 secondsSo this field is very important here, and it is important that you format it as a function name, so that when eventually this becomes a function, you call this
22:1722 minutes, 17 secondsfunction as a getBoard, and it has to be unique across the whole file, the whole specification. And then the operation also has parameters, a request body and responses and so on. There can be two different kinds of inputs.
22:2922 minutes, 29 secondsFirst, parameters, which can live in different places. For example, they can live in the path for which we call as path parameters.
22:3722 minutes, 37 secondsThey can live in the query string, which we call as query parameters. They can also live in header, which we will treat as HTTP headers. They can also live in cookie.
22:4522 minutes, 45 secondsAnd the location, whether it is query or path or header or cookie, that is the in field that we are seeing here.
22:5322 minutes, 53 secondsThe request body, if we have a post request or a put request or a patch request, Then the request body is that payload.
23:0023 minutesIf we take a look at our polling endpoint, it takes since, which is a query parameter, and the data type is integer.
23:0723 minutes, 7 secondsAnd what it means, it is the last sequence number the client has received.
23:1123 minutes, 11 secondsAnd if you look at the events endpoint, the same value can also show up in the header as lastEventID, which is sent by the browser itself to reconnect to the
23:2123 minutes, 21 secondsstream. Now, coming back, a parameter has a name and a field called in to write the
23:2723 minutes, 27 secondslocation. It can be query, it can be path, it can be header, it can be cookie, and so on. But all of those are called parameters only.
23:3423 minutes, 34 secondsIt can have a required flag to mention whether this has to be there or not, whether we want to enforce any kind of validation or not.
23:4223 minutes, 42 secondsAnd then a schema for its value itself. path parameters have to be required, otherwise the URL does not make sense.
23:5023 minutes, 50 secondsWe cannot construct a URL by keeping the path parameter as optional because they turn into two different kinds of URLs.
23:5723 minutes, 57 secondsSo path parameters are always required. And then to document our request body, which can come in a post request, patch request, put request.
24:0624 minutes, 6 secondsTo document that, we have the requestBody field, and it is described by the content. What is the content? It is the map of the media type to the shape of the body.
24:1524 minutes, 15 secondsA media type basically means the label that we have in the content type header.
24:2024 minutes, 20 secondsUsually, we write application/json whenever we are interacting with our, back-end to send or receive any kind of data in the format of JSON.
24:2824 minutes, 28 secondsWe also use multipart/form-data whenever we are doing any kind of file uploads.
24:3324 minutes, 33 secondsAnd we also have, another common one, application/x-www-form-urlencoded, which is used for an HTML form, which was very common before.
24:4324 minutes, 43 secondsIn this era of single-page applications, it is not as common, but you can still use it. And under each media type, you have to write a schema.
24:5024 minutes, 50 secondsSo if we look at our move endpoint, it accepts application/json.
24:5424 minutes, 54 secondsSo it requires a JSON-formatted data in the stringified version, of course, since we are traveling across the network boundary.
25:0325 minutes, 3 secondsAnd it has three fields, task_id, to And actor. And here the description says that the task ID and the two fields, they are both required. If you don't pass it, the backend is going to throw error.
25:1425 minutes, 14 secondsSo this is specifying the behavior of what the backend is going to do without us having to check the backend code itself.
25:2325 minutes, 23 secondsSo that is the whole point of having this file. Then it also says that the actor field is optional. If you pass something, then that is going to be respected by the backend.
25:3125 minutes, 31 secondsBut if you don't pass anything, then by default, it is going to be set as guest. The backend is going to set this field's value as guest if you don't pass anything.
Chapter 7: Responses and the Schema Object
25:4125 minutes, 41 secondsThen we have outputs, basically responses, and we already know that each response is associated with a code, and that code can imply whether the response
25:5125 minutes, 51 secondsis a successful response or a failure response based on the code that it is using. So any 200-related code is called successful, 300-related codes are
26:0126 minutes, 1 secondredirects, 400-related codes are client errors, and 500-related codes are server errors, which we have already discussed in our HTTP video.
26:0826 minutes, 8 secondsSo the status code, you have to write in quotes. So under quotes, you have to write 200 if it is a successful response.
26:1526 minutes, 15 secondsAnd each response should have a description.
26:1826 minutes, 18 secondsAnd it also usually has, content, which means a media type and a schema, which looks similar to the request body, but it is going to be the response body.
26:2626 minutes, 26 secondsBut the, description format is similar.
26:2826 minutes, 28 secondsSo if you look at our move operation, it lists four different status codes that are possible from, by calling this particular API endpoint.
26:3626 minutes, 36 secondsIf it is 200, then it is going to send back the event data in this format. If it is 400, then we are not going to get the response in the event schema.
26:4726 minutes, 47 secondsIt is going to be an error response.
26:4926 minutes, 49 secondsIf it is 404, which means there is no task with that ID, so that is also going to be an error response. and if it is 502, it means that the move operation itself was
26:5926 minutes, 59 secondssuccessful, but we were unable to publish it to the message bus.
27:0427 minutes, 4 secondsAnd now comes the schema object, the mechanism which actually documents all the data types, all the fields and everything that your client is going to use the most.
27:1427 minutes, 14 secondsSo the schema object, it describes the structure of each field that it
27:2027 minutes, 20 secondscontains. It has a type, which can be either a string or a number or an integer or a Boolean or an array or an object or null.
27:2827 minutes, 28 secondsIf it is an object, that obviously will have its key and values.
27:3227 minutes, 32 secondsThe key will have to be a string, and the value, again, can be any of the data types: a string, number, integer, Boolean, array, or another object itself.
27:4127 minutes, 41 secondsIf it is a string, then it can have a minimum length or a maximum length, or you can also specify a particular pattern that the string has to match.
27:4927 minutes, 49 secondsOr if it is a set of allowed values or an enum, let's say it is a, string-like
27:5527 minutes, 55 secondsstatus, which can either have active, inactive, deleted, all this thing, then you want to enforce that the field should only contain one of these values.
28:0628 minutes, 6 secondsthat is where you will use an enum. Similarly, if you have a number, it will also have minimum or maximum.
28:1128 minutes, 11 secondsFor array, it is going to have items, and for each item, you again have to define the schema of that, which can again be a string, number, integer, Boolean, array,
28:2028 minutes, 20 secondsobject, and so on. So with all these properties of the schema, it is possible to define pretty much any structure, any kind of data type you want by composing the properties of the schema on top of each other.
28:3328 minutes, 33 secondsYou also have a section for defining your authentication properties, what kind of token you are sending, and all those stuff.
28:4028 minutes, 40 secondsSo instead of going, every single property of this file, let's get into the more practical side of it, something that you're actually going to use in your
28:4828 minutes, 48 secondsday-to-day workflow. Since in the start of this video, I mentioned that this OpenAPI specification file, this is the contract between your server code and your client code. They both have to ground their behavior based on this file.
Chapter 8: Code-first and design-first
29:0229 minutes, 2 secondsIn that case, the first question that comes to mind is, what comes first, the specification file or the code? What is the right way to do it?
29:1029 minutes, 10 secondsThere are two different ways. let's take a look at both of them.
29:1329 minutes, 13 secondsThe first is code first, which means you, write your handlers, you write your service functions, the behaviors, everything.
29:2029 minutes, 20 secondsYou finish the whole implementation, and then the OpenAPI file, basically, is derived from your code, either through annotations or through comments directly on top of the handlers or from the types themselves.
29:3329 minutes, 33 secondsIt can be any of these ways. There are a lot of libraries in a lot of ecosystems, and they all have some kind of mechanism for these derivations.
29:4329 minutes, 43 secondsSo as a result, the file is going to be the byproduct of your code, not the other way around. The second way is design first, which means contract first.
29:5229 minutes, 52 secondsThere, You write the description, the OpenAPI specification of your APIs before you write the implementation.
29:5829 minutes, 58 secondsSo first, specification, the contract, then you write the backend implementation, and then based on the specification, you implement your client-side code, your mocks, your tests, and whatever comes from that.
30:1030 minutes, 10 secondsSo the contract is going to be the source of truth.
30:1230 minutes, 12 secondsThe team that invented Swagger, the company that I mentioned a while back, they started with code-first.
30:1930 minutes, 19 secondsWhy? Because they already had the server code, and they wanted this file, this specification, to be derived from the code, from a server which already existed.
30:2730 minutes, 27 secondsBut eventually, what they realized is contract-first makes more sense. So this is a talk from 2013 which talks about the same thing.
30:3630 minutes, 36 secondsBut to summarize, in my opinion, the way I have used OpenAPI in all these years, of course, I also started with code-first, which means, there are some existing
30:4430 minutes, 44 secondsserver code and we implemented OpenAPI specification on top of that, either for the interactive API testing or for the client library generation, or whatever
30:5430 minutes, 54 secondsreason. But whatever new projects that I started over the years, in pretty much all of them, I have always gone contract-first.
31:0131 minutes, 1 secondWhy? Because it makes a lot of workflows very streamlined, very convenient.
31:0631 minutes, 6 secondsIf you already have a contract, it means that both front-end and back-end implementations can start parallelly.
31:1431 minutes, 14 secondsYou don't have to wait till your back-end implementation is finished before you start, writing your integration.
31:2031 minutes, 20 secondsYou can start on both because you have already agreed upon a set of behaviors that both the server and client are going to stick to, which in this agentic era makes a lot of sense, and it also fastens a lot of workflows.
31:3531 minutes, 35 secondsBecause you start with the contract and you work with your agents to get to the same page of how this API endpoint should work, how it should behave, what it should take, and what it should respond with.
31:4631 minutes, 46 secondsOnce you have the contract in place, you can start two parallel agents, and one is going to work on the server side and one is going to work on the client side, on your front-end code. And they do not block each other.
31:5631 minutes, 56 secondsSo first, let's take a look at how code-first looks like, and we'll do the exercise on our Tasker app, one of the apps that we built in the Production Grade Go from Scratch playlist.
32:0732 minutes, 7 secondsWe will start from there. So here we have our Zod schemas, which define the OpenAPI schema, but in a more code-first way, in a more structured way, because we are using, objects here.
32:1732 minutes, 17 secondsThen we have our tsrest contract. What it does, it attaches those set of schemas to paths and methods and so on.
32:2432 minutes, 24 secondsThen we have this generator function, which takes the contract and it returns or it generates an openapi.json file.
32:3132 minutes, 31 secondsAnd then our Go server, it serves that file for the interactive API documentation or whatever other purpose.
32:3832 minutes, 38 secondsBut the point here is we don't really write the openapi.json file by our hand.
32:4332 minutes, 43 secondsand this is one of the reasons I did not go too deep into understanding every single feature of the OpenAPI specification.
32:5032 minutes, 50 secondsthere are a lot of features there, but the thing is, in today's times, there are lot of libraries, tsrest is one of them, which make it so streamlined that the only
33:0133 minutes, 1 secondthing that you need to understand is the API endpoint, the path, the inputs, which means it can be your query parameters, it can be your request body, path parameters, headers, whatever, and the response.
33:1133 minutes, 11 secondsWhat kind of schema that you are going to res-respond with and what is going to be the status code, right? Very intuitive. Three different things.
33:1933 minutes, 19 secondsOnly the things that we care about. That's the only part you need to be able to write. And that also, you don't have to remember any, particular schema.
33:2733 minutes, 27 secondsIt is all JavaScript.
33:2933 minutes, 29 secondsYou can just add a JavaScript object, either JSON schema or Zod, which makes it even shorter. Now, this implementation of code-first is very different from what I explained what code-first is.
33:4033 minutes, 40 secondsWhere by code-first, what we meant is you are going to have your handler code, your back-end code, and on top of the handler you will have some kind of comments
33:4933 minutes, 49 secondsdescribing that, and those comments are going to be parsed to generate the openapi.json file. That is also another implementation of code-first practice.
33:5733 minutes, 57 secondsBut this is a different way of doing that, which I personally feel is more
34:0334 minutes, 3 secondsconvenient because you are not depending on comments, you are depending on code, which is much easier to maintain and much harder to get around in lot of scenarios.
34:1334 minutes, 13 secondsSimilarly, Python, if you know the FastAPI framework, it has a very native integration with the openapi.json file, where the handler code itself gets parsed
34:2434 minutes, 24 secondsby the framework, which is the FastAPI, through annotations, and then it generates the openapi.json file behind the scenes, and it also serves that based on everything in the code of your handler, not any separate comment.
Chapter 9: The design-first pipeline: lint, mock, generate
34:3634 minutes, 36 secondsThen comes design-first.
34:3734 minutes, 37 secondsIf we take a look at the task board application that we built for our real-time video, this does not have any kind of OpenAPI description yet.
34:4534 minutes, 45 secondsSo in this scenario, we can do design-first.
34:4834 minutes, 48 secondsWhy? Because this is a very small application, So this is one of those scenarios where the project is very new and there are not a lot of API endpoints.
34:5634 minutes, 56 secondsIn that case, you can go design first, and you can establish that as your practice, which makes a lot of things much easier down the lane.
35:0435 minutes, 4 secondsSo what is the pipeline of design first going to look like? First stage is going to be a linter.
35:0935 minutes, 9 secondsThe same way we have linters for code, we have ESLint, we have Golang, linter, we have Python linter. Same way, we have a linter for OpenAPI.
35:1735 minutes, 17 secondsWhat it does, it reads the file and it, throws error if you have made any mistakes anywhere regarding the formatting of the file.
35:2535 minutes, 25 secondsFor example, if you have a missing description, or if you have an operation which does not have an operation ID, or if you have a response which does not have any schema. In these cases, you will get an error.
35:3535 minutes, 35 secondsSo the linter that we are going to use is called Spectral, which has all the rules of OpenAPI inbuilt, so that it is very easy to check by running this program whether all the specifications are satisfied by our file or not.
35:4835 minutes, 48 secondsHere, as a demo, you can see that, We have the linter, and it is reading the file, and it is throwing three errors.
35:5535 minutes, 55 secondsThere is no contact on the info object, and there are two operations which do not have any descriptions in them. And if you fix them and run it again, this time it passes.
36:0436 minutes, 4 secondsThen we have second stage, which is a mock server.
36:0736 minutes, 7 secondsWhat it does, it reads the specification, you have already written the specification first, without implementing the actual back-end code.
36:1436 minutes, 14 secondsThen it generates a fake server which responds to every single request, or at least the request that you have already documented in the specification file.
36:2536 minutes, 25 secondsAnd how does it respond?
36:2636 minutes, 26 secondsIt responds with the examples that you have already documented in the specification file. And you can have this before the actual implementation exists in
36:3536 minutes, 35 secondsthe first place. So what happens if you have the specification file and if you have a mock server? The front-end team, if they are different from the back-end team,
36:4336 minutes, 43 secondsthey can take that specification and they can take that mock server, and they can build against the mock, while the back-end team writes the handlers, they do the whole implementation end to end.
36:5436 minutes, 54 secondsSo for that, we have a library or a tool called Prism.
36:5736 minutes, 57 secondsSo here, if we see, we only have this file, and if we try to run it, the board that gets returned, it is the example that we have specified in the file.
37:0737 minutes, 7 secondsSimilarly, if we try to do a move operation, it accepts the schema that we have already mentioned in the file.
37:1437 minutes, 14 secondsThen comes stage three. This is the client. For that, we have tool called OpenAPI TypeScript.
37:1937 minutes, 19 secondsAssuming that your client is in, JavaScript, So for that, we have a tool called OpenAPI TypeScript, and another tool which is going to work with that is called OpenAPI Fetch, which is actually going to make the API calls.
37:3237 minutes, 32 secondsSo if we provide this file to this tool, what it does, it converts our schema or whatever specification that we have defined into actual TypeScript types that our front-end can use in during runtime.
37:4537 minutes, 45 secondsAnd this generation that we have, this knows every single path, every single endpoint that we have, every single field and their type and their, conditions,
37:5437 minutes, 54 secondseverything. So if we misspell any kind of field or we, pass a wrong data type by mistake, the compiler is going to catch it, and it is going to throw some error.
38:0338 minutes, 3 secondsAnd then we have stage four, which is the server side. For that, we have a tool called OAPI Codegen.
38:0938 minutes, 9 secondsIt takes the file and it converts that into Go interfaces, And our handler
38:1538 minutes, 15 secondscode, whatever that we are writing, it has to satisfy that interface, which means we documented our behavior in the OpenAPI specification file, and we converted that using this tool called OAPI Codegen to a programming language surface.
38:2838 minutes, 28 secondsIn this case, interfaces in Go. For other languages, it can be something else, which now is enforcing the behavior of our handler. That is exactly what we meant by design first.
38:3938 minutes, 39 secondsSo our handler code has to satisfy whatever behavior that our contract has already documented. And if the file changes in the future, the contract file, and the handler does not, during compiling, it is going to throw error.
38:5238 minutes, 52 secondsSo here, if you see the generator, it writes a interface from the file.
38:5638 minutes, 56 secondsAnd if we add a field to the file and we generate again, the build is going to fail at the handler. Why? Because the handler's implementation, it does not match the
39:0739 minutes, 7 secondscontract anymore. And the file that we have, it is the single source of truth, and everything that is derived from this file, the client code, the mock server, the server implementation, they all have to stick to the same truth.
39:2039 minutes, 20 secondsAnd then we have the last stage. Stage five is the documentation, the docs.
39:2439 minutes, 24 secondsWe take the file, the same file that we have had all along, and we can render it in three different ways.
39:3039 minutes, 30 secondsThe Swagger UI, the traditional interactive API documentation, and we can also trigger this API using this Try it out button if you want.
39:3939 minutes, 39 secondsSame way, we can take the file and we can render it using Redoc, which is another library which gives you another UI using the same file.
39:4839 minutes, 48 secondsAnd we can do the same thing with Scalar, which has the same functionality. It takes the file and it generates an interactive API testing environment.
39:5639 minutes, 56 secondsScalar is something I personally use. It has a very modern, a very clean UI as compared to the others. So now the question is, how do you exactly know the server actually matches the file?
Chapter 10: Test the server against the file
40:0640 minutes, 6 secondsfirst, what you have to do is, you have to test the server against the file. We have a tool called Schema Thesis.
40:1240 minutes, 12 secondsIt reads the file and it generates requests from the schemas, both valid ones and invalid ones. And it sends those requests to the actual server, the real
40:2240 minutes, 22 secondsserver. And then for each behavior it gets from the server, it checks whether that sticks to the contract or not.
40:2940 minutes, 29 secondsIf something does not match up, the contract versus the actual server's implementation, then it will flag that part.
40:3740 minutes, 37 secondsSo here in the demo, you can see it reads the file, and then it creates these requests from every schema, and then it checks every response the server is giving against the file. The second way is to compare two versions of the file.
40:4940 minutes, 49 secondsSo that is the complete design-first pipeline.
40:5340 minutes, 53 secondsYou have your, file that you write, the specification itself, which either
40:5940 minutes, 59 secondsyou can write the whole JSON by hand, or you can use a, library like ts-rest or others to write it in code and generate the JSON file.
41:0741 minutes, 7 secondsBut in any case, you'll have an OpenAPI.json or OpenAPI.yaml.
41:1241 minutes, 12 secondsYou take that, you run your lint on top of that, you generate your mock server for, any kind of testing or client implementation.
41:2041 minutes, 20 secondsThen you can generate your client code using the same file. You can generate your server code, server interface, at least, using the same file.
41:2841 minutes, 28 secondsYou can test against your server with a tool to check whether your server's implementation actually sticks to the contract or not.
41:3641 minutes, 36 secondsIn all these stages, there is only one file, a single source of truth, which is the OpenAPI specification.
Chapter 11: GitHub, Stripe, and the standard
41:4241 minutes, 42 secondsSo now you can take the same file, you can use it to generate your API client, you can use it to validate requests in your API gateways.
41:5141 minutes, 51 secondsAnd in fact, all these big platforms like GitHub, Stripe, they publish their OpenAPI file so that any client which is trying to interact with GitHub or interact with
42:0142 minutes, 1 secondStripe, they can use that file as a documentation to build their implementations on top of that. Here we have both the files, the GitHub's OpenAPI specification and Stripe's.
42:1142 minutes, 11 secondsGitHub's is around three hundred and forty-four thousand lines, and Stripe's is like a hundred and seventy-one thousand lines.
42:1942 minutes, 19 secondsBecause these are huge platforms, and they have been around for years now, so it's natural that they have hundreds and thousands of lines of documentation.
42:2942 minutes, 29 secondsSo when people say that OpenAPI is the standard of your API, this is exactly what
42:3442 minutes, 34 secondsthey mean, because the whole industry, or whole tech industry, has decided that this is going to be the specification that we are going to describe our backends in.
Chapter 12: What OpenAPI is, in one sentence
42:4342 minutes, 43 secondsAnd similarly, as a very recent use case of the OpenAPI file, when it comes to AI agents, when you give an AI agent a tool to call.
42:5342 minutes, 53 secondsso that is all about OpenAPI that I wanted to talk about.
42:5642 minutes, 56 secondsThe initial problem that we started with is, if we are inside our code base boundary, then it is very easy to enforce any kind of changes during compile time, because our compiler is going to throw error.
43:0743 minutes, 7 secondsbut the moment we cross the network boundary, it becomes very challenging to enforce the same rules.
43:1143 minutes, 11 secondsTo solve that problem, we have this specification called OpenAPI specification, where the complete description of our API lives.
43:2043 minutes, 20 secondsit documents everything. What are the paths that exist? What each API endpoint takes as inputs and returns as outputs?
43:2843 minutes, 28 secondsWhat the data actually looks like down to the level of the data type of each field and their subfields. You also have mechanism for authentication to define
43:3743 minutes, 37 secondswhat kind of authentication the client is going to implement or to use to interact with our API. From the same file, we can generate our client code, we can generate
43:4643 minutes, 46 secondsour server interfaces, we can generate our mocks, we can generate tests, and lot of other things.

Sync to video time
```
