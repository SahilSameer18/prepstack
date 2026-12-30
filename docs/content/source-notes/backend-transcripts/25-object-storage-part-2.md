# Video 25 (source 24) — Object Storage - Everything You Need to Know: Part -2

- Creator: Sriniously.
- Playlist entry/source label: 25 / 24.
- Video ID: `iWrVCxexUWY` (owner-supplied link).
- Canonical source: https://www.youtube.com/watch?v=iWrVCxexUWY
- Supplied source: https://www.youtube.com/watch?v=iWrVCxexUWY&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=25
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 49:37 (owner-supplied playlist metadata).
- Provenance: transcript copied from the owner's attached `Pasted text.txt` (attachment `4e6a269b-d380-4280-9025-1ea6b8e1f367`), including 18 chapter labels and timestamps through 49:29. Topic summary and timestamp index supplied separately in chat.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Owner-supplied topic summary

- Why a single PUT breaks: the 5 GB limit, all-or-nothing, throughput and progress
- Multipart upload: create, upload part, complete, and abort
- Part size, the 10,000 part cap, and the formula that gets it right
- Why the ETag on a multipart object is not the MD5 of your file
- The incomplete uploads you are billed for every month and cannot see
- Pre-signed URLs and multipart together, end to end
- Downloads: pre-signed GET, CDN caching, and why signed URLs kill your cache hit rate
- Range requests: seeking, resumable downloads and parallel downloads
- Segmented streaming, adaptive bitrate, and what none of it changes for your bucket
- Cost: storage, operations and egress

## Owner-supplied timestamp index

Links retain the supplied video, playlist position and seek time; incidental tracking parameters are omitted. The final supplied label is truncated and is preserved as received. This index and its technical claims have not been independently verified.

