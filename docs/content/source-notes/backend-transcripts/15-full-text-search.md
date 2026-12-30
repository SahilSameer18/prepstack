# Video 15 — Full text search using Elasticsearch for blazingly fast search

- Creator: Sriniously.
- Playlist entry/source label: 15 / 15 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 32:08 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `b4a6fa1d-e0ec-43c6-a08e-dd38984c32d6`), including 13 chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: The SQL search problem
0:000 secondsNow imagine this it is 2005 the year 2005 and you are a software engineer and
0:088 secondsyou work basically at a e-commerce based company and the company is rapidly growing because it's 2005 because of the
0:1616 secondscom bubble etc right the company is rapidly growing and you have a task you are a software engineer and you have a
0:2323 secondstask to search through thousands of products your company has around let's say 5,000 products
0:3030 secondsAnd you have to write a database query to create an API which searches given a user input searches through your
0:3939 secondsdatabase and returns some relevant results. Right? And this is how you write the query for that in a typical
0:4646 secondsrelational database based setup. You say select star from products where name is like laptop. So these percentage symbols
0:5555 secondsare for matching any characters that comes before and comes after that.
1:021 minute, 2 secondsEither it can match name or it can match description. If the keyword laptop is either in name or in description, you
1:101 minute, 10 secondsreturn those results. Right? This is how you do a basic search and the customers search for laptop. They get a few
1:161 minute, 16 secondsresults and life is very simple. Now something happens since it is 2005 and
Chapter 2: Requirements for better search
1:241 minute, 24 secondsbecause of a lot of companies growth your company also grew and it grew rapidly. Suddenly you had millions of
1:321 minute, 32 secondsproducts, right? The the very straightforward I like and the person symbol based search in your relational
1:401 minute, 40 secondsdatabase query that once returned results in let's say 50 milliseconds.
1:461 minute, 46 secondsNow it is taking 30 seconds and because of that the your customers are frustrated, your manager is frustrated
1:551 minute, 55 secondsand everyone is asking you to optimize it and you are clueless. They don't just want to make it faster. They also have
2:032 minutes, 3 secondsmore requirements. Requirements like can we make the search smarter. For example, when someone searches for laptop, you
2:122 minutes, 12 secondswant to show the most relevant results faster. For example, let's say someone searches laptop, instead of showing a laptop bag, we want to show a MacBook
2:212 minutes, 21 secondsPro first, right? So that kind of smart searching, relevancebased searching. And we also have a requirement that
2:292 minutes, 29 secondscustomers are there in a hurry during the sale time, right? So instead of writing laptop, they are writing laptop
2:382 minutes, 38 secondspretty frequently. And we also want to take that into account even though they make typos, customers make typos in their user queries, we still want to
2:482 minutes, 48 secondsreturn relevant results for laptop instead of laptop, right? We want to make it faster. We want to make it
2:552 minutes, 55 secondsrelevant. And we also want to be robust enough that typos cannot break us. And
3:023 minutes, 2 secondswith all these requirements, this is the story of why search engines like elastic search came into place because of all
Chapter 3: Databases as librarians
3:113 minutes, 11 secondsthese requirements. And this is what we are going to talk about to get the intuition of it. Your posgress database or whatever relational database that you
3:203 minutes, 20 secondsare using. Now that database is like a librarian. You go to a librarian and you ask a librarian the locations of
3:283 minutes, 28 secondsdifferent different books or different different categories. Right? So your Postgress database is like a librarian who knows exactly where every book is
3:373 minutes, 37 secondslocated but it has one fatal flaw. So we have our librarian here. If you ask the
3:453 minutes, 45 secondslocation of a random book, then to find that book, the librarian has to look through every single book in every
3:523 minutes, 52 secondssingle shelf in the whole library one by one. That is its fatal flaw. So for example, let's say you ask for a book
4:024 minutes, 2 secondscalled machine learning. You go to the library and you ask the librarian that I am looking for books about machine
4:114 minutes, 11 secondslearning. Right? So the librarian starts its search. It finds the first book. The first book's name is Harry Potter and
4:184 minutes, 18 secondsthe Philosopher Store. And it checks that no, there is no machine learning in this. Moving on. Then it finds that Game
4:264 minutes, 26 secondsof Thrones. Again, there is no machine learning in that title. Moving on. Then it finds a book which is called Introduction to Machine Learning.
4:344 minutes, 34 secondsFinally has a match and it returns that.
4:374 minutes, 37 secondsNow that librarian will continue this process of going through every book one by one in the whole library. Depending
4:454 minutes, 45 secondson the size of the library, it might take a few minutes to a few hours in in fact a few days if it's a huge library,
4:534 minutes, 53 secondsright? Let's say a library with 10 million or 1 billion books. That is one thing. The time it takes to find all our
5:015 minutes, 1 secondbooks. The second thing is the librarian has no concept of relevance. And what do we mean by relevance? In the sense that
5:095 minutes, 9 secondsif the librarian finds two books, in one book, the the title name, the name of
5:165 minutes, 16 secondsthe book is an introduction to machine learning. And in another book, the word the phrase machine learning is just
5:245 minutes, 24 secondsmentioned in the last page and the topic is something else. But machine learning is just mentioned there. And it returns
5:315 minutes, 31 secondsboth of these books in any order it wants, right? It can return the second book which only has machine learning in
5:395 minutes, 39 secondsthe last page which is not very relevant and it can return that book first and return the book named an introduction to machine learning second. Even though if
5:485 minutes, 48 secondsyou're asking for books about machine learning, we want the first book is titled as an introduction to machine learning first and we might not even
5:565 minutes, 56 secondswant the second book because it is pretty irrelevant in our use case.
Chapter 4: The information explosion
6:016 minutes, 1 secondComing back to our databases, if you think about the librarian, the example that I talked about just before as our
6:086 minutes, 8 secondsdatabase itself, then a query like this where we use I like which is basically a case insensitive
6:166 minutes, 16 secondssearch and using percentage symbol. This is exactly how the librarian looks for
6:236 minutes, 23 secondsbooks in a huge library. The database has to scan every single row, examine every single text field and perform pattern matching character by character.
6:346 minutes, 34 secondsNow it is thorough. It is going to return results results that are matching. But it is painfully slow and
6:426 minutes, 42 secondssecond thing the relevance thing. It does not really know which books which results are more important than others.
6:506 minutes, 50 secondsIt returns them in a random order. We might want some results. Some results might be completely irrelevant and some
6:586 minutes, 58 secondsresults might be very relevant but they might be in the position of let's say a,000 or 10,000 right the database has
7:067 minutes, 6 secondsno sense of what is the most relevant result okay now coming back to our history since we are talking about 2005 around the same time the information
7:147 minutes, 14 secondsexplosion happened right there are so many websites being built there are so many servers databases and all these big
7:227 minutes, 22 secondscompanies like Google was processing ing billions of web pages it was indexing crawling through them and Amazon as a
7:297 minutes, 29 secondse-commerce company it was cataloging millions of products and LinkedIn was indexing millions of profiles and these
7:377 minutes, 37 secondscompanies they cannot afford to wait 30 seconds for search results obviously customers are going to leave the site 30
7:477 minutes, 47 secondsseconds is way too much in our current standard even 2 seconds of delay is considered considered a crazy amount of
7:557 minutes, 55 secondsdelay especially when we are talking about latency. Search results have to be very fast. We are talking about milliseconds here, right? So obviously
8:058 minutes, 5 secondsthese big companies where they are making millions and millions of dollars every single second. They cannot afford
8:118 minutes, 11 secondsthis kind of latency. This will affect their conversion, their user base. So to solve the problem of search the answer
8:218 minutes, 21 secondscame from decades of research. It was not a new problem. There has been countless research in in this field when
8:288 minutes, 28 secondsit comes to textbased search and information retrieval since decades. And computer scientists have been studying
8:368 minutes, 36 secondshow to get the results fast and keep them relevant. and researchers, scientists, computer scientists, they
8:448 minutes, 44 secondshave been investing a lot of time and a lot of effort into it since the 1960s.
Chapter 5: Inverted index technology
8:488 minutes, 48 secondsSo the revolution in the idea came from this particular uh key thought or key idea that so instead of searching
8:578 minutes, 57 secondsthrough the documents in case of the librarian instead of searching through the books the title the content all the
9:049 minutes, 4 secondsbooks to find the relevant terms what if we flipped the problem. What if we inverse the problem? What if we look at
9:139 minutes, 13 secondsit in a different way? And that was the birth of this key invention, the key
9:219 minutes, 21 secondsidea that changed textbased search forever which is called inverted index.
9:279 minutes, 27 secondsNow this is a very simple concept even though the implementation might have more complicated stuff more mathematics
9:349 minutes, 34 secondsbut for a highle understanding it is a very simple concept that we are going to talk about. Coming back to our earlier example where we think about the
9:429 minutes, 42 secondsdatabase as a librarian and we ask the librarian we ask the librarian that we want books related to machine learning
9:519 minutes, 51 secondsright and the librarian goes to every book to search through the title to the content to the description etc etc now
9:589 minutes, 58 secondscoming back to the same problem but this time we look at it using this technique called inverted index and the
10:0510 minutes, 5 secondsrevolutionary idea here is instead of going through every book and checking the existence of machine learning in
10:1410 minutes, 14 secondsthose books. What if while storing the books in the shelf when the first time the books arrive, we take all the words
10:2310 minutes, 23 secondsin that book and we create an index of those words in a way that for a particular word we can find out that
10:3210 minutes, 32 secondswhat are all the books where this word is used and also where exactly it is used. For example, let's say we are
10:4010 minutes, 40 secondstalking about machine. So machine is used in this book called introduction to machine learning in page 1, 15 and 23.
10:4910 minutes, 49 secondsSame way another book called the machine age here it is used on page five on page
10:5810 minutes, 58 seconds89 and another book where coffee where coffee machine manual it is used in page one. Same way for learning introduction
11:0611 minutes, 6 secondsto machine learning it has been used three times 1 16 24 even though in a practical scenario for a book called
11:1511 minutes, 15 secondsintroduction to machine learning the words machine and learning will be most likely used hundreds of times throughout the books. For the sake of this example
11:2411 minutes, 24 secondswe are just saying three pages but they are most likely used in hundreds of pages. Same way learning to cook it's
11:3111 minutes, 31 secondsused in two places and deep learning fundamentals it's used in three places.
11:3711 minutes, 37 secondsNow we have this index which we call inverted index. So instead of going through the content and finding the terms we have the terms and through the
11:4611 minutes, 46 secondsterms we find the content. We just inverted the search. That's why it's called inverted index. And this
Chapter 6: Apache Lucene and Elasticsearch
11:5311 minutes, 53 secondstechnique, this technique of inverted index, this is the thing that powers
11:5911 minutes, 59 secondselastic search, a very famous tool. When we are talking about full text search, elastic search, elastic search also has
12:0712 minutes, 7 secondsan history. It is not a completely new invention. It makes use of this technology which is called Apache
12:1512 minutes, 15 secondslucine. This is the key technology, the key uh inverted index based technology.
12:2112 minutes, 21 secondswhich elastic search and a lot of other tools. Elastic search is not the only cool text search tool. In fact, these
12:2812 minutes, 28 secondsdays even relational databases like posgress also have support for full text search. So, elastic search is not the only tool. We have also have a lot of
12:3712 minutes, 37 secondsother tools full text search based tool which most of them make use of this underlying technology called Apache Lucion which is primarily the inverted
12:4612 minutes, 46 secondsindex based text search technology. Now that is one key concept. Now that we have this inverted index, the librarian
12:5312 minutes, 53 secondscan just refer to this. We say machine learning, they can see that machine is used in all these books and learning is used in all these books. This is the
13:0213 minutes, 2 secondsfirst thing the librarian and the database. We are talking about both of these things here just to make it more intuitive. We are talking about librarian but you can think about
13:1113 minutes, 11 secondsdatabase when we say librarian. Now the librarian is faster but there is another advantage and a huge advantage which is
13:1913 minutes, 19 secondsrelevance. So from these results we can see that for the term machine it is used in three places. Now as I said in a book
13:2813 minutes, 28 secondscalled introduction to machine learning this term machine is most probably used in hundreds of places but for this sake of this example it's used in three
13:3513 minutes, 35 secondsplaces and for the book the machine age it is used in two places. Now the
Chapter 7: Relevance scoring algorithms
13:4313 minutes, 43 secondselastic search technologies and tools like elastic search they also have this feature called relevance scoring we don't have to understand how actually it
13:5213 minutes, 52 secondsworks understanding is good uh it is definitely good to understand the underlying architecture but again if you
14:0114 minutes, 1 secondjust want to make use of the tool and build a service then you can easily refer to docs take the example and just use it just have to know that if you
14:0914 minutes, 9 secondshave a use case like this go with elastic search or full text search from posgress whatever your typical tech stack is but you don't have to
14:1714 minutes, 17 secondscompletely understand all the technologies what is happening behind the scenes how the index works how the scoring works etc it's it's pretty
14:2414 minutes, 24 secondscomplicated and unless you are writing another library about elastic search or creating alternative to elast elastic
14:3214 minutes, 32 secondssearch all that knowledge is not going to help you a lot as long as you know the best practices how to do certain stuff that's pretty much enough now
14:3914 minutes, 39 secondscoming back elastic search also has this concept called relevant scoring which means that it can check the term machine
14:4814 minutes, 48 secondsis present in page one in the title of the book that fact itself that the term
14:5514 minutes, 55 secondsis present in title it gives a significant boost to its relevant score now this is the most relevant book for
15:0415 minutes, 4 secondsour query since the term is present in the title again after that we also see that it is present present three times
15:1315 minutes, 13 secondsthroughout the book. Now that is again another significant relevance booster.
15:1815 minutes, 18 secondsIt is present in the title and it is present in more frequent places. Those two things because of those two things
15:2515 minutes, 25 secondsthis result is came on top. Same way for this book the machine age it is present
15:3215 minutes, 32 secondsin the title. So that is one relevant scoring but it is not as frequently used. So that's why it is coming in the second place. Same for the third thing.
15:4215 minutes, 42 secondsIt is present in the title but it is very less frequently used. So that's why we got it in the third place. And same
15:4815 minutes, 48 secondslogic for this term also. So as you can see using a tool like elastic search can
15:5615 minutes, 56 secondsmake the experience of search fast and also give you this additional advantage of relevance based results. We just
16:0316 minutes, 3 secondsdon't want any result that matches your query. You want the most meaningful result and elastic search tools like elastic search give you that feature.
16:1216 minutes, 12 secondsNow it has an algorithm called the BM25 algorithm. As I said there is a lot of
16:2016 minutes, 20 secondstheory behind this. If you are interested you can learn more about it.
16:2516 minutes, 25 secondsBut I would suggest just treat it as a tool. Whenever you want to use it just know that if I have a use case like this
16:3216 minutes, 32 secondsI have to go with elastic search. then just refer to the docs, implement the feature and move on instead of spending too much time understanding the theory.
16:4016 minutes, 40 secondsBut again, if you are curious then it's great if you want to learn more then elastic search docs is a very good place
16:4816 minutes, 48 secondsto learn more about these things. So this algorithm that it uses the BM25 algorithm it has different different
Chapter 8: Advanced search features
16:5616 minutes, 56 secondsparameters to sort the results. So one thing that we already talked about is the term frequency. How often the term
17:0417 minutes, 4 secondsmachine appears in the document. How often if we consider this book as a document in elastic search all the a
17:1217 minutes, 12 secondssingle entity is called a document. It's a JSON document kind of like MongoDB. So the first category if we see it is term
17:2217 minutes, 22 secondsfrequency which checks that how often a particular term is present in a document. And the second category is
17:3017 minutes, 30 secondsdocument frequency which checks that how common is the term machine across all documents. Right? This is in a single
17:3717 minutes, 37 secondsdocument and this is across all documents. Third one document length which checks basically how long a particular document is. If it is a short
17:4517 minutes, 45 secondsdocument or a long book like document then another thing is field boosting.
17:5117 minutes, 51 secondsNow if you have worked with elastic search before then field boosting feature is something that we use a lot.
17:5817 minutes, 58 secondsField boosting basically means that this term machine if it appears in the title then that is more relevant as compared
18:0618 minutes, 6 secondsto it appearing in the description and it appearing in the description is more relevant as compared to it appearing in the content. Let's say for a particular
18:1518 minutes, 15 secondsbook we have a title then that is more relevant than the description and that
18:2218 minutes, 22 secondsis more relevant than the content. So if a term appears in the title that is more relevant than it appearing in the
18:3018 minutes, 30 secondsdescription and that is more relevant than it appear in the content. That is what we call as field boosting. And while making a search query we can say
18:4018 minutes, 40 secondswe can define our own field boosting criterias. We can say that if it appears in the content then that should be more relevant. So we can alter these things.
18:4918 minutes, 49 secondsIt's not fixed. It's upon us. The elastic search DSL the the language that we use. It's a JSON based query language
18:5818 minutes, 58 secondsand it offers a lot of features a lot of parameters to do different kinds of search and using that we can extract
19:0619 minutes, 6 secondsdifferent different kinds of results. So there are different use cases when we are using elastic search. Apart from a just basic text matching the first one
Chapter 9: Elasticsearch use cases
19:1519 minutes, 15 secondsis of course the typo tolerance let's say. So I will show you an example. So
19:2219 minutes, 22 secondswe want to make Google search. Now this is a very good example. We are not sure what exactly the technology that Google
19:2919 minutes, 29 secondsuses whether it is elastic search or whether it is something proprietary that Google has built on top of Apache Lucen but it is a technology similar to
19:3819 minutes, 38 secondselastic search and you can build an interface like this which is called a type ahead interface uh using elastic search right we have this in websites
19:4719 minutes, 47 secondslike Amazon where you type something and you get results I want to search what is trending today so I start to write what is So I already got a lot of results.
19:5819 minutes, 58 secondsNow these results are scored in different different parameters that depends on Google. But I want to show something else. I want to search what is
20:0720 minutes, 7 secondstrending today. So instead of writing trending, what if I write treading?
20:1220 minutes, 12 secondsTrending today. So as you can see, we wrote what is treading today. We
20:1920 minutes, 19 secondsintentionally made a typo. But because of this pull text search based capabilities of tools like elastic
20:2820 minutes, 28 secondssearch they can derive from the context that there is a typo and what is trending today is the most likely
20:3620 minutes, 36 secondsintended query of the user right and this is a major advantage of using a technology like elastic search full text
20:4320 minutes, 43 secondssearch based technology for these kinds of experiences like typos and all right so if you are building a search like
20:5320 minutes, 53 secondsfeature in your backend application then you have two options you can go with posgress now posgress as a modern
21:0021 minutesdatabase it also offers a full text search feature so you can go with posgress or if your company already uses
21:0721 minutes, 7 secondselastic search now elastic search is a tool is not just used for these kinds of features like type ahead and full deck
21:1521 minutes, 15 secondssearch elastic search is a very famous tool which is also used in the domain of log management
21:2221 minutes, 22 secondsSo there is this very famous stack called ELK stack. So if we look for Elk stack, Elastic Search, Kibana and Lock
21:3121 minutes, 31 secondsstacks. All these three technologies combined a very famous stack for managing logs etc. Right? Since elastic
21:3821 minutes, 38 secondssearch is very fast in searching things, searching through logs and deriving statistics and visualizing data etc etc.
21:4721 minutes, 47 secondsThere is a very famous use case of elastic search. So if your company already has elastic search as a part of
21:5421 minutes, 54 secondselk stack for log management then going with elastic search for your full text search based requirements also makes a lot of sense instead of going with
22:0222 minutes, 2 secondsposgress. Let's go through an example of the difference between a traditional database search and an elastic search
Chapter 10: Demo project setup
22:0922 minutes, 9 secondsbased search. I have a project here. It is a nextjs based project. There is no reason for creating it in nextJS just that LLMs are very good at generating
22:1822 minutes, 18 secondsthese prototype based applications using nextJS. That's why I went ahead with it instead of writing my own in any other language. In this project basically we
22:2722 minutes, 27 secondshave a UI like this where we are comparing we are executing query and running that query in a traditional
22:3422 minutes, 34 secondsposgress based database and also a elastic search instance. To keep it fair, I have created a project in neon
22:4322 minutes, 43 secondsserverless cloud-based posgress instance and a project in elastic cloud right and
22:4922 minutes, 49 secondsboth the instances are situated in the region of US- west. So latency because of distance should not be a big factor
22:5822 minutes, 58 secondsin our test which or kind of benchmark that we are going to do just now. But before that I just want to explain what I have done in this project for the
23:0623 minutes, 6 secondspurpose of the demo. I created a table called reviews in a posgress database in the neon posgress database where the
23:1423 minutes, 14 secondstable has three fields one ID one review is a text field and one sentiment is positive or negative that is the
23:2223 minutes, 22 secondsdatabase table then going to this script which populates our database and our elastic search index I have this very
23:3123 minutes, 31 secondsbig CSV file it is around 50,000 entries of review and sentiment. I have
23:3923 minutes, 39 secondscollected it from somewhere. I'm not sure. So, it has two fields. It has a review and it has a sentiment that
23:4723 minutes, 47 secondswhether it is a positive review or negative review, right? And it has 50,000 entries. And we want to insert it first into our database and our elastic
23:5423 minutes, 54 secondssearch index. So, what am I doing? What I'm doing here in the populate script is it's a NodeJS script and I'm taking the
Chapter 11: Populating the databases
24:0324 minutes, 3 secondsdatabase URL from environment and elastic search address and the elastic search API key right if any of them are
24:1224 minutes, 12 secondsnot present I'm throwing an error then we initialize the clients for the database we start in neon client and for
24:2124 minutes, 21 secondsthe elastic search we start in elastic search client is where we are building the clients Then we read the data from CSV. We are
24:3024 minutes, 30 secondsjust doing a read file sync and we are reading the data and storing it in this variable. Then first we populate the
24:3924 minutes, 39 secondsPostgress instance. This is our script to run which basically says that if this table is not already existing then
24:4724 minutes, 47 secondscreate a table. But since I have already run this migration once the table already exists this part does not really run. Then we are just resetting the ID
24:5624 minutes, 56 secondsfield so that we start fresh. Then we are doing some kind of filteration so that we have both the review and the sentiment field. If it does not have it,
25:0525 minutes, 5 secondswe're just filtering it out. Right? Then we have valid records then we start inserting them in batches. Since
25:1225 minutes, 12 secondsinserting them all at once has a limitation in the neon instance. We are inserting them in batches. So we are
25:2025 minutes, 20 secondscreating a batches of thousand and we're looping through those batches and we are just doing a normal insert statement insert into reviews review and sentiment
25:2925 minutes, 29 secondsand just in the values we are just inserting the review and the corresponding sentiment and we are executing the query here. That's the
25:3725 minutes, 37 secondsdatabase part. Then we are populating the elastic search if the index exists or not. We are checking first whether
25:4525 minutes, 45 secondsthis elastic search index which is called reviews exist or not. If it already exists, we are deleting it since we want to start fresh. If if it does
25:5325 minutes, 53 secondsnot exist, then here we are creating an index. And in the inside that index, here is how we map the fields. We're
26:0126 minutes, 1 secondsaying that we have two fields. Review, which is of type text, and sentiment, which is of type keyword. Text basically
26:0826 minutes, 8 secondsmeans that we don't want to do any kind of discrimination around the different words in the text. But keyword means
26:1626 minutes, 16 secondsthat we want to exactly match that particular word. Now again we are checking the val records by the present of both the fields. Then we are doing a
26:2326 minutes, 23 secondsbulk insert of all the 50,000 records in the elastic search. So I have gone ahead and run this script. You can see here
26:3226 minutes, 32 seconds50,000 documents inserted to elastic search etc. And if we check in our cloud instance, you can see that in our
26:4126 minutes, 41 secondselastic search cloud instance, we have 50,000 documents here all populated.
26:4626 minutes, 46 secondsSame for our neon uh database. So if we come here in the SQL editor, if we run this query, select count star from
26:5326 minutes, 53 secondsreviews, then we get this value that 50,000, which means that we have 50,000 rows in our reviews table. So both the database and the elastic search have
27:0127 minutes, 1 secondbeen populated successfully. Then what am I doing here? This is the key part, not the UI. UI is pretty generic. The
Chapter 12: API implementation
27:0827 minutes, 8 secondsroute. This is basically the API endpoint which we call once the user types something and hits enter runs the
27:1627 minutes, 16 secondsquery. This is the API we call. So what exactly were we doing here? We are taking the search term from the JSON and if there is something wrong with it, we
27:2527 minutes, 25 secondsjust threw a bad request error and we are starting a stream because the result timing of the database and the elastic
27:3327 minutes, 33 secondssearch can be different and we don't want to delay the result of one because of the other. That's why as the results
27:4127 minutes, 41 secondsare available to us, we are just streaming it to our front end so that we can immediately see which one is faster and how much time it is taking. Right?
27:5027 minutes, 50 secondsFor that we are just starting a new stream here. And this is our posgress search. And what are we doing? We are just starting a timer to track how much
27:5927 minutes, 59 secondstime it took to run the query. And this is the query that we are running. Select these three fields from reviews table
28:0628 minutes, 6 secondswhere review is like this search term as I have already shown in the just a while back. This is how we typically do a
28:1428 minutes, 14 secondssearch in a relational database. We use I like because we want to do a case insensitive search to cover more uh
28:2128 minutes, 21 secondsbreadth and we put the percentage sign before and after the term to say that we it does not matter what character comes
28:3028 minutes, 30 secondsbefore it and after it as long as the term is present itself we want to take that result. Then we have this query and
28:3728 minutes, 37 secondswe are just running it and taking all the information that comes with it and we are just sending the result. End result is the function which actually
28:4628 minutes, 46 secondsstreams the data to our front end as the data is available. Right? Second, elastic search. Same thing we are doing.
28:5328 minutes, 53 secondsWe are running a search through the elastic search index. We have the index name here which is reviews and we are searching a query string. In the queries
29:0229 minutes, 2 secondsthe search term we are converting it to lower case to cover as much breadth as possible. And whatever characters that
29:1129 minutes, 11 secondscome before and after it, we are taking that and we are adding some default fields to enhance the search. Again, we
29:1829 minutes, 18 secondsare running it. We are executing the result and returning whatever that data comes with it. And as a response, we are
29:2429 minutes, 24 secondssaying that we are returning the stream of response as it becomes available. And in our front end, we are just reading that response as it comes through.
29:3429 minutes, 34 secondsRight? There is nothing to see in the front end side. Now, moving on. This is a demo. So let's say I want to run a
Chapter 13: Performance benchmark results
29:4229 minutes, 42 secondsquery for the keyword laptop. Now laptop and let's say I hit search. This is our elastic search results, right? How much time it took? It took around 1 second.
29:5429 minutes, 54 secondsAnd our database search it took around 3 seconds. Almost 4 seconds, but 3 seconds. Now run something else. Let's
30:0230 minutes, 2 secondssay let's say something only. and we hit search and elastic search results is
30:0930 minutes, 9 secondsalready ready in 500 milliseconds and it found around 8,000 results. And our database also found the same number of
30:1730 minutes, 17 secondsresults because to keep it fair, we are kind of keeping the search criteria the same by converting it to lower case and
30:2630 minutes, 26 secondsmatching any characters that come before and after. Because in this demo, we just want to show the speed, right? Even if
30:3330 minutes, 33 secondswe run it one more time again our elastic search results is here in 500 milliseconds and our postcrist search
30:4030 minutes, 40 secondsresults is still running and it took around 7.5 seconds for the database results to come even though the number
30:4730 minutes, 47 secondsof results same the time it takes is significantly larger in a relational database with the I like base syntax so
30:5730 minutes, 57 secondsthis is what I wanted to show where you have a use case of any kind of search or type ahead things like that you go ahead with full
31:0531 minutes, 5 secondstext search you can go with posgress full case full text search or elastic search a tools like elastic search right there's something as a backend engineer
31:1331 minutes, 13 secondsyou should have in your arsenal you don't have to master it or anything it is knowing the knowledge of elastic search is not as important as the
31:2131 minutes, 21 secondsknowledge of database knowledge of database is something you absolutely have to master you have to master how to work with databases how to optimize them
31:3031 minutes, 30 secondshow to understand indexes is every single part of it because that is something that involves almost 99% of
31:3731 minutes, 37 secondsyour codebase as a backend engineer. But elastic search is something that you can get away with just by copy pasting some
31:4431 minutes, 44 secondssnippets from any LLM or any docs. Now, of course, if you want to optimize, you have to read a little more into it. But
31:5331 minutes, 53 secondsmost of the use cases, most of the examples provided in these docs and in these snippets are pretty much more than enough to cover most of the search based
32:0232 minutes, 2 secondsuse cases. That's pretty much all about full text search, full text search, and elastic

Sync to video time
```
