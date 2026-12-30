# Video 08 — Authentication and authorization for backend engineers

- Creator: Sriniously.
- Playlist entry/source label: 8 / 8 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 1:35:57 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `bbcd1b74-11ff-431d-93d9-fe89eb809144`), including 16 chapter labels and timestamps through 1:35:55.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. Security recommendations in this source are not verified implementation guidance. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: Introduction
0:000 secondsand finally my favorite topic which is authentication and authorization and this is probably one of those areas
0:088 secondswhich we encounter every day I'm pretty sure all of us have used authentication screens before you have we have logged
0:1616 secondsinto different platforms you have signed up into different platforms those are basically called the authentication flows and to summarize everything in two
0:2424 secondssentences uh authentication can be explained as something a mechanism to assign an identity to a subject to say
0:3434 secondsin the technical terms and basically to answer the question of who are you authentication basically means who are
0:4242 secondsyou in a given context in a given context the context can be a platform a operating system uh or your phone
0:5151 secondsanything this the answer to this question the process of finding the answer to the this question is called authentication in the same way the
1:001 minuteanswer to this question which is what can you do in that context in that platform in that operating system all
1:071 minute, 7 secondsyour capabilities all your permissions to say in the technical jargon those things the process of finding the answer
1:151 minute, 15 secondsof the question what can you do in a particular context that process is called authorization those are the two
1:251 minute, 25 secondssentence summaries of the whole topic and this is what we are going to talk about in this video and we'll dive into
1:341 minute, 34 secondsdifferent aspects uh different components of authentication and authorization basically have a general high level and Technical understanding
1:431 minute, 43 secondsof how it works what is the importance what are the different things that make up and build the whole authentication and authorization flows and everything
1:511 minute, 51 secondssurrounding it now before we dive in let's have some historical context of authentication so first we're going to start with
Chapter 2: Historical context
2:002 minutesauthentication right and for authentication let's have some historical context of what was the use
2:072 minutes, 7 secondsof it how did we reach here and how did we reach to the modern methods of authentication so the story start
2:162 minutes, 16 secondssomewhere in pre-industrial societies and here authentication was pretty
2:232 minutes, 23 secondsintrinsic uh by that I mean it was implied so an identity of a person or a
2:302 minutes, 30 secondssubject was the same as the subject's recognition and what that means is someone someone who is already respected
2:392 minutes, 39 secondsin the community let's say a village Elder could vouch for a person and Deals
2:462 minutes, 46 secondswhatever deals were made uh during those times were sealed with a handshake uh an act of symbolizing Mutual recognition
2:542 minutes, 54 secondsand agreement even though it was pretty Elementary this method leveraged a form of auth authentication based on human
3:013 minutes, 1 secondcontextual trust it was based on humans right it was based on trust and that's how people started the initial methods
3:103 minutes, 10 secondsof authentication but as populations grew interactions extended Beyond uh familiar
3:173 minutes, 17 secondscircles uh like Beyond this soci Beyond this Village implicit trust mechanisms fail to scale this cannot scale right
3:263 minutes, 26 secondsbecause this person who is this whoever this is in the community the Elder Village Elder that guy is not trusted in
3:333 minutes, 33 secondsall the communities in all over the society in different different countries or continents right this method cannot scale so this marked the beginning of
3:423 minutes, 42 secondshis search for explicit authentication explicit o initially we said this was implicit o which is based on trust
3:513 minutes, 51 secondspeople needed proofs of identity that could function independently of personal acquaintance independently of any person
4:004 minutesand that led to that led to seals and cryptographic era so by the medieval
4:094 minutes, 9 secondsperiod Society needed this is society Society needed a system that scaled Beyond personal recognition which we
4:174 minutes, 17 secondstalked about earlier just based on people of trusted reputation who can vouch for other people or other subjects
4:244 minutes, 24 secondsor other deals so Society needed a system which is which can scale beyond that and during those times people came
4:324 minutes, 32 secondsup with this system which is called a seal it was Wax Seal people who have watched different movies or series of uh
4:404 minutes, 40 secondshistorical times you must have come across this this is like some seal and this was know attached to different
4:484 minutes, 48 secondsletters or different agreements as a some form of authentication or you know some form of agreement and it was one
4:564 minutes, 56 secondsform of early cryptographic mechanism a seal uh which was of a unique pattern and this is put on documents uh which
5:055 minutes, 5 secondsacted as signatures today we have signature digital signatures and uh handwriting based signatures this was one kind of signature during the
5:135 minutes, 13 secondsmedieval period and these seals function as the first widely adopted authentication tokens you can say these
5:205 minutes, 20 secondswere one kind of authentication tokens during those times and they were kind of a physical representations of identity
5:295 minutes, 29 secondsthat relied on possession something you have if you have this seal you have this in your possession then you are said to
5:365 minutes, 36 secondsbe authenticated and you can verify yourself using those seals seals had their vulnerabilities they were prone to forgery uh marking the first recorded
5:455 minutes, 45 secondsinstan of authentication bypass attacks so we have in the modern times different types of authentication attacks one of
5:525 minutes, 52 secondsthose kinds is a bypass attack a bypass attack basically means skipping the authentication with malicious intents
5:595 minutes, 59 secondsforging these kinds of seals for malicious intents was one kind of bypass attacks during the medieval period and
6:086 minutes, 8 secondsthis led to the evolution of more sophisticated mechanisms uh including things like uh water marks and encrypted
6:166 minutes, 16 secondscodes right used in different trade documentation setting a foundation for cryptographic thinking people started
6:236 minutes, 23 secondsthinking more about codes how codes can evolve to prevent different kinds of attacks and forgeries and frauds and
6:316 minutes, 31 secondsthat led to the next era which was past phrases and shared secrets so we can say
6:406 minutes, 40 secondsduring the times of Industrial Revolution during the of Industrial Revolution a lot of progress
6:486 minutes, 48 secondshappened in terms of machines right in terms of machines a lot of progress happened and the whole world started to
6:556 minutes, 55 secondschange and at the same time at the same time communication systems also started to get upgrades
7:037 minutes, 3 secondsCommunications systems also started to progress they started to evolve into more secure and more advanced form of
7:097 minutes, 9 secondscommunications and during those times is technology called telegraph was introduced and Telegraph became a
7:187 minutes, 18 secondscritical infrastructure and with it came the need for secure message validation and operators whoever was operating
7:277 minutes, 27 secondsthese telegraphs they used pre-agreed pass phrases you can say you can call it also password but there are some form of
7:367 minutes, 36 secondspass phrases and that was an early form of shared secrets and these pass phases
7:437 minutes, 43 secondswere the same as static passwords like they are not dynamic they decided on one static string one static password and
7:517 minutes, 51 secondsthey used it as a pass among them and that relied on the principle of we can say
8:008 minutessomething you know earlier the principle was something you possessed something
8:078 minutes, 7 secondsyou possessed which was a wax seal a some kind of token that you possessed that you can show to verify yourself and
8:158 minutes, 15 secondsthat got evolved into something you know which is which is much better in terms of security and that was one step into
8:228 minutes, 22 secondsthe evolution of which in the modern times you know as password that time it was called P phrases and that that the
8:308 minutes, 30 secondsprinciple whole principle of authentication changed into something you know which is inside your brain or in some form of communication either
8:378 minutes, 37 secondswritten or verbal and after that we can say we can skip all that to the modern times of computation computation
Chapter 3: Digital era origins
8:458 minutes, 45 secondscomputational architecture and all the modern authentication that we know of and the first form of computation which
8:528 minutes, 52 secondsyou already know is main frames main frames in the somewhere in mid 20th century and and authentication entered
9:019 minutes, 1 secondits first digital phase so in there is a story called in 1961 researchers at mit's project Mac
9:109 minutes, 10 secondsthey were working with something called compatible time sharing systems also known as ctss and they introduced the
9:179 minutes, 17 secondsconcept of passwords for multi-user systems basically they were trying to come up with some kind of system which
9:249 minutes, 24 secondswill allow multiple users to use a computer without Shar sharing the data without sharing a users data between
9:339 minutes, 33 secondseach other between each other and what they did was they stored password in PL text which was in itself a very critical
9:429 minutes, 42 secondsvulnerability and that came into view when one of them printed the password file in plain text because you can it
9:509 minutes, 50 secondswas a plain text file you can print the password and that was the time when that vulnerability came into place and people
9:579 minutes, 57 secondsgot aware of that and this incident the printing of the password file this incident marked the Genesis of secure
10:0510 minutes, 5 secondspassword storage mechanisms right now we have this philosophy that password should not be stored in plain text and this incident of someone printing the
10:1310 minutes, 13 secondspassword file in a printer that was the initial idea that motivated people to the philosophy of storing passwords
10:2210 minutes, 22 secondssecurely and that led to different Innovations like hashing that you use uh pretty pretty frequently today to store
10:3110 minutes, 31 secondspasswords in our databases and different cryptographic algorithms which transformed passwords into irreversible
10:3810 minutes, 38 secondsfixed length representations so hashing is basically cryptographically so you can say there is some kind of algorithm
10:4710 minutes, 47 secondsit does some kind of computation you provide it a plain text uh string provid
10:5210 minutes, 52 secondsit and in turn it returns you a hashed string a hash string basically means it
11:0011 minuteshas a computational algorithm it will transform that string the plain text into a fixed length the length won't
11:0911 minutes, 9 secondschange it does not matter you provided a three character string or a 100 character string the length of the hash
11:1611 minutes, 16 secondswill stay the same depending on the hashing algorithm and it will provide you the same result for the same string every time that was the promise of the
11:2411 minutes, 24 secondshashing algorithm so these kinds of algorithms started to emerge during in this era and authentication began to
11:3411 minutes, 34 secondsalign with the principles of confidentiality integrity and availability the core tenets of information security and then in the
11:4211 minutes, 42 seconds1970s an explosion in in cryptographic research driven by the work of great people like Whitfield Dey and Martin
11:5011 minutes, 50 secondsHelman the people who have come up with cryptographic algorithms their invention of the Diffy Helman key exchange
11:5811 minutes, 58 secondsintroduced the concept of asymmetric asymmetric cryptography enabling two parties to establish a shared secret
12:0612 minutes, 6 secondsover a untrusted medium that was the first time asymmetric cryptographic technique asymmetric cryptography became
12:1412 minutes, 14 secondsthe backbone of modern authentication protocols all the protocols that we have now those are all based on asymmetric
12:2112 minutes, 21 secondskey cryptography and you they are also called pki public Kee infrastructure systems and this era also gave the rise
12:3012 minutes, 30 secondsto protocols like karos which introduced ticket based authentication and karos relied on trusted third parties to issue
12:3812 minutes, 38 secondstickets that verified both the user and service identity which is a precursor to token based authentication system that
12:4512 minutes, 45 secondswe have now and we will shortly look at those token based authentication methods right now we are just exploring how all
12:5312 minutes, 53 secondsthe dots connect together how the historical context led to what we have today led to what we use used today all
13:0013 minutesthe different algorithms mechanisms methods and standard practices moving on if we go forward during around
Chapter 4: Multifactor authentication
13:0813 minutes, 8 seconds1990s when the internet was growing a need for scalable scalable authentication methods was also Rising
13:1713 minutes, 17 secondssimple username and password based systems were not enough and they were not strong enough against brute force
13:2613 minutes, 26 secondsand dictionary attacks that are new newly coming during those times and that led to something called that we have MFA
13:3513 minutes, 35 secondswhich is multiactor authentication so MFA came with the idea of a combination of different principles
13:4413 minutes, 44 secondsit combined let's say three things one thing is something you know with something you have with something you
13:5413 minutes, 54 secondsare basically something you know can be passwords or passwords or pins something
14:0014 minutesyou have can be cards smart cards or OTB generators right and something you are
14:0814 minutes, 8 secondsthat is your personal identification it can be biometric data biometric data like fingerprints or retina scans right
14:1814 minutes, 18 secondsand MF came with this revolution of combining different principles different level layers of principles that provide
14:2514 minutes, 25 secondsa combined security to all kinds of authentication applications and because of that biometric authentication emerged
14:3414 minutes, 34 secondsas a groundbreaking development leveraging pattern recognition algorithms and statistical models to identify users based on unique physical
14:4314 minutes, 43 secondstraits however biometric systems introduce challenges of false positives negatives and uh template security so
14:5214 minutes, 52 secondsthat is also not enough biometric security was not the on step solution for all the problems that were emerging
14:5914 minutes, 59 secondsduring those times and after that you can say we are finally into the modern times modern times we can which we can
Chapter 5: Modern authentication
15:0715 minutes, 7 secondsCall 21st century the time that we live today and in the 21st century the rise
15:1415 minutes, 14 secondsof things like cloud computing and mobile devices and API based architectures they demanded Advanced
15:2315 minutes, 23 secondsauthentication Frameworks none of the above authentication methods or Frameworks or principles were enough so
15:3015 minutes, 30 secondswe needed more advanced more technically robust implementations of authentication and during and because of those Demands
15:3715 minutes, 37 secondsa lot of different authentication components or authentication techniques emerged and among those we can say some
15:4615 minutes, 46 secondsof the important things are o o o 2 these are the ones that we still use
15:5415 minutes, 54 secondstoday and these are the most popular ones these are I'm just talking about the different comp components of authentication that we are going to
16:0116 minutes, 1 seconddiscuss soon another thing is jwt's then we have zero trust
16:0816 minutes, 8 secondsarchitecture we also have for passwordless passwordless authentication system like uh web authentication
16:1716 minutes, 17 secondseliminate passwords entirely relying on public key and private key stored in Hardware devices we'll discuss O2 n JWT
16:2516 minutes, 25 secondsshortly and then this and this is the time that we live now and this is what the future looks like as of now during
16:3416 minutes, 34 secondsthe time I record this video we have a couple of candidates for the future of authentication world we have
16:4116 minutes, 41 secondsdecentralized identity decentralized identity that that is created using popular Technologies like blockchain
16:4816 minutes, 48 secondsthey they offer a they offer a lot of features robust features for authentication people are still they are still in early stages now and people are
16:5716 minutes, 57 secondsstill experimenting they are promising and a potential candidate for future of authentication then the
17:0417 minutes, 4 secondssecond is behavioral Biometrics we have this concept called post Quantum cryptography so post
17:1317 minutes, 13 secondsQuantum cryptography is basically the idea that once quantum computers start getting used heavily they are going to
17:2117 minutes, 21 secondsbreak all the cryptographic algorithms that we have now that provide the sense of security that we have that our data
17:2817 minutes, 28 secondsour passwords our sensitive data is secure because of these algorithms we have RSA and um different different
17:3617 minutes, 36 secondstypes of public key private key algorithms that are very difficult to break with the hardware with the
17:4317 minutes, 43 secondscomputation capability of systems that we possess today so once quantum computers get uh used heavily uh once
17:5217 minutes, 52 secondsthey get common enough all these algorithms cryptographic algorithms they are going to break because quantum computers are very very very fast in
18:0118 minutes, 1 secondterms of what you have today and these algorithms are not made for that this concept called post Quantum uh cryptography is basically cryptographic
18:1018 minutes, 10 secondstechniques that are even secure for quantum computers we already have some algorithms as of my knowledge and you
18:1618 minutes, 16 secondscan read up on that all in all this is pretty much all the historical context that we have of authentication in our
18:2418 minutes, 24 secondsknowledge with that let's move on to the technical part the interesting part that you as a backend engineer should have
Chapter 6: Session based auth
18:3218 minutes, 32 secondsthe knowledge of before I jump into authentication I want to introduce three components that we are going to discuss
18:3918 minutes, 39 secondsagain and again uh in this whole video so I feel it's better to introduce them right now before we start anything so
18:4718 minutes, 47 secondsthat you have some kind of context or some kind of familiarity when you hear them and these three are very important in all the authentication on
18:5418 minutes, 54 secondsauthorization flows though they are sessions J WTS cookies and we'll discuss what are they
19:0119 minutes, 1 secondlet's start with sessions when the web started when the whole internet game started
19:0919 minutes, 9 secondsHTTP protocol that we have that we use for our client server communication if you have watched my HTTP video then
19:1719 minutes, 17 secondsyou'll understand what I'm talking about HTTP emerged as the backbone of all the commun communications between client and
19:2519 minutes, 25 secondsservers and by Design by Design sttp was stateless stateless stateless which
19:3419 minutes, 34 secondsbasically means HTTP treated every request as an isolated interaction so it did not remember what was what was your
19:4219 minutes, 42 secondsprevious request every request had enough and all the information that the server needed to perform the business logic that's what it basically means for
19:5119 minutes, 51 secondsa stateless protocol it has it had or it has no memory of any past exchanges and
19:5819 minutes, 58 secondsthis was enough and this was ideal even for the earlier web the web that we started with which mostly consisted of
20:0620 minutes, 6 secondsstatic Pages static images and data that people mostly read about just you look at a website you read something and you
20:1420 minutes, 14 secondsmove on rable data static data that we can call and people did not need
20:2120 minutes, 21 secondscontinuity people did not need memory between different requests that was not a need when it was designed
20:2920 minutes, 29 secondshowever however when we evolved as the web transitioned into Dynamic content
20:3620 minutes, 36 secondsand it happened very soon and when it evolved into Dynamic content the statelessness statelessness of HTTP
20:4420 minutes, 44 secondsbecame a bottleneck how because we had different types of websites a highly interactive websites websites like
20:5120 minutes, 51 secondse-commerce sites which need to remember what are the items in your cart that is one example of the interaction or How
20:5820 minutes, 58 secondscould a user remain logged in while navigating between different pages that was another uh need and these questions
21:0621 minutes, 6 secondsmarked the beginning of stateful interactions in the web stateful interactions it was the need for
21:1321 minutes, 13 secondsstateful interactions otherwise modern websites modern needs of Technology was not uh met that's why we needed the web
21:2121 minutes, 21 secondsto be stateful which HTTP was not and that's why the concept of session came
21:2921 minutes, 29 secondsinto play a session basically provided a way to establish temporary server side
21:3521 minutes, 35 secondscontext for each user and it has some kind of memory about the user that the server can have to remember the user
21:4521 minutes, 45 secondswhen the user makes a request next time so how did it work first part was session creation when a user logged in
21:5321 minutes, 53 secondsthe server created a unique session ID and it stored it along alongside the relevant user data whatever the users's
22:0122 minutes, 1 secondrole name whatever the data the server needed uh to do different kinds of operation again and again it stored it
22:0822 minutes, 8 secondswith the session ID whatever the cart items of the user is all those information that the server needed repeatedly it stored it in a persistent
22:1722 minutes, 17 secondsstore it can be a database or it can be a redis store which is a inmemory uh persistent store compared to database
22:2522 minutes, 25 secondswhich is a file based persistent store so the server stored the session ID with all the user data the cart items or
22:3422 minutes, 34 secondswhether the user is authenticated or not all these different kinds of information with the session ID is stored in some kind of persistent store and the second
22:4222 minutes, 42 secondsphase is the session ID this key unique key was sent to the client which is a
22:4922 minutes, 49 secondsbrowser the server is somewhere in the remote it's it is somewhere in the cloud and the session ID is sent to the user
22:5722 minutes, 57 secondswhich on a browser as a cookie we will see what a cookie is but it is sent to the user as a cookie and all the
23:0523 minutes, 5 secondsrequests and all the requests that the client made after that after the session being created included that cookie with
23:1323 minutes, 13 secondsthose requests so that the cookie can have the session ID and using this session ID server can fetch this
23:2123 minutes, 21 secondsinformation all the cart items users data from this persistent store it can be redes or itav so basically this
23:2723 minutes, 27 secondssession IDE enable the web to have some kind of memory enable the servers to have some kind of memory for the sake of
23:3523 minutes, 35 secondsthe user for the sake of the client and in the third phase you can say these sessions were short lift which means
23:4423 minutes, 44 secondsthey had an expired date so let's say if the session's expired date is 15 minutes so after 15 minutes the user sends this
23:5323 minutes, 53 secondssession ID to the server and they are expired so the server creates another session and sends the session ID stores the user data in the persistance store
24:0024 minutesand that's how it works again and again that's how this whole session thing works and initially initially sessions
24:0924 minutes, 9 secondsstarted with file based sessions those were the early session implementations and that stored data in files on the
24:1824 minutes, 18 secondsserver even though they were simple that approach suffered from scality issues as the number of users grew and server
24:2624 minutes, 26 secondsstarted to implements implement database packed sessions to handle large user bases and to make the server scalable
24:3424 minutes, 34 secondssessions data moved to databases which provided faster lookups and persistent storage across server restarts that data stored in the databases and even though
24:4324 minutes, 43 secondsthe server restarted the session became available the session stayed available to the server and eventually we remove
24:5224 minutes, 52 secondswe move to distributed architectures and during this era the session storage the
24:5924 minutes, 59 secondspersistent Store where the servers stored the sessions and the users information move to distributed storage distributed storage like that we have
25:0725 minutes, 7 secondsredis which is a inmemory store inmemory store basically means storing data in Ram compared to hard disk that's a on
25:1525 minutes, 15 secondsline explanation or mcast which is also another in memory store and servers started to use these these were
25:2325 minutes, 23 secondscomparatively faster as compared to DB lookups because they were in memory stores so that's how of the uh storage
25:3025 minutes, 30 secondsevolution of sessions happened and we still use sessions even today for the same purpose to provide some kind of
25:3825 minutes, 38 secondsmemory to our servers moving on then we have is jws and this is a very popular
Chapter 7: Understanding JWT
25:4625 minutes, 46 secondstechnology in the current times these are very popular and we will see why they become popular what are the
25:5325 minutes, 53 secondsadvantages that they offered as compared to our traditional session based uh authentication approach what are the
26:0026 minutesadditional benefits of using jts that cause their popularity so continuing our earlier session discussion by the mid
26:0926 minutes, 9 seconds2000s by the mid 2000s web applications grown into globally distributed systems
26:1726 minutes, 17 secondsand stateful systems stateful systems even though they were effective they caused a bottle link because first thing
26:2726 minutes, 27 secondsmemory maintaining session data for millions of users became costly so we right now we are talking about what led
26:3426 minutes, 34 secondsto the emergence of gilies so first thing is retaining session data for thousands and millions and billions of
26:4126 minutes, 41 secondsusers became a large overhead for a lot of servers second thing is replication what this means is in
26:5026 minutes, 50 secondsdistributed architectures synchronizing session data across servers or regions one server could be in one part of the
26:5826 minutes, 58 secondsWorld another server could be in the opposite part of the world so synchronizing the user data across these servers from different regions introduce
27:0727 minutes, 7 secondslatency so the authentication flow introduced latency which is basically means delays in authenticating the user
27:1427 minutes, 14 secondsand consistency challenges because of the synchronizing need and that led to the birth of
27:2227 minutes, 22 secondsgwts JWT because developers sought a solution that could offload state from the server
27:3027 minutes, 30 secondswhile maintaining security and integrity that's what people came up with jws jws
27:3727 minutes, 37 secondswhich were formalized in the 2015 were a stateless mechanism stateless this is the word to focus on
27:4627 minutes, 46 secondsstateless there is stateless mechanism for transferring claims we'll see what claims are shortly transferring claims
27:5427 minutes, 54 secondsin a stateless manner between different parties let's say two systems transfering claims in a stateless manner
28:0228 minutes, 2 secondsbetween two parties or two systems and the key Innovation here was selfcontained JWT s
28:1128 minutes, 11 secondsselfcontained tokens JWT tokens contain user data stuff like user ID their role and the cryptographic signatures in one
28:2028 minutes, 20 secondstoken which are base 64 encoded if we go to the website called JWT doio
28:2828 minutes, 28 secondswe can take a look at what a JT looks like okay so this is what a JWT looks like this is the whole base 64 encoded
28:3628 minutes, 36 secondsJWT string and JWT has three parts so to get a high level idea we can look at the
28:4328 minutes, 43 secondsparts which are first part is the header the header basically specifies metadata
28:4928 minutes, 49 secondsmetadata such as the signing algorithm which can help uh the server to get some
28:5728 minutes, 57 secondsinformation on what was the signing algorithm that is used while the J was being created so the first part the header basically contains metadata about
29:0629 minutes, 6 secondsthe JWT itself stuff like the signing algorithm and the second part which is the payload data the data of the user
29:1429 minutes, 14 secondsthe data that we store in the JWT the data that we actually need this also has some kind of format that we typically
29:2129 minutes, 21 secondsfollow so the first thing is Sub sub is the field where we usually store the
29:2829 minutes, 28 secondsusers ID we store the user ID and the user ID can be in any context it can be user ID uh from your database it can be
29:3729 minutes, 37 secondsuser ID from an au provider it can be any user ID from any context this is just a storage mechanism right you store
29:4429 minutes, 44 secondsthe user ID of the user in the sub field in the IAT field this stores when the JWT was issued that is the information
29:5329 minutes, 53 secondsthe I field stores which means basically means issued at that's the full form of IAT and then we have optional Fields you
30:0130 minutes, 1 secondcan store the name of the user and the role of the user whether the user is an admin is a member or it is a role of
30:0830 minutes, 8 secondseditor or a viewer or writer whatever the role is you can store information like like that different kinds of information in different kinds of fields
30:1630 minutes, 16 secondsinside the payload this is the part where you can store information and the last part is the signature of the JWT to
30:2430 minutes, 24 secondsverify that whether you are the one who issued it whether this data has been tampered or not right and you can do that with a secret key that you can
30:3330 minutes, 33 secondsgenerate and keepy for yourself only you have an access to it if someone makes any change to the JWT and you verify
30:4130 minutes, 41 secondsthat JWT with your secret key then the validation will fail because someone made some changes to the JWT and it is
30:4830 minutes, 48 secondsnot tamper proof anymore and now you know that so that is not a JWT valid JWT anymore that's how you can verify users
30:5730 minutes, 57 secondsdata in in a stateless manner now you don't have to store the session information anymore whole session verification mechanism just became
31:0631 minutes, 6 secondsstateless it it happens with every request it is very lightweight and saves a lot of storage cost so these are the
31:1231 minutes, 12 secondsadvantages that jws offered that made a lot of things in the authentication workflows very simple the first thing was
31:2031 minutes, 20 secondsstatelessness which basically enabled no server side storage costs second thing was scalability
31:2831 minutes, 28 secondsscalability scalability basically means a lot of servers these days use the microservice architecture and distributed architecture and which means
31:3831 minutes, 38 secondsa cookie issued from one server cannot be used for a server which is in another domain as a in a microservice
31:4531 minutes, 45 secondsarchitecture so using technology such as JWT enabled a client to send the JWT to different different servers and all the
31:5431 minutes, 54 secondsservers will have the secret key of the JWT using which they can decode the jwd
32:0032 minutesand verify the users's identity for now a lot of servers a server can be scaled to a lot of instances and they won't
32:0932 minutes, 9 secondshave to worry about user authentication anymore all the servers can do the user authentication at the same time using a
32:1632 minutes, 16 secondsshared secret key and that was one of the major benefits of gwts which and the third thing is the portability and
32:2532 minutes, 25 secondsbecause because of the lightweight nature because of the URL friendly nature because of the base 64 encoding string format jwt's could be passed
32:3332 minutes, 33 secondsbetween different systems they could be stored in local storage even though you should not do that they should they could be stored in cookies and a lot of
32:4232 minutes, 42 secondsdifferent Limited Space storage systems they're very portable you can send them in url values and a lot of other
32:4932 minutes, 49 secondsadvantages that JWT is offered in terms of portability and on top of that they also introduced some challenges One
32:5732 minutes, 57 secondsChallenge was token the the of token since JWT was stateless it was stateless
33:0433 minutes, 4 secondsthere was no stored mechanism that the server used to uh validate the user's identity if someone has access to your
33:1433 minutes, 14 secondsJWT now they can impersonate as you they can use your JWT to perform actions on
33:2133 minutes, 21 secondsbehalf of you that is the one disadvantage of gwts and there is no mechanism from the side to invalidate
33:2933 minutes, 29 secondsthat token until it expired manually unless unless the server changed its
33:3733 minutes, 37 secondssecret the secret using which the server verified all the users now the problem with that is if the server changes the
33:4633 minutes, 46 secondssecret to invalidate one token now all the users of that platform of that system will have to login again and get
33:5533 minutes, 55 secondsnew jws just because the server wanted to in validate token of one user that was one thing second thing was
34:0334 minutes, 3 secondsrevocation so for some reason if the server wanted to to revoke some users access or some users uh access to the
34:1134 minutes, 11 secondsplatform or access uh in different systems the server could not do that because jws since they are stateless you
34:1934 minutes, 19 secondshave no way to track the status of a JWT token until they are expired you cannot really do anything so these are the two
34:2634 minutes, 26 secondsmajor dis advantages that came up because of jts because of the use of jws
34:3334 minutes, 33 secondseven though these days we found some kind of solution for that for example for the first thing and the second thing
34:4034 minutes, 40 secondstogether we use a hybrid approach of using gwts so using a hybrid approach again raises some questions first I'll
Chapter 8: Hybrid auth approach
34:4934 minutes, 49 secondstell you what a hybrid approach is which he came up with to beat the above two advantages so this is how it works the
34:5734 minutes, 57 secondsuser logs in and the server sends it a token a JWT token which the user stores in its system okay and with every
35:0535 minutes, 5 secondssubsequent request to the server the user sends a JWT in either a authorization header or in any other
35:1235 minutes, 12 secondsform or a quicky or anything okay and that's how the server gets the JWT it verifies the JWT with its secret key and
35:2135 minutes, 21 secondsmake sure the user has proper uh access or it can identify the user that's how it works in a JW
35:2835 minutes, 28 secondsbased workflow so in the hybrid approach what we do is we combine statelessness with statefulness what that means is in
35:3735 minutes, 37 secondsa jwd typical workflow we don't make an additional lookup in our storage the storage could be a database lookup or a
35:4635 minutes, 46 secondsinmemory lookup like redis or mcash we don't do that we verify the JWT with a secret key and we find out who the user
35:5535 minutes, 55 secondsis using the user ID that is stored inside the J WT that's it we don't do any additional storage lookup now in the
36:0336 minutes, 3 secondshybrid approach what happens after you verify the gwts after you uh have the verification step passed you maintain a
36:1236 minutes, 12 secondsblacklist of gwts in your persistance storage again it could be a database call or a inmemory call for redis or
36:2036 minutes, 20 secondsmcast and using that you can temporarily block some users revoke access for some
36:2636 minutes, 26 secondsusers uh in case of some users account being hacked or some user doing some
36:3336 minutes, 33 secondsmalicious activity you can temporarily block their access using a blacklist now the question it raises is the whole
36:4236 minutes, 42 secondspoint of using JWT was the statelessness and if you are doing a persistent storage lookup for checking the validity
36:4936 minutes, 49 secondsof the jwd why not do the statefulness why not do the stateful approach in the first place which can provide this
36:5736 minutes, 57 secondsadvantage and it is considered more secure so these are the kinds of questions that we frequently see uh in
37:0637 minutes, 6 secondsthe industry typically the advice is don't think about all these different authentication strategies and all go with a Au provider we have a lot of
37:1537 minutes, 15 secondsdifferent different types of authentication providers we have ozero we have the modern Alternatives like Clerk and all that's their headache
37:2437 minutes, 24 secondsthat's their headache to worry about what technologies what components of authentication to use which is more secure which is a more secure way which
37:3237 minutes, 32 secondsare more secure techniques and everything the starting from the algorithm to Hash to salt all the different parts all the different
37:3937 minutes, 39 secondsheadaches of authentication which which creates a secure authentication system that's their headache it's very important if you are building a medium
37:4837 minutes, 48 secondsto a largly complex system it's a good idea to go with an external o provider even though it's it's a good idea if
37:5637 minutes, 56 secondsyou're learning backend engineering to implement your own o understand how the different parts work and understand the
38:0338 minutes, 3 secondstradeoffs understand the advantages and disadvantages everything after that in a production system go with au provider go
38:1238 minutes, 12 secondswith an O provider unless you're very confident about your authentication workflows okay that is my two sents about what you should do with all this
38:2038 minutes, 20 secondsconfusion about what is right what is not and all and the third thing that we have is Cookie and we have already discussed and talked about using cookies
Chapter 9: Role of cookies
38:2938 minutes, 29 secondsin in the earlier two examples for example in the session based authentication uh first I'll explain what a cookie is Cookie is basically
38:3738 minutes, 37 secondssome way of storing a piece of information it can be any string any value it is one way of storing this
38:4638 minutes, 46 secondsinformation in a user's browser from the server side that is the important part using cookies using cookies servers now
38:5538 minutes, 55 secondscan store some information in client browsers from this side so this is a very nice features uh offered by
39:0239 minutes, 2 secondsbrowsers so using the HTTP request workflow a servers can store some kind of information in the users browser
39:1039 minutes, 10 secondsgiven given certain conditions conditions that that cookie is only accessible to that server a server
39:1839 minutes, 18 secondscannot see other servers cookies so that is a nice feature that is a nice security feature offered by the browsers
39:2539 minutes, 25 secondsso using this whole mechanism cookies and all a cookie set by one server in a client's browser will be sent in all the
39:3439 minutes, 34 secondssubsequent request to that server so this whole Workplay of cookies the server storing the cookie in the users
39:4139 minutes, 41 secondsbrowser and the cookie being sent to the server with every subsequent request from the users browser this whole
39:4739 minutes, 47 secondsWorkplay enables that during the authentication workflow so let's come here during the authentication workflow
39:5539 minutes, 55 secondsfirst a user a client authenticates with username and password to the server to the server and if the authentication is
40:0440 minutes, 4 secondssuccessful the server sets a cookie we can say a cookie with the authorization token this looks something like V A JWT
40:1240 minutes, 12 secondstoken or a session ID it can be whatever depends on the implementation it stores it in the client's cookies and in
40:1940 minutes, 19 secondssubsequent request the client's browser it can be Chrome Firefox Papa whatever it is tends this information this cookie
40:2740 minutes, 27 secondskey to the server so that the server can validate authenticity of the token and it can authorize it can it can identify
40:3640 minutes, 36 secondsthe user and it can authorize the user and do all the uh workflows that comes after the authentication so cookie is a
40:4340 minutes, 43 secondsvery nice way to automate the process of server uh sending the token to the client and the client sending the token back to the server with every subsequent
40:5040 minutes, 50 secondsrequest all of this can be done from the server side using the mechanism called cookies because the server has access access to client cookies that is stored
40:5940 minutes, 59 secondsin the browser from the server side that is the part to focus on and that was about three major components of modern
41:0641 minutes, 6 secondsauthentication now let's move on to different types of authentication types we pretty much already have discussed
Chapter 10: Auth strategies compared
41:1541 minutes, 15 secondswhat are the two major types of authentication but here we can keep that as a topic at hand and discuss them at a very high level the first part
41:2441 minutes, 24 secondsis stateful authentication and the second is stateless we have also other
41:3041 minutes, 30 secondsmethods of authentication we have API key based authentication we also have o
41:3841 minutes, 38 seconds2.0 based authentication and these are pretty much all the major types of authentication that I can think of that
41:4641 minutes, 46 secondswe use as backend engineers in our day-to-day lives okay let's dive into each of these types and see how they
41:5341 minutes, 53 secondswork and what are the advantages disadvantages and when should you use which one and
42:0142 minutes, 1 secondeverything about them pretty much okay let's get into stateful authentication first one is a stateful okay all in all
42:1042 minutes, 10 secondsthis is what stateful authentication typically looks like okay we have client here it is a browser let's say it is a
42:1942 minutes, 19 secondsbrowser it's a chrome we have the client here client and we have the server here okay first step
42:2742 minutes, 27 secondsduring authentication the client sends username and password to the server username or password or email or
42:3542 minutes, 35 secondspassword whatever the authentication mechanism is to the server the server checks the validity and the correctness of the password and the username on the
42:4442 minutes, 44 secondsemail and all if they are correct if the user is eligible to authenticate into the platform the server generates a
42:5242 minutes, 52 secondssession ID we have talked about sessions already and this workflow also already but let's just discuss it again a
42:5942 minutes, 59 secondssession ID and the users data whatever it is and bundle s user data bundles them and stores in redis it can be a
43:0843 minutes, 8 secondsdatabase also but mostly platforms use redis because of the fast read time Fast Access time of the redis as compared to
43:1543 minutes, 15 secondsour traditional databases okay and it stores in the redis and it sends the session ID back to the client back to
43:2343 minutes, 23 secondsthe client in a cookie in a cookie stores it inside a cookie a HTTP only cookie which means JavaScript cannot
43:3243 minutes, 32 secondsaccess the cookie JavaScript cannot access the value of the session ID and the server sends the session ID to the
43:3943 minutes, 39 secondsclient back in a cookie and because of the nature of the cookie because of the nature of the subsequent request
43:4643 minutes, 46 secondsattachment quality of the cookie what happens is all the request that happen after that one will have this cookie
43:5643 minutes, 56 secondswhere where the session ID is present and the server will get this cookie the server will take that session ID and it
44:0344 minutes, 3 secondswill check the existence of that session ID in redis the expiry of that and the user data and everything and it can
44:1244 minutes, 12 secondsidentify the user it can authorize the user or whatever it wants to do and the user can has the ability to call the API that's how the typical stateful
44:2044 minutes, 20 secondsauthentication workflow works and the session ID can be any cryptographic
44:2744 minutes, 27 secondsrandom string it can be JWT token whatever it depends on the implementation and that's all about stateful authentication moving on to
44:3544 minutes, 35 secondsstateless authentication that's stateless and this is how stateless authentication works we have a client
44:4244 minutes, 42 secondsagain we it's a browser and we have a server the user sends the username or password the email and password and
44:5144 minutes, 51 secondspassword in the first request while the user is trying to login the server checks the authenticity of the username
44:5844 minutes, 58 secondsand password and if they are correct if they are correct the server generates a signed JWT token sign JWT token with a
45:0845 minutes, 8 secondssecret key the server has its own secret key using which it can sign gwts and it can verify gwts this is very important
45:1745 minutes, 17 secondsit has to be stored somewhere securely so that it can sign or verify jws and the server creates a new JW token which
45:2645 minutes, 26 secondshas the users information things like user ID user role Etc and it sends the
45:3345 minutes, 33 secondsJWT back to the client okay then in all the next requests if the client wants to
45:4045 minutes, 40 secondsidentify itself it wants to authorize itself what it can do is it can send the JWT back in a header you can send in any
45:4945 minutes, 49 secondsway but the standard is you can send in a header called authorization and you paste the jwd here
45:5745 minutes, 57 secondsand you send it to the server the server extracts this token and it tries to verify it using the secret key that it
46:0646 minutes, 6 secondshas and it verifies it and then it can find out the user's ID and if the verification is successful the
46:1346 minutes, 13 secondsauthentication is successful and the user can uh have a successful API response otherwise the Ser will throw an error called unauthorized or forbidden
46:2246 minutes, 22 secondsor whatever the convention is and that's how a stateless Authentication works because because it's called stateless
46:2946 minutes, 29 secondsbecause in a stateful authentication we need to look up a persistent store it can be a database or it can be red and
46:3746 minutes, 37 secondsin a stateless authentication whatever information that we need about the user is stored in the token itself in the JWT
46:4546 minutes, 45 secondstoken itself which is a signed token which is a signed token and to verify the authenticity of the token we have a
46:5346 minutes, 53 secondssecret key so it's a self sustainable self containing token which has the users information that's why it's called
47:0047 minutesa stateless token or a stateless method of authentication now when should you choose which one so to answer that you
47:0947 minutes, 9 secondshave to understand the pros and cons of both the different uh kinds of authentication mechanisms in a stateful
47:1747 minutes, 17 secondsauthentication system the pros are you have the pros are first you have centralized control
47:2547 minutes, 25 secondsyou have centralized control control over all the sessions you have real time information of all the active sessions of your users right because you have a
47:3347 minutes, 33 secondspersistent store to verify to get that kind of information and using that you can easily revoke access of a user you
47:4047 minutes, 40 secondscan revoke a session you can log out a user because you have the session you have the control in your hands and it is well suited for applications with modern
47:4947 minutes, 49 secondstraffic and strict session requirements and in my opinion most applications should go with a stateful authentication
47:5647 minutes, 56 secondsbecause because of the secure nature and the convenience of revoking tokens and revoking access of users and having real-time information about all the
48:0448 minutes, 4 secondsusers access and the challenges of a stateful authentication is of course uh The Limited scalability issues and the
48:1448 minutes, 14 secondshigher operational complexity with distributed systems when you have multiple servers in multiple regions and all you have latency issues and all so
48:2248 minutes, 22 secondsthose are some of the challenges of State full authentication in large systems in the same way a stateless
48:3048 minutes, 30 secondsauthentication has Pros the cons of stateful authentication are the pros of stateless authentication the pros like
48:3848 minutes, 38 secondsscalability and no session store dependency and it's ideal for distributed architectures and mobile
48:4548 minutes, 45 secondsfriendly applications where cookies are not a thing and all those cons of stateful authentication are the pros of
48:5348 minutes, 53 secondsstateless authentication but the cons are here is token revocation is complex and that is one major issue that once
49:0349 minutes, 3 secondsyou issue a jwd token until it expires you have no way of uh revoking access of that user um and it could be due to
49:1249 minutes, 12 secondsvarious reasons because the user account might get compromised and the user contacted you using your support channels that the user wants to revoke
49:2049 minutes, 20 secondsthat session the user wants to uh stop access to their account so so you don't
49:2749 minutes, 27 secondshave any way of doing that apart from changing your secret key of the JWT which will make all the users of your platform to log out which is a serious
49:3749 minutes, 37 secondsinconvenience so what can you do in this Cas is you can device a devise a hybrid
Chapter 11: API key auth
49:4449 minutes, 44 secondsapproach where the main web app the main web app which runs in a browser you can
49:5149 minutes, 51 secondschoose stateful authentication for those clients you can have a hybrid approach where you authenticate your browsers
49:5849 minutes, 58 secondsyour web apps using a stateful nature and the servers uh and the clients that
50:0450 minutes, 4 secondsuse your apis in mobile apps where uh mobile apps or third party Integrations between different servers they can adopt
50:1350 minutes, 13 secondsa stat stateless authentication for scalability and simplicity so you can have a hybrid approach like this to beat
50:2150 minutes, 21 secondsthe cons of both the authentication methods and now the third type of authentication method that we can discuss is API key based API key based
Chapter 12: OAuth2 explained
50:3150 minutes, 31 secondsauthentication K us to a completely different set of use cases as compared to the stateful and stateless
50:3850 minutes, 38 secondsauthentication so the primary reason people came up with API key based authentication and before we get into that let me explain how it works so this
50:4750 minutes, 47 secondsis how it works uh you go to a platform and you have access to the platform and you in the UI what you do is you go and
50:5650 minutes, 56 secondsclick on generate an API keyy okay you can generate an API key uh then you will get an cryptographically random string
51:0451 minutes, 4 secondsuh cryptographically safe random string some some some string and you can use that string to gain access to the server
51:1351 minutes, 13 secondswhich caters to this UI okay this server which is responsible for this UI now you
51:1951 minutes, 19 secondscan directly gain access to this server using this API key this is primarily why people with the concept of API keys so
51:2851 minutes, 28 secondsto give you one example everyone is familiar with the interface of chat gbt right so in chat gbt you can open and
51:3651 minutes, 36 secondsyou can type something in the search bar and you'll get an response you'll get a response that is the UI okay that is the
51:4251 minutes, 42 secondsUI that we interact with but to cater to that UI there is somewhere in in the cloud not one server there are a lot of
51:5151 minutes, 51 secondsservers those are the servers that are responsible to send the response back to the client and the client
51:5951 minutes, 59 secondsrenders that text in your UI in a very nice userfriendly way so that you can read and you get what you are looking
52:0852 minutes, 8 secondsfor that's how the typical interaction works but open AI the company that created chat GPT they also have feature
52:1752 minutes, 17 secondscalled API keys keys and why do people use that so that people who don't want
52:2552 minutes, 25 secondsto use chat gbt people who have different use cases of the the model the llm model uh that powers chat gbd it can
52:3452 minutes, 34 secondsbe any model GPT 4 GPT 3.5 and all they want programmatic access to the server
52:4252 minutes, 42 secondsthey want to let's say they might want to create a different UI for their use case and they want the servers response
52:5052 minutes, 50 secondsthe chity server response in that UI how can they do that or they want the service response the response of jat gbt
52:5852 minutes, 58 secondsprogrammatically in their server they don't want their UI they are building some server they want the response of
53:0553 minutes, 5 secondsopen AI uh chat GB and different models in the server programmatically okay not
53:1153 minutes, 11 secondsin terms of UI they need access in terms of programs for these kinds of use cases to provide access to your server not
53:2053 minutes, 20 secondsyour UI not your platform to provide access to your server to a different set of users in a confined manner in a
53:2953 minutes, 29 secondspermission based manner in a expiry based manner to provide that kind of access people have come up with API keys
53:3753 minutes, 37 secondsso that I can use this key whatever key that has been generated with some set of permissions some set of expiry dates I
53:4553 minutes, 45 secondscan use this key and I can attach this key in some way in headers or depending on the server's implementation I can
53:5353 minutes, 53 secondssend this key back to the charity server whatever ever the server that has provided me with this key and I can do all the operations that the servers
54:0154 minutes, 1 secondnative platform can do I can also do using the apis okay I can get the access to the server using the API key that's
54:0954 minutes, 9 secondsthe primary use case of API keys and people have come up with it for different different advantages first thing is uh they are easy to generate
54:1854 minutes, 18 secondseasy to generate you just go to the UI you click on generate and that's it you get an API key and you can use that API
54:2554 minutes, 25 secondskey to grammatically access the server second thing they are ideal for machine to machine communication what machine to
54:3354 minutes, 33 secondsmachine communication means is what we generally see or what we generally use is client to machine communication what you can say client to server
54:4154 minutes, 41 secondscommunication here we have a UI we interact with our Mouse we interact with our keyboard we interact visually with
54:4854 minutes, 48 secondsthe server right with the UI and the UI sends programmatic requests to the server and the server does the business logic and sends a response back and the
54:5654 minutes, 56 secondsuser renders those information renders those responses so that we can understand and we can again uh interact
55:0455 minutes, 4 secondswith it that's how the interaction works it's visual interaction it's client uh it's it's human interaction there is another kind of interaction which is
55:1255 minutes, 12 secondscalled machine to machine interaction machine to machine interaction so let's say I have a server okay I have a server
55:1955 minutes, 19 secondswhich to which I have a UI here for my platform and this is the server for my platform and this server
55:2655 minutes, 26 secondswants to use the chat gpts capabilities so let's say in my UI the user types something some string and the US send a
55:3655 minutes, 36 secondsrequest to my server and says summarize this for me summarize this paragraph for me what I want to do I want to use the
55:4355 minutes, 43 secondsexisting capabilities of chat GPD server so that I can summarize that paragraph and send it back to the user now this is
55:5255 minutes, 52 secondscalled a machine to machine communication because my server visual machine there is no UI here there is no human interaction here everything is
56:0056 minutesdone programmatically I have written code here in whatever programming languages and that's how the server is running so This Server uses the API key
56:0856 minutes, 8 secondsthat I have generated using chat gbt's platform uh interface my server using this API key to make a request to the
56:1656 minutes, 16 secondschat JD server and it identifies uh my identity it it authorizes myself the my
56:2356 minutes, 23 secondsidentity whatever plan I have whatever uh quot I have remaining whatever access I have using this API all this information
56:3156 minutes, 31 secondsis maintained in the server site chat GT server and they can identify they can find out that those information using
56:3756 minutes, 37 secondsthe API key okay and I can use this key and I can get response from the chaty server and I can send the response back
56:4656 minutes, 46 secondsto my UI so this is how a machine to machine interaction looks like I can use my server to make request to other
56:5356 minutes, 53 secondsservers and get that response so it is different from like visual interaction or human interaction or uh UI to machine
57:0057 minutesinteraction API keys are ideal for these kinds of interactions because if because if you imagine in a typical in our
57:0857 minutes, 8 secondsstateful or stateless uh based authentication methods we need visual triggers we need human triggers because
57:1557 minutes, 15 secondsthere is a login form where we manually have to type it out the username and password after to send this request there is uh some server validation
57:2357 minutes, 23 secondshappens and the server sends back a GWT token and you have to save that suar and all these complex interactions require some kind of human interference and
57:3157 minutes, 31 secondsthat's why they are called client to servey interaction and in the machine to machine interaction the a simple workflow is you provide the machine a
57:4057 minutes, 40 secondssecret key it saves that in whatever environment variable or some kind of Secure Storage and it sends that in all
57:4757 minutes, 47 secondsthe requests to identify itself instead of doing all the username password token and all those workflows and API keys are
57:5457 minutes, 54 secondsideal for those kinds of interactions for programmatic interactions or machine to machine interactions now let's get
Chapter 13: OpenID Connect
58:0158 minutes, 1 secondinto our last major type of authentication which is O 2.0 or open ID
58:0858 minutes, 8 secondsconnect whatever it is called okay why do we need this why did we come up with it and everything surrounding it up
58:1758 minutes, 17 secondsuntil now up until now we have discussed different types of authentic State pull and stateless and API keys and all we
58:2458 minutes, 24 secondshave a very simple setup right right we create an account with uh username and password and every time you have to
58:3158 minutes, 31 secondsprovide that authenticate yourself and you get a token and you return all and that's how the whole workflow works and the more platforms you visit the more
58:4158 minutes, 41 secondssites you visit in your computer in your system the more credentials you create the more credentials you have to
58:4858 minutes, 48 secondsremember or the more credentials you have to maintain if you use a password manager this approach became a little problematic why first thing is security
58:5758 minutes, 57 secondsrisk reusing password was very common uh during the initial era now I hope people have become more aware of this and they
59:0659 minutes, 6 secondsuse uh automatic password generators and password managers to maintain their passwords but during the initial internet era reusing passwords like 1 2
59:1559 minutes, 15 seconds3 4 5 or the string password was very common and a single breach compromised a lot of accounts the first thing with
59:2459 minutes, 24 secondsthis password based approach was Secure risks reusing the same kind of passwords in multiple platforms or multiple
59:3159 minutes, 31 secondswebsites the second thing is fatigue all this huge number of accounts to manage was very overwhelming for a
59:4059 minutes, 40 secondssingle user and that gave rise to what we call it's a very important Concept in
59:4559 minutes, 45 secondsoath is called delegation Del sorry delegation what delegation means is we
59:5459 minutes, 54 secondsquickly came to a class of problem a problem for example websites one website started needing
1:00:041 hour, 4 secondsaccess to other websites resources for example a travel app a travel app like
1:00:121 hour, 12 secondsuh a hotel booking or a train booking app it needed access to access to Gmail
1:00:191 hour, 19 secondsyour Gmail account to scan your flight tickets to programmatically scan your flight tickets that is one example of
1:00:281 hour, 28 secondsone platform one website needing access to resource of other platform the same way a social media app it can be
1:00:351 hour, 35 secondsanything Facebook or Twitter or anything there social media app that wants to import contacts contacts from other
1:00:451 hour, 45 secondsplatform it it can be another social media platform or it can be your Google contacts anything right it wants to
1:00:531 hour, 53 secondsimport Resource One platform wants to import resource from another platform
1:01:001 hour, 1 minuteprogrammatically see now you see the pattern this was a problem that this was a use case that we started to see uh
1:01:081 hour, 1 minute, 8 secondswhich eventually uh gave rise to W so initially what happened was the initial solution that people came up with this
1:01:171 hour, 1 minute, 17 secondsissue of how one platform or one website can get get access to resources of another platform this is how you just
1:01:251 hour, 1 minute, 25 secondsuse users came up with the solution they what they did was they shared passwords they started sharing passwords and this
1:01:331 hour, 1 minute, 33 secondswas disastrous this led to so many disasters because sharing a password
1:01:401 hour, 1 minute, 40 secondsmeant giving full access giving access to everything in your account everything in your system and there is no way to
1:01:491 hour, 1 minute, 49 secondslimit permissions and the second thing was it was impossible to re roke access
1:01:561 hour, 1 minute, 56 secondsit is impossible to revoke access without changing your password everywhere since users used passwords
1:02:031 hour, 2 minutes, 3 secondssame passwords everywhere and providing your password to one platform so that that platform can access the resource of
1:02:111 hour, 2 minutes, 11 secondsanother platform meant if you wanted to revoke the access permanently from your side you have to change your password
1:02:181 hour, 2 minutes, 18 secondsnot just in this side you have to change your password from all sides because now one platform has access to your password and it can do anything it wants which is
1:02:271 hour, 2 minutes, 27 secondsa huge security issue that came up with this solution of sharing passwords for giving platforms access to resources of
1:02:351 hour, 2 minutes, 35 secondsanother platform okay that was the solution people came up with initially right now we have a problem that we
1:02:431 hour, 2 minutes, 43 secondscalled delegation problem a delegation problem which basically means providing access of one platform to another
1:02:521 hour, 2 minutes, 52 secondsplatform providing resources of one platform to another platform programmatically by a user and that was
1:02:591 hour, 2 minutes, 59 secondsthe time in 2007 the birth of O happened which basically meant open
1:03:081 hour, 3 minutes, 8 secondsauthorization and it was not just a protocol it was a very revolutionary idea it it it it made so many things
1:03:161 hour, 3 minutes, 16 secondseasier so many things easier in our programming world that we have now so historically what happened was a couple
1:03:251 hour, 3 minutes, 25 secondsof engineer a couple of Engineers from companies like Google or Twitter started working
1:03:311 hour, 3 minutes, 31 secondson standardizing a way so that users can access user can share access from one platform to another platform which is
1:03:391 hour, 3 minutes, 39 secondsthe delegation problem and what they did was they were trying to find a way to do that without sharing passwords which was
1:03:481 hour, 3 minutes, 48 secondsa huge security risk so they came up with a technique of sharing
1:03:541 hour, 3 minutes, 54 secondstokens sharing tokens to share access the idea was this token has specific permission so a password has all the
1:04:031 hour, 4 minutes, 3 secondsaccess to your user account while a token has specific access to a specific part of your account for example if you
1:04:121 hour, 4 minutes, 12 secondsshare your Google password with me I can I can I have access to everything I can view your Google photos I can see your
1:04:211 hour, 4 minutes, 21 secondsGoogle Maps history and I can look at all your contacts and I can um see your your calendar I can add to your calendar I can remove everything I delete
1:04:281 hour, 4 minutes, 28 secondseverything I can do everything I I can I want using that password but let's say if you share a token and that token only
1:04:371 hour, 4 minutes, 37 secondshas capability to read my contacts okay not delete my contacts not add to my
1:04:431 hour, 4 minutes, 43 secondscont Del my contacts now I have permission for a specific part of a specific platform that you access that
1:04:521 hour, 4 minutes, 52 secondsyou have that I can access now I can read your Google cont tax so that was the idea that they came up with sharing
1:04:591 hour, 4 minutes, 59 secondstokens instead of passwords so there are different components uh of the technique that they came up with first was the
1:05:061 hour, 5 minutes, 6 secondsresource owner the second was the client third was resource server and the fourth
1:05:151 hour, 5 minutes, 15 secondswas authorization server and first thing who is the resource owner the user who
1:05:211 hour, 5 minutes, 21 secondsowns the data so in this case let's say it's you you are the resource owner who is the client the app that is requesting
1:05:301 hour, 5 minutes, 30 secondsaccess for example we have a uh social media app let's say it's Facebook and it is requesting access for your contacts
1:05:391 hour, 5 minutes, 39 secondsfrom your Google account so in this case client is your client in this case is Facebook who is the resource server in
1:05:461 hour, 5 minutes, 46 secondsthis case it is your Google account which is the Google server the resource server is the authorization server this
1:05:541 hour, 5 minutes, 54 secondsis the server who issues the token the token for authenticating the user this is the token that is issued by the
1:06:021 hour, 6 minutes, 2 secondsauthorization server after authenticating the user so this is how the typical flow of O 1.0 look like so
1:06:101 hour, 6 minutes, 10 secondswe are still talking about wor 1.0 we will we are yet to reach the wor 2.0 which came after this for a couple of
1:06:171 hour, 6 minutes, 17 secondsreasons that we'll discuss this is what the what 1.0f flow looked like first the client redirects the user redirects the
1:06:261 hour, 6 minutes, 26 secondsuser to the authorization server OD server okay redirects the client to the OD server the client the client who is
1:06:341 hour, 6 minutes, 34 secondsthe client in this case it is Facebook Facebook redirected you to the authorization server now what happens
1:06:411 hour, 6 minutes, 41 secondsnext the user authenticates and grants permission you click on yes I allow and these are the permissions that I want to
1:06:481 hour, 6 minutes, 48 secondsgive this server and you do that after that is successful in the third step the authorization server the server that you
1:06:571 hour, 6 minutes, 57 secondsauthenticated that you give all the permissions to that authorization servers sends token to the client client
1:07:041 hour, 7 minutes, 4 secondswho is this client in this case it is Facebook it sends the token to Facebook now the client uses the token whatever
1:07:121 hour, 7 minutes, 12 secondstoken it got from the authorization server it uses the token to access the resources what is the resource in this case your context which is in your
1:07:211 hour, 7 minutes, 21 secondsGoogle server so that's how Facebook a client get access to another platform which is Google in this case another
1:07:291 hour, 7 minutes, 29 secondsplatform's resource which are contacts in this case programmatically without you sharing the password with specific
1:07:351 hour, 7 minutes, 35 secondsset of permissions so oath 1.0 solved this problem in a very beautiful way which eradicated the problem of sharing
1:07:441 hour, 7 minutes, 44 secondsthe password to share access but then the oath 1.0 protocol evolved and we
1:07:511 hour, 7 minutes, 51 secondsended up with oo 2.0 which came around 2010 or so oath 1.0
1:07:591 hour, 7 minutes, 59 secondswas pretty revolutionary it was pretty useful but it had some limitations one of this was it was one of it was it was
1:08:091 hour, 8 minutes, 9 secondsvery complex for developers to implement the whole flow was pretty complicated for developers at that time second it
1:08:171 hour, 8 minutes, 17 secondsused cryptographic signature it used cryptographic signatures which was very error prone so these are the two
1:08:241 hour, 8 minutes, 24 secondslimitations technical limitations that what o 2.0 did was first thing it
1:08:311 hour, 8 minutes, 31 secondsintroduced beer tokens which is much much much more simpler in the whole o
1:08:391 hour, 8 minutes, 39 secondsworkflow it is more vulnerable but it made implementations more simple second it allowed developers it allowed
1:08:481 hour, 8 minutes, 48 secondsdevelopers to choose flows based on the app type depending on whether the your app is a mobile or it is a server side
1:08:571 hour, 8 minutes, 57 secondsapp or it is a device only app or like for example device code app for example Smart TV depending on different
1:09:051 hour, 9 minutes, 5 secondsdifferent use case depending on your device that you are using these techniques on it it provided different flows a couple of flows that you might
1:09:151 hour, 9 minutes, 15 secondsuh hear is au code flow authorization code flow for server side apps server
1:09:221 hour, 9 minutes, 22 secondsside apps second implicit flow implicit flow for browser based apps which is now discouraged due to security risks third
1:09:311 hour, 9 minutes, 31 secondsclient credentials flow for machine to machine communication machine to machine communication like communication between
1:09:381 hour, 9 minutes, 38 secondstwo servers without any involvement of user or browsers or any human interactions and fourth is device code
1:09:461 hour, 9 minutes, 46 secondsflow device code flow is used in in devices where we have limited input where we don't have uh inputs like
1:09:541 hour, 9 minutes, 54 secondskeyboards and Mouse and all for example one of a major example is smart TV smart TV authentication uses a flow called
1:10:031 hour, 10 minutes, 3 secondsdevice code flow okay and o 2.0 came with all these features it came with bar token and it came with all these different types of flows for different
1:10:111 hour, 10 minutes, 11 secondstypes of devices depending on where you are implementing your authentication but one thing that I missed to say here was
1:10:191 hour, 10 minutes, 19 secondsO was great for authorization was great for authorization but but it did not
1:10:271 hour, 10 minutes, 27 secondssolve the issue of authentication so if you remember authentication is providing an identity saying who you are and
1:10:341 hour, 10 minutes, 34 secondsauthorization is saying what can you do what all permissions do you have what all capabilities do you have in the platform and authentication is who are
1:10:431 hour, 10 minutes, 43 secondsyou in the platform what is your identity what is your name what is your ID and all and authorization is what is your permission okay so o solved the
Chapter 14: Choosing auth methods
1:10:511 hour, 10 minutes, 51 secondsissue of authorization using delegation but it did not solve the issue of authentication so that's when in
1:10:591 hour, 10 minutes, 59 seconds2014 or so people came up with open ID connect or simply called oidc which was
1:11:081 hour, 11 minutes, 8 secondsbuilt on top of O 2.0's security mechanisms to fill the gap of authentication in the whole
1:11:151 hour, 11 minutes, 15 secondsauthorization workflow so this is how it works what oidc did on top of oath was
1:11:231 hour, 11 minutes, 23 secondsopen ID connect extended o 2.0 by introducing what you call it ID token we
1:11:301 hour, 11 minutes, 30 secondsdid not have that in O 2.0 and the ID token was typically a JWT we have already discussed JWT for the reasons
1:11:381 hour, 11 minutes, 38 secondsfor reasons like this because we will keep coming across JWT is in multiple areas of authentication and authorization that's why we discussed
1:11:451 hour, 11 minutes, 45 secondsabout jws in the initial part of the video so what open ID connect did was it introduced a concept called ID token in
1:11:531 hour, 11 minutes, 53 secondsthe O 2.0 workflow an ID token was nothing but a JWT which had information like user ID when they
1:12:021 hour, 12 minutes, 2 secondslogged in which happened because of the field issued at and the issuing authority who issued the token who was
1:12:101 hour, 12 minutes, 10 secondsthe authority who was the platform that issued the token to this user and all this information that was in the
1:12:171 hour, 12 minutes, 17 secondsJWT the JWT also had information like the user's name and the users email and all the information that the needing
1:12:251 hour, 12 minutes, 25 secondsparty once from the other platform and because of open ID connect now you can go to any platform and major pretty much
1:12:331 hour, 12 minutes, 33 secondsall the platforms have this feature now you can do sign in with Google sign in with Facebook sign in with Discord and
1:12:401 hour, 12 minutes, 40 secondsthose features use open ID connect behind the scenes to take your identity from let's say you do sign in with
1:12:481 hour, 12 minutes, 48 secondsGoogle so what happens is it takes your identity your email and your Google image your Google profile picture your
1:12:551 hour, 12 minutes, 55 secondsname and all whatever the profile information it asks for it takes your identity from Google and it stores in
1:13:041 hour, 13 minutes, 4 secondstheir database or it just uses that to identify you to authenticate you using Google without having its own
1:13:111 hour, 13 minutes, 11 secondsauthentication mechanisms so that's the use of open ID connect it introduced a layer of identification on top of O 2.0
1:13:211 hour, 13 minutes, 21 secondsso this is how a typical open ID connect based workflow works works first thing the client in this case so let's say you
1:13:291 hour, 13 minutes, 29 secondswent to a platform you went to a platform for note taking the client and you click on sign in with Google so this
1:13:371 hour, 13 minutes, 37 secondsclient the not taking app it redirects you to the authorization server we discussed about authorization server
1:13:441 hour, 13 minutes, 44 secondsjust before it redirects you to the authorization server the user logs in into the Google account since they did
1:13:531 hour, 13 minutes, 53 secondssign in with Google they log Lo in using the Google account from the Google's authorization server not from the client's server they do it from the
1:14:011 hour, 14 minutes, 1 secondGoogle's authorization server they login they provide whatever permissions that was asked by the client for example reading the users email or the name or
1:14:101 hour, 14 minutes, 10 secondsthe profile picture whatever you grant those permissions and the authorization server sends two things a authorization
1:14:181 hour, 14 minutes, 18 secondscode an authorization code and an ID token back to the client to the not taking platform then what the client
1:14:271 hour, 14 minutes, 27 secondsdoes in the second step it uses the code and an ID token is optional at this stage in some workflows and when the
1:14:351 hour, 14 minutes, 35 secondsclient uses the Au code the authorization code in the Second Step It exchanges the authorization code with
1:14:421 hour, 14 minutes, 42 secondsthe server with the with the resource server for a access token for a access token on behalf of the user and an ID
1:14:511 hour, 14 minutes, 51 secondstoken if did not get the ID token in the first s it gets an ID token toen in the second step and the ID token will have jws and inside the JWT it will have the
1:15:001 hour, 15 minutesusers's ID users name different values of the user and the access token using the access token the not taking server
1:15:081 hour, 15 minutes, 8 secondsthe client can do different different operations on behalf of the user in the resource server so now let's say the not
1:15:171 hour, 15 minutes, 17 secondstaking server asked for Google keeps access okay all the notes that you have in your Google keep it ask for that
1:15:241 hour, 15 minutes, 24 secondsaccess during the authorization workflow so and you granted that access now when everything is done it uses the Au code
1:15:321 hour, 15 minutes, 32 secondsto get this access token now the note taking server can store this token this access token and it can get all your
1:15:391 hour, 15 minutes, 39 secondsnotes from Google server using this access token on behalf of you now that's the use of open ID connect now the
1:15:481 hour, 15 minutes, 48 secondsclient platform the not taking platform can authenticate on behalf of you it can
1:15:551 hour, 15 minutes, 55 secondspose as you it can appear as you to the Google server and it can ask for stuff whatever the stuff it asked permission
1:16:021 hour, 16 minutes, 2 secondsfrom you not any uh kind of stuff only the stuff it has permission for in this case all the notes from your Google keep
1:16:101 hour, 16 minutes, 10 secondsokay that's how the whole workflow works so you can imagine or 2.0 and open ID connect together as security guards or
1:16:201 hour, 16 minutes, 20 secondskey makers of the digital age of the digital Modern Age they ensure that no
1:16:261 hour, 16 minutes, 26 secondsone not a user or a platform gets more access than they need or then they have
1:16:331 hour, 16 minutes, 33 secondsasked for in the first place from the user so they only get access to those resources that they have access for that
1:16:401 hour, 16 minutes, 40 secondsthey have permission for and protocols like o 2.0 and open ID connect make sure that it happens it stays like that and
1:16:491 hour, 16 minutes, 49 secondstogether these two revolutionary technologies have transformed the internet from a password sharing chaos into a secure into a secure modern
1:16:581 hour, 16 minutes, 58 secondsinterconnected system and because of these two technologies we have so many new features in so many platforms that
1:17:061 hour, 17 minutes, 6 secondswe can integrate one system into another we can do different types of uh resource sharing we can type do different types
1:17:131 hour, 17 minutes, 13 secondsof permission sharing and all those different things that can happen because of O 2.0 and open ID connect now the
1:17:201 hour, 17 minutes, 20 secondsquestion is when should you use which type of authentication now that we discussed the four major types of authentication that we use uh in the
1:17:281 hour, 17 minutes, 28 secondsmodern age that you should be aware of as a backend engineer which technique which type of authentication that you
1:17:351 hour, 17 minutes, 35 secondsuse in which kind of situation so this can help you decide on that so these are
1:17:421 hour, 17 minutes, 42 secondssome of the thumb rules stateful authentication using a session ID or a GW taken and a persistent storage you
1:17:491 hour, 17 minutes, 49 secondsuse stateful authentication for typically all your web app based authentication work workflows uh which comprise of pretty much a large portion
1:17:591 hour, 17 minutes, 59 secondsof our SAS based models right that's a stateful authentication is ideal for that kind of scenario where user
1:18:071 hour, 18 minutes, 7 secondsspecific session data is stored on the server okay State stateless authentication is ideal for apis or
1:18:151 hour, 18 minutes, 15 secondsscalable systems which have distributed servers all over the world and where tokens carry users info or users data we
1:18:231 hour, 18 minutes, 23 secondshave o authentications this is ideal for third party Integrations and providing login via external providers like Google Facebook
1:18:321 hour, 18 minutes, 32 secondsDiscord and all we have API key based authentication which is ideal for server to server or machine to machine communication or a let's say single
1:18:411 hour, 18 minutes, 41 secondspurpose client access to apis so that's pretty much all the four kinds of authentication and a simple thumb rule
1:18:481 hour, 18 minutes, 48 secondsto decide you on when to use what in my experience you will use stateful authentic and stateless authentication
1:18:561 hour, 18 minutes, 56 secondsmost of your times when you're building your apis okay and with that we have pretty much talked about everything that
1:19:031 hour, 19 minutes, 3 secondsyou need to know as a backend engineer about authentication that you need to understand about authentication and now
1:19:101 hour, 19 minutes, 10 secondswe can move on to authorization this is not as vast as authentication but just you can still get an high level idea of
Chapter 15: Introduction to Arback
1:19:191 hour, 19 minutes, 19 secondswhat it is about as I have already mentioned the the on line explanation of of authorization is authentication is
1:19:271 hour, 19 minutes, 27 secondsbasically the who which means who the identity of the user and authorization is the permissions of the user what a
1:19:351 hour, 19 minutes, 35 secondsuser can do and authentication is who the user is in the platform those are the two questions that can help you
1:19:431 hour, 19 minutes, 43 secondsunderstand the difference between authentication and authorization now moving on to authorization what was the need of it why did people come up with
1:19:511 hour, 19 minutes, 51 secondsthis concept called authorization circling back to our example let's say we have a user that logged into our
1:19:591 hour, 19 minutes, 59 secondssystem we have a server and let's say it's a not taking platform it's a not taking platform and the user
1:20:071 hour, 20 minutes, 7 secondslogged into our platform or logged into our server using the appropriate credentials so it provided the email or
1:20:141 hour, 20 minutes, 14 secondspassword or whatever the credentials need are and it authenticated itself into the platform now it can create notes it can delete notes it can update
1:20:231 hour, 20 minutes, 23 secondsnotes whatever the typical function it of a not teing platform is that's one part second part comes is you as the
1:20:301 hour, 20 minutes, 30 secondscreator of this platform is a creator of this platform you need to your platform has an ability or let's say a delete
1:20:381 hour, 20 minutes, 38 secondsfeature and the delete feature actually does not delete the note permanently it stores the note in kind of a recycle bin
1:20:461 hour, 20 minutes, 46 secondsor a trash can so the user has the ability they can either delete it permanently or it will will get
1:20:551 hour, 20 minutes, 55 secondsautomatically deleted after 30 days after 30 days let's say all these notes move into another Zone they get deleted
1:21:021 hour, 21 minutes, 2 secondsfor the user but it don't get permanently deleted from the database they move into another Zone let's call
1:21:101 hour, 21 minutes, 10 secondsthis dead zone it all the nodes after 30 days they move into this Zone called Dead Zone okay and now the requirement
1:21:191 hour, 21 minutes, 19 secondsis you as a creator of the note taking platform you want to is these notes programmatically using another UI called
1:21:271 hour, 21 minutes, 27 secondsadmin UI so you are the administrator you're the Creator UI or another UI called Creator UI you as an administrator of this platform or a
1:21:351 hour, 21 minutes, 35 secondscreator of this platform want to have some permission some capability which are not granted to all the users of this
1:21:441 hour, 21 minutes, 44 secondsplatform which are not granted to every user you want special permissions for this platform and you want to create
1:21:511 hour, 21 minutes, 51 secondsanother UI for yourself in for this case one solution for that is one solution for that is you can let's say come up
1:22:001 hour, 22 minuteswith a random string and you can send the string with each API and using that
1:22:061 hour, 22 minutes, 6 secondsyou can say that okay so uh the server will identify that this is coming from the Creator give the access to those
1:22:141 hour, 22 minutes, 14 secondscapabilities which are not accessible to all the users now the problem with that is this is this has security flaws since
1:22:211 hour, 22 minutes, 21 secondsyou are sending this special string this is this god mode string in your apis if someone intercepts this string they get
1:22:301 hour, 22 minutes, 30 secondshold of the string they can do a lot of uh disastrous thing to your platform they can entirely clean the DB they can
1:22:371 hour, 22 minutes, 37 secondsmess with other users data they can do a lot of Stu there is a huge security risk with this approach that is the first
1:22:441 hour, 22 minutes, 44 secondspart the second part is what if you want to give the same level of access the same level of special access to other
1:22:511 hour, 22 minutes, 51 secondsusers other users let's say to your friends are people who regularly maintain the platform you want to give
1:22:581 hour, 22 minutes, 58 secondsthem these special permissions so now you have to either give that string to them or you will create more strings and
1:23:081 hour, 23 minutes, 8 secondsadd the support in your server to allow for those strings for the special permissions now as you can see the system just got more complicated than it
1:23:161 hour, 23 minutes, 16 secondswas before and it is very difficult to manage the access now and it is more prone to security flaws use cases like
1:23:241 hour, 23 minutes, 24 secondsthis use cases like this I have oversimplified the use case but all in all what you can see is
1:23:311 hour, 23 minutes, 31 secondsproviding specific permissions providing specific permissions to specific users on a
1:23:401 hour, 23 minutes, 40 secondsplatform is basically called authorization what authorization means is not all users in the platform have
1:23:491 hour, 23 minutes, 49 secondsthe same level of access not all users can do the can do the same thing some users have different capabilities some
1:23:581 hour, 23 minutes, 58 secondsusers have more capabilities some users have less capabilities some users have completely different set of capabilities than the other users and if you're
1:24:061 hour, 24 minutes, 6 secondsbuilding a multi-tenant architecture let's say you are providing users to create organizations and in that
1:24:131 hour, 24 minutes, 13 secondsorganization you want users the admin to provide different permissions to different kinds of members so you want
1:24:211 hour, 24 minutes, 21 secondsto provide you want to provide the admin the capability so that the admin can assign read or write permission to some
1:24:281 hour, 24 minutes, 28 secondsusers and only read permissions to some users so because of the need of these kinds of scenarios people came up with
1:24:361 hour, 24 minutes, 36 secondsauthorization techniques and one of the most famous ones that we use still in the modern age that you as a backend
1:24:441 hour, 24 minutes, 44 secondsengineer should be familiar with is arback which stands for role based Access Control okay and it's called role
1:24:521 hour, 24 minutes, 52 secondsbased access control because this this is how it typically Works in a typical platform we have different roles one can be a user role it can be an admin role
1:25:011 hour, 25 minutes, 1 secondit can be a moderator role we have different roles and different roles are assigned different set of permissions let's say a user role is only assigned
1:25:111 hour, 25 minutes, 11 secondsread permission admin role is assigned read and write permission same way a moderator role is only assigned read and
1:25:201 hour, 25 minutes, 20 secondswrite permission depending on the role and you can create create your own custom roles with own with its own set of permissions on different different
1:25:291 hour, 25 minutes, 29 secondskinds of resources let's say a notes users have read write and delete but on a different resource let's say accessing
1:25:371 hour, 25 minutes, 37 secondsThe Dead Zone notes that permission is only provided to admin you can go as
1:25:441 hour, 25 minutes, 44 secondsgranular as you want using different roles and permissions and that's all there is to it in our back and authorization so this is how a typical
1:25:531 hour, 25 minutes, 53 secondsworkflow works so in a platform a user registers or a user signs up and the server assigns it a role let's say it
1:26:021 hour, 26 minutes, 2 secondsassigns it a user role or depending on the use case it assigns it a admin role and in the subsequent request once the
1:26:101 hour, 26 minutes, 10 secondsuser sends its token or it could be session ID using stateful session ID using stateful authentications or a JWT
1:26:171 hour, 26 minutes, 17 secondsusing stateless authentication whatever the means of authentication it is it sends its identification
1:26:241 hour, 26 minutes, 24 secondsand the server can deduce what is the role of the user using that token or it can do a database lookup and see what
1:26:321 hour, 26 minutes, 32 secondsthe assigned role of that user is whether the role is user or the role is admin and depending on the role of that
1:26:401 hour, 26 minutes, 40 secondsuser that is deduced early in the request cycle and it is passed on to the next set of middlewares uh we'll talk
1:26:481 hour, 26 minutes, 48 secondsabout middleware and how the middleware chain works in the in a future video but imagine in the first entry point the
1:26:541 hour, 26 minutes, 54 secondsserver checks your uh your identity and checks your role and it attaches that information so that the next set of code
1:27:031 hour, 27 minutes, 3 secondsthe next set of logic that next set of logic can have access to this information so that they can decide
1:27:091 hour, 27 minutes, 9 secondswhether whether a user has access to the dead zone notes and the user will have access to the dead zone notes if the
1:27:181 hour, 27 minutes, 18 secondsrole is admin and if the user role is uh user if the role is user then the API will fail and it will the server will
1:27:261 hour, 27 minutes, 26 secondssend an error called forbidden with status 403 which means you don't have enough permission to perform this task
1:27:341 hour, 27 minutes, 34 secondsor access this resource that's the whole idea of arback role based access control and that's pretty much all you need to
1:27:411 hour, 27 minutes, 41 secondsknow about authorization and our back since we are talking about authentication authorization and it's in
Chapter 16: Security best practices
1:27:481 hour, 27 minutes, 48 secondsthe context of back and Inus two things that I want people to know these two things is sending appropriate error messages in
1:27:571 hour, 27 minutes, 57 secondsthe authentication workflow and some info about timing attacks so the first thing error messages during the course of authentication there will be
1:28:051 hour, 28 minutes, 5 secondsinstances when you have to send messages to the client the user logs in with a certain email and you could not find
1:28:131 hour, 28 minutes, 13 secondsthat email in your database and you send a very helpful message called user not found or let's say the email was found
1:28:201 hour, 28 minutes, 20 secondsbut the password was incorrect so you sent a friendly message called incorrect password the same way the user tried
1:28:271 hour, 28 minutes, 27 secondsinvalid credentials for sometimes for invalid credential for a few times and you send a message account locked due to too many failed
1:28:361 hour, 28 minutes, 36 secondsattempts and while these messages are helpful for legitimate users they also
1:28:421 hour, 28 minutes, 42 secondsprovide attackers with clues for example if the error indicates user not found the attacker learns that the username
1:28:501 hour, 28 minutes, 50 secondsdoes not exist and if they're trying to breach users some users account they will move on to the next user they will
1:28:581 hour, 28 minutes, 58 secondstry with a different email and they will keep moving on to the next users if they have a certain list of users they that
1:29:051 hour, 29 minutes, 5 secondsthey want to breach the same way if you send a message called incorrect password now the attacker knows that the username
1:29:131 hour, 29 minutes, 13 secondswas correct and now they only have to breach the password so they will try a list of brute passwords using brute
1:29:211 hour, 29 minutes, 21 secondsforcing or dictionary attacks and they will there attack surface will increase because they had some kind of
1:29:281 hour, 29 minutes, 28 secondsconfirmation from you as a server as a backend engineer you should be aware that never send specific messages when
1:29:351 hour, 29 minutes, 35 secondsit is about authentication right never send friendly messages like these always keep any message related to
1:29:431 hour, 29 minutes, 43 secondsauthentication generic so you can do you can save authentication failed you can do authentication failed for all the
1:29:511 hour, 29 minutes, 51 secondsthree cases does not matter what happens what kind of uh authentication failure happens always send a generic message to
1:29:591 hour, 29 minutes, 59 secondsthe client so that the attacker is always uh confused if if it's an attacker it's confused that what is the
1:30:081 hour, 30 minutes, 8 secondsnext set of actions it they should take to breach the system that's one important thing you have to remember always send generic error messages
1:30:171 hour, 30 minutes, 17 secondsduring your authentication workflow during your authentication life cycle do not send friendly client friendly or user friendly error messages
1:30:251 hour, 30 minutes, 25 secondsparticularly in this workflow you can send user friendly error messages during other workflows like validations or other apis in the security World there
1:30:341 hour, 30 minutes, 34 secondsis another kind of attack even though it is rare it is called a timing attack and how it works is in a typical
1:30:441 hour, 30 minutes, 44 secondsauthentication workflow when the user submits their credential the email and
1:30:501 hour, 30 minutes, 50 secondsthe password first the server verifies the the username or the email or the username whatever it is provided for the
1:30:581 hour, 30 minutes, 58 secondsfirst field it verifies it if it tries to find if it exists if the user exists in the platform then the next step is if
1:31:071 hour, 31 minutes, 7 secondsthey are handling it they check if the account is locked or if the account is suspended for a few time because of a couple of invalid credentials that the
1:31:161 hour, 31 minutes, 16 secondsuser has tried with in the near past so servers have this mechanism where they lock a a particular user account for
1:31:251 hour, 31 minutes, 25 secondssome time for 2 minutes or 4 minutes or a day if they try too many invalid
1:31:321 hour, 31 minutes, 32 secondsauthentication attempts so the second step is first step is find user second step is check if they are locked okay if
1:31:401 hour, 31 minutes, 40 secondsthey are not locked third step is comparing the password the provided password with the stored hash the stored
1:31:501 hour, 31 minutes, 50 secondshash that the server has stored in the database because passwords are not stored in plain text when you sign up
1:31:571 hour, 31 minutes, 57 secondsinto a platform your password is taken they're hashed into a particular cryptographically safe string then they
1:32:051 hour, 32 minutes, 5 secondsare stored in the database and there is no way to get the plain text value of that password even for the server right the server can only encrypt that
1:32:141 hour, 32 minutes, 14 secondspassword in into a particular string and then it can store that password so that so that the next time you provide your
1:32:211 hour, 32 minutes, 21 secondspassword it can compare it can hash that password it can encrypt that password into the same form it can fetch the
1:32:301 hour, 32 minutes, 30 secondspreviously stored password from the database and then it can compare those two that's the way servers check if the
1:32:381 hour, 32 minutes, 38 secondspassword is correct or not that's the typical workflow of checking if the user has provided correct password or not they take the provided password they
1:32:461 hour, 32 minutes, 46 secondshash it using the same algorithms using the same key and they check that version with the stored hashed version in the the database and they check if they are
1:32:551 hour, 32 minutes, 55 secondssame or not they're not same then the password is incorrect okay that is the third step check password and now the problem here is if the username is
1:33:041 hour, 33 minutes, 4 secondsinvalid if the username is invalid in the first step the system will terminate there only and you will get uh some
1:33:111 hour, 33 minutes, 11 secondsresponse that user not found and that will have a faster response time as compared to the system failing at the
1:33:201 hour, 33 minutes, 20 secondsthird step at the third step where username is is valid but the password is incorrect In this case the response will
1:33:281 hour, 33 minutes, 28 secondshave some kind of delay because it failed in the third step and the system will take a little longer due to the
1:33:351 hour, 33 minutes, 35 secondsadditional step of hashing the password hashing the password takes a little longer than doing the other operations
1:33:421 hour, 33 minutes, 42 secondsthat's why if the username is invalid the system will have a faster response if the password is invalid system will
1:33:501 hour, 33 minutes, 50 secondshave a little delay in the response and use using that parameter that delay whatever 200 milliseconds or whatever
1:33:571 hour, 33 minutes, 57 secondsthe delay is attackers can can find out whether that username was correct or not
1:34:041 hour, 34 minutes, 4 secondsor at what step the server failed to authenticate and they can find if the usern name was invalid or the password
1:34:111 hour, 34 minutes, 11 secondswas invalid and they can use this strategy and they can use this information to further strategize their
1:34:201 hour, 34 minutes, 20 secondsattack plan they can decide whether to Target on the username or to Target on the password based on brute force or
1:34:281 hour, 34 minutes, 28 secondsdictionary attacks and all so what you can do is as a backend engineer to defend against these kinds of timing
1:34:351 hour, 34 minutes, 35 secondsattacks you can you have to make sure that authentication systems must introduce measures to equalize the response times one method you can use is
1:34:441 hour, 34 minutes, 44 secondsconstant time operations there are some cryptographically secure constant time comparison functions for password hashes
1:34:511 hour, 34 minutes, 51 secondsthese functions ensure that execution time does not vary based on the input similarity that is one method you can
1:34:591 hour, 34 minutes, 59 secondsuse the second method that you can use this you can simulate a response delay uh using whatever programming language
1:35:071 hour, 35 minutes, 7 secondsthat you're using if you're using node just you can do set timeout or if you're using goang you can do time do sleep so
1:35:141 hour, 35 minutes, 14 secondsyou can do a simulation so that even in case of username not matching the system does not send a response immediately it
1:35:231 hour, 35 minutes, 23 secondssimulates some kind of response like 200 milliseconds of delay and then send a response so that the attackers cannot measure the timing differences between a
1:35:311 hour, 35 minutes, 31 secondsusername failing and a password failing because you are simulating a fake delay but these are the two major kinds of
1:35:391 hour, 35 minutes, 39 secondssecurity related information that you should have in mind while you are implementing authentication and authorization and with that that's all
1:35:471 hour, 35 minutes, 47 secondsabout authentication and authorization that you should know as a backend engineer and in the next video we will move on to validations and
1:35:551 hour, 35 minutes, 55 secondstransformations

Sync to video time
```
