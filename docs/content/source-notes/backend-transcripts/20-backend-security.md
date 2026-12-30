# Video 20 — Backend Security: Everything You Need to Know

- Creator: Sriniously.
- Playlist entry/source label: 20 / 20 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 2:50:03 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `ca69bc54-516c-49d6-8adc-3a95afc14a39`), including 14 chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: Introduction to Security
0:000 secondsToday I want to talk a little about security. I don't have to mention this but from the name you can derive that
0:088 secondssecurity of an application and in our context security of a backend application is one of the most important
0:1616 secondsthings that you as an engineer should be aware of. I'm not saying that all the other topics that I covered in this
0:2323 secondsplaylist are not important, but security is something which if you don't pay a lot of attention to has a lot of destructive effects on your application.
0:3333 secondsDestructive financially and when it comes to your business, when it comes to your resources and in turn everything boils down to money and finance. But
0:4242 secondssecurity itself is a huge domain. You can talk about different aspects of security depending on which context
0:5050 secondsyou're talking about. We can talk about browser security which will talk a lot about HTML and your cookies, local storage, all these different components
0:5858 secondswhere vulnerabilities can arise. We can also talk about your network security which means the transition layer with
1:061 minute, 6 secondsthe HTTP, HTTPS and your encryption, compression all these components come. We can also talk about server security.
1:151 minute, 15 secondsI'm not talking about backend security where we are only concerned about our app our particular code base and our
1:231 minute, 23 secondsparticular process which will be running inside an operating system. When I say server security I mean the operating system in itself when we deploy a
1:311 minute, 31 secondsbackend code in a server we deploy our particular application which runs in a process inside an operating system. So
1:401 minute, 40 secondsthat operating system itself has a security context. You can talk about that also. And obviously we can also
1:471 minute, 47 secondstalk about our back end which means all the vulnerabilities that can arise because of our app because of the code that we have written in our back end.
1:581 minute, 58 secondsAnd if you start to tackle and if you start to discuss security in all these context, it quickly goes out of the
2:072 minutes, 7 secondsscope. You don't need to know all these things about security. Of course, it is always better if you are aware of these
2:152 minutes, 15 secondsthings. If you are interested in these things, there are a lot of reading materials that you can find with just a simple Google search. But for this video
2:232 minutes, 23 secondswhere we mostly talk about practical things where we mostly talk about things that are in the context of backend
2:312 minutes, 31 secondsengineering. In this context we have to limit ourselves to a particular set of vulnerabilities a particular set of
2:402 minutes, 40 secondsrules that we should follow to ensure security of our application. And the last thing that I want to mention before
2:472 minutes, 47 secondswe start this video is the aim the purpose of this video is not to teach you all the different fancy security
2:552 minutes, 55 secondstechniques in one video so that you can just go ahead and implement all of them in your application starting from tomorrow. That is obviously not going to
3:033 minutes, 3 secondshappen. As I have mentioned security is a vast domain and you have to do a lot of reading yourself. You have to do a
3:103 minutes, 10 secondslot of research. We have to build the mindset to build a truly secure application. That sentence itself does not make any sense because no
3:193 minutes, 19 secondsapplication can ever be truly secure. As technology evolves, as our libraries evolve, as our programming languages evolve, there will always be security
3:283 minutes, 28 secondsvulnerabilities. But anyway, we have to try our best. So the purpose of this video is not to teach you fancy security techniques. As I have already mentioned
3:363 minutes, 36 secondsin my authentication and authorization video, the goal of this video is to make you paranoid about your application,
3:443 minutes, 44 secondsabout the code that you write and give you a mindset to always keep security in the back of your head whenever you are
3:533 minutes, 53 secondscreating any kind of application. So that is the purpose that is the goal of this video. Of course, we are going to talk about a lot of security threats, a
4:014 minutes, 1 secondlot of security based techniques to prevent all these threats. We'll also look at a few demos to understand how it
4:084 minutes, 8 secondsworks on code level etc etc. But again if I miss some major component when it comes to security if I miss talking
4:164 minutes, 16 secondsabout a major threat or some best practice then as I've said security is huge and as long as you are able to get
4:264 minutes, 26 secondsthis mindset that always keep security at the back of your head whenever you are writing code then I will consider this video as successful. So with that
4:354 minutes, 35 secondswe can start. One of the things that I have thought a lot about structuring this video is I don't want to list and I
Chapter 2: Injection Attacks Overview
4:434 minutes, 43 secondsdon't want to talk about a fixed list of very abstract vulnerabilities because
4:494 minutes, 49 secondsthat never works. Instead what I want to do is I want to give you a glimpse of how to think like an attacker. I don't
4:594 minutes, 59 secondswant to use the word hacker because there is a lot of cringe already associated with the word. So we are going to use the word attacker for this.
5:075 minutes, 7 secondsAnd the fact is these attackers, people who wish harm upon your application in
5:145 minutes, 14 secondsany way possible, they don't really care about the framework, the library, the programming language that you have
5:225 minutes, 22 secondswritten. They only care about this one question. The question is where did the developer make an assumption? That is
5:305 minutes, 30 secondsthe most important question and we are going to pay a lot of attention to this question to find out why this question is so important especially in the
5:395 minutes, 39 secondscontext of security because every single vulnerability that we are going to talk about in this video it all comes down to
5:485 minutes, 48 secondsthat single thing. A developer assumed that the input coming from the user coming from the front end would be
5:565 minutes, 56 secondsclean. Or they assumed that the user was who they said they were. Or they assumed
6:036 minutes, 3 secondsthat the request that they are receiving on their server on their back end was coming from their front end the front
6:116 minutes, 11 secondsend that they are supposed to serve. And they assume that no one would open the network tab like this. and no one will
6:196 minutes, 19 secondsjust take a look at the network calls and no one will try to modify the parameters. Of course, these assumptions
6:276 minutes, 27 secondsthey feel reasonable when you are building under deadline, right?
6:316 minutes, 31 secondsEspecially in startups, there is always a deadline. You want to ship features as fast as possible. You want to meet the
6:396 minutes, 39 secondsclient's requirements as fast as possible. In that environment, it is perfectly reasonable to make all these assumptions because you are always
6:486 minutes, 48 secondsthinking in the happy path. The user will always fill the form correctly, the way that you are expecting them to. They
6:566 minutes, 56 secondswill always click the right buttons and they will always navigate your app the way they are meant to. But unfortunately
7:057 minutes, 5 secondsattackers again people who wish harm upon your application they don't use your app the way you want them to. They try to poke at every single boundary.
7:167 minutes, 16 secondsThey try to modify. They try to break every single input and they try to guess every one of your assumptions. So by the
7:247 minutes, 24 secondsend of this video, you'll have a mental model for thinking about security that will stick with you regardless of what language or framework that you're using.
7:357 minutes, 35 secondsIt can be Go, it can be Python, it can be NodeJS, it can be Rust, does not matter. You'll always start questioning
7:427 minutes, 42 secondsthis question which is what could go wrong here in terms of security every time you write code. With that, let's
7:507 minutes, 50 secondsjump into our first kind of attacks that I want to talk about, which are say injection attacks. Now, injection
Chapter 3: SQL Injection Deep Dive
7:587 minutes, 58 secondsattacks, I'll come back to why we are calling them injection attacks, but they have been around for decades now. And
8:068 minutes, 6 secondsand they're still very common and they all share the same root cause. And once you start looking at the root cause,
8:148 minutes, 14 secondsonce you start understanding the root cause, you'll start understanding an entire category of vulnerabilities. So
8:228 minutes, 22 secondslet's start with a very fundamental truth, a very fundamental fact which is your application speaks multiple
8:318 minutes, 31 secondslanguages. So if let's say this is our app and let's say here we have database
8:408 minutes, 40 secondsand this side we have browser and in this side let's say we have operating system. We have our app let's say this
8:498 minutes, 49 secondsis our backend application and at all times we have to imagine that our application speaks multiple languages
8:588 minutes, 58 secondsfor multiple contexts. When our app, our back end tries to query some data, tries
9:059 minutes, 5 secondsto insert some data, tries to delete some data, any kind of interaction with data, it tries to speak to a database,
9:139 minutes, 13 secondsright? It is a kind of interaction and for that it uses the language SQL. Same way assuming that our back end also
9:219 minutes, 21 secondsdeals with sending static assets like JavaScript or HTML or CSS, then it also
9:279 minutes, 27 secondsspeaks these languages, right? HTML and CSS and whenever our back end needs to
9:359 minutes, 35 secondsperform some task in the context of operating system let's say it wants to open some kind of file which deals with
9:429 minutes, 42 secondsthe system calls which are governed by the operating system then it speaks the language of shell shell script if you're
9:509 minutes, 50 secondsaware of so of course there will be other categories here depending on how big your back end is but the point is at
9:589 minutes, 58 secondsall times Your back end speaks multiple languages in multiple contexts and each one of these languages. They have their
10:0610 minutes, 6 secondsown grammar and their own set of special characters, their own way of separating commands from data. And this is where most of the vulnerabilities come from.
10:1810 minutes, 18 secondsLet's say we are as a user, we are here because we interact with our back end through browsers, right? Here is a user.
10:2710 minutes, 27 secondsMost of the time the vulnerabilities arise because a user speaks one language. Let's say this is HTML,
10:3410 minutes, 34 secondsJavaScript and CSS because we mostly talk to browsers, right? Whenever a user speaking one language tries to cross the
10:4310 minutes, 43 secondsboundary of another language from starting from here, we interacted through browsers and the browser interacted with our back end. And when
10:5210 minutes, 52 secondsthis language tries to cross the boundary and starts entering this boundary or this boundary in those cases
11:0011 minutesmostly vulnerabilities appear and we'll talk about what we call them but skill injection excss attacks these are one of
11:0711 minutes, 7 secondsthe examples of when vulnerabilities arise because of one user crossing the boundary from one language to another
11:1511 minutes, 15 secondsbecause the input from the user in one particular language they can mean some kind of special command some kind of
11:2211 minutes, 22 secondsspecial character in the other language and that is the root cause of most of these injection based attacks. So let's
11:2911 minutes, 29 secondstalk about one of the most dangerous and also common injection attacks which is SQL injection. Okay, for this let's
11:3811 minutes, 38 secondsimagine a simple login page. We have a login page here. We have the email field. We have the password field and
11:4511 minutes, 45 secondsthis is running in our browser. This is governed by our browser. This is our front end and this is going to talk to
11:5311 minutes, 53 secondsour server which in turn is going to talk to our database DB. This is our setup. The user enters the email and the
12:0312 minutes, 3 secondspassword. Your server receives these two fields email and password. It makes a request to your database to find if the
12:1212 minutes, 12 secondsuser exists for this and it checks whether the password is matching or not.
12:1712 minutes, 17 secondsIf it does then it returns a response right very straightforward. Now what we want to do we want to zoom in on what
12:2512 minutes, 25 secondsexactly is the database query here. So let's say this is the database query that got executed. This is the database
12:3412 minutes, 34 secondsquery. If you are familiar with SQL that is great. It is a very straightforward SQL query. We want to fetch all the
12:4112 minutes, 41 secondsusers whose email is matching this particular user input. whatever we are receiving from the user. But if you are
12:4812 minutes, 48 secondsnot familiar with SQL, this basically means that our server is asking our database that give me the user with this
12:5612 minutes, 56 secondsparticular email address, whatever email address that the user has sent us through our front end. If the developer who is building this query by
13:0413 minutes, 4 secondsconcatenating strings here the way that is done here by concatenating strings
13:1113 minutes, 11 secondstaking the query template and just dropping the user input here inside the query then we have a huge problem. Now
13:2013 minutes, 20 secondsto understand that problem let's first discuss the happy path. As I have already mentioned, most of the times we
13:2813 minutes, 28 secondsassume the happy path. The users are going to act like the way we are expecting them to. So let's first do
13:3513 minutes, 35 secondsthat. The user comes, let's say the user's email address is Alice atgmail.com.
13:4413 minutes, 44 secondsThey type their email and they type their password or whatever the password is and they send it to our server. Now
13:5113 minutes, 51 secondsgiven this particular SQL query, we paste it here. When our server receives
13:5813 minutes, 58 secondsthis particular email address, what we do? We take this email and we inject it here. Now this will become Alice whatever@gmail.com.
14:0914 minutes, 9 secondsThe server constructs this particular SQL query. It sends to our database and the database is able to find a user with
14:1614 minutes, 16 secondsthis particular email. It returns it and the server finds the user and allows the user to login. Right? That is our happy path. Everything works perfect. We don't
14:2514 minutes, 25 secondshave to worry about anything. Now let's talk about not so happy path which is the attempt of our attacker. So instead
14:3314 minutes, 33 secondsof typing a very valid email, what the attacker does? They do something like this. They type a single quote. Then they type the word or. Then a space.
14:4614 minutes, 46 secondsThen another single quote. Inside there is one. Another single quote. Equals to another single quote. There is one.
14:5314 minutes, 53 secondsAnother single quote. Then hyphen hyphen. This is the input that the attacker types in the email field and
15:0015 minutesthey send it to our server. Now what happens? As usual, the server takes this input and inserts it into this whatever
15:0915 minutes, 9 secondstemplate that it is constructing for the database query. In order to understand this, let's go to a DB explorer which
15:1815 minutes, 18 secondswill be much clearer. This is our template for the first case when we are talking about our happy path. This is
15:2515 minutes, 25 secondswhat it becomes. Let's add a colon here and here select star from users where
15:3215 minutes, 32 secondsemail this becomes let's comment this out just for our reference and this
15:3915 minutes, 39 secondsbecomes after constructing the query becomes alisgmail.com
15:4515 minutes, 45 secondsthis was our happy path same way let's copy template and paste it here now let's talk about what the attacker did
15:5415 minutes, 54 secondsafter constructing the query this is what the query will become. We already had a pair of single quotes here which
16:0116 minutes, 1 secondwas added by the server. Now what happens inside that we concatenate whatever the input that we're receiving for the email. Now what the attacker did
16:1016 minutes, 10 secondsfirst they typed a single quote single quote then space let's type space it was
16:1716 minutes, 17 secondsor then single quote 1 equals to single code 1 then space hyphen hyphen. Right?
16:2616 minutes, 26 secondsThis becomes our final query. When we take this this whole thing and we insert
16:3216 minutes, 32 secondsinside our template where we fetch the user information. In order to test this out, let's go ahead and create a table
16:4116 minutes, 41 secondscalled users. Users, it will have two columns. Let's call the first one name with the data type text and the second
16:4916 minutes, 49 secondsone will be email. Again, text. Let's end the statement here and let's go ahead and run it. This table is created.
16:5616 minutes, 56 secondsNow let's insert some data into this table. Insert to users name email. The
17:0417 minutes, 4 secondsvalues will be first set is going to be Alice with the email alice atgmail.com.
17:1217 minutes, 12 secondsThe second set will be the name Bob with the email Bobgmail.com.
17:1917 minutes, 19 secondsOkay. End this with a semicolon. And let's run this. We have inserted two rows and if we do a refresh here and
17:2717 minutes, 27 secondscheck in our users table. Let me try to increase the font for this data table.
17:3417 minutes, 34 secondsLet's make this yeah should be fine.
17:3717 minutes, 37 secondsPadding also sidebar also. Let's increase it. And a little bit of padding. This is too much.
17:4617 minutes, 46 secondsAnyway, this should do it. Let's make this a little bigger. Great. Now we have a users table with two users named Alice
17:5417 minutes, 54 secondsand Bob with the email alice@gmail.com and bobgmail.com. Now going back to our SQL query. If we run this query, this
18:0318 minutes, 3 secondsparticular query, let's go ahead and run this. We are getting this particular row as a result. Since we are saying give us
18:1118 minutes, 11 secondsall the users from the users table where email matches this exact string which is alice@gmail.com. That's why we are
18:1918 minutes, 19 secondsgetting this row with all the columns as a result. Now this one is our malicious query which if you go back to our board.
18:2618 minutes, 26 secondsThis was our template and what it does it takes the user input and inserts it in between a pair of single quotes. And
18:3518 minutes, 35 secondssince the user passed this particular statement which is single quote or 1 equals to 1 and hyphen hyphen we take that and insert it into our template.
18:4618 minutes, 46 secondsThis is what the query becomes. And what happens if we run this? Let's go ahead and run this. We got all the rows in our
18:5418 minutes, 54 secondsusers table. Both Alice and Bob, even though the user did not pass any email, but they were able to get a list of all
19:0219 minutes, 2 secondsthe users in our database including their email address. Now let's understand what exactly happened here.
19:0819 minutes, 8 secondsStarting from our template, our query template. This is what it is in the first part which is select star from
19:1619 minutes, 16 secondsusers where email equals to single quote. Okay. And opening single quote.
19:2019 minutes, 20 secondsAfter this point, this is the user's input. This is what gets dropped in. And if we take a look at this input, the
19:2919 minutes, 29 secondsfirst character is a single quote. And since the first character is a single quote, what it does? It closes this
19:3619 minutes, 36 secondsparticular pair. Since we already had a single set of single quote and combined with the single quote coming from the
19:4619 minutes, 46 secondsmalicious input. Now this pair is complete. Now what this statement becomes? This statement becomes select star from users where email equals to an
19:5519 minutes, 55 secondsempty string. This is the first part of the statement which is a complete logic.
19:5919 minutes, 59 secondsWe want to fetch all the emails from our database where email equals to an empty string. Of course, email will not be an
20:0720 minutes, 7 secondsempty string in our database, but that's what leads us to our second part of the statement. Then we have an or statement.
20:1420 minutes, 14 secondsAnd as the name suggests, or simply means either this or this, right? This first part is the left side of or and
20:2320 minutes, 23 secondsthis one is the right side of or. So let's take a look at the right side of or. We have one equals to one. not one
20:3020 minutes, 30 secondsas a number one as a character since they are inside single quotes which basically says that is the string one
20:3720 minutes, 37 secondsequals to the string one and the answer is obviously yes so this part of the statement becomes true and then there is
20:4520 minutes, 45 secondsanother clever part which is two hyphens and we use two hyphens in SQL to comment out whatever comes after that in that
20:5320 minutes, 53 secondsline and since we have a pair of hyphens here whatever comes after this which is a single quote that gets commented out.
21:0121 minutes, 1 secondIf they did not provide this pair of hyphens, then this will throw an error because there's an extra single quote
21:0821 minutes, 8 secondshere which obviously creates a syntax error in SQL. Now what happens to our final query? This part was the left part
21:1621 minutes, 16 secondsof the or and this is the right part of the or. Now if you translate it into English what it means what it is trying
21:2421 minutes, 24 secondsto say is return me all the users from our database whose email is empty string which is obviously false or when 1
21:3221 minutes, 32 secondsequals to 1 which is always true since one part of the or statement is true.
21:3821 minutes, 38 secondsThis whole statement becomes true. That is the clever part of this injection.
21:4221 minutes, 42 secondsAnd since this whole statement becomes true this part executes. Now essentially what it becomes if we come here let's say we copy this and we paste it here.
21:5321 minutes, 53 secondsLet's say comment it out. If we take this statement this whole statement and make this true and we close it and we
22:0122 minutes, 1 secondrun this then we get all the rows in our database from the users table. And if you want to shorten it even a little
22:1022 minutes, 10 secondsmore since this is only a true condition here which is a constant rule, we can take this also and paste it here. Let's
22:1822 minutes, 18 secondscomment this out. And we can just go ahead and remove this part. And if you run this select star from users which returns all the users from our database.
22:2722 minutes, 27 secondsSo the idea behind writing this malicious input is tricking our string concatenation logic into taking a set of
22:3622 minutes, 36 secondscharacters which when combined with our string combined with our SQL template which is selecting a set of users from
22:4322 minutes, 43 secondsour database that creates a constant true condition which in turn makes the whole statement exclude the where part
22:5222 minutes, 52 secondsand it essentially becomes select star from users. That's why the attacker is able to get all the users from our
23:0023 minutessystem with this input with just a single set of malicious characters. The characters themselves are not malicious.
23:0823 minutes, 8 secondsWhen combined with our SQL template, they become malicious with just this set of characters. They were able to fetch
23:1623 minutes, 16 secondsall the users from our databases. And since in our case, the users table only has name and email. But in a production
23:2523 minutes, 25 secondsdatabase, users table usually has a lot of fields. Fields like hashed, passwords, addresses, phone numbers, and
23:3323 minutes, 33 secondslot of sensitive user informations. But that is still not as harmful as the next one. So imagining the same statement,
23:4223 minutes, 42 secondsthe same SQL template. Let's get rid of this and let's remove the comment here.
23:4823 minutes, 48 secondsInstead of passing this, what if they changed their command and made it more harmful? What they can do? So let's
23:5723 minutes, 57 secondsremove this part. This is our essentially the template. Whatever the user passes, we are embedding it inside
24:0424 minutes, 4 secondsthis. So starting from here, let's say they again did the same trick which is passing a single quote. Now this part is
24:1224 minutes, 12 secondscomplete. So whatever they pass in the next part that becomes their primary attack command and after this let's say
24:2124 minutes, 21 secondsthey passed a semicolon then they passed this drop table users and then another
24:2924 minutes, 29 secondssemicolon then again hyphen hyphen so that this part gets commented out and it does not throw a syntax error or there
24:3824 minutes, 38 secondsare no other conditions after this statement which is messing with their attack command. Now tracing this part
24:4524 minutes, 45 secondswhat it essentially becomes if you can guess which is very straightforward.
24:4924 minutes, 49 secondsThis part of the query is obviously select star from users where email uh is an empty string. That part is not going
24:5624 minutes, 56 secondsto become true because email is not going to be an empty string because usually we have a not null constraint on our email fields. But this part, this
25:0625 minutes, 6 secondsstatement when it's executed, this completely deletes the users table from our database. We'll talk about how to
25:1425 minutes, 14 secondsmitigate this. Of course, the first obvious thing is parameterized queries which we'll talk about just after this.
25:2025 minutes, 20 secondsBut the second obvious prevention for this is usually in our application code in our backend code when we establish a connection to our database to interact
25:2925 minutes, 29 secondswith our database to perform operations like create update delete and insert etc. The credential that we use the user
25:3825 minutes, 38 secondsand password with which we connect to our database that user should only be given permissions for DML queries which
25:4725 minutes, 47 secondsmeans data manipulation queries. data manipulation queries as in insert queries, update queries, delete queries.
25:5425 minutes, 54 secondsThese statements which are called DDL queries which is data definition language which can alter or delete actual tables from our database. Of
26:0326 minutes, 3 secondscourse, when we run this, this will return a successful response which is an empty set of rows. But this part will
26:1126 minutes, 11 secondsnever run which means our users table is not going to get deleted. And the reason as you can see the query one returns
26:1826 minutes, 18 secondsokay but our users table even if you do a refresh it's still there and the data is still present and the reason it did not run was because we pasted this
26:2726 minutes, 27 secondsinside our DB explorer which is table plus and it was not from an actual program table plus whatever driver since
26:3526 minutes, 35 secondsit's proprietary we do not know exactly what database driver they use for postris but most of the modern drivers
26:4326 minutes, 43 secondsthey have all these safety mechanisms so that they by default block these backtoback SQL statements. So only the
26:5126 minutes, 51 secondsfirst one runs. This one gets disabled because SQL injection has been a classic vulnerability since decades. A lot of
26:5926 minutes, 59 secondstools, a lot of drivers and database ecosystem tools. They have a lot of safety mechanisms to disable behaviors
27:0727 minutes, 7 secondslike that. But if you're using some older version of a database driver or a database driver which does not have all these security mechanisms then this
27:1627 minutes, 16 secondsstatement will actually work and your users table will get deleted. And judging by this pattern you can already
27:2427 minutes, 24 secondsimagine an attacker with the correct set of skills and intentions. They can do a
27:3027 minutes, 30 secondslot more creative attacks lot more damage to your wagon and your database.
27:3627 minutes, 36 secondsuh they can do things like use union statements to extract data from other tables, other sensitive tables like
27:4327 minutes, 43 secondspayment information. They can also use database specific functions to read files from your server's file system.
27:5127 minutes, 51 secondsAnd in some configurations, they can also execute operating system commands to the database. So there is a lot of
27:5927 minutes, 59 secondsattack surface here. That's the reason SQL injection has been one of the most destructive vulnerability since decades.
28:0728 minutes, 7 secondsNow going back to our initial explanation of what exactly is an injection attack mentioned that
28:1428 minutes, 14 secondsinjection happens when languages cross other languages boundaries inside a ecosystem ecosystem of browsers,
28:2328 minutes, 23 secondsservers, databases and other tools. Now looking at our SQL query, if we apply
28:2928 minutes, 29 secondsthat theory here, SQL or SQL, it is a language where certain characters have
28:3628 minutes, 36 secondsspecial meaning. The single quote here we use to represent a string. Whatever comes inside a single quote, a pair of
28:4428 minutes, 44 secondssingle quote, that is treated as a string. The semicolon here that is used to separate two different statements. If
28:5228 minutes, 52 secondsa semicolon comes inside an SQL statement, that means that statement is over and the next statement starts
28:5928 minutes, 59 secondsexecuting. The double dash here, this means whatever comes after that will be treated as a comment and SQL will not be
29:0629 minutes, 6 secondsexecuting whatever command is there after the double dash. Same way keywords like or, drop, where, all these things
29:1529 minutes, 15 secondsthey have a specific meaning. And when we concatenate our SQL string or SQL template with whatever coming directly
29:2429 minutes, 24 secondsfrom user input there what we're saying that we are trusting that the input does not contain any of these special characters which is of course asking for a lot and it is an impossible situation.
Chapter 4: Parameterized Queries (Prevention)
29:3629 minutes, 36 secondsEven if the user input is not malicious, we cannot guarantee that a benign user, a user who is clueless, they will not
29:4429 minutes, 44 secondstype all these special characters inside the input box. We are just assuming that it's all data. And that is the essence
29:5129 minutes, 51 secondsof all injection attacks. This part that we treated as data and this part which
29:5829 minutes, 58 secondswas supposed to be code but due to the overlapping meanings of special characters this thing also became a part
30:0730 minutes, 7 secondsof our code which was supposed to be our data. So in a way if you want to explain
30:1430 minutes, 14 secondsthe meaning of injection attacks it all boils down to this confusion between code or data treating data is code or
30:2330 minutes, 23 secondscode as data that's where a lot of injection based attacks are born from.
30:2930 minutes, 29 secondsSo how do we actually fix this? The answer to that is parameterized queries and they're also called prepared statements. And this is how they look.
30:3930 minutes, 39 secondsIf we take this statement and copy it here, instead of doing this string concatenation where we are taking two
30:4630 minutes, 46 secondssingle quotes and we are just pushing whatever comes from the user inside this pair of single quotes, instead of doing
30:5330 minutes, 53 secondsthis, what if we remove this whole thing and we wrote something like dollar one and while we are executing this whole
31:0231 minutes, 2 secondsthing, what we do usually, so let's say we store this whole thing inside a variable on statement equals to this
31:1131 minutes, 11 secondswhole thing and we also add a pair of quotes here whether single quote or double quote that's on you and your
31:1931 minutes, 19 secondslanguage and while executing what we do we have a DB instance or a pool instance whatever do we have let's call it
31:2831 minutes, 28 secondssomething like DB and we call an execute method whatever your uh database driver offers or a query method a debuted query
31:3631 minutes, 36 secondsa pass the statement in the first parameter. In the second parameter, we pass the slots. Whatever slots that are
31:4431 minutes, 44 secondssupposed to go inside this query. I'll explain that in a bit. Let's say here we pass the user input. Okay. Now, let's
31:5231 minutes, 52 secondsmake this a little bit bigger. Let me change the color of this and also the color of this so that we can differentiate what is the actual query and what is the code. Let me write.
32:0232 minutes, 2 secondsOkay. Now the whole idea of parameterized query is to separate the query from the user data. The user data
32:1132 minutes, 11 secondsin the sense whatever data that we are receiving dynamically during runtime during the execution of our program the
32:1832 minutes, 18 secondsdata that we do not have the knowledge of while we are writing the code or while our code is compiling. So instead
32:2532 minutes, 25 secondsof building one string with everything mashed together, we send two things to our database. Here if you take a look
32:3332 minutes, 33 secondsthis is our DB instance pool instance whatever you want to call it. This part will differ from language to language from FMA to framework. So this part we will ignore the syntax we'll ignore.
32:4432 minutes, 44 secondsLet's focus on this part. This practice is usually common between all kinds of drivers and all kinds of ORMS. So you'll be able to relate this statement. Okay.
32:5432 minutes, 54 secondsNow focusing on our actual query template or our actual query statement.
33:0033 minutesthe first part from starting from here to here. Previously where we were concatenating this part with the user
33:0733 minutes, 7 secondsinput what we did we wrote our first part as it is as it was before select star from users where email equals to
33:1433 minutes, 14 secondsdash. Okay this part contains no user data. This usually contains the tables that we are selecting from whatever
33:2133 minutes, 21 secondsconditions that we are checking and whatever operations that we are performing things like update etc. And in this case this is a select statement.
33:2933 minutes, 29 secondsno user data whatsoever. The second part comes where we have a slot or the actual values or the place the slot or the
33:3833 minutes, 38 secondsempty box where the user data will go eventually and we call these parameters because parameters in the programming
33:4533 minutes, 45 secondslanguage jargon means a slot where eventually data will be pushed in.
33:5033 minutes, 50 secondsEventually data will be filled in. Now that we have our statement ready, we have a slot reserved here. When we
33:5733 minutes, 57 secondsactually execute this statement, we pass these two things to our database. The first part, we pass this whole
34:0434 minutes, 4 secondsstatement. The statement that our database is supposed to execute. In the second parameter, we pass the actual
34:1134 minutes, 11 secondsvalue. So this user input, this might be coming from a query parameter from our HTTP endpoint. Now we take that and we
34:2034 minutes, 20 secondsdirectly inject it here. And this in turn will be injected in this parameter.
34:2534 minutes, 25 secondsthis query parameter or this empty slot and if we take this statement let's paste somewhere here with the color this
34:3434 minutes, 34 secondsso eventually this statement becomes this thing whatever data whatever user data whatever data that we pass into a
34:4234 minutes, 42 secondsparameter now this in turn becomes this which is let's say the user typed alice
34:4934 minutes, 49 secondsatgmail.com right this is what the query becomes in At the end, the database takes this
34:5734 minutes, 57 secondspart, this statement, and it knows that since it encountered a phrase where there is a dollar sign in front of the
35:0535 minutes, 5 secondsphrase, it is treating this part as a slot. And what it did, it took the second argument that we passed into the
35:1335 minutes, 13 secondsquery function. It took that and it injected that into this into this slot.
35:1735 minutes, 17 secondsNow if you ask what is the difference between this method and the previous method where we were concatenating string which was more intuitive and
35:2535 minutes, 25 secondswhich was more easy in fact the difference is when the database construct this query by taking our
35:3335 minutes, 33 secondsstatement and all the arguments this part whatever it inserts into this slot this is purely treated as data. There is
35:4135 minutes, 41 secondsno confusion between data and code which is usually the source of all kinds of injection attacks. Now that possibility
35:4835 minutes, 48 secondsis gone because if we take the initial malicious statement this whole thing let's say we take this whole thing. So
36:0636 minutes, 6 secondsnow let's take our malicious example for our user input. Let's say the attacker came and passed this whole thing which
36:1436 minutes, 14 secondsis supposed to be a malicious input and we took that particular user input and this time we are using parameterized
36:2236 minutes, 22 secondsqueries instead of doing string concatenation. We took that input and we passed our database the query template
36:3036 minutes, 30 secondswhich is this part and the user input which is this part and our database in turn constructs this whole statement.
36:3736 minutes, 37 secondsNow what is the difference? Unlike before when the database encounters this single code it does not try to confuse
36:4636 minutes, 46 secondsbetween code and data it does not treat it as a actual single quote which is going to merge with the existing single
36:5336 minutes, 53 secondscode and it will complete one part of the statement. That will not happen.
36:5736 minutes, 57 secondsThis will not be a complete statement because whatever comes inside the slot it is treated purely as data or in
37:0537 minutes, 5 secondssimple language it is treated purely as a string. No part of this data will be confused as a command. And that is why
37:1437 minutes, 14 secondsthis whole thing is now just a garbage string. Since this is clearly not an email, this will not return any kind of
37:2237 minutes, 22 secondsrow from our database. And also since we are using parent queries, it will not be able to harm our database in any way
37:3037 minutes, 30 secondspossible. Of course, you can argue that this particular string this should not have reached up to this point where we
37:3837 minutes, 38 secondsare executing a statement for an email with this particular structure. Usually in our validation layer, we should catch
37:4537 minutes, 45 secondsthese kind of strings which means if a string does not have a structure of an email then the validation layer should
37:5237 minutes, 52 secondsthrow an error saying that this does not look like an email. This just a random garbage string. So it will not reach up
37:5937 minutes, 59 secondsto this point. But even if for some reason your validation layer is weak or is not as strict, if it did reach up to
38:0738 minutes, 7 secondsthis point, then the our database driver will take care of that. Nowadays, every single database driver in every language
38:1438 minutes, 14 secondssupports these parameterized queries. In fact, every OM also uses them by default. The only way to be vulnerable
38:2238 minutes, 22 secondsis to deliberately if you intentionally bypass all this safety by building raw strings by yourself which does not even
38:2938 minutes, 29 secondsmake sense or is convenient in any way possible. That is only when you'll be subjected to all these different kinds of attacks and vulnerabilities. So that
38:3838 minutes, 38 secondsis your advice for the first kind of injection attacks which is SQL injection. Always use parameterized queries. Even though this has become
38:4538 minutes, 45 secondssuch a common practice that I did not have to cover this anyway most people use OMS and OMS by default use
38:5338 minutes, 53 secondsparameterized queries and even if you use SQL raw strings the database drivers also encourage you and make it as easy
39:0139 minutes, 1 secondas possible to use parameterized queries. This has become such a common vulnerability that this did not need covering. But still if you wanted to
39:0939 minutes, 9 secondsunderstand why this particular type of injection attack has been so destructive for so many decades then this part would
39:1639 minutes, 16 secondsbe helpful to you to understand what exactly your database driver does by using these parameterized queries. Now some of you might be thinking I use
39:2539 minutes, 25 secondsMongoDB or any other kind of NoSQL or document database and since I don't write SQL I am safe and I don't have to
39:3439 minutes, 34 secondsworry about user inputs which is obviously again not true in MongoDB also queries are represented as JSON like
Chapter 5: Command Injection
39:4339 minutes, 43 secondsobjects and when you want to find a user by email in a similar situation like this you create an object with an email
39:5139 minutes, 51 secondsfield and the value that you're searching for. And the problem is that MongoDB query objects can also contain
39:5939 minutes, 59 secondsoperators. Things like not equal operator, the greater than operator, the exist operator, and many other kinds of
40:0640 minutes, 6 secondsoperators. And these operators are specified as nested objects with special keys starting with the dollar. So a
40:1340 minutes, 13 secondsnormal query might say find where email equals to this string value. But if the attacker can control not just the value
40:2240 minutes, 22 secondsbut the structure also they can pass an object with the not equal operator. So if your application takes a JSON input
40:3040 minutes, 30 secondsfrom the user and passes it directly to the database query even though that is an obviously stupid thing to do and no
40:3640 minutes, 36 secondsone in their same mind will do it but still if you were to do it an attacker can inject these operators. So that's also something you have to be wary of.
40:4640 minutes, 46 secondsEven if you use NoSQL as your database.
40:4840 minutes, 48 secondsOf course, if you use MongoDB or NoSQL database in the first place, then you have bigger concerns than worrying about
40:5540 minutes, 55 secondssecurity. On the same note, there is a different type of attack, a different type of injection attack which is called
41:0441 minutes, 4 secondscommand injection attack which works pretty much the same as an SQL injection. But the attack target is
41:1241 minutes, 12 secondsinstead of your database systems or your backend system, it is your operating system. In an SQL injection attack, what
41:1941 minutes, 19 secondshappens? You have an SQL query template and you take user input without proper caution and without proper techniques.
41:2941 minutes, 29 secondsYou just add or concatenate the user input with your SQL query and pass that as code instead of treating it as data.
41:3741 minutes, 37 secondsThe same kind of thing happens in command injection where instead of an SQL string you have a operating system
41:4541 minutes, 45 secondscommand can be a system command or it can be some CLI program that you call for an example let's say you have a web
41:5441 minutes, 54 secondsservice have a web app where you ask users to upload images and that image in
42:0142 minutes, 1 secondturn goes to your web server where you have to process that image process ing can be of any type. Let's say you can
42:1042 minutes, 10 secondslet's say the request may be to compress that image or maybe the request is to resize the image. It can be of any type
42:1842 minutes, 18 secondsdepending on what you're providing. So your web server takes that image but in order to resize that image or compress
42:2642 minutes, 26 secondsthat image etc. What do you do? You use a CLI application or a CLI tool.
42:3142 minutes, 31 secondsSomething like FFmp is a very popular tool for any kind of image or video processing. So what you do in your
42:4042 minutes, 40 secondsbackend code after you get the user's file in your handler you execute a OS
42:4742 minutes, 47 secondsfunction which in turn calls this CLI tool which is fmmppg and there are some arguments here something like what is
42:5442 minutes, 54 secondsthe height what is the etc etc whatever arguments usually fmmppg takes and in the end there is a slot or there is an
43:0243 minutes, 2 secondsoption to specify the output image file name something like output dot jpg. Now
43:0943 minutes, 9 secondsfor this what you're doing you are taking users input for the name of the output file. So the user has the
43:1643 minutes, 16 secondscapability to define what is going to be the name of the output file or the input image. So what you do you just take the
43:2443 minutes, 24 secondsuser's input and pass it into your whole command. So which in turn becomes the above command which is fine as long as
43:3243 minutes, 32 secondsit is a genuine input. But let's say you are invoking the same command mpg height
43:3943 minutes, 39 seconds120 width 220 something like this and in the end you're let's say hyphen o and you
43:4743 minutes, 47 secondsspecify the file name here what you're doing you're passing the user's input as it is and in this case if the user
43:5443 minutes, 54 secondsinputs something like this semicolon rm - rf/ this whole thing becomes the
44:0244 minutes, 2 secondscommand now so this thing executes But when it encounters a semicolon, this is a complete command. And starting from
44:0944 minutes, 9 secondsthis, this is going to be executed. And of course, we all know the destructive effects of RMRF/
44:1644 minutes, 16 secondswhich is deleting your whole root folder. The attackers can also get creative. They might use pipes to
44:2344 minutes, 23 secondsredirect the output to a different or more destructive command. They might also use amperands to run commands in
44:3144 minutes, 31 secondsthe background which might work as a spyware in your system in your server system because each shell whether you
44:3944 minutes, 39 secondsare using ZSH or fish or bash whatever shell that you use each shell has its own set of special characters and escape
44:4744 minutes, 47 secondssequences and someone who has the skill they can do proper research and come up with more creative exploits for your
44:5644 minutes, 56 secondssystem. And the fix for this is similar to the SQL injection fix which is just separate the command from its arguments.
45:0445 minutes, 4 secondsMost of these languages the system languages or languages that enable you to interact with your operating system whether it is NodeJS or Go or Python whatever language that you're using.
45:1545 minutes, 15 secondsThey all have these functions that take the command this part as one parameter and the arguments in this case the
45:2445 minutes, 24 secondsoutput file name that in a different parameter and these functions these functions that are provided by your programming languages or your framework
Chapter 6: Authentication Security & Password Storage
45:3245 minutes, 32 secondsthey pass these arguments the arguments that are coming from the user directly to the process without them going
45:4045 minutes, 40 secondsthrough your shell interpreter when the user's input is passed directly to the shell interpreter that is treated as
45:4945 minutes, 49 secondscode. As we have already mentioned, all these injection attacks happen when our workflow, our system confuses data with
45:5645 minutes, 56 secondscode or code with data. So in order to prevent that situation, when we use proper functions provided by our
46:0446 minutes, 4 secondsprogramming languages, these command injections can be avoided because these functions they inject whatever users data directly into the process when the
46:1246 minutes, 12 secondsprogram is already running. Instead of interpreting the programmatic meaning of the user's input, they treat it directly
46:2046 minutes, 20 secondsas string. So that was a different type of injection attack which is called command injection. Now let's try to summarize the injection attacks. This is
46:2846 minutes, 28 secondsthe mental model that applies to pretty much all the injection attacks. Whenever you are passing user input, whatever
46:3646 minutes, 36 secondscoming from your user that they type in their keyboard or paste it, whatever user input that you are getting in your
46:4446 minutes, 44 secondsserver, which is another system, the system where the user types is the browser and that travels to your system,
46:5146 minutes, 51 secondswhich is the operating system of the server or your backend system, whatever programming language or framework that you're using. When that happens, whether
46:5946 minutes, 59 secondsthat is SQL or NoSQL or shell commands, HTML, LDAP, XML or anything else, whatever you can imagine, you have to
47:0847 minutes, 8 secondsensure that the user input is purely as data. It should never be treated as
47:1547 minutes, 15 secondssomething that can be executed, something that can be interpreted. And the safest way to do that is to use
47:2247 minutes, 22 secondsAPIs, use functions, use methodologies that enable you to separate structure
47:3047 minutes, 30 secondsfrom the data, separate code from the data, which in our case when we talked about SQL injection, they are parameterized queries. And in case of
47:3847 minutes, 38 secondscommand injection, they are argument arrays which are provided by your programming languages or your frameworks. Something that you should
47:4547 minutes, 45 secondsnever do is doing all these kinds of dangerous or sensitive operations using string concatenations or using template
47:5347 minutes, 53 secondsstrings by mixing user input with the control syntax. So the thing to be paranoid of that I mentioned in the
48:0248 minutes, 2 secondsfirst part of this video is whenever you're building a string that will be interpreted by another system and that
48:0948 minutes, 9 secondsstring also includes any kind of user input you have to stop and think more about it and always try to find a
48:1748 minutes, 17 secondsparameterized alternative to that and most of the time it almost always exists. Next let's talk about authentication. We have already covered
48:2648 minutes, 26 secondsauthentication and authorization and a lot of aspects of that in the authentication authorization video. But
48:3348 minutes, 33 secondsin this part in this section of this video we are going to look at authentication and authorization by
48:4048 minutes, 40 secondskeeping vulnerabilities in our mind by thinking about where the weaknesses might be where people usually mess up.
48:4748 minutes, 47 secondsSo to give a brief authentication is basically the process of verifying the identity of your user to finding out
48:5648 minutes, 56 secondswhich row exactly in your database in the users table associates with this user who is trying to currently access
49:0349 minutes, 3 secondsyour system. That is basically the question that we are trying to answer.
49:0749 minutes, 7 secondsEvery time we are talking about authentication, if you get authentication wrong, the malicious user or the attacker, they can impersonate
49:1649 minutes, 16 secondsyour users. They can access their private data. They can take actions on their behalf and they can also steal their money. If you are dealing with any
49:2549 minutes, 25 secondskind of payment related operations and these kinds of vulnerabilities, the account takeover kind of vulnerabilities
49:3249 minutes, 32 secondswe see every day in real world. So there are a couple of obvious thumb rules that we can follow where typical
49:4049 minutes, 40 secondsvulnerabilities arise so that we can avoid as back end engineers these kinds of issues in our systems. But before we
49:4849 minutes, 48 secondsdive into the technical details, I have an advice. uh since we are talking about authentication and authorization if you
49:5649 minutes, 56 secondscan avoid implementing authentication yourself and here I'm not talking about avoiding implementing your own
50:0450 minutes, 4 secondscryptography algorithms etc. I mean in the general sense if you can avoid implementing the whole authentication
50:1150 minutes, 11 secondsflow at least in your production systems then you should definitely go for it. If you have the budget, if you have the
50:1950 minutes, 19 secondsapproval of your company for the budget of taking an authentication and authorization provider, then that is
50:2650 minutes, 26 secondsalways a good move because the obvious benefits even if you think beyond security. The first thing it saves you a
50:3550 minutes, 35 secondslot of time. Of course, when your service finally scales to thousands of users or millions of users, you are
50:4250 minutes, 42 secondsgoing to see your authentication provider sending you invoice bills of thousands of dollars. But by the time
50:5050 minutes, 50 secondsyou reach millions of users, you most probably have a revenue source. So you can anyway handle the ollated bills. But
50:5850 minutes, 58 secondsas I was saying, the first benefit of taking an O provider is the amount of time saved and in the amount of money
51:0751 minutes, 7 secondsthat you can save on your developer salary. Because to get the whole authentication and authorization flow,
51:1451 minutes, 14 secondsright? And when I say the whole authentication and authorization flow, I don't mean a very simple JWT verify and
51:2351 minutes, 23 secondsstoring the token in your cookie and verifying it. That simple flow is obviously something that you can implement. There are LLMs that can
51:3251 minutes, 32 secondsdefinitely implement them for you and there is not a lot of difficulties or weaknesses when it comes to security in
51:4051 minutes, 40 secondsthat flow. But when we are talking about production systems, it is much more complicated than that and the scope is
51:4751 minutes, 47 secondsnot as clear as that. Most of the time when we are talking about the whole authentication and authorization flow in
51:5551 minutes, 55 secondsproduction systems we generally prefer stateful authentications by stateful authentication I mean we can keep track
52:0352 minutes, 3 secondsof all the devices where the user has currently logged in and if the user wants they can immediately revoke the
52:1152 minutes, 11 secondssessions of all these devices at once or if we want we as the provider of the service as the provider of the system he
52:1952 minutes, 19 secondscan revoke all the sessions of the user from all the devices and log them out.
52:2352 minutes, 23 secondsWe have the capability for that. So that kind of capability, that kind of setup is called a stateful authentication. If
52:3052 minutes, 30 secondsyou want to learn more about stateful authentications, stateless authentication, you can revisit the authentication and authorization video.
52:3852 minutes, 38 secondsBut if we want to provide a stateful authentication workflow to our users, the things start getting more
52:4552 minutes, 45 secondscomplicated because the setup is not as straightforward as signing a JWT, sending the JWT and the front end storing it in cookie and your server
52:5352 minutes, 53 secondsverifying it with each request. When we talk about stateful authentication, there is databases involved. There are caches involved like radius. Then you
53:0253 minutes, 2 secondshave to think about what is the best place to store users permission. Then you have to think about timeouts. Then
53:0953 minutes, 9 secondsas I talked about you also have to think about all these revoking mechanisms.
53:1353 minutes, 13 secondsRevoking from your cache, revoking from your database, right? That is just one part of the equation which is stateful authentication. Then comes the social
53:2253 minutes, 22 secondsauthentication like sign in with Google that we see in pretty much all the professional SAS services or your
53:2953 minutes, 29 secondsservice consers. Then sign in with GitHub. Mostly all these services, SAS services, a production SAS service. It
53:3653 minutes, 36 secondsgenerally provides two three social providers something like Google or sign in with GitHub, sign in with Twitter
53:4353 minutes, 43 secondswhatever. So for that you have to implement oath flows yourself oathflow not just in your back end also in your
53:5053 minutes, 50 secondsfront end with the redirect mechanism for a very good and very smooth user experience. Once that is out of
53:5853 minutes, 58 secondsquestion, now you have to also implement the system so that your email and password based authentication which when
54:0654 minutes, 6 secondswe are talking about stateful authentication which is directly concerned with this this is directly connected to your social provider
54:1554 minutes, 15 secondsauthentication which is your oathflow which means let's say I sign in to your service with my email which is 1mail.com
54:2554 minutes, 25 secondssome sample email and my password something like password. It's ironic since we are talking about security in
54:3354 minutes, 33 secondsthis video but anyway for the sake of this example let's say your password is password. Now you as a user sign up to
54:3954 minutes, 39 secondsmy service using this credential and you frequently sign into the service using these credentials. So one day what you
54:4754 minutes, 47 secondsdo you sign in instead of your credentials which is email and password you try to sign in with Google with the sign in with Google button. When that
54:5654 minutes, 56 secondshappens, your oath system should be capable enough that it can connect your email credential flow with your oath
55:0555 minutes, 5 secondsflow which is sign in with Google flow so that it does not treat this user even though they have the same email as a different user just because they used a
55:1355 minutes, 13 secondsdifferent method of sign in. Right? That is another problem. And I can go on and on about a lot of not problems but
55:2055 minutes, 20 secondsinconveniences. Inconveniences which your developers are going to spend weeks
55:2755 minutes, 27 secondson or you are going to spend weeks on if you are a solo developer or you are building your own project. Of course you can go ahead and cut corners in a lot of
55:3655 minutes, 36 secondsthese things that is anyway going to compromise with your security or b with your user experience. You have to make a trade-off on either of these. every time
55:4555 minutes, 45 secondsyou cut corners. So with all these things, the argument always comes down to this. Use a O provider. They take
55:5255 minutes, 52 secondscare of all these things. The modern providers like clerk, they also provide arbback permissions, a lot of other stuff like advanced security stuff they
56:0156 minutes, 1 secondtake care of. Of course, these services they might also have user experience issues. They might also have vulnerabilities in future. But they are
56:1156 minutes, 11 secondsa security company. Their whole service is surrounded around authentication and security. So they have a dedicated
56:1956 minutes, 19 secondssecurity team which thinks about security 24/7. They handle edge cases that you will not think of and they will
56:2756 minutes, 27 secondsrespond to new kinds of attacks that come in the market very quickly since they are spending 24/7 on finding out
56:3556 minutes, 35 secondsand fixing different different bugs or vulnerabilities and all these things that I talked about the different inconveniences that you have to face as
56:4356 minutes, 43 secondsa developer they have already fixed this and with just a few buttons and with an API key you can provide worldclass user
56:5156 minutes, 51 secondsexperience to your users for authentication. and also worldcl class security. So in my opinion, it's always
56:5756 minutes, 57 secondsworth it to make that tradeoff of paying a few bucks for an o provider instead of going ahead and implementing your own o flow and dealing with all these things.
57:0757 minutes, 7 secondsOf course, let's say when you have thousands or millions of users and your authentication provider bill is crossing, let's say $10,000 or $20,000
57:1657 minutes, 16 secondsbill, then you can definitely consider migrating to your own authentication setup. By then, you'll have the revenue,
57:2557 minutes, 25 secondsyou'll have your developer bandwidth and priority state. So, then you can definitely go ahead and implement your
57:3257 minutes, 32 secondsown o workflow, which definitely makes sense. But when you are starting out, it is always recommended to go with an O
57:4057 minutes, 40 secondsprovider. But even if you do listen to this advice and you get an O provider, you still need to understand how
57:4757 minutes, 47 secondsauthentication works. You need to know about configure, what can go wrong and how to integrate it securely. That is
57:5557 minutes, 55 secondsthe reason we'll talk about authentication, different different issues in authentication right now.
58:0058 minutesStarting with the first kind under authentication is the password storage.
58:0458 minutes, 4 secondsSo since we are talking about authentication, let's start with passwords. Since most of you will deal with passwords even if you are using an
58:1358 minutes, 13 secondsoservice. So during the time of sign up, a user comes and they enter an email and
58:1958 minutes, 19 secondsa password. They hit enter and that goes to your server. Now the question is what do you do with it on the back end? Of
58:2858 minutes, 28 secondscourse when we talking about server we mean the back end and you as a back end engineer. What exactly do you do with it? How do you store it so that you can
58:3558 minutes, 35 secondsverify it later when they log? And for some of the advanced users, this might sound very silly and a very beginner
58:4458 minutes, 44 secondsdeveloper targeted, but we have to talk about this so that we can understand the reasoning behind the advanced password
58:5358 minutes, 53 secondsstorage practices that we have today which are very common in the developer ecosystem. But as a beginner, you might not be aware of those. So the knive
59:0159 minutes, 1 secondapproach of storing password is of course having a database column with text type and you just store whatever
59:0859 minutes, 8 secondsthe user has sent you in the plain text format right so let's say the user has something like 1 2 3 4 5 you take that
59:1859 minutes, 18 secondsthis is your server and you store it in your database right so that the next time user wants to sign in he passes the
59:2559 minutes, 25 secondsemail and 1 2 3 4 5 you which gets to your server the server fetch matches the user's password using the email from the
59:3359 minutes, 33 secondsdatabase which is 1 2 3 4 5 m matches and the server lets the user login right as simple as it can get. But the problem
59:4159 minutes, 41 secondswith that is databases get breached every single day. If you follow the tech news or cyber security news, every other
59:4959 minutes, 49 secondsday you'll see a headline saying that this company's this database got breached and a lot of users credentials
59:5659 minutes, 56 secondsuh got leaked. And it happens to companies of all sizes, not just big companies and not just small companies.
1:00:031 hour, 3 secondsEvery kind of company has the same kind of probability to go through a breach.
1:00:081 hour, 8 secondsAnd breaches happen for a lot of reasons. It it can be because of some insider employee trying to take revenge on you or it may be because you are
1:00:171 hour, 17 secondsusing a third party service and they got breached and in turn your database got breached. There can be a lot of reasons but the truth is they do happen and when
1:00:261 hour, 26 secondsyour database gets breached and you are storing your password in plain text format all those passwords are leaked.
1:00:321 hour, 32 secondsAt that point you can argue that okay the moment you know you have a breach you go ahead and uh reset all the credentials of all the users log them
1:00:401 hour, 40 secondsout and ask them to create a new password. But the problem is the moment a user's password is breached their
1:00:471 hour, 47 secondspresence in any kind of internet website is also the reason being more than 70% of the users they use their same
1:00:561 hour, 56 secondspasswords in multiple sites right they use the same kind of email and password combination in pretty much all the sites. A very less number of users use
1:01:051 hour, 1 minute, 5 secondspassword managers which randomizes the password for each site. But still a lot of internet traffic, a lot of internet users where you use the password. So the
1:01:141 hour, 1 minute, 14 secondsmoment your database gets breached and you expose a certain user's email and password combination, the attacker can
1:01:211 hour, 1 minute, 21 secondspick that up and they can run that on a lot of sites. can be payment related sites, it can be e-commerce sites, it
1:01:281 hour, 1 minute, 28 secondscan be social media sites, a lot of sites and there is a huge probability they will be able to match one of those sites and they will be able to take over
1:01:371 hour, 1 minute, 37 secondsthat user's account. Usually users are not aware when database breaches happen unless they follow tech news very
1:01:441 hour, 1 minute, 44 secondsclosely. So that is a huge security risk storing passwords in plain text in your databases. Even if there is no breach
1:01:531 hour, 1 minute, 53 secondshappening when you're storing passwords in plain text format that means that your developers the developers who are
1:02:011 hour, 2 minutes, 1 secondworking on your system the developers who are building the back end they can see those passwords and your database administrators they can see those
1:02:081 hour, 2 minutes, 8 secondspasswords anyone with the database access in your system they can see any user's password in your system so you're
1:02:161 hour, 2 minutes, 16 secondsbasically trusting every employee every contractor freelancer everyone who might access your systems with all your users credentials and their online presence.
1:02:261 hour, 2 minutes, 26 secondsSo by now we know that storing passwords plain text in our database is a wrong way to do it. So what is the solution?
1:02:341 hour, 2 minutes, 34 secondsThat's why people have come up with hashing. Now of course hashing was not necessarily invented for storing
1:02:411 hour, 2 minutes, 41 secondspasswords in databases but hashing is a very good use case for password storage.
1:02:471 hour, 2 minutes, 47 secondsUh if you are from a computer science background, you will already be aware of this. Hash is typically a function which
1:02:551 hour, 2 minutes, 55 secondsis called the hashing function which is one way that is the most important tool of any kind of hashing function. And the
1:03:041 hour, 3 minutes, 4 secondsgoal of this hashing function is it can take any kind of string 1 2 3 A B C at
1:03:121 hour, 3 minutes, 12 secondsthe rate any kind of strings as an input of any length also. The strings can be of any length starting from length of one to length of hundreds of characters.
1:03:211 hour, 3 minutes, 21 secondsThey can take any kind of input of any kind of length but in the output the condition is they always have to return
1:03:301 hour, 3 minutes, 30 secondsa string or any kind of output of fixed length. Depending on what kind of hash that you use the length will differ but
1:03:391 hour, 3 minutes, 39 secondsthe condition is it always has to be fixed length. If the hashing function says that it will return the output of
1:03:471 hour, 3 minutes, 47 seconds27 characters, then the goal is it does not matter what is the length of our input. The output will always be of 27
1:03:561 hour, 3 minutes, 56 secondscharacters. And the second condition is for the same input does not matter how many times we call the hashing function.
1:04:031 hour, 4 minutes, 3 secondsIt always has to return the same output of the same length. Right? It cannot be a random function which gives us
1:04:101 hour, 4 minutes, 10 secondsdifferent output for the same input every time we call it. The output will always have to be same and the output will always have to be of fixed number
1:04:191 hour, 4 minutes, 19 secondsof characters which summarizes what is a hashing function. And the last condition was it is always one way which means we
1:04:271 hour, 4 minutes, 27 secondscan get the same output for the same input of the fixed number of characters.
1:04:321 hour, 4 minutes, 32 secondsIt does not matter how many times we run the hashing function but we should not be able to get the input from the output
1:04:401 hour, 4 minutes, 40 secondsright it should be mathematically impossible to get the input from the output using the computing capability
1:04:471 hour, 4 minutes, 47 secondsthat we have at the moment given all these features of a hashing function this is a very good candidate for us to
1:04:541 hour, 4 minutes, 54 secondsstore our password in a database so what we do let's say the password is 1 2 3 4 5 instead of storing this particular a
1:05:021 hour, 5 minutes, 2 secondsstring in our database. We take the hash of it. Let's write now let's say h
1:05:081 hour, 5 minutes, 8 secondspassword hasher the input is 1 2 3 4 5 there is a cost factor which we'll ignore and we say generate hash gives us
1:05:171 hour, 5 minutes, 17 secondsa set of characters let's say paste it here. Okay. So instead of storing 1 2 3 5 we pass it to a hashing function. In
1:05:261 hour, 5 minutes, 26 secondsthis case we pass it through bcrypt which is a very popular hashing library. and we store this hash in our database.
1:05:331 hour, 5 minutes, 33 secondsSo the next time the user logs into our database, what happens? We fetch the hash of the password for that user which
1:05:421 hour, 5 minutes, 42 secondswe have stored in the users table or the accounts table or wherever. We fetch the stored password, the hashed password of
1:05:481 hour, 5 minutes, 48 secondsthe user. Then what we do, we take the user's input for the sign-in attempt. We
1:05:551 hour, 5 minutes, 55 secondstake that password and we hash it and we try to match whether the current hashed password matches our store hashed. If it
1:06:031 hour, 6 minutes, 3 secondsdoes then the user has typed the right password and we let them we let the sign in successfully. Now in this case think
1:06:111 hour, 6 minutes, 11 secondsabout the situation of our database getting breached. What happens? The attacker gets access to all the password
1:06:191 hour, 6 minutes, 19 secondshashes of all our users. the hashes of the passwords, not the actual password.
1:06:231 hour, 6 minutes, 23 secondsAnd since one of the properties of the hashing function is you cannot under no circumstance with the computing power of
1:06:321 hour, 6 minutes, 32 secondsour current systems get the input from the output of a hash. The user's identity is safe in the internet. The
1:06:411 hour, 6 minutes, 41 secondspassword is never exposed. The attacker under no circumstance can get the access to the actual password. Now that we have discovered hashing, the use of hashing
1:06:501 hour, 6 minutes, 50 secondsto store our password securely in our database, we should be secure safe, right? Unfortunately, that is not the
1:06:581 hour, 6 minutes, 58 secondscase. Since hashing has become the industry standard for storing passwords in databases, of course, attackers also
1:07:071 hour, 7 minutes, 7 secondsknow this fact. And what they have done is they have built a huge storage of preomputed hashes. Let's say there is a
1:07:161 hour, 7 minutes, 16 secondsbig table which can be used in scripts like Python or any other exploiting scripts. And this table is basically a
Chapter 7: Session Management & Cookie Security
1:07:261 hour, 7 minutes, 26 secondsone to1 map. For example, for the string something like 1 2 3 4 5 which is a common password that people use in a lot
1:07:331 hour, 7 minutes, 33 secondsof sites. For that they will have a hash something like dollar like mapped to this. Same way for the string password
1:07:421 hour, 7 minutes, 42 secondsthey'll have some other hash. If you do a simple Google search, you can find an image like this. So where you can see
1:07:501 hour, 7 minutes, 50 secondsthere are common passwords on the left side and hashes of those on the right.
1:07:541 hour, 7 minutes, 54 secondsSo train table is basically a table with common passwords and their hashes. And of course not every hash returns the
1:08:021 hour, 8 minutes, 2 secondssame string the same output string for a particular input. But since usually there are industry standards of which
1:08:111 hour, 8 minutes, 11 secondshash is currently the most popular. So attackers can use that particular hash to build this particular rainbow table of common passwords and their hashes.
1:08:211 hour, 8 minutes, 21 secondsNow using this what they can do is let's say your database gets breached but this time instead of storing your passwords
1:08:301 hour, 8 minutes, 30 secondsin plain text you have stored them using hashes and you are all confident that you are super safe the attackers can
1:08:371 hour, 8 minutes, 37 secondsnever get access to your users credentials but again what happens once the database is breached and attackers
1:08:451 hour, 8 minutes, 45 secondsget access to all those hashed passwords one of the techniques that they can apply is taking a rainbow table like
1:08:531 hour, 8 minutes, 53 secondsthis which has the mapping of all the common passwords and their hashes. they can run a lookup and when they do that
1:09:011 hour, 9 minutes, 1 secondthere is a huge probability that some percentage of your users are using commonly used passwords like password or
1:09:091 hour, 9 minutes, 9 seconds1 2 3 4 5 or password at 1 2 3 all these common passwords and those attackers they can get a couple of matches where
1:09:181 hour, 9 minutes, 18 secondsthe hash is exactly the same as one of the hashes in the rainbow table and since a hash function will always return
1:09:261 hour, 9 minutes, 26 secondsthe same output put string with the same number of characters for a particular input. They can exactly reverse map what
1:09:341 hour, 9 minutes, 34 secondsis the password of the user for that particular hash and using that they can find out the passwords of at least some
1:09:411 hour, 9 minutes, 41 secondspercentage of your users and that is why you're still not safe even if you just use hashing to store your passwords in
1:09:491 hour, 9 minutes, 49 secondsyour database. So what we can do for this situation is something called salting. Now what is salting? So far we
1:09:571 hour, 9 minutes, 57 secondshave discussed that for each input of a commonly used password something like 1 2 3 4 5 will always produce the same
1:10:061 hour, 10 minutes, 6 secondshash like z 7 something of some number of characters as long as you are using the same hashing function and since they
1:10:151 hour, 10 minutes, 15 secondsalways produce the same hash for the same input they are prone to rainbow table attacks in order to prevent that
1:10:221 hour, 10 minutes, 22 secondssameness what we have come up with is salting. Now what does salting mean? It is a very simple trick/ technique to
1:10:311 hour, 10 minutes, 31 secondsavoid this sameness problem of same input generating the same output which is universally. Now what we do a user
1:10:401 hour, 10 minutes, 40 secondssigns up say with the name a at the ratemail.com and the password 1 2 3 4 5. In the first
1:10:501 hour, 10 minutes, 50 secondsmethod what we used to do we used to store in plain text. Second, we started using a hashing algorithm. By the way,
1:10:571 hour, 10 minutes, 57 secondsfor a long time, BCrypt has been the default hashing algorithm for pretty much all the web apps on the internet.
1:11:051 hour, 11 minutes, 5 secondsBut recently, Argon 2 ID has been the industry standard for the most secure and most performant hashing algorithm.
1:11:141 hour, 11 minutes, 14 secondsThat is something that you should know of and you can do more reading on that on your own. One of the good resources
1:11:211 hour, 11 minutes, 21 secondsfor reading about authentication is is Lucia O. Lucia has been one of the good authentication libraries with good
1:11:301 hour, 11 minutes, 30 secondsprimitives and a very well-ritten documentation but Lucia is no longer a
1:11:361 hour, 11 minutes, 36 secondsauthentication library. Instead it is more of a guidance towards implementing your own authentication using the best
1:11:451 hour, 11 minutes, 45 secondsindustry practices etc. So it is a very good resource to understand the mechanics of secure authentication and
1:11:521 hour, 11 minutes, 52 secondsindustry standards is something that you can explore on your own to implement secure authentication. Now coming back
1:12:001 hour, 12 minutesthat is the second method where we implemented hashing. Now in the third method what we are saying is just hashing is not enough. We also have to
1:12:091 hour, 12 minutes, 9 secondsintegrate salulting here. Now what does salulting mean? Let's say the user then signs up with these credentials which is a zmail.com and 1 2 3 4 5 as password.
1:12:191 hour, 12 minutes, 19 secondsPreviously, previously what we used to do, we used to take the password 1 2 3 4 5 and run it through a hashing function
1:12:261 hour, 12 minutes, 26 secondsin case of argon 2 ID and that or brypt and that returned us some kind of hash of some number of characters. Now in
1:12:341 hour, 12 minutes, 34 secondsorder to prevent the sameness problem what we'll do we will add a new element to this which is a random number. So
1:12:411 hour, 12 minutes, 41 secondsinstead of just passing the password string, we'll also add a salt and salt in this case is just a string which is
1:12:501 hour, 12 minutes, 50 secondsrandomly generated for that particular user. Let's say this is the user 14 in
1:12:561 hour, 12 minutes, 56 secondsour platform. So for user 14, we have a database row in our database where we store the user's name, we store the
1:13:051 hour, 13 minutes, 5 secondsuser's email, we store the hashed password. Now we will also store the user's salt. We'll generate a salt. Now this salt has to be generated from a
1:13:141 hour, 13 minutes, 14 secondscryptographically sudo random generated function. You'll easily find all these different kinds of functions from very popular libraries. OpenSSL is one of
1:13:221 hour, 13 minutes, 22 secondsthose. And we have to generate this salt which will be something like SP3 some string and we'll also store that in
1:13:301 hour, 13 minutes, 30 secondsour database. And while hashing what we do we take the password we concatenate with the salt is a randomly generated
1:13:381 hour, 13 minutes, 38 secondsstring that is unique to this particular user in our platform and then we hash the whole thing and after that whatever we get we store that in our hashed
1:13:471 hour, 13 minutes, 47 secondspassword column. Now in this new scenario what happens? Let's say our database gets breached. The attacker
1:13:541 hour, 13 minutes, 54 secondsgets access to all the hashed passwords and the salt and users email everything.
1:14:021 hour, 14 minutes, 2 secondsBut in order to get access to the user's actual password, not the hashed password. Previously they used rainbow
1:14:081 hour, 14 minutes, 8 secondstables which had a mapping of users common passwords and the hashed version of it. Now when they run the rainbow
1:14:161 hour, 14 minutes, 16 secondstable against this leaked database, they will find zero results because each of these hashed passwords have been hashed
1:14:251 hour, 14 minutes, 25 secondswith a randomly generated salt. So this hashed string will never match any other string in the world. It does not matter
1:14:341 hour, 14 minutes, 34 secondseven though the common password is 1 2 3 4 5 and the user's password is 1 2 3 4 5 but the attacker will never get to know
1:14:421 hour, 14 minutes, 42 secondsthis because this 1 2 3 4 5 which is the common password and the hashed version of that which is in the rainbow table of
1:14:501 hour, 14 minutes, 50 secondsthe attacker and this version which is the 1 2 3 4 5 is the actual password of the user in our platform but the hashed
1:14:581 hour, 14 minutes, 58 secondsversion of that has been hashed using a salt which we have generated randomly.
1:15:021 hour, 15 minutes, 2 secondsSo there is no way these two are ever going to match and that is how we prevent rainbow table attacks by using
1:15:101 hour, 15 minutes, 10 secondssalts and not just a hashing function for storing our password. Now with the introduction of hashing with the
1:15:171 hour, 15 minutes, 17 secondsintroduction of salting we should be completely safe from any kind of password based attacks. Unfortunately that is still not true. Now comes
1:15:261 hour, 15 minutes, 26 secondsanother threat which is the brute force attacks. These days especially with the
1:15:321 hour, 15 minutes, 32 secondsadvent of all these LLMs and all GPUs have become very popular and there are companies there are manufacturers there
1:15:401 hour, 15 minutes, 40 secondsare providers also cloud providers which provide GPU instances for some fixed
1:15:471 hour, 15 minutes, 47 secondsamount of price. Now modern graphic cards or GPUs they are very good at computing hashes. A single GPU can
1:15:561 hour, 15 minutes, 56 secondscompute billions of SSHA 256 hashes per second. Billions. So even with salting
1:16:031 hour, 16 minutes, 3 secondsan attacker with your database can do what's called an offline brute forcing for each user. They can take the salt
1:16:101 hour, 16 minutes, 10 secondsand they can try common passwords one by one. They can hash that common password combined with the salt and they can
1:16:181 hour, 16 minutes, 18 secondscheck the hashed password with the breach hash password. And with their capability of billions of attempts per
1:16:271 hour, 16 minutes, 27 secondssecond, they can even try every password up to eight characters, every common password pattern, every word with common substitutions within a matter of days.
1:16:381 hour, 16 minutes, 38 secondsAnd in order [clears throat] to prevent this problem, we do not use common hash functions like SHA 256 or MD5. These are
1:16:471 hour, 16 minutes, 47 secondsalso hash functions commonly used for file-based hashing to match the integrity of files when we are transferring files over the internet.
1:16:561 hour, 16 minutes, 56 secondsBut we do not use them for password hashing exactly for this reason because our graphics card computing is so fast
1:17:051 hour, 17 minutes, 5 secondsat these hashes that they can do billions of hashing functions attempts per second. This is the exact reason we
1:17:131 hour, 17 minutes, 13 secondsuse slow hashing functions which I have already mentioned. It's called decrypt or script or the current industry
1:17:221 hour, 17 minutes, 22 secondsstandard which is argu ID. These are called slow hashing functions and they have been specifically made for password
1:17:301 hour, 17 minutes, 30 secondshashing. The other hashing functions the MD5 SHA 256 these are general purpose hashing functions which have a lot of use cases but these ones the slow
1:17:391 hour, 17 minutes, 39 secondshashing functions which are deliberately made slower because of the use case of password hashing they have what we call
1:17:461 hour, 17 minutes, 46 secondsas a cost factor cost factor or also called as work factor which controls how
1:17:531 hour, 17 minutes, 53 secondsslow we want them to be depending on our systems bandwidth depending on our systems computing capability we can
1:18:011 hour, 18 minutes, 1 seconddecide how slow we want these algorithms to be. So we can decide while we are hashing our passwords for a new user, we
1:18:101 hour, 18 minutes, 10 secondscan decide whether we want this particular hashing to take 100 millconds or we want it to take 5 millconds that
1:18:171 hour, 18 minutes, 17 secondsis on us depending on how much latency how much computing power we can afford in our system. Now if you think about it
1:18:251 hour, 18 minutes, 25 secondsfor a genuine user who is trying to log into our platform with their email which was a at the ratemail.com and 1 2 3 4 5
1:18:351 hour, 18 minutes, 35 secondsand we are using argon do id or bcrypt for hashing this and we have decided that we want this particular hashing
1:18:441 hour, 18 minutes, 44 secondsfunction to take let's say 400 millconds right so for a genuine user logging in through browser the login taking
1:18:521 hour, 18 minutes, 52 secondssomewhere around 400 to 600 milliseconds is not a big deal. In fact, this is almost imperceptible to the user. But
1:19:001 hour, 19 minutesfor the same scenario for an attacker for a malicious user who is trying to brute force his way into our system by
1:19:081 hour, 19 minutes, 8 secondstaking a breached database and trying out billions of guesses offline. For them, this changes the whole equation
1:19:161 hour, 19 minutes, 16 secondsbecause previously when they could try a billion attempts per second, now it comes down to just four or five attempts
1:19:251 hour, 19 minutes, 25 secondsper second. Which means instead of cracking being able to crack users passwords in the matter of days, now it
1:19:331 hour, 19 minutes, 33 secondswill take them decades or even centuries. The next topic to discuss under authentication is sessions. Your
1:19:401 hour, 19 minutes, 40 secondsuser has logged in and they have provided their email address. They have sent it to your server. You have checked
1:19:491 hour, 19 minutes, 49 secondswith hashing and whatever authentication mechanism that you have and you have made sure that your user has proven
1:19:561 hour, 19 minutes, 56 secondstheir identity. Now what is the next step? We cannot possibly make our users enter their password every time they
1:20:051 hour, 20 minutes, 5 secondswant to access our platform or every time they want to make a new request.
1:20:091 hour, 20 minutes, 9 secondsthat would be a very bad user experience. So for that we need to remember that they have already
1:20:171 hour, 20 minutes, 17 secondsauthenticated with our system with our platform and this is exactly where we talk about what we call as sessions.
1:20:251 hour, 20 minutes, 25 secondsWhen a user successfully signs in or successfully logs in the server does three things. First, it generates a
1:20:341 hour, 20 minutes, 34 secondsrandom session identifier. I 1 2 3 A Z whatever. This is a very long random
1:20:421 hour, 20 minutes, 42 secondsstring. Ideally somewhere between 128 to 256 characters and again it must be
1:20:501 hour, 20 minutes, 50 secondsgenerated by a cryptographically secure pseudo random number generator function which are provided by popular libraries.
1:20:571 hour, 20 minutes, 57 secondsWhy do we need to make this random?
1:20:591 hour, 20 minutes, 59 secondsBecause if an attacker can guess your session ID, if they can guess this particular session identifier, they can
1:21:071 hour, 21 minutes, 7 secondspotentially hijack any session of any of your users. And by making sure that our session identifier, this whole session
1:21:151 hour, 21 minutes, 15 secondsID is somewhere between 128 characters to 256. Even if it is just 128 characters or 128 bits, we are making
1:21:241 hour, 21 minutes, 24 secondssure that there are more possible session ids than the number of atoms in our universe. Which means that guessing
1:21:321 hour, 21 minutes, 32 secondsthis number is almost practically impossible. The second thing that our server does is storing this session
1:21:401 hour, 21 minutes, 40 secondsidentifier in our database. Now this could be radius which provides a very fast setting and accessing time which
1:21:491 hour, 21 minutes, 49 secondscan provide a better user experience or it can be your primary database also something like posgress or MySQL. With
1:21:571 hour, 21 minutes, 57 secondsthis session identifier we also store some kind of metadata in our database again in radius or our own database.
1:22:061 hour, 22 minutes, 6 secondsthings like who does this session belongs to the users information when it was created so that we can do operations
1:22:141 hour, 22 minutes, 14 secondslike timing it out revoking etc when it will expire or default expiry time 7 days or whatever the IP address of the
1:22:221 hour, 22 minutes, 22 secondsuser so that in the user's dashboard we can show from which location this sign-in attempt was made or which are
1:22:301 hour, 22 minutes, 30 secondsall the locations where the user has signed in and also the user agent the user agent which is basically a request
1:22:391 hour, 22 minutes, 39 secondsheader in our API calls. This tells our server from what kind of device or what kind of browser we are trying to access
1:22:471 hour, 22 minutes, 47 secondsthe platform. So using the user agent our back end our platform can atom can know that the user is trying to access
1:22:551 hour, 22 minutes, 55 secondsfrom a Chrome browser or a Firefox browser from an Android phone from an iPhone whatever the device type or the
1:23:011 hour, 23 minutes, 1 secondbrowser type is. And the third thing, the last thing, the server sends this session identifier, this
1:23:081 hour, 23 minutes, 8 secondscryptographically safe session identifier to the browser and asks the browser to store it inside a cookie. Now
1:23:171 hour, 23 minutes, 17 secondssince this is stored inside a cookie, all the subsequent request that is made to our platform or our back end, this
1:23:261 hour, 23 minutes, 26 secondsparticular session identifier is always sent back to us to our platform. And for each of those requests, the server
1:23:341 hour, 23 minutes, 34 secondsextracts the session ID, the 128 character random number or random string from the cookie. It looks up in the
1:23:421 hour, 23 minutes, 42 secondspersistent store whether it is radius or posgress depending on your implementation. Finds the associated
1:23:491 hour, 23 minutes, 49 secondsuser who has initiated this session who is the user of this session and finally it knows that this is the particular
1:23:561 hour, 23 minutes, 56 secondsuser who is currently making the request. Now even if you are using JWDs which have a slightly different format a
Chapter 8: JWT & Stateless Authentication
1:24:051 hour, 24 minutes, 5 secondsslightly different workflow because they are stateless and we don't maintain the session in our persistent store but the
1:24:131 hour, 24 minutes, 13 secondsphilosophy of identifying an authenticated user works pretty much the same way as a stateful workflow which we
1:24:211 hour, 24 minutes, 21 secondsjust discussed. Now when you are using cookies there are some flags there are some configuration of a cookie that we
1:24:291 hour, 24 minutes, 29 secondsshould be aware of and that is always recommended to be used in a production system. The first one being HTTP
1:24:381 hour, 24 minutes, 38 secondsonly. This means that when we set HTTP only flag to true for this cookie which has our session identifier. This means
1:24:461 hour, 24 minutes, 46 secondsthat if your site has an XSS vulnerability, we'll talk about XSS in a bit, but it basically means that if an
1:24:551 hour, 24 minutes, 55 secondsattacker is able to run JavaScript in your user's browser through your platform through some vulnerability in
1:25:031 hour, 25 minutes, 3 secondsyour site, then your site or your platform is said to have an XSS vulnerability. If [clears throat] you do have that, then some potential JavaScript can read your local storage.
1:25:151 hour, 25 minutes, 15 secondsSo storing your session identifier or storing your JWT tokens in your local storage is always discouraged. That is
1:25:221 hour, 25 minutes, 22 secondswhy setting HTTP only to a cookie. Make sure that this malicious JavaScript snippet it does not have access to this
1:25:311 hour, 25 minutes, 31 secondsparticular cookie. Of course, JavaScript can also read cookies only if HTTP only is not set to true. And that is why it
1:25:391 hour, 25 minutes, 39 secondsis important if you're storing any kind of sensitive information related to authentication. This is usually a session identifier in case of stateful
1:25:481 hour, 25 minutes, 48 secondsauthentication or AJ token in case of stateless authentication. It is important that you make this flag only
1:25:551 hour, 25 minutes, 55 secondsto true so that JavaScript cannot access your session ID or your JWT token. The second flag is secure. Then this flag is
1:26:041 hour, 26 minutes, 4 secondsset to true. Your browser makes sure that this cookie is only transferred back to your [clears throat] platform, back to your back end only if the connection is HTTPS.
1:26:151 hour, 26 minutes, 15 secondsIt will not try to send the cookie over HTTP or HTTP protocol. if TLS or SSL is
1:26:221 hour, 26 minutes, 22 secondsnot enabled for that connection. Now it is important because HTTP traffic can be intercepted on public networks on public
1:26:301 hour, 26 minutes, 30 secondsWi-Fi or cafes by malicious ISPs or if the Wi-Fi router itself has some kind of
1:26:381 hour, 26 minutes, 38 secondsspyware configured which can read all the traffic flowing through that endpoint flowing through that hop. So if
1:26:461 hour, 26 minutes, 46 secondsyour sensitive cookie which has the session identifier or the JWT token, it gets sent over an HTTP connection can be
1:26:541 hour, 26 minutes, 54 secondsstolen by anyone who has access to that endpoint who has set up that spyware or someone who is observing the traffic
1:27:021 hour, 27 minutes, 2 secondswith a tool like Wireshark. So the secure flag make sure that your cookie is only transferred over HTTPS
1:27:111 hour, 27 minutes, 11 secondsconnections which are by default encrypted. Even if someone is watching your traffic, they cannot make sense of it because everything is encrypted.
1:27:191 hour, 27 minutes, 19 secondsThird important flag is same site. This flag controls whether this particular key can be sent during cross origin
1:27:281 hour, 27 minutes, 28 secondsrequests. Now we'll talk about what is cross origin. But this can have three kind of values. One is strict, second is
1:27:371 hour, 27 minutes, 37 secondslax and third is none. Okay. What does strict mean? It is exactly what it sounds like. The cookie where we have
1:27:451 hour, 27 minutes, 45 secondsstored our session identifier or our JWT token. It will only get sent to the domain or the platform or the site where
1:27:531 hour, 27 minutes, 53 secondsthe request is originating from which is essentially our own back end. So for example, if someone clicks on a link
1:28:011 hour, 28 minutes, 1 secondwhich is a link to your site but it is hosted on some other site. In that case the cookie will not be sent because this
1:28:101 hour, 28 minutes, 10 secondsis essentially not your originating request. It will only get sent if it is a request is starting from your own
1:28:171 hour, 28 minutes, 17 secondsfront end from your own site. with the same site flag set to lax. What happens?
1:28:231 hour, 28 minutes, 23 secondsThe cookie will be sent for top level requests which means a direct link for your site but it will not get triggered
1:28:311 hour, 28 minutes, 31 secondsfor other types of elements like images or iframes. We'll cover why we are talking about images or iframes when we
1:28:401 hour, 28 minutes, 40 secondsare talking about links and duplicates in a attack class which is called CSR which is called cross-sight request
1:28:471 hour, 28 minutes, 47 secondsforgery which involves making use of images and iframes to trick our server into believing that the request is a
1:28:561 hour, 28 minutes, 56 secondsgenuine request originating from our platform or our site or our front end.
1:29:011 hour, 29 minutes, 1 secondSo with the same site configured to lags, we are only allowing top level links and not any kind of triggers
1:29:081 hour, 29 minutes, 8 secondsstarted from images or iframes. When it is set to none, it is the most relaxed.
1:29:131 hour, 29 minutes, 13 secondsIt is sent for all kinds of request. But it requires that the secure flag has to be at least set to for some kind of
1:29:221 hour, 29 minutes, 22 secondssecurity. So in our case for storing a session ID cookie you either want strict that is the best case scenario or you
1:29:311 hour, 29 minutes, 31 secondsnever want to make it as none. This prevents this whole class of attack which is called CSRF or site request
1:29:381 hour, 29 minutes, 38 secondsforgery which we'll cover in a later part of this video. Now with that talking about cookies we have covered
1:29:451 hour, 29 minutes, 45 secondstalking about stateful authentication and the kind of vulnerabilities and the security mechanisms that you have to
1:29:531 hour, 29 minutes, 53 secondskeep in mind when you are dealing with stateful authentications.
1:29:551 hour, 29 minutes, 55 seconds[clears throat] Now coming to stateless authentication where we are primarily dealing with JWT. There is an
1:30:021 hour, 30 minutes, 2 secondsalternative to stateful authentication or stateful sessions or serverside sessions which are called JWTs. Now the
1:30:101 hour, 30 minutes, 10 secondsdifference is with sessions what happens your server your database it stores the
1:30:171 hour, 30 minutes, 17 secondssession data the users information the IP address the user agent whatever information that particular session has
1:30:251 hour, 30 minutes, 25 secondsit stores it in the database and it gives the client just the ID of the session. This is just one column of that
1:30:341 hour, 30 minutes, 34 secondssession row and the client stores that ID and in every subsequent request our server our database is able to take out
1:30:441 hour, 30 minutes, 44 secondsthat particular session row by using this ID is the session ID. The difference in JWT is the whole session
1:30:511 hour, 30 minutes, 51 secondsdata. This as you can see the decoded payload that is shown here in the official JWT site. This is called
1:30:571 hour, 30 minutes, 57 secondsJWT.io. Here the actual session data is sent to the user or sent to the front end sent to the browser. So that for
1:31:061 hour, 31 minutes, 6 secondsevery subsequent request the user the client is going to tell us who the user is. One natural question that comes to
1:31:151 hour, 31 minutes, 15 secondsmind in this case is if the user is going to tell us if the front end or browser is going to tell us who the user
1:31:221 hour, 31 minutes, 22 secondsis, isn't it prone to all kinds of attacks like the access is within the user's hand? Now if they want they can
1:31:311 hour, 31 minutes, 31 secondsimperson it as any other user in the platform and tell us that I am not user A and I am user B. So I should have
1:31:391 hour, 31 minutes, 39 secondsaccess to user V's account and a lot of different kinds of attacks like that.
1:31:431 hour, 31 minutes, 43 secondsFortunately that does not happen because of how JWTs itself are constructed and all the different pieces that come
1:31:521 hour, 31 minutes, 52 secondstogether to make a JWT based authentication workflow possible. Now if we take a look at this particular JWT
1:32:001 hour, 32 minutesexample which is shown here, it has three parts. The header which is the first part which is shown in green. The
1:32:081 hour, 32 minutes, 8 secondspayload the middle part or the second part which is shown in white and the last part which is also called the
1:32:141 hour, 32 minutes, 14 secondssignature is shown in purple here. Now the header it describes the token. It describes what kind of algorithm was
1:32:241 hour, 32 minutes, 24 secondsused for this particular JWT. The payload contains what we call as claims
1:32:311 hour, 32 minutes, 31 secondsin the JWT jargon. It is basically some pieces of information that we manually store inside the JWT for all the back
1:32:391 hour, 32 minutes, 39 secondsand forth transferring that happens between the client and the server. Now if you take a look inside the claims table, we have a couple of common
Chapter 9: Rate Limiting Strategies
1:32:471 hour, 32 minutes, 47 secondsfields. One is the sub field as per the JWT standard. This is the subject of the
1:32:541 hour, 32 minutes, 54 secondsJWT and in other words the actual user which can be the ID of the user as per the platform as per our platform. It can
1:33:031 hour, 33 minutes, 3 secondsbe UU ID or any kind of ID that you generate for your platform for your database. It also includes another field
1:33:111 hour, 33 minutes, 11 secondscalled IAT which is the actual timestamp when the JWT was created. And using this
1:33:181 hour, 33 minutes, 18 secondsparticular field, our server logic, our server code can decide whether it is timed this JWT is expired or not
1:33:261 hour, 33 minutes, 26 secondsdepending on when it was issued and for how long we are letting JWTs to work.
1:33:311 hour, 33 minutes, 31 secondsApart from these ones, the default ones, you can also add your own claims. Claims are just a fancy way of saying key value
1:33:411 hour, 33 minutes, 41 secondspairs, pieces of information that you can store inside AJW. So apart from the default ones, you can also store your
1:33:481 hour, 33 minutes, 48 secondsown custom claims. In this case, the name of the user is stored and also the information that whether this particular
1:33:561 hour, 33 minutes, 56 secondsuser is an admin or not that is also stored as a custom claim. Now the last part which is in the purple here inside
1:34:041 hour, 34 minutes, 4 secondsthe JWT token. The last part we call as JWT signature which involves three parts. One is the header. Second, the
1:34:131 hour, 34 minutes, 13 secondspayload and taking these two and signing them with a secret token. Again, [clears throat] a randomly generated
1:34:201 hour, 34 minutes, 20 secondscryptographically secure string and we sign these two header and payload together. And whatever we get that is the signature of this the last part.
1:34:301 hour, 34 minutes, 30 secondsThis is how it typically works in case of JWT based workflow which is the stateless workflow. user comes and
1:34:381 hour, 34 minutes, 38 secondsprovides their email and their password, sends it to our server. Our server verifies it and if the password is
1:34:461 hour, 34 minutes, 46 secondssuccessful and everything. Now in this flow also we use the same kind of password storage and password interaction mechanism which is hashing
1:34:541 hour, 34 minutes, 54 secondsthe password salting the password and everything that does not change. What changes is the actual session storing and session not storing part. So here
1:35:021 hour, 35 minutes, 2 secondsafter the password matching and everything is successful the server creates a JWT which looks something like this with the user's ID and other
1:35:101 hour, 35 minutes, 10 secondsrelevant information like if if they want to store the user's name the admin and the issued at field is automatically
1:35:171 hour, 35 minutes, 17 secondscreated by whatever library that we are using for interacting with JWTs then the server signs the payload using a string
1:35:261 hour, 35 minutes, 26 secondsa random string which is stored inside the environment variable of the server using that string it signs the payload
1:35:331 hour, 35 minutes, 33 secondsand whatever JWT is generated after the signing this JWT is sent to the client
1:35:401 hour, 35 minutes, 40 secondsfor storing and for sending this back to the server for every subsequent request.
1:35:461 hour, 35 minutes, 46 secondsNow client take this stores it ideally in memory or in local storage in some
1:35:521 hour, 35 minutes, 52 secondscases or in cookies and for every other subsequent request the client sends this
1:35:591 hour, 35 minutes, 59 secondsback in an authorization header. Now server gets the request. It tries to extract this particular JWT from the
1:36:071 hour, 36 minutes, 7 secondsauthorization header. It verifies the signature. Usually libraries provide a function called verify which takes
1:36:151 hour, 36 minutes, 15 secondssecret key which is stored again inside our environment variable and it tells us whether this JWT is successfully
1:36:231 hour, 36 minutes, 23 secondsverified or not. If the signature is valid then the verify function will return true and the server will know that this payload has not been modified
1:36:321 hour, 36 minutes, 32 secondsor has not been subjected to any kind of tampering. So the whatever information inside this is completely true. Now
1:36:411 hour, 36 minutes, 41 secondslooking at this whole flow, one big advantage is the server does not need to store anything inside the database as
1:36:481 hour, 36 minutes, 48 secondscompared to the previous stateful workflow where we had to store the session information either in radius or our database. In this case, everything
1:36:571 hour, 36 minutes, 57 secondshappens on the fly during runtime by checking just the JWT claims. And because of this region using JWTs
1:37:051 hour, 37 minutes, 5 secondsscaling is a lot easier because there is no overhead of interacting with our database or caching layer using radius.
1:37:121 hour, 37 minutes, 12 secondsBut even with JWTs there are of course some of the less favorable properties of JWTs that we have to talk about since we
1:37:191 hour, 37 minutes, 19 secondsare talking about security. The first one which is the very obvious and very important one is revocation is hard.
1:37:261 hour, 37 minutes, 26 secondsNow, if you think back, if you look back at our sessions example, with sessions, if you wanted to log a user out, what
Chapter 10: Authorization Vulnerabilities (BOLA/BFLA)
1:37:351 hour, 37 minutes, 35 secondsyou had to do was simply go into your database and delete that particular session from the database immediate and
1:37:431 hour, 37 minutes, 43 secondsthe next time the user refreshes or sends any kind of request, the front-end platform should ideally log the user
1:37:501 hour, 37 minutes, 50 secondsout. But if we talk about JWTs, this functionality, this revoking functionality, at least the immediate
1:37:581 hour, 37 minutes, 58 secondsrevoking functionality does not work as smoothly. You cannot just delete a token from the client. Since JWTs are created
1:38:071 hour, 38 minutes, 7 secondsand sent to the client for storing it and sending it back to us for every subsequent request, we cannot just ask
1:38:151 hour, 38 minutes, 15 secondsthe client to delete the token from the browser. And in turn as a result of this one primary security vulnerability that
1:38:221 hour, 38 minutes, 22 secondsarises here is if the user's account is compromised if somehow some other malicious user got access to the user's
1:38:311 hour, 38 minutes, 31 secondsaccount and the user sends us as a platform a support query that their account has been compromised and they
1:38:391 hour, 38 minutes, 39 secondswant us to revoke all their logged in sessions [snorts] from all devices. Now we are in a difficult spot since we have
1:38:471 hour, 38 minutes, 47 secondsimplemented stateless authentication. We cannot help the user in any way because we don't have the capability to revoke any kind of sessions from any devices.
1:38:571 hour, 38 minutes, 57 secondsWe had implemented stateful authentication then we could help the user by logging out of all the devices in a moment's notice. Of course over the
1:39:061 hour, 39 minutes, 6 secondstime after realizing the limitations of JWTs the community has come up with some workarounds. One of the popular ones is
1:39:151 hour, 39 minutes, 15 secondsblacklisted tokens which means that for that particular user we take that particular user the next time the request comes and we add it as a
1:39:231 hour, 39 minutes, 23 secondsblacklist to our uh database or to our caching layer with radius and we call that a blacklisted token which means we
1:39:321 hour, 39 minutes, 32 secondswill not serve successful responses for any requests that has this particular token attached to it. The second one,
1:39:411 hour, 39 minutes, 41 secondsthe second workaround is using short expiration expiration time with refresh
1:39:481 hour, 39 minutes, 48 secondstokens. Now this is a very popular workflow. What happens with this is instead of issuing just one token to the
1:39:551 hour, 39 minutes, 55 secondsuser after a successful login what we do after a successful login we issue two kinds of token. One is access token and
1:40:041 hour, 40 minutes, 4 secondsthe second one is a refresh token. Now the general practice is keeping the expiry of access token to something very
1:40:131 hour, 40 minutes, 13 secondsshort 5 minutes or 10 minutes and the expiry of refresh token to something longer let's say 1 day or 7 days
1:40:211 hour, 40 minutes, 21 secondsdepending on how paranoid you are how secure you want your systems to be and for every subsequent request the user
1:40:291 hour, 40 minutes, 29 secondswill attach the access token but once the 5 minute window is gone once the access token is expired hired.
1:40:371 hour, 40 minutes, 37 secondsTechnically what happens the server will obviously throw 401 unauthorized response code back to the client and in
1:40:441 hour, 40 minutes, 44 secondsthe client when it sees that our server has responded with 401. What it will do?
1:40:501 hour, 40 minutes, 50 secondsIt will use the refresh token and the refresh token is supposed to be saved by the client upon successful login
1:40:591 hour, 40 minutes, 59 secondscompletion which it will receive from the server. The client will save this refresh token somewhere safe in local storage. And when the access token is
1:41:061 hour, 41 minutes, 6 secondsexpired, the client will send the refresh token back to the server saying that uh the access token is expired. I
1:41:141 hour, 41 minutes, 14 secondsneed a new access token. The server will check the validity of this refresh token and it will check whether the refresh token is expired or not. If it is not,
1:41:221 hour, 41 minutes, 22 secondsthen it will again issue two sets of token again a new access token and a new refresh token and the cycle continues.
1:41:291 hour, 41 minutes, 29 secondsAfter that what happens with this flow is even if the account gets compromised in some way and the attacker is able to
1:41:381 hour, 41 minutes, 38 secondsget a hold of the access token then the session will only last for 5 minutes after that they cannot refresh the token
1:41:451 hour, 41 minutes, 45 secondssince they do not have access to the refresh token. Even if they do have access to the refresh token again that will also expire in one day. So these
1:41:541 hour, 41 minutes, 54 secondsare not perfect workarounds but these are the workarounds that the community and the engineering standards have come
1:42:011 hour, 42 minutes, 1 secondup with to mitigate the revocation challenge of JWTs. And another confusion
1:42:081 hour, 42 minutes, 8 secondsthat usually happens is this particular string which is the payload part of the JWT. This is just a B 64 encoded string.
1:42:181 hour, 42 minutes, 18 secondsSo if we take this and let's paste 64 we paste here and we say decode then we can
1:42:251 hour, 42 minutes, 25 secondssee the full JSON here ID of the user the name whether the user is admin or not when was this issued etc. Of course
1:42:331 hour, 42 minutes, 33 secondswe cannot really go ahead and make any change here. Let's try to do that. Let's say instead of John do we remove the E
1:42:401 hour, 42 minutes, 40 secondspart. So now it's just John do and we take this and we let's say we want to encode this. We paste this new JSON and
1:42:491 hour, 42 minutes, 49 secondswe encode it in the new B 64 and let's paste let's copy this new B 64 string.
1:42:561 hour, 42 minutes, 56 secondsGo back to RGWT and let's try to change it here. Now the moment you try to change the payload in the signature part
1:43:041 hour, 43 minutes, 4 secondswhich is in turn the verification part it says that the signature verification has failed which means that the server will immediately know someone has
1:43:131 hour, 43 minutes, 13 secondstampered with the payload and this JWT should not be trusted and the server will not allow the request to go
1:43:201 hour, 43 minutes, 20 secondsthrough. But the fact that this string is just a base 64 encoded string means means that we should not store any kind
1:43:291 hour, 43 minutes, 29 secondsof sensitive information inside this only store those kinds of information which when exposed to external users or
1:43:371 hour, 43 minutes, 37 secondsmalicious users. There is nothing much they can do with that information. It is only helpful to our server. And the last
1:43:451 hour, 43 minutes, 45 secondsproblem and the most discussed problem with are the storage. Where should you
1:43:521 hour, 43 minutes, 52 secondskeep the JWT token when you send it back to the client? Where is the ideal spot for the client to keep the JWT token?
1:44:011 hour, 44 minutes, 1 secondNow, local storage is still the most used solution even though local storage is vulnerable to a lot of different
1:44:101 hour, 44 minutes, 10 secondskinds of attacks since it is accessible by any JavaScript snippet if your site is vulnerable to XSS based attacks. So,
1:44:181 hour, 44 minutes, 18 secondslocal storage is obviously not a good choice since XSS can steal it. The second option is cookies and for cookies
1:44:271 hour, 44 minutes, 27 secondsagain in order to prevent JavaScript from accessing that cookie you have to make it a HTTP only cookie which we just
1:44:351 hour, 44 minutes, 35 secondsdiscussed. Now with all this you are anyway back to our cookie based solution the HTTP only cookie based session
1:44:421 hour, 44 minutes, 42 secondssolution. So my general advice when it comes to authentication, when you're choosing between stateless and stateful
1:44:491 hour, 44 minutes, 49 secondsauthentication is unless you have specific scaling requirements like horizontal scaling, multiple servers
1:44:561 hour, 44 minutes, 56 secondsbeing able to authenticate a particular user request, unless you are in a situation like that, always prefer stateful authentication, always prefer
1:45:051 hour, 45 minutes, 5 secondssessions. And even if you have scaling requirements, even if you have a requirement where multiple servers need
1:45:121 hour, 45 minutes, 12 secondsto authenticate a particular user request, you can make use of distributed key value pair based databases like
1:45:191 hour, 45 minutes, 19 secondsradius to store the user sessions. That is not a problem. So session based authentication, stateful authentication
1:45:261 hour, 45 minutes, 26 secondsis always preferred and always advised as per my opinion over stateless authentication. The tradeoffs of
1:45:341 hour, 45 minutes, 34 secondsstateless authentication are just not worth it. Stateful authentication or session based authentications are even
1:45:411 hour, 45 minutes, 41 secondssimpler. The revocation strategies very straightforward and the whole workflow
1:45:481 hour, 45 minutes, 48 secondsand the architecture is compatible with most kind of SAS projects. But if you do
1:45:561 hour, 45 minutes, 56 secondsuse JWTs, always use short expiration times. something from minutes to hours,
1:46:031 hour, 46 minutes, 3 secondsnot days. And implement refresh token flows with serverside storage and always use HTTP only cookies rather than local
1:46:121 hour, 46 minutes, 12 secondsstorage. With all these different workarounds, you can make the pain points of stateless authentication go
1:46:201 hour, 46 minutes, 20 secondsaway, but they still feel like hacks as compared to a stateful authentication.
1:46:251 hour, 46 minutes, 25 secondsOne more important piece of topic when we are talking about authentication is rate limiting. A very important mechanism for securing your
1:46:341 hour, 46 minutes, 34 secondsauthentication. Without rate limiting, if you have set up your server, what happens? An attacker, a malicious user,
1:46:411 hour, 46 minutes, 41 secondsthey can try thousands of requests per second, per minute, millions of billions of requests for trying different
1:46:491 hour, 46 minutes, 49 secondsdifferent kinds of password, different different combinations of username and passwords on your server on your authentication endpoint. And since you
1:46:571 hour, 46 minutes, 57 secondsare not limiting the rate at which a particular user can make API calls or send you requests, all of these go
1:47:051 hour, 47 minutes, 5 secondsthrough. Now from this two things can happen. One, they are [snorts] able to find a match and get access to a user's
1:47:131 hour, 47 minutes, 13 secondsaccount which is very bad or second they send such a volume of requests to your server that your server cannot handle
1:47:221 hour, 47 minutes, 22 secondsthe load of all these requests per second and your server crashes. This is also bad. So rate limiting is obviously
1:47:291 hour, 47 minutes, 29 secondsa very important and a mandatory security mechanism for your authentication workflow and also your
1:47:371 hour, 47 minutes, 37 secondsother endpoints some kind of global endpoint and the general practice is you should be more restrictive when it comes
1:47:441 hour, 47 minutes, 44 secondsto your rate limiting configurations for your authentication workflows for your authentication endpoints and you should
1:47:521 hour, 47 minutes, 52 secondsbe a little more generous when it comes to your other endpoints. So the configurations for rate limiting uh
1:48:001 hour, 48 minutesdiffers whether it is your authentication endpoint or your general service endpoints. Since we are talking about authentication, it is also
1:48:081 hour, 48 minutes, 8 secondsrecommended to have multiple layers of rate limiting not just a very simple straightforward rate limiting strategy
1:48:171 hour, 48 minutes, 17 secondsfor your authentication endpoints. uh first layer usually is per IP rate limiting which means that you limit how
1:48:261 hour, 48 minutes, 26 secondsmany login attempts can come from a single IP in a given time frame maybe something like 10 attempts per minute.
1:48:341 hour, 48 minutes, 34 secondsThis will help you stop automated attacks. But there are some problems with per IP based rate limiting because
1:48:421 hour, 48 minutes, 42 secondsin a lot of organizations, universities, the outgoing IP address might match of different different users who are trying
1:48:501 hour, 48 minutes, 50 secondsfrom different different devices because all of them go through the same hop. So that will not give you the correct rate
1:48:581 hour, 48 minutes, 58 secondslimiting metric all the time. And even if you don't consider that with the modern network infrastructure at current
1:49:051 hour, 49 minutes, 5 secondstimes, attackers have techniques to use multiple IP addresses using things like
1:49:111 hour, 49 minutes, 11 secondsbotn nets or proxy networks, VPNs or rotating IPs. There are a lot of exploiting techniques. So IP based
1:49:201 hour, 49 minutes, 20 secondslimiting does not really work to mitigate advanced attacks. So another strategy that you can implement is per
1:49:281 hour, 49 minutes, 28 secondsaccount locking or per account limiting which means you limit how many failed attempts can happen for a single
1:49:371 hour, 49 minutes, 37 secondsaccount. So maybe like five failures per 15 minutes should log the account for 24 hours unless they contact the support.
1:49:471 hour, 49 minutes, 47 secondsSo this will help you stop attacks that rotate IP addresses or target a particular account. But for this if the
1:49:561 hour, 49 minutes, 56 secondsattackers use another clever trick which is trying one password let's say something like 1 2 3 4 5 and they try
1:50:041 hour, 50 minutes, 4 secondsthis one password across different accounts. So one attempt at account A one attempt at account B and so on. In
1:50:121 hour, 50 minutes, 12 secondsthat case your per account limiting or per account locking will not work. And since they're anyway using multiple IP
1:50:191 hour, 50 minutes, 19 secondsaddress, multiple IP addresses, your first layer of rate limiting which is per IP rate limiting that will also not work and this attack will go through. So
1:50:281 hour, 50 minutes, 28 secondsfor this the last resort that you can implement is global rate limiting which
1:50:351 hour, 50 minutes, 35 secondsmeans that how many login attempts your system can take in a given time frame or
1:50:421 hour, 50 minutes, 42 secondshow many failed login attempts your system can take in a given time frame.
1:50:461 hour, 50 minutes, 46 secondsSo even if the attacker uses multiple IP addresses and tries a single password across a lot of accounts and for your
1:50:541 hour, 50 minutes, 54 secondsglobal rate limiting you have configured that in your whole system in 1 minute you will only allow let's say 100 attempts per minute your whole
1:51:021 hour, 51 minutes, 2 secondssystemwide in that case the moment the attacker process the number 100 for their attacking attempt for your
1:51:101 hour, 51 minutes, 10 secondspassword brute forcing your system will raise an alert and you will be able to flag that incident and you can actively
1:51:191 hour, 51 minutes, 19 secondstry block all those IP addresses. You can try showing capture to all your users to filter out all the genuine users from the malicious users etc etc.
1:51:301 hour, 51 minutes, 30 secondsUsing this layered approach of rate limiting you can prevent two things. the attackers getting access to the account
1:51:381 hour, 51 minutes, 38 secondsof a genuine user through brute forcing and your servers crashing because the thousands of requests per second the
1:51:471 hour, 51 minutes, 47 secondsattacker is sending to your server. So rate limiting is obviously a very important strategy whenever we are talking about security. We talked about
1:51:551 hour, 51 minutes, 55 secondsauthentication. Now it's turn for authorization. Again, if you want to go deep into authorization and the
1:52:021 hour, 52 minutes, 2 secondsmechanics of it, please watch the authentication and authorization video separately. This is solely focused on
1:52:091 hour, 52 minutes, 9 secondsthe issues, the security issues related to authorization. And we already discussed the security issues related to
1:52:161 hour, 52 minutes, 16 secondsauthentication. To briefly explain, authorization basically means while authentication means the identity of the user to identify which row in our
1:52:251 hour, 52 minutes, 25 secondsdatabase, which row in the users table in our database is associated with the user who is trying to access our system
1:52:321 hour, 52 minutes, 32 secondscurrently. The same way when we say authorization it basically means after we have identified the user after we
1:52:401 hour, 52 minutes, 40 secondsknow exactly which user we are talking about. The next step is what are the permissions of the user? What are the
1:52:481 hour, 52 minutes, 48 secondsactivities that the user is allowed to perform in our system in our web app and in turn in our back end that's basically
1:52:561 hour, 52 minutes, 56 secondsthe difference between authentication and authorization. Now the confusion and when I say confusion I don't mean the obvious confusion which is confusing the
1:53:051 hour, 53 minutes, 5 secondsdefinition between authentication and authorization. I'm pretty sure any engineer can easily understand what is the difference between these two. But
1:53:141 hour, 53 minutes, 14 secondsthe confusion that happens in a technical implementation between authentication and authorization that's where most of these vulnerabilities arise that is related to authorization.
1:53:241 hour, 53 minutes, 24 secondsFor example, I'll take a very realistic scenario that I often see in code bases.
1:53:291 hour, 53 minutes, 29 secondsMost probably we have already discussed all these things. But we have a routing layer. This is the first entry point of
1:53:361 hour, 53 minutes, 36 secondsour backend system. From routing layer, we go to handlers which deals with things like request body parsing and
1:53:451 hour, 53 minutes, 45 secondsvalidation and passing all the validated data to our service layer. And our service layer interacts with our
1:53:521 hour, 53 minutes, 52 secondsrepository layer. Okay. So usually what happens we place our authentication middleware which is like require o
1:54:001 hour, 54 minutessomething like this. We place this at the routing layer after finding out which route the user is trying to access
1:54:071 hour, 54 minutes, 7 secondsbecause for login routes and for some of the public routes we do not need the user to be authenticated. So depending
1:54:141 hour, 54 minutes, 14 secondson what routes the user is trying to access, we place this middleware which checks if it is stateful authentication, the presence of the cookie with the
1:54:221 hour, 54 minutes, 22 secondssession ID and the validity of that. And in case of stateless authentication, it checks for the JWT token in the authorization header and the validity of
1:54:311 hour, 54 minutes, 31 secondsthat. If there is something wrong in there, it throws either 401 403 back to the user asking the user to properly authenticate. Now this happens at the
1:54:401 hour, 54 minutes, 40 secondsrouting layer. After this point, what happens? The confusion arises here. The confusion is once the user is
1:54:471 hour, 54 minutes, 47 secondsauthenticated, we have this false sense of security that now that we know the
1:54:541 hour, 54 minutes, 54 secondsuser is our own platform's user and we already have the data about the user, we have already authenticated the user. Now
1:55:031 hour, 55 minutes, 3 secondsthe user is allowed to access any parts of any of the systems, right? The handler, any kind of handler, any kind of service, any kind of repository. Of
1:55:111 hour, 55 minutes, 11 secondscourse, we place some very obvious authorization related checks also at the routing layer, which is things like if
1:55:191 hour, 55 minutes, 19 secondsthe user is a member or the user is an admin or the user is a super admin etc etc. Or if we go a little bit more
1:55:281 hour, 55 minutes, 28 secondsgranular, if the user has access to the read permission on the entity books, if the user has access to write permission
1:55:371 hour, 55 minutes, 37 secondsthe entity books, things like that. If we are going more granular on the authorization layer. Okay, again that is
1:55:451 hour, 55 minutes, 45 secondsstill at the routing layer but the confusion the security vulnerabilities that arise at the service and deposit
1:55:521 hour, 55 minutes, 52 secondslayer because because let's say at our routing layer we have a require o middleware which properly authenticated
1:55:591 hour, 55 minutes, 59 secondsthe user. We checked that the user has a proper session ID in the cookie and the user is authenticated. In the next
1:56:071 hour, 56 minutes, 7 secondslayer, we also check the authorization of the user which is the user has the permission of read books is a granular
1:56:151 hour, 56 minutes, 15 secondspermission which states that this particular user has the permission to have read access on the entity books in
1:56:221 hour, 56 minutes, 22 secondsour database. Okay. Now finally we let the user pass to our handler layer service layer repository. Now the API the particular endpoint that the user is
1:56:311 hour, 56 minutes, 31 secondstrying to access is this one / books with a search parameter which says id equals to something like five. Now what
1:56:401 hour, 56 minutes, 40 secondsis happening here in our web app in our front end we have an interface here where we are showing a list of books to
1:56:481 hour, 56 minutes, 48 secondsthe user and there is a search bar here and there are some filters here and in the filters there is one particular
1:56:551 hour, 56 minutes, 55 secondsfilter where they can pass multiple book ids here and we will only show the details of those books here. We will
1:57:021 hour, 57 minutes, 2 secondsonly show the books in the table which matches one of these ids. Since the user selected or passed the ID five here our
1:57:111 hour, 57 minutes, 11 secondsfront end made an API call and this is the API for that which is /books in a search parameter we are saying ID equals
1:57:181 hour, 57 minutes, 18 secondsto 5. And this again at the first entry level it hit our routing layer. We check the authentication check the
1:57:261 hour, 57 minutes, 26 secondsauthorization with the granular permission. And finally in the service method we call the repository layer and this is the final query that we ran
1:57:341 hour, 57 minutes, 34 secondswhich is select star from books where id equals to this is the final query we run and whatever the result that we got we
1:57:421 hour, 57 minutes, 42 secondsreturned back to our front end and the user was able to see here. Okay that was the whole experience. Now the problem
1:57:491 hour, 57 minutes, 49 secondshere is yes this part the problem was this particular book id the book number five this is not a resource and not an
1:57:591 hour, 57 minutes, 59 secondsentity which was created by the user for which the user has access to which means the book five is not of this user but
1:58:071 hour, 58 minutes, 7 secondssince they pass this particular ID in the filter and we call the API and since in the API layer we are not doing an authorization check. So what we should
1:58:161 hour, 58 minutes, 16 secondshave done is after this query we should have wrote and user id equals to what is context dot user ID. Whatever user ID
1:58:251 hour, 58 minutes, 25 secondsthat we were able to fetch at our authentication reader we store it in our request context and we have to match
1:58:321 hour, 58 minutes, 32 secondsthat in our database query to make sure that we only return the books for which
1:58:391 hour, 58 minutes, 39 secondsthe user has access to. Now this is the kind of confusion that I'm talking about. Just because the user was able to
1:58:471 hour, 58 minutes, 47 secondspass the authentication check, just because the user was able to pass authorization check of having read access to books does not mean they have
1:58:551 hour, 58 minutes, 55 secondsaccess to all books in our system. So in our database layer for every single query we have to deliberately think what
1:59:031 hour, 59 minutes, 3 secondsare the entities exactly that the user has access to. on a high level uh because of this kind of confusion a lot of authorization related vulnerabilities
1:59:121 hour, 59 minutes, 12 secondsarise. So let's talk about a a few famous ones for which we have already named those vulnerabilities. The first
1:59:191 hour, 59 minutes, 19 secondskind of vulnerability is broken object level authorization or in short BA. Now this vulnerability which is called
1:59:281 hour, 59 minutes, 28 secondsbroken object level authorization. This is exactly the scenario that I mentioned above. Just a fancy way of describing it. Which means that our system does not
1:59:371 hour, 59 minutes, 37 secondscheck the authorization of a user on entities on database level. It just checks the authentication and authorization during our routing layer
1:59:451 hour, 59 minutes, 45 secondsbut does not check it at our repository level. So that kind of scenario can cause this vulnerability which is called broken object level authorization. Now
1:59:531 hour, 59 minutes, 53 secondsthis scenario I explained sounds a little harmless but someone with more technical knowledge what they can do they can write a script they can iterate
2:00:022 hours, 2 secondsthrough all possible ids of books in our system but instead of books it can also be invoices or payment related
2:00:092 hours, 9 secondsinformation in our database and they can download every single invoice from our system they can get a hold of all users
2:00:162 hours, 16 secondsfinancial data and they can also modify they can also tamper with the invoice URLs uh account numbers etc. A lot of
2:00:252 hours, 25 secondsdamage can be done if we are not careful about broken object level authorization.
2:00:302 hours, 30 secondsSo how do we actually fix this? How do we fix BA? As I have already mentioned, the fix is pretty simple, pretty
2:00:392 hours, 39 secondsintuitive, which means that even though we check authentication at the routing layer, even though we check authorization at the routing layer for
2:00:472 hours, 47 secondsentity level, which is read invoices, for example, in our repository layer, in our service layer, we also have to make
2:00:542 hours, 54 secondsanother check, which means that don't just fetch invoice number five, don't just fetch book ID with ID 5. fetch
2:01:022 hours, 1 minute, 2 secondsbooks or fetch invoices with ID5 and where the created user ID or the user ID also matches the user ID that we were
2:01:112 hours, 1 minute, 11 secondsable to extract the authentication layer which means we stored the user ID in the context and we have to match that in our database query. So what we are saying
2:01:202 hours, 1 minute, 20 secondsinstead of just fetching the book with ID 5 we are fetching the book with ID 5 which also belongs to this user or which
2:01:292 hours, 1 minute, 29 secondsalso can be accessible to this user. We are mindful about authoration till the last point of access which is the
2:01:372 hours, 1 minute, 37 secondsrepository layer. We don't end up with our false sense of security from the routing layer. We have to take it all the way towards our repository. That's
2:01:452 hours, 1 minute, 45 secondsthe way to prevent this broken authorization issue. Now the second important thing which is a very subtle thing here is and I have seen this in a
2:01:532 hours, 1 minute, 53 secondslot of real world systems is backend engineers they try to provide a very good user experience because they are only thinking about the happy path about
2:02:022 hours, 2 minutes, 2 secondstheir own front end they don't entertain the scenario of an attacker trying all these combinations so some engineers
2:02:092 hours, 2 minutes, 9 secondswhat they do when they get an API request let's say with invoice ID 5 an API which is supposed to fetch the
2:02:182 hours, 2 minutes, 18 secondsinvoice invoice details with the id five. So what they do they try to fetch the invoice details with some kind of
2:02:242 hours, 2 minutes, 24 secondsdbquery db.query something something and they find this particular invoice entity. Then at the next step what they
2:02:312 hours, 2 minutes, 31 secondsdo they check if the context dot user is equals to invoice dot user ID they have
2:02:382 hours, 2 minutes, 38 secondsthis condition. If this condition does not match they throw an 403 error which means forbidden. Now technically this is
2:02:472 hours, 2 minutes, 47 secondsright. We are supposed to throw 43 errors, forbidden errors whenever we have an issue related to authorization, whenever we have an issue related to a
2:02:562 hours, 2 minutes, 56 secondsuser not having access to a particular entity. But the problem with this is if we return 403, if we return this
2:03:052 hours, 3 minutes, 5 secondsparticular response which is forbidden, we are confirming the fact that this particular invoice, the invoice number
2:03:122 hours, 3 minutes, 12 secondsfive, which the attacker, if they have malicious intention, they most likely have guessed. They don't know for sure that this particular ID exists or not.
2:03:222 hours, 3 minutes, 22 secondsthey have guessed this ID and they're trying to verify if they can get access to this invoice or at least they can make sure this particular invoice exists
2:03:312 hours, 3 minutes, 31 secondsin our system so that they have other ways to get an access to it. The moment we throw a forbidden error, we are saying that this particular invoice
2:03:392 hours, 3 minutes, 39 secondsexists in our system but we will not give you access to that. Even though you did prevent an attack there but you also
2:03:472 hours, 3 minutes, 47 secondsdid some amount of information leakage which can also be destructive over the long run because if you are following
2:03:562 hours, 3 minutes, 56 secondsthis pattern then an attacker can come up with a list of ids 5 17 18 whatever a
2:04:032 hours, 4 minutes, 3 secondslist of ids and they can enumerate they can call your API in a loop and they can find out these are all the invoices that
2:04:102 hours, 4 minutes, 10 secondsexist in the system so that they can go ahead and plan another layer of attack something like social engineering attack
2:04:172 hours, 4 minutes, 17 secondswhich involves interacting with humans fooling humans and tricking humans into extracting sensitive details from our
2:04:252 hours, 4 minutes, 25 secondssystem and that is the reason another important point that we have to keep in mind is when it comes to authorization
2:04:322 hours, 4 minutes, 32 secondsrelated checks we have to be a little more reserved about it. So ideally in this scenario when we get a API call for
2:04:412 hours, 4 minutes, 41 secondsan invoice with ID 7 ideally what we should check instead of checking the existence of this invoice in one
2:04:502 hours, 4 minutes, 50 secondsdatabase query and then checking if the user has access or not then throwing a 403 forbidden error. Instead of doing
2:04:562 hours, 4 minutes, 56 secondsall this simply what we can do is we just write a very simple SQL query which just say select star from invoices where
2:05:062 hours, 5 minutes, 6 secondsid equals to 7 and user id equals to whatever context dot user ID and when we run this since this particular invoice
2:05:152 hours, 5 minutes, 15 secondsthis does not belong to this user what we'll get no rows and when we get no rows error by default what we do we
2:05:222 hours, 5 minutes, 22 secondsreturn a 404 which is not found not found response code back to our client.
2:05:282 hours, 5 minutes, 28 secondsAnd since we return not found as a response for this particular query, the attacker, they cannot tell the difference between an invoice that does
2:05:372 hours, 5 minutes, 37 secondsnot exist in our system versus an invoice that exists in our system but that belongs to someone else. If they
2:05:442 hours, 5 minutes, 44 secondscan make sure if they can verify point number two, they can resort to other layers of attack. Other layers of attack
2:05:512 hours, 5 minutes, 51 secondswhich is mostly social engineering. Now that they cannot differentiate between these two, they cannot tell if the invoice exists in our database in the
2:05:592 hours, 5 minutes, 59 secondsfirst place which in turn helps preventing the other layers of attack since we stopped them at the root level without giving them any kind of
2:06:082 hours, 6 minutes, 8 secondsinformation. Now this whole thing this authorization check database query level this needs to happen not just for select
2:06:162 hours, 6 minutes, 16 secondsqueries not just for view queries where we are returning information.
2:06:192 hours, 6 minutes, 19 seconds[clears throat]
2:06:202 hours, 6 minutes, 20 secondsThis needs to happen for any kind of database query which is either edit which means update or delete or insert any kind of database query that we run.
2:06:302 hours, 6 minutes, 30 secondsWe need to check this authorization of the user at the database level without leaking any information. That is also an
2:06:382 hours, 6 minutes, 38 secondsimportant. Now another similar vulnerability another similar vulnerability here is broken function level authorization. Now this is pretty
2:06:472 hours, 6 minutes, 47 secondsmuch similar to the above vulnerability which is BA and object level authorization but this has a different
2:06:542 hours, 6 minutes, 54 secondsangle. So this is more about restricting the access to functions as compared to restricting the access to data which is
2:07:022 hours, 7 minutes, 2 secondsabout this DFL is about functions and what kind of functions do we mean are sensitive functions especially the
2:07:102 hours, 7 minutes, 10 secondsfunctions which are only supposed to be accessed by our admins. Let's say we have an endpoint which is something like
2:07:192 hours, 7 minutes, 19 seconds/ admin/invoices again. Now this particular endpoint is only supposed to be accessed by the site
2:07:272 hours, 7 minutes, 27 secondsadmin so that they can review different different invoices. They can provide support to the clients whenever there is some kind of issue related to an
2:07:362 hours, 7 minutes, 36 secondsinvoice. Now for this particular endpoint we cannot do this which is this pattern select star from invoices. We
2:07:442 hours, 7 minutes, 44 secondscannot put a condition here which is where id equals to five user id equals to context dot. We cannot do that here
2:07:522 hours, 7 minutes, 52 secondsbecause the admin needs to see all the invoices of our system. There should be no wear condition. Even if there is a wear condition it should be only for
2:08:002 hours, 8 minutesfiltering like active invoices or pending invoices etc etc. There should be no authorization related checks here.
2:08:062 hours, 8 minutes, 6 secondsFor that reason this is not a object authorization related vulnerability.
2:08:112 hours, 8 minutes, 11 secondsThis is a function authorization vulnerability which means that let's say we have an admin panel here and in this admin panel we are listing all the
2:08:192 hours, 8 minutes, 19 secondsinvoices by using this type of API which fetches all the invoices of our system and shows it to our admin. Now one clever trick that we did was we did not
2:08:282 hours, 8 minutes, 28 secondsshare this URL which is safe do web.app app whatever is your URL is you did not
2:08:352 hours, 8 minutes, 35 secondsshare this particular URL with anyone only the admin knows this URL but apart from that you don't have any other kind
2:08:422 hours, 8 minutes, 42 secondsof security mechanism here if the admin knows this URL and as long as the admin is a user of our platform they can go
2:08:502 hours, 8 minutes, 50 secondsinto the admin panel they can login as usual the login flow is same for a regular member and the admin the only difference is the URL the access to the
2:08:582 hours, 8 minutes, 58 secondsURL once any user is able to login into the admin panel they can call this particular API and they will be able to see all the invoices of our system. Now
2:09:082 hours, 9 minutes, 8 secondsagain this sounds a little stupid but these kinds of vulnerabilities still happen in legacy systems where people
2:09:152 hours, 9 minutes, 15 secondstry to provide security through obscurity. This is a very famous phrase in the world of web security which means
2:09:242 hours, 9 minutes, 24 secondsthat instead of providing actual security instead of providing robust security what you do you just hide information you just do clever tricks
2:09:322 hours, 9 minutes, 32 secondsand you just do a lot of assumptions and you just feel this false sense of security that your system cannot be
2:09:402 hours, 9 minutes, 40 secondsaccessed by malicious users or attackers. This is exactly the same case. Just by assuming that no other user has access or knowledge about this
2:09:492 hours, 9 minutes, 49 secondsURL, our API is safe or our admin panel is safe. That is not the case. This whole setup can backfire. As long as someone monitors your internet traffic
2:09:572 hours, 9 minutes, 57 secondsand the moment they see this particular URL and they find out that there are no admin level checks in your system, they can call this API independently and they
2:10:062 hours, 10 minutes, 6 secondscan get a hold of all of your invoices in your system. The mitigation to this is something that we have already discussed. The routing layer we perform
2:10:152 hours, 10 minutes, 15 secondsauthentication and after authentication we also need to perform authorization and in the authorization we not just
2:10:222 hours, 10 minutes, 22 secondscheck the granular permissions in this case which is read invoices which is in our case true. A user who is trying to
2:10:302 hours, 10 minutes, 30 secondsaccess their invoices, they also have read invoices permission. And a user who is trying to access all information,
2:10:372 hours, 10 minutes, 37 secondswhich is the admin level function, they will also have this same permission is read invoices. The only difference is
2:10:432 hours, 10 minutes, 43 secondsthe user role. So this user is a normal user which is something like member and the admin will have a role something
2:10:512 hours, 10 minutes, 51 secondslike admin. So another middleware should be present here. Not just our permission middleware, also the role middleware
2:10:592 hours, 10 minutes, 59 secondswhich makes sure that the user that is requesting access to this function which is requesting access to this particular API has the role of admin. They are
2:11:082 hours, 11 minutes, 8 secondsauthorized to access this particular API as admin. Then only we let them call this function and then only we return
2:11:152 hours, 11 minutes, 15 secondsall the invoices of our system. That is how we prevent broken function level authorization. Another interesting
2:11:222 hours, 11 minutes, 22 secondsvulnerability here is indirect object references and broken access control patterns which talks about using
2:11:302 hours, 11 minutes, 30 secondssequential ids of your database which is something like 101 102 103 and using
2:11:372 hours, 11 minutes, 37 secondsthese in your APIs something like /invoices slash 1 02 to fetch the invoice information of this particular invoice.
2:11:472 hours, 11 minutes, 47 secondsUsing this pattern enables [clears throat] attackers to guess all the other invoices in our system, the existence of all the other 101 and 103
2:11:572 hours, 11 minutes, 57 seconds109 and so on. Since our ids are sequential, since they are predictable, they are prone to all kinds of attacks, all kinds of enumeration based attacks.
2:12:072 hours, 12 minutes, 7 secondsAs long as the attacker can predict the existence of all these invoices in a system, they can plan more number of
2:12:142 hours, 12 minutes, 14 secondsattacks targeting these. One prevention to this is using uu id as our primary key which is looks something like this
2:12:232 hours, 12 minutes, 23 secondshere. These are randomly generated and often used as database primary keys.
2:12:282 hours, 12 minutes, 28 secondsThey're also URL friendly etc etc. But using UID also comes with a a couple of
2:12:352 hours, 12 minutes, 35 secondsperformance related issue that you have to read about. But generally UIDs are recommended for this. Okay. Now that we
2:12:422 hours, 12 minutes, 42 secondshave discussed all this stuff about authorization, try to cover two summarizing points which will cover all
2:12:502 hours, 12 minutes, 50 secondsthese vulnerabilities in a very simple manner. After discussing all these vulnerabilities related to authorization, we can categorize the
2:12:582 hours, 12 minutes, 58 secondsauthorization related attacks into two types. One is horizontal authorization attacks. The other one is vertical
2:13:052 hours, 13 minutes, 5 secondsattacks. Now this is a very simple mental model a very simple mental framework that you can use instead of memorizing all these different
2:13:132 hours, 13 minutes, 13 secondsvulnerabilities related to authorization. You can just think it in a very intuitive way. First [clears throat] is horizontal. Now horizontal authorization attacks involve
2:13:222 hours, 13 minutes, 22 secondsuser A getting access to the resources of user B due to some incapability some
2:13:292 hours, 13 minutes, 29 secondskind of linkage in our system. is usually happens because we ignore authorization at the database level and we call it horizontal authorization
2:13:382 hours, 13 minutes, 38 secondsattack because the scope widens here. We talking about different different users. The scope widens here at a system level.
2:13:462 hours, 13 minutes, 46 secondsThat is one kind of attack and under this we have a broken object level authorization that we have discussed and
2:13:522 hours, 13 minutes, 52 secondsthis is also called ID or something like indirect object reference. Both of them mean the same thing. Now what is
2:14:012 hours, 14 minutes, 1 secondvertical authorization attack? This is the other case that we discussed which is BFLA which means a user after entering into our system instead of
2:14:102 hours, 14 minutes, 10 secondswidening their scope horizontally what they do at our system level they widen their scope vertically which means
2:14:172 hours, 14 minutes, 17 secondsgetting access to more of our systems resource instead of other users which was the case when we talked about admin
2:14:242 hours, 14 minutes, 24 secondslevel scenario. So after entering into our system, a user is able to get access to the functions sensitive functions
2:14:322 hours, 14 minutes, 32 secondswhich are only accessible to an to an admin user. So these are the two categories of authorization related
2:14:392 hours, 14 minutes, 39 secondsattacks that we just discussed. Now to discuss the framework, how do we actually mitigate how do we actually
2:14:472 hours, 14 minutes, 47 secondsprevent all these authorization related attacks? First thing is you need to centralize your authorization logic. You should not scatter your authorization
2:14:562 hours, 14 minutes, 56 secondsrelated checks throughout your codebase where they'll be applied inconsistently or or they are prone to getting
2:15:032 hours, 15 minutes, 3 secondsforgotten. So you should have a clear authorization layer from where every single request passes through right all
2:15:112 hours, 15 minutes, 11 secondsyour logic related to authorization live in the same place so that it is easy to understand by all engineers in your team and it is easy to maintain and it is
2:15:202 hours, 15 minutes, 20 secondseasy to scale. Second thing is a very simple framework which is called default deny which basically means that once you
2:15:282 hours, 15 minutes, 28 secondshave your authorization layer the framework that you should follow is if your authorization logic does not
2:15:352 hours, 15 minutes, 35 secondsexplicitly allow something does not explicitly allow certain permission certain user role or whatever then you should by default deny it. Instead of
2:15:442 hours, 15 minutes, 44 secondschecking the other way around, you should deny any other kind of conditions which is not explicitly allowed in your
2:15:512 hours, 15 minutes, 51 secondslogic. This way what happens when you add new resources in your database or new endpoints in your routing layer, they are protected by default. Even
2:16:002 hours, 16 minutesthough you forget to grant access to them in your authorization layer, but until you do that, they are protected by default. Now that is a very important
2:16:092 hours, 16 minutes, 9 secondssafety mechanism. Third thing, test authorization specifically which means that don't just test your happy parts. A
2:16:162 hours, 16 minutes, 16 secondsnormal user, a benign user, a genuine user is able to go through the whole workflow correctly and you move on from there. That is not how you should be
2:16:252 hours, 16 minutes, 25 secondsbuilding systems. You should also test for the edge cases which means that user A should not be able to access the
2:16:332 hours, 16 minutes, 33 secondsresources of user B. Same way a regular member role user should not be able to
2:16:402 hours, 16 minutes, 40 secondsaccess the functions of a user with the role of admin or an unauthenticated user
2:16:472 hours, 16 minutes, 47 secondsshould not be able to access any kind of authenticated resources in your system and should not test these things
2:16:562 hours, 16 minutes, 56 secondsmanually. You should have automated tests in your system. a dedicated test just for authentication authorization which checks for all these use cases
2:17:042 hours, 17 minutes, 4 secondsbecause if you test all these scenarios manually most likely there will be some change in your system someday which will
2:17:112 hours, 17 minutes, 11 secondsbreak one of these functionalities and since you are manually testing all these things. It cannot be as comprehensive as automated test and you'll miss one of
2:17:192 hours, 17 minutes, 19 secondsthese scenarios and that will leave a huge security hole in your system. If you have an automated test suite, every time a new change is added to your
Chapter 11: Cross-Site Scripting (XSS)
2:17:282 hours, 17 minutes, 28 secondssystem in your CI/CD pipeline, all these authentication and authorization related test suites are run. And you can be rest
2:17:362 hours, 17 minutes, 36 secondsassured that your system is still secure as the day you build your authentication authorization system, no matter how many
2:17:432 hours, 17 minutes, 43 secondsadditional changes are added to your system over the time. And the last thing is audit logs. Every time a sensitive
2:17:502 hours, 17 minutes, 50 secondsresource something like an admin endpoint is accessed you should log that in your audit table that this particular
2:17:582 hours, 17 minutes, 58 secondsendpoint was accessed at this time stamp by this particular user etc etc. Same way every time an authorization check
2:18:052 hours, 18 minutes, 5 secondsfails when a user tries to access the resources of user B you should flag that incident and you should log that as a
2:18:142 hours, 18 minutes, 14 secondsbreach event dedicated because if there is someone who's trying to probe your system if there is someone who is trying to break your system you should have the
2:18:232 hours, 18 minutes, 23 secondsknowledge of that so that you can take advanced preventive measures for those.
2:18:272 hours, 18 minutes, 27 secondsOkay. Now that pretty much covers all the things that you should know when it comes to authentication and
2:18:342 hours, 18 minutes, 34 secondsauthorization. Moving on to our next major vulnerability which is XSS. It stands for crossside scripting. Now we
2:18:432 hours, 18 minutes, 43 secondsare going to see a small demo of this towards the end of this video. So before that we'll just briefly explain what
2:18:522 hours, 18 minutes, 52 secondsthis vulnerability means and how does it work as how to prevent it and we'll actually see it live in the demo. to
2:18:582 hours, 18 minutes, 58 secondsexplain crossite scripting. It means that when a malicious user or an attacker [clears throat]
2:19:052 hours, 19 minutes, 5 secondsthey manage to get their JavaScript any JavaScript code or any JavaScript snippet to execute in a user's browser
2:19:152 hours, 19 minutes, 15 secondsin a genuine users browser in the context of your platform in the context of your front end then this whole attack
2:19:222 hours, 19 minutes, 22 secondsis called cross-sight scripting. It's still not clear how does it work and why it is so dangerous. So let's cover that part first. Why is it actually
2:19:312 hours, 19 minutes, 31 secondsdangerous? So we all know that everything that happens in our browser, all the processing that happens to
2:19:382 hours, 19 minutes, 38 secondsJavaScript. Any kind of computation that runs and JavaScript in the context of a browser can do a lot of things. It can read everything that is happening on a
2:19:472 hours, 19 minutes, 47 secondspage as long as it has the context of that page including the sensitive data.
2:19:522 hours, 19 minutes, 52 secondsIt can also make API requests to a remote server by impersonating as the logged in user because they have access
2:20:012 hours, 20 minutes, 1 secondto the cookie. They have access to the local storage. As long as it is not HTTP only, they have access to the cookie.
2:20:082 hours, 20 minutes, 8 secondsThey can also redirect the user to other pages, pages like fishing pages to fish the credentials of the user. And lastly,
2:20:172 hours, 20 minutes, 17 secondsthey can also alter or they can also change the content of the page to trick
2:20:232 hours, 20 minutes, 23 secondsa genuine user into thinking the website that they are looking at is a completely different website. To summarize, if an
2:20:302 hours, 20 minutes, 30 secondsattacker manages to run their code, their JavaScript code in another user's browser exactly as it sounds like, it
2:20:392 hours, 20 minutes, 39 secondscan be very destructive. Let's look at how this is possible in the first place.
2:20:432 hours, 20 minutes, 43 secondsThe first kind of excss attack that we can talk about is stored excss and this is how it works. Let's say you have a
2:20:512 hours, 20 minutes, 51 secondsblogging platform and in that platform you have a discussion board a comment system discussion board where users can
2:20:592 hours, 20 minutes, 59 secondscome and they can post their comments and other users can reply to that comment etc etc. So if you are aware of
2:21:072 hours, 21 minutes, 7 secondshow markdown rendering works in SPS or in client side JavaScript based
2:21:142 hours, 21 minutes, 14 secondsapplications usually if we want to support markdown in some kind of input then what happens the user writes their
2:21:232 hours, 21 minutes, 23 secondscomment in markdown let's say they use a hashtag to start an heading so that this is a comment then they use hyphens to uh
2:21:322 hours, 21 minutes, 32 secondswrite bullet points etc etc And when we preview this or when we try to render this as markdown, what we do? We use
2:21:412 hours, 21 minutes, 41 secondsthese libraries, if we are talking about the React ecosystem, the most popular client side libraries for interactive
2:21:502 hours, 21 minutes, 50 secondsweb apps, then what happens? This gets converted into HTML using different different libraries like Remark, Rehype,
2:21:582 hours, 21 minutes, 58 secondsand they have a plug-in based architecture. So you can customize how this looks and how to style it etc etc.
2:22:042 hours, 22 minutes, 4 secondsBut this is the whole idea. The user writes their markdown in the input and to show that markdown. You convert it to
2:22:122 hours, 22 minutes, 12 secondsHTML and you provide some kind of styling and you render that HTML by injecting the HTML directly into your
2:22:212 hours, 22 minutes, 21 secondsDOM node. So we just take that and inject whatever in a div or something like that and whatever the user has
2:22:282 hours, 22 minutes, 28 secondstyped bullet points they will be converted to something like lists. So an unordered list starting the tag here li
2:22:372 hours, 22 minutes, 37 secondsfirst point li second point etc. Then closing the unorder list tag here. So the markdown gets converted to this
2:22:462 hours, 22 minutes, 46 secondsparticular HTML and we actually have to go ahead and inject this into the DOM so that it can be rendered and we can see
2:22:552 hours, 22 minutes, 55 secondswhat the user intended us to see. Even though if you are using these popular libraries like Remar, Hype and React,
2:23:032 hours, 23 minutes, 3 secondsall the safety mechanisms are already taken care of. But assuming that you are in a scenario where you are doing all of
2:23:112 hours, 23 minutes, 11 secondsthis yourself or maybe we are talking about a legacy system where the user types some kind of markdown or some kind of HTML and you render it by injecting
2:23:192 hours, 23 minutes, 19 secondsthat into the web page and to store it you send the whole converted HTML to your server and the server in our
2:23:272 hours, 23 minutes, 27 secondsdatabase and the next time the server fetches the server sends it back and the client injects that and shows us in the
2:23:352 hours, 23 minutes, 35 secondscomment list. Now a malicious user what they can do if they want somehow by tampering with the behavior of this
2:23:442 hours, 23 minutes, 44 secondsmarkdown to HTML conversion and finding a hole somewhere they are able to inject a script tag somewhere inside the HTML
2:23:522 hours, 23 minutes, 52 secondsand since we are taking the whole thing and injecting into the DOM what happens this script tag it starts getting
2:23:592 hours, 23 minutes, 59 secondsexecuted as genuine JavaScript code in the context of our platform since that's where this script is injected and that
2:24:072 hours, 24 minutes, 7 secondsis the reason if [clears throat] you take a look at React and search for dangerously set inner HTML come here in
2:24:142 hours, 24 minutes, 14 secondsthe docs as you can see in order to render this particular HTML what you have to do in react is you have to pass
2:24:222 hours, 24 minutes, 22 secondsthe HTML string inside a attribute which is called dangerously set inner HTML.
2:24:272 hours, 24 minutes, 27 secondsThe reactive has intentionally set the name in a way that you are always warned that when you are setting HTML like
2:24:352 hours, 24 minutes, 35 secondsthis, you are on your own and you have to be careful about XSS attacks since there is a possibility that you are
2:24:422 hours, 24 minutes, 42 secondsinjecting scripts into your web app. So this particular vulnerability happens not because of this practice for
2:24:492 hours, 24 minutes, 49 secondsinjecting HTML into the DOM. that has to be done. If you want to render userdefined markup in our web app, then we have to do some kind of injection.
2:24:592 hours, 24 minutes, 59 secondsBut to prevent that what we should have done, what the server should do is when the server receives this particular
2:25:072 hours, 25 minutes, 7 secondsmarkdown, this particular markup structure that the user has typed in the form of a comment, it has to do a step
2:25:142 hours, 25 minutes, 14 secondsof sanitization, which means it has to look for signs detecting if this can be a potential exploit something like the
2:25:232 hours, 25 minutes, 23 secondspresence of script tag etc etc. So the server can detect if a script tag is present and it can strip that off and
2:25:302 hours, 25 minutes, 30 secondsonly save the HTML. If the server does not do that then your web app your platform is prone to an XSS attack
2:25:382 hours, 25 minutes, 38 secondsespecially a stored XSS attack because every user who ends up viewing that
2:25:452 hours, 25 minutes, 45 secondsparticular comment the script tag will start running in their browser. Now the moment the script starts running in their browser, the attacker who has
2:25:542 hours, 25 minutes, 54 secondswritten the script, they can send all their session cookies, all their local storage information to a server which is controlled by the attacker and they can
2:26:032 hours, 26 minutes, 3 secondsview all those sessions and they can if they want hijack those sessions also or they can also retype the user to a fishing page and steal their
2:26:112 hours, 26 minutes, 11 secondscredentials. So there is a lot of damage that can be done here. So you have to be very careful about whenever you are
2:26:182 hours, 26 minutes, 18 secondsinjecting HTML structure into your web app and you have to make sure that when you're storing that user provided markup
2:26:252 hours, 26 minutes, 25 secondsyou are doing proper sendation. There are also different types of excss called reflected XSS which deals with rendering
2:26:332 hours, 26 minutes, 33 secondsthe script tag in your URL. There is also DOM based XSS which is pretty much the same as the scenario that we just
2:26:412 hours, 26 minutes, 41 secondsdiscussed setting the inner HTML property of your web app. But to summarize all these different kinds of
2:26:492 hours, 26 minutes, 49 secondsXSS attacks the cross site scripting attacks all of them happen for a single reason. The root cause for all of these
2:26:582 hours, 26 minutes, 58 secondsvulnerabilities is userdefined content being treated as code rather
2:27:052 hours, 27 minutes, 5 secondsthan data. Again, this is similar to SQL injection attack where the vulnerabilities happened because of the
2:27:142 hours, 27 minutes, 14 secondsconfusion between code and data. And accesss is pretty much the same but instead of happening at the server layer
2:27:222 hours, 27 minutes, 22 secondsinstead of happening at the SQL or database layer it happens in the user's browser. When a user provided data when
2:27:302 hours, 27 minutes, 30 secondsput into a particular languages context in this case our HTML and JavaScript combined gets treated as code instead of what it was meant for which is data.
2:27:422 hours, 27 minutes, 42 secondsThat is exactly when XSS attacks arise.
2:27:452 hours, 27 minutes, 45 secondsThe easy prevention for this is obviously sanitization in your validation layer. Make sure whatever user provided content that you are
2:27:532 hours, 27 minutes, 53 secondsdealing with that you're storing you are properly sanitizing it before storing it in your database. The point appears here
2:28:002 hours, 28 minutesagain that every time you are dealing with user provided content. It does not matter whether it is a user provided
2:28:072 hours, 28 minutes, 7 secondssearch query. It does not matter whether it is user provided HTML or an image which can be of a very big size. Every
2:28:162 hours, 28 minutes, 16 secondstime you are getting something from the user either you're storing it in case of this or you are processing it using your database or you are doing some kind of
2:28:242 hours, 28 minutes, 24 secondsfile handling every time you're dealing with users data you have to be very mindful very careful about how you are handling it. What kind of access you are
Chapter 12: CSRF Overview
2:28:322 hours, 28 minutes, 32 secondsgiving what kind of resources you are spending on this particular operation.
2:28:372 hours, 28 minutes, 37 secondsIf you do that then you can get out of 99% of vulnerabilities very easily.
2:28:422 hours, 28 minutes, 42 secondsAnother prevention here and the technical prevention is CSP is also called as content security policy. Now
2:28:502 hours, 28 minutes, 50 secondscontent security policy is provided by your browsers. This is an HTTP header which is sent by your server back to
2:28:592 hours, 28 minutes, 59 secondsyour browser. And the purpose of this particular SP header is your server tells your browser exactly what kind of
2:29:072 hours, 29 minutes, 7 secondsresources it is supposed to execute and what kind of resources it is supposed to block. Okay, very clear instructions
2:29:142 hours, 29 minutes, 14 secondsabout the what kind of resources it can actually start executing, what kind of resources it should trust. So you can specify using your server things like
2:29:232 hours, 29 minutes, 23 secondsonly run scripts from these specific sources from these specific domains which are coming from our domains or you
2:29:312 hours, 29 minutes, 31 secondscan specify that don't run inline scripts at all. No inline script which means our earlier attack which was
2:29:392 hours, 29 minutes, 39 secondscaused by injecting a script into our DOM. this will completely get blocked since you saying that don't run any kind
2:29:482 hours, 29 minutes, 48 secondsof inline scripts in the context of our web app. So using CSP is also a very robust fix for these kinds of situations
2:29:562 hours, 29 minutes, 56 secondsfor dealing with XSS attacks. You can also specify from what domains you are supposed to load images from. If the
2:30:042 hours, 30 minutes, 4 secondsimages are from a different domain then you'll also get an error from CSP. so that even if a malicious user is able to
2:30:122 hours, 30 minutes, 12 secondsinject some kind of script tag into your browser, the browser will block it immediately. It will not let it run in
2:30:212 hours, 30 minutes, 21 secondsthat context at all. Now, one thing to focus here is the CSP, the content security policy that is provided. This
2:30:272 hours, 30 minutes, 27 secondsis not actually a prevention. This is just one way to fight if you have any kind of XSS vulnerability. The core
2:30:362 hours, 30 minutes, 36 secondsreason for which your site is vulnerable to accesses that you have to fix yourself first by properly sanitizing
2:30:432 hours, 30 minutes, 43 secondsyour user provided inputs and everything. But CSP is configured just in case you forgot just in case there
2:30:512 hours, 30 minutes, 51 secondswas a very remote edge case which let an excss attack to pass through. In that case CSP can your last line of defense but it is definitely not a prevention.
2:31:022 hours, 31 minutes, 2 secondsSo you should be doing all kinds of prevention and in the end you should trust CSP to block any kind of attacks that that passes through all your
2:31:102 hours, 31 minutes, 10 secondsdefenses. There is another category of attack which is called CSRF also known as cross-sight request
2:31:182 hours, 31 minutes, 18 secondsforgery and I just want to mention this very briefly because in my opinion CSRF
2:31:242 hours, 31 minutes, 24 secondsis not a major threat to modern web applications. We cannot say that this is non-existence because we still have
2:31:322 hours, 31 minutes, 32 secondslegacy systems. We still have outdated practices in a lot of systems. But as long as you are working with latest technologies and using decent libraries
2:31:412 hours, 31 minutes, 41 secondsand frameworks, most likely you are not going to face CSRF attacks. But just to cover it in theory, CSRF works because of the cross site nature of cookies.
2:31:542 hours, 31 minutes, 54 secondsBasically when you visit a particular website what happens? Your browser stores cookies for that site. This
2:32:022 hours, 32 minutes, 2 secondsparticular website and when you make a request to that site your browser automatically includes those cookies in
2:32:102 hours, 32 minutes, 10 secondsthe next request. And this whole thing happens even if the request originates from a different site. For example, if
2:32:172 hours, 32 minutes, 17 secondswe take a realistic destructive scenario, you are logged into your bank's site and your browser, it has a
2:32:262 hours, 32 minutes, 26 secondscookie for let's say bank.com and now when you visit another site which is a
2:32:332 hours, 32 minutes, 33 secondsmalicious site created by an attacker and the domain is evil.com either through a fishing link or any kind of
2:32:412 hours, 32 minutes, 41 secondsgenuine web browsing and when you land in this particular website there will be a form which will get autosubmitted or
2:32:502 hours, 32 minutes, 50 secondsthere might be some kind of image tag with an URL that triggers some kind of javascript which submits the form for you. Now this evil.com it will trigger a
2:33:002 hours, 33 minutescode snippet where evil.com is making a request to bang.com and since it is your browser which is making the request to
2:33:092 hours, 33 minutes, 9 secondsbang.com even though the context is evil.com from where you are originating this request from but it is still your
2:33:162 hours, 33 minutes, 16 secondsbrowser and that is the reason your browser will include the cookie or bank.com in this particular request and since the cookie was included the server
Chapter 13: Security Misconfiguration
2:33:252 hours, 33 minutes, 25 secondsof bank.com it will see the request as a genuine request and it will let it get through and by using this whole workflow
2:33:322 hours, 33 minutes, 32 secondsthe malicious user the one who created evil.com they can perform some kind of destructive actions but again as I have
2:33:392 hours, 33 minutes, 39 secondsalready mentioned CSRF is not one of the major threats that you should be worrying about as long as you are using modern technologies and modern libraries
2:33:472 hours, 33 minutes, 47 secondsanother reason I say this is not a major threat is because the same site cookie config that we discussed in the authentication section where It is
2:33:562 hours, 33 minutes, 56 secondsrecommended that you always set this either as strict or if your front end or back end are in the different domains, you can set it as lax. By default, our
2:34:062 hours, 34 minutes, 6 secondsmodern browsers set the same site config as lax. And unless your same site config is none, you're by default protected
2:34:142 hours, 34 minutes, 14 secondsagainst the CSRF attacks. And the next point of defense is our coarse config.
2:34:202 hours, 34 minutes, 20 secondsNow course is definitely not a security mechanism but using course what happens typically our backend they have course
2:34:302 hours, 34 minutes, 30 secondsconfigs and it checks if the request that we are receiving it is coming from a request that is own front end. If it
2:34:382 hours, 34 minutes, 38 secondsis not then we do not set the course header and the browser of the client blocks that particular request. Now that
2:34:452 hours, 34 minutes, 45 secondsis another not a very robust prevention but it is still a line of defense against CSRF attacks. So that's one of
2:34:512 hours, 34 minutes, 51 secondsthe reasons worrying about CSRF attacks does not make a lot of sense at least with our current technologies, libraries
2:34:592 hours, 34 minutes, 59 secondsand frameworks. So we are just going to mention it briefly and move on from here to the next section. So far we have mentioned and discussed different kinds
2:35:082 hours, 35 minutes, 8 secondsof vulnerabilities, how they work and how to prevent them etc etc. Lastly, we will discuss a few practices which can
2:35:172 hours, 35 minutes, 17 secondsturn destructive which can create security holes in your system and how to prevent those and how to think about those. The first thing is
2:35:252 hours, 35 minutes, 25 secondsmisconfiguration. Misconfiguration in your system can also open a lot of security holes. For example, let's talk
2:35:322 hours, 35 minutes, 32 secondsabout secrets management. The most abused concept in back end secrets management. And when we say secrets, we
2:35:402 hours, 35 minutes, 40 secondsmean things like API keys or database passwords or encryption keys or JWT or
2:35:482 hours, 35 minutes, 48 secondswhatever technology that we are using or authentication secrets or secret. So one obvious security vulnerability is which
2:35:562 hours, 35 minutes, 56 secondsI don't think anyone does these days is storing any kind of secret in our source code, right? which gets committed into
2:36:042 hours, 36 minutes, 4 secondsgit and that in turn lands in GitHub or Bitbucket or GitLab whatever version control system that you're using. And
2:36:122 hours, 36 minutes, 12 secondsthe moment that happens, everyone who has access to your GitHub repository, your Bitbucket repository or your GitLab
2:36:192 hours, 36 minutes, 19 secondsrepository, they can now see all your secrets. They can access your database.
2:36:232 hours, 36 minutes, 23 secondsThey can access all your external services using the API keys. They can also mess with users data using the authentication secrets and the
2:36:302 hours, 36 minutes, 30 secondsencryption keys. So making sure all your secrets always live in environment variables either using things like or
2:36:392 hours, 36 minutes, 39 secondsusing some kind of external secret management like AWS parameter store or vault is from hashior etc. There are a
2:36:462 hours, 36 minutes, 46 secondslot of services these days. So always make sure any kind of secret does not go into your version control system. Even
2:36:532 hours, 36 minutes, 53 secondsif a secret gets leaked into your VCS or your GitHub and you go ahead and delete that, that is still in your commit
2:37:022 hours, 37 minutes, 2 secondshistory. Someone who goes back in the commit history, they can still access that particular secret. So the moment
2:37:092 hours, 37 minutes, 9 secondsyou accidentally commit your secret into your VCS into GitHub, you should go ahead and rotate that secret or delete that secret and create a new one. Okay,
2:37:182 hours, 37 minutes, 18 secondsone of those things that you have to keep in mind when you're talking about security. The second kind of misisconfiguration that we should talk
2:37:242 hours, 37 minutes, 24 secondsabout is debug mode in production in our live environment. Typically when we are developing in our local writing code in
2:37:332 hours, 37 minutes, 33 secondsour local our logging mode our logging mode is set at debug level. What that means is we log all kinds of data in our
2:37:422 hours, 37 minutes, 42 secondsin our standard output things like very detailed error messages with stack traces. Now stack traces itself contain
2:37:502 hours, 37 minutes, 50 secondsa lot of information about how our functions are named, how our files are named, how our code is structured etc.
2:37:572 hours, 37 minutes, 57 secondsSame way we also print a lot of information about our databases. Things like the explicit SQL query, the
2:38:052 hours, 38 minutes, 5 secondsdatabase P configs, the database transaction related information, all these things that get printed in our
2:38:132 hours, 38 minutes, 13 secondslocal standard output or in our local terminal. Ideally when we go to production the log level is set to info
2:38:212 hours, 38 minutes, 21 secondswhich means we only log the information related stuff for our production server which means all these things the error
2:38:292 hours, 38 minutes, 29 secondsstacks the database query logs and the whatever debug logs that we are printing for example users sensitive information
2:38:372 hours, 38 minutes, 37 secondsetc etc all these things they never show up in production logs they are only meant for our local as long as our log
2:38:442 hours, 38 minutes, 44 secondslevel is set to debug That's only when they'll show up otherwise they'll never get printed. But if we don't configure
2:38:512 hours, 38 minutes, 51 secondsthe log level specifically at info level and anything which is not debug level in our production in our live environment
2:38:592 hours, 38 minutes, 59 secondsall these informations are all these information are going to show up in our logs and if and when log production logs
2:39:072 hours, 39 minutes, 7 secondsget breached the attacker can get a lot of information about how our code is structured what are the sensitive data about the user what is the sensitive
Chapter 14: Security Mindset & Resources
2:39:142 hours, 39 minutes, 14 secondsdata about database etc. So it is important that you are mindful about your log levels. What is the log level of your production environment? What is the log level of your local environment?
2:39:252 hours, 39 minutes, 25 secondsAnd what is the log level of your staging environment? That is another misconfiguration that can cause a security hole in your system. The third
2:39:322 hours, 39 minutes, 32 secondsone is security headers. Security headers. Now when it comes to security headers, we have already talked about
2:39:392 hours, 39 minutes, 39 secondsCSPs which tell your clients what kind of JavaScript it can execute in your platform's context. There are some other
2:39:472 hours, 39 minutes, 47 secondsHTTP headers which help us prevent a lot of security related issues. Things like frame options which when properly
2:39:552 hours, 39 minutes, 55 secondsconfigured it prevents other sites, other websites to embed our website inside an iframe and which in turn helps
2:40:042 hours, 40 minutes, 4 secondsour users from being the victim of fishing attacks. Because if we do not properly configure Xframe options, an
2:40:102 hours, 40 minutes, 10 secondsattacker can configure our website and they can show our website inside an iframe. But using a technique called clickjacking or any kind of other
2:40:192 hours, 40 minutes, 19 secondsJavaScript code that is running behind the scenes, they can capture the user's credentials and they can do a lot of stuff depending on the users interaction
2:40:282 hours, 40 minutes, 28 secondson that site. Since the site itself is in control of the attacker, but in an separate iframe they are hosting our website. There are a lot of different
2:40:372 hours, 40 minutes, 37 secondskinds of attacks that can be planned there. Similarly, there are other security headers and these days pretty much all the web frameworks does not
2:40:462 hours, 40 minutes, 46 secondsmatter whether you are using NodeJS, Express or Golang, Echo, Jin, Python, Django, whatever web server framework
2:40:532 hours, 40 minutes, 53 secondsthat you're using. All of them provide radius security middleares which when configured is just a oneline change. All
2:41:002 hours, 41 minutesthese industry standard security headers are configured for you. you don't have to manually configure each of them as long as you use these modern middleares.
2:41:102 hours, 41 minutes, 10 secondsSo that's pretty much all that I wanted to discuss about security in the context of back end. Now finally putting all of
2:41:182 hours, 41 minutes, 18 secondsthis into perspective, what I want to say is every vulnerability that we talked about and there are others there
2:41:262 hours, 41 minutes, 26 secondsare hundreds and thousands other vulnerabilities. They are all about the same fundamental thing which is boundaries. So data crossing boundaries
2:41:362 hours, 41 minutes, 36 secondsbetween systems or between privilege levels, between programming languages, between different markup structures, any
2:41:432 hours, 41 minutes, 43 secondskind of boundary. Whenever data crosses any of these boundaries or any of these trust zones, you have to be very
2:41:502 hours, 41 minutes, 50 secondscareful. We have to be very mindful about what exactly is happening in your system because every time we have crossed a boundary, that's when we have
2:41:592 hours, 41 minutes, 59 secondsencountered a vulnerability. For example, things like SQL injection where untrusted input coming from the user that crossed into the boundary of
2:42:082 hours, 42 minutes, 8 secondsdatabase query language. Same way when we were talking about XSS cross-ite scripting that crossed the boundary of
2:42:152 hours, 42 minutes, 15 secondsusers markdown into the boundary of HTML. Same way for broken authorization the requests cross the boundary of what
2:42:242 hours, 42 minutes, 24 secondsdifferent users should access. So the tip here is every time you're writing code ask yourself where is data crossing
2:42:322 hours, 42 minutes, 32 secondsa boundary. What assumptions am I making about the data? And what if those assumptions are wrong? If you ask
2:42:412 hours, 42 minutes, 41 secondsyourself these three questions repeatedly every time you encounter data crossing boundaries then I can promise
2:42:472 hours, 42 minutes, 47 secondsyou that you can avoid 99% of the vulnerabilities that modern backend
2:42:542 hours, 42 minutes, 54 secondsapplications suffer from. And another thing is no single kind of defense is perfect. So you always have to think in
2:43:022 hours, 43 minutes, 2 secondslayers. For example, your first layer of defense and this I have stressed in so many videos. It should be input
2:43:102 hours, 43 minutes, 10 secondsvalidation. Always validate every single thing that is coming into your system which is the first entry point for your
2:43:182 hours, 43 minutes, 18 secondsback end which happens after the route is matched. At that point you have to strictly validate every single thing
2:43:252 hours, 43 minutes, 25 secondswith as many conditions as possible. The final data that leaves your validation layer and reaches your handler layer
2:43:322 hours, 43 minutes, 32 secondsshould be in exactly the structure that you expect it to be. There should be no surprises from that point on. That is
2:43:402 hours, 43 minutes, 40 secondsyour first line of defense. The second is parameterized operations. Always use APIs that provide explicit parameters.
2:43:482 hours, 43 minutes, 48 secondsWhether we are talking about databases or we are talking about OS level functions like file operations etc etc.
2:43:562 hours, 43 minutes, 56 secondsAlways use predefined framework defined or your programming language defined functions instead of just constructing the commands by string concatenation.
2:44:062 hours, 44 minutes, 6 secondsThen authorization checks verify every access at the point of access. Since for the broken object level authorization
2:44:142 hours, 44 minutes, 14 secondsvulnerability what we did we verified the authorization of the user at the routing layer but the actual access was
2:44:212 hours, 44 minutes, 21 secondsat the repository layer and that's why the vulnerabilities happened there. So always verify the access at the point of
2:44:282 hours, 44 minutes, 28 secondsaccess. You have to be mindful about where exactly the authorization point of access is and you have to check the access there instead of a couple of
2:44:372 hours, 44 minutes, 37 secondslayers upstream. Then security headers and policies you have to configure your browsers and your servers so that they
2:44:452 hours, 44 minutes, 45 secondscan limit the damage in case something fails. For example, things like course CSP and security headers all these
2:44:532 hours, 44 minutes, 53 secondsthings they are not very robust defense mechanisms. But in case some kind of attack passes through your first line of
2:45:022 hours, 45 minutes, 2 secondsdefenses, then these secondary mechanisms can help you tone down the scope of the attack. Then monitoring and
2:45:102 hours, 45 minutes, 10 secondslogging. Always monitor any kind of suspicious activity and log them properly. Send them to your login service, raise alerts, etc. That should
2:45:182 hours, 45 minutes, 18 secondsbe very obvious. And the whole point of this is maybe there can be some kind of weakness in one of these layers. But if
2:45:252 hours, 45 minutes, 25 secondsyou have multiple layers of the security then an attacker has to bypass all these layers at once before they can cause any
2:45:352 hours, 45 minutes, 35 secondsharm to your system which has very less amount of chances. So the last thing that I want to mention is security is
2:45:422 hours, 45 minutes, 42 secondsnot about learning a couple of techniques or or a feature that you just learn and go and implement. Security is
2:45:502 hours, 45 minutes, 50 secondsmore about being paranoid about your systems and the mindset that you bring before writing every single line of
2:45:582 hours, 45 minutes, 58 secondscode. So always think about boundaries, always think about assumptions. And one last thing that I want to mention here
2:46:052 hours, 46 minutes, 5 secondsis if you want to learn more about security explore in depth, there are two resources that you can take a look at.
2:46:132 hours, 46 minutes, 13 secondsFirst thing is port sugar academy. Now this is the company that has created the
2:46:202 hours, 46 minutes, 20 secondstool which is called BSU which is a very famous ethical hacking tool, penetration testing tool and and this port sugar
2:46:282 hours, 46 minutes, 28 secondsacademy has a very comprehensive catalog about a lot of vulnerabilities how they
2:46:352 hours, 46 minutes, 35 secondswork with practical labs and the theory behind it the computer science behind it and everything. You can also recognize a
2:46:422 hours, 46 minutes, 42 secondslot of vulnerabilities that we talked about things like SQL injection cross-ite scripting CSRF and clickjing
2:46:502 hours, 46 minutes, 50 secondsSSRF and OS command injection that we talked about also authentication related vulnerabilities oath related
2:46:572 hours, 46 minutes, 57 secondsvulnerabilities JT attacks and a lot more that is beyond a video like this that you can explore here and the best part is all of this is completely free.
2:47:082 hours, 47 minutes, 8 secondsThere are no charges, no hidden charges here. I have personally learned a lot about web security and security in general from this particular resource.
2:47:172 hours, 47 minutes, 17 secondsSo I hope you can spend some time and learn more way more than what I was able to cover in this particular video. Then
2:47:252 hours, 47 minutes, 25 secondswe have OASP a security focused foundation and OASP top 10 vulnerabilities. It is a very famous
2:47:332 hours, 47 minutes, 33 secondslist of current setup vulnerabilities that modern systems suffer from. They keep publishing this list every few
2:47:412 hours, 47 minutes, 41 secondsyears. So the current list is something like this. On the top we have broken access control which covers things like BA, BFA, all these things that we talked
2:47:502 hours, 47 minutes, 50 secondsabout. There is security misconfiguration that we discussed and an injection which covers OS command level injection, SQL injections and a
2:47:592 hours, 47 minutes, 59 secondslot of vulnerabilities and how severe they are the real world instances of those all of them are listed here. Now
2:48:062 hours, 48 minutes, 6 secondsthere is a resource called OASP cheat sheet which is again a very good resource that you can take a look at to
2:48:142 hours, 48 minutes, 14 secondslearn about a specific concept. For example, if we go to let's say authentication here, then you'll find a
2:48:222 hours, 48 minutes, 22 secondslot of information about what are the good practices that you should follow during authentication, what are the bad practices, what are the security threats
2:48:302 hours, 48 minutes, 30 secondsthat you should be aware of and they cover a wide variety of domains when it comes to security. Let's say if you go
2:48:372 hours, 48 minutes, 37 secondsto session management then here you'll find a lot of important information a lot of useful information about what are
2:48:442 hours, 48 minutes, 44 secondsthe best practices what are the industry standards that you should follow while working with sessions how to manage
2:48:512 hours, 48 minutes, 51 secondssessions the importance of session ID why it has to be a cryptographically secure pseudo random number generator
2:48:592 hours, 48 minutes, 59 secondswhat are the conflicts of that and a lot more information you can find a lot of information for a lot of security related I have personally gone through
2:49:072 hours, 49 minutes, 7 secondsall of these multiple times over the years and this has been excellent in building the security mindset by
2:49:142 hours, 49 minutes, 14 secondscovering different domains by keeping a single goal in mind which is security but coming at security from different
2:49:212 hours, 49 minutes, 21 secondsdifferent domains that opens up a completely new perspective in your mind.
2:49:272 hours, 49 minutes, 27 secondsSo just wanted to share these two resources with you because of course this video by no means is comprehensive.
2:49:342 hours, 49 minutes, 34 secondsSecurity as I have already mentioned is a very huge concept very huge domain.
2:49:382 hours, 49 minutes, 38 secondsThe goal of this video was just to make you aware of some of the things that you should think about while building your back end. And I have shared these
2:49:472 hours, 49 minutes, 47 secondsresources so that you can independently do a lot more reading on security and understand these concepts a lot more
2:49:542 hours, 49 minutes, 54 secondsdeeply better than I was able to explain. Okay, that's pretty much all I had to say about security.

Sync to video time
```