- [0:00](https://www.youtube.com/watch?v=iWrVCxexUWY&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=25) — Why a single PUT stops working
- [4:30](https://www.youtube.com/watch?v=iWrVCxexUWY&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=25&t=270s) — Multipart upload: the three calls
- [8:16](https://www.youtube.com/watch?v=iWrVCxexUWY&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=25&t=496s) — Choosing the part size, and the 10,000 part cap
- [11:45](https://www.youtube.com/watch?v=iWrVCxexUWY&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=25&t=705s) — The ETag trap on multipart objects
- [13:41](https://www.youtube.com/watch?v=iWrVCxexUWY&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=25&t=821s) — Abandoned uploads: the storage you pay for and cannot see
- [16:24](https://www.youtube.com/watch?v=iWrVCxexUWY&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=25&t=984s) — Pre-signed URLs and multipart, the full architecture
- [19:21](https://www.youtube.com/watch?v=iWrVCxexUWY&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=25&t=1161s) — Four implementation notes, and resumable uploads
- [22:28](https://www.youtube.com/watch?v=iWrVCxexUWY&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=25&t=1348s) — Demo: a 2 GB upload, 125 parts, five at a time
- [25:01](https://www.youtube.com/watch?v=iWrVCxexUWY&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=25&t=1501s) — Downloads: never proxy them through your server
- [27:46](https://www.youtube.com/watch?v=iWrVCxexUWY&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=25&t=1666s) — Pattern 1: a public bucket, or a CDN in front of a private one
- [29:03](https://www.youtube.com/watch?v=iWrVCxexUWY&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=25&t=1743s) — Pattern 2: pre-signed GET, and why it kills your cache
- [32:51](https://www.youtube.com/watch?v=iWrVCxexUWY&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=25&t=1971s) — Range requests: 206, Content-Range and 416
- [34:46](https://www.youtube.com/watch?v=iWrVCxexUWY&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=25&t=2086s) — What ranges unlock: seeking, resuming, parallel downloads
- [37:11](https://www.youtube.com/watch?v=iWrVCxexUWY&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=25&t=2231s) — Demo: range requests against MinIO
- [39:04](https://www.youtube.com/watch?v=iWrVCxexUWY&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=25&t=2344s) — Segmented streaming, HLS and DASH
- [41:40](https://www.youtube.com/watch?v=iWrVCxexUWY&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=25&t=2500s) — What changes on the storage side (nothing)
- [43:18](https://www.youtube.com/watch?v=iWrVCxexUWY&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=25&t=2598s) — Cost: storage, operations a

## Supplied transcript

```text
Chapter 1: Why a single PUT stops working
0:000 secondsEverything we have done so far works great for a few hundred megabytes. Now
0:077 secondslet's talk about large files and we will see why a single put request stops
0:1414 secondsworking and there can be around four separate reasons for that. Reason one is
0:2222 secondshard limit which means that a single put request a single upload request cannot
0:2828 secondsexceed more than 5GB and this condition is not enforced by any specification or
0:3535 secondsyour back end. It is enforced by the API itself by the object storage itself. So
0:4343 secondsif your product accepts something like a big videos or CAD files or database terms or some kind of big wedding
0:5252 secondsfootage, drone footage, anything these files tend to be very large in size.
0:5757 secondsThat's why if you are accepting any of these kinds of large files, then you are
1:041 minute, 4 secondsarchitecturally required to implement something else instead of what we have seen so far. Reason two is that a single
1:141 minute, 14 secondsput request is either all or nothing. So if you are uploading a file and you have
1:211 minute, 21 secondsreached till 4.8 GB of the whole 5GB file and at that moment your Wi-Fi
1:291 minute, 29 secondsblinks for a while maybe the power changed from your main connection to your backup connection. So during that
1:371 minute, 37 secondsone moment your Wi-Fi goes off and comes again and the moment that happens your upload is canled. There is no resume
1:441 minute, 44 secondsbutton there and the next time you attempt it again starts from zero and on a real consumer connection which means
1:531 minute, 53 secondsthat most people who are on their mobile data not a professional Wi-Fi which has
1:591 minute, 59 secondsaround 100 or 200 Mbps speed on typical mobile networks the transfer would have
2:062 minutes, 6 secondstaken around 20 to 30 minute and in between that transfer even if the network glitch es for once their whole
2:152 minutes, 15 secondsoperation is canceled and they have to start again from scratch and the network glitching for a while is very common
2:222 minutes, 22 secondsespecially when you are on a mobile network. Reason three is throughput and this one goes into networking a little.
2:312 minutes, 31 secondsIt it means that a single TCP connection which is the connection using which we communicate the client and server. TCP is the one that exist behind HTTP.
2:422 minutes, 42 secondsAnyway, a single TCP connection it cannot saturate a network link which means that the throughput is is limited.
2:512 minutes, 51 secondsIt is bounded roughly by the window size divided by the roundtrip time and on top of that it is extremely sensitive to any
3:003 minuteskind of packet loss. If you lose one packet, the whole congestion window collapses and it has to climb back up
3:083 minutes, 8 secondsagain. And because of that, you might have a 200 mgabit connection, any of the
3:153 minutes, 15 seconds500 connection that we have these days, but still your single stream upload it stays at 30 mgabits. And this is the
3:243 minutes, 24 secondsreason why. And the fix for that is at the network level, which is just more number of connections. So multiple
3:323 minutes, 32 secondsparallel streams they each will get their own congestion window and even if one of them starts stalling it it will
3:393 minutes, 39 secondsnot affect the others. And this is exactly why if you have used download managers like internet download manager or free download manager these download
3:483 minutes, 48 secondsmanagers the reason they are able to push the download speed is not because they affect anything physically. They do not really affect your network speed.
3:583 minutes, 58 secondsWhat they do is they open eight different connections for the same thing and they start downloading in parallel.
4:074 minutes, 7 secondsThen the reason four is user experience.
4:094 minutes, 9 secondsIf you have a single put request, the progress that you'll get is is very rough. It is not very precise and on top of that there is no ability to pause.
4:204 minutes, 20 secondsThere is no ability to survive an upload. If for some reason uh some kind of network connection error happens or
4:274 minutes, 27 secondsthe tab closes or something like that because of all these reasons we have this technique called a multi-art upload
Chapter 2: Multipart upload: the three calls
4:344 minutes, 34 secondsand the whole protocol is only three calls. Step one it is create multiart
4:414 minutes, 41 secondsupload. Here what happens you tell the service your object provider service the bucket the key the content type and in
4:514 minutes, 51 secondsreturn it gives you back an upload ID and what is that upload ID? It is basically a staging area. If you have
4:584 minutes, 58 secondsused git you will know what staging means which is it is not yet committed and you have some dirty changes in the
5:075 minutes, 7 secondsarea and if you want you can get rid of them. So a staging area which is the phase before you finally make a commit.
5:165 minutes, 16 secondsYou can imagine it like that. So this is the area where all these parts that we are going to see they will accumulate.
5:245 minutes, 24 secondsThey will get stored. But at this point nothing exists right? Nothing exists at your key. Which means that if someone
5:335 minutes, 33 secondsdoes a get call, if someone tries to fetch that particular key, that particular object, they are going to get a 404 not found error because it is
5:425 minutes, 42 secondsstill in the staging area. The object has not been created yet until the very end where we will commit. Now step two
5:505 minutes, 50 secondswhich is upload part which is once per chunk you send the upload ID a part number and the bytes and the important
5:595 minutes, 59 secondsproperty here is all of these are completely independent HTTP requests and because of that they can go in parallel
6:086 minutes, 8 secondsand they can go in any order which means part seven if you have seven parts it can arrive before part two arrives there
6:166 minutes, 16 secondsis no constraint there is no limitation about the ordering of the chunks and because of that each one if it fails for
6:246 minutes, 24 secondssome reason it can be retried individually without affecting any other chunks any other requests. Okay. And
6:316 minutes, 31 secondseach successful part once it reaches the service that comes back with a E tag. We have already discussed one property of E
6:406 minutes, 40 secondstag while we are discussing about conditional rate. Then this is the next property the next use of E tag which is during multipart uploads. So after each
6:496 minutes, 49 secondssuccessful attempt you will get an E tag back and you have to keep those. Why? Because you will need them at the end.
6:556 minutes, 55 secondsNow let's go to step three which is complete multiart upload where you send the upload ID plus the complete list of
7:047 minutes, 4 secondsthe part numbers and their e tags in one order. And once you send that the service it combines all of them into one
7:147 minutes, 14 secondsobject. And the the magical the surprising part here is it does not matter how many chunks there are how
7:227 minutes, 22 secondslarge the final object is. So even if for a 50GB object this whole call this the final completion call it is still
7:327 minutes, 32 secondsthe same time which means it is very fast. It does not depend on the size of the object. It does not depend on the how many chunks that you're trying to
7:397 minutes, 39 secondscombine because the service our object storage provider it is not really physically combining all the 50 GB of
7:487 minutes, 48 secondsdata. Why? Which we have already discussed because it is a metadata operation. What it does it records that
7:567 minutes, 56 secondsthis object it consists of all these parts in this order. So it it it records the structure of that object instead of
8:058 minutes, 5 secondsactually combining the data in forming one object and that is why it is extremely fast. This is one of the distinction that we made earlier which
8:128 minutes, 12 secondsis the different jobs of the metadata plane and the data plane. Okay. Now let's talk about the last tool which is
Chapter 3: Choosing the part size, and the 10,000 part cap
8:208 minutes, 20 secondsthere is a hard limit. There is a hard cap of 10,000 parts, 10,000 different chunks that you can upload with
8:288 minutes, 28 secondsmultipart, which means that the the size of the chunk that you're choosing for each part, the size of each part, it
8:368 minutes, 36 secondsdepends a lot on what you're trying to achieve. So, if you just go ahead with a default size, something like 5 mgabytes
8:438 minutes, 43 secondsper part. So, 5 mgabytes* 10,000 is 50 GB, which means that that is the largest file you can upload. You
8:518 minutes, 51 secondscannot upload beyond that because each file each chunk has already taken five MB decided by you and there is a hard
8:598 minutes, 59 secondscap of 10,000. So by mistake if you choose 5 MB and you start uploading a 60
9:069 minutes, 6 secondsGB file using multipart upload then your upload will fail exactly at the part
9:129 minutes, 12 seconds10,000. after 10,000 it allow you exactly at the part 10,01 it'll fail after 50 GB has been transferred which
9:229 minutes, 22 secondsis a very expensive operation that is why the correct approach here is to compute the part size keep the part size
9:309 minutes, 30 secondsdynamic depending on the file size instead of keeping a default size. So take the whole file size and divide it
9:389 minutes, 38 secondsby the 10,000 and whatever number you get that is the number of parts that you need to send to complete this object.
9:469 minutes, 46 secondsBut dynamic is something that we should not always do because if it is a small file then it does not make sense for us
9:549 minutes, 54 secondsto make it 10,000. So there should be another dynamic formula somewhere which decides let's say we have a default size
10:0410 minutes, 4 secondsof 16 or 32 MB and we have an object which is of a few GBs and we do this
10:1210 minutes, 12 secondswhole calculation of divided by 10,000 and etc and the final part number that we decide it should be whichever is
10:1910 minutes, 19 secondslarger either your default number that you have already decided based on your typical usage of your app or the part
10:2710 minutes, 27 secondsnumber whichever is largest you can take it that gives you a very good balance of uh choosing the part number. I
10:3410 minutes, 34 secondspersonally use around 16 or 32 mgabyte as a floor which means that it can
10:4210 minutes, 42 secondshandle files up to a 160 or 320 GB without thinking a lot about the formula
10:5010 minutes, 50 secondsand all. So why not just use huge parts like big parts? The reason is because
10:5710 minutes, 57 secondsthe part is going to be your retry granularity which means that if a single part fails you have to of course retry
11:0611 minutes, 6 secondsthe whole part you have to resend the whole thing with a new request. So if you are on a mobile connection and the
11:1311 minutes, 13 secondspart size is 500 MB 500 mgabyte and that part that particular part fails then you
11:2011 minutes, 20 secondshave to again retry with 500 MB of data as compared to if these are small parts which means that uh if it is around 16
11:2911 minutes, 29 secondsto 32 MB then retries become very cheap you don't have to worry a lot about retry being expensive. So 16 to
11:3811 minutes, 38 secondssomewhere around 64 as max is the perfect sweet spot which takes care of pretty much everything. Okay. Now let's
Chapter 4: The ETag trap on multipart objects
11:4611 minutes, 46 secondstalk about a famous bug which is related to E tag. For a normal single put request the E tag of that object is going to be MD5 hash of its contents.
11:5811 minutes, 58 secondsMD5 is a famous hashing algorithm hashing function which gets used for this. So a lot of people they very
12:0612 minutes, 6 secondsreasonably write these integrity checks which say that hash the file locally and after they receive the e tag they
12:1512 minutes, 15 secondscompare it and if both the hashes match then the file upload was clean. This
12:2212 minutes, 22 secondsworks well when you are doing the normal upload but the moment you start using the multiart uploads the e tag that you
12:3012 minutes, 30 secondsreceive it is not the MD5 hash of the thing that you just uploaded. What in in case of multiart uploads it is the hash
12:3912 minutes, 39 secondsthe MD5 hash of each binaries MD5 hash and then a hyphen and then the number of
12:4712 minutes, 47 secondsparts. So if you check the e tag of a multiart upload you'll see something like -42 in the end. So if you need uh
12:5612 minutes, 56 secondsreal end to-end integrity, you should not use e tax. There is a separate feature called the check sum feature.
13:0313 minutes, 3 secondsThe modern SDKs if you're using AWS S3, the modern AWS S3 SDK, they will compute
13:0913 minutes, 9 secondsa CRC 32C or a 256 per part and they will let you request a full object check
13:1713 minutes, 17 secondssum and the service will verify it for you. Or what you can do is which I usually do which is compute your own SHA
13:2613 minutes, 26 seconds256 hash of the file on the client send it as user metadata and verify it in a
13:3413 minutes, 34 secondsbackground job after upload. If you do that that will also give you uh dduplication for free. Okay. Now let's
Chapter 5: Abandoned uploads: the storage you pay for and cannot see
13:4213 minutes, 42 secondstalk about the fourth call which is abot multiart upload. Let's look at what happens when a multi-art upload fails
13:5113 minutes, 51 secondshalfway. Let's say you have uploaded 300 parts and each is around 32 MB. So
13:5813 minutes, 58 secondsthat's roughly 10 GB of data sitting in the staging area. Then the user closes the tab and completion the complete
14:0714 minutes, 7 secondsmultiart API that has never called and a bot was never called. What happens then?
14:1314 minutes, 13 secondsthose 10 GB of data they are still stored and you will be still build for them every month forever even though you
14:2214 minutes, 22 secondscannot see them why because they don't really show up when you do the bucket listing when you call the list API in
14:2914 minutes, 29 secondsthe bucket why because the object itself the list tries to find the objects and since these are multipart uploads the
14:3614 minutes, 36 secondsobject does not exist yet so this is a bucket I set up for this video and And
14:4314 minutes, 43 secondsif you look at the console, it shows one object in it. A 184 mgabytes object. So
14:5114 minutes, 51 secondsas per us, as per what we see in the console, this is the object. This is the size of the data that we are being built
14:5914 minutes, 59 secondsfor right by AWS. Now if we ask the API using our AWS CLI, what do we ask? The
15:0715 minutes, 7 secondscommand is to list all the multiart uploads that are started but never finished. That's what this command does.
15:1615 minutes, 16 secondsAnd as you can see, there are three of them which are initiated days ago. And some of the parts that were already
15:2315 minutes, 23 secondspushed, they are still sitting there totaling around 460 MB. And none of
15:3015 minutes, 30 secondsthese appear anywhere in any kind of listing API. and they also don't appear in the console as we just saw but you
15:3815 minutes, 38 secondsare still paying for it. So what is the solution for this? It is to add a life cycle rule which says abort or cancel
15:4815 minutes, 48 secondsany incomplete multiart uploads after 7 days instead of accumulating all those for days and weeks and months. And that
15:5815 minutes, 58 secondsis a configuration you should have for every single bucket that you configure in your production before you start uh
16:0616 minutes, 6 secondswriting any feature before you start writing any code. 7 days is a very good balance a very good default. It it does
16:1416 minutes, 14 secondsnot really cost you anything and it permanently uh closes a leak. So very important thing to keep in mind once you
16:2116 minutes, 21 secondsstart uh using multipart uploads. Now that we have learned about both and multipart, now it's time to combine them
Chapter 6: Pre-signed URLs and multipart, the full architecture
16:3016 minutes, 30 secondsbecause that is what we use in production for uploading large files from web from our browsers. So this is
16:3816 minutes, 38 secondswhat the full architecture would look like. First, your browser makes an API call to your back end which is something
16:4616 minutes, 46 secondslike post/uploads/init and it sends the file name, the size of the file and the type of the file. Then
16:5516 minutes, 55 secondswhat your back end does, it uh checks whatever authentication and authorization it has to do. It will compute what is the ideal part size that
17:0317 minutes, 3 secondswe just talked about which is either the default or the dynamic part size whichever is the largest. Then it will
17:1117 minutes, 11 secondscall create multiart upload and it will insert a row in our database with a status called as pending which we
17:2017 minutes, 20 secondsalready talked about in the first video and then it will presend the URL for each part and as a response to the
17:2717 minutes, 27 secondsbrowser it sends the upload ID the part size for each part and all the URLs for each part. Then it's time for the browser to communicate with the bucket.
17:3817 minutes, 38 secondsSo the browser starts n parallel requests whatever the ideal concurrent connection uploads that you think is the
17:4717 minutes, 47 secondsright around four to six maybe. So n means four to six parallel put requests
17:5417 minutes, 54 secondsfrom the browser to the bucket. After those are done, then the browser calls an API to our back end again, something like post/upload/complete.
18:0618 minutes, 6 secondsAnd here it attaches the upload ID and an array of all the parts. For each part, it will send the part number and
18:1518 minutes, 15 secondsthe E tag for that. on the back end side our API it will then try to connect to our bucket our S3 and it will call the
18:2418 minutes, 24 secondscomplete multiart upload request after that is done as you have discussed in the first video it will do a head call
18:3118 minutes, 31 secondshead object call for a verification whether the content type the size and the number all of them match or not for
18:3818 minutes, 38 secondsthe object that was claimed by the browser after that is done it will turn the particular DB V row from status
18:4818 minutes, 48 secondspending to status completed or status ready whatever and on top of that if you have a Q- based architecture for
18:5518 minutes, 55 secondsdifferent needs the back end will emit an event something like file.uploaded uploaded event into the queue so that
19:0319 minutes, 3 secondsthe queue can if it wants it it can do some kind of audit logging or it will send the event back through websocket to
19:1019 minutes, 10 secondsfront end to show so some kind of UI confirmation. That's pretty much the whole architecture of multiart upload
19:1919 minutes, 19 secondscombined with pre-signed URLs. A few notes on this whole architecture is do not pre-sign 10,000 URLs up front if
Chapter 7: Four implementation notes, and resumable uploads
19:2819 minutes, 28 secondsthat is the number of parts you require or the browser requires for the size of the file. Instead, what you can do, you
19:3519 minutes, 35 secondscan pre-sign in batches of maybe a 100 as the browser works through them as it
19:4319 minutes, 43 secondsfinishes the uploads. Otherwise your response for the init API call by the browser it will become a few megabytes
19:5119 minutes, 51 secondsof JSON. Second note the concurrency that we talked about for the parallel put requests from the browser to the
19:5819 minutes, 58 secondsbucket four to six parallel requests put requests are the good balance a perfect
20:0520 minutes, 5 secondssweet spot. If you try to push beyond that then you might encounter issues uh where you are fighting for the same
20:1420 minutes, 14 secondsbandwidth between different devices of the network or different processes.
20:1820 minutes, 18 secondsThird, the browser can read a slice of a file without loading the whole thing.
20:2520 minutes, 25 secondsWhy? Because if you have worked with any of the front-end libraries, a file object, that's how we in JavaScript
20:3220 minutes, 32 secondsinteract with files in browsers. It gives you a slice method. If you call that, it returns you a blob. And that
20:4020 minutes, 40 secondsblob that we call it is lazy. Which means it is not loaded up front. It is only loaded into memory when it is
20:4920 minutes, 49 secondsrequired. So the memory usage is related to the part size not the complete object
20:5520 minutes, 55 secondssize. So it will be around the part size times the concurrency not the complete file size. Fourth and this is about the
21:0521 minutes, 5 secondscourse thing that I mentioned at the end of the last video. You have to expose the E tag response header in the buckets
21:1421 minutes, 14 secondsin your S3 buckets course config otherwise your browser your JavaScript cannot read the E tag of the response
21:2321 minutes, 23 secondsthat the bucket sends back and you cannot complete the upload. And after we do all of these the capability to resume a big upload we get that automatically.
21:3621 minutes, 36 secondsSo if the page is refreshed the client our browser it asks our API this question which is but do I have an
21:4521 minutes, 45 secondsupload in progress for this particular file and then our back end looks up in our database and finds that pending row
21:5221 minutes, 52 secondsand it calls the list parts function call again with the upload ID to find out exactly which parts the bucket
22:0122 minutes, 1 secondalready has in the staging area. And then it returns a fresh set of pre-signed URLs only for the missing
22:0922 minutes, 9 secondsones, the ones that got cancelled or that got failed because of the browser refreshing or the browser tab closing.
22:1622 minutes, 16 secondsSo the client takes those parts and it resumes from that point instead of starting from zero. So somewhere from part 341 or something like that. Okay.
Chapter 8: Demo: a 2 GB upload, 125 parts, five at a time
22:2822 minutes, 28 secondsSo this is the same upload page but the file this time that we are trying to upload is of 2GB. So let's look at what
22:3722 minutes, 37 secondsthe server does with it. Unlike before, it does not sign one URL. It starts a
22:4322 minutes, 43 secondsmulti-art upload and the plan the whole strategy it comes back with is the part
22:5022 minutes, 50 secondssize is going to be uh 16 MB each and the total number of parts are going to
22:5622 minutes, 56 secondsbe a 125 and at a time decided by the browser at a time five of them are going
23:0623 minutes, 6 secondsto go to the bucket. So the concurrency limit that we talked about for parallelly uploading the parts from the
23:1423 minutes, 14 secondsbrowser to the bucket in this case it is five here. So as you can see from this grid every square in this grid is one part. Total we have around uh 125 parts.
23:2623 minutes, 26 secondsThe gray means those parts are waiting to be uploaded. The blue ones that you see blinking those are inflight requests
23:3423 minutes, 34 secondswhich means they are currently being uploaded and at a time you can see that five of them are blinking in blue which means five of them are being uploaded in
23:4223 minutes, 42 secondsparallel. The green means those are already uploaded. So this whole process of the grid filling in with the inflight request with the completed with the
23:5123 minutes, 51 secondswaiting all of these can be combined together to form a formula to show this progress bar in which instead of
23:5923 minutes, 59 secondsglitching it shows a continuous progress. And if you see the network panel you'll see around 125 separate put
24:0824 minutes, 8 secondsrequests for each part. And all of them are going straight into the bucket's own domain. They are not going to our back
24:1524 minutes, 15 secondsend. And the rate and the estimate which we are showing here for the progress
24:2224 minutes, 22 secondsthey are computed. They are not given to us by the server. They are computed from the parts that are already finished and
24:3024 minutes, 30 secondsthe parts that are waiting to get uploaded. And [clears throat] because of that those since those are stable numbers that is why they the progress
24:3824 minutes, 38 secondspart does not jump around. And finally when the last part lands once the last part is finished the browser sends one
24:4524 minutes, 45 secondsmore request which is the complete request to our API not to S3 to our API with the list of parts and their e tags.
24:5424 minutes, 54 secondsOkay now that the file is in the bucket and a user wants it back. So far we have been talking about uploads different
Chapter 9: Downloads: never proxy them through your server
25:0325 minutes, 3 secondskinds of upload different patterns of upload multipar resuming cancelling all this stuff. Now it's time to talk about downloads because downloads are the
25:1225 minutes, 12 secondscases where people spend most of their data. The number of times browsers or apps fetch files is far greater than the
25:2225 minutes, 22 secondsnumber of times they upload. Right? So now let's understand the download side of our buckets. The first rule and this
25:3025 minutes, 30 secondsis something we talked about uploads also but it again repeats here but this time it is more important which is do
25:3825 minutes, 38 secondsnot relay or do not proxy your downloads through your application through your back end. Why? Because if your handler,
25:4525 minutes, 45 secondsyou have your handler, it does a get object call to our object storage and
25:5325 minutes, 53 secondsthen it copies the bytes whatever it gets to the response one by one. Then as
25:5925 minutes, 59 secondswe uh discussed earlier every download it involves it consumes it keeps busy
26:0626 minutes, 6 secondsone of your servers workers either your go routine either your event loop or something like that for the entire
26:1426 minutes, 14 secondsdownload duration and typically in our production we pay for bandwidth we don't
26:2126 minutes, 21 secondsjust pay for our CPU cycles or memory we also pay for how much data is being
26:2826 minutes, 28 secondstraveled felt through your network. If your infrastructure is somewhere like AWS or pretty much every single infrastructure whatever that you're
26:3626 minutes, 36 secondsusing platform as a service or any cloud provider they charge for bandwidth. On top of all these disadvantages the
26:4326 minutes, 43 secondsdownloads itself are slow. Why? because compared to the the right solution which is CDN with caching that we'll talk
26:5226 minutes, 52 secondsabout soon which has zero bandwidth cost because the data does not travel through
26:5826 minutes, 58 secondsyour server but it also offers very fast downloads why because CDN servers are usually spread across the whole world in
27:0627 minutes, 6 secondsevery region in every country as compared to a server which is maybe in a particular region or two three different
27:1427 minutes, 14 secondsregions. So ideally whatever data is going out of your bucket whenever users
27:2227 minutes, 22 secondsrequest the file they should go directly from the bucket or the CDN if you have configured that for latency reasons then
27:3227 minutes, 32 secondsdirectly from CDN. It should never go from your server as a relay. So for this we have around three different patterns.
27:3927 minutes, 39 secondsThe number one pattern it is pretty simple. If the content that is being requested it is like objectively public
Chapter 10: Pattern 1: a public bucket, or a CDN in front of a private one
27:4827 minutes, 48 secondsthings like your websites, your apps images, your CSS bundle or the product
27:5527 minutes, 55 secondsimages which are supposed to be public, which are accessible to anyone and you don't care about the security or
28:0228 minutes, 2 secondsprivacy, then make the bucket public or even better put a CDN in front of it and
28:1028 minutes, 10 secondsmake the bucket private. put a CDN in front of it and only let the CDN read the bucket and on top of that you can
28:1728 minutes, 17 secondsset a very long cache control and use a content addressed key which means that
28:2428 minutes, 24 secondsthe the key is the hash of your contents whatever file it is that's what we mean by content address and it is a very
28:3128 minutes, 31 secondspopular term whenever we are talking about CDNs so make the keys content addressed and if you do that your whole
28:3928 minutes, 39 secondsURL for those objects will change whenever the content changes and you don't have to worry about anything. Very
28:4628 minutes, 46 secondsstraightforward pattern and it is used very widely. This is going to be the cheapest and the fastest option that is
28:5428 minutes, 54 secondsavailable to you. Then comes pattern two which is pre-signed get which is pretty much similar to what we saw with
Chapter 11: Pattern 2: pre-signed GET, and why it kills your cache
29:0329 minutes, 3 secondspre-signed put where presigned put but here instead of pre-signing a put request you will resign a get request.
29:1229 minutes, 12 secondsSo the whole workflow of browser being able to communicate with S3 it is going
29:1929 minutes, 19 secondsto be the same for presign get also your browser will send a request to your server. Your server your back end will
29:2829 minutes, 28 secondsauthorize the request by checking whether the user has access to this particular object that they are requesting or not. And if they are
29:3729 minutes, 37 secondsallowed to access this, you will give them back as a response a URL a pre-signed get that is only valid for
29:4529 minutes, 45 secondsaround let's say 5 to 15 minutes whatever works for your app. Now there is a problem here with pre-signed get
29:5429 minutes, 54 secondsthat we need to pay attention to which is a pre-signed URL. It contains a
30:0030 minutestimestamp and a signature. So every time a user requests the same file they get a
30:0830 minutes, 8 secondsdifferent URL which means that from a CDN's point of view the content delivery network every request that you are
30:1630 minutes, 16 secondsmaking from a CPOV it is a different resource it is for a different object and because of that your cache hit rate
30:2530 minutes, 25 secondsthe number of times you are able to get that data back from the cache is going to be zero. So now you have put a CDN in
30:3330 minutes, 33 secondsfront of your bucket exclusively for caching but it is not able to cache. It is not really doing anything and you are
30:4130 minutes, 41 secondsstill paying for the full bandwidth the egress. Egress is the term that we use in infrastructures whenever we are
30:4830 minutes, 48 secondstalking about data going out. So for this issue there are two different fixes. The cheap one is to change the
30:5730 minutes, 57 secondsexpiry. So instead of signing with something like this is valid for next 15 minutes from now, you will sign like
31:0531 minutes, 5 secondsthis. This is valid until the top or the next hour. So every user who requests
31:1331 minutes, 13 secondsthat file within the same hour, it will get the same URL and the CDN is able to cache it. But you will lose a bit of a
31:2231 minutes, 22 secondsprecision on the expiry time by gaining a little cash it ratio. But if you want to do the proper fix the right way
31:3031 minutes, 30 secondsbecause uh you have already reached your scale then you can use uh you should use
31:3631 minutes, 36 secondsthe CDN itself has its own signed URLs or signed cookies. So the authorization thing that happens which your back end
31:4531 minutes, 45 secondsis doing that happens at the edge. Edge basically means that um the the compute
31:5231 minutes, 52 secondsthe the small servers that are spread across the whole world that sit at every network node. So the whole authorization
32:0132 minutes, 1 secondprocess happens at the edge of the network and the city itself has full control over the caching instead of the
32:1032 minutes, 10 secondsback end being involved. these uh signed cookies that I mentioned, these are very
32:1632 minutes, 16 secondsconvenient especially for video because they're a single session of video. It pulls hundreds and thousands of segments
32:2432 minutes, 24 secondsof files because the video is being streamed and because of that if it goes through your server your back end you
32:3232 minutes, 32 secondswould have had to sign hundreds and thousands of URLs while the video was being streamed. So in this case letting
32:4032 minutes, 40 secondsthe CDN handle that workload is much more convenient and the right way to do it. Okay. Now let's come to an important
32:4732 minutes, 47 secondspart of downloading or fetching which is range requests. It's very important especially with some of the development
Chapter 12: Range requests: 206, Content-Range and 416
32:5432 minutes, 54 secondsin our modern web. The idea is very simple here. The idea is very simple here. It lets the client the browser say
33:0233 minutes, 2 secondsthat don't send me the whole thing. send me the bytes starting from 1 million up to 3 million or 2 million. And the
33:1133 minutes, 11 secondsserver it responds with status 206 which means partial content as per the HTTP
33:1833 minutes, 18 secondssemantics and it also sends a content range header which says which bytes
33:2633 minutes, 26 secondsexactly these are and how big the whole thing is going to be. But if the range that the client send, the browser send
33:3533 minutes, 35 secondsis invalid or is nonsensical, you'll get the status 416 which is range not
33:4233 minutes, 42 secondssatisfiable. This whole thing that I just talked about the client sending the range request, the server communicating
33:4933 minutes, 49 secondsthe support back with HTTP headers. This is a HTTP semantic. This is not invented
33:5633 minutes, 56 secondsby object storage itself. And since in the and if you remember in the first video we talked about where we said that
34:0434 minutes, 4 secondsone of the reasons object storage is so convenient, it is so powerful is because everything happens through HTTP requests
34:1334 minutes, 13 secondsand HTTP is one of the most common protocols which is implemented by pretty much every single computing device that
34:2134 minutes, 21 secondsyou can imagine. And now because of this whole uh range read thing which is supported by HTTP, it is also supported
34:3034 minutes, 30 secondsby native object storage itself for sending partial objects or ranged
34:3834 minutes, 38 secondsobjects. And now if you combine those two ideas, HTTP providing the capability
34:4434 minutes, 44 secondsfor clients to fetch parts of a resource and S3 our object storage supporting the
Chapter 13: What ranges unlock: seeking, resuming, parallel downloads
34:5234 minutes, 52 secondssame protocol to send parts of an object. If you combine those, there are a lot of ideas that gets unlocked from
35:0135 minutes, 1 secondthat powerful combination. For example, you have a video and you take the scrubber on a video and you drag it to
35:0935 minutes, 9 secondsthe 30 minute mark. It was on zero and you drag it to 30 minute. The moment you do that, the browser does not have to
35:1735 minutes, 17 secondsdownload the first 30 minutes. What it does? It looks at the files index, the whole files index and it calculates
35:2635 minutes, 26 secondsroughly which bite offset is corresponding to the 30 minutes mark.
35:3235 minutes, 32 secondsAnd once it figures that out which is like a like microcond call or milliseconds call it starts a range
35:3935 minutes, 39 secondsrequest starting from that bite and it ignores the first part the first 30 minute part and then the request reaches
35:4835 minutes, 48 secondsCDN and CDN sends the bite starting from there and it instantly starts playing from that point instead of having to worry about the part that got skipped.
36:0036 minutesUsing the same mechanism is how resumable downloads work. For example, as we talked about download managers.
36:0736 minutes, 7 secondsLet's say your download manager they got to the bite 400 million and at that point the connection dropped the Wi-Fi stopped working or something happened.
36:1836 minutes, 18 secondsThe moment it comes back up, the connection comes back up and they have internally some kind of retry mechanism.
36:2536 minutes, 25 secondsThen what they do? they re-request from bite 400 million the exact point where
36:3236 minutes, 32 secondsit stopped because of the network error and they do that with a range header which we already mentioned. So now when
36:4036 minutes, 40 secondswe come back to the idea of parallel downloads that I mentioned which download managers do to boost the
36:4836 minutes, 48 secondsdownload speed without affecting the physical connection itself. This idea sits on top of that and complements that
36:5536 minutes, 55 secondswhich is open six different connections for the same object and in each connection you handle different ranges.
37:0437 minutes, 4 secondsOkay, let's see a demo for this one the range requests here in the terminal if you see the command what I'm asking is I
Chapter 14: Demo: range requests against MinIO
37:1437 minutes, 14 secondsam asking for the first 100 bytes of the object. Now this is communicating with my local instance which is a docker
37:2237 minutes, 22 secondshosted menu object storage instance but that is not the thing to focus here. The thing to focus here is the interaction
37:3037 minutes, 30 secondsbetween the client and the object storage. So if you look at the status the status is 206 which as I said means
37:3837 minutes, 38 secondspartial content. Now to also look at something more useful. If we ask for the first eight bytes and we pipe whatever
37:4737 minutes, 47 secondsthe response that we get to a hex dump using a tool called XXT, what we get is
37:5437 minutes, 54 secondsa PNG header. And now because of the whole interaction, because of the range requests and us being able to read a
38:0338 minutes, 3 secondspart of the file, we know that this file is a PNG file without downloading the whole PNG, without downloading the whole
38:1038 minutes, 10 secondsimage. Now here it looks very basic but when we are trying to optimize the performance of our clients and servers
38:1838 minutes, 18 secondshaving tricks like that in our arsenal is going to help us a lot by minimizing the latency and also reducing waste any
38:2838 minutes, 28 secondskind of bandwidth or processing. And lastly we can also start downloading a large file and if you want we can kill
38:3538 minutes, 35 secondsit in between and then we can start resuming it again. The curl command if you see it asks for the range that is
38:4338 minutes, 43 secondsmissing and depending on that the object store in this case the menu instance it
38:5038 minutes, 50 secondsserves it only those ranges and the download keeps continuing instead of starting from scratch. These progressive
38:5838 minutes, 58 secondsdownload over ranges they work very good up to a particular point. But there is
Chapter 15: Segmented streaming, HLS and DASH
39:0539 minutes, 5 secondsone limitation here which we cannot really fix and that is there is exactly one version of the file. And what that
39:1439 minutes, 14 secondsmeans is especially if you look at how different kinds of video rendering architectures work all these streaming
39:2239 minutes, 22 secondssites like Netflix, YouTube, Amazon video, Hot Star, whatever streaming sites, video streaming sites that you
39:3139 minutes, 31 secondsnotice, they of course have a very complex architecture. But the core idea behind all of them is you don't serve
39:4039 minutes, 40 secondsthe same file to every user. So all these different companies, all these different platforms, they have this
39:4839 minutes, 48 secondsarchitecture where they are able to detect how good the user's connection is and based on that they either serve a
39:5739 minutes, 57 secondssmall lowquality file or they serve a 4K very high quality file and that whole
40:0540 minutes, 5 secondsthing happens with a technique called as segmented streaming using formats like HLS or DASH.
40:1340 minutes, 13 secondsSo there what you do you transcode.
40:1640 minutes, 16 secondsTranscode basically means converting the internal formats of the video for our own purpose for different different use
40:2440 minutes, 24 secondscases. So you transcode the whole original file into different kinds of
40:3140 minutes, 31 secondsqualities. After that you chop you cut down each one into different segments of
40:3840 minutes, 38 secondsa few few seconds and in the end you write a manifest file which records
40:4440 minutes, 44 secondswhatever that you did and all the mappings for those files basically the listing. Now in the client side when the
40:5240 minutes, 52 secondsplayer the video player whatever that you're using it fetches the manifest first and then it starts fetching the
40:5940 minutes, 59 secondssegments one at a time and between these segments between fetching these segments it measures its own download speed how
41:0841 minutes, 8 secondslong it is taking to get all these segments and depending on that it decides whether to fetch a higher
41:1641 minutes, 16 secondsquality segment or to drop down to a quality depending on how long the last segment took to fetch. That's what we
41:2441 minutes, 24 secondscall as adaptive bit rate. You might have heard this phrase a lot when we are talking about videos and audios and
41:3241 minutes, 32 secondsstreaming and all this stuff. But the the interesting part, the useful part here is nothing really changes from your
Chapter 16: What changes on the storage side (nothing)
41:4041 minutes, 40 secondsobject storage side. You are still storing the same file. The segments themselves are objects and the manifest
41:4941 minutes, 49 secondsfile that we just talked about which lists all those segments and maps them that itself is an object. So the object
41:5641 minutes, 56 secondsstorage plus a CDN if you combine both of them you have pretty much everything you need for building your own video
42:0442 minutes, 4 secondsstreaming platform. But of course the the hard engineering part here is the whole transcoding pipeline and the
42:1442 minutes, 14 secondsbackground job that gets triggered every time someone does an upload to start this whole transcoding pipeline. The
42:2142 minutes, 21 secondswhole cues and workers and all of these things. So that is where the core engineering lies not the serving part.
42:2942 minutes, 29 secondsThe serving part is already solved by major object storage providers and CDNs.
42:3442 minutes, 34 secondsSo if this video streaming this video serving is is a just a small feature of
42:4142 minutes, 41 secondsyour product then you should go for a hosted video service something like Mox or Bunny Cydian those two are the ones I
42:5042 minutes, 50 secondshave used and you let them do all the transcoding or whatever that we discussed the the hard engineering parts
42:5842 minutes, 58 secondsbut if you are building a streaming platform yourself the video streaming is the 90% of the platform then you have to
43:0643 minutes, 6 secondsbuild the whole pipeline yourself to make the cost make sense. Now let's talk about money because the pricing model of
43:1543 minutes, 15 secondswhat you're using which service that you're using it affects your architecture a lot. So all in all there are three different things that you are
Chapter 17: Cost: storage, operations and egress
43:2443 minutes, 24 secondsbuilt for that you pay for. First is the storage which is measured as per gigabyte per month. That is the number
43:3243 minutes, 32 secondsone. Then comes operations which is per request. How many requests that you are making to the object storage. And in
43:4043 minutes, 40 secondsrequests also the writes the the put requests or any kind of mutations that you are doing deletes or whatever they
43:5043 minutes, 50 secondsare roughly 10 times more expensive as compared to reads which is just getting the object doing a get call to fetch the object. And the last one is egress.
44:0144 minutes, 1 secondEgress is the term you'll hear a lot in cloud architecture. Egress basically means all the data that is going out of
44:0944 minutes, 9 secondsyour cloud provider. So whenever users or you request files from the object
44:1644 minutes, 16 secondsstorage that is going to be counted under egress because the file went out of the object storage of the cloud
44:2544 minutes, 25 secondsprovider and that is one of the reasons services like Cloudflare Cloudflare R2
44:3244 minutes, 32 secondswhich is another very famous object storage provider. It is very famous because it provides free egress which
44:4044 minutes, 40 secondsmeans it does not charge you a single rupee or a single scent. Does not matter how much data that you fetch from your
44:4944 minutes, 49 secondsobject storage which is a huge deal if if your app requires that kind of volume and the whole cost thing keeps changing
44:5844 minutes, 58 secondsevery few years. So that is not something I want to cover in a architecture video. So you should refer to the pricing page and all the stuff.
45:0745 minutes, 7 secondsOkay, I think that's pretty much all I wanted to cover about object storage. So let's do a recap since it's been a
Chapter 18: Recap of both parts
45:1545 minutes, 15 secondspretty large video in two parts. Object storage exists because our local file system, local file storage does not
45:2345 minutes, 23 secondsreally scale. And object storage scales by giving up this very important property which is called mutability
45:3145 minutes, 31 secondswhich means no editing in place, no rename, no folders, no locks and in exchange for effectively infinite
45:4045 minutes, 40 secondscapacity and what AWS calls as 11 9 of durability and a complete HTTP
45:4845 minutes, 48 secondsinterface. All of these are provided in exchange. Then an object is a key, some bytes
45:5645 minutes, 56 secondsand some metadata in a completely flat name space which is your bucket. Folders in object storage are just a group by
46:0546 minutes, 5 secondsoperation on a string. Always generate the key yourself. Put high entropy
46:1246 minutes, 12 secondsstrings in the front. try to encode, try to store ownership information inside them and set your metadata during write
46:2246 minutes, 22 secondstime because you can't update the med without rewriting the whole object.
46:2746 minutes, 27 secondsBehind the scenes there is a metadata plane and a data plane. Durability comes from this famous technique called as
46:3746 minutes, 37 secondserasure coding which is used by these object storage providers which is a
46:4346 minutes, 43 secondscheaper and stronger strategy compared to replication. Next durability does not
46:5046 minutes, 50 secondsmean backup. Backup means versioning and replication which you have to explicitly do which is not provided to you by
46:5946 minutes, 59 secondsdefault. Never issue, never run a list request on top of the bucket unless you know what you're doing. So if you are
47:0847 minutes, 8 secondsdoing list request just to see how many files or what are the files your user contains then that is wrong. Always keep
47:1747 minutes, 17 secondsyour database for that kind of information. Your database should record what are the files available, what file
47:2447 minutes, 24 secondsthis user has. In object storage, you fetch that exact file back. You don't look what are the things that are
47:3147 minutes, 31 secondsavailable for uploads. Small files can go through your server as long as you stream them and you have a limit on the
47:3947 minutes, 39 secondsbody size. Large files should go directly from the browser with something called as pre-signed URLs. And always
47:4747 minutes, 47 secondsuse pre-signed post URL with a content length range and never a plain
47:5447 minutes, 54 secondspre-signed put request because a pre-signed put request is a unlimited write capability and someone can abuse
48:0348 minutes, 3 secondsthat if they want. Always record the intent of the client of your browser in your database before the upload starts.
48:1148 minutes, 11 secondsAnd once the upload finishes and your client calls the complete API, you verify the whole thing with a head
48:1848 minutes, 18 secondsobject call and then you run some kind of background process to clean up whatever things that are abandoned. For
48:2548 minutes, 25 secondslarge files, multiart upload where you start create the parallel parts and you complete and you do the whole browser
48:3448 minutes, 34 secondsserver and S3 operation. Always compute your part size from the file size
48:4148 minutes, 41 secondsdynamically instead of always using the default. Don't trust the E tags on
48:4748 minutes, 47 secondsmultiart objects and always use the abot incomplete multiart life cycle rule on
48:5448 minutes, 54 secondsevery bucket that you ever create from day one. For downloads, never use your server as a relay or a proxy. Always use
49:0449 minutes, 4 secondsa pre-signed get URL and try to use CDN with a cache with a private bucket pattern which works very well in a lot
49:1349 minutes, 13 secondsof cases. Range requests are how we do different kinds of seeking operation. We can do resuming and parallel download
49:2049 minutes, 20 secondsand all this stuff and object storage natively supports that. For videos, we try to segment it and we have
49:2949 minutes, 29 secondsspecialized players to adapt based on the segments. That's pretty much the whole recap.

Sync to video time
```
