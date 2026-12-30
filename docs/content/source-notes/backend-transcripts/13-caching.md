# Video 13 — Caching, the secret behind it all

- Creator: Sriniously.
- Playlist entry/source label: 13 / 13 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 1:04:23 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `40dfcee9-873c-4b8a-bcab-b94a9dab0552`), including 9 chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: Understanding caching basics
0:000 secondswhat exactly is caching to simplify it in one sentence caching is a mechanism using which we decrease the amount of
0:099 secondstime and effort it takes to perform some amount of work that is the on line explanation of what exactly is caching
0:1717 secondsand a more technical definition of that would be caching is basically keeping a
0:2323 secondssubset of some data let's say we have a primary data and when we keep a subset
0:3232 secondsnot the whole data a subset of that data depending on the uses of the data the frequency of the uses and the
0:4040 secondsprobability of the next uses time etc etc depending on a lot of parameters when you keep a subset of some data in a
0:4848 secondslocation which is faster to access which takes less time and also it is easier
0:5656 secondswhich means it is it also takes less effort so technically speaking caching is a mechanism using which we can
1:041 minute, 4 secondsdecrease the amount of time and the effort it takes to retrieve or to do some kind of operation that is a
1:121 minute, 12 secondstechnical definition of what we mean when we say caching and this single mechanism or this single technique is a
1:211 minute, 21 secondshuge factor in a lot of high performance applications so let's go through a couple of examples and understand where
Chapter 2: Google search caching example
1:291 minute, 29 secondsexactly people use caching and how does it exactly impact the performance of the
1:361 minute, 36 secondsapplication and how important it is and to give you a hint it is very important at least when it comes to high
1:441 minute, 44 secondsperformance applications which track latency in two digit micros or milliseconds okay let's take the example
1:511 minute, 51 secondsof Google pretty much all of us use or have used Google search in our browsers
1:581 minute, 58 secondsand what exactly happens when you search some query in Google let's say you type something in Google in the search bar
2:072 minutes, 7 secondsand you hit and enter and that query is processed by Google search engine they have a pretty complex algorithm and
2:152 minutes, 15 secondsworkflow which every query goes through that typically involves crawling indexing and ranking billions and
2:222 minutes, 22 secondsbillions of web pages and that whole process is pretty expensive and when we say expensive computer tionally
2:302 minutes, 30 secondsexpensive right it takes a lot of computing power a lot of CPU a lot of memory resources and etc etc and let's
2:402 minutes, 40 secondssay a query like what is the weather today and queries like these are searched millions and millions of times
2:462 minutes, 46 secondsevery day and without caching without implementing this mechanism called caching Google servers they would need
2:562 minutes, 56 secondsto recompute all the results for every single query for every single query involving the current weather of that
3:033 minutes, 3 secondslocation and which will lead to a very high latency and of course a very high server load every single query would
3:113 minutes, 11 secondsrequire going through all the index running all the ranking algorithms and fetching the results which would in turn
3:183 minutes, 18 secondssignificantly slow down the response STS now when we insert caching in this so what Google does the search engine is it
3:273 minutes, 27 secondsuses it a distributed in memory caching system to store we'll see what is in memory caching system soon but that's
3:353 minutes, 35 secondshow Google does it uses a distributed in memory casing system distributed in the sense the servers of the casing system
3:423 minutes, 42 secondsare spread across the whole world they're not just concentrated in a single location but they are spread across all over the world and those cach
3:513 minutes, 51 secondsservers they store the results whatever results are returned by all those ranking algorithms and all those
3:583 minutes, 58 secondsdifferent different algorithms that are involved in the whole uh Google search workflow they get cached or they
4:064 minutes, 6 secondsget stored in the servers and when a user searches the system first checks whether the results of that particular
4:144 minutes, 14 secondsquery let's say you search the weather in some city of India so the system checks whether the results of that is
4:234 minutes, 23 secondspresent in the cash or not if the query is cached that means it is a cash hit right that's that's what we call it's a
4:314 minutes, 31 secondstechnical term whenever we find the data that we are looking for the cash we call it a cash hit if the system finds it it
4:384 minutes, 38 secondsReturns the results instantly right uh retrieving data from a cache is very fast that's the one of the reasons we
4:454 minutes, 45 secondsuse cash in the first place right and we'll see why exactly fetching data from cash is fast as compared to our
4:554 minutes, 55 secondstraditional databases like disk based databases right which is saw in the previous video okay we'll soon get into
5:025 minutes, 2 secondsthat well for now we are just going through some examples to understand the gravity or to understand the importance of caching in different different
5:105 minutes, 10 secondsplatforms and let's say the system does not find the result right the query that the user typed that has not been typed
5:185 minutes, 18 secondsbefore so the system the cache it does not have the data so what it does it goes through the normal workflow all the
5:265 minutes, 26 secondsranking all the Sorting whatever algorithms are involved and then it takes that result and it caches it so
5:335 minutes, 33 secondsthat the next time the same user of or some other user tries to type the same query then those results can be fetched
5:425 minutes, 42 secondsfrom the cach and can be returned to the user okay that's one example taking another example let say another popular
Chapter 3: Netflix and CDN technology
5:515 minutes, 51 secondsplatform and we take Netflix how exactly does Netflix a huge and a global
5:595 minutes, 59 secondsstreaming platform which delivers different different kinds of content like movies series and animes etc etc
6:066 minutes, 6 secondshow does it deliver the content to millions of users all over the world and it steams large and when we say large it
6:156 minutes, 15 secondscan be multiple terabytes because the way these streaming platforms work is for a single video let's say for a single movie it stores different
6:236 minutes, 23 secondsdifferent resolutions let's say we have a movie called movie one then it goes through a process called
6:316 minutes, 31 secondsencoding and It prepares different different resolutions for different different devices and different different network speeds so for a high
6:406 minutes, 40 secondslevel explanation let's say it has a 1080p uh resolution and another for 720p another for 480p etc etc right and
6:506 minutes, 50 secondsdepending on your network speed and depending on which device you're trying to access the content of Netflix it
6:576 minutes, 57 secondsdynamically sends an optimiz version of that content for or that movie right so
7:047 minutes, 4 secondsthat you don't waste your bandwidth and the load gets decreased on the Netflix server also okay that's all about the
7:117 minutes, 11 secondsencoding part but talking about how does it exactly sense or delivers hundreds and thousands of terabytes of data to
7:197 minutes, 19 secondsmillions of users spread across all over the world right since Netflix is a global streaming platform and that too
7:277 minutes, 27 secondswith minimal amount of buffering and and decreasing server load so that Netflix server don't crash and the way it does
7:357 minutes, 35 secondsis it uses something called CDN and CDN also known as content delivery Network the way they work is Netflix has its own
7:447 minutes, 44 secondsservers its own originating servers let's say it's somewhere in the US right in us there is a there are different
7:527 minutes, 52 secondsdifferent data centers and different different locations where it has its own servers right and its own server racks
7:587 minutes, 58 secondswhich store the actual movies right here we have the actual movies but what it does it goes an extra mile and what it
8:078 minutes, 7 secondsdoes we have our world here let's imagine this is our whole world so at different different locations different
8:158 minutes, 15 secondsdifferent locations all over the world and those locations are of course chosen by the infrastructure that is available
8:238 minutes, 23 secondsand how much network connectivity etc etc and a lot of parameters so all over the world there are different different locations and these are called Edge
8:318 minutes, 31 secondslocations Edge locations Edge right these are called Edge locations because these servers are strategically placed
8:408 minutes, 40 secondsso that the latency of the users Connection in that region let's say there is a server in this part of the
8:488 minutes, 48 secondsworld then for this reason the latency the latency of data or whatever requests are served from the server is going to
8:578 minutes, 57 secondsbe minimal right let's say we have us somewhere here minimal as compared to all the requests going through the
9:049 minutes, 4 secondsoriginating server which is situated in us and that part of the data center serving request from all over the world
9:129 minutes, 12 secondsthen that will be a situation where all the people who are in us they will have
9:199 minutes, 19 secondslow buffering time because geographically speaking they are closer to the servers that are serving the
9:269 minutes, 26 secondscontent so of course their uh lat is going to be very less as compared to people from the other side of the world
9:349 minutes, 34 secondsright let's say from India and that is the reason this is a strategy that a lot of companies use right not just Netflix CDN or content delivery networks are
9:439 minutes, 43 secondsvery common and a lot of companies and lot of small and big companies use them to efficiently deliver different
9:509 minutes, 50 secondsdifferent content it can be video files it can be images it can be also web web pages right web pages which consist of
9:589 minutes, 58 secondsstatic asss like JavaScript HTML or css ET etc those kinds of assets are also served from different different CDN when
10:0710 minutes, 7 secondsyou use a platform like versel they also have an edge Network like this and their servers are also spread across all of
10:1510 minutes, 15 secondsthe world so when you make a request to a server to a front end app which is deployed in versal so depending on your
10:2410 minutes, 24 secondslocation that request is served from the closest region oral server to you
10:3210 minutes, 32 secondsinstead of going to the originating server right so CDN are very common and this is how Netflix the global streaming
10:4010 minutes, 40 secondsplatform serves billions and billions of users with hundreds and thousands of datab sub data every single minute using
10:4810 minutes, 48 secondsthis concept called caching the content at Edge locations right we again come to this concept called caching if you
10:5610 minutes, 56 secondsremember the definition of is called taking a subset of a primary storage and
11:0511 minutes, 5 secondsplacing it in a way that accessing data from this source is much much faster than accessing data from the primary
11:1211 minutes, 12 secondsstorage so taking the example of Netflix Netflix takes some data a subset of the data of course it does not cache all the
11:2111 minutes, 21 secondsdata of the Netflix storage in all the edge locations that would incur a lot of cost and of course a lot of resources is
11:2911 minutes, 29 secondsalso it they use a lot of algorithms machine learning algorithms depending on what type of content people of that
11:3711 minutes, 37 secondsregion are watching right they do a lot of trend analysis and lot of real time data Etc ET right a lot of computation
11:4511 minutes, 45 secondsgoes behind deciding what data what subset of the data to cach so that the
11:5211 minutes, 52 secondsamount of time and the effort can be decreased to access that data right you cannot just put
12:0012 minuteseverything in cash right that defeats the whole purpose and caching is also more expensive than storing the data in secondary storage or disk based storage
12:0912 minutes, 9 secondsand that is the reason we don't put everything in cash memory right dis storages are relatively cheaper and also
12:1712 minutes, 17 secondsoffer a lot of capacity now moving on to a third example let's take a platform called X or also previously known as
Chapter 4: Social media trending topics
12:2512 minutes, 25 secondsTwitter okay and for this you can take any social media examples so this example can be applicable to Facebook
12:3312 minutes, 33 secondsalso and you can say LinkedIn or YouTube videos etc etc right the same all these social media platforms implement the
12:4112 minutes, 41 secondssame kind of strategy for let's say if you're familiar with how Twitter the platform Works Twitter has a section
12:5012 minutes, 50 secondscalled trending topics right and what Twitter does or what x does is it
12:5712 minutes, 57 secondsidentifies trending Topics by analyzing millions and millions of Tweets in real time it analyzes all the tweets that
13:0513 minutes, 5 secondspeople are making all over the world and it extracts some kind of patterns and some kind of Trends and it calculates
13:1313 minutes, 13 secondsand that calculation is very expensive it takes a lot of uh machine learning based algorithms it takes a lot of gpus
13:2013 minutes, 20 secondsand a lot of infrastructure right and it also involves processing a large amount of data terabytes and terabytes of data
13:2813 minutes, 28 secondsbecause we are talking about about analyzing tweets of people millions and billions of people all over the world so that is the reason to avoid doing this
13:3613 minutes, 36 secondscomputation of this large amount of data and to use this much amount of resources to avoid doing that again and again
13:4413 minutes, 44 secondsbecause every time let's imagine if Twitter did all this calculation every time some user went to the trending
13:5213 minutes, 52 secondssection of the then of course the server will crash in minutes or seconds because there are like billions of people and
13:5913 minutes, 59 secondsif even half of them are trying to access the trending section and every user triggers this calculation this
14:0614 minutes, 6 secondsexpensive calculation of course the server cannot handle that and they will crash so what Twitter does of course to
14:1314 minutes, 13 secondsavoid doing this computation this heavy computation for each request it cashes it okay and by now you can see the
14:2214 minutes, 22 secondspattern right every time there is a situation where it's either about doing a lot of heavy
14:2914 minutes, 29 secondscomputation or heavy amount of data when we have situations like this when we want to avoid doing a lot of computation
14:3814 minutes, 38 secondsagain and again and when we want to avoid sending large amounts of data to a lot of users these are the two scenarios
14:4614 minutes, 46 secondsthe common two scenarios when caching comes into play right so coming back to the Twitter example Twitter caches all
14:5414 minutes, 54 secondsthese trending topics because for a trend to change in a particular region right let's say you are in some country
15:0215 minutes, 2 secondsand that country has ongoing elections so elections being the trending topic in Twitter is not something which is
15:1115 minutes, 11 secondssubject to change in let's say seconds or minutes right at least it will stay in trending section for a couple of
15:1815 minutes, 18 secondshours or a couple of days and that is the reason since it is not dynamically changed it is not subject to minutes and
15:2715 minutes, 27 secondshours of change that that is the reason it is very safe to cach the trending section of Twitter so what Twitter does
15:3515 minutes, 35 secondsit takes all this data all this millions and billions of tweets and every few minutes so we of course we cannot know
15:4315 minutes, 43 secondswhat is the exact algorithm or what is the exact duration that Twitter does all this computation or what computations exactly Twitter does but taking a rough
15:5315 minutes, 53 secondsestimation for the sake of this example every few minutes every few minutes Twitter takes all these data from different different regions and it
16:0116 minutes, 1 secondexecutes different different algorithms okay on a very high level speaking different different machine learning algorithms and Trend detection algorithms and a lot of those
16:1016 minutes, 10 secondscomplicated stuff and it stores them in a inmemory cash something like that is we'll see what are some famous and
16:1916 minutes, 19 secondspopular in memory cache Technologies but red is is one of them and it is very
16:2616 minutes, 26 secondsfamous so let's imagine calculates all these trending topics and it stores it in an inmemory key Value
16:3316 minutes, 33 secondsStore based database like redis and when the users request it then it takes that
16:4016 minutes, 40 secondsdata from the cache instead of computing all of that again it takes that data from the cache and sends the user and that is the reason the moment you open
16:4816 minutes, 48 secondsyour phone you get that data instantly you do not see any kind of delay right you do not see any kind of significant
16:5616 minutes, 56 secondsloading time of course if you have a very bad internet connection you'll see loaders and all but if you have a generally fast internet connection it's
17:0417 minutes, 4 secondspretty fast the whole UI interaction and with those three examples we kind of have a pattern here that every time we
Chapter 5: Network level caching in depth
17:1217 minutes, 12 secondswant to avoid doing some kind of heavy computation or some kind of heavy data
17:2017 minutes, 20 secondswhen we want to avoid these two kinds of situation we resort to what we call as caching and now that we know caching is an important concept and it is is
17:2917 minutes, 29 secondsimplemented everywhere so on a high level and since we want to limit the context to especially backend
17:3717 minutes, 37 secondsengineering something all the concepts that you as a backend engineer are going to deal with on your day-to-day life or
17:4417 minutes, 44 secondson your day-to-day development because of that we want to limit the context of caching because if you go around and
17:5117 minutes, 51 secondsstart to find the use the implementation of caching in different different context starting from Hardware to
17:5817 minutes, 58 secondsSoftware to browsers etc etc it's going to take a lot of time and of course it
18:0418 minutes, 4 secondsis very good to have that knowledge but it is very difficult to cover all of that in a single video so we'll keep it
18:1418 minutes, 14 secondsrelevant on a high level when we talk about caching you will see three levels of caching at least you'll notice these
18:2118 minutes, 21 secondsthree caching more frequently as compared to other kinds of caching as a backend engineer those three are first
18:2718 minutes, 27 secondsis Network level second hardware and third is software based it's not purely
18:3418 minutes, 34 secondssoftware based of course software based caching also uses Hardware based caching to provide the performance but it's
18:4218 minutes, 42 secondscalled software based caching because of the interaction and because of the the means of interaction you'll be dealing with some kind of Library some kind of
18:5018 minutes, 50 secondssoftware to interact with this cash that's why it's called software based caching but it's of course not purely software based caching it is it works
18:5918 minutes, 59 secondswith the hardware based cache okay now going into each of that let's start with network cache so inside Network cache
19:0719 minutes, 7 secondsalso there are different different use cases a lot of use cases of caching but the two major ones that you'll see
19:1319 minutes, 13 secondsfrequently are the first one is CDN as I just explained in the Netflix example
19:2019 minutes, 20 secondshow Netflix serves and delivers all these heavy terabytes and terabytes of content to uses all of the world there
19:2919 minutes, 29 secondswe discuss CDN briefly so here we'll go a little more deep into CDN and the second thing is DNS DNS is also
19:3819 minutes, 38 secondssomething we use a lot every day you don't really notice the use but it is happening right and caching is also a
19:4619 minutes, 46 secondsvery important part when it comes to DNS quaring so let's explore these two things which fall under Network level caches so first one is CDM also known as
19:5519 minutes, 55 secondscontent delivery Network the whole idea of CDN or content delivery networks are to Cache content on servers that are
20:0420 minutes, 4 secondsgeographically as I said geographically closer to the end users that's why they are also called Edge nodes or Edge
20:1220 minutes, 12 secondsservers or Edge Computing any kind of edge word that you notice that basically means it is happening in a server that
20:2020 minutes, 20 secondsis closest to you instead of a single server or single servers in a particular region or the originating server right
20:2920 minutes, 29 secondsthe CDN make use of this concept that the content will be stored they will be cached and served from the servers that
20:3720 minutes, 37 secondsare closest to the users to minimize the amount of latency and minimize the
20:4420 minutes, 44 secondsamount of computation or the amount of resources of the originating server now on a high level this is how CDN work so
20:5320 minutes, 53 secondslet's imagine a user makes a request and it requests for some kind of resource a
20:5920 minutes, 59 secondsresource like an image or a video or a web page right some kind of resource by
21:0821 minutes, 8 secondsentering a URL in the browser okay that's how we typically access some kind of data over the internet right through
21:1521 minutes, 15 secondsthe URL of our browser and that browser that browser sends a DNS query to
21:2221 minutes, 22 secondsresolve the domain name whatever the domain name that we have typed of that image of that video or that web page the
21:2921 minutes, 29 secondsbrowser sends a DNS query to resolve that domain name into an IP address because that's the use case of DNS right
21:3721 minutes, 37 secondsDNS names take domain names and convert them into IP addresses so that our browsers can access the actual location
21:4521 minutes, 45 secondsof the server right now next what happens the CDN domain name system the
21:5121 minutes, 51 secondsCDN DNS system routes that particular request to the nearest po po is also
21:5921 minutes, 59 secondscalled as point of presence and it is just a fancy term it just basically means a particular region where there
22:0622 minutes, 6 secondsare multiple Edge servers these servers that we are seeing here there are multiple Edge servers in a particular region and that concentrated region is
22:1522 minutes, 15 secondscalled po or point of presence for that region right PO is just a collection of multiple Edge servers for a particular
22:2322 minutes, 23 secondsregion now what happens the CDN DNS system it routes the request to the nearest po right the nearest region
22:3222 minutes, 32 secondswhich has multiple Edge servers so that it can serve the content right so that is the responsibility of the DNS system
22:4022 minutes, 40 secondsbecause that's why DNS is a very important component when it comes to CDN and it routes the request depending on
22:4722 minutes, 47 secondsmultiple parameters parameters like users geographic location right and the network conditions what whether the user
22:5522 minutes, 55 secondshas a stable internet connection or it has a bad internet connection if it has a bad internet connection depending on that it might route to a different po or
23:0323 minutes, 3 secondsdifferent Edge server so because this Edge server may only have the content of the highest quality let's say you have a
23:1023 minutes, 10 secondsbanned internet connection and this particular po or point of presence this only has 1 1080 pixel formats of the
23:1823 minutes, 18 secondsvideo right this is just a rough example so depending on your network condition the DNS system the the CDN DNS system it
23:2723 minutes, 27 secondswill check that since you have a batter internet connection it will route it to a pop which has videos of lesser
23:3423 minutes, 34 secondsqualities so that you can load that resource with minimum amount of
23:4023 minutes, 40 secondsbuffering okay for example if a user in New York requests a particular resource
23:4723 minutes, 47 secondsan image or video or web page the CDN the CDN system will direct the request to your poop near New York right that's
23:5623 minutes, 56 secondshow the requests are routed to the nearest po using DNS next what happens
24:0324 minutes, 3 secondsthe Ed server once it reaches the PO which basically means a collection of Ed servers now here what happens it checks if the requested content that particular
24:1224 minutes, 12 secondsvideo that particular web page or image or whatever that is whether it is in the cach or not if if it is already cached
24:2024 minutes, 20 secondsor not depending on that it is either a cash hit or a cash M so as I already
24:2624 minutes, 26 secondssaid if whatever we are looking for if it's already in the cash then we call it a cash hit if it's not then it's called
24:3424 minutes, 34 secondsa cash Miss if it is a cashit it finds the resource and it just sends the request to the user right it is the
24:4024 minutes, 40 secondshappy path but if it is a cash Miss what happens the content is not in the cache
24:4624 minutes, 46 secondsso the edge server whatever Edge server that is handling this particular request
24:5424 minutes, 54 secondsit fetches it from the originating server let's say the originating server are somewhere in us right and the user
25:0125 minutes, 1 secondis in India so it is the responsibility of that as server to fetch it from the US servers the originating server where
25:0925 minutes, 9 secondsthe actual resource is present of course the cash also has the copy of the resource it is not a fake resource but all the resources basically we are
25:1725 minutes, 17 secondstalking about originating servers have all the resources so that CDN can fetch from them and serve users the content
25:2425 minutes, 24 secondsand that's how typically a CDN a Content delivery Network Works using DNS and point of presence and originating
25:3125 minutes, 31 secondsservers and all these buzzwords CDs also use a concept called TTL time to live right so depending on that they decide
25:3925 minutes, 39 secondshow long to keep a particular piece of content so usually companies decide some kind of fair duration right this content
25:4725 minutes, 47 secondsshould only be cached for the next few hours because after that it might have a new version or there might be Regional changes etc etc right so it is a safe
25:5725 minutes, 57 secondsdefault so that after this amount of time if a new request comes then instead of serving the old content it fetches
26:0526 minutes, 5 secondsfrom the originating server takes the fresh content and serves it with a new TTL time to right the way typical CDN
26:1326 minutes, 13 secondsworkflow works and it is considered as a network level cache the Second Use case of caching when it comes to network
Chapter 6: DNS caching layers
26:2226 minutes, 22 secondslayer is DNS DNS queries it they also make heavy uses of caching to minimize
26:3026 minutes, 30 secondsthe latency of all the DNS queries that are happening from billions and billions of users at the same time so let's imagine another user scenario so that
26:3926 minutes, 39 secondsit's easier to keep track of how DNS actually works and where exactly does it actually implement the caching workflow
26:4726 minutes, 47 secondsso let's imagine a user enters something in the URL let's say a domain name example.com right in their browser and
26:5626 minutes, 56 secondsthey press enter what happens the first thing on we are just only focusing on the DNS part of course when you type something in your url bar a lot of
27:0427 minutes, 4 secondsthings happen but we'll be focusing on just the DNS part right so the users divides so after you hit enter the users
27:1327 minutes, 13 secondsdevice whatever the device it is the laptop or the smartphone it sends a DNS
27:1927 minutes, 19 secondsquery and it sends it to a recursive resolver it's a technical term we'll see what it means it sends the DNS query to
27:2727 minutes, 27 secondsa recursive resolver and this resolver is typically provided by the users ISP ISP basically means whatever
27:3627 minutes, 36 secondscompany it is you are taking your internet connection from so if you're from India it could be Gio it could be act or it could be AEL right so that is
27:4427 minutes, 44 secondsyour ISP now this resolver this recursive resolver this is provided by your ISP your internet service provided
27:5227 minutes, 52 secondsor it could also be provided by some third partyy DNS providers like Google has a public DNS provider or Cloud flare
28:0028 minutesalso as a public public DNS provider etc etc right so it can be either of that it can be your ISP or it can be a public
28:0728 minutes, 7 secondsDNS provider like Google or Cloud flare now second thing what happens the DNS query is routed to your recursive
28:1428 minutes, 14 secondsresolver which can be in your ISP or a public DNS Server Like Google or Cloud flare it does not matter we'll see what
28:2228 minutes, 22 secondsexactly happens once the query reaches the recursive resolver the recursive resolver it does the following steps
28:2928 minutes, 29 secondsfirst thing what it does it first checks the local cache to see if it already has
28:3628 minutes, 36 secondsthat particular IP right some random IP it checks once it has the query it checks whether it already has that
28:4528 minutes, 45 secondsparticular IP cached in its local system when you say local it means without accessing a remote storage or anything
28:5228 minutes, 52 secondslike that in its local uh primary storage or secondary storage dis based stage whatever right in its own system
29:0129 minutes, 1 secondit checks whether it has the entry for this IP in its local cach or not depending on that either it is a cash
29:0729 minutes, 7 secondshit or a cash Miss if it is a cash hit the resolver immediately Returns the result and what is the result in this
29:1529 minutes, 15 secondscase we the DNS query was to check what is the IP of example.com so it checks
29:2129 minutes, 21 secondswhether example.com is in its local cach or not if it does then finds the corresponding IP address add and it
29:2929 minutes, 29 secondsreturns it to the user to our browser or to our smartphone whatever it is right but if it is a Miss if it did not find
29:3729 minutes, 37 secondsit in its local cache it sends that query to other resols what are these other resols we proceed to the third
29:4529 minutes, 45 secondsstep here right if it does not have the result if it if it does not have the corresponding IP address for that
29:5229 minutes, 52 secondsparticular domain example.com it misses it here it is a cash Miss and it queries other resolvers and it is called quering
30:0130 minutes, 1 secondthe root server okay there are a lot of root servers I think 13 or 14 I don't know the exact figure but these are called root servers okay there are
30:1030 minutes, 10 secondsmultiple root servers spread all over the world and they don't necessarily have the particular IP then they don't
30:1830 minutes, 18 secondshave the result for what is the IP address of example.com but what they do have is they have the address of the top
30:2630 minutes, 26 secondslevel domains right top level domains like doco Doin etc etc they have the
30:3530 minutes, 35 secondsaddresses or referrals for these top level domains or these top level domain servers okay we are talking about other
30:4330 minutes, 43 secondsservers now now since it is example.com it sends the address or the reference of
30:5030 minutes, 50 secondsthe Doom top level server next you proceed it reaches the top level server
30:5630 minutes, 56 secondsfor Doom okay the TLD TLD for the do top
31:0331 minutes, 3 secondslevel domain right and from there that also does not have the IP address of example.com of course then this sends
31:1331 minutes, 13 secondsthe address for the authoritative called authoritative name server for
31:2031 minutes, 20 seconds[Music]
31:2131 minutes, 21 secondsexample.com it has the address for the authoritative name server for example.com and it sends the address of that then
31:3031 minutes, 30 secondswhat happens the recursive resolver right we are still talking about the recursive resolver which has the responsibility of finding the IP address
31:3831 minutes, 38 secondsof this particular domain name and it is called recursive because it goes deep and deep and deep into different
31:4631 minutes, 46 secondsdifferent servers until it finds the IP address that's why it's called a recursive resolver okay and at last we
31:5331 minutes, 53 secondsreach the actual authoritative name server for example.com and from there we can take the IP address whatever IP address it is can take that and it
32:0232 minutes, 2 secondsreturns it where exactly caching comes into play here DNS heavily depends on caching because of how much of work it
32:0932 minutes, 9 secondsis to recursively reach out to different different servers and finally get the IP that's the reason DNS heavily depends on
32:1632 minutes, 16 secondscaches so that it does not have to do all this work for every single request so that it has some kind of local cash which it can use for further request it
32:2532 minutes, 25 secondsonly wants to do it once for a certain amount of time right so most operating systems it can be Windows or Mac or
32:3332 minutes, 33 secondsLinux maintain some kind of local cach for DNS okay and when a user request a
32:4032 minutes, 40 secondsparticular domain the OS the operating system checks its local cash first okay
32:4732 minutes, 47 secondsbefore it goes to your ISP the recursive resolver etc etc it checks its local cache if it can find it then it skips
32:5632 minutes, 56 secondsgoing to the query resolver the recursive resolver and immediately finds the IP address and goes to that and whatever the normal browser flow is then
33:0533 minutes, 5 secondsthe next level if it does not find the entry for that particular domain then the next level of cach is browsers of
33:1433 minutes, 14 secondscourse browsers most of the modern web browsers like Chrome Firefox they maintain their
33:2133 minutes, 21 secondsown DNS cache okay after our operating system the next hierarchy the next level of caching is implemented by our
33:2933 minutes, 29 secondsbrowsers they have their own local cach or DNS so that if our operating system cannot provide the corresponding IP
33:3733 minutes, 37 secondsaddress browsers also try to maintain their own cash they check if they have the IP address of a particular domain
33:4433 minutes, 44 secondsfrom some previous request if it does then they can skip going to the recursive query resolver and they can imediately access the website that's the
33:5333 minutes, 53 secondsnext level the next level of cash is from the resolver the the recursive resolver that we talked about which recursively tries to find the IP address
34:0234 minutes, 2 secondsuntil it finds it in some server whether it is the root server the authoritative name server or whatever right that
34:0934 minutes, 9 secondsrecursive resolver which is provided either provided by ISP or something like
34:1534 minutes, 15 secondsGoogle public DNS or Cloud flare right these components they which are known as
34:2334 minutes, 23 secondsrecursive resolvers they also maintain their own cash so that if for some request they can find the corresponding
34:3234 minutes, 32 secondsentry they can immediately return it so that they can skip going to all these different different servers to find the
34:3834 minutes, 38 secondsIP address and beyond that also when we talked about authoritative name servers they also have some kind of cache not
34:4734 minutes, 47 secondsall of them implemented but some of them do and using which they can also skip going to skip making further request to
34:5434 minutes, 54 secondsfurther servers right so as you can see DNS also implements caching heavily in multiple layers next we have is the
Chapter 7: Hardware and in-memory caches
35:0235 minutes, 2 secondshardware level caching so if you are from a computer science background You' be already familiar with all these Concepts what is L1 cache what is L2
35:0935 minutes, 9 secondscache L3 cache what is main memory what is hard dis etc etc so caching is also
35:1635 minutes, 16 secondsimplemented at Hardware level to make computations faster and to make a lot of CPU level operations faster so on a high
35:2435 minutes, 24 secondslevel without going into too much technical side of it you can see that we have here our CPU chips which do the
35:3135 minutes, 31 secondsactual processing then we have multiple layers of caches we have the L1 cach here and the L2 cache and we also have
35:3935 minutes, 39 secondsthe L3 cache which is a memory unit which is shared between different different caches right this memory is shared between different different CPU
35:4735 minutes, 47 secondsunits then we have the Ram or random access memory which is also called as the main memory and then we have the
35:5635 minutes, 56 secondssecondary storage hard disk and Network CS Etc ET so what exactly happens CPU keeps these memory units also called as
36:0436 minutes, 4 secondsL1 cach L2 cach and L3 cache so that it can cast some of the repeated computations or some data which are
36:1236 minutes, 12 secondsfrequently used or which are going to be used say to give an example if you are familiar with the concepts of arrays the
36:2036 minutes, 20 secondsreason arrays are a very good data structures for sequential accesses whenever you start traversing the
36:2736 minutes, 27 secondselements of the array from a particular direction let's say you have 1 2 3 4 5 here the moment you start traving here
36:3636 minutes, 36 secondsCPUs or different different Computing units inside your processing units what they do through different predictive
36:4436 minutes, 44 secondsalgorithms they take the entire memory unit and they put it in some cache right can be L one cach L2 cach depending on
36:5336 minutes, 53 secondsthe predictive algorithm and that's the reason accessing elements sequencially in an array is a very fast operation
37:0037 minutesbecause of predictive algorithms of the processing unit that is just one examples of how harder level cach works
37:0737 minutes, 7 secondsthe thing that we want to focus here is this part the random access memory or the main memory it's considered and
37:1637 minutes, 16 secondswhenever we talk about major caching Technologies say redis or M cached these
37:2337 minutes, 23 secondsare called inmemory key Value Store based databases and they are called inmemory databases
37:3037 minutes, 30 secondsbecause they store data in your main memory or the random access memory and it is called Random Access Memory
37:3837 minutes, 38 secondsbecause compared to hard dis or ssds in which you can access the data in a mechanical way so if we take hard dis
37:4737 minutes, 47 secondsfor example there is some kind of head which revolves around the dis and it finally finds the data it it is a
37:5437 minutes, 54 secondsmechanical operation and compared to that main memory or Random Access Memory it has a bunch of capacitors and all and
38:0338 minutes, 3 secondsthrough the use of electrical signals and with the direct access of different different parts of the memory addresses
38:1138 minutes, 11 secondsthrough their addresses it can directly access the data with a single electrical signal and that is the reason it is
38:1738 minutes, 17 secondscalled random access memory which means it does not matter from what direction you try to access the data the speed and
38:2538 minutes, 25 secondsthe time is going to be the almost constant that's why it's called a random access memory and it is very fast
38:3338 minutes, 33 secondsto access data from this part of the memory but the problem is we don't have random access memory or the main memory
38:4138 minutes, 41 secondsin abundance even though we have speed at our disposal when it comes to Random Access Memory they have limited capacity
38:4938 minutes, 49 secondsand also they are volatile in nature which means whenever you turn off your power whatever whatever data is stored
38:5838 minutes, 58 secondsin random access memory it goes away right it clears it start fresh whenever you start your computer right because of
39:0639 minutes, 6 secondstheir volatile nature and because of the way they are created at least from the harder level they are created with the
39:1339 minutes, 13 secondstradeoffs that we are trading of nonvolatility and capacity for Speed right so that's the reason we cannot
39:2239 minutes, 22 secondscompletely replace a hard disk or our traditional disk based St with random access memory right they have their use
39:3039 minutes, 30 secondsthey are fast when it comes to data access and data retrieval but they are not a replacement for our secondary storage okay storing data in secondary
39:3939 minutes, 39 secondsstorage is permanent permanent permanent in the sense they are not volatile does not matter whether your program is
39:4639 minutes, 46 secondsaccessing it or not whether your computer is on or not the data persists there because it is physically writing the data in the disk right that is the
39:5539 minutes, 55 secondsreason hard disk or second disc storage have their use and primary storages have their own use primary storage have very
40:0340 minutes, 3 secondsfast data access time and secondary storages have slower data access but they provide the safety of persistence
40:1140 minutes, 11 secondsand that is the reason Technologies like redis or mcast these databases they make
40:1940 minutes, 19 secondsuse of this random access memory or the main memory to store their data and behind the scenes for persistence they make use of the secondary storage so
40:2940 minutes, 29 secondswith some kind of mechanism when the program starts off they take the data from the secondary storage and load it in the main memory again so that you
40:3740 minutes, 37 secondshave your data persistence but when you retrieve it you retrieve it from the primary memory right is the responsibilities of these
40:4440 minutes, 44 secondsprograms that is M cach or whatever caching technology the in memory caching technology that you are using is there responsibility to implement persistence
40:5440 minutes, 54 secondsEtc with the secondary storage but when we are talking about accessing the data whether retrieving it or modifying it it
41:0241 minutes, 2 secondshappens with the primary memory right that's the reason data access operations from these databases are very
41:1041 minutes, 10 secondsfast and finally coming back to the context of backend development Technologies like redis or mcast or if
41:2041 minutes, 20 secondswe are talking about Cloud Technologies then Technologies like AWS elastic cache these come into play they provide some
41:2841 minutes, 28 secondskind of storage and that storage is based on the primary memory and that's the reason data access operations are
41:3541 minutes, 35 secondsvery fast we call these Technologies in memory key value based no SQL databases right there are four
41:4441 minutes, 44 secondscomponents here the first thing we already saw they are called inmemory based databases because they as compared to traditional databases like Po gra or
41:5341 minutes, 53 secondsMySQL they are not stored in diss right second the storages they are stored in Ram or primary storage that's the reason
42:0142 minutes, 1 secondthey are very fast right that's why they are called inmemory databases the second thing is key value based as compared to traditional databases relational
42:1042 minutes, 10 secondsdatabases which have very strict schema and you have to create tables and you have to create rows etc etc right
42:1942 minutes, 19 secondsinstead of that here the data structures are pretty simple you have keys and you have values you have a particular key
42:2642 minutes, 26 secondsand for that key you can store anything it can be a list it can be a Json it can be a string number ET different different Technologies offer different
42:3442 minutes, 34 secondsdifferent data types so we won't go deep into that you can do your own research for that and that's the reason they are called key value based no SQL databases
42:4342 minutes, 43 secondsright they don't enforce the strictness of traditional SQL databases and that's about the name now since we are talking
Chapter 8: Caching strategies and eviction
42:5042 minutes, 50 secondsabout databases like this which we use in our day-to-day backend development there are two types of caching
42:5742 minutes, 57 secondsstrategies caching strategies the first one is lazy caching or also known as
43:0543 minutes, 5 secondscash aside and the second one is known as write through and surprisingly we have already talked about this so we
43:1243 minutes, 12 secondswon't go very deep into this all in all lazy caching basically means let's say there is a client and it is requesting
43:2143 minutes, 21 secondssome resource so that server checks whether that resource is present in the cash not if it is then it returns that resource
43:3043 minutes, 30 secondsif it is not it fetches it from a different storage right some kind of primary storage and it fetches it it
43:3843 minutes, 38 secondsgets the data it stores it in the cash and then it Returns the result to the client so that the next time the client makes that request or some other client
43:4643 minutes, 46 secondsmakes that request it again checks and it finds that in the cash and it returns it that's why they are called lazy caching you don't proactively cash
43:5543 minutes, 55 secondsthings by predicting from client interaction or patents etc etc you just cash it when someone actually requests
44:0344 minutes, 3 secondsit that's why they're called lazy caching and it is a pattern that is very famous in a lot of different different context in backend development the
44:1144 minutes, 11 secondssecond one is called Write through caching it is more about the cash updation strategy which basically means every time something changes right every
44:2044 minutes, 20 secondstime there is a post call or put call or patch call where you are actually changing some resource or creating some
44:2744 minutes, 27 secondsresource in the database in your primary storage what you do you make the change for that resource in your database you
44:3544 minutes, 35 secondsmake the data as query at the same time in the same API call in the same execution flow you also make the same change in your cache so that the next
44:4344 minutes, 43 secondstime the request comes you can serve it from the cash and which also means all your operations all your right operations bring more overhead because
44:5344 minutes, 53 secondsat the same time you have to update the database and the cache at the same time time but the advantage here is your cash
45:0145 minutes, 1 secondis always fresh right it is never expired you never serve old data since you update the data in the database and
45:0945 minutes, 9 secondsthe cash at the same time your cash is always fresh so those are two major strategies that you will see frequently
45:1645 minutes, 16 secondsin your day-to-day development the next major component when we are talking about Technologies like redis or MC is
45:2445 minutes, 24 secondsthe eviction policy something else that we should be aware of is the eviction policy and what it means is when you
45:3345 minutes, 33 secondshave a cash as we already know that in memory caches like redis they use primary storage or the random access
45:4145 minutes, 41 secondsmemory which is limited in capacity as compared to the secondary storage so it is pretty obvious that at one point we'll run out of memory or if we are
45:5045 minutes, 50 secondsusing a manage storage like a elastic cash right so they have a storage limit right in these conditions we are bound
45:5845 minutes, 58 secondsto run out of memory at some point and at that point we have to decide that we want to delete data from our cache right
46:0646 minutes, 6 secondsof course from the initial part of the video we have already discussed that cash is only a subset of the data which is frequently accessed which is store in
46:1546 minutes, 15 secondsa different location so that the retrieval is fast right so the keyword to focus here is a subset of the primary
46:2246 minutes, 22 secondsstorage right we cannot store all of the primary storage to cash and that is the reason we have to decide that at some point we have to let go of some data so
46:3146 minutes, 31 secondsthat the new data can be stored new data which are more important which have higher priority than whatever the old
46:3846 minutes, 38 secondsdat ties and that's why we have the eviction policies eviction policies basically means you decide how are you getting rid of the old data so that new
46:4746 minutes, 47 secondsdata can be stored in the cach so a couple of strategies are the first one is no eviction and this basically means
46:5446 minutes, 54 secondsyou do not configure any eviction policy the next time you try to insert data into the cache you get some error that the memory is full right does not make
47:0347 minutes, 3 secondsany sense but if you have not configured any eviction policies then the configuration is called No eviction the
47:1047 minutes, 10 secondssecond one is lru also known as least recently used this algorithm basically
47:1647 minutes, 16 secondschecks that which pieces of data are least recently used basically means if there are other data points let's say we
47:2547 minutes, 25 secondshave 1 2 3 4 four keys in the cache and now the memory is full right and the
47:3347 minutes, 33 secondsdatabase or something like that is they keep track of when was the last time a particular key was accessed let's say
47:4147 minutes, 41 secondsthis key was accessed today and this is also accessed today this is also accessed today but this was accessed
47:4847 minutes, 48 secondsyesterday now when a new data point comes across let's say we want to store Key five when five comes across and this
47:5647 minutes, 56 secondscash is full this has to make space for five and in this situation if we have configured least recently used eviction
48:0448 minutes, 4 secondspolicy what it does it checks which is the data point which is the oldest accessed data point and since four was accessed yesterday and all the other
48:1248 minutes, 12 secondsones were accessed today only it selects this that you will go out and five will go in this is what we mean when we say
48:2048 minutes, 20 secondsleast recently used or lru cash eviction policies third we also have lfu which means least frequently used so going
48:2848 minutes, 28 secondsback to the earlier example forget over the time let's say okay we have four Keys 1 2 3 4 and five comes across now
48:3748 minutes, 37 secondsinstead of tracking when was the last time this key was accessed it also tracks what is the frequency of the axis
48:4448 minutes, 44 secondslet's say one was accessed five times and we are talking about so far right one the key number one was accessed five
48:5348 minutes, 53 secondstimes so far and two has been accessed 10 time then we have three six and four
49:0049 minuteswas accessed let's say 23 times right some random numbers now when five comes across it checks which is the data point
49:0949 minutes, 9 secondsis least frequently used which means the access frequency is the least so if you
49:1649 minutes, 16 secondscheck this one the key one was was accessed the least number of times right
49:2349 minutes, 23 secondsthe five the other time the other keys are being accessed more frequently and that is the reason it it selects one and
49:3149 minutes, 31 secondssays that you will go out and five will go in that's what we mean when we say least frequently used cash eviction
49:3849 minutes, 38 secondspolicy then we also have TTL time to live based eviction policy which basically means in redis we can
49:4549 minutes, 45 secondsconfigure what is the TDL time to live for different different keys right so depending on that a particular key can
49:5349 minutes, 53 secondsbe invalidated automatically depending on the TTL time to okay and that can also be part of the eviction policy so
50:0150 minutes, 1 secondin the same scenario when five comes in it checks that which of these keys have the lowest amount of TTL so which key is
50:1050 minutes, 10 secondsgoing to be expired soon right depending on that it selects that key and takes it out and inserts the new key and that's
50:1950 minutes, 19 secondswhat we mean when we say time to leave TTL based eviction policy and that's pretty much all you need to know when it comes to the technicality of in memory
50:2750 minutes, 27 secondscaches like red and all rest of it is pretty straightforward you take whatever compatible library is available in your
50:3550 minutes, 35 secondscorresponding programming language let's say nodejs has node redis or something something so depending on that you just
50:4350 minutes, 43 secondsuse the library it's not very complex you provide a key you provide a value you store it and you when you want to retrieve it you provide the key and you
50:5250 minutes, 52 secondsget the value right it is pretty straightforward it has no complexities like like SQL queries and aggregation etc etc it's pretty simple to access
Chapter 9: Practical use cases for caching
51:0151 minutes, 1 secondright but all this technical familiarity with how the technology Works behind the scenes what are the major components it
51:0851 minutes, 8 secondshelps you make sense of the whole thing and make better decisions etc etc so now that we have discussed all the
51:1651 minutes, 16 secondstechnicalities of inmemory databases like red is mcast let's see some examples what are some use cases where do we actually use Technologies like
51:2551 minutes, 25 secondsredis the in memory databases and a typical backend engineering workflow and one of the major use cases is database
51:3451 minutes, 34 secondsDB query so let's take an example that you have an SQL query which has a lot of joints and it tries to join a lot of
51:4351 minutes, 43 secondstables it does a lot of aggregation right and finally it ends up with a few rows it is a very compute intensive
51:5251 minutes, 52 secondsoperation because you have a large data set let's say millions and millions of rows and it is a very compute intensive
51:5951 minutes, 59 secondsdata set and you have through monitoring you have noticed that this particular API which calls this particular database
52:0852 minutes, 8 secondsquery it is hit pretty frequently right it is let's say in your landing page or in your dashboard page and a lot of users are hitting this API and it is
52:1652 minutes, 16 secondsputting a lot of load in your database so what you can do you can take that particular query in the next line what you can do you can cach the result with
52:2552 minutes, 25 secondssome detail time to live you can say that for the next 1 hour cash this result and when the next request comes check if the result is present in the
52:3352 minutes, 33 secondscach then serve it from there otherwise do the calculation once and store it in the cache and whenever some other
52:4052 minutes, 40 secondsmodification happens you can manually change the cache or you can delete it or you can handle it accordingly right then
52:4852 minutes, 48 secondswhenever users hit that particular API instead of putting the load on the DB you can directly serve that particular
52:5652 minutes, 56 secondsuh result of the query from a cash right that is a good example right whenever you have a very compute intensive
53:0353 minutes, 3 secondsdatabase operation and it is it is being called pretty frequently then you can cach that result to save some Computing
53:1153 minutes, 11 secondstime save some resource and to reduce the latency of the API call also to take some real world examples e-commerce
53:1953 minutes, 19 secondswebsites like Amazon they also cast product details prices and inventory data etc etc to avoid querying the
53:2853 minutes, 28 secondsdatabase for every single request so imagine there is some sale going on for a Macbook and all and if Amazon did not
53:3653 minutes, 36 secondscash the details of a Macbook for that particular product then during the
53:4253 minutes, 42 secondsperiod of the sale millions of users hit that particular web page and the fetching the image of the MacBook or
53:5053 minutes, 50 secondsfetching all the product description of the MacBook these are all database operations right and the database will get a million requests and that puts
53:5953 minutes, 59 secondssignificant load on the database and for no reason because a information like product details for a Macbook it does not change very often right so it is a
54:0854 minutes, 8 secondsvery good candidate for caching so that's the reason websites like Amazon platforms like Amazon they cash static
54:1754 minutes, 17 secondsdata like product details prices in some cases so that they can reduce the load in the database and the database can
54:2554 minutes, 25 secondsactually to do the important stuff instead of serving the static content like product details the same way social media platforms say like Twitter or
54:3454 minutes, 34 secondsFacebook they cach user profile data user profile data is not something that changes very often right maybe a couple
54:4154 minutes, 41 secondsof times in a year right that's the reason they serve they cach the user profile data so that every time that data is fetched that is served from the
54:5054 minutes, 50 secondscash instead of from the database imagine if it is a social media profile of some celebrity in that case that
54:5754 minutes, 57 secondsparticular page and that particular API of patching the user profile details of that celebrity that might get hit let's
55:0455 minutes, 4 secondssay a thousand times per day right or if they have an upcoming movie maybe a million times a day in that case putting
55:1455 minutes, 14 secondsall that load on the database does not make much of a sense since that user profile information is pretty static most of the times it can serve that
55:2255 minutes, 22 secondscontent from cash right and even if the user makes some change they can invalidate the cach and put the new
55:2855 minutes, 28 secondsentry but it is a pretty read heavy operation as you can see from the pattern and whenever we have a read heavy operation and the right is pretty
55:3755 minutes, 37 secondsinfrequent we can make use of caching okay so database caching database query caching is one of the primary examples
55:4455 minutes, 44 secondsof when we use Technologies like redis or in memory databases the second one is
55:5155 minutes, 51 secondssession storing session so if you have watched the authentication video in this playlist you might be aware of this in a
55:5955 minutes, 59 secondstypical authentication flow after a successful authentication a session token is generated for that particular
56:0556 minutes, 5 secondsuser and that session token is stored in some kind of storage right and ideally it is stored in redis or a inmemory
56:1456 minutes, 14 secondsdatabase so that every time the user makes a request or an API call we have
56:2156 minutes, 21 secondsto fetch that session information from somewhere right if did not use redis we'll have to fetch that from our database and as you already know
56:3056 minutes, 30 secondsfetching data from random access memory or primary memory or in this case cash like redis is much much faster than
56:3856 minutes, 38 secondsfetching data from a database and that's the reason in order to avoid latency in every single API and to avoid putting
56:4756 minutes, 47 secondsload on our database people usually store session tokens authentication related session tokens in redis or any in memory databases right that is
56:5556 minutes, 55 secondsanother use case is of redis third is API caching so let's say in your back end you are making use of some external
57:0257 minutes, 2 secondsAPI let's say some weather AP and you are taking the information from that and you are doing some kind of computation
57:0957 minutes, 9 secondsto serve your own front end now every time your frontend makes a request to your API if you do not make use of caching you also make another request to
57:1857 minutes, 18 secondsthe weather API to fetch the weather data and if you have a lot of users and they are making multiple API calls to
57:2757 minutes, 27 secondshere you also end up making a lot of and thousands of API calls to this external API and usually since external API calls
57:3557 minutes, 35 secondshave some kind of limit some kind of rate limit or some kind of pricing based on how frequently are calling them you
57:4157 minutes, 41 secondswill quickly increase your billing or you'll hit your rate limit and since in this case it is not realtime data right
57:5157 minutes, 51 secondsit is a weather data which is safe to Cache weather data does not not change in like seconds or minutes that's why it
57:5957 minutes, 59 secondsis a kind of data that is safe to Cache so what you do you fetch that information from that API you cash it and you make use of that in all the
58:0758 minutes, 7 secondssubsequent request that is coming from your frontend and you can use something like TTL for let's say of an hour so you
58:1758 minutes, 17 secondscach this data for an hour and for the next 1 hour all the requests will use the value of the weather data from the
58:2458 minutes, 24 secondscache and after an hour the cash automatically invalidates it and the next time a request comes instead of
58:3258 minutes, 32 secondstaking it from cash you'll fetch the weather data again you you'll put it in the cash and then you return the request right whenever it comes to interacting
58:4058 minutes, 40 secondswith external API we think about caching so that we can decrease the billing or we can avoid hitting the rate limit and
58:4958 minutes, 49 secondsone last use case that comes to mind is since we are talking about rate limiting rate limiting mechanism is also
58:5758 minutes, 57 secondsimplemented most of the times using a technology like redis or any inmemory caches because the way rate limiting is
59:0459 minutes, 4 secondsimplemented is it is usually some kind of middleware which sits somewhere in the middle since it is called a middle
59:1259 minutes, 12 secondsthat's the reason before the request is passed to your whatever route or controller or whatever it is and this is
59:1959 minutes, 19 secondsthe browser or any client that is making the request and this is this is the entry point to your particular server
59:2759 minutes, 27 secondsright and this is the middleware the rate limit middleware and what it does is it takes the header some kind of
59:3459 minutes, 34 secondsheader which gives it the IP address of the user usually the header is something like X forwarded for right this header
59:4359 minutes, 43 secondsis mostly used for implementing rate limiting to find out the IP address the public IP address of your client
59:5159 minutes, 51 secondswherever the request is coming from and this is usually added by reverse process like X or whatever that you are using
59:5859 minutes, 58 secondsthat is the point the point is the job of this middleware the rate limit middleware is it takes this header out
1:00:051 hour, 5 secondsfrom that request every request has some default headers Associated you already know then it takes this particular
1:00:131 hour, 13 secondsheader out from that request and it checks the IP address and usually rate limits have some kind of default mechanisms of durations like how many
1:00:221 hour, 22 secondsrequests let's say you can only make 50 requests per second right and these are mostly implemented to avoid uses from
1:00:311 hour, 31 secondsBots let's say if it's a very compute intensive API then rate limiting can help you uh save your resource right
1:00:381 hour, 38 secondssave your compute let's say this is the condition you a particular client can only do 50
1:00:461 hour, 46 secondsrequest in 1 minute let's say 1 minute then whenever a request comes it checks
1:00:531 hour, 53 secondsthat whatever value it is in the X forwarded for header let's say it find some IP 10 12 some kind of Ip since we
1:01:021 hour, 1 minute, 2 secondsare talking about a key Value Store okay it saves some kind of counter say that this is the IP address for this IP
1:01:091 hour, 1 minute, 9 secondsaddress for the start of this minute the first request came I got one request the next time the request comes it checks
1:01:171 hour, 1 minute, 17 secondsthe cash so far one minute has not passed right that's why it checks and it increases the counter from one it makes
1:01:251 hour, 1 minute, 25 secondstwo same way 3 4 every time a request comes it increases the counter so that within
1:01:321 hour, 1 minute, 32 secondsa minute if the counter exceeds 50 then what it does it blocks that request and
1:01:391 hour, 1 minute, 39 secondsit sends an error response of 4 to9 and when we send a status code of 4 to9 it means too many requests too many
1:01:481 hour, 1 minute, 48 secondsrequests this is how a particular workflow looks like for rate limiting now coming into caching
1:01:561 hour, 1 minute, 56 secondsthis particular part where it stores the counter is usually in redice or any
1:02:041 hour, 2 minutes, 4 secondsinmemory databases because in if it stored it in a relational database something like pogress or MySQL that is
1:02:121 hour, 2 minutes, 12 secondspossible of course that is possible it has a persistent storage and we can retrieve data etc etc but difference is
1:02:191 hour, 2 minutes, 19 secondstaking data out from a relational database takes more time right even a difference of let's say 20 or 30
1:02:271 hour, 2 minutes, 27 secondsmilliseconds that makes a difference on what is the latency of the API if we stored it in a relational database then
1:02:351 hour, 2 minutes, 35 secondsfor each request we'll be making a database call in turn the first thing is anyway the latency will be increased for
1:02:431 hour, 2 minutes, 43 secondsthat particular API since we are making a database call unnecessarily for each request second thing is the load on our database also increases let's say there
1:02:521 hour, 2 minutes, 52 secondsare like a th000 users then, users are making 100 request per a minute then our
1:02:591 hour, 2 minutes, 59 secondsdatabase will be flooded with just the request of rate limiting right that is the reason we want to separate this out
1:03:071 hour, 3 minutes, 7 secondsfor two reasons first is of course to make it as fast as possible so that we can minimize the latency of apis and
1:03:151 hour, 3 minutes, 15 secondsalso to decrease the database load and that is the reason whenever we are talking about implementing rate limiting
1:03:221 hour, 3 minutes, 22 secondswe make use of inmemory databases like redis instead of storing it in our relational databases and with that we
1:03:291 hour, 3 minutes, 29 secondshave pretty much covered what is caching why do we use it some real world examples and why do we use inmemory
1:03:371 hour, 3 minutes, 37 secondscaches why is it called inmemory cache why Ram primary storage is faster and some real world examples of redis some
1:03:441 hour, 3 minutes, 44 secondsdifferent components of redis ET ET and that pretty much covers all you need to know to be comfortable with caching to
1:03:531 hour, 3 minutes, 53 secondsunderstand caching to understand the context where it is used and what are the different components of it and why do we use it some real we
1:04:011 hour, 4 minutes, 1 secondexamples and next you can use all these Technologies you can start with red is the open source alternative V key right
1:04:101 hour, 4 minutes, 10 secondsand you can depending on your programming language you can install a library and you can get your hand study and see what are the differences in
1:04:181 hour, 4 minutes, 18 secondsaccessing data from a relational database as compared to something like in memory database like redis

Sync to video time
```
