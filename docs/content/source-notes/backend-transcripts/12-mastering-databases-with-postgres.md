# Video 12 — Mastering Databases with Postgres

- Creator: Sriniously.
- Playlist entry/source label: 12 / 12 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 2:45:25 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `fad5c7e0-ea85-4f56-8b88-a43df0ceaedc`), including 12 chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: Introduction to databases
0:000 secondsin this video we are going to talk about databases when you're dealing with backend systems interacting and handling
0:077 secondsdatabases is one of the most important and one of the most frequent operation that you're going to perform so
0:1515 secondsunderstanding all the concepts surrounding it is crucial to be efficient in your job so let's start with the question why why do we need
0:2424 secondsdatabases in the first place now at its core a database is simp simply a way to
0:3131 secondspersist information across different different sessions to talk in a very high level and what that means is and
0:3939 secondspersistence basically means storing data in a way so that it survives even after the program that created it has been
0:4747 secondsstopped so for example think of your to-do list app right you add an entry
0:5454 secondsand you can check off all the task that you have already finished etc etc like that's the basic functionality and
1:011 minute, 1 secondexpectation from a to-do app now when you do some operation when you create an item or you when check off an item and
1:081 minute, 8 secondsyou close the app and when you open it again you find all the information the state of the data that you left it it's
1:151 minute, 15 secondsthe same when you visit again when you come back to the app so that's what we mean when you say persistence the
1:241 minute, 24 secondsinformation has to be there in the same expected State even after a considerable amount
1:311 minute, 31 secondsof time has passed or across different different physical locations right that's what we mean by persistence if
1:381 minute, 38 secondsyou did not have persistence every time you open that app You' have to create new to-do list items and You' lose all
1:451 minute, 45 secondsyour progress whatever task you had created previously etc etc right persistence is a very important thing
1:521 minute, 52 secondsand we use it in our day-to-day lives a lot now what is a database when what do we mean
2:002 minuteswhen we say the word database the term database is surprisingly very very Broad
2:092 minutes, 9 secondsin the simplest sense any kind of structured any kind of structured storage can be considered as a database
2:172 minutes, 17 secondsfor example you have a smartphone and in your phone you have a contact list right of different different people and that
2:272 minutes, 27 secondslist can be considered as a database in the same way if you are a developer you must be familiar with the concept of
2:352 minutes, 35 secondslocal storage uh which is offered by every browser so we can check that out right now if we open this the developer
2:442 minutes, 44 secondstools and when we go application and we can check the local storage and it has some entries right since we are using
2:512 minutes, 51 secondsthis website called xcal draw the website has stored some entries in the format of key Value Store it also has a
3:003 minutessession storage also has a cookie storage etc etc right all these different different types of storage mechanisms they are also considered as a
3:093 minutes, 9 secondsdatabase and even if you take a simple text file where you just jot down notes and you can refer to those notes later
3:183 minutes, 18 secondson even that can be considered as a very very basic database so if you try to
3:253 minutes, 25 secondsderive the patterns from all these examples database basically means is some kind of system some kind of
3:323 minutes, 32 secondspersistent system which offers ways to create read update and delete data from it right that's a very basic and high
3:413 minutes, 41 secondslevel example of database which is not limited to what we mean when we say database in the context of backend
Chapter 2: Disk-based systems
3:483 minutes, 48 secondssystems database is a very generic term which means a persistence layer which provides operations of crud create read
3:563 minutes, 56 secondsdelete and update but when we say database in the context of backend systems in the context of servers right
4:054 minutes, 5 secondsin typical developer context when we mention database there what we mean is
4:134 minutes, 13 secondsdisk based databases disk based right and by dis I mean hard disk it can be HDD ssds or whatever modern technology
4:224 minutes, 22 secondsof storage we have available but why dis storage why dis based databases because
4:304 minutes, 30 secondsdisk storage whether it's a traditional hard drive or a modern solid state drive or also known as SSD is relatively cheap
4:394 minutes, 39 secondswhen compared to other means of storage for example when we consider Ram which is also considered as a main memory or
4:474 minutes, 47 secondsthe primary memory when we take into account our CPU unit right if you're from a computer science background you
4:534 minutes, 53 secondsmust have known that we have a CPU unit which can access the primary memory and it can also access the secondary memory
5:025 minutes, 2 secondswhich we also call as dis based memory right which uses either a hard drive or
5:085 minutes, 8 secondsa SSD now Ram is very fast it's called main memory and it is very very fast as
5:155 minutes, 15 secondscompared to the dis based alternative but the problem is Ram based storage
5:235 minutes, 23 secondsit's relatively costly and we don't have as much Supply as you do when it comes
5:305 minutes, 30 secondsto dis based so if you check the configuration of your system whether it is a Windows Bas Linux Mac does not
5:375 minutes, 37 secondsmatter if you check the configuration of your system most people have something like 8 GB Ram or 16 GB Ram or 32 GB Ram
5:465 minutes, 46 secondsor if you are on the higher end of the consumer you must be having 64 or Max to
5:535 minutes, 53 secondsMax 128 GB of RAM right but when it comes to hard disk when it comes to a second disc storage most people since
6:016 minutes, 1 secondhard discs are relatively cheap these days most people they have storage starting from 5 12 GB up to 2 TB right
6:106 minutes, 10 secondsthat's the average storage people have in their laptops in their systems right and you can see the pattern we when it
6:176 minutes, 17 secondscomes to the storage space we have limited amount of ram we have limited amount of primary memory but we have a
6:246 minutes, 24 secondslot of space when it comes to displaced memory or secondary memory and trade off is RAM is very fast when it comes to
6:336 minutes, 33 secondsdata retrieval or data saving and disk based storage is relatively slow because of the way the data is stored and
6:416 minutes, 41 secondsbecause of the way the data is fetched and that's the reason when we use caching mechanisms either in redis or in
6:516 minutes, 51 secondsmemory caches etc etc whenever we talk about caching we talk about storage in Ram or storage in primary memory
7:007 minutesbecause fetching data or saving data from primary memory from our cache is very very fast when it comes to fetching
7:087 minutes, 8 secondsdata from our databases which are disk based storages also known as secondary storage but when it comes to databases
7:157 minutes, 15 secondsthe thing that matters most is we need more space and we can do a fair amount
7:227 minutes, 22 secondsof tradeoff when it comes to speed and that's the reason most databases at least when it comes to traditional databases like relational or non-
7:317 minutes, 31 secondsrelational databases they are based on disk based storage or secondary storage that's where they actually store the
7:397 minutes, 39 secondsdata and the format they store the data the way they store their data all the algorithm surrounding it etc etc that's
7:467 minutes, 46 secondsa very technically deep area and we are not going to cover that in this video we just want to keep this relevant for a
7:557 minutes, 55 secondsbackend engineer right on the application Level the only thing you need to know is caching Technologies like redis Etc they
8:038 minutes, 3 secondsstore their data in primary memory or RAM and databases traditional databases like POG or mongod Debi which we'll
8:128 minutes, 12 secondscover next all these relational or non- relational databases they store their data in disk or secondary memory because
8:208 minutes, 20 secondsdisk based storages offer more capacity at less price but at the cost of less
8:268 minutes, 26 secondsspeed that it is clear we are talking about databases in the context of disk
8:338 minutes, 33 secondsbased storage and that too in the context of backend systems right now we
Chapter 3: Database management systems
8:408 minutes, 40 secondscome to a term which is known as dbms also known as database management system now what is a database management system
8:508 minutes, 50 secondsjust storing our data whatever data we have just storing it in some kind of dis based storage that is not enough of
8:598 minutes, 59 secondscourse we also need different different ways of retrieving that data or making changes to that data or deleting that data right all these different different
9:089 minutes, 8 secondsoperations that has to be done and that has to be done in a very efficient way since we are talking about hundreds and
9:169 minutes, 16 secondsthousands of GBS of data right so we need these operations create read update and delete operations and that to in a
9:249 minutes, 24 secondsvery efficient manner and that's the reason we have softwares we have software systems called as dbms softwares and whose sole
9:349 minutes, 34 secondsresponsibility is to efficiently provide all these cud operations to this to the clients or to the users whoever is using
9:429 minutes, 42 secondsit and storing that data of course they also have a lot of other responsibilities like security and scaling the database systems and load
9:519 minutes, 51 secondsbalancing etc etc right but on a very high level they have two responsibilities storing the data and providing different different operations
9:599 minutes, 59 secondsto the client or the user primarily CED operations create read update and delete so in a way some of the responsibilities
10:0810 minutes, 8 secondsof dbms that we can point out is First Data organization they need to
10:1610 minutes, 16 secondsefficiently organize the data so that fetching updating and creating more data etc etc all these operations are
10:2310 minutes, 23 secondsefficient second access as I've already mentioned they have to provide methods to do c operations create read update
10:3110 minutes, 31 secondsand delete third Integrity now it's a technical term but what it basically means is the accuracy of the data the
10:4110 minutes, 41 secondsvalidity of the data we'll see what all these different different buzzwords mean when we actually go into examples so
10:4910 minutes, 49 secondsthis just means the data is correct right whatever data that we are storing that data is valid that data is not
10:5610 minutes, 56 secondscorrupt so to give you a very high level example it's an e-commerce platform and we want to store all the order details
11:0511 minutes, 5 secondsof customers and each order will have some kind of payment information how much was the order etc etc right and in
11:1311 minutes, 13 secondsthe database we are storing the payment amount as a number so it's the responsibility of our database
11:2011 minutes, 20 secondsmanagement system or our dbms software to maintain the Integrity of the data so that no one can insert anything in that
11:2911 minutes, 29 secondsfield if we have a payment field then for this field we want only number data
11:3611 minutes, 36 secondsTy right we want some kind of numerical amount so someone if someone tries to
11:4311 minutes, 43 secondsstore a string something like let's say something and if they try to insert it here that should fail the dbms software
11:5111 minutes, 51 secondsshould not allow it because it's their responsibility to maintain the Integrity of the data the correctness of the data
11:5911 minutes, 59 secondsthe validity of the data right it has a lot of meanings in a lot of contexts but this is what it means the data has to be
12:0712 minutes, 7 secondsaccurate the data has to be consistent now fourth is security which basically means protecting the data from unauthorized access databases dbm
12:1612 minutes, 16 secondssoftwares have different different users different different roles etc etc for the sake of protecting the access to
12:2312 minutes, 23 secondsdata right so that's a very high level overview of what are the different responsibilities of database management system now here we have a question why
Chapter 4: Limitations of text files
12:3212 minutes, 32 secondsdo we need these dbms softwares why not use just simple text files or any kind
12:3912 minutes, 39 secondsof file and store all our data in text format inside it and when people were coming up with these concepts of
12:4812 minutes, 48 secondsdatabases or before people came up with these concepts of database management system this is how people started with
12:5512 minutes, 55 secondsthey try to store all the data in text files right now the problem with storing your data in text files is there are a
13:0313 minutes, 3 secondscouple of problems first thing parsing so if we are going to store our data in a text file every time you wanted to
13:1113 minutes, 11 secondsfind a specific data point let's say it's a customer database and you are storing all the details of your customer
13:1813 minutes, 18 secondsin your database inside that text file as plain text and every time you want to find a specific customer you'd have to
13:2613 minutes, 26 secondswrite code application code it it can be any programming language python Java JavaScript go rust it can be any
13:3413 minutes, 34 secondsprogramming language you have to write code in that programming language in your application Level in your backend code to pass the text file split the
13:4313 minutes, 43 secondslines so if we have a text file and we have different different lines you have to pass all the entries of this text
13:5013 minutes, 50 secondsfile and we have to split these lines and we have to compare each field and this whole process is very slow if
13:5713 minutes, 57 secondsyou're familiar with passing data from our file system in different different programming languages languages like rust are relatively faster when it comes
14:0514 minutes, 5 secondsto passing kind of uh operations but languages like JavaScript python are relatively slower as compared to rust
14:1414 minutes, 14 secondsright they are fast but compared to a highly performing language like rust they are relatively slow so if you're
14:2214 minutes, 22 secondsprogramming language is something like JavaScript or Ruby then you'll also face a huge performance
14:2914 minutes, 29 secondshit right and also doing all this passsing thing is very error prone if something goes wrong you can corrupt
14:3814 minutes, 38 secondsyour data you can provide wrong information to your customers etc etc like parsing itself is not an efficient solution because how slow the operation
14:4714 minutes, 47 secondsis and how error prone it is the second thing is there is no structure text files do not have a formal structure you
14:5514 minutes, 55 secondscannot enforce that data has to be in this particular structure in this file right text files are very fluid you can
15:0515 minutes, 5 secondsstore any amount of text in any format you just have to dump it there right there is no structure and that makes it
15:1415 minutes, 14 secondsvery difficult to enforce consistency in data you cannot enforce something like this particular field will only have
15:2215 minutes, 22 secondsnumber you cannot enforce that rule right since it is all text file since it is all string it will take any kind of
15:3015 minutes, 30 secondsdata and it will put it there right it cannot promise any kind of data consistency third thing concurrency by
15:3715 minutes, 37 secondsconcurrency what we mean what happens if two people at the same time try to update the same taex value right whose
15:4515 minutes, 45 secondsupdate is going to be considered as legit and whose update is going to be going to get discarded obviously the
15:5315 minutes, 53 secondslast one who updated this text file only their update is going to persist because let's say we have a text file and we
16:0216 minutes, 2 secondshave an entry let's say amount right amount and we have something like 40 two people are trying to access it for the
16:1116 minutes, 11 secondssake of modification they want to modify this field called amount so the first thing they will do obviously is read the file right they need to read the file
16:1916 minutes, 19 secondsbefore they make any changes they cannot just put some arbitary amount they want to increase the amount so one person wants to increase the amount by 20
16:2816 minutes, 28 secondsanother person wants to to decrease the amount by 20 now what happens both of them read the data right both of them read the data at the same time they
16:3616 minutes, 36 secondsstart their operation at the same time okay they both have the initial entry of 40 so the first person they increase the
16:4316 minutes, 43 secondsamount so they do 60 and the second person they want to decrease the amount so they do it 20 and they save it now
16:5216 minutes, 52 secondseven though both of them started at the same time because it was a read operation when they save it of course there is going to be some kind of first
17:0117 minutes, 1 secondcomes first Ser kind of situation you cannot tell beforehand that this update is going to persist or this update is
17:0817 minutes, 8 secondsgoing to persist it all depends on what CPU cycle it is running and and thousand different parameters right so depending
17:1617 minutes, 16 secondson the environment of the system at the end of this operation at the end of both of these operations the value it might
17:2517 minutes, 25 secondsbe 60 or it might be 20 right there is no consistency here that's what you mean
17:3117 minutes, 31 secondsby concurrency when two different users try to do some kind of modification at
17:3817 minutes, 38 secondsthe same time to the same data you need some kind of concurrency mechanisms inside that software inside that
17:4517 minutes, 45 secondsdatabase software to efficiently to accurately manage the whole interactions to provide a consistent result right and
17:5317 minutes, 53 secondsa simple text file simply cannot do that so these are overall all the the challenges that people faced and if you
18:0218 minutes, 2 secondstry to do that today you'll also face the same challenges after some time after your data Grows Right and because of all these challenges because of all
18:1118 minutes, 11 secondsthese limitations of Simply storing your database in a text file people came up
18:1818 minutes, 18 secondswith softwares like dbms and now that we are talking about dbms we have finally reached the stage where we can talk
18:2618 minutes, 26 secondsabout different types of dbms software on a very high level we have two types the major two types one is relational
Chapter 5: SQL vs NoSQL
18:3618 minutes, 36 secondsand the other is the opposite non- relational relational database basically means a database system which organizes
18:4318 minutes, 43 secondsdata in tables rows and columns okay and
18:5118 minutes, 51 secondsrelationships between different different tables are defined using Concepts like foreign key Etc right so
18:5818 minutes, 58 secondsof the key features of relational databases data is structured and data is inserted into a
19:0619 minutes, 6 secondsdatabase which have predefined predefined schema you cannot just
19:1319 minutes, 13 secondsarbitrarily insert or push any kind of data into your database that particular data should have a particular schema
19:2119 minutes, 21 secondswhich basically means it should have a corresponding table and that table will have a very strict schema you have to
19:3119 minutes, 31 secondsbeforehand Define All The Columns of a table and all the data types of those columns right everything has to be pred
19:4019 minutes, 40 secondsdecided you cannot do anything on the flat it is a very strict system and
19:4719 minutes, 47 secondsbecause of that strict schema enforcing the advantage it offers is data
19:5419 minutes, 54 secondsIntegrity which basically means at any point of time you can bet on the state of your data you know what is the data
20:0420 minutes, 4 secondstype of a particular column is what are the different relationships between different different tables and a lot of different things the data in your tables
20:1220 minutes, 12 secondsalways have a consistent State they'll always have an accurate State similarly we have non- relational of and next in
20:2320 minutes, 23 secondsorder to interact with this database we generally use the language SQL also known as structured query language in
20:3020 minutes, 30 secondsthe same way we have non- relational databases so some examples of relational databases which you might have already
20:3820 minutes, 38 secondsheard MySQL postgress SQL Server etc etc right we have a lot of different different relational database types
20:4520 minutes, 45 secondssimilarly we have non- relational you must have heard about mongod one of the most famous databases in the non-
20:5320 minutes, 53 secondsrelational domain and the difference between these is while relational databases force you to have a consistent
21:0221 minutes, 2 secondsschema a very expected schema before you can put data inside your database right
21:1021 minutes, 10 secondsyou have to have a predefined schema but non- relational databases do not enforce anything such as that right you can put
21:1921 minutes, 19 secondsany kind of data and two entries of a same table we don't use the term table
21:2621 minutes, 26 secondsin the non-relational domain but if you're doing a side by-side comparison then a table is called a
21:3321 minutes, 33 secondscollection in mongod right and inside a collection each entry in relational it
21:4021 minutes, 40 secondsis called rows and in non- relational or M it is called a document in relational domain each row will have the same kind
21:4921 minutes, 49 secondsof data the structure of the rows will always be the same right but in non- relational domain each document can
21:5821 minutes, 58 secondsfollow different data structure okay that's the primary advantage but sometimes disadvantage when it comes to
22:0522 minutes, 5 secondsthe no SQL domain the advantage is obviously it has a very flexible schema so if you're doing some kind of
22:1222 minutes, 12 secondsprototype you want to move fast you don't want to spend time figuring out your database schema enforcing the schema maintaining it etc etc then you
22:2222 minutes, 22 secondscan go with something like mongod and move very fast without thinking about your database schema you can you can push data on the Fly you can fetch any
22:3122 minutes, 31 secondskind of data ET Etc right the flexibility can be an advantage in some scenarios so if you want to take an
22:3722 minutes, 37 secondsexample let's say we have a CRM CRM also known as customer relationship management software and inside this what
22:4522 minutes, 45 secondsusually happens is it needs to maintain accurate and consistent data about customers data like contacts and all the
22:5322 minutes, 53 secondssales opportunity details etc etc right and this data this critical data is more suited to be inside a relational system
23:0123 minutes, 1 seconda relational database like postgress is a very good choice because it provides strong data integrity and allows for complex queries and analyze
23:1023 minutes, 10 secondsrelationships between customers so a CRM system is a very good candidate when you are trying to decide between a
23:1723 minutes, 17 secondsrelational database and a non- relational database in the same way if we want to find a use case for a non-
23:2523 minutes, 25 secondsrelational database we can take an example like CMS also known as content management system so content Management
23:3323 minutes, 33 secondssystems are used to push content from a remote site to different different content distribution system for example
23:4223 minutes, 42 secondslet's say you have a blogging platform so every time you want to add a new article to your website you don't want
23:5123 minutes, 51 secondsto open your code base and write a new file and push it to GitHub and deploy it Etc ET right you can pull that data in
23:5923 minutes, 59 secondsyour website dynamically from a Content management system it can be something like sanity Etc ET like we have a lot of cmss in the market so you can pull that
24:0824 minutes, 8 secondsdata from a Content management system and you can render that data so every time you want to add a new article you just have to log into your CMS system
24:1624 minutes, 16 secondsand write that blog or article in the markdown format and save it and the next time someone refreshes your website the
24:2524 minutes, 25 secondsnew article will be fetched so when you have a use case like this the content that scms needs to store that is not
24:3424 minutes, 34 secondsreally structured so an article can have an image it can have a code blog it can have a YouTube embedding Etc ET like the
24:4424 minutes, 44 secondscontent can be of a lot of types so a non- relational database something like the mongod makes a lot of sense when you
24:5424 minutes, 54 secondsdon't know beforehand what are all the different types of data that are going to be stored here you just want to take everything and dump it here right so in
25:0325 minutes, 3 secondsthese use cases mongod makes a lot of sense but even though databases like mongod they offer a lot of
25:1225 minutes, 12 secondsflexibility they can also present challenges in terms of data Integrity which is a very important concept when
25:1925 minutes, 19 secondsit comes to database systems and because they often lack the strong constraints and relationships of relational
25:2725 minutes, 27 secondsdatabases is EAS easier to introduce inconsistencies into the data since the schema of the data the Integrity of the
25:3425 minutes, 34 secondsdata is not enforced at the database level you have to do it at the application Level which adds more complexity to your code and of course it
25:4425 minutes, 44 secondsis more error prone since application code is generally changed a lot and it's very easy to miss something right to
25:5125 minutes, 51 secondsintroduce new bugs to your code base so now we have to make a choice right we are going to learn about databases and
Chapter 6: Choosing Postgres
25:5925 minutes, 59 secondsthere are a lot of options in the market we have relational we have non- relational in inside relational we have MySQL we have postgress we have site and
26:0826 minutes, 8 secondsSQL Server a lot of different different products and all of them pretty much offer the same kind of features and all
26:1526 minutes, 15 secondsof them can scale when it comes to implementing in in your production systems so we have to make a choice here
26:2226 minutes, 22 secondswhat database are we going to proceed with and when you have a situation like this going with postgress makes a lot of
26:2926 minutes, 29 secondssense why a couple of reasons one it is open source and free right it is not a
26:3726 minutes, 37 secondsproprietary software it is completely open source you can go and look at the source code of the postgress even though you won't necessarily be doing that but
26:4526 minutes, 45 secondsstill it is an open- Source software and a lot of companies prefer open source softwares so that they can host it they
26:5326 minutes, 53 secondscan deploy it in their own premises in their own servers etc etc right second the postgress dbms system it sticks to
27:0327 minutes, 3 secondsthe SQL standard so you can take any SQL query and you can run it on a postra system and it will perform the same way
27:1227 minutes, 12 secondsit performs in a different database system like MySQL or SQL Server because the postgress database system sticks to
27:1927 minutes, 19 secondsthe SQL standard so in the future if you want to migrate your database to a different system then you won't have to
27:2727 minutes, 27 secondsdo a lot of work let's say you want to migrate to myql for some reason right so
27:3327 minutes, 33 secondssince postgress is SQL compli and you have written all your migration statements all your create update
27:4127 minutes, 41 secondsstatements and fet statements in standard SQL format then you can just change your database and do some minor changes and you can easily switch from
27:5027 minutes, 50 secondspostgress to myql right that's one of the other reasons to go with postgress it is very easy to migrate to a
27:5827 minutes, 58 secondsdifferent system if you need it three it is very extensible which means it offers a lot of features if you go to the
28:0628 minutes, 6 secondspostgress documentation it is around, 1400 pages long and it offers a lot of features pretty much covers every single
28:1428 minutes, 14 secondsuse case a typical SAS might encounter right and it also has a very good
28:2128 minutes, 21 secondsextension based system so you can customize it depending on your own needs fourth it is known for its reliability
28:3028 minutes, 30 secondsand scalability and fifth I think this is the one thing that makes it easy to make the decision it has very good Json
28:3928 minutes, 39 secondssupport now as we discussed just before this that one of the primary reasons to go with something like mongod a non-
28:4828 minutes, 48 secondsrelational database is you can take any kind of data so when we say any kind of data we mostly mean Json any kind of
28:5728 minutes, 57 secondsJson because in Json you can Prett much store any kind of data right it can be number it can be string other Json that
29:0429 minutes, 4 secondsare embedded inside it arrays etc etc right so you can store any kind of Json as a document in a no SQL database in a
29:1329 minutes, 13 secondsmongod database in the same way since postgress offers a Json data type and it has very good indexing and query
29:2129 minutes, 21 secondscapabilities for Json Fields there is no other reason to go for a different database just for dynamic data right you
29:3029 minutes, 30 secondscan use postgress with Json fields for your needs of dynamic data as we saw in the previous examples of a Content
29:3729 minutes, 37 secondsmanagement system if you have some kind of content that you're getting from the user and you want to save it in your database and you don't have a strict
29:4629 minutes, 46 secondsschema for that content you can go with a typical Json schema and dump whatever content that is coming from the user
29:5329 minutes, 53 secondsthere and you when you want to render it you can fetch it from there and you render it right there is no need to switch to a non- relational database
30:0130 minutes, 1 secondjust for the needs of your Dynamic data right and because of all these features postgress is pretty much the number one
30:1030 minutes, 10 secondschoice when it comes to at least what I have seen a lot of startups and a lot of big companies also stick with postgress
30:1730 minutes, 17 secondsand postgress is usually their first choice and even though if you do your own research you'll find a lot of
30:2430 minutes, 24 secondsArticles where you'll see my SQL has a lot of performance benefits etc etc right but until you are serving millions
30:3130 minutes, 31 secondsof users and you want to optimize a very specific bottleneck of your application you don't really need to think about
30:3830 minutes, 38 secondswhether you should go with mycle or whether you should go with posg right since the rich set of features and the
30:4530 minutes, 45 secondsvery good Json support of postgress postgress should be your first choice in pretty much all your projects and that's
30:5230 minutes, 52 secondsthe reason in this video we are going to go with postgress whatever all we are going to learn about databases we will
31:0131 minutes, 1 secondlearn in the context of hress and with that I want to give a note here that there are already thousands of free
31:1031 minutes, 10 secondsresources available on YouTube elsewhere like Udi you have paid resources and you have hundreds of free resources that
31:1831 minutes, 18 secondscover the basics of SQL and postgressql right SQL is when we say SQL it is the
31:2531 minutes, 25 secondslanguage that you use to query and postgress is the database system the software on which we execute our SQL
31:3331 minutes, 33 secondsqueries right so there are a lot of courses pre courses available right in YouTube for both SQL and postgress right
31:4231 minutes, 42 secondsso instead of repeating the same thing instead of doing the all the create table select the basics of Order byy
31:5031 minutes, 50 secondsGroup buy right all the basics of SQL and the basics of postgress again in this video we are going to save some
31:5731 minutes, 57 secondstime and we are only going to stick with some Concepts that are very relevant when it comes to backend systems and we
32:0432 minutes, 4 secondsare going to leave the basics so that you can learn it elsewhere so if you want you can pause this video right now
32:1232 minutes, 12 secondsand just search in YouTube SQL Basics you will get videos from 1 hour to 20 hours and same for postgress Basics so
32:2232 minutes, 22 secondsyou can choose a video according to your own Comfort what amount of comprehensiveness that you need you can watch a video of 1
32:2932 minutes, 29 secondshour and come back to this video or you can spend a couple of days learning about SQL Basics and postgress Basics and come back to this video right so
32:3932 minutes, 39 secondsthat is one of the prerequisite before you proceed to the next section so we're going to skip all the basics so that you
Chapter 7: Postgres data types
32:4532 minutes, 45 secondscan do your own research this is table plus it is a graphical software for
32:5232 minutes, 52 secondsinteracting with your databases and it has a very modern UI fill and this is the software that I use on
33:0033 minutesmy day-to-day basis for all my database query operations and exploring Etc ET right so we'll be using this in this
33:0933 minutes, 9 secondsentire video to go through different different demos and to explore different different concepts now starting with what are all the different different
33:1733 minutes, 17 secondsdata types that we have available in postgress I just want to bring this even though just before this I mentioned that
33:2333 minutes, 23 secondswe won't be covering the basics of postgress and basics of SQL this video but I feel this is an important piece of
33:3133 minutes, 31 secondsinformation that we have to cover before we proceed so that we don't have to repeat this again when we are actually
33:3833 minutes, 38 secondstalking about our backend system right now we won't be going very deep into each data type we'll just do a very high
33:4633 minutes, 46 secondslevel introduction this is a create table query if you're already familiar with the SQL language then you'll
33:5433 minutes, 54 secondsrecognize this this is how we create a table in any relational database whether it is POG gra myc etc etc right now we
34:0234 minutes, 2 secondsare creating a table whose name is data types demo and these are all the fields which basically means these are all the
34:0934 minutes, 9 secondscolumns that are going to be in this table for each row right so starting with we have serial what does serial
34:1734 minutes, 17 secondsmean it is just an integer data type but each time we add a new entry into the
34:2434 minutes, 24 secondstable this will increment the value so by default let's say it starts with zero right the next time you insert a row and
34:3334 minutes, 33 secondsif you omit this ID field in your insert statement value of this column for that row is going to be one same way the next
34:4234 minutes, 42 secondstime you enter something it'll be 2 3 4 right and usually we use serial or big
34:4934 minutes, 49 secondsserial so there is another version which basically has more capacity the maximum number that you can store in big
34:5734 minutes, 57 secondsserial is a lot higher when it comes to serial so usually when you're dealing with production systems we go with big
35:0535 minutes, 5 secondsserial when we want to make ID as our primary key so primary key is basically a unique field using which we can
35:1435 minutes, 14 secondsidentify a particular row in a table right now serial is an integer which is going to be automatically incrementing
35:2235 minutes, 22 secondswith each entry in our table then we have small int we have big int and we have integer all these three are
35:2935 minutes, 29 secondsbasically integers just that the capacity as I said the maximum number that you can store an integer so this is
35:3735 minutes, 37 secondshow the scale works we have integer Which is less than small end Which is less than big end so depending on your
35:4535 minutes, 45 secondsneed you can either go with integer small end or big end same way we have decimal and numeric which are mostly
35:5335 minutes, 53 secondsconsidered identical you can use either of them they pretty much much behave the same way right and the purpose of this
36:0336 minutes, 3 secondsis what does this 10 and this two means is it basically says you can store a
36:1036 minutes, 10 secondsnumber you can store a number in this format right on the right side of the decimal point there will always be two
36:1936 minutes, 19 secondsnumbers right that's what this two means on the right side of the decimal point there will always be two numbers and
36:2636 minutes, 26 secondswhat do 10 means is across all these numbers in this complete number across all these numbers in this numerical
36:3436 minutes, 34 secondsrepes representation the maximum amount you can store is 10 so you can store
36:4136 minutes, 41 secondssomething like 1 2 3 4 5 6 7 8 dot 9 0
36:4836 minutes, 48 secondsright now if you count it we have 10 numbers we cannot store something like three here we cannot add something like
36:5636 minutes, 56 secondsthis because the maximum we can store is 10 numbers across this whole numerical representation right and on the right
37:0437 minutes, 4 secondsside we have two numbers this is what this means and the question mostly
37:1037 minutes, 10 secondspeople ask is what is the difference between decimal or numeric something like this as compared to something like
37:1937 minutes, 19 secondsreal or double Precision or float right now the difference is a little complicated floating Point numbers they
37:2637 minutes, 26 secondscan be real double float whatever you call them they are represented in a very different manner as compared to the
37:3437 minutes, 34 secondsdecimal counterparts which we have in decimal and numeric so the thumb rule that you should have is if accuracy is
37:4237 minutes, 42 secondsan important aspect for that field so let's say you are storing an information
37:5037 minutes, 50 secondslike price for a field like price accuracy is very important right because it is going to be involved in a lot of calculation
37:5837 minutes, 58 secondsand a lot of things can go wrong if you have different different representations of the same number in different different systems etc etc right the
38:0738 minutes, 7 secondsaccuracy is very important when it comes to a field like price so in this case you should always go with decimal right you should always stick with either
38:1538 minutes, 15 secondsdecimal or numeric but standard says you can go with decimal right so if accuracy is an important aspect then always go
38:2438 minutes, 24 secondswith decimal because floating Point representation can have different different values across different different systems
38:3138 minutes, 31 secondsbecause of the way they are stored because of the way they are processed they have a very different algorithm when it comes to rendering or at the
38:4038 minutes, 40 secondssame time let's say you have a field like size right and it is a size of a
38:4738 minutes, 47 secondsarea it can be something like five 67.
38:5338 minutes, 53 seconds8987 something like this right some fractional number some floating Point number where accuracy let's say if 89
39:0239 minutes, 2 seconds87 turns into 9 or 8 9 67 something like
39:0939 minutes, 9 secondsthis very small discrepancies in the accuracy or the representation of the number does not impact a lot of
39:1739 minutes, 17 secondsdifference in your systems when you have numbers like this you should go with floating points right now if you have a
39:2539 minutes, 25 secondsquestion like if decimals are always accurate then why shouldn't we always go with decimals and the reason is because
39:3339 minutes, 33 secondsdecimals always have accurate representation of their value and because floating points don't have that kind of accuracy floating points are
39:4239 minutes, 42 secondsconsidered faster when it comes to storage when it comes to performing different different calculations etc etc right floating points are very fast that
39:5239 minutes, 52 secondsis the reason in a lot of scientific computation based domains roting points are preferred as compared to decimals or
40:0140 minutes, 1 seconddecimal representations so you should always evaluate what kind of value that you're going to store and if it is not
40:0940 minutes, 9 secondssomething that is going to have a lot of impact if there are small discrepancies in the representation of the number then
40:1640 minutes, 16 secondsyou should go with float because they are very fast to process and very preferable in these kinds of scenarios
40:2340 minutes, 23 secondsbut if it is a value like price or something something very critical where accuracy matters a lot then always go
40:3140 minutes, 31 secondswith decimals right that covers pretty much all the floating Point data types then we have a very interesting category
40:3840 minutes, 38 secondswhich are string categories and we have three types in that we have care V care
40:4540 minutes, 45 secondsand text now all these three data types store text that is the similarity between the three data types the
40:5340 minutes, 53 secondsdifference is when we say car 10 and inside this field if he says store something like AB if you store something
41:0241 minutes, 2 secondslike this inside a data type which is declared as this and the length is
41:0841 minutes, 8 secondsdefined as 10 then what the database system will do is it will pad extra eight spaces in that field before saving
41:1741 minutes, 17 secondsbecause we have defined the length is 10 and it is a care data type right that is
41:2541 minutes, 25 secondsthe property of character data type whatever length that you have defined does not matter the actual value that
41:3441 minutes, 34 secondsyou're are trying to insert it will always try to store the same length if you don't provide the same length then
41:4141 minutes, 41 secondsit will just pad some empty spaces right inside whatever way it is represented it will add some empty spaces and it that's
41:5041 minutes, 50 secondshow it will store it and that is the reason people came up with another standard which is called Vare also known as variable character now the way it
41:5741 minutes, 57 secondsworks is when we say the length is 255 what it means 255 is the maximum length
42:0542 minutes, 5 secondsthat you can store in this field but if you store something like this AB then the length will be two right it won't
42:1442 minutes, 14 secondsadd Extra Spaces just to make a for this 255 length if you store a smaller value then it will be two if you store
42:2142 minutes, 21 secondssomething like a b c d then it'll be four etc etc right depending depending on what Valu are actually being inserted
42:3042 minutes, 30 secondsinto the database it will adjust itself just that the maximum amount the maximum
42:3842 minutes, 38 secondsnumber that you can store is 255 you cannot exceed that if you do then you will get a database level error now the
42:4642 minutes, 46 secondslast thing is text which is a very modern alternative to Ware so imagine Vare without any length field basically
42:5542 minutes, 55 secondsany amount of text a text of any length that's what text means you don't enforce any length on
43:0443 minutes, 4 secondsthis field you can store a text of any length usually it has some kind of upper limit like 250 MB or something something
43:1343 minutes, 13 secondsyou can do your own research for that but yeah and when we say 250 MB of text it is very very very long text right
43:2243 minutes, 22 secondsusually we won't be needing that much but that's what it means now the question is when you want to store a string which one you should go with the
43:3143 minutes, 31 secondsfirst thing is never choose care right it it is a very old standard people used to do it way back so either go with
43:4043 minutes, 40 secondsvarer or text you can use care if you know beforehand that the length is
43:4743 minutes, 47 secondsalways going to be the same right it cannot be variable so let's say you are storing the codes of all the days of a
43:5643 minutes, 56 secondsweek so the values can be M Mo or Tu or W Etc you get my point right if you have
44:0544 minutes, 5 secondsa requirement where you know that you have all these values and all of them have the same length then you can go
44:1344 minutes, 13 secondswith a data type like Car 2 and this way you won't be wasting a lot of space because of the variable length of
44:2144 minutes, 21 secondsdifferent different entries of the data right only go with care if you have a use case like is but if it is a general
44:2944 minutes, 29 secondstext let's say name of a customer name of a product etc etc or a description Etc ET then either go with Vare or text
44:3844 minutes, 38 secondsnow how do you choose Vare versus text what I believe personally is you should always go with text because if you go
44:4844 minutes, 48 secondsexplore the documentation of Whois they themselves recommend that always use text which is the model alternative of
44:5744 minutes, 57 secondsVare without length because most people what they confus with is if you use Vare
45:0445 minutes, 4 secondswith 255 this is going to perform better as compared to a field like text or you
45:1145 minutes, 11 secondscannot index a field uh we'll cover index shortly but people believe you cannot index a field of type text there
45:1945 minutes, 19 secondsare a lot of misconceptions around this because other databases databases like MySQL SQL Server sqlite they have
45:2645 minutes, 26 secondsdifferent different conventions the way they operate the way they function are very different from postgress and when
45:3445 minutes, 34 secondspeople switch between different different databases they get confused or they are misguided so if you explore the
45:4145 minutes, 41 secondsofficial documentation of postgress they recommend that always go with text there is pretty much no performance difference between Vare or text and the second
45:5145 minutes, 51 secondsthing which is my personal opinion that using something like Vare 250
45:5745 minutes, 57 secondswhich is by the way a convention from myql that people from myql which was a
46:0446 minutes, 4 secondsvery popular database and that has a Convention of using Vare 255 and that's the reason a lot of people still use
46:1246 minutes, 12 secondsthis and 255 is at least when it comes to postgress 255 has a meaning in the
46:2146 minutes, 21 secondscontext of a mySQL database but when it comes to postgress people just use the number 255 as a random number right it
46:3046 minutes, 30 secondshas no meaning whatsoever in a postgress database and people just use it without thinking just because the way it has
46:3946 minutes, 39 secondsalways been done and that's why I personally believe instead of going with a random number like 255 go with text
46:4746 minutes, 47 secondsand and the reason is let's say later on you want to increase the length for some use case let's say you are dealing with
46:5646 minutes, 56 secondsa field called description and you just set the length is 255 as V so later on
47:0347 minutes, 3 secondsyou want to increase the length so to cater to that requirement you have to do a database level migration which affects
47:1147 minutes, 11 secondsa lot of data and a lot riskier of course migrations are performed on a day-to-day basis but still you should always avoid a database level migration
47:1947 minutes, 19 secondsif you can right and that's the reason using something like text and enforcing the length for whatever it is on your
47:2747 minutes, 27 secondsapplication Level and since we are not in the data engineering domain we are not in the data analyst domain people in
47:3547 minutes, 35 secondsthose domains they usually deal with SQL directly right they have some kind of interface and they write SQL directly
47:4347 minutes, 43 secondsand they see the result of the SQL data directly etc etc right SQL is their first point of interaction but as backend Engineers when we are dealing
47:5247 minutes, 52 secondswith backend systems we usually interact with SQL databases through a driver right we have different
48:0148 minutes, 1 seconddifferent drivers depending on what programming language that we are talking about and that's how we interact with the database through a driver and we
48:0948 minutes, 9 secondshave a lot of application code when we are dealing with the data that's the reason we can enforce the length or
48:1748 minutes, 17 secondswhatever constraint it is on the application code so that our database migrations all the database system
48:2548 minutes, 25 secondsdatabase statements are simpler to read and simpler to maintain so let's say someone new someone new comes over and
48:3348 minutes, 33 secondsthey look at this they see vat 255 and they think that this has some meaning
48:3948 minutes, 39 secondseven though the person who just created it they just added it without thinking right it is just a random number for
48:4748 minutes, 47 secondsthem but if someone new comes over they will think there is some meaning to this number or there is some meaning to this 10 number they will try to understand
48:5648 minutes, 56 secondsand where this is coming from and since there is no documentation they'll try to dig through the code Etc ET there's a lot of headache that comes with it
49:0549 minutes, 5 secondsbecause a number a number like this a number like this this represents that it has some kind of meaning even though it
49:1349 minutes, 13 secondsdoesn't most of the times right so instead of this if you go with just text
49:2049 minutes, 20 secondsthen it is a lot simpler to read a lot simpler to write these migration statements all the SQ statements because
49:2749 minutes, 27 secondsyou won't have to think about these lens and all and if someone new comes over and they read it they just think that it is a text field it is a character field
49:3549 minutes, 35 secondsright there is no extra meaning to this so those are some of the concepts surrounding string Fields string data
49:4249 minutes, 42 secondstypes in post moving on we have Boolean we can store true or false in this field
49:4949 minutes, 49 secondswe have date we can just store the date in this and we have time where we can store the time right in hour minute
49:5749 minutes, 57 secondsseconds format then we have time stamp for storing the information of date and time at the same time then we have time
50:0550 minutes, 5 secondsstamps with is extra Zed at the end which just means store the time zone information also in this so it will
50:1250 minutes, 12 secondsstore time stamp and a time zone information then we have interval for
50:1950 minutes, 19 secondsstoring like 10 days or one week etc etc right those kinds of datas then we have uu ID U ID is a very a popular choice
50:2750 minutes, 27 secondswhen it comes to making table primary keys right because of their Ur flend and their unique nature so that's the reason
50:3550 minutes, 35 secondsposg offers a native uid type right inside the database then we have Json and Json b as I have mentioned before
50:4350 minutes, 43 secondspostgress offers native Json and we have an extra type which is called Json B also known as Json binary and the
50:5150 minutes, 51 secondsprimary difference between Json and Json B is when we use a field called Json this will be stored as a plain text a
51:0151 minutes, 1 secondplain text with the key value format that we usually see when we are reading Json but when we use this Json B this
51:1151 minutes, 11 secondswill be converted into a different format postgress will serialize it into its own native Json format for
51:1951 minutes, 19 secondsefficiency purpose so that it can perform better it can perform a lot of query capabilities etc etc right there something that is limited to postgress
51:2851 minutes, 28 secondsit is not an SQL standard and most of the times you should go with Json B because of the performance advantage
51:3551 minutes, 35 secondsthat it offers then we have the aray types you can store an arrow of different different data types right store an arrow of integer you can store
51:4251 minutes, 42 secondsan AR of Json date time Etc whatever all the different different data types that we have then we have some other random
51:4951 minutes, 49 secondsdata types like storing Network addresses Mac addresses and geometrical points XML etc etc that we don't really
51:5851 minutes, 58 secondsuse on our data basis but if you do want to use it you can explore the official documentation and you'll find more information on that and this is how we
52:0652 minutes, 6 secondsinsert data into our database we write insert into the table name and the Order of the all the fields that we want to
52:1452 minutes, 14 secondsinsert the data in and then we provide all the values in the same order that we wrote Our fields in right and this is
52:2352 minutes, 23 secondshow we are inserting all the data this is an example example small integer this is an integer big integer as you can see
52:3152 minutes, 31 secondsit is a lot higher than a normal integer then we have decimal we have real double Precision which basically floating Point
52:3952 minutes, 39 secondsrepresentations then we have character Vare and text and we have bullan we can either pass true or false here we have
52:4752 minutes, 47 secondsdate we have time and hour minute seconds format we have time stamp where we have the date and the time we have
52:5552 minutes, 55 secondstime stamps you have date time and the time zone information then we have interval have uid this this is what a typical uid looks like we have Json Json
53:0453 minutes, 4 secondsB and while inserting even though Json and Json B looks the same but postgress serializes Json B into a different
53:1253 minutes, 12 secondsformat for faster processing and faster retrial right then we have array then we have IP addresses Mac addresses
53:2053 minutes, 20 secondsgeometrical points and XML etc etc right all the data types that we basically saw and that's pretty much all about about all the data types that we are going to
53:2853 minutes, 28 secondsdeal with as backend engineers in a typical database system next up what we are going to do is we are going to
Chapter 8: Database migrations
53:3753 minutes, 37 secondsdesign the database of a project management platform in the previous
53:4453 minutes, 44 secondsvideo we created the apis we designed we modeled the apis of a project management
53:5153 minutes, 51 secondsplatform similarly to understand different concepts of databases and and different relevant Concepts not just
53:5853 minutes, 58 secondstheoretical concepts are very Advanced concept that we don't necessarily use on a day-to-day basis but very relevant Concepts in database systems especially
54:0654 minutes, 6 secondsin postgress we are going to design a database of a project management platform and we are also going to write
54:1454 minutes, 14 secondsqueries for different different apis using the same databases now before we get into that just want to bring up one
54:2254 minutes, 22 secondstopic which are known as migrations in systems especially in production systems
54:2954 minutes, 29 secondsyou don't necessarily just open a software like table plus and you just
54:3654 minutes, 36 secondsstart writing queries right you cannot do that because if something goes wrong or even if something does not go wrong
54:4454 minutes, 44 secondsbut there is no way to track what all changes that are applied to a particular databas over time or who applied it
54:5354 minutes, 53 secondsright there is no way to control the version or the control the state of the databases across different different
55:0155 minutes, 1 secondtimes right and that is the reason most database systems follow something called as database migrations now database
55:0955 minutes, 9 secondsmigrations are basically different different files let's say we have 1. SQL we have a folder which are called
55:1755 minutes, 17 secondsmigrations inside the folder database right you have a folder structure like this you have DB folder inside that you
55:2455 minutes, 24 secondshave migrations and inside that you have different different files you have 1 dsql you have 2. SQL you have 3 dsql etc
55:3255 minutes, 32 secondsetc right and in each file you have a couple of SQL statements normal SQL statements nothing fancy right you have
55:4055 minutes, 40 secondscreate table or create index or drop table etc etc and with that you have a tool usually it's a command line tool we
55:4955 minutes, 49 secondshave a lot of command line tools for performing migrations and maintaining migrations for example Le we have dbate
55:5855 minutes, 58 secondsor we have go migrate right a lot of this famous tools now what this tool
56:0456 minutes, 4 secondsdoes it goes to this location DB migrations and goes through all these files in this sequential Manner and
56:1456 minutes, 14 secondsbecause of that we write the names of these files in a sequential manner either we perform some kind of numerical
56:2256 minutes, 22 secondsseries 1 2 3 or we add dates uh timestamps and since time stamps follow
56:2956 minutes, 29 secondsa single uh flow that's the reason we get sequential files right okay now what this tool does it goes through all those
56:3856 minutes, 38 secondsfiles in that sequence and applies all the SQL statements basically executes all these SQL queries on that particular
56:4756 minutes, 47 secondsdatabases whatever database that you have configured in your environment it executes all this SQL statements on that
56:5556 minutes, 55 secondsdata database inside migration also we have two kinds of migration we have up migrations and we have down migrations
57:0357 minutes, 3 secondsnow some of the modern approaches of handling databases they don't really believe or they don't really Implement down migrations but this is the standard
57:1257 minutes, 12 secondsway of operating right you have up migrations up migrations are basically whatever change that you want to do you want to create a new table so you write
57:2057 minutes, 20 secondscreate table etc etc you want to create a new type let's say you want to create a new enum type you write create type
57:2757 minutes, 27 secondsenom etc etc then you want to create some indexes whatever all the create statements you write one by one right
57:3357 minutes, 33 secondswith proper SQL syntax or postgress syntax then depending on the tool let's
57:4057 minutes, 40 secondssay a tool like dbate what it does it divides the same file the same SQL file let's say 1. SQL into two sections one
57:4957 minutes, 49 secondssection with a comment for up migrations and another section for down migrations now the purpose of down migration is
57:5957 minutes, 59 secondswhatever change you did in your up migrations whatever change you applied to the database in the down migration
58:0658 minutes, 6 secondsyou have to revert all those changes so that the reason for having this feature called down migration is let's say you
58:1458 minutes, 14 secondsapplied some migrations you applied some changes to your database systems and something goes wrong right or something
58:2258 minutes, 22 secondsbreaks in your production system or anything can go wrong what what you want to do you want to roll back to previous version of the database without any
58:3058 minutes, 30 secondschanges right the state has to be the same for that to happen you have to have down migrations so that all the changes
58:3858 minutes, 38 secondsthat you did in your up migration the down migrations can rever that so that you can go to a previous state you can
58:4458 minutes, 44 secondsroll back okay that's how a migration workflow works you have a tool and that
58:5258 minutes, 52 secondstool usually creates a table called SK scha something like that in your database and using which it tracks that
59:0059 minuteswhich is the current version of the database right let's say you have 1 SQL 2. SQL 3. SQL right then in your schema
59:1059 minutes, 10 secondstable you will have something like four right current schema is four because four is the latest changes that you have applied on your database when you come back and you want to add another file.
59:2059 minutes, 20 seconds5. SQL before you apply that file before you up that migration your current data schema will still have four right that's
59:2959 minutes, 29 secondshow the tool works you have a migration tool which goes through all your SQL files applies all the SQL queries on your databases one by one if it is an up
59:3759 minutes, 37 secondsmigration then it applies all the changes if it is a down migration it reverse all the changes for that version now the question is why do we need
59:4459 minutes, 44 secondsmigrations there are a couple of reasons one reason as I've already mentioned you cannot just open a graphical tool and execute SQL statements because that's
59:5259 minutes, 52 secondsvery hard to keep track of what are the all the changes that you made right unless you want to save it to a particular file and you want to commit
1:00:001 hourto git etc etc and after all those things you will come up with your own migration system that's why we have this
1:00:071 hour, 7 secondsconcept called migrations couple of advantages of using migration is one as I said keeping track of
1:00:151 hour, 15 secondsdatabase changes keeping track of database changes over time right you have a file you have a lot of files in a
1:00:221 hour, 22 secondsparticular folder which is committed to your version control system let's say it's git or git lab bit bucket whatever
1:00:301 hour, 30 secondsplatform that you follow to Version Control your code usually your migration statements stay with your code and you commit it to get GitHub whatever
1:00:381 hour, 38 secondsplatform you follow and over the time you keep adding new migration files to the same folder and that's how you keep
1:00:461 hour, 46 secondstrack of all the changes that are happening to your database schema second is roll back as I already mentioned if something goes wrong you can roll back
1:00:551 hour, 55 secondsto a particular version so that's pretty much all there is to it migrations are a system using which you apply new changes
1:01:021 hour, 1 minute, 2 secondson top of your databases you can add new tables you can modify tables you can create indexes you can create triggers
1:01:091 hour, 1 minute, 9 secondsetc etc right whatever change that you want to perform on a database you have to create a new migration for it because
1:01:191 hour, 1 minute, 19 secondsrelational databases follow a particular strict schema you cannot just insert data randomly into the databases you
1:01:271 hour, 1 minute, 27 secondshave to follow a particular schema that's the reason we have this migration statements to make changes to the database over time using any command
1:01:361 hour, 1 minute, 36 secondsline tool now we will start modeling our database for our project management platform and for that we'll write
Chapter 9: Designing a schema
1:01:431 hour, 1 minute, 43 secondsmigrations okay here I have my vs code open this is where we'll write all our SQL statements to model our database
1:01:521 hour, 1 minute, 52 secondsright so for the sake of migration we are going to use d mate it's a command line migration tool that helps applying
1:02:001 hour, 2 minutesall the changes to your database right and for that we have to provide the URL of our database to the tool and for that
1:02:081 hour, 2 minutes, 8 secondswe have to create a new environment file. EnV and inside that we can create a variable called database URL and the
1:02:161 hour, 2 minutes, 16 secondstool will pick up the value of our postgress database URL from this location okay so to create our first
1:02:261 hour, 2 minutes, 26 secondsmigration dbate offers a command you can write dbate new create users St that
1:02:321 hour, 2 minutes, 32 secondssounds right so press enter it creates a new folder called DB inside that another folder called migrations and inside that
1:02:411 hour, 2 minutes, 41 secondsa migration file so as I said it can follow a sequential number like 1 2 3 4 5 or time stamps whichever sequence that
1:02:491 hour, 2 minutes, 49 secondsyou want to prefer right in this case it's adding a time stamp then the name of our file which is created users table
1:02:571 hour, 2 minutes, 57 secondsfor now it's empty we'll add our migration statements here pretty soon so this is how as I mentioned this section
1:03:051 hour, 3 minutes, 5 secondsis for writing out down migrations whatever SQL statements that we write after this comment are considered as
1:03:131 hour, 3 minutes, 13 secondsdown migrations and whatever SQL statements that we write before this down migration and after this up migration are considered as our up
1:03:221 hour, 3 minutes, 22 secondsmigrations right now to save some time I'll just paste all the SQL statements and then we can go through that one by one right I've pasted all the SQL
1:03:311 hour, 3 minutes, 31 secondsqueries that are needed to perform this migration the up migrations and create all the necessary tables so let's
1:03:401 hour, 3 minutes, 40 secondsexplore all the statements one by one to understand all the concepts surrounding it the first thing that you notice is we
1:03:481 hour, 3 minutes, 48 secondsare creating some data types called as enums right now enums are basically all those
1:03:571 hour, 3 minutes, 57 secondsvalues for which you have a predefined set of allowed values for example we
1:04:041 hour, 4 minutes, 4 secondshave a field called status in the projects table and for that we only want to allow these three values the project
1:04:131 hour, 4 minutes, 13 secondsstatus can either be active or completed or achieved active or completed or
1:04:191 hour, 4 minutes, 19 secondsarchived right in the same way for tasks in the task table the task status either
1:04:261 hour, 4 minutes, 26 secondscan be pending in progress completed or cancelled same way for members they either can have the role owner admin or
1:04:341 hour, 4 minutes, 34 secondsmember the reason for using a data type called enum instead of just going with
1:04:401 hour, 4 minutes, 40 secondsour standard text because first thing data Integrity data Integrity when we
1:04:471 hour, 4 minutes, 47 secondssay in the context of databases we mean we leave the responsibility of checking the validity the checking the accuracy
1:04:551 hour, 4 minutes, 55 secondsof the data to the database instead of our application code because we created types these enum types and we used these
1:05:041 hour, 5 minutes, 4 secondstypes let's say we created this type called project status and as you can see we used it here right in the status field that's the type of the status
1:05:131 hour, 5 minutes, 13 secondsfield is our custom inom type which is project status because we did this whenever we insert data or whenever we
1:05:221 hour, 5 minutes, 22 secondsare trying to update data in the projects table and and in the field of status if we try to insert any random
1:05:301 hour, 5 minutes, 30 secondsstring or let's say we try to install we have active completed or archived we try
1:05:371 hour, 5 minutes, 37 secondsto inster something something if we try to insert some random string like this we will get a database level error we
1:05:461 hour, 5 minutes, 46 secondsdon't have to check this in our application code we can leave that responsibility for the database we can check it in our application code that is
1:05:541 hour, 5 minutes, 54 secondsjust decreasing the scope of the error but still to make it more robust to make it more secure we can provide a set of
1:06:021 hour, 6 minutes, 2 secondsallowed values and we can use that custom type for any field then whenever we insert some data whenever we update
1:06:101 hour, 6 minutes, 10 secondssome data the database will check whether that data whatever value that we are providing for the Project's status
1:06:191 hour, 6 minutes, 19 secondswhether it is one of these if it's not then we'll get a database level error okay the first thing is data Integrity
1:06:261 hour, 6 minutes, 26 secondsthe second thing is documentation and I think this part the second point is more important than the first point because
1:06:341 hour, 6 minutes, 34 secondsthe first point data Integrity this we can do in our application code right we since we are talking in the context of
1:06:421 hour, 6 minutes, 42 secondsbackends we have a programming language in our hand and we can validate whether whatever status that is coming from the
1:06:491 hour, 6 minutes, 49 secondsuser that is coming from the front end or whatever application code whether it is one of these strings or not completed or archived we can do that in our
1:06:581 hour, 6 minutes, 58 secondsapplication code but another advantage of using enums in our migration statements is when you're going through
1:07:051 hour, 7 minutes, 5 secondsyour old migration statements for debugging something or let's say you are unboarding a new team member into your team and they are going through the
1:07:131 hour, 7 minutes, 13 secondsdatabase migration statements to understand what all changes that the project went through over the last couple of months or the last couple of
1:07:201 hour, 7 minutes, 20 secondsyears and they want to understand right what is the state of the database what are the past states of the database what
1:07:281 hour, 7 minutes, 28 secondschanges happened over the time etc etc right and when they are doing that when they are going through all the database
1:07:351 hour, 7 minutes, 35 secondsmigration statements if they come across this table called projects and they see the field status and if it is of type
1:07:431 hour, 7 minutes, 43 secondstext but in our application code we are only doing active completed archived now there is no way for them to find out
1:07:531 hour, 7 minutes, 53 secondsthis piece of information that you cannot put any arbitrary text into your status field it has to be either of
1:08:001 hour, 8 minutesthese three right so to find out that piece of information they have to go through all the application code they have to see what what are all the places
1:08:091 hour, 8 minutes, 9 secondswhere this field is used and to track down all those use cases then they can boil it down to these three values which
1:08:171 hour, 8 minutes, 17 secondsis a lot of headache right so using enum type provides some kind of documentation for you for your team members for your
1:08:261 hour, 8 minutes, 26 secondsfuture team members so that at one glance you can tell what are all the allowed fields that can be in a
1:08:341 hour, 8 minutes, 34 secondsparticular field which makes everything very easy to understand right so that's all about enum fields we are creating
1:08:421 hour, 8 minutes, 42 secondsthree enum types and this is a syntax we write create type the name of the enum and we write as enum and inside the
1:08:501 hour, 8 minutes, 50 secondsbraces we provide all the allowed values we create three types three enum types and we are going to use this in our future tables now moving on we are
1:08:591 hour, 8 minutes, 59 secondscreating a users table since it's a project management platform of course we'll have users right so that's the first table we are starting with we are
1:09:081 hour, 9 minutes, 8 secondscreating a table called users and if you notice this each table has some default
1:09:141 hour, 9 minutes, 14 secondsfields we have ID we have created it we have updated it same for user profiles you have ID created at updated at for
1:09:221 hour, 9 minutes, 22 secondsprojects we have ID created at updated so each table has this kind of metadata kind of field the ID is not really a
1:09:291 hour, 9 minutes, 29 secondsmetadata it is the primary key and by primary key I mean using this ID we can
1:09:361 hour, 9 minutes, 36 secondsuniquely identify a particular Row in this table right let's say we want to find out or let's say in our backend API
1:09:451 hour, 9 minutes, 45 secondswe have a requirement that we want the information of user okay since it's a uu ID let's generate a random uu ID and
1:09:531 hour, 9 minutes, 53 secondslet's paste it and a comment here here okay now we have a requirement in our
1:10:011 hour, 10 minutes, 1 secondback end we have a API which takes the user ID in a dynamic parameter and we have to return the details of that user
1:10:101 hour, 10 minutes, 10 secondsso this is the ID of that user and we have to find out the information of the user using this ID now if we don't make
1:10:191 hour, 10 minutes, 19 secondsa particular field let's say the ID field primary key okay we don't assign the
1:10:261 hour, 10 minutes, 26 secondscondition primary key to a particular field there's a couple of things that can happen this primary key property has
1:10:341 hour, 10 minutes, 34 secondssome implicit properties those properties are if you write primary key for a particular field that field cannot
1:10:411 hour, 10 minutes, 41 secondsbe null not null and it also has a unique constraint so relational databases have this concept called
1:10:481 hour, 10 minutes, 48 secondsconstraints right you can apply a particular condition particular property to a field
1:10:561 hour, 10 minutes, 56 secondsand that property or that condition will protect that field from going corrupt okay that's a very high level definition
1:11:041 hour, 11 minutes, 4 secondswe'll see what that means when we encounter more examples so when we say primary key it means it implicitly has
1:11:111 hour, 11 minutes, 11 secondsthese two properties not null and unique though so this field cannot be null and this will always be unique if there is
1:11:191 hour, 11 minutes, 19 secondsanother entry with the same value gets inserted into this table we'll get a database level errors and because of this implicit properties and some other
1:11:281 hour, 11 minutes, 28 secondsforeign key Behavior we use this property called primary key for our ID field so each table will have a field by
1:11:381 hour, 11 minutes, 38 secondsconvention called ID and we will assign the property primary Q to that which will help us fetch different different
1:11:461 hour, 11 minutes, 46 secondsinformation of the user okay now what we are saying we have a field called ID it is of type uu ID and it will be a
1:11:551 hour, 11 minutes, 55 secondsprimary key for this table and by default if the ID is not provided when
1:12:021 hour, 12 minutes, 2 secondsan insert statement is executed by default generate a random U ID okay this is what this means this is by default
1:12:101 hour, 12 minutes, 10 secondsnatively provided by postgress so if we don't provide the ID field which we generally don't we leave it to postgress
1:12:171 hour, 12 minutes, 17 secondsthe database system to generate a random ID for us and to assign it to that R next we have another field called email
1:12:261 hour, 12 minutes, 26 secondsand it is of type text it is not null one thing to keep in mind is by default
1:12:321 hour, 12 minutes, 32 secondsall the fields in a postgress table can have null values unless you explicitly specify that it cannot have null values
1:12:411 hour, 12 minutes, 41 secondsMore than 70% of your tables Fields should have the not null constraint right because this not null constraint
1:12:501 hour, 12 minutes, 50 secondsenables the database to have a consistent state if you don't add this then the application can push null
1:12:571 hour, 12 minutes, 57 secondsvalues into the table even though you don't do it uh intentionally because a lot of database interactions are also
1:13:061 hour, 13 minutes, 6 secondsdealt with automated scripts so that script can have a bug and you'll end up with a lot of null values in your database which makes things very very
1:13:141 hour, 13 minutes, 14 secondsdifficult right so for a lot of reasons like that always try to stick to n Nal
1:13:211 hour, 13 minutes, 21 secondsokay unless you have a reason for that field to be null okay that's the reason
1:13:281 hour, 13 minutes, 28 secondswe are writing not null here we have a field called email it is of type text and it cannot be null and we have
1:13:351 hour, 13 minutes, 35 secondsconstraint called unique but this means is each door of this table will have a unique email the moment you try to push
1:13:431 hour, 13 minutes, 43 secondsanother row with the same email address that already exists in the table we will get a database level error that it
1:13:501 hour, 13 minutes, 50 secondsviolates the unique constraint okay and since email is something that we don't want to create two users with the same
1:13:581 hour, 13 minutes, 58 secondsemail we are applying this constraint called unique next we have a field called full name it is of type text again not null then we have password
1:14:061 hour, 14 minutes, 6 secondshash it is again of type text and not null since we don't directly store the plain text value of the password we hash
1:14:141 hour, 14 minutes, 14 secondsthe password and store it this it's called password hash just a name then we have two other fields create at and
1:14:211 hour, 14 minutes, 21 secondsupdate at and the reason is we want want to know when this user was created okay when was the first time this user was
1:14:301 hour, 14 minutes, 30 secondscreated in our database that's the reason we maintain this field called created it and usually we don't manually
1:14:351 hour, 14 minutes, 35 secondsinsert it we are providing this default property and we are saying if created is
1:14:431 hour, 14 minutes, 43 secondsnot passed by default you can take the current time stamp and you can put it in that row okay and it is of type
1:14:521 hour, 14 minutes, 52 secondstimestamp with time zone okay this is of type time stamp with time zone this will have the date the time and the time zone
1:15:001 hour, 15 minutesinformation same way updated it we create this field so that we can keep track of when was the last time we
1:15:071 hour, 15 minutes, 7 secondsupdated some field of this row okay and that can have some use cases for example if you have a table in your front end
1:15:161 hour, 15 minutes, 16 secondsand you want to display all the users in the order of when was the last time their name was updated something like
1:15:241 hour, 15 minutes, 24 secondsthis right so in that case you can use this updated it property to sort by and that's all about users table some of the
1:15:331 hour, 15 minutes, 33 secondsother things to notice here is all our tables have this plural form right we have users we have user profiles
1:15:411 hour, 15 minutes, 41 secondsprojects and that is a standard a lot of people also prefer the singular form user user profile project Etc ET it's a
1:15:501 hour, 15 minutes, 50 secondsmatter of what your team has decided and what your company has decided but the industry standard is to mostly stick
1:15:581 hour, 15 minutes, 58 secondswith the plural form second thing all the table names and all the field names will be small case and snake case and by
1:16:081 hour, 16 minutes, 8 secondsthat I mean if it is a single word it will have small case of course as we have users ID email right all small case
1:16:171 hour, 16 minutes, 17 secondsif it has multiple words let's say full name password hash created it update then we'll use snake case if you are coming from other progr programming
1:16:251 hour, 16 minutes, 25 secondslanguages or Etc you might have the instinct to go with uh camel case right you might want to write something like
1:16:321 hour, 16 minutes, 32 secondsfull name with n capital and you want to merge and get rid of the snake case but that is not a good idea because in
1:16:401 hour, 16 minutes, 40 secondspostgress everything is case insensitive by Nature so even if you write camel case postgress will take it as so if you
1:16:491 hour, 16 minutes, 49 secondswrite something like this will name pogress will understand this will name
1:16:561 hour, 16 minutes, 56 secondsunless you write it like this full name with quotes and when you're writing your application code using double Cod again
1:17:041 hour, 17 minutes, 4 secondsand again can be very difficult and make the code very ugly that's the reason we always try to stick with small case we
1:17:121 hour, 17 minutes, 12 secondsmake everything small case and if you have multiple wordss we stick with snake case so that we can avoid using double codes to make postgress understand case
1:17:211 hour, 17 minutes, 21 secondssensitivity okay that's some of the things that you have to remember moving on we have another table called user
1:17:281 hour, 17 minutes, 28 secondsprofiles now if you check the commment it says one to one relationship with users now you might have a question like
1:17:361 hour, 17 minutes, 36 secondswhy are we creating a different table for storing information of the user right why don't we store all this information in the same table and the
1:17:451 hour, 17 minutes, 45 secondsreason for that is you when you're designing a database you have to take into account some of the different different situations that you might
1:17:531 hour, 17 minutes, 53 secondsmodify your data in so if you think about a user the only times you are
1:17:591 hour, 17 minutes, 59 secondsgoing to make changes to a users entry in the users table is when they are
1:18:061 hour, 18 minutes, 6 secondsmodifying their profile and their profile can have lot of other information for the sake of this example we have just limited it to their image
1:18:141 hour, 18 minutes, 14 secondsURL their bio their phone number but user can have other fields also right they can have their social media
1:18:221 hour, 18 minutes, 22 secondsaccounts and they can have their websites and their projects etc etc a lot of different information a user
1:18:301 hour, 18 minutes, 30 secondsprofile can have and because of that we in the future we have to make a lot of migrations to the user table itself and
1:18:391 hour, 18 minutes, 39 secondswe have to constantly modify the users row again and again and we don't
1:18:461 hour, 18 minutes, 46 secondsnecessarily have to do that if we abstract out the users profile information into a different table which
1:18:531 hour, 18 minutes, 53 secondscan scale over time which can get bigger over time and which does not affect the primary users table directly these are
1:19:021 hour, 19 minutes, 2 secondssome of the bu cases that we go with one to one relationship for storing users profile information for storing user
1:19:091 hour, 19 minutes, 9 secondspreference for storing metadata etc etc right this is a common convention that you will see when it comes to modeling
1:19:161 hour, 19 minutes, 16 secondsyour database so we have a table called user profiles inside this we'll store the information of the user for this
1:19:251 hour, 19 minutes, 25 secondswhat we can do is we don't necessarily have to create another ID field because there is a one to one relationship with
1:19:311 hour, 19 minutes, 31 secondsanother table each entry of that table or each row of that table will only have
1:19:381 hour, 19 minutes, 38 secondsone row in this table that's why it's called one to one relationship and because of that we can get rid of this
1:19:461 hour, 19 minutes, 46 secondsID and we can make the user ID which is the foreign key in this table as the
1:19:531 hour, 19 minutes, 53 secondsprimary key so we can write uu ID then instead of not null we can write primary
1:20:001 hour, 20 minuteskey and we can also get rid of this unique thing now this user ID field is both the primary key and the foreign key
1:20:091 hour, 20 minutes, 9 secondsin this table and we have some other fields for storing the image URL the bio the phone number and if you notice we
1:20:161 hour, 20 minutes, 16 secondsare not writing notal here because these can be optional Fields a user can choose not to have a bio they can choose not to
1:20:241 hour, 20 minutes, 24 secondsprovide the phone number or to have a image customized image etc etc right that's the reason we are not writing not
1:20:311 hour, 20 minutes, 31 secondsn in these fields okay moving on we then have another table called projects now the same thing happens here we have a
1:20:401 hour, 20 minutes, 40 secondsprimary key with ID and we are generating a default random ID each time we enter a new project into the database
1:20:481 hour, 20 minutes, 48 secondssame way we have the name of the project which is not null and we have the description of the project which can be null we don't care much of the
1:20:561 hour, 20 minutes, 56 secondsdescription but we have to have the name of the project that's why we are writing not null here same way we have a status
1:21:041 hour, 21 minutes, 4 secondsfield which is using our custom enum type is project status is not null and if you don't provide any value for this
1:21:131 hour, 21 minutes, 13 secondsfield by default it will be in the active State okay usually when we are going with enum types we provide a
1:21:201 hour, 21 minutes, 20 secondsdefault value with one entries of that enum to make easier for us so that we don't have to explicitly push that value
1:21:281 hour, 21 minutes, 28 secondsfrom our application code then we have an owner ID which is a foreign key and we write it like this it is a not n
1:21:361 hour, 21 minutes, 36 secondslevel field and says it references the users table and this is a constraint
1:21:441 hour, 21 minutes, 44 secondsthat on delete restrict and this is what it means this owner ID is the foreign key for stable and it references the
1:21:531 hour, 21 minutes, 53 secondsuser table and usually this is how we write users ID and because the ID field is the primary key in the users table we
1:22:021 hour, 22 minutes, 2 secondscan omit this part and we can only say references users like we are doing here
1:22:081 hour, 22 minutes, 8 secondsand it means owner ID references the ID field in the user table users table okay
1:22:171 hour, 22 minutes, 17 secondsnow the second part we are putting a condition here saying that on delete restrict this is also known as refer
1:22:241 hour, 22 minutes, 24 secondsdifferential Integrity which basically means that we can protect the data across different tables using the
1:22:321 hour, 22 minutes, 32 secondsrelationship between those tables in this case what we are saying if someone deletes this particular user which user
1:22:411 hour, 22 minutes, 41 secondsthe user whose ID is in this table the project table as the owner ID so let's
1:22:471 hour, 22 minutes, 47 secondssay we have a users table and we have projects table in ID field we have
1:22:551 hour, 22 minutes, 55 secondsfor the sake of this example let's say we have ID is one and in projects field we have another entry owner ID in this
1:23:031 hour, 23 minutes, 3 secondsrow owner ID is one so this user has created a project that's why in the projects table we have a row which has a
1:23:131 hour, 23 minutes, 13 secondsfield called owner ID and the value is one when we write on delete restrict what it means is if someone tries to
1:23:211 hour, 23 minutes, 21 secondsdelete this user this user whose ID is one the database system will check whether this user has some corresponding
1:23:301 hour, 23 minutes, 30 secondsrows in projects field since it has what it will do is it will check what is the referential Integrity constraint what is
1:23:381 hour, 23 minutes, 38 secondsthe condition we are mentioning here since we are saying restrict it will fail that operation you cannot delete a
1:23:451 hour, 23 minutes, 45 secondsuser unless you delete the project first that's what it means using referential Integrity we can put some restrictions
1:23:541 hour, 23 minutes, 54 secondson some operations on some tables using the relationship between those tables and inside referential Integrity we have
1:24:031 hour, 24 minutes, 3 secondscouple of constants one is on delete restrict second is on delete Cascade and
1:24:101 hour, 24 minutes, 10 secondswhat on delate Cascade means let's say if we had instead of on delate restrict we had on delate Cascade so when someone
1:24:181 hour, 24 minutes, 18 secondsdeletes a particular user the database system will check if there are entries in the projects table which has owner ID
1:24:261 hour, 24 minutes, 26 secondsas one it will also delete those projects instead of restricting it will Cascade which means it will delete the user and all the associated projects
1:24:341 hour, 24 minutes, 34 secondsfrom the projects table they also have another con condition called set null and set default which basically means if
1:24:421 hour, 24 minutes, 42 secondssomeone deletes a particular user then owner ID in case of set null will be set null but since we are saying not null
1:24:511 hour, 24 minutes, 51 secondshere and if you try to set null then we'll get a database level error and this operation will not go through same way set default will try to set the
1:24:591 hour, 24 minutes, 59 secondsdefault value if some default value is provided while creating the table these are pretty much all the referential Integrity constraints that we use on a
1:25:081 hour, 25 minutes, 8 secondsday-to-day basis to protect our data from going corrupt to protect our data from going inaccurate right so this
1:25:161 hour, 25 minutes, 16 secondsbasically means we cannot delete a user as long as they have some Associated projects in the project table because of
1:25:241 hour, 25 minutes, 24 secondsthis statement on delete restrict and owner ID is a foreign key and similarly we have created it and updated it moving
1:25:301 hour, 25 minutes, 30 secondson we have tasks which another table and in the same way we have a primary key
1:25:371 hour, 25 minutes, 37 secondscalled ID and we have a foreign key here called project ID it is a type uu ID
1:25:441 hour, 25 minutes, 44 secondsbecause the primary key of projects is ID and ID is of Type U ID and since
1:25:511 hour, 25 minutes, 51 secondswe'll be storing the values of ID here this is is also U ID and we are saying not n which means there cannot exist a
1:26:001 hour, 26 minutestask without an Associated project ID that cannot be an orphan task that's what we are saying here it cannot be null then we have the foreign key
1:26:081 hour, 26 minutes, 8 secondsconstraint the referential Integrity thing you're saying it references projects and since we have AED the field
1:26:151 hour, 26 minutes, 15 secondsit will check which is the primary key in Project table since ID is the primary key ID is the forign key here then we have the referential integrity
1:26:241 hour, 26 minutes, 24 secondsconstraint we are saying on delete Cascade now as I've already mentioned on delete Cascade means if we have a
1:26:311 hour, 26 minutes, 31 secondsproject with ID one and if we have a task with id2 and project ID 1 this is a
1:26:391 hour, 26 minutes, 39 secondsprojects row there is a task row and if we delete the projects row with ID one it will check that project one has
1:26:481 hour, 26 minutes, 48 secondsAssociated tasks in the task table so what it will do is since we are redit in on delete Cascade it will delete all the
1:26:571 hour, 26 minutes, 57 secondstasks which are associated with the project ID one because of referential Integrity this is a very useful Concept
1:27:041 hour, 27 minutes, 4 secondsin relational databases then moving on we have the title field is of type text and not null and description which can
1:27:111 hour, 27 minutes, 11 secondsbe null and of type text then we have the priority which is an integer we can only store 1 2 3 4 etc
1:27:201 hour, 27 minutes, 20 secondsetc and it cannot be null by default if we the application does not pass any values we are setting the value one then
1:27:291 hour, 27 minutes, 29 secondsin the end we have a constraint of check in po or any relational systems we have different different constraints one we
1:27:371 hour, 27 minutes, 37 secondshave already seen is unique so for that field in the whole table you can have only one value for a particular field
1:27:461 hour, 27 minutes, 46 secondsand that value will be unique across the whole table then we have not null which enforces the condition that you cannot
1:27:541 hour, 27 minutes, 54 secondsset null in this field similarly we have another constraint these are called constraints or conditions that we are
1:28:021 hour, 28 minutes, 2 secondsputting on a particular field similarly we have check constant which basically
1:28:091 hour, 28 minutes, 9 secondsusing which we can put a particular condition on a field a custom condition and the operation the transaction will
1:28:171 hour, 28 minutes, 17 secondsonly go through as long as this condition is true that's what check means so if we see here you're saying
1:28:261 hour, 28 minutes, 26 secondswhen we are trying to insert the priority field if you do not pass anything set the default as one but if you do pass anything we are checking
1:28:331 hour, 28 minutes, 33 secondsthat the value should be either 1 to five that is the condition that we are putting here the value of priority should be 1 to 5 so that no one can
1:28:421 hour, 28 minutes, 42 secondsinsert some random value like 55 into the priority field we're only considering from value 1 to five moving
1:28:491 hour, 28 minutes, 49 secondson we have a field called status and this is a custom enum type and which we created at the start is of task status
1:28:581 hour, 28 minutes, 58 secondsand it can have pending in progress completed cancelled so the status will have our custom type task status it cannot be null and by default the
1:29:071 hour, 29 minutes, 7 secondsapplication if does not pass anything we are setting the value of pending here then we have a due date which is of type date we not considering time here or
1:29:151 hour, 29 minutes, 15 secondstime zone we're just considering date here then we have assigned to we again have a foreign key condition so assign
1:29:221 hour, 29 minutes, 22 secondsto is a foreign key which references users ID from the users table and the constraint the referential Integrity
1:29:301 hour, 29 minutes, 30 secondsconstraint that we are putting here is if the user of that ID is deleted and that users's ID is present in the
1:29:391 hour, 29 minutes, 39 secondsassigned to field in the task table then for that row we are setting the value of assigned to as null that's what this
1:29:461 hour, 29 minutes, 46 secondsmeans and similarly we have created it and updated it the nice thing about the foreign key constraint is because you
1:29:531 hour, 29 minutes, 53 secondshave written that assigned to or in this case owner ID right since these are foreign keys and by default relational
1:30:021 hour, 30 minutes, 2 secondsdatabases have this constraint called foreign key constraint because of that you cannot enter anything into the
1:30:091 hour, 30 minutes, 9 secondsassigned to field if you try to enter some random string or some random uu ID it can be a valid uu ID but that U ID
1:30:181 hour, 30 minutes, 18 secondshas to be present in the users table as a valid ID if that is not present then your insertion will fail okay that's
1:30:271 hour, 30 minutes, 27 secondswhat we mean by Foreign key constraint if you write references users this make sure that this U ID whatever uid that
1:30:351 hour, 30 minutes, 35 secondsyou are passing for this field this has a corresponding user entry in the users field another thing to notice here is
1:30:421 hour, 30 minutes, 42 secondsthis pattern is called one to many because we are writing project ID here which is a foreign key which references
1:30:501 hour, 30 minutes, 50 secondsthe ID field in the proess table which basically means that if we have a project with id1 that can have multiple
1:30:581 hour, 30 minutes, 58 secondstasks right multiple tasks in the task table which refers to this project using
1:31:051 hour, 31 minutes, 5 secondsthe field project ID in the task table right it can it will be one here and same way it will be one here it will be
1:31:131 hour, 31 minutes, 13 secondsone here it will be one here right one project can have multiple tasks in the task table that's why it's called one to
1:31:201 hour, 31 minutes, 20 secondsmany relationship and this is how we implement it the first kind of relationship which is one to one relationship the way we
1:31:281 hour, 31 minutes, 28 secondsImplement that is we take the primary key of the main table and we create another table and we make the primary
1:31:371 hour, 31 minutes, 37 secondskey of the main table as the primary key of the second table also but instead of writing just ID we write the name of the
1:31:451 hour, 31 minutes, 45 secondstable with ID so because we had the table called users for a one toone relationship with the user profiles
1:31:531 hour, 31 minutes, 53 secondstable what we did we wrote ID and we used the users primary key from this table as a primary key in this table and
1:32:011 hour, 32 minutes, 1 secondinstead of just writing ID we wrote it as user ID is the primary key in this table this is how we implemented one to one relationship and the way we
1:32:101 hour, 32 minutes, 10 secondsImplement one to many relationship is we take the ID field and we create another table but we don't make that as a
1:32:181 hour, 32 minutes, 18 secondsprimary key we keep that as a foreign key only and we refer to that using the ID primary key right that's how we
1:32:271 hour, 32 minutes, 27 secondsImplement one to many relationship in the next one we'll see how we Implement many to many relationship so moving on
1:32:341 hour, 32 minutes, 34 secondsthis is the last table it's called project members the reason we are creating this table is we want to keep
1:32:411 hour, 32 minutes, 41 secondstrack of what are all the projects that a user is part of at the same time we also want to keep keep track of what are
1:32:491 hour, 32 minutes, 49 secondsall the users that are associated with the project so you can look at it both ways and when you have a condition like
1:32:571 hour, 32 minutes, 57 secondsthat when you have a condition when you take the same thing and you can look at it both ways and it makes sense that's
1:33:051 hour, 33 minutes, 5 secondshow we know that it is a many to many relationship because if we have a user that user can be part of multiple
1:33:131 hour, 33 minutes, 13 secondsprojects at the same time right you can be part of multiple projects at the same time same way if we have a project that project can have multiple users at the
1:33:221 hour, 33 minutes, 22 secondssame time right a project can not be limited to a single user same way user cannot be limited to a single project that's why projects and users have many
1:33:311 hour, 33 minutes, 31 secondsto many relationship and we want to keep track of that relationship by creating a different table and usually we call this
1:33:401 hour, 33 minutes, 40 secondstable as linking table and we implement this pattern when we are implementing many to many relationship okay by
1:33:491 hour, 33 minutes, 49 secondscreating a different table for the sake of maintaining the relationship with between two tables that's why it's called a linking table and this is how
1:33:571 hour, 33 minutes, 57 secondswe do it okay we have to make some changes to that instead of creating an ID here what we'll do we'll remove this
1:34:061 hour, 34 minutes, 6 secondswe'll remove this row we'll take foreign keys from both the tables so what we'll do is we have project ID here and we
1:34:151 hour, 34 minutes, 15 secondshave user ID here project ID is a reference to the ID field in the project table and we are seeing on delete Cascade as the referential integrity
1:34:231 hour, 34 minutes, 23 secondsconstraint same way user ID is a foreign key which references the users table and the referential Integrity constraint is
1:34:311 hour, 34 minutes, 31 secondsthe same thing on delete casket which basically means if the project is deleted delete all the entries in the project members table same way if the
1:34:381 hour, 34 minutes, 38 secondsuser is deleted delete on the ENT in the project members table okay and in the end what we'll do instead of writing
1:34:451 hour, 34 minutes, 45 secondsunique we'll write primary key primary key and what this means is this is a composite primary key in the Technic
1:34:531 hour, 34 minutes, 53 secondsterms so it is a combination of two fields which are foreign Keys referencing primary keys of two other
1:35:001 hour, 35 minutestables and we take those two and we create the primary key so if a user is part of a project then that will have
1:35:101 hour, 35 minutes, 10 secondsone entry in projects members table let's say you have users table and you
1:35:161 hour, 35 minutes, 16 secondshave projects table okay and you have users 1 2 3 and projects 1 2 2 three and
1:35:251 hour, 35 minutes, 25 secondswe want to maintain the relationship that let's say through some user Journey user one was added to project and we
1:35:331 hour, 35 minutes, 33 secondswant to maintain this relationship in our projects members table what we can do we take project ID since it's a many
1:35:401 hour, 35 minutes, 40 secondsto many relationship what we do we take the project ID which is two okay this is
1:35:461 hour, 35 minutes, 46 secondsthe project ID and you take the user ID which is one right take the user ID is one and this combined will have one
1:35:561 hour, 35 minutes, 56 secondsentry in the project members relationship because user one being part of project two is a single event right
1:36:051 hour, 36 minutes, 5 secondsthat cannot be duplicated user one cannot be part of project two multiple times same way project 2 cannot have
1:36:121 hour, 36 minutes, 12 secondsuser one multiple times okay that's the reason what we did we took this combination project two and user one we
1:36:211 hour, 36 minutes, 21 secondstook this we said that these two combined will be the primary key for this table because primary key
1:36:291 hour, 36 minutes, 29 secondsimplicitly enforces some constraints constraints like unique and not null so
1:36:361 hour, 36 minutes, 36 secondswhat we are saying this combination can only have one entry in this table which will be a unique entry and that cannot
1:36:441 hour, 36 minutes, 44 secondsbe null and because it is a primary key using this combination we can uniquely identify this Row in this table okay
1:36:521 hour, 36 minutes, 52 secondsthis is the CR of how we Implement many to many relationship in postgress or any relational database using a linking
1:37:001 hour, 37 minutestable which will have a composite primary key of the two tables that we are trying to link the rest of the things remain same we have created it
1:37:091 hour, 37 minutes, 9 secondsand updated that and we have a role field which is again a custom enum so we are saying it is a member role which we
1:37:161 hour, 37 minutes, 16 secondshave created if we go to the top you're saying member role it can be either owner admin or member Okay so
1:37:241 hour, 37 minutes, 24 secondsif a user is part of a project in that project whatever characteristics that user will have or whatever project
1:37:321 hour, 37 minutes, 32 secondscharacteristics for that user it will have all those informations we can store in the project member St and because
1:37:401 hour, 37 minutes, 40 secondsrole is specific to the situation where a user is part of a project that's why we have we have kept the information of
1:37:471 hour, 37 minutes, 47 secondsrole in this table okay and by default we are setting the role member and that that's pretty much all our up migrations
1:37:571 hour, 37 minutes, 57 secondssame way as I mentioned we have to mention our down migrations all the changes that we did we created a couple of types we created a couple of tables
1:38:061 hour, 38 minutes, 6 secondsnow in the down migrations what you have to do we have to revert that so that when we want to roll down to a particular version using these
1:38:131 hour, 38 minutes, 13 secondsstatements our database can do the roll back okay we have to explicitly say that these are the down migrations that the
1:38:211 hour, 38 minutes, 21 secondsdatabase tool the migration tool can use to roll back to a previous version okay
1:38:281 hour, 38 minutes, 28 secondsand we are simply dropping all the tables and after dropping all the tables we are dropping all the types in the reverse order that we created them
1:38:351 hour, 38 minutes, 35 secondsthat's pretty much all the tables okay so let's go ahead and apply these migrations to our database so that we
1:38:431 hour, 38 minutes, 43 secondscan see if it works or not and to apply it dbat has a command you can write DB M and you can write up okay and here
1:38:521 hour, 38 minutes, 52 secondsapplying this migration file and it says applied in this milliseconds and then we go here if we
1:38:591 hour, 38 minutes, 59 secondsdo a refresh and you can see you expand it a little bit these are all the tables that we just created you can go here and
1:39:071 hour, 39 minutes, 7 secondsyou can check the schema it has project ID user ID role C project all the schemas right since we have not inserted
1:39:141 hour, 39 minutes, 14 secondsany databases yet all these entries are empty all these tables are empty and you can also see there is a special table
1:39:221 hour, 39 minutes, 22 secondscalled schema migrations and this one is created by dbit as I've already mentioned all these migrations tools
1:39:311 hour, 39 minutes, 31 secondsthey have to keep track of what is the current state of the database so that they can decide what migrations to apply
1:39:401 hour, 39 minutes, 40 secondsright so after this after our first migration if you create a different file the database tool will check what is the
1:39:471 hour, 39 minutes, 47 secondscurrent version and it will start applying the migrations from that point on instead of duplicating the Mig s and
1:39:551 hour, 39 minutes, 55 secondsbecause if it tries to execute the same statements again it will get an error from postgress that this table already exists you cannot run the same
1:40:021 hour, 40 minutes, 2 secondsstatements again that's the reason the migration tool maintains a table call
1:40:091 hour, 40 minutes, 9 secondsschema migration and in that it has a single field called version and it keeps tag of what is the current version of
1:40:171 hour, 40 minutes, 17 secondsthe migration that we have now that we have our tables ready we want to insert some data into it now in production
Chapter 10: Data seeding
1:40:241 hour, 40 minutes, 24 secondsenvironments when you actually deploy this back end you will have normal user flows right people will come to your
1:40:311 hour, 40 minutes, 31 secondsplatform they'll use the front end to sign up with forms and they'll create projects with different different forms
1:40:371 hour, 40 minutes, 37 secondsyou have this pre defined flows when the data will come into your database but when you're creating your backend when
1:40:461 hour, 40 minutes, 46 secondsyou're modeling your data for a backend engineer when you want to test all those changes then you want to see how the
1:40:541 hour, 40 minutes, 54 secondsuser interactions will look like basically for testing purposes in development environments you want to put some test data into your database so
1:41:031 hour, 41 minutes, 3 secondsthat you have something to test with before you deploy whatever changes that you made in the database for that
1:41:101 hour, 41 minutes, 10 secondspurpose we have a concept called as seeding and seeding basically means you write some script usually you create
1:41:191 hour, 41 minutes, 19 secondsanother migration or you can put it in the same migration also but the best practices say you create different
1:41:261 hour, 41 minutes, 26 secondsmigration file for seeding data seing test data test data into your database and it's called sitting basically seting
1:41:341 hour, 41 minutes, 34 secondsmeans putting some test data into your database for testing purposes in development environments so let's create another migration file with the command
1:41:441 hour, 41 minutes, 44 secondsdbate new seat data SE data and when you press enter it creates another file
1:41:511 hour, 41 minutes, 51 secondscalled the time stamp stamp and the seat data because this time stamp is greater than the previous one these will be sequentially arranged and now this is
1:42:001 hour, 42 minutesend empty what I'll do is I'll again paste some SQL statements to save some time then we can go through what's
1:42:071 hour, 42 minutes, 7 secondshappening there how we are inserting the data for seeding purposes these are all the SQL queries using which we are
1:42:151 hour, 42 minutes, 15 secondsputting some test data into our database into our tables so there is nothing special here basic SQL queries if you
1:42:221 hour, 42 minutes, 22 secondshave already explored the basics of SQL the basics of postgress they'll you understand it if you not then please do it it'll make understanding this video
1:42:301 hour, 42 minutes, 30 secondsmuch easier so what we doing we are using a CT also called as common table expression to make it more readable so
1:42:371 hour, 42 minutes, 37 secondswe are creating an intermediate table called inserted users and in that we are inserting some test data into the users
1:42:461 hour, 42 minutes, 46 secondstable taking some sample emails some names some password hashes and we're inserting it and we returning two fields
1:42:541 hour, 42 minutes, 54 secondsfor this SQL query execution the IDS and the emails of the inserted users and we are taking that and this is an
1:43:021 hour, 43 minutes, 2 secondsintermediate tib called inserted profiles what we are doing here is we're taking the inserted users table and
1:43:111 hour, 43 minutes, 11 secondsusing this from inserted users we are doing select select the ID of the user
1:43:181 hour, 43 minutes, 18 secondsand we putting the image since the Avatar URL you have mentioned here we are putting some static image URL and
1:43:261 hour, 43 minutes, 26 secondsfor the bio we are doing a case wi so if email is something like this then put this bio if email is something like this
1:43:331 hour, 43 minutes, 33 secondsthen put this bio for this put this bio otherwise put some logic to put different different bios for different
1:43:411 hour, 43 minutes, 41 secondsdifferent users then for the phone field we are just inserting some random phone
1:43:471 hour, 43 minutes, 47 secondsnumber then moving on same way we are inserting some project
1:43:531 hour, 43 minutes, 53 secondsand etc etc using SQL queries just normal CD so let's go ahead and apply
1:44:011 hour, 44 minutes, 1 secondthese migrations on our database so that we have some data to test with for applying the migrations we can do dmate
1:44:081 hour, 44 minutes, 8 secondsup and we do it it applies seeds all the data into our database and we can go to
1:44:151 hour, 44 minutes, 15 secondsour tool and we can open any table so as you can see projects has some entries you can
1:44:231 hour, 44 minutes, 23 secondsclick on a row projects project members users all the tables have some some entries and you can check the entries of
1:44:311 hour, 44 minutes, 31 secondsthe table for users we have this ID this email this full name password hash for the second user we have these entries
1:44:401 hour, 44 minutes, 40 secondswhen you go to user profiles we have this user ID after URL bio for the second user this is the BIOS third user
1:44:481 hour, 44 minutes, 48 secondsthis is the bio etc etc like same way we also have projects right so our CD is successful and we have some data so that
1:44:571 hour, 44 minutes, 57 secondswe can start testing now now let's say we have created the tables we have done
Chapter 11: Querying data
1:45:041 hour, 45 minutes, 4 secondssome seeding and now we want to build some apis for the first API that you want to build is you want to fetch the
1:45:131 hour, 45 minutes, 13 secondslist of all users and you want to send it to the front end for that we can write a simple query and do select from
1:45:201 hour, 45 minutes, 20 secondsusers and we can execute this and we'll get all the entries right the all the users that exist in the users table now
1:45:291 hour, 45 minutes, 29 secondswhat you want to do is for each user we also want to send the profile information which is on a different
1:45:361 hour, 45 minutes, 36 secondstable right we have the user profiles table so for each user we want to fetch the profile information from the user
1:45:441 hour, 45 minutes, 44 secondsprofiles table and you want to embed that into the user row and you want to send it to the front end in a single API
1:45:521 hour, 45 minutes, 52 secondscall we use we don't want the user to make a different call for fetching the profile information that's why we are embedding the profile information before
1:46:011 hour, 46 minutes, 1 secondwe send it so let's write the query for that usually when we write SQL queries always start from from section right
1:46:081 hour, 46 minutes, 8 secondsinstead of the select section so that you know exactly where you are drawing your data from so we write from
1:46:161 hour, 46 minutes, 16 secondsusers you and this is called an Alas and assigning an alas usually a one letter
1:46:241 hour, 46 minutes, 24 secondsor two letter alas to a particular table name inside an SQL query makes it more convenient to refer to that table again
1:46:321 hour, 46 minutes, 32 secondsand again in that query right that's why we use Al SS now from users table we want the information of the user next
1:46:401 hour, 46 minutes, 40 secondsthing what we want is we want user's profile information which is in a different table okay and it is in the
1:46:491 hour, 46 minutes, 49 secondsuser profiles table now the thing that connects these two tables as you already know is the foreign key so each user
1:46:581 hour, 46 minutes, 58 secondsprofile entry each row in the user profiles table has a field called user ID which is a foreign key which refers
1:47:071 hour, 47 minutes, 7 secondsto the primary key of the user table so what we can do we can use the join operation to join the users table with
1:47:151 hour, 47 minutes, 15 secondsthe user profiles table on a condition which is the user ID should be the same okay and to write that we can say left
1:47:231 hour, 47 minutes, 23 secondsjoin and the reason we are using left join is because for some reason if the user profile in the user profiles table
1:47:321 hour, 47 minutes, 32 secondsthere is not an entry for a particular user okay it is possible in our in our backend system it is possible that the
1:47:401 hour, 47 minutes, 40 secondsuser has never edited their user profile that's why we have never created an entry for them in the user profiles table so in these situations if we go
1:47:501 hour, 47 minutes, 50 secondswith inner join we will get an mty result because what inner join does each condition for a particular condition
1:47:571 hour, 47 minutes, 57 secondsthere should be an entry for both the tables okay since in this case we want the user information in any case right
1:48:061 hour, 48 minutes, 6 secondsin any case does not matter whether they have the profile information in the user profiles table or not but we want the
1:48:121 hour, 48 minutes, 12 secondsuser information anyway that's the reason we are going with left joint so that even if there isn't an entry in the
1:48:191 hour, 48 minutes, 19 secondsuser profiles table we'll still get the value of the users information from the users table okay that's the logic behind
1:48:271 hour, 48 minutes, 27 secondsgoing with left joint and most of the times we'll be using inner joints and left joints then we are writing SQ
1:48:341 hour, 48 minutes, 34 secondsqueries those are the mostly used joints you want to join with the user profiles table and we'll name it alas up and the
1:48:431 hour, 48 minutes, 43 secondscondition for the joining is on the join condition is u. ID the ID field in the
1:48:501 hour, 48 minutes, 50 secondsusers table should be the same as the user ID field in the user profile table this is the condition okay this is the
1:48:591 hour, 48 minutes, 59 secondscondition on which we are joining both these tables now we know where we are drawing our data from okay we have joined two tables we have an join table
1:49:081 hour, 49 minutes, 8 secondsand now what we can do we can select in the select phase we'll see what are the data that we want to fetch now that we
1:49:161 hour, 49 minutes, 16 secondsknow where we are drawing our data from we'll see what data we are drawing from what we'll do we want to fetch
1:49:231 hour, 49 minutes, 23 secondseverything from the user R so we'll say U do star comma we want to add another
1:49:301 hour, 49 minutes, 30 secondsfield in each row called profile okay so for that field what you want you want
1:49:381 hour, 49 minutes, 38 secondsthe corresponding Row from the user profiles table and you want to convert it into a Json and we want to embed it
1:49:471 hour, 49 minutes, 47 secondsinto a field in the user row called as profile okay for that what we can do we
1:49:541 hour, 49 minutes, 54 secondswrite 2 Json B which basically converts a particular row into a Json it is a
1:50:011 hour, 50 minutes, 1 secondinbu function provided by pogress and we can use that to convert it and we can write take up. STAR which means take the
1:50:101 hour, 50 minutes, 10 secondscorresponding Row from the user profiles table convert it into a Json and name it as profile before returning okay we have
1:50:181 hour, 50 minutes, 18 secondsour query now now let's try running it okay and when we run it let's see what
1:50:251 hour, 50 minutes, 25 secondsthe data looks like and this is what the data looks like we have all the fields from the users table we have ID email
1:50:321 hour, 50 minutes, 32 secondsfull name password hash created at updated that and we have an extra field called profile which is a Json and that
1:50:401 hour, 50 minutes, 40 secondshas all the information from the user profiles table okay now using this query in a single API we can send the users
1:50:491 hour, 50 minutes, 49 secondsdata and the user profile data from a single database call okay using joints another thing to notice here is whatever
1:50:561 hour, 50 minutes, 56 secondsdata whenever we run a particular query in any relational data the data that we get returned is in a random format they
1:51:051 hour, 51 minutes, 5 secondsdon't follow any particular format so because of that whenever we run a select query whenever we are returning a list
1:51:141 hour, 51 minutes, 14 secondsof data points into our front end we have to sort it by default using some column and usually what we do we sort it
1:51:221 hour, 51 minutes, 22 secondsby the created it column because we want to return the data in the reverse order of when they were created so that the user
1:51:301 hour, 51 minutes, 30 secondscan see all the latest users so for that what you can write order by U do created at you want to take the created at field
1:51:391 hour, 51 minutes, 39 secondsfrom the users table and we want to sort by that and we want to sort by descending because we want the latest
1:51:451 hour, 51 minutes, 45 secondsentries and when you do that and run it we get all the users in the reverse order of how or when they were created
1:51:551 hour, 51 minutes, 55 secondsokay and this is what the query for an API of get all users looks like so if we
1:52:031 hour, 52 minutes, 3 secondshave an AP something like this slv1 SL users if we have an endpoint
1:52:111 hour, 52 minutes, 11 secondswhich is a get endpoint our backend can use a query like this a database query like this to return all the data to the
1:52:191 hour, 52 minutes, 19 secondsuser of course there will be other processing that will happen this the serialization Der serialization depending on what language that you are using if you're using something like
1:52:271 hour, 52 minutes, 27 secondsJavaScript or typescript or nodejs then the serialization overhead is not that much but if you're using something like go then it has to deserialize into its
1:52:361 hour, 52 minutes, 36 secondsown struct then that struct will be sent by serializing into a Json format before
1:52:431 hour, 52 minutes, 43 secondsit gets sent over the Internet to our front end right this is what a typical get all users endpoint looks like now
1:52:511 hour, 52 minutes, 51 secondslet's see another end point which is something like slv1 SL users SL a
1:52:581 hour, 52 minutes, 58 secondsparticular user ID okay so we'll write it as user ID we'll get it as a dynamic parameter in our API and we can pass
1:53:071 hour, 53 minutes, 7 secondsthat user ID to our database query as a parameterized query we'll see what parameterized query means but if you don't understand this part please was
1:53:161 hour, 53 minutes, 16 secondsthe previous video where we have done a deep dive on API designing and what are Dynamic parameters how we design these
1:53:231 hour, 53 minutes, 23 secondsAPI end points etc etc so let's jump on what this query will look like catching the information the profile information
1:53:311 hour, 53 minutes, 31 secondsand the user information of a particular user given a user ID from our Dynamic parameter before we get into that let
1:53:411 hour, 53 minutes, 41 secondsunderstand what is a parameterized queries parameterized
1:53:471 hour, 53 minutes, 47 secondsquery is basically a safety mechanism provided by databases which basically means before running a query you can
1:53:571 hour, 53 minutes, 57 secondsprovide a particular slot can provide a particular slot and you tell the database that this is your query and at
1:54:071 hour, 54 minutes, 7 secondsthis position there is an empty slot but before I execute this query I will provide the information in this slot now
1:54:161 hour, 54 minutes, 16 secondsthe catch is whatever information I provide here it will be a string you can
1:54:221 hour, 54 minutes, 22 secondscannot pass it you cannot pass it to render it as a database action call
1:54:301 hour, 54 minutes, 30 secondsright it will just be a string so if someone passes something very dangerous
1:54:361 hour, 54 minutes, 36 secondslike so we have a query and inside the slot if you pass like let's say delete from users a query which deletes
1:54:441 hour, 54 minutes, 44 secondseverything deletes all the users in the database that will not be considered as a SQL query because the way
1:54:521 hour, 54 minutes, 52 secondsparameterized query works is whatever you pass in this slot they are considered as a string okay they are
1:54:591 hour, 54 minutes, 59 secondsescaped in the technical term and it is a safety mechanism to avoid situations avoid vulnerabilities like SQL injection
1:55:081 hour, 55 minutes, 8 secondswhere if you are constructing your query instead of using parameters you are constructing by concatenating Different
1:55:161 hour, 55 minutes, 16 secondsDifferent Strings you constructing your SQL query instead of using parameters then you can be a victim to SQL
1:55:241 hour, 55 minutes, 24 secondsinjection okay so this is a very important concept you can do your own research to understand how SQ injection
1:55:311 hour, 55 minutes, 31 secondsWorks etc etc but to simplify everything whenever you have a dynamic value in this case we want to fetch the
1:55:391 hour, 55 minutes, 39 secondsinformation of a single user using the ID of that user so the ID of the user is the dynamic value here so what we want
1:55:471 hour, 55 minutes, 47 secondsto do we want to keep a particular slot in our query and we tell the database that when we run this query we are going
1:55:551 hour, 55 minutes, 55 secondsto provide the ID of the user but for now it is just an empty slot and when we provide the ID it will it should just be
1:56:021 hour, 56 minutes, 2 secondsconsidered as an user's ID just a simple string nothing else no more power should be given to this particular string okay
1:56:111 hour, 56 minutes, 11 secondsthat's the use of parameterized query it makes your query more secure to execute and most of the times whatever database
1:56:191 hour, 56 minutes, 19 secondsdriver whatever library that you are using whether in nodejs or go rust python whatever it is your database
1:56:271 hour, 56 minutes, 27 secondsdriver your OM they have capabilities to handle all these slots with parameters and etc etc since we are not getting
1:56:361 hour, 56 minutes, 36 secondsinto code or any specific programming language here we'll be looking at how parameters work in the SQL editor itself
1:56:451 hour, 56 minutes, 45 secondsfortunately the this table plus the software that we are using to write our
1:56:511 hour, 56 minutes, 51 secondsqueries and to see our results etc etc they are providing an interface to provide parameters to our query so we
1:56:581 hour, 56 minutes, 58 secondscan see how it works but in real world when you're actually building backend you'll handle parameters using your
1:57:061 hour, 57 minutes, 6 secondslibrary using your driver whatever driver that you are using okay with that let's write our query to get the
1:57:131 hour, 57 minutes, 13 secondsinformation of a single user for that we don't really need to change much we still want all the information of the user from the users table we still want
1:57:211 hour, 57 minutes, 21 secondsall the information of the user from the profiles table using this Json conversion the only thing that will change is we want to filter by users's
1:57:291 hour, 57 minutes, 29 secondsID when a single users information now for that we want to add a where clause and write where users ID u. ID is equals
1:57:391 hour, 57 minutes, 39 secondsto a parameter so this is where we are assigning a slot an empty slot we are telling that this is the name of the
1:57:461 hour, 57 minutes, 46 secondsvariable is called user ID and this is the whole query and we are saying that this is the query and this is an empty
1:57:541 hour, 57 minutes, 54 secondsslot and when we run this query we'll provide you the value of this slot so that you can do your comparison and show
1:58:011 hour, 58 minutes, 1 secondus the results so let's run this and we are shown this dialogue so that we can
1:58:091 hour, 58 minutes, 9 secondspass the actual value of the user ID but as I said in your actual backend environment you'll be handling this in
1:58:171 hour, 58 minutes, 17 secondscode in your particular driver or Library so for this let's let wrap this we have to wrap it in single codes right
1:58:271 hour, 58 minutes, 27 secondsall the strings in SQL have to be wrapped in single code to be interpreted
1:58:341 hour, 58 minutes, 34 secondsas strings that's why we are wrapping it in string and we are pasting The UU ID of the user okay this is the U ID I have
1:58:421 hour, 58 minutes, 42 secondspasted it here and then let's run this and when we run this we get the information of a single user and you can
1:58:501 hour, 58 minutes, 50 secondscheck this is the user ID we still getting all the information from the users table and we're still getting all the information from the profile table
1:58:581 hour, 58 minutes, 58 secondsbut in this case we are only getting the information of a single user using our
1:59:051 hour, 59 minutes, 5 secondsparameters with the same query so this if you remember was for the endpoint V1
1:59:121 hour, 59 minutes, 12 secondsSL users SL colon user ID so ideally
1:59:201 hour, 59 minutes, 20 secondswhile routing when the front makes the API call with the appropriate U ID value this will be routed to your particular
1:59:281 hour, 59 minutes, 28 secondsHandler the Handler will pass it to your service the service will pass it to a repository and it will pass the user ID the actual U ID you'll take the U ID and
1:59:361 hour, 59 minutes, 36 secondsyou pass it in the appropriate parameter using the slot thing that I mentioned and after you get this result you'll get
1:59:451 hour, 59 minutes, 45 secondsthe result like this and this will get serialized and transferred over to the friend end in Json format going back to
1:59:521 hour, 59 minutes, 52 secondsthe get all users API the get all users query what if we want to provide some Dynamic filters or some Dynamic sorts
2:00:012 hours, 1 secondusually in apis like these where we fetch an array of entities like get all
2:00:082 hours, 8 secondsusers get all projects get all task in the same API we also have to support some kind of dynamic sorting or some
2:00:152 hours, 15 secondskind of dynamic filtering or both at the same time now the problem is without you using these queries without constructing
2:00:242 hours, 24 secondsthese queries in a proper orm or using a programming language constructing the SQL query
2:00:322 hours, 32 secondsourselves showing that part of the mechanism in a SQL editor is a little difficult but we can imagine how the
2:00:412 hours, 41 secondsquery might get constructed in an actual programming language when we are actually writing our backend code and we
2:00:492 hours, 49 secondscan focus on just the SQL query part without focusing too much on how we are going to construct the query so if you
2:00:562 hours, 56 secondswant to go back to the earlier query which was get all users so when we remove the Weare clause and when we run
2:01:052 hours, 1 minute, 5 secondsthis we're getting all the list of all the users just as we had before now we want to add some Dynamic sorts and some
2:01:132 hours, 1 minute, 13 secondsDynamic filters now let's see what all fields we have in the users table we have ID email full name password hash
2:01:212 hours, 1 minute, 21 secondslet's say we want to add a filter condition and we want to filter by the name and our condition will be we will
2:01:292 hours, 1 minute, 29 secondspass a first letter of the name and we want to return all those users who have
2:01:362 hours, 1 minute, 36 secondsthe first letter add that particular letter whatever the front end is passing that is going to be our filter condition
2:01:442 hours, 1 minute, 44 secondsand for sort we want to take the sort order from the user and we want to take this field by which the user wants to
2:01:522 hours, 1 minute, 52 secondssort the result okay and as I said it's a little difficult showing how the quer is going to be constructed because what
2:02:002 hours, 2 minuteshappens in an actual backend is let's say this is our query this is our query payload and it's say p generated query
2:02:082 hours, 2 minutes, 8 secondsright so user can send these all query parameters they can send a page query parameter if they don't send it by
2:02:162 hours, 2 minutes, 16 secondsdefault we are going to set pages one same way they are going to send a limit parameter if they don't send it we set
2:02:252 hours, 2 minutes, 25 secondsit as something like 10 or 20 whatever makes sense in your use case then we
2:02:312 hours, 2 minutes, 31 secondscome to the filtering part so as I said for the filter we want to filter by the
2:02:382 hours, 2 minutes, 38 secondsfirst letter of the name so let's say we take a query parameter called letter and
2:02:462 hours, 2 minutes, 46 secondsif they don't pass it then in this case we don't set any default if they don't pass it then we set it as null or in an
2:02:552 hours, 2 minutes, 55 secondsactual backend system we don't include this in our query itself okay when they constructing our query dynamically we
2:03:022 hours, 3 minutes, 2 secondscheck that if the user has passed this query parameter or not if they have pass we include it in the we Clause if they
2:03:102 hours, 3 minutes, 10 secondshave not then we don't include it at all okay that's how we do it in an actual backing system same way we check the
2:03:202 hours, 3 minutes, 20 secondssort conditions now the first thing is we want to check let's say sort by you check if this query parameter is present
2:03:292 hours, 3 minutes, 29 secondsor not if this is present then we consider that as a sorting parameter usually we don't allow the user to pass
2:03:362 hours, 3 minutes, 36 secondsany field as sort parameters uh we give them some options that you can either
2:03:432 hours, 3 minutes, 43 secondspass let's say full name or by email or by created ad okay we give them some
2:03:522 hours, 3 minutes, 52 secondsoptions some fields from the table that we allow user to pass and depending on that we give them the result and the
2:04:012 hours, 4 minutes, 1 secondlast thing that we allow them is sort order what is the order that you want your results in whether it is ascending
2:04:082 hours, 4 minutes, 8 secondsorder or descending order now for these two Fields what we do we check if the user has passed a sord by parameter then
2:04:172 hours, 4 minutes, 17 secondswe need consider that for the Sorting mechanism if they have not by default we take creat at as the default sorting
2:04:252 hours, 4 minutes, 25 secondsparameter same way we check if they have passed sort order or not if they have we consider whether it is ascending or
2:04:322 hours, 4 minutes, 32 secondsdescending if they have not by default we take descending so if the user has not passed any of this what do we end up
2:04:402 hours, 4 minutes, 40 secondswith we end up with these query parameters by default we set the pages one limit as 10 sld by created at and
2:04:512 hours, 4 minutes, 51 secondsorder by descending right by default we anyway give them results as per this but we also give them the option to
2:04:592 hours, 4 minutes, 59 secondscustomize how they want the results right now with that let's see how we can construct the query we have our filter
2:05:072 hours, 5 minutes, 7 secondswhich we are considering as the first letter of the name we have our sort and we allow them to sort by email or full
2:05:142 hours, 5 minutes, 14 secondsname or create at and we also uh want to pigate this since it is a list of all
2:05:222 hours, 5 minutes, 22 secondsusers whenever we are creating list apis we should most of the time try to pigate it unless we have a particular reason we
2:05:312 hours, 5 minutes, 31 secondshave a particular user interface where we don't want to Pigeon it but most of the time we should pigeon it okay now
2:05:392 hours, 5 minutes, 39 secondsgoing back to our query we have this normal query now what we want to do we want to add some more capabilities to
2:05:472 hours, 5 minutes, 47 secondsthis so the first thing is we want to add the filter condition you want to give users the ability to filter by the
2:05:562 hours, 5 minutes, 56 secondsfirst letter of the name of the user so what we can do we say where U do full
2:06:032 hours, 6 minutes, 3 secondsname I like I like means the SQL operator like but it is case insensitive
2:06:102 hours, 6 minutes, 10 secondsso it does not matter is upper case or lower case it will still try to match the pattern okay I like and inside this
2:06:192 hours, 6 minutes, 19 secondswhat we do we pass a parameterized query and the parameterized query will be say letter okay then we concatenate with
2:06:282 hours, 6 minutes, 28 secondslet's say the percentage sign let's run this query and let's provide the letter
2:06:362 hours, 6 minutes, 36 secondsG and let's run this and we are getting two results because these two users have the first letter of the name starting
2:06:452 hours, 6 minutes, 45 secondswith J that's why we're getting these two results now let's try to run this with another letter let's say x for this
2:06:532 hours, 6 minutes, 53 secondswe don't get any results because we don't have any users who have names starting with x same way if we try to
2:07:002 hours, 7 minutesrun it with something like a we get the user Alice Brown right so the filter
2:07:062 hours, 7 minutes, 6 secondspart is working as expected and for those uh who are not familiar with the basics of SQL what this we are doing is
2:07:152 hours, 7 minutes, 15 secondswe are taking the parameterized query whatever is coming from the front end and we are concat erating that with this
2:07:232 hours, 7 minutes, 23 secondssymbol this percentage symbol what this means is take the letter whatever the first letter is so if we pass J this is
2:07:312 hours, 7 minutes, 31 secondswhat happens J and the percentage symbol and this goes to the I like pattern
2:07:392 hours, 7 minutes, 39 secondsmatching so what we're saying give us all the names which is starting with the letter j but we don't care whatever
2:07:472 hours, 7 minutes, 47 secondscomes after that okay that's the reason we are getting all the users who have the first letter with J okay now we have
2:07:542 hours, 7 minutes, 54 secondsour filter condition implemented let's go ahead and Implement our sort conditions so as you can see we are
2:08:022 hours, 8 minutes, 2 secondsadding the default sort condition created at descending here now what we want to do we want to make it Dynamic so
2:08:112 hours, 8 minutes, 11 secondswe want to say order by this is a parameterized query we want to say Do by and as order we also want to make it a
2:08:202 hours, 8 minutes, 20 secondsparameter they're saying sort order okay we have our sort conditions let's check this and we have three parameters to
2:08:272 hours, 8 minutes, 27 secondsfill now so let's provide it as J and for the sort by in the back end we have
2:08:332 hours, 8 minutes, 33 secondsto construct this parameter in a way that it matches the existing query since we are using Al SS in our existing query
2:08:412 hours, 8 minutes, 41 secondswe have to provide the sort condition in the same way what we want to do we want to sort by the emails of the user so so
2:08:512 hours, 8 minutes, 51 secondsthe parameter we should pass is U do email right because we have to match the alas that is existing in this query same
2:09:002 hours, 9 minutesway sort order we want to say descending and let's run this and we are getting
2:09:062 hours, 9 minutes, 6 secondstwo results John do and Jan Smith and this is how it is sorted John comes
2:09:132 hours, 9 minutes, 13 secondsfirst then comes Jan so let's try to run this again but this time make it ascending now Jane comes first and John
2:09:212 hours, 9 minutes, 21 secondsgum second so our sort conditions are also working as expected now the last thing we also want to pigate this query
2:09:312 hours, 9 minutes, 31 secondssince it is a list of all users we want to pigate this query now in the end we can write the user is trying to fetch
2:09:382 hours, 9 minutes, 38 secondspage one we have page and limit for the concept of page if you want to fetch the first page in the query we have to add
2:09:472 hours, 9 minutes, 47 secondssomething like offset it and we want to take also a parameter for here so we write page page range you want page now
2:09:552 hours, 9 minutes, 55 secondsthe second thing is we also want to take the limit and for the limit we also take a limit parameter and now let's run this
2:10:042 hours, 10 minutes, 4 secondswe have two more parameters for now we want page as zero now in the actual back
2:10:102 hours, 10 minutes, 10 secondsend the user will pass pages from one to whatever the maximum amount and we are
2:10:182 hours, 10 minutes, 18 secondssetting also the page number is one but since we we are talking about the actual database query here we have to pass the
2:10:252 hours, 10 minutes, 25 secondsfirst page as zero right the offset starts from zero that's how we want to differentiate between the actual database query and whatever is set for
2:10:342 hours, 10 minutes, 34 secondsthe experience of the user the we want to start from the offset zero then the limit is one since we are only getting two results for this query we want to
2:10:432 hours, 10 minutes, 43 secondscheck if the pation is working as expected or not that's why we are setting the limit is one and when we are run this we getting Jan myth as the
2:10:512 hours, 10 minutes, 51 secondsfirst result and when we try to run this again but this time we wanton page the second page in the backend concept it is
2:10:592 hours, 10 minutes, 59 secondsthe page two and in the database concept it is offset one and when we run this we getting job okay so the page ination
2:11:062 hours, 11 minutes, 6 secondsconcept is also working and as I mentioned these things will change a fair amount when you are actually
2:11:152 hours, 11 minutes, 15 secondswriting the EXL query in your back end because you have to construct all these queries dynamically you using your programming language but to understand
2:11:242 hours, 11 minutes, 24 secondswhat happens at the database level this example is pretty much enough so far we have seen what the database query looks
2:11:322 hours, 11 minutes, 32 secondslike for this API get all users and this API get a single user now let's proceed
2:11:392 hours, 11 minutes, 39 secondsto creating a user which is post / aa/ users let's see what the query for this
2:11:462 hours, 11 minutes, 46 secondswill look like now if you're already familiar with SQL basics this is a simple insert operation what we want to
2:11:542 hours, 11 minutes, 54 secondsdo is want to do an insert call insert into users you want to insert into users
2:12:022 hours, 12 minutes, 2 secondstable and what are the columns that we are passing we are passing email and full name and the password hash which
2:12:102 hours, 12 minutes, 10 secondswe'll create in our backend code but for the sake of this example we are just passing the password hash second we want to pass the actual values and let's use
2:12:202 hours, 12 minutes, 20 secondsparameterized queries here for email then for name and then for
2:12:282 hours, 12 minutes, 28 secondspassword and this this camel case password hash and in the end we want to
2:12:352 hours, 12 minutes, 35 secondsreturn what all users that were created using this query for that we can do
2:12:422 hours, 12 minutes, 42 secondsreturning Stu so return all the users all the rows that were created using this query so let's try to run this we
2:12:492 hours, 12 minutes, 49 secondshave to pass all the parameters and in single codes since these are all strings right so for email we can do something
2:12:562 hours, 12 minutes, 56 secondslike test at gmail.com and for the full name we can
2:13:042 hours, 13 minutes, 4 secondsdo test test and for the password any random stream right for the sake of this
2:13:112 hours, 13 minutes, 11 secondsexample then let's run this and we run it we are getting a single row as a result because we are doing returning
2:13:192 hours, 13 minutes, 19 secondsstar and we just created one user we are getting a single user entry a new user was created and we're getting all the
2:13:262 hours, 13 minutes, 26 secondsinformation for that user and when we go to the users table we can see that a new user with test at gmail.com is created
2:13:332 hours, 13 minutes, 33 secondsand is in the table okay okay and this is corresponding to the post / API SL
2:13:422 hours, 13 minutes, 42 secondsusers API since we are creating a user so we did a insert operation and created a user and return the response in this
2:13:502 hours, 13 minutes, 50 secondsAPI next now let's get to update a user now going back let's go to our query
2:13:582 hours, 13 minutes, 58 secondseditor minimize this now as I mentioned before in our actual backend code we will be constructing these SQL queries
2:14:072 hours, 14 minutes, 7 secondsdynamically depending on what are the parameters that is passed from the user
2:14:142 hours, 14 minutes, 14 secondsokay so for the for the update API what the API usually looks like is it is a patch API
2:14:212 hours, 14 minutes, 21 secondsand we are giving the user to update certain properties of their profile okay we are trying to update the user
2:14:302 hours, 14 minutes, 30 secondsprofiles table and we are giving the user a form some kind of form in the UI to update their profile so they can
2:14:382 hours, 14 minutes, 38 secondsupdate their bio they can update their phone number or they can update their image URL in the field Avatar URL for
2:14:452 hours, 14 minutes, 45 secondsthis we want to make the payload partial and by that I mean they can pass either all the three fields or they can pass a
2:14:542 hours, 14 minutes, 54 secondssingle field but depending on what are the fields they are passing we only have to update that field for all the other
2:15:012 hours, 15 minutes, 1 secondfields we don't touch that okay so in the programming language depending on what you're using we check what are the
2:15:102 hours, 15 minutes, 10 secondsfields that the user has passed and from a set of allowed Fields so let's say we check if bio is present then take the
2:15:182 hours, 15 minutes, 18 secondslatest entry what the user has passed the latest value of bio and update that in the database same way we check if the
2:15:242 hours, 15 minutes, 24 secondsphone number is passed update it but Avatar URL is not passed then don't touch it keep it the same okay so with
2:15:342 hours, 15 minutes, 34 secondsthat understanding going back to our SQL query editor what query we can write is after going through our backend code we have seen that the user has only passed
2:15:432 hours, 15 minutes, 43 secondsbio and phone number so this is what the query is going to look like after
2:15:492 hours, 15 minutes, 49 secondsgetting constructed okay we say update user profiles then set bio equals to this is
2:15:582 hours, 15 minutes, 58 secondsgoing to a parameterized query bio equals to bio comma they have also passed phone number
2:16:062 hours, 16 minutes, 6 secondsand phone equals to phone we're going to pass these values in our parameterized queries and we also have to pass for
2:16:152 hours, 16 minutes, 15 secondswhich user we want to update uh usually we'll take this as a dynamic parameter from the URL as as you can see here
2:16:222 hours, 16 minutes, 22 secondswe're taking the ID of the user from the URL so that's what we will pass in our database right and we want to update the
2:16:302 hours, 16 minutes, 30 secondsinformation the profile information of a single user right so we have to pass that in our parameterized query for that
2:16:392 hours, 16 minutes, 39 secondswe can write where user ID which is a field in the user profiles table equals to a parameter called user ID and in the
2:16:482 hours, 16 minutes, 48 secondsend we are saying whatever row that you have updated return the latest value of that row and then let's run this and for
2:16:552 hours, 16 minutes, 55 secondsBio we are seeing updated bio for phone number we passing a new phone number and we run this and when you check it you
2:17:032 hours, 17 minutes, 3 secondscan see the bio is updated and the phone number is also updated this particular user and that's how an update user API
2:17:092 hours, 17 minutes, 9 secondswill look like now I want to show something else if you notice here we
Chapter 12: Advanced database features
2:17:162 hours, 17 minutes, 16 secondshave a field called updated at and the purpose of keeping this field in a table
2:17:232 hours, 17 minutes, 23 secondsis every time a particular row is updated we also have to update this field corresponding to that row to the
2:17:312 hours, 17 minutes, 31 secondscurrent time stamp the time stamp when the row was updated and if we check the field this is same as the created it
2:17:392 hours, 17 minutes, 39 secondsthis is the same as when the user was first created it is not updated since we just updated the value uh right now this
2:17:492 hours, 17 minutes, 49 secondsshould have the current time stamp which it is not now usually there are two ways of achieving this first is the manual
2:17:562 hours, 17 minutes, 56 secondsway every time you are doing an update operation you can explicitly set the value of updated column to the current
2:18:052 hours, 18 minutes, 5 secondstime Stam using your application code you can pass another parameterized query and you can say updated at equals to
2:18:122 hours, 18 minutes, 12 secondsupdated at okay you can do that or you can use another feature of databases
2:18:192 hours, 18 minutes, 19 secondscalled trigger and what triggers do is you can set a particular condition and when that
2:18:272 hours, 18 minutes, 27 secondscondition is met you can perform some action that's the whole idea of using triggers at database levels so what we
2:18:352 hours, 18 minutes, 35 secondsare trying to do here is we will set up a workflow using which what will say is
2:18:422 hours, 18 minutes, 42 secondsevery time we are updating a particular Row in any table we want to set the updated at field of that row to the
2:18:522 hours, 18 minutes, 52 secondslatest time stamp using triggers okay we want to make that change so that we don't have to manually change the
2:18:592 hours, 18 minutes, 59 secondsupdated at field every time we update the information of a particular user okay for that we have to write another
2:19:062 hours, 19 minutes, 6 secondsmigration that is one change that we want to make the second thing that you should know about which is very
2:19:142 hours, 19 minutes, 14 secondsimportant concept is indexes or indices what is database indexes is right this
2:19:212 hours, 19 minutes, 21 secondsis a very important concept and it affects the performance of your queries a lot okay so we have to understand what
2:19:282 hours, 19 minutes, 28 secondsis indexing and we have to implement it in our own database using a migration now let's understand what indexing is in
2:19:352 hours, 19 minutes, 35 secondsthe first place so going back to our earlier query so if we go to the history tab here and let's check what was
2:19:452 hours, 19 minutes, 45 secondsearlier query so let's say this one okay and let me close this and on this this
2:19:542 hours, 19 minutes, 54 secondsone right there is a select query for for the list of all users okay and if
2:20:012 hours, 20 minutes, 1 secondyou notice here we are using some conditions here let's try to find out what are conditions that we are using
2:20:082 hours, 20 minutes, 8 secondsthe first thing that you notice is we are joining with another table and here we are saying the ID of the users table
2:20:172 hours, 20 minutes, 17 secondsshould be same as the user ID in the user profiles table this is the join condition here and it is an equality
2:20:262 hours, 20 minutes, 26 secondscondition okay same way another thing that we are doing here is we are sorting
2:20:332 hours, 20 minutes, 33 secondsby the email field in the users table and we are sorting in the order of ascending this second thing to notice and I'll explain why we are drawing
2:20:412 hours, 20 minutes, 41 secondsattention to this part right now these are the two things now coming back to what are database indexes index is
2:20:512 hours, 20 minutes, 51 secondsbasically means by the normal definition if you are familiar with the index section of a book so we Google it let's
2:21:002 hours, 21 minutessay book index this is a typical index section of any book and what we see here
2:21:092 hours, 21 minutes, 9 secondsis the writer of the book or whoever the publisher is they have created an index section where we they are saying you can
2:21:172 hours, 21 minutes, 17 secondsfind chapter one starting from page it and and chapter 2 starting from page 29 chapter 3 starting from page
2:21:242 hours, 21 minutes, 24 seconds35 etc etc right all the chapters are given here and the corresponding page number where you will find the starting
2:21:322 hours, 21 minutes, 32 secondsof that chapter and because of this index section if someone wants to directly skip to chapter 4 they don't
2:21:412 hours, 21 minutes, 41 secondshave to open the book and they don't have to go Page by page page by Page let's say the book has around so it says 82 let's say the book has around 100
2:21:502 hours, 21 minutes, 50 secondspages so to find the chapter 4 the user does not have to go through
2:21:562 hours, 21 minutes, 56 seconds50 pages one by one in order to reach chapter 4 just to find the location of the chapter 4 they don't have to
2:22:052 hours, 22 minutes, 5 secondsmanually scheme through 50 pages just for the sake of finding the location of a certain page right they can directly
2:22:122 hours, 22 minutes, 12 secondsrefer to the index they can see that chapter 4 starts from page 54 and they can directly jump to page 54
2:22:212 hours, 22 minutes, 21 secondsright in the same way when we are talking about databases going back to our earlier tables this is the task table we have a
2:22:302 hours, 22 minutes, 30 secondsbunch of tasks and every task has a single ID right and we can see all the results in this particular format
2:22:382 hours, 22 minutes, 38 secondsbecause it is a software which fetches all the rows from our database and shows us in a sequential manner but when the
2:22:452 hours, 22 minutes, 45 secondsdatabase stores our data it is not in a sequential manner right every entry in a row might be somewhere else since in the
2:22:542 hours, 22 minutes, 54 secondsearlier part of this video we have discussed that the databases that we are talking about relational or non relational these are disk based
2:23:022 hours, 23 minutes, 2 secondsdatabases which means the database takes our data and stores it somewhere in the disk somewhere right it can be anywhere
2:23:102 hours, 23 minutes, 10 secondsin a very efficient format it follows a lot of algorithms a lot of complex systems goes behind where to store which
2:23:172 hours, 23 minutes, 17 secondsdata etc etc but on a very high level on a very simple way of understanding we can assume that each row is stored
2:23:252 hours, 23 minutes, 25 secondssomewhere in the disk right if we have a query where we want to find out the information of this particular task with
2:23:342 hours, 23 minutes, 34 secondsthis particular ID which we can pass in a parameterized query and you want to fet the information of this particular
2:23:412 hours, 23 minutes, 41 secondstask what is the Brute Force without thinking about indexes what is the Brute Force way the database system has a
2:23:482 hours, 23 minutes, 48 secondsbunch of tasks and it has has stored all the task in different different locations right in in a physical hard disk when it gets a query which says
2:23:572 hours, 23 minutes, 57 secondsthat we want the information of this particular task what it has to do it has to go through all the task one by one to
2:24:052 hours, 24 minutes, 5 secondsfind out if the ID matches this if the ID matches this if the ID matches this etc etc and finally when it reaches this
2:24:132 hours, 24 minutes, 13 secondsID okay it it has a match it can see that the ID that we have passed it
2:24:202 hours, 24 minutes, 20 secondsaccurately matches this particular ID and then what it does it Returns the information of this particular ID to us
2:24:292 hours, 24 minutes, 29 secondsand we have our result now what happened is we sent a query the database did a
2:24:352 hours, 24 minutes, 35 secondssequential scan okay it went through all the tasks one by one in different different locations of the disk as I
2:24:432 hours, 24 minutes, 43 secondssaid the database system has a very complex way of storing the data in database right and it when it went to
2:24:512 hours, 24 minutes, 51 secondsall those locations and it checked whether the ID matches this item whether the ID matches this item etc etc and
2:24:582 hours, 24 minutes, 58 secondsuntil at the end it found a match and it returned the information which as you can already see is a very tedious and a
2:25:062 hours, 25 minutes, 6 secondsvery time-taking and a very inefficient solution okay now since we only have around six entries in this table it
2:25:152 hours, 25 minutes, 15 secondsmight not seem a lot uh it is a lot fast but imagine if we had add a, entries or a million entries or a billion entries
2:25:232 hours, 25 minutes, 23 secondsin the table then going through all those items one by one and checking from different different locations of the
2:25:312 hours, 25 minutes, 31 secondsdisk can take a lot of time and can make the query very inefficient so for that
2:25:382 hours, 25 minutes, 38 secondspurpose what the database offers is a feature called index what index does in
2:25:452 hours, 25 minutes, 45 secondsthe same way a book index gives us all the page numbers for a particular chapter if you want chapter 4 we can
2:25:532 hours, 25 minutes, 53 secondsdirectly see that it starts from page 28 same way on a very high level not to go into the technical Deep dive of how
2:26:012 hours, 26 minutes, 1 secondindexes work how B tree Works etc etc which you can do your own research for but just for understanding the Practical
2:26:082 hours, 26 minutes, 8 secondspurpose of index why we use indexes for each ID so we'll understand how index is
2:26:142 hours, 26 minutes, 14 secondsactually implemented practically but for each ID so we can index a particular
2:26:212 hours, 26 minutes, 21 secondsfield of a particular table let's say if we index by ID so what an index contains is for each ID you have the location
2:26:302 hours, 26 minutes, 30 secondshere okay for each ID like this okay for each ID from here for each ID it has an table for each ID it has the
2:26:392 hours, 26 minutes, 39 secondscorresponding location of the row right where exactly in the disk in the hard disk the
2:26:472 hours, 26 minutes, 47 secondsinformation of this particular task is stored so it has another table a lookup table
2:26:542 hours, 26 minutes, 54 secondswhere it stores the ID of the task and the location of the task same the ID of the second task location of the second task etc etc now that it has an index
2:27:032 hours, 27 minutes, 3 secondslike this when it gets a query which says that we want the information of this particular task what it does
2:27:102 hours, 27 minutes, 10 secondsinstead of looking through all the items all the tasks in the disk from different different locations one by one what it does it refers to the index it tries to
2:27:192 hours, 27 minutes, 19 secondscheck whether this exists in the index or not so as you can see the index is a direct access it is not stored in
2:27:272 hours, 27 minutes, 27 secondsdifferent different parts of the disk it is stored at one place in sequentially so it does it is very fast to go through
2:27:342 hours, 27 minutes, 34 secondsall the entries so it checks whether it matches the first one the second one the third one the fourth one the fifth one and it finally finds that this entry so
2:27:442 hours, 27 minutes, 44 secondsit is somewhere here this one matches it so it directly finds this entry in a very short time and in the corresponding
2:27:522 hours, 27 minutes, 52 secondslookup value it finds the location where exactly the information for this task is stored in the hard disk and it gets the
2:27:592 hours, 27 minutes, 59 secondslocation goes to that location directly and returns whatever value is stored in that location directly to our user whoever made the database query in the
2:28:082 hours, 28 minutes, 8 secondsfirst place now as you can see compared to the previous operation which was a sequential lookup going through different different locations across the
2:28:162 hours, 28 minutes, 16 secondshard disk and trying to find out whether the ID that we have passed matches the current ID or not etc etc and finally
2:28:242 hours, 28 minutes, 24 secondsreturn the result as compared to this approach where we have a lookup table where we are storing the ID of each item
2:28:312 hours, 28 minutes, 31 secondsand the location of that item okay and we are directly giving the result of that to the user and that is the purpose
2:28:392 hours, 28 minutes, 39 secondsof index index is basically a lookup table you can imagine it as a lookup
2:28:462 hours, 28 minutes, 46 secondstable which has information for a particular field and the location of the particular Row for that field now that
2:28:542 hours, 28 minutes, 54 secondsis the first property of the index it has a lookup table and it can directly access whatever value that you have passed from this table and it can find
2:29:022 hours, 29 minutes, 2 secondsthe corresponding location of the entry it can return you the result the second property of the index is the order of the index it can be either ascending it
2:29:112 hours, 29 minutes, 11 secondscan be descending so if you remember in the previous query where we are saying we want to return the list of all users
2:29:182 hours, 29 minutes, 18 secondssorted by descending order right now for that query to perform as efficiently as
2:29:262 hours, 29 minutes, 26 secondspossible because we have a requirement like that what we can do first thing is we want to create an index on created at
2:29:342 hours, 29 minutes, 34 secondsright we want to take the field instead of ID we are taking the index created at and we want to index that field so that
2:29:412 hours, 29 minutes, 41 secondswhen we execute that query the database can instantly find all the created at fields and the corresponding Row for the
2:29:502 hours, 29 minutes, 50 secondsthat created at field and it can return it the second thing is because the sort order is also in the picture we also
2:29:582 hours, 29 minutes, 58 secondshave to decide in what order we want to index either ascending or descending or both of them okay we can create
2:30:062 hours, 30 minutes, 6 secondsdifferent different indices but it all depends on our requirement so as you can see by default we are returning the
2:30:132 hours, 30 minutes, 13 secondsdescending order of creat De so when creating the index we can say that we want to create an index on the field
2:30:212 hours, 30 minutes, 21 secondscreated at in the descending order so that when we execute that query which has order by created at and descending
2:30:312 hours, 30 minutes, 31 secondsthe index can quickly go through all the created at field that is already ordered in descending order and it can quickly
2:30:392 hours, 30 minutes, 39 secondsreturn that result instead of if it had all the creat FI in ascending order then it will have to go through all of that and you have to rearrange and do a sort
2:30:482 hours, 30 minutes, 48 secondsand then return right depend depending on our requirement we can customize the behavior of the indices okay that's a
2:30:552 hours, 30 minutes, 55 secondsvery high level introduction to indices so what you have to remember is every time you are using a wear clause or a join condition and depending on what is
2:31:032 hours, 31 minutes, 3 secondsthe frequency that you are doing that but is the frequency that you're doing the join condition or the we Clause you can decide to create an index on that
2:31:122 hours, 31 minutes, 12 secondscondition so that the subsequent queries are faster because how the database does the lookup so the two two things that we
2:31:212 hours, 31 minutes, 21 secondssaw one thing is we have to create trigger so that the updated at field is automatically updated every time we update a particular row of the user
2:31:302 hours, 31 minutes, 30 secondssecond is we have to create indexes so that the join conditions and the wear Clauses and the Sorting conditions are
2:31:372 hours, 31 minutes, 37 secondsfaster okay so let's go ahead and create a migration which covers all these I have gone ahead and created a new migration file using dbate and pasted
2:31:462 hours, 31 minutes, 46 secondsall the uh index create statements and the trigger statement so let's go through and understand what's Happening Here what are we exactly doing here so
2:31:552 hours, 31 minutes, 55 secondsin the first section you can see in the up migrations we are creating a bunch of indices the first one we are creating an
2:32:022 hours, 32 minutes, 2 secondsindex on the email field in the users table because we have let's imagine we have an API where we have to find a
2:32:102 hours, 32 minutes, 10 secondsparticular user by the email or we have a database query we where we are joining
2:32:182 hours, 32 minutes, 18 secondsthe users table with the task table depending on the email of the user right in the join condition we have the
2:32:272 hours, 32 minutes, 27 secondscondition where we are matching the email because we have a requirement like that we decided that we want to index the email field of the users table so
2:32:362 hours, 32 minutes, 36 secondsthat in join conditions and in the wear Clause we can quickly find the corresponding user given a particular
2:32:432 hours, 32 minutes, 43 secondsemail using the index and that was the reasoning behind using email or index
2:32:492 hours, 32 minutes, 49 secondsing email from the users table so this is the syntax looks like this is a generic SQL syntax same way we are
2:32:572 hours, 32 minutes, 57 secondscreating an index on the created field for the users table in descending order because if you remember the select query
2:33:062 hours, 33 minutes, 6 secondsthe get all users API where we are by default returning all the users sorted
2:33:132 hours, 33 minutes, 13 secondsby the created field in descending order since we have an API like that and it is pretty free frequently called that's the
2:33:212 hours, 33 minutes, 21 secondsreason we want to optimize the query execution of that particular database query by creating an index on the
2:33:292 hours, 33 minutes, 29 secondscreated at field in the descending order so that the database can do a fetch operation very fast as compared to FH
2:33:372 hours, 33 minutes, 37 secondsoperation without using indices okay same way for the task table we are creating an index on the project ID so
2:33:462 hours, 33 minutes, 46 secondsif you remember going back to our first migration where we created the table we have the task table and we have project
2:33:552 hours, 33 minutes, 55 secondsID here okay and this is a foreign key so imagine we have an API where we are
2:34:012 hours, 34 minutes, 1 secondfetching all the tasks of a particular project right and for that APA we have
2:34:082 hours, 34 minutes, 8 secondsto create a database query where we have to take the projects table and we have to join it we have to left join it with
2:34:172 hours, 34 minutes, 17 secondsthe task table depending on the it ID field of the project table and the project ID field in the task table that
2:34:242 hours, 34 minutes, 24 secondsis going to be our join condition right these two has to match now as I said that whatever field is involved in your
2:34:322 hours, 34 minutes, 32 secondsjoin conditions or in your wear Clause if you index that field that operation is going to be much faster now by
2:34:392 hours, 34 minutes, 39 secondsdefault whatever field is the primary key of the table that is by default automatically indexed by your database
2:34:482 hours, 34 minutes, 48 secondsright you don't have to manually do it so in the join condition two fields are involved the ID field and the project ID field from Project table and the task
2:34:562 hours, 34 minutes, 56 secondstable so since ID field is the primary key in the projects table we don't have to think about this this is automatically indexed by the database
2:35:052 hours, 35 minutes, 5 secondsbut in the task table we have the field project ID is is a foreign key and this is involved in the join condition and
2:35:132 hours, 35 minutes, 13 secondssince it is involved in the join condition we want to index it because it is not index by default since it is a foreign key it is not the primary key in
2:35:212 hours, 35 minutes, 21 secondsthis table so that is the reasoning behind indexing in this migration we are creating an index on the project ID
2:35:292 hours, 35 minutes, 29 secondsfield on the task table because we have a join condition where we want to fetch all the task of a particular project
2:35:372 hours, 35 minutes, 37 secondsright for that we have to make a left join in the left join we we have a condition where we are matching by the project ID and that's the reason we want
2:35:462 hours, 35 minutes, 46 secondsto make that operation little faster that's why we are indexing by project ID field in the task table same way in the
2:35:532 hours, 35 minutes, 53 secondstask table we have an assigned to okay this is also a foreign key so imagine
2:35:592 hours, 35 minutes, 59 secondsanother API where we want to fetch all the task of a particular user so this assigned to is a foreign key which
2:36:082 hours, 36 minutes, 8 secondsreferences the users table so this will have a corresponding entry in the user table with ID of that user right so to
2:36:162 hours, 36 minutes, 16 secondsimplement that a what we have to do we have to take the users table and we have to join it with the task table on the condition
2:36:252 hours, 36 minutes, 25 secondsthat assign to has to match users. ID right since ID is the primary key of the users table we don't have to think about
2:36:332 hours, 36 minutes, 33 secondsthat but in this table assign two is a foreign key right so we have to Index
2:36:402 hours, 36 minutes, 40 secondsthis field to make the join operation of joining users table with task table a little faster that's why we are creating
2:36:492 hours, 36 minutes, 49 secondsan index on the assigned to field in the task table okay next we are creating an index on the created at field in
2:36:572 hours, 36 minutes, 57 secondsdescending order in the task field because the same reasoning if you want to return the list of all tasks to show
2:37:052 hours, 37 minutes, 5 secondsit on our front end by default the API returns all the tasks sorted by the created at field in descending order
2:37:132 hours, 37 minutes, 13 secondsbecause we want to return all the latest tasks and we can fetch all the latest task by sorting all the tasks in
2:37:202 hours, 37 minutes, 20 secondsdescending order and to fetch all the tasks in descending order to make that operation a little faster we are
2:37:272 hours, 37 minutes, 27 secondscreating an index on the created it field in the task table in descending order right same way we are creating an index on the status field because in the
2:37:362 hours, 37 minutes, 36 secondsget all tasks API let's say we have a filter condition in the filter condition what we are doing we want to fetch all
2:37:432 hours, 37 minutes, 43 secondstasks so if we go to task status we are creating an custom ENT type and we have four types of status pending in progress
2:37:512 hours, 37 minutes, 51 secondscompleted and cancelled now let's imagine in the get all tasks API we want to fetch all tasks which have the status
2:37:582 hours, 37 minutes, 58 secondspending okay we have a requirement like that and the front end the user can pass any Dynamic status right the pending
2:38:062 hours, 38 minutes, 6 secondsprogress completed whatever right and we want to quickly fetch all the tasks depending on what is the status of the
2:38:142 hours, 38 minutes, 14 secondstask and because the status field was involved in a wear Clause what is the condition for creating an index or what
2:38:212 hours, 38 minutes, 21 secondsis the thumb rule if that field is involved in join condition or in a wear clause or in a sort condition okay these
2:38:292 hours, 38 minutes, 29 secondsthree are your primary guidance on when you should consider creating an index for that field okay since status field
2:38:382 hours, 38 minutes, 38 secondsis used in a Weare Clause we can consider creating index on the status field in the task table now another
2:38:462 hours, 38 minutes, 46 secondsthing is you should not create an index right away whenever you have a condition that field is used in a we clause or a
2:38:532 hours, 38 minutes, 53 secondsjoin condition or a s by you have to see and you have to evaluate how frequently that query is being called or if the
2:39:032 hours, 39 minutes, 3 secondsperformance trade-off is worth it or not since to maintain an index the database at all times has to take that field
2:39:112 hours, 39 minutes, 11 secondslet's say you have the project ID field in the task table project ID and in the lookup we have all the locations of the
2:39:192 hours, 39 minutes, 19 secondstask right we have all these entries to maintain this index to have the latest state of all the tasks in that index
2:39:282 hours, 39 minutes, 28 secondswhat the database has to do every time you do an insert task or every time you do an update task this index has to be
2:39:372 hours, 39 minutes, 37 secondsaccurately maintained and to maintain that every time you do an insert or update the database has to do some kind
2:39:442 hours, 39 minutes, 44 secondsof operation to store the latest state of the task in the index table right and which adds some kind of
2:39:532 hours, 39 minutes, 53 secondsoverhead some kind of overhead even though it is not a lot and it depends what is the size of your database how
2:40:002 hours, 40 minutesmany entries you have in your database index operations them CS can add some
2:40:072 hours, 40 minutes, 7 secondskind of overhead so as a backend engineer you have to evaluate these conditions that whether creating an
2:40:142 hours, 40 minutes, 14 secondsindex is worth it or not whether the overhead of maintaining an index IND is worth it or not and that depends on how
2:40:222 hours, 40 minutes, 22 secondsfrequently your database query is executed and what kind of user experience that you want to provide at a tri you have to consider a lot of
2:40:302 hours, 40 minutes, 30 secondsparameters but on a very high level without thinking about all this micro optimizations you can take these three parameters that whether that field is
2:40:382 hours, 40 minutes, 38 secondsinvolved in a join condition or a wear clause or a sort operation if it is and you see that that query is frequently
2:40:462 hours, 40 minutes, 46 secondscalled then you can go ahead and create an index on that and if you in the future you see that that query is not being frequently called then you can just go ahead and
2:40:552 hours, 40 minutes, 55 secondsdelete that Index right okay but as a start you can consider creating it and monitoring your performance etc etc same
2:41:022 hours, 41 minutes, 2 secondsway we are creating an index for project I in Project members we are creating an index on user ID in Project members etc etc right the same logic the same kind
2:41:112 hours, 41 minutes, 11 secondsof reasoning applies everywhere okay that's pretty much all about index now coming to the triggers part as I said we want to automate the operation of every
2:41:202 hours, 41 minutes, 20 secondstime we update a particular Row in any table we also want to update the updated field of that row so that we don't have
2:41:292 hours, 41 minutes, 29 secondsto do it manually from our application code for that what we are doing we are creating a function in postgress we have
2:41:362 hours, 41 minutes, 36 secondsthe ability to create custom functions and we are creating a function and we are naming it something and we are seeing it returns a trigger and we are
2:41:452 hours, 41 minutes, 45 secondsstarting a transaction okay and what we are saying is take the row and the updated field of that row and update it
2:41:532 hours, 41 minutes, 53 secondsto the current time stamp and return the new row whatever with the new value of the updated field and now we have a
2:42:002 hours, 42 minutescustom function that is ready to use okay next what we are doing we are creating Triggers on different different tables right we are taking all the
2:42:092 hours, 42 minutes, 9 secondsdifferent different tables users user profiles project tasks and we are creating Triggers on each table what we doing we are naming the trigger
2:42:162 hours, 42 minutes, 16 secondssomething so that it is easier to drop the trigger later on in in our down migrations okay and what you are doing
2:42:232 hours, 42 minutes, 23 secondsyou're saying every time we are doing some kind of update operations on this table go to that row whatever row is
2:42:312 hours, 42 minutes, 31 secondsupdated in that operation and execute this function and what this function does it takes the updated field and sets it to the current time stamp okay and
2:42:402 hours, 42 minutes, 40 secondswith that setup what happens every time we do an update operation this will automatically update the updated at
2:42:472 hours, 42 minutes, 47 secondsfield for that r okay now that's pretty much it we are creating triggers for all the tables and in the down migrations we
2:42:552 hours, 42 minutes, 55 secondsare deleting all the triggers we're deleting the function and we're deleting all the indexes that we created then we can go
2:43:042 hours, 43 minutes, 4 secondsahead and execute these migrations for that we can do dbate up and this is
2:43:102 hours, 43 minutes, 10 secondsapplied now going back to our table plus let's do that update operation again
2:43:172 hours, 43 minutes, 17 secondsright so we remove this this this was our earlier update operation right and
2:43:242 hours, 43 minutes, 24 secondslet's execute this say updated bio 3 okay and let's apply it and go to this
2:43:322 hours, 43 minutes, 32 secondsRow And now when you see the updated at field you can see that this is the current time when I am recording this video and this is the current date and
2:43:402 hours, 43 minutes, 40 secondstime the time stem accurately matches so our trigger accurately worked right we did some kind of oper update operation
2:43:482 hours, 43 minutes, 48 secondson this particular row and this field is automatically updated and that's the use of triggers now with that we have
2:43:562 hours, 43 minutes, 56 secondscreated database queries for all these apis okay now going through each of these apis and creating a database query
2:44:042 hours, 44 minutes, 4 secondsis going to take a lot of time at least a few hours more and I don't want to make this video longer than what it
2:44:122 hours, 44 minutes, 12 secondsalready is so you can go ahead and with all the uh reasoning that I have explained here and all the SQL Basics
2:44:212 hours, 44 minutes, 21 secondsand the postgress basics that you have already learned you can go ahead and create the database queries for all these apis right and you can see how the
2:44:292 hours, 44 minutes, 29 secondsjoin conditions work how the indexes are coming into place how the triggers are working etc etc etc right and that's
2:44:362 hours, 44 minutes, 36 secondspretty much all you need to know and of course that's not all you need to know but that's pretty much 80% of what you
2:44:442 hours, 44 minutes, 44 secondsare going to be doing as a backend engineer while you are dealing with databases okay you're going to take apis and you're going to analyze what all
2:44:532 hours, 44 minutes, 53 secondspayload is coming from the user and you have to construct a dynamic query depending on that you have to use parameterized queries to securely pass
2:45:022 hours, 45 minutes, 2 secondswhatever user value that you have and you have to execute that query and you have to return the data right that's a
2:45:092 hours, 45 minutes, 9 secondsvery high level work through of what you're going to be doing as a backend engineer when it comes to databases of
2:45:172 hours, 45 minutes, 17 secondscourse there are a lot of other things but this pretty much covers on a very high level the most of the things that you'll be doing

Sync to video time
```
