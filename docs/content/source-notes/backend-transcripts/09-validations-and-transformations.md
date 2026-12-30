# Video 09 — Validations and transformations for backend engineers

- Creator: Sriniously.
- Playlist entry/source label: 9 / 9 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 42:48 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `f2064bdb-ed29-40f4-834d-e086233a77f5`), including 11 chapter labels and timestamps through 42:41.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: API architecture overview
0:000 secondsvalidations and transformation this video is just about keeping a set of
0:066 secondsthings a set of rules or guidelines in mind while you are designing your apis
0:1313 secondsthese are mostly related to data integrity and security that's where validations and Transformations come into play so let's understand where
0:2222 secondsexactly do we use it this we have already discussed in a typical backend architecture we have different different
0:2929 secondslayers of execution so the bottom layer is mostly called the repository layer
0:3737 secondswhich mostly deals with database connections and database uh query executions and insertions deletions and
0:4444 secondseverything uh related to data it could be a traditional relational database or it could be redis or any other kind of
0:5353 secondsdatabase a some kind of persistent storage and above that we have our service layer service layer and this
1:011 minute, 1 secondlayer typically deals with executing your business logic different different things that you might do in a typical
1:091 minute, 9 secondsAPI execution right so it could be calling one or two repository methods
1:171 minute, 17 secondsand sending a notification to different different devices and sending an email
1:221 minute, 22 secondsto users and storing data and making a
1:281 minute, 28 secondsweb hook call etc etc service basically defines all the functionality that an API call usually has a typical service
1:371 minute, 37 secondsmethod calls one or more methods from repository layer to interact with the
1:441 minute, 44 secondsdatabases above that we have our we have controller layers okay and in this layer
1:521 minute, 52 secondsuh it calls whatever the method that is defined in the service layer which executes all the business logic it calls
1:591 minute, 59 secondsthe itory methods uh and it sends email notifications whatever everything that an API is expected to do and all the
2:072 minutes, 7 secondsdata that the API is expected to return so all of that responsibility falls upon the service layer and the controller
2:162 minutes, 16 secondslayer calls the service layer whatever method that is associated with that particular API it calls that method and
2:252 minutes, 25 secondswhatever data is returned from that service method is returned to the user in that HTTP connection the reason we
2:342 minutes, 34 secondsseparate out controller layer and the service layer is because we want to keep the HTTP related stuff in a different
2:422 minutes, 42 secondslayer HTTP related stuff as in uh what error code to return or what uh success
2:492 minutes, 49 secondscode to return to the client and what what format the data is expected to be returned in that API and what are the
2:572 minutes, 57 secondsvalidations that we need to do that we'll see soon and all this data related stuff and all the HTTP logic related
3:063 minutes, 6 secondsstuff we want to separate out into a different layer that's why we keep the controller layer it deals with all the
3:143 minutes, 14 secondsdata that comes from clients and all the data that goes out to the client and internally it calls the service layer
3:223 minutes, 22 secondsand service layer internally might call the repository layer and it might not depending on the requirements and that's
3:283 minutes, 28 secondshow a typical API call looks like it it reaches the controller layer and controller layer interacts with the
3:363 minutes, 36 secondsservice layer service layer interact with the repository layer and whatever data is returned from the service layer
3:433 minutes, 43 secondsis returned to the user whoever is making the API call this is a very simplified execution call now where
Chapter 2: Validation and transformation
3:503 minutes, 50 secondsexactly do we have validations and transformation ideally validations and Transformations happen somewhere here at
3:593 minutes, 59 secondsthis point point the the point where the data that is sent by the client it is
4:074 minutes, 7 secondstypically a Json payload and the point where the data reaches the server which
4:154 minutes, 15 secondsis the control erer it first it goes to the route matching algorithm whatever
4:214 minutes, 21 secondsroute is matched it calls the respective controller method of that route whatever controller method is assigned to to that
4:304 minutes, 30 secondsroute matching pattern now after the route is matched and before we start executing whatever business logic we
4:384 minutes, 38 secondshave in the controller layer the first step that we do is the validations and Transformations at this point at exactly
4:464 minutes, 46 secondsthis point before any significant logic is run or executed in the controller layer before calling the service methods
4:544 minutes, 54 secondsor before executing the business logic this is where we do validations and transformations what is the idea behind
5:025 minutes, 2 secondsvalidations and transformation why are we talking about it so imagine this is our server and we have different
5:095 minutes, 9 secondsdifferent clients all over the world different different users and all of them make API calls they make HTTP
5:185 minutes, 18 secondsconnections and they make API calls to the server now the idea behind validations and transformation is
5:265 minutes, 26 secondswhatever data whatever Json payload these clients are sending whatever query parameters whatever query parameters
5:345 minutes, 34 secondsthese clients are sending or whatever path parameters also any kind of data it can be Json payload it can be query parameters it can be path parameters it
5:435 minutes, 43 secondscan be headers whatever all these kinds of data before they enter into our server the first entry point which uh as
5:525 minutes, 52 secondsyou know after the route is matched and it calls the associated controller method before before that happens we
6:006 minuteswant to make sure all this data the Json the query parameters the path parameters all these data are in the expected
6:096 minutes, 9 secondsformat they are in the expected format which means we want to make sure that whatever data this particular API needs
6:166 minutes, 16 secondsthe user is sending that data in the exact format that the API expects in which means let's say it's a Json
6:256 minutes, 25 secondspayload and we want a field called name we want to field call named and we have
6:326 minutes, 32 secondsthis requirement for this API we are expecting one Json payload in the request body and inside the Json we are
6:406 minutes, 40 secondsexpecting a field called name which is a string and there could be other restrictions also we want a string whose
6:486 minutes, 48 secondslength is between five characters to 100 characters and it we can be as specific
6:556 minutes, 55 secondsas possible but that's the basic idea now if if we have an API that has a requirement like this we want to make
7:037 minutes, 3 secondssure that when the data reaches and before we start executing before we go into the service layer before we start
7:107 minutes, 10 secondscalling the database methods we before we do anything significant we want to make sure that the structure of the data
7:177 minutes, 17 secondsis in the exact format that we expect so when the Json reaches at this entry
Chapter 3: Implementing validations
7:247 minutes, 24 secondspoint we execute our validation and transformation pipeline so which is basically basically a middleware function or some kind of utility
7:327 minutes, 32 secondsfunction that we use that we reuse in every API and we provided a a particular schema that we want to validate against
7:427 minutes, 42 secondswhich makes sure it goes through all the fields of that Json so we are saying we are expecting field call name so it
7:507 minutes, 50 secondschecks whether there is a field call name in that Json payload then it sends an error right away to the client that the name field is required which is not
7:587 minutes, 58 secondsprovided in the Json payload in the same way if the name field is present then it goes one level deep it checks the value
8:068 minutes, 6 secondsof the name it checks whether the name field is a string or not whether we are sending an array uh in the name field
8:138 minutes, 13 secondswhen the AP is expecting a string then it checks the type of the data if the data is string or not if it is string
8:228 minutes, 22 secondsthen it continues if it is not a string then it sends an error message to the client that they're expecting a string but you are sending an error you are
8:298 minutes, 29 secondssending a bullion whatever the data the client is sending out then if that value of that name field is string then it
8:388 minutes, 38 secondsgoes inside it checks the length of the field uh the length of the value so our requirement our the Restriction that we
8:458 minutes, 45 secondshave put on this field is the length should be five characters to 100 characters and if the condition does not
8:538 minutes, 53 secondssatisfy if the client is sending a huge field if it is sending a whole paragraph then we immediately send an error that
9:019 minutes, 1 secondthe length is too long similarly if the client is sending a two character string then we also send an error that the
9:109 minutes, 10 secondsexpected length is not matched whatever the customized error message is now the whole idea is with this example we just
9:179 minutes, 17 secondsmade sure that this payload this data structure that this API needs to do
9:259 minutes, 25 secondswhatever uh database operation it needs to do to execute what whatever business logic it uh needs to execute we just
9:339 minutes, 33 secondsmade sure that the data is at least in the expected format and the reason we do it at the entry point is because we
9:419 minutes, 41 secondsdon't have any unexpected state or our system does not break under unexpected
9:479 minutes, 47 secondscircumstances and by unexpected I mean let's imagine we did not have this validation Pipeline and the client sent
9:569 minutes, 56 secondsthis payload we the client sent this Json with name as value zero instead of a
10:0310 minutes, 3 secondsstring it send the value name as zero now what happened as in our previous demo as you know here we are doing
10:1210 minutes, 12 secondsvalidations let's say we did not do validations here so the data reached here the Json with this value name as
10:2210 minutes, 22 secondszero the data reached here in the controller layer and since we are not doing validations the controller layer in turn call a service layer and It
10:3110 minutes, 31 secondsexecutes Whatever the business logic is and the service layer in turn calls a repository method we are uh creating a new document we are creating a new row
10:4010 minutes, 40 secondsin the database for some kind of entity let's say it's a book name so we are expecting the name of the book and
10:4710 minutes, 47 secondsdepending on that we are creating a new row in the database now because we did not do validation at the entry point of
10:5410 minutes, 54 secondsour server now what happens is the data reaches here up to the repository method and the repository method executes the
11:0211 minutes, 2 secondsdatabase query it's some kind of insert query and it inserts this name into the new books table because we are creating
11:1111 minutes, 11 secondsa new book with the name that the user has provided with now usually in relational databases we have data type
11:2011 minutes, 20 secondsconstraints when we are creating a table we usually tell the database what the type of the data is going to be for that
11:2811 minutes, 28 secondsfield now when creating the books table we must have done something like this we created a column and the name of the
11:3711 minutes, 37 secondscolumn is name it's a bit confusing but for the sake of this example the name of the column is the string name and the data type for this is let's imagine it's
11:4611 minutes, 46 secondsa postgress uh database we can say the data type is text and it is not null
11:5411 minutes, 54 secondsokay and since this is the database level constraint for the data type which is a expecting a string in the postgress
12:0112 minutes, 1 secondnomenclature it is expecting a text data type now since we are inserting a number
12:0812 minutes, 8 secondsdata type since the client provided us with a number value we executed this
12:1412 minutes, 14 secondsinsertion operation with the value zero now what happens the database call fails
12:2112 minutes, 21 secondsof course postgress uh validates all the data types before doing any kind of operation and the database called fails
12:3012 minutes, 30 secondsdepending on the error handling situation of the server the client will get a 500 which means internal server
12:3812 minutes, 38 secondserror which basically says something went wrong in the server something unexpected happened in the server now
12:4512 minutes, 45 secondsthat is a very poor user experience to have in a basic form API now this is why
12:5212 minutes, 52 secondswe want to make sure whatever data that the API needs that the service method needs we want to make sure at the entry
13:0113 minutes, 1 secondpoint that it is of the exact same structure of the exact same restrictions
13:0713 minutes, 7 secondsthat our business logic needs before we do anything significant with it so that if the data does not satisfy those
13:1613 minutes, 16 secondsconstraints we can send an error code of 400 which means bad request by the client we can say the data that you have
13:2413 minutes, 24 secondssent does not satisfy our constraint so you have to read try with the appropriate data formats that is the
13:3113 minutes, 31 secondsneed of validations to show a simple example of how validations look like we
Chapter 4: Syntactic validation demo
13:3913 minutes, 39 secondshave a server running in this address in Local Host and we are making an API call
13:4613 minutes, 46 secondsthis is insomnia we can use this tool to make API requests and we are making a
13:5413 minutes, 54 secondspost request to this endpoint / API / valid SL syntactic and in the body we
14:0314 minutes, 3 secondsare sending a empty Json payload now if we execute this we get this error which
14:1114 minutes, 11 secondsare a set of values in an array it says it the API is expecting three Fields one
14:1714 minutes, 17 secondsemail one phone and one date and all of them are required and since we are sending an empty Json payload the API is
14:2514 minutes, 25 secondsthrowing as an error right away that these three fields are required and you are not providing them now if let's go
14:3314 minutes, 33 secondsahead and provide these fields so we write email let's provide some random
14:4014 minutes, 40 secondsstring for the email part and then we have phone the phone also let's do some
14:4814 minutes, 48 secondsnumber random number and then we have a date the date let's provide a date let's
14:5514 minutes, 55 secondssay a date 2025 11
15:0215 minutes, 2 seconds5 01 11 and if we execute this we get two errors that the email is invalid
15:1215 minutes, 12 secondsinvalid email format and in the phone field it's saying it's expecting a string but it received a number okay so
15:2015 minutes, 20 secondslet's go ahead and satisfy these constraints for the email structure we can just do test.com let's go ahead and now the
15:2915 minutes, 29 secondsemail field is satisfied it just says for the phone now for the phone let's make this string and if we run this the
15:3815 minutes, 38 secondssuccess code is 200 now there are different types of validations and these are not strictly the types there could
Chapter 5: Types of validations
15:4615 minutes, 46 secondsbe of course more number of types depending on the requirement but overally these are the three types that
15:5315 minutes, 53 secondsyou will encounter most of the times the first one is syntactic what is syntactic IC validation in here we have
16:0216 minutes, 2 secondsvalidations like validating whether a provided string is an email or not which means the validation algorithm whatever
16:1116 minutes, 11 secondsdepending on the whatever language you using whatever library that you are using that validation logic that validation algorithm will check whether
16:1916 minutes, 19 secondsthe provided string satisfies this particular structure emails have this particular structure that there is this
16:2816 minutes, 28 secondsinitial value let's say this called First and there is this character special character which
16:3516 minutes, 35 secondsis at the rate and there is a domain which typically follows some name followed by some top level domain which
16:4416 minutes, 44 secondscan be Orco doin anything there are like thousands of different types of domain name the email follows a typical
16:5316 minutes, 53 secondsstructure like this so This validation algorithm will check whether this provider string for follows this structure or not if it doesn't it throws
17:0117 minutes, 1 secondan error similarly validating phone numbers also follow into syntactic validation because that also has to
17:0817 minutes, 8 secondsfollow a particular structure it can be the country code followed by a 10
17:1517 minutes, 15 secondsdigigit number and it can be any country codes a list of country codes all over the world and depending on the country
17:2417 minutes, 24 secondscode how many digits follow the country code those types of valid they fall under syntactic validation in the same
17:3117 minutes, 31 secondsway we have let's say dates dates also have a particular structure and they also fall under syntactic validation
17:3917 minutes, 39 secondswhether a provided string falls into this structure whatever structure that AP is expecting let's say it expects in
17:4717 minutes, 47 secondsthis format the year then month then day so whether this string follows this structure or not these are the some
17:5617 minutes, 56 secondsexamples of syntactic validation then we have semantic validation semantic validation basically means whether the
18:0318 minutes, 3 secondsprovider data makes sense or not for example let's say we have a form for
18:0918 minutes, 9 secondsdata birth in the front end and the user can provide it the data worth and the
18:1718 minutes, 17 secondsback end will save that in database through the API call now we want to make sure that whatever data that user
18:2418 minutes, 24 secondsprovides whatever date the user provides it makes sense in a semantic way which means user cannot provide a date which
18:3318 minutes, 33 secondsis in the future let's say today's date is 111 2025 and if the user provides a date is
18:4318 minutes, 43 secondslike 1301 2025 which does not make sense right your date of birth cannot be in future
18:5018 minutes, 50 secondsso validating these kinds of patterns in data falls under semantic validation we want to make sure that the data
18:5918 minutes, 59 secondswhatever the data is provided by the user makes sense in a semantic way in the same way if we have a field called
19:0719 minutes, 7 secondsage which takes the age of the user and if the user provides an age let's say
19:1519 minutes, 15 secondscalled 365 so our validation pipeline should reject this because an age 365
19:2219 minutes, 22 secondsdoes not make sense at least not yet it might in the future but as of now this a does not make sense in a semantic way so
19:3219 minutes, 32 secondsthese kinds of validations follow under semantic validation now the third type is type validation type validation is
19:3919 minutes, 39 secondsour basic validation of validating whether the data type match or not so whether the particular field is a string
19:4719 minutes, 47 secondsor not whether it is a number or it is a bullion or it is an array or a custom
19:5519 minutes, 55 secondsJson payload and that Json can have other primary data types like string number bullion array etc etc so these
20:0420 minutes, 4 secondskinds of validations are called type validation so overall these are the different different kinds of validation that you will encounter uh while you are
20:1320 minutes, 13 secondsdesigning apis and as I said these are not things that you should that you need to understand or you need to remember
20:2220 minutes, 22 secondsthese are the things that you just have to keep in your mind while you're designing your apis like how strict you want to be with your data
20:3120 minutes, 31 secondsand how strict you want to be with your validation Pipeline and how specific you want to be and since the title of the
20:3920 minutes, 39 secondsvideo also contains the term transformation let's talk about transformation now as I said before
Chapter 6: Data transformation techniques
20:4620 minutes, 46 secondsreaching before reaching our controller layer whatever data that is coming from
20:5320 minutes, 53 secondsthe user needs to go through this pipeline is called the validation and
21:0121 minutes, 1 secondtransformation pipeline now validation we have already understood which basically means uh confirming whatever
21:1021 minutes, 10 secondsdata that the a is expecting the user data satisfies that structure and validations can be as specific as
21:1721 minutes, 17 secondspossible and as lose as possible depending on the requirement now that is validation now transformation means we
21:2421 minutes, 24 secondswant to execute some operations on the data that is provided by the user depending on the success or failure of
21:3121 minutes, 31 secondsthe validation pipeline or any other default executions now that is a little complicated to get our heads around so
21:4021 minutes, 40 secondslet's see an example so in a typical pated API we send different different query parameters in the API in the query
21:4921 minutes, 49 secondsstring so we have this API the end point is let's say slash bookmarks is slash
21:5621 minutes, 56 secondsbookmarks and we want to send parameters these ones page as two and limit as
22:0422 minutes, 4 secondslet's say 20 these are called query parameters and since in the start of the
22:1022 minutes, 10 secondsvideo we talked about we should validate everything that is coming from the
22:1722 minutes, 17 secondsclient before it reaches our service layer before we execute any significant logic now we have to validate our query
22:2522 minutes, 25 secondsparameters so this is how we can Define our validation logic we want to say that
22:3122 minutes, 31 secondspage is a field uh which will be coming in the query parameter which is a number which is a number which should be
22:3922 minutes, 39 secondsgreater than zero and smaller than depending on your requirement let's say for in this case it can be should be
22:4622 minutes, 46 secondssmaller than 500 same way limit limit can should be uh greater than zero and
22:5322 minutes, 53 secondsit should be smaller than say 10,000 at a time only 10,000 data can be returned from the server these are our
23:0123 minutes, 1 secondrequirements now coming back we are saying page is a number which has to satisfy this constraint same way limit
23:0923 minutes, 9 secondsis a number which has to satisfy this constant but we already know that page and limit are query parameters and all
23:1723 minutes, 17 secondsthe query parameters are strings by default when they reach our server from the users browser or from any client
23:2723 minutes, 27 secondsthey are strings back by default because query parameter all the values in the query parameters are strings they don't
23:3523 minutes, 35 secondshave any other data type by default they can satisfy the structure of any other data type but their value will always be
23:4323 minutes, 43 secondsstring when they reach our server in this case what happens this is how we receive our data receive page as the
23:5223 minutes, 52 secondsstring to and limit as the string 20 from this now because of our validation
24:0024 minutesrequirements this fails this fails because we are seeing we are expecting a number the first requirement is it
24:0724 minutes, 7 secondsshould be number then we check the value whether it is greater than zero whether it is smaller than 500 etc etc but it fails on the first requirement because
24:1624 minutes, 16 secondsit is a string and the API fails and the user will get an error that page should be a string uh page should be a number
24:2524 minutes, 25 secondsbut we are receiving a string something like that depending on your error message syntax now in this case there
24:3224 minutes, 32 secondswas no error from the client because it is a query parameter of course all the fields all the values of the fields will
24:4024 minutes, 40 secondsbe in string format by default it is the server responsibility to transform this
24:4824 minutes, 48 secondsdata into a into our expected type you can also say it is the service
24:5424 minutes, 54 secondsresponsibility to cast the data type cast basically means forcing one data type to get converted into another data
25:0425 minutes, 4 secondstype so in this example we we have to cast a string data type into a number
25:1125 minutes, 11 secondsand then we can execute our validation requirements so this phase is called a transformation because the data that we
25:2025 minutes, 20 secondsare getting from the client has to go through some kind of changes before we can execute our validations it can be
25:2825 minutes, 28 secondsother way also after validation we can execute some operations to transform that data into a structure which is
25:3525 minutes, 35 secondsexpected by the server okay so this process of converting data into a desirable format is called
25:4325 minutes, 43 secondstransformation and usually we pair validations and transformation in a single pipeline so that the data layer
25:5125 minutes, 51 secondsthe input data layer all the logic in the input data layer stays in the same place and we don't have to look in
25:5925 minutes, 59 secondsdifferent different places to find out what all the requirements are and what are the operations that we are executing
26:0726 minutes, 7 secondson the data before doing any business logic all the requirements of our validations and all the operations that we are doing through transformation
26:1626 minutes, 16 secondsstays in one place which is called the validation and transformation pipeline now let's look at a few apis to get the
Chapter 7: Semantic validation demo
26:2426 minutes, 24 secondsidea of different different flavors of validations and transformation that we just talked about we have already seen
26:3126 minutes, 31 secondsthe syntactic validation in the demo that we saw earlier in this video we executed this API with different
26:3926 minutes, 39 secondsdifferent values and we got errors and we kept fixing those errors and we got a successful response of 200 basically we
26:4726 minutes, 47 secondshad to provide a string which satisfies an email structure we had to provide a
26:5426 minutes, 54 secondsphone number and we had to provide a date which has this this structure a valid date structure and after that the
27:0227 minutes, 2 secondsAPI was successful and this is an example of syntactic validation because we had to stick to particular structures
27:0927 minutes, 9 secondsof data it was email phone and date in this case it can be different different other kinds of data in the same way
27:1627 minutes, 16 secondslet's see what is semantic validations so let's execute this so we are getting this validation error and validations
27:2527 minutes, 25 secondsalso have this uh advantage that even if the client hits this API without any
27:3227 minutes, 32 secondsvalue they can get some kind of documentation with the errors that these are the fields that are expected in this
27:3927 minutes, 39 secondsAPI which the client is not providing so that is a very nice way of figuring it out if the API documentation is not
27:4727 minutes, 47 secondsavailable in the false place the error messages the validations error messages are a very nice way to figure out what
27:5427 minutes, 54 secondsare the expected fields and what are the expected values in those fields that the API is demanding from you okay in this
28:0328 minutes, 3 secondscase we sent an empty payload and we got these errors so the API is expecting two Fields one as date of birth which says
28:1228 minutes, 12 secondsis required and the second one is age it says expected number is none okay now
28:2128 minutes, 21 secondslet's provide these values to this API so the first field is date of worth and
28:2928 minutes, 29 secondsfor this let's provide a date 1995 the month is June and some random
28:3928 minutes, 39 secondsdate is 12 let's execute this and the date of birth was satisfied and now it says age is required so let's also
28:4728 minutes, 47 secondsprovide an age age is let's say 43 and when we send this the API is successful
28:5428 minutes, 54 secondsand we are getting the same value that we have sent now since this demo is about semantic validation let's change
29:0329 minutes, 3 secondsthese values instead of 1995 let's make it the year
29:1029 minutes, 10 seconds2026 as the date of birth and send this now we get this error that date of birth
29:1629 minutes, 16 secondscannot be in the future this is what uh we had talked about earlier the semantic validation checks that whether the value
29:2629 minutes, 26 secondsof a field makes sense or not in a semantic way since the date of birth of a person cannot be in the future we are
29:3329 minutes, 33 secondsthrowing this error for this field that date of birth cannot be in the future in the same way let's revert this and let's
29:4229 minutes, 42 secondsmake the age 430 instead instead of 43 let's make it 430 and then we get this that number must be less than or equal
29:5229 minutes, 52 secondsto 120 logical age for a person at this times is from 1 to to 120 even though a
30:0030 minutesoneyear old uh won't be hitting our APA but still they're accepting ages from 1 to1 that's why it's called semantic
30:0830 minutes, 8 secondsvalidation we are checking whether the values provided in different different fields make sense in a semantic way or
30:1530 minutes, 15 secondsnot okay in this one let's hit this this API is expecting three Fields one password another is password
Chapter 8: Complex validation scenarios
30:2330 minutes, 23 secondsconfirmation and the third one is married or not okay now let's provide these values password system called
30:3330 minutes, 33 secondsrandom and passord information another string and for merit
30:4330 minutes, 43 secondsmared say false and this let's hit this now this is another kind of validation
30:5030 minutes, 50 secondscheck that we usually do so in most of the platforms we have a password fi and
30:5830 minutes, 58 secondsa confirm password field just for security regions and to check the Integrity of the data whether the user
31:0631 minutes, 6 secondsuh has provided valid data or not so the requirement is always that the password
31:1331 minutes, 13 secondsconfirmation value should always match the password value right and since we are sending different different strings
31:2131 minutes, 21 secondsin these two Fields that's why the API is returning the error that passwords don't match for this field password
31:2731 minutes, 27 secondsconfirmation for the password field it is returning an error that string must contain at least eight characters that is the requirement of the password now
31:3631 minutes, 36 secondslet's fix this to satisfy the constraints we have six characters let's
31:4231 minutes, 42 secondsadd one more and let's copy this and paste this here so that these two Fields
31:4931 minutes, 49 secondsmatch and when we run this now it is true the IP is successful now what
31:5631 minutes, 56 secondshappens if we do m as true run this we get another error that the API is expecting another field called partner
32:0432 minutes, 4 secondsif the field married is true it says partner name is required when married is true so if we provide the value is true
32:1232 minutes, 12 secondswe also have to provide a name in the field partner because the user saying it is married let's provide another field
32:1932 minutes, 19 secondsjust called partner and some let run this and we get a successful response
32:2832 minutes, 28 secondswith all the fields that we have provided and in this particular example it is called complex because uh
32:3532 minutes, 35 secondsdepending on the requirements of the service layer we can Define our validation constraints in the first one
32:4332 minutes, 43 secondswe are saying that two Fields should have the same value that's what this constraint was about in the second one
32:5132 minutes, 51 secondswe are seeing the partner field is optional when married is false but if the married field is true
32:5832 minutes, 58 secondsthe user also have to provide another field called partner with the name of the partner so we can also do these
33:0533 minutes, 5 secondscomplex pipelines inside our validation pipeline when dealing with users data okay now moving on to our transformation
Chapter 9: Transformation demo
33:1333 minutes, 13 secondsexample let's run this and it says email phone date it requires three Fields so
33:2133 minutes, 21 secondslet's provide three Fields let's just copy this one from our earlier demo and
33:2833 minutes, 28 secondsand write it here let me send this okay and in order to see how the transformation Works in this particular
33:3533 minutes, 35 secondsAPI let's make this email change the cases of this email let's
33:4233 minutes, 42 secondssee a and in the and then when we run this we are getting this value now what
33:4933 minutes, 49 secondsI want to show here is the user is sending data in an unexpected format in a particular structure the structure is
33:5833 minutes, 58 secondsof an email but inside that it has lower case and it has upper case and in the phone number also it is it does not
34:0634 minutes, 6 secondsprovide the character plus before the phone number and and the date it provides this particular date structure
34:1334 minutes, 13 secondsand when we send this to server the server does some transformation it changes the data according to the
34:2034 minutes, 20 secondsrequirements of the service layer and because of that even though we sent the value of the email with different
34:2834 minutes, 28 secondsdifferent cases lower case and upper case when we got the value back it was in all lower case because the server in the validation pipeline it transformed
34:3734 minutes, 37 secondsthe value into lower case before doing any kind of executions on the data now that's the reason we got this email which is in all lower case in the same
34:4634 minutes, 46 secondsway for the phone field whatever value we sent in this field it added this character plus before the value and it
34:5534 minutes, 55 secondssent it back to us same with the field it calculated in a different format and send it back this is some example of
35:0335 minutes, 3 secondstransformation uh after the client send some data in the payload the server can do some kind of operations on the data
35:1035 minutes, 10 secondsto transform it into a different format for the convenience of the service layer or for the requirements of the service
35:1835 minutes, 18 secondslayer before performing any kind of executions on it in the same way let's run the example of type validations and
Chapter 10: Type validation demo
35:2635 minutes, 26 secondswhen you run this we get we the IPA is expecting four Fields one is string field one is number field one
35:3335 minutes, 33 secondsis arror field and one is Will so let's first provide all these uh values then we'll see what are the validation errors
35:4235 minutes, 42 secondsfirst one let's say string field string field and the string is something and
35:4935 minutes, 49 secondslet's just copy this and paste it this is a number field and this is an array
35:5635 minutes, 56 secondsfield and this is a bullan field and let's hit this API now this error is
36:0336 minutes, 3 secondsgone now the number field is saying expected number received string the array field is saying expected array received string same for the bullan
36:1136 minutes, 11 secondsfield now this is an example of type validation that's why because we're showing a demo of how the server can enforce different different data types
36:1936 minutes, 19 secondsfrom the client so in order to fix these errors we make this some valid number
36:2636 minutes, 26 secondslet's say 10 and when you hit this that is gone we have an array and bullan errors this we can send an error we can
36:3436 minutes, 34 secondssend an array with value one and two and for the Boolean field we can send false
36:4236 minutes, 42 secondsand now when we run this we are getting more errors which says inside the array field the element zero it is expected to
36:5236 minutes, 52 secondsbe a string but we are sending numbers now to fix this let's make this strings string now when we run this we are
37:0037 minutesgetting all the values that we had provided the string field has string value the number field has number value
37:0737 minutes, 7 secondsthe array field has array value but for each element of the array we can also enforce different validation constants
37:1537 minutes, 15 secondswhich in this case was each element should be of type string and in the last one it is a bullan type okay either true or false and the last thing that I want
Chapter 11: Frontend vs backend validation
37:2437 minutes, 24 secondsto bring into attention is this concept sometimes there are confusions and people sometimes do this mistake of
37:3337 minutes, 33 secondsreplacing front end validation with backend validation okay this mistake happens because usually in a typical
37:4237 minutes, 42 secondsplatform we have forms and inside forms we do some kind of validation for example let's say we have this form we
37:5137 minutes, 51 secondshave this form and there is a field called name and it's an input box and the user has to type some name
37:5837 minutes, 58 secondsand if it's valid if the name satisfies whatever requirements that we have
38:0638 minutes, 6 secondseither the minimum or maximum number of characters or the data type matching whatever else it is if it is successful
38:1338 minutes, 13 secondsthen when the user clicks on the submit button we call the AP if the validation is not successful we show some errors in
38:2238 minutes, 22 secondsthe form itself that this data type is does not satisfy our constraints and when it does satisfy the constraints we
38:3038 minutes, 30 secondscall the AP and the back end does whatever stuff that it needs to do right
38:3638 minutes, 36 secondsnow the thing to keep in mind is for all interactions for all apis we need both
38:4338 minutes, 43 secondsthe front end validation and the server side validation our backend validation because front end validation the reason
38:5038 minutes, 50 secondswe use frontend validation is for ux which means user experience frontend validation is not for security or data
38:5938 minutes, 59 secondsIntegrity it is for user experience we want to give some immediate feedback to the user that something is wrong with
39:0739 minutes, 7 secondsthe data and the data that we are expecting does not match the data that you have provided it is not about
39:1539 minutes, 15 secondssecurity backend validation which we do that is for security and data integrity
39:2539 minutes, 25 secondsthat's the reason it does not matter what kind of validations your front end does whether it does or whether it
39:3239 minutes, 32 secondsdoesn't because a typical server can have different different clients it can have a uh very convenient web app which
39:4139 minutes, 41 secondscan do different different types of validation but as we saw it can also have a API client based interface for
39:4839 minutes, 48 secondsexample something like Postman or something like insomnia right there there is no concept of validation right because we are directly interacting with
39:5639 minutes, 56 secondsour apis there is no front-end interface that acts as a proxy to our API which acts as a user interface right in that
40:0540 minutes, 5 secondscase there is no front- end validation at all so if the backend depends on the front end validation for security
40:1340 minutes, 13 secondspurpose or for the data Integrity purpose our server will break when the client changes that's why this is a very
40:2140 minutes, 21 secondsimportant concept when we are talking about validation and transformation it does not matter what the client is when you're designing your apis you have to
40:3040 minutes, 30 secondsbe as strict and as specific as possible in your server side validation logic without thinking of what the client
40:3940 minutes, 39 secondsvalidation will look like because as I said client validation is for the user experience but server validation is for security and data Integrity now for all
40:4840 minutes, 48 secondsthe API examples that we saw earlier in the API client insomnia we also have a we also have a complimentary front end
40:5640 minutes, 56 secondsinterface to deal with those apis for all the different different types syntactic semantic type uh transformation and complex now let's see
41:0541 minutes, 5 secondshow front end and backend validations work together now inside this let's provide some email let's say some email
41:1541 minutes, 15 secondslet's provide wrong values first then we can see whether it works or not the phone number also let's provide some 1 2
41:2341 minutes, 23 seconds3 4 5 and date we already have a date set Lector so we can choose any date now
41:3041 minutes, 30 secondslet's do submit in this case we did not make any API calls yet because the front end detected that there is something
41:3841 minutes, 38 secondswrong with this field and it is a front end side validation it is the client side validation now to satisfy this we have to make this a proper email we can
41:4741 minutes, 47 secondsWR this gmail.com and then when we do submit we do a proper API call and when we see the
41:5541 minutes, 55 secondspayload it is sending the this and in the preview it is getting this and it is a getting a 200 response is a success
42:0342 minutes, 3 secondsresponse this is how client side validation and server side validation work together the client side validation
42:1042 minutes, 10 secondsprovides a proper user experience provides immediate feedback to the client to the user and the server side
42:1842 minutes, 18 secondsvalidation performs different different Security checks and it is a mandatory validation which has the purpose of
42:2642 minutes, 26 secondssecurity and data Integrity but the front endend validation has the purpose of user experience and providing immediate feedbacks now that's pretty
42:3442 minutes, 34 secondsmuch all there is to talk about validations and transformation it's not a very complex topic or a very large
42:4142 minutes, 41 secondstopic just a set of rules and guidelines to follow when you are designing your apas

Sync to video time
```
