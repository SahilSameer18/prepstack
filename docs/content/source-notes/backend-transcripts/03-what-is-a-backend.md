# Video 03 — What is a Backend, how do they work and why do we need them?

- Creator: Sriniously.
- Playlist entry/source label: 3 / 3.
- Video ID: `6Ss4dJD9Kzg`.
- Canonical source: https://www.youtube.com/watch?v=6Ss4dJD9Kzg
- Supplied link: https://www.youtube.com/watch?v=6Ss4dJD9Kzg&list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1&index=3&t=4s
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 19:01 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `7e9b274e-9f4c-4751-bae5-490601a47486`). The supplied link seeks to 00:04, while the transcript begins at 00:00.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: What is a backend?
0:000 secondslet's picture it back end in its traditional definition is a computer which is listening for HTTP or websocket or grpc or any other kind of request
0:099 secondsthrough an open port whether it is 0 or 443 which is accessible over the
0:1616 secondsInternet so that clients or other front ends can connect to it send data to it or receive data depending on the kind of
0:2424 secondsrequest and we call it server because it provides or it serves some kind of content whether it is static files like
0:3232 secondsimages or JavaScript files or HTML files or it could be Json and it also accepts data if this
0:4141 secondsclient sends something now that is a fair definition of what a back end is and how it works but I want you to get a
0:4949 secondsholistic view to actually see the components physically how they work behind the scenes so let's go through this whole flow now I have a backend
Chapter 2: How backends work?
0:5757 secondsserver which is deployed in AWS so let's take that as an example
1:081 minute, 8 secondsdemo users and this is some sample data the
1:161 minute, 16 secondsback end is serving so let's do it one more time and this time open the network toolbar and if we refresh one more time
1:241 minute, 24 secondslet's disable cache so that we get the appropriate status code all right so this is the request which starts from a
1:311 minute, 31 secondsbrowser and reaches our server and we receive this response now we will cover request and response in a later video
1:381 minute, 38 secondsfor now let's look at how the whole flow looks like so let's trace it out let's Trace how our request starts from our
1:451 minute, 45 secondsbrowser and reaches our server so the first thing that you can see is the domain name so if you can see it this is
1:521 minute, 52 secondsthe domain name Senus doxyz and this is a subdomain so the first thing that comes to mind is we should take look at
2:002 minutesour DNS server now this is my DNS server and this part is the important part where we have defined different types of
2:072 minutes, 7 secondsRecords now DNS itself is a huge topic so instead of going too deep into that I'll just give the basics here now to
2:152 minutes, 15 secondsoversimplify it DNS has different types of Records you can use a records to point to a particular IP and you can use C Name Records to point to a particular
2:242 minutes, 24 secondsdomain name or subdomain right so along with my other existing domains and subdomains the thing to focus here is
2:322 minutes, 32 secondsthis part now if you see here we have two a records and one of them is backend demo and it is pointing to a particular IP address and where is this IP address
2:412 minutes, 41 secondscoming from so this IP address is of an E2 instance which is in a s now this is my AWS console let's go to
2:512 minutes, 51 secondsec2 and then let's go to instances and this is the deployed instance now if you see here this is the
2:582 minutes, 58 secondspublic IP address that that we just saw in our DNS config so that particular subdomain which is backend demo points to this IP address and our request
3:073 minutes, 7 secondsreaches here to our ec2 instance through this IP and before it reaches our server
3:143 minutes, 14 secondsor the particular computer it goes through a firewall which is the AWS native firewall the firewall has to allow some kind of request to go through
3:223 minutes, 22 secondsnow if you look here this is the security group that is assigned to our AWS instance uh which basically means
3:293 minutes, 29 secondsthat using this we can specify what are the ports we want to allow uh what are the ports that we want to be accessible
3:383 minutes, 38 secondsover the internet right so you can see we have allowed three different kinds of ports and we use this port to log into our AWS instance to terminals or command
3:473 minutes, 47 secondsfront so that we can do different kinds of operations and the https and HTTP ports now this is the important part our request goes to the domain server which
3:563 minutes, 56 secondspoints to our AWS instance IP and through the IP it reaches the instance and before going into the computer it passes through these firewalls so if we
4:044 minutes, 4 secondsdon't allow these two ports like 443 for allowing https traffic or 802 allow HTTP traffic if you don't allow it the AWS
4:134 minutes, 13 secondswill block it right here and our request won't be able to reach our server so this is an important part and finally after this our request reaches to our
4:214 minutes, 21 secondscomputer now after our request reaches here into our a instance we are using something called a reverse proxy which
4:304 minutes, 30 secondsbasically means it is a server which sits in front of other servers so that we can manage different types of
4:384 minutes, 38 secondsredirects or configs from a centralized space instead of changing the configs in every single server so for that we are using enginex and this is how our config
4:464 minutes, 46 secondslooks like there are a lot of stuff here but the parts to focus here is we're using something called sbot to assign
4:534 minutes, 53 secondsSSL certificates automatically but not something to worry about in this demo the parts to focus here is it is listening for Port 80 in our AWS
5:025 minutes, 2 secondsinstance and it is redirecting that request to Port 443 so which is an https request so that part
5:115 minutes, 11 secondsis managed by sbot and the part that we have configured is this so what we're saying is this is my domain name so we
5:195 minutes, 19 secondscan Define it using the field server name this is our subdomain back in demo and whatever request that comes to this
5:275 minutes, 27 secondsdomain so which is already routed by DNS server so it will reach this instance so that is not something you have to worry
5:345 minutes, 34 secondsabout and what we are saying is whatever request that comes to this domain our engx config will redirect those requests
5:415 minutes, 41 secondsto our Local Host 3001 which is the port our server is running on our node server is running on and this is the final
5:485 minutes, 48 secondsredirection so if we take a look at our processes Let's Do
5:555 minutes, 55 secondspn2 List we are using pn2 to manage our processes so we can see here that we have two
6:026 minutes, 2 secondsprocessor running one for front end and another for back end and this is a node server so this is the final hop and if
6:116 minutes, 11 secondsyou want we can also check this if you just do call Local Host 2001 SL
6:196 minutes, 19 secondsusers and we will get the same response so from the point of view of this instance our server our node server is
6:276 minutes, 27 secondsrunning in Local Host and we using engine and domain names to Route requests to our local server over the Internet so if we were to summarize our
6:366 minutes, 36 secondsrequest starts here in the browser it goes to our DNS server then that goes to
6:426 minutes, 42 secondsour AWS servers and it goes through a firewall and that reaches our AWS
6:506 minutes, 50 secondsinstance right and that request is then reaches ngx and that finally forwards that
6:586 minutes, 58 secondsrequest to our Local Host 3001 our final server so it goes through all these hops until it
7:067 minutes, 6 secondsfinally reaches our server so when we're developing in our Local Host you can just open your browser and go to Local Host 3000 / users and you'll see the
7:157 minutes, 15 secondssame response and we saw that in our AWS instance also if you call to our server we get the same response now you should
7:237 minutes, 23 secondshave a fair idea of how a request looks like and how a request travels over the internet and reaches server but why
Chapter 3: Why do we need backends?
7:317 minutes, 31 secondsexactly do we need these backends I'll give an example imagine you're scrolling through your Instagram feed and you come
7:407 minutes, 40 secondsacross your friends posts as usually you like them you click on the like button and on the other side your friend gets a
7:477 minutes, 47 secondsnotification that you like their post so between you clicking on the like button and your friend getting the notification what exactly happened now that is where
7:557 minutes, 55 secondsthe concept of backend comes into play you click on the like button the app send a request to the server the server passes that request and sees who is the
8:038 minutes, 3 secondsuser and it finds your name or your ID or whatever and then it persists and
8:108 minutes, 10 secondssave that the data the action of you liking it it has the server has to save it in some kind of way usually in a
8:178 minutes, 17 secondsdatabase it saves that information and then it checks who is the user the user who's post you like and it finds that
8:258 minutes, 25 secondsuser's ID and it sends a notification it triggers some kind of action that sends a notification to that user and the user
8:338 minutes, 33 secondsgets a notification in their phone so all these interaction that happened between you clicking on the like button and your friend receiving the notification there has to be some kind
8:428 minutes, 42 secondsof server a centralized computer that has to have all kinds of information about all the users because if you look
8:498 minutes, 49 secondsat your app it is designed it is customized according to your needs and your profile and all the people you
8:568 minutes, 56 secondsfollow right and all the actions that you can perform on your account similarly that is the case for your friend they only receive the
9:049 minutes, 4 secondsnotification that is intended for them but a server has to have all kinds of information right all kinds of
9:129 minutes, 12 secondsinformation of all kinds of state so it has to be centralized and from whatever we have seen till now if you try to
9:219 minutes, 21 secondscondense down and if you try to strip it down the responsibility and the use of backend to a single word it will be this
9:309 minutes, 30 secondsdata right the need to fetch data the need to receive data and the need to persist data somewhere and any kind of actions and every kind of action that
9:399 minutes, 39 secondsdeals with data and if you ask me why not just do everything on the front end right since that is also some kind of
9:489 minutes, 48 secondsdevice or some kind of computer depending on what you are using so why not do it here why not connect to the database here and why not do every kind
9:569 minutes, 56 secondsof actions that servers do and since everything is distributed everywhere we'll have better performance right technically and that is an excellent
10:0510 minutes, 5 secondsquestion so in order to understand that why can't we use all those functionalities in front end we have to see how front ends actually work behind
10:1310 minutes, 13 secondsthe scenes now like our earlier backend demo let's do a demo for how front end works from end to end this is a nextjs application that I have deployed in the
Chapter 4: How frontends work?
10:2210 minutes, 22 secondssame aws2 instance open the network toolbar again and let's hit the refresh
10:3210 minutes, 32 secondsand what we see here is the first document that the browser fetches we look at this it calls this domain name
10:4010 minutes, 40 secondsand if you look at the response it is an HTML file the browser fetches the HTML file and all the resources for example
10:4710 minutes, 47 secondsall these JavaScript and all the images the fonts and the CSS files all of those different things are fetched in
10:5510 minutes, 55 secondsdifferent different requests after we have our primary HTML file and in our record we see that we have an entry for this subdomain which is front end demo
11:0411 minutes, 4 secondsand it points to this particular IP address and if you trace that we land here which is the a E2 instance and we can see that this is the same public IP
11:1211 minutes, 12 secondsaddress next as usual the port 443 and the port 80 has to be allowed for https and HTTP traffic to get through to our
11:1911 minutes, 19 secondsserver and finally the request land here our ec2 instance and if you look at the engine config this is what it looks like
11:2711 minutes, 27 secondsagain most of the things are the same same as it was in our backend server we have the same Serb configs but the thing
11:3411 minutes, 34 secondsthat is different is here we are listening for this domain which is the front end demo and whatever traffic that
11:4111 minutes, 41 secondscomes to here we are redirected to the Local Host 3000 instead of redirecting to 3001 we are redirecting to Port 3000
11:4911 minutes, 49 secondsand finally the request reaches our frontend nextjs server which serves the files which is the JS file the CSS file
11:5611 minutes, 56 secondsand the HTML file which are sent over the network to our browser and after going through all of that after we receive our main HTML file what the
12:0412 minutes, 4 secondsbrowser does is it goes through all these resources the JavaScript files the CSS files and the fonts and it fetches them one by one once it fetches all the
12:1212 minutes, 12 secondsCSS which you can see here it paints our window that's how we get all these Styles the background black and these
12:1912 minutes, 19 secondsfonts and these button Styles and once the browser fetches all the JavaScript files that's when it hydrates all the event listeners for buttons and all any
12:2712 minutes, 27 secondskind of interactions that we have in this page for example if you click on this button this is what it happens it redirects to another page that happened
12:3512 minutes, 35 secondsbecause the browser fetched all the JavaScript added all the event listeners and that's how the button started working so what do we notice here
Chapter 5: Why can't we write backend logic in frontends?
12:4212 minutes, 42 secondswhatever front end logic that you have written whatever the JavaScript that you have written is all fetched by the
12:5012 minutes, 50 secondsbrowser from our server and it is executed by the browser in our machine in client's machines right so the
12:5912 minutes, 59 secondsbrowser is our runtime compared to our traditional backends which we saw earlier the one in AWS ec2 instance
13:0813 minutes, 8 secondswhere we sent a request the server processed the request and sent us the result so the actual processing happened
13:1513 minutes, 15 secondson the server right and it is exactly the opposite for front end where it sends us the code but the browser runs
13:2313 minutes, 23 secondsthe code whatever logic that is run it is run by the browser so that is a key difference to notice here now there are a couple of issues that we find here
13:3213 minutes, 32 secondsright because browser run times are often sandbox environments which means they are isolated from our operating
13:4013 minutes, 40 secondssystems the processes and the file system everything is an isolated environment which means the code can
13:4713 minutes, 47 secondsonly access limited amount of resources for example the Dom which is the document object and browser apis for
13:5513 minutes, 55 secondsexample local storage or cookies and external apis but only if the external API has the all the required amount of
14:0414 minutes, 4 secondsheaders we have not covered course yet which we will in a future video in much more depth but you can imagine course as
14:1114 minutes, 11 secondsa policy a security policy of browsers which restricts JavaScript code to call external apis which is not the same as
14:1914 minutes, 19 secondsthe current domain for example we have this frontend app in this domain which is frontend demo doxyz so we can only call resources or
14:2914 minutes, 29 secondscan only fetch resources and call external apis which are in the same domain if we try to call a different
14:3714 minutes, 37 secondsdomain then the browser will block the request because of course policy and there are ways to get around that which are through HTTP headers which we will
14:4514 minutes, 45 secondsexplore later and if you think about it all these sandboxing and security restrictions make sense because
14:5214 minutes, 52 secondsessentially what a browser is doing is it is fetching code from a remote server and executing it in the the users
15:0015 minutesbrowser and if it's not careful enough or isolated enough the remote code can easily access data or files from users's
15:0815 minutes, 8 secondscomputer which is not a good thing for example imagine you go to a website and you have no idea what is the prent code
15:1515 minutes, 15 secondsof that website and if browsers did not isolate environments that code can easily get access to your file system copy all your files your sensitive
15:2315 minutes, 23 secondsdetails and send it to their servers right so that is a very scary idea that's why browsers have all these security policies now coming back to our
15:3215 minutes, 32 secondsoriginal question why can't we write backend logic in front end so the first thing obviously is security
15:4015 minutes, 40 secondsreasons security reasons because the security policies of browsers are so restrictive and often
15:4815 minutes, 48 secondstimes a back needs to access underlying file system whether it's to write to a log file or access environment variables
15:5615 minutes, 56 secondsand browsers won't allow that that is a huge restrict for a backend server the second thing is you cannot call external apis whenever
16:0516 minutes, 5 secondsyou want unless that API has all the appropriate cor headers and since we don't have control over all the external
16:1316 minutes, 13 secondsapis this is also a big deal breaker because backend servers often need to connect to other servers and fetch data
16:2116 minutes, 21 secondsfrom multiple places so we cannot have this restriction now the third thing is databases
16:3016 minutes, 30 secondsnow the server runtime has access to all Native database drivers for example PG for postgis and mongodb and that allows
16:3816 minutes, 38 secondsit to communicate efficiently with databases these drivers are written to work in environments that can handle socket connections handle binary data
16:4616 minutes, 46 secondsand maintain persistent connections things that browsers cannot do and we will explore later how backend servers communicated with databases but to
16:5416 minutes, 54 secondssimplify it backend servers maintain a list of connection uh which is often called a connection
17:0017 minutespool to our database server so that it does not have to create and Destroy connections again and again because
17:0917 minutes, 9 secondsbackend servers receive thousands and thousands of requests in seconds and if they do the connecting and destroying
17:1617 minutes, 16 secondslogic with each request the data server is going to get overwhelmed and it cannot handle that load so drivers are
17:2417 minutes, 24 secondswritten in a way that can maintain a list of connections and browsers are not designed to maintain persistent
17:3117 minutes, 31 secondsconnections to databases and even if they were each user would need to open their own delete connection to the database overwhelming the database
17:3817 minutes, 38 secondsserver with too many connections there is also no easy way to manage connection pooling or efficient query execution from the browser environments now the
17:4617 minutes, 46 secondslast thing is computing power front end
17:5317 minutes, 53 secondsapplications as we use them are everywhere it could be a smartphone it could be be a desktop it could be a laptop and any kind of environments that
18:0318 minutes, 3 secondswe can imagine even a computer which has a 256 mbf RAM and with a single core processor and the user might not have
18:1018 minutes, 10 secondsenough computing power to perform some heavy business logic and things will start to lag and sometimes break because
18:1718 minutes, 17 secondsof the load so for that reason if it's a centralized backend server which serves and CS to a large number of clients we
18:2618 minutes, 26 secondscan easily increase its memory and and CPU whenever we want and we can easily deal with the load we can continue this
18:3318 minutes, 33 secondslist as long as we want but this should give you a fair idea that keeping backend logic in front end is not a good
18:4018 minutes, 40 secondsidea uh that is assuming if we can do it in the first place great now we have seen what a backend is why do we need it
18:4818 minutes, 48 secondsand how does it work on a very high level now this is a very good place to be in before we start our journey of learning backend engineering now let's
18:5618 minutes, 56 secondsexplore what are these principles and why we should learn in this particular way

Sync to video time
```
