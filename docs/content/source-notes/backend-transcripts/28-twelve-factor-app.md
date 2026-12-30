# Video 28 (source 27) — The Twelve-Factor App

- Creator: Sriniously.
- Playlist entry/source label: 28 / 27 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 1:33:18 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `664d599a-dfb1-476b-ab5b-d6d0098fb0c1`), including 15 chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: The twelve-factor app, and why it runs our lives
0:000 secondsSo far in this playlist, I have taken a lot of decisions and prescribed a lot of ways of how a backend or an application should be built.
0:1212 secondsAnd I have never really stopped to defend them.
0:1616 secondsFor example, why configuration goes in environment variables, why the server binds a port.
0:2424 secondswhy logs go to the standard output why processes have to be stateless and why when you
0:3333 secondskill a process nothing should be lost a lot of these decisions in a lot of videos so
0:4040 secondstoday now that we are approaching the end of the playlist I want to show where a lot of those decisions are coming from.
0:4949 secondsAnd a one line answer to that is it's called a 12 factor app.
0:5454 secondsIt's basically 12 rules that was written in sometime 2011 by the people who are running one of the first cloud platforms, which is Heroku.
1:061 minute, 6 secondsTo summarize it in two sentences, a 12-factor app is a contract between your application, your backend and the platform that runs your application.
1:171 minute, 17 secondsIt states what must be true about your app so that any machine, any platform and any
1:241 minute, 24 secondsnew teammate of yours can run it, they can scale it and they can update it without any kind of surprises.
1:311 minute, 31 secondsEvery platform that you will ever deploy to today, They assume, they expect that you follow all these rules directly or indirectly.
1:421 minute, 42 secondsFor example, it all started with Heroku. They started expecting, assuming it first. Why? Because they wrote it.
1:491 minute, 49 secondsThey wrote the original 12-factor app document. Then Docker also assumes it. Kubernetes also assumes it.
1:591 minute, 59 secondsRender, Railway, Fly, Cloud Run, App Runner, Vercel, Netlify, does not matter what cloud platform that you're using today.
2:082 minutes, 8 secondsThey all, in some parts, they assume that you follow these rules.
2:142 minutes, 14 secondsAnd some of these rules have become so common as a standard practice of our development that...
2:202 minutes, 20 secondsPeople don't really refer to the original source like tell factor app when they are following these practices.
2:272 minutes, 27 secondsThey just know that these are the rules that you are supposed to follow. This is part of your development, which is a good thing.
2:332 minutes, 33 secondsIt's a good thing because it has become such a standard that you don't need to remember that it is a rule. It's just how things work.
2:422 minutes, 42 secondsso for example when a platform says that we inject configuration through the environment or when they say write your logs to the standard output so that we can collect them all
2:532 minutes, 53 secondsof these things that is coming from these thread rules or the source document if you
2:592 minutes, 59 secondsfollow these rules these 12 factors then every one of those platforms operating in every
3:053 minutes, 5 secondsone of those platforms becomes very easy because instead of fighting with them for all
3:103 minutes, 10 secondsthese standards you are already sticking to the standards which they expect in the first
3:153 minutes, 15 secondsplace this video is partly a history lesson but it is also a map of the contract that
3:253 minutes, 25 secondsyou are already following but we are just giving it a name giving it a concrete presence
3:313 minutes, 31 secondsso that you have a better mental model of thinking about the whole architecture so before
3:373 minutes, 37 secondswe start we need to define the scope as usual this document this 12 factors app document This is about apps that run as a service.
3:473 minutes, 47 secondsFor example, web apps, APIs or anything deployed somewhere that can be reached over a network by the internet.
3:573 minutes, 57 secondsAnd it can be in any language. It can use any database or any kind of queue. It does not matter.
4:054 minutes, 5 secondsThings like desktop software or mobile apps.
4:094 minutes, 9 secondsThose are out of scope for this video because this is primarily about backend which are primarily services.
4:174 minutes, 17 secondsThe list of the 12 factors. They are mostly about the interface between the application and the platform it is running on.
4:264 minutes, 26 secondsThey are not a list of everything that is good in your software.
4:324 minutes, 32 secondsFor example, principles like DRY, which means do not repeat yourself or KISS, which means keep it stupid and simple, something like that.
4:434 minutes, 43 secondsThey are not the factors. Similarly, we will not make this video about Kubernetes operations or microservice architecture.
4:534 minutes, 53 secondsNone of that. we will stay focused on the topic itself, which is understanding 12 factors themselves, without going too deep into any of the branches of that.
5:045 minutes, 4 secondsNow coming back to who exactly wrote this document and why you should take them seriously.
Chapter 2: Where it came from: Heroku, 2011, software erosion
5:095 minutes, 9 secondsThis document was written in 2011 when Heroku, one of the first and most famous cloud deployment platform as a service platforms.
5:205 minutes, 20 secondsThey were around three years old at that point. By the way, platform as a service.
5:265 minutes, 26 secondsmeans that you give the platform your code and they take care of the rest, which means
5:335 minutes, 33 secondstaking that code and building that code, preparing your environment, your configuration,
5:405 minutes, 40 secondsyour connections to your database, your networking needs, everything, until your application is live on the internet.
5:485 minutes, 48 secondsIt is reachable by anyone who types the domain name. That is what a platform as a service does for you.
5:555 minutes, 55 secondsAnd since they were in that business, in the cloud platform business, they were in a
6:016 minutes, 1 secondvery good situation or in a very good place to notice all these patterns and document them so that the rest of the industry can also benefit from the same patterns.
6:126 minutes, 12 secondsThe Heroku team, they probably have watched hundreds and thousands of apps and code bases
6:206 minutes, 20 secondsgetting deployed, scaled, breaking in production and getting corrupted across a lot of languages and a lot of frameworks.
6:296 minutes, 29 secondsThat is exactly the kind of visibility that they got, which enabled them to write such
6:386 minutes, 38 secondsan impactful standard, such an impactful document that we are still talking about after all these years.
6:456 minutes, 45 secondsSo Adam Wiggins, one of the Heroku's co-founders, he wrote all those patterns as 12 factors and published them at 12factor.net in 2011.
6:586 minutes, 58 secondsnow to understand why this document needs to exist or needed to exist at that time you
7:057 minutes, 5 secondshave to remember what deploying an application, deploying any kind of service was like at that time.
7:137 minutes, 13 secondsSome of you were probably around that time. Most of us, including me, we were not developers at that time.
7:237 minutes, 23 secondsSo we can only read from people's experiences. So this is what it looked like.
7:297 minutes, 29 secondsAnyone who wanted to deploy their app over the internet, This is what they had to go through. They had to rent a server.
7:397 minutes, 39 secondsOr even worse, they had a physical machine in their offices.
7:437 minutes, 43 secondsBecause even though AWS existed back then, it was not as common as of a standard that it is today.
7:527 minutes, 52 secondsCloud was not as of a standard. People still operated from their local servers.
7:597 minutes, 59 secondsServers that were actually physically present in their premises.
8:048 minutes, 4 secondsSo they either rented a server through some vService, whatever was popular during that time, which did not have all these features that we have today.
8:158 minutes, 15 secondsOr they had a physical machine somewhere in their premises.
8:198 minutes, 19 secondsThen someone would install the operating system by hand, something like Ubuntu or whatever Linux operating system they wanted to host their server in.
8:308 minutes, 30 secondsthen they would have to install the language runtime by hand because whatever language
8:368 minutes, 36 secondsthey have written their service in whether it is java or go or python the operating system
8:438 minutes, 43 secondswould have to have that runtime to run the service Then the database has to be installed and some other supporting libraries.
8:518 minutes, 51 secondsThen the application itself would have to be copied into the machine, sometimes using
8:598 minutes, 59 secondsFTP, which is called File Transfer Protocol, which is very famous for any kind of development work during that time.
9:089 minutes, 8 secondsThen people would edit some kind of config file on the server itself manually.
9:149 minutes, 14 secondsusing a protocol like ssh every server that was built like this people would call these
9:209 minutes, 20 secondsas snowflake why because all of them were unique they were hand built and they were impossible
9:289 minutes, 28 secondsto reproduce because all of that was done manually step by step by some engineer so if
9:359 minutes, 35 secondssome other engineer tries to reproduce the same steps even through a documented manual
9:429 minutes, 42 secondsthere is a very high chance that something will go wrong or something will go different in any of those steps if you are trying to execute all those operations by hand.
9:519 minutes, 51 secondsAnd even after doing all this, if the machine dies for some reason, then you will have
9:579 minutes, 57 secondsto again start from scratch, either from memory or if you have documented it, then the manual.
10:0510 minutes, 5 secondsSimilarly, if someone hired a new developer into their team, then just getting started
10:1110 minutes, 11 secondswith the code base with the running app with an instance of the app running on their
10:1610 minutes, 16 secondslaptop it used to take days and even after that the instance that was running in their
10:2210 minutes, 22 secondslaptop that did not match what was running in production and that is where this famous
10:2810 minutes, 28 secondsphrase called it works on my machine got popular and people used to schedule their time
10:3610 minutes, 36 secondsfor any kind of deployment work by freezing any other work that any of the team members were doing.
10:4310 minutes, 43 secondsAnd this document, the 12 factors document, it has a name for things like this, for an app that is built and operated like this.
10:5310 minutes, 53 secondsIt is called software erosion.
10:5510 minutes, 55 secondsErosion basically means that the app eventually and slowly it stops working even though no one else changed any code.
11:0511 minutes, 5 secondsWhy for example imagine scenarios like the operating system gets patched with a new release after you update your Linux distribution whatever you are using.
11:1711 minutes, 17 secondsor maybe the same server is hosting two different apps and the other app updated a library
11:2411 minutes, 24 secondswhich started affecting or breaking the second app or if the person who installed or
11:3111 minutes, 31 secondsmaintained all these complex infrastructure they leave the company and they did not really
11:3811 minutes, 38 secondsdocument every single step or every single change that they did on the app and on the infrastructure which is very much possible.
11:4811 minutes, 48 secondsIt is impossible to track down every single change that you're making, especially if you're making it manually.
11:5411 minutes, 54 secondsSo all in all, these 12 factors are your defenses so that your software, your application, your infrastructure is not exposed to erosion.
Chapter 3: Who owns it now: open-sourced, and being revised
12:0512 minutes, 5 secondsOne note before we start with the 12 factors in the whole video is...
12:0912 minutes, 9 secondsfor 13 years this document was frozen in the footer you can see that it says last updated
12:1612 minutes, 16 seconds2017 and that update itself was also very small and while the document was frozen a lot
12:2412 minutes, 24 secondsof changes happened in the developer ecosystem a lot of technologies were introduced
12:3012 minutes, 30 secondsand got popular things like containers kubernetes serverless and managed cloud infrastructure
12:3612 minutes, 36 secondseverywhere So in November 2024, Heroku, which today is owned by Salesforce, they open sourced this document.
12:4512 minutes, 45 secondsThey moved this document into a public repo under a neutral organization and they wrote a governance document.
12:5412 minutes, 54 secondsand they invited maintainers from other companies including from aws and google cloud
13:0113 minutes, 1 secondso that the whole community can revise it and improve it and bring it to today's standards
13:0813 minutes, 8 secondsthis is wish from heroku on stage at cubecon november 2024 announcing the same thing
13:1413 minutes, 14 secondsthe 12 factor app is now an open source project and the community is invited to revise it And that revision is happening right now in public on a branch called Next.
13:2513 minutes, 25 secondsIt still keeps all the 12 names and all the 12 one-line motos, but it rewrites every
13:3213 minutes, 32 secondsfactor into a numbered list of principles and separating the timeless principles from
13:4013 minutes, 40 secondsthe 2011 era and the modern principles, which is more applicable to today's applications.
13:4713 minutes, 47 secondsAs of today, the day I am recording this, the live site still shows the classic 2011 text and the rewrite is still unmerged and still a working draft.
13:5913 minutes, 59 secondsSo that's why for every factor. I will talk about the original 2011 text first because that's where it all started.
14:0914 minutes, 9 secondsAnd then we will also see what the community's rewrite is changing about it.
14:1414 minutes, 14 secondsWhat is more relevant in the modern times so that we get the history and also the modernized version of the same principles.
Chapter 4: I. Codebase
14:2314 minutes, 23 secondsSo what is the plan for this whole video? We walk through all the factors, all the 12 factors one by one.
14:3014 minutes, 30 secondsAnd for each one, we'll see what it says in plain words, what exact problem that it was trying to fix, and where have we already seen this pattern in this playlist.
14:4414 minutes, 44 secondsAnd after that, what exactly the rewrite changes in that.
14:4914 minutes, 49 secondsWe will also see what are the factors that aged well, that are still relevant and what aged badly, which means that it does not apply to a lot of things today.
15:0215 minutes, 2 secondsSo with that. the factor one which is one code base tracked in revision control and many deploys there
15:1115 minutes, 11 secondsare two parts here first one code base tracked in revision control which is the one that
15:1715 minutes, 17 secondsis very obvious today Because we cannot imagine our development workflow without a tool like Git and GitHub, Bitbucket, GitLab, whatever that you're using as a service.
15:3015 minutes, 30 secondsBut Git is the tool that pretty much all of us depend on every single day, every single hour of every single day.
15:3915 minutes, 39 secondsBut it was important to write it down. It was important to document it.
15:4315 minutes, 43 secondsin 2011 so you have to think about the situation about the scenarios during those times
15:5015 minutes, 50 secondsbecause a lot of the production servers that were written during those times they still
15:5615 minutes, 56 secondswere just a folder on someone's computer or a zip file with a name like final v2 really
16:0416 minutes, 4 secondsfinal zip So it was important to make this a rule so that people would treat it as a standard and not keep their code in a folder and zip their teammates through email.
16:1716 minutes, 17 secondsThe second one is the not so obvious idea, which is called many deploys.
16:2116 minutes, 21 secondsA deploy, that is the terminology here, basically means one running instance of your application, of your service. Production is a deploy.
16:3016 minutes, 30 secondsStaging is a deploy. And similarly, these days we also have some advanced workflows like a separate exclusive deploy per a PR.
16:4016 minutes, 40 secondsBut primarily speaking, a lot of teams still follow production and staging. But the idea is same code base, different deploys.
16:4916 minutes, 49 secondsAnd what exactly makes them different? It's not the code. It's never the code.
16:5416 minutes, 54 secondsEven though there are scenarios where the production is running an older commit as compared to the staging, which is already running the latest version of the code, that can happen.
17:0717 minutes, 7 secondsBut the point here is all the commits are in the same repository. They are not separate code bases.
17:1517 minutes, 15 secondsbut something here has to differ between production and staging it cannot be code so
17:2017 minutes, 20 secondswhat exactly is it that has to be different because in your production it talks to a
17:2617 minutes, 26 secondsreal database while in local development we start local containers of docker postgres
17:3317 minutes, 33 secondsso that our backend can talk to that And the code that we are running in our local and the code that is running in production, they are still the same.
17:4317 minutes, 43 secondsSo the thing that makes them different is config. That's the part that makes every deploy different.
17:5217 minutes, 52 secondsSo code is one thing which is shared by every single deploy. But config is the one that is unique to each deploy.
18:0018 minutesLet's say your applications repository is at commit number 100.
18:0618 minutes, 6 secondsand let's say your production instance that is currently live on internet that is running
18:1218 minutes, 12 secondsthe commit 97 because we deployed let's say last friday which was three days ago similarly
18:1818 minutes, 18 secondsthe staging instance which is only accessible to your internal team that is running the
18:2518 minutes, 25 secondscommit number 99 why because we are still testing the code that is going to get released tomorrow But your laptop runs the commit 100.
18:3418 minutes, 34 secondsPlus the two commits that you have not pushed yet. So four different deploys but one codebase.
18:4218 minutes, 42 secondsNow what happens on the deployment day? Staging moves to 100. Then production moves to 100.
18:4818 minutes, 48 secondsNothing about the deploys themselves changed except which commit of the same repository each one is running at one point.
18:5718 minutes, 57 secondsSo the takeaway here is if you cannot describe your environment as a commit, as the same
19:0519 minutes, 5 secondscode base at these commits, then the pattern is going wrong somewhere and you are going to face issues in the future.
19:1419 minutes, 14 secondsThe factor also talks about two boundaries.
19:1719 minutes, 17 secondswhich are if your system is multiple code bases that is not considered an application
19:2319 minutes, 23 secondsthat is a distributed system made of different applications and each one of those applications
19:3019 minutes, 30 secondsshould follow the 12 factors on their own similarly if two applications share the same
19:3819 minutes, 38 secondscode not in the sense from the same source by code sharing but by copy paste then that
19:4519 minutes, 45 secondsis also a violation because shared code should get refactored into some kind of library
19:5219 minutes, 52 secondsand it should be used through a dependency manager which is a point from factor 2 but worth a mention here So where does it stand in 2026?
20:0320 minutes, 3 secondsThe one place where it gets argued a lot is monorepos, which is a very popular architecture these days because many companies, they keep a lot of apps in one repositories.
20:1720 minutes, 17 secondsand a lot of people interpret this factor as monorepos being an anti-pattern which i
20:2520 minutes, 25 secondsdo not agree because if you look at the definition again which says a code base is a
20:3020 minutes, 30 secondsrepo repository or any set of repositories which shares a root commit And the way to test it is one to one between the code base and the app.
20:4120 minutes, 41 secondsSo as far as this factor is concerned about, if a monorepo builds five different apps, then it is the same as five different code bases which happen to live in the same repository.
20:5520 minutes, 55 secondsBut each one of them have their own 12 factors.
Chapter 5: II. Dependencies
20:5820 minutes, 58 secondsWhat it actually restricts, what it actually considers as a bad pattern is same app existing in two places.
21:0721 minutes, 7 secondsNot the other way around. Which means the copy-paste sharing of code. That is the anti-pattern here. Then comes factor 2.
21:1621 minutes, 16 secondsExplicitly declare and isolate dependencies. Two important words there. Declare and isolate.
21:2321 minutes, 23 secondsDeclaration means that somewhere in your repository there is a file which lists completely and accurately every library that your app depends on.
21:3421 minutes, 34 secondsThat your app needs to run.
21:3721 minutes, 37 secondsyour environment and we already know these files not from a rule but by how we work so
21:4421 minutes, 44 secondsif you work in node.js then the file is package.json if you work with go the file is
21:5221 minutes, 52 secondsgo.mod If you work with Python, then it can be something like requirements.txt or pyproject.depending on which tool you are using.
22:0222 minutes, 2 secondsIf you are in Ruby, then it can be a gem file. What problem does it solve?
22:0722 minutes, 7 secondsIf you don't have this file, which we also call as a manifest file, then let's say talking
22:1522 minutes, 15 secondsabout your local environment, if you get a new laptop or a new teammate joins your team, and if they want to set up your whole application if they want to run it then they have
22:2722 minutes, 27 secondsto dig through the whole code base they have to read every single import statement and
22:3222 minutes, 32 secondsthey have to guess which versions it should run and the versions themselves have clashings
22:3822 minutes, 38 secondsbetween them a lot of issues can easily become a two to three days of constant setup
22:4622 minutes, 46 secondsoperation But if you have this file, if you have this manifest file, which lists all
22:5222 minutes, 52 secondsthe dependencies with the right versions, the pinned versions, then setting up the whole
22:5822 minutes, 58 secondsmachine to start your instance is just one command, which automatically pulls, downloads all the packages, installs it and gets your app running.
23:0823 minutes, 8 secondsin the 2011 version it mentions the popular manifest files of those times which is gem
23:1523 minutes, 15 secondsfile because ruby on rails was very popular during that time so a gem file with bundle
23:2223 minutes, 22 secondsinstall And these days the idea has become even stronger because we not only have these manifest files, which are package.json, go.mod, etc.
23:3223 minutes, 32 secondsWe also have log files to exactly pin the versions, not just have a range of versions.
23:3823 minutes, 38 secondsSo we have package.log.json, go.sumfile and so on. Why? Because...
23:4523 minutes, 45 secondsThe manifest file, something like package.json or go.mod, it does not say precisely which version of the package it wants.
23:5623 minutes, 56 secondsIt says it roughly needs a list of these packages. But if you have a log file, then it pins the exact version of every library.
24:0724 minutes, 7 secondsAnd every libraries, libraries. Which means the libraries, your libraries also depend on to run themselves.
24:1624 minutes, 16 secondsSo even if you run your application, which has a manifest file and a log file, after months or years, it is still going to pull and run the same versions.
24:2724 minutes, 27 secondsNow comes the second part of that phrase, which is isolation. Let's say we are talking about Python here. And we have a popular library called requests in Python.
24:3724 minutes, 37 secondsfor making HTTP related operations.
24:3924 minutes, 39 secondsYour manifest says, your requirement.dxt says that it needs the requests library version 2.
24:4624 minutes, 46 secondsBut your app runs against the systems install python where some other tool has already installed requests version 1.
24:5624 minutes, 56 secondsAnd when you try to import it, the import statement finds the systems copy first.
25:0225 minutes, 2 secondsSo even though you had the manifest, you still did not achieve your expected result.
25:0825 minutes, 8 secondsYour app still ran something else than what you expected. So basically, declaration and isolation themselves still break.
25:1925 minutes, 19 secondsIf you just declare but do not isolate, you cannot expect it to work everywhere.
25:2525 minutes, 25 secondsSimilarly, if you just isolate but there is no declaration, then you are going to spend your days and weeks trying to reproduce the same version, which you might or might not achieve.
25:3525 minutes, 35 secondsDeclaration is something that is still very natural because it is part of our workflow. Without it, we cannot start working.
25:4325 minutes, 43 secondsor function in our day to day. But isolation is something that is very easy to forget which states that nothing should
25:5125 minutes, 51 secondsleak from the machine because declaring just your dependencies is pretty useless if your application ignores it and just uses whatever is installed and available in your system.
26:0426 minutes, 4 secondsFor example, in the 2011 text, they mentioned for Ruby, it should be bundle exec and for Python, it should be virtualenv so that you achieve isolation.
26:1726 minutes, 17 secondsAnd they only see your declared dependencies.
26:2126 minutes, 21 secondsSimilarly, they also talk about vendoring tools, which means let's say you have an app that resizes images, a backend app or service.
26:3026 minutes, 30 secondsAnd it uses shell commands to use whatever image magic binary version that your system has, which is a very popular binary to resize images.
26:4126 minutes, 41 secondsand on your laptop which is let's say a mac os and you used homebrew to install your
26:4926 minutes, 49 secondspackages so homebrew installed image magic version 7 where the main binary is called magic but on the ubuntu server apt installed image magic version 6.
27:0227 minutes, 2 secondswhere the binary is called convert which has a different set of defaults so the same
27:0827 minutes, 8 secondsset of code the same snippet of code it uses shell command on both the machines but they
27:1527 minutes, 15 secondsboth do different operations because they are two separate programs since version 6 and
27:2227 minutes, 22 secondsversion 7 since they are major versions they will have a lot of breaking changes a lot
27:2827 minutes, 28 secondsof different behaviors Now comes the modern rewriting which is one of the biggest turn of behavior when it comes to the tech ecosystem which is containers.
27:3927 minutes, 39 secondsSo containers completely change the power and scope of this factor because if you take
27:4727 minutes, 47 secondsa docker image then it not just freezes your libraries but it also freezes your operating system.
27:5527 minutes, 55 secondsand your system tools and the runtime itself so that is the peak of declaration and isolation
28:0228 minutes, 2 secondsthat you can ever achieve this is why people say that docker practically solved this
28:0828 minutes, 8 secondsfactor now comes factor 3 which says that store config in the environment One of the most quoted and most argued topic in the ecosystem.
Chapter 6: III. Config
28:2028 minutes, 20 secondsBut first, what exactly counts as config?
28:2428 minutes, 24 secondsConfig is basically everything that is likely, which we have already discussed when we were talking about deploys.
28:3228 minutes, 32 secondsSo config is something which is likely to be different between different deploys.
28:3928 minutes, 39 secondsFor example, if we talk about the database connection, the database URL, then when it
28:4428 minutes, 44 secondsis running in your laptop, it is connected to your local host, to a database which is running in a container inside Docker.
28:5428 minutes, 54 secondsBut in production, it is connected to, let's say, Amazon RDS through some kind of internal connection, VPC and all that stuff.
29:0129 minutes, 1 secondBut the point is the URL itself is different in both these environments.
29:0629 minutes, 6 secondsSimilarly, if you use an email provider, then in development you might use something like a sandbox API so that the emails go from some kind of test email.
29:1829 minutes, 18 secondsIf we look at object storage, if you are using S3, then in local you might use a locally running Minio instance, while in production you would use an actual AWS S3 instance.
29:3029 minutes, 30 secondsFor Redis, same, in local you would use a container, in production an actual Redis instance. So in all of this, the only thing that is changing is the config.
29:4029 minutes, 40 secondsNow comes the question, why keep these parts outside of your code?
29:4529 minutes, 45 secondsAnd how do you actually decide whether these parts should be part of your code base, should be part of your logic, or it should be in your config?
29:5529 minutes, 55 secondsAnd if you go through the document, the factors document, they give a very interesting test, very useful test, which says...
30:0230 minutes, 2 secondsCan you open source your code base, your production code base, your internal code base of your company right now at this moment without compromising a single credential?
30:1530 minutes, 15 secondsIt's not asking, will you do it? It's asking, can you do it? Given a challenge, even for a minute, let's say.
30:2230 minutes, 22 secondsSo you can take that question and you can apply it on your code base and see what is the answer.
30:2930 minutes, 29 secondsIf the answer is no, then some kind of config is sitting inside your code, which it should not be.
30:3630 minutes, 36 secondsOkay, now that part is decided that config should live outside the code. But where exactly outside?
30:4530 minutes, 45 secondsAnd the factor says that environment variables.
30:4830 minutes, 48 secondsand it gives a few reasons first because environment variables are very easy to change
30:5530 minutes, 55 secondsbetween different deploys without you touching a file second they cannot be checked into
31:0331 minutes, 3 secondsthe repository code itself by accident which is exactly how credentials get leaked every single day.
31:1031 minutes, 10 secondsAnd on top of that environment variables are a standard that is part of the operating system itself.
31:1731 minutes, 17 secondsThey are not something which is affected by any programming language or any framework.
31:2531 minutes, 25 secondsso the same mechanism that you have for environment variables it will work for a go program
31:3131 minutes, 31 secondsa node.js program or a rust program a python program or even a very simple bash script
31:3831 minutes, 38 secondsas compared to the alternatives that were existing in those times for example java had
31:4531 minutes, 45 secondsthese things called properties files ruby on rails had config slash database dot yml
31:5331 minutes, 53 secondsevery framework they had their own format and pretty much all of them at some point or
32:0032 minutesanother they used to get committed into the source control and credentials used to get
32:0532 minutes, 5 secondsleaked If we look at our own code base, one of the code bases that we wrote for one of the videos in this channel, which is called Tasker, which is a task management app.
32:1732 minutes, 17 secondsIf you look inside the config package, it declares the whole configuration, the whole configuration as one Go struct.
32:2632 minutes, 26 secondsThe server block, the database block, authentication, Redis, the email integration, AWS, observability, cron, a block for each one of them.
32:3632 minutes, 36 secondsSo in total there are like 38 config values and all of them are loaded from the environment variable.
32:4432 minutes, 44 secondsAnd we also have a prefix called Tasker. Tasker server port, Tasker database host and so on.
32:5132 minutes, 51 secondsAnd in the Git tree also, it will show that the configs themselves, they got changed a lot of times while the application was getting developed.
33:0233 minutes, 2 secondsWhen we were adding new integrations or new timeouts, new hosts. But the code that reads all these values, that barely changed.
33:1233 minutes, 12 secondsThat is exactly what the factor expects, which is, config should keep changing across
33:1933 minutes, 19 secondsdifferent deployments across time but the code should not things which have two different
33:2533 minutes, 25 secondsrates of change they should not live in one place in the 2011 version of the document it Warns that you should not group configs into named environments.
33:3933 minutes, 39 secondsFor example, config slash environment slash staging dot rb, then production dot rb and so on.
33:4633 minutes, 46 secondsFor development, test, staging, production, etc.
33:5033 minutes, 50 secondswhy because it does not scale when you keep adding more and more environments for example
33:5633 minutes, 56 secondslet's say someone needs a new deployment that is almost like staging but they need to
34:0234 minutes, 2 secondspoint at a different database let's say for a pr branch and because of that every time
34:0834 minutes, 8 secondssomeone adds a new deployment a new environment you keep adding more and more code as
34:1334 minutes, 13 secondscompared to what the factor says that the config should be individual and granular and
34:2034 minutes, 20 secondseach one should be an independent environment variable and it should never correlate
34:2634 minutes, 26 secondswith the mode names and you should always compose a new deployment by setting the values
34:3234 minutes, 32 secondsnot by choosing what mode it is running in and in the rewrite also in the modern version
34:3734 minutes, 37 secondsalso it says that environment variables are granular controls and they should never be
34:4334 minutes, 43 secondsgrouped together as environments now comes the controversial part here for environment
34:4934 minutes, 49 secondsvariables which is environment variables are a very good use case or a very good medium
34:5534 minutes, 55 secondswhen we are talking about something like a database host name but what about the password
35:0135 minutes, 1 secondare environment variables still a very good candidate for a high security credential
35:0835 minutes, 8 secondslike a database password So in 2017, Diogo Monica, who used to run security stuff at
35:1735 minutes, 17 secondsDocker, wrote a very famous article in that it says that you should not use environment variables for password. Why?
35:2535 minutes, 25 secondsBecause the environment leaks eventually.
35:2935 minutes, 29 secondsFor example, if your app starts new child processes inside that, then each one of them will inherit the whole environment.
35:3935 minutes, 39 secondsSo if you trigger some kind of shell command, then all your secrets will go there, will get leaked there.
35:4735 minutes, 47 secondsIn tools like crash reporters or debug pages, they have this pattern where they print the whole environment.
35:5635 minutes, 56 secondssince it is a debugging environment on top of that if you are using linux the environment
36:0236 minutes, 2 secondsof a particular process is completely readable depending the person has the right access
36:0936 minutes, 9 secondsat proc slash pid and there are various tools that also log it so the right pattern here
36:1636 minutes, 16 secondswhen it comes to secure credentials is there should be a separate secret manager service
36:2236 minutes, 22 secondsand your app reads all those sensitive credentials from the secret manager when it is
36:2836 minutes, 28 secondsstarting up when it is booting and it keeps all of that in memory not in a separate place
36:3536 minutes, 35 secondsin the operating system so where do we stand here the core advice of the factor which
36:4236 minutes, 42 secondsis the config should strictly be separated from the code that itself is non-negotiable
36:4936 minutes, 49 secondsit was non-negotiable then and it is still non-negotiable and the prescribed mechanism
36:5536 minutes, 55 secondswhich is environment variables that is the right default Especially for everything that is not a secret, that is not a high security credential.
37:0437 minutes, 4 secondsBut if you are dealing with secrets, if you are dealing with credentials, that should not be the default all the time.
37:1237 minutes, 12 secondsOf course, if you are working solo or if you are working in a very small team, then any
37:1837 minutes, 18 secondskind of environment variables that are injected by your platform's secret feature, that can be fine.
37:2737 minutes, 27 secondsI mean, that is obviously better than keeping the credentials committed in the repository.
37:3437 minutes, 34 secondsBut as you grow the product, as you grow your company, as more people join your company, the no-brainer path is always a secret manager for all your credentials.
37:4537 minutes, 45 secondsSomething like Vault or if you are using AWS, something like Parameter Store. During the starting phase of your application, you will fetch all those credentials.
37:5637 minutes, 56 secondsand you will store it in memory and periodically you will rotate those credentials and
38:0238 minutes, 2 secondsyou will also audit them and all those best practices when it comes to security factor four treat backing services as attached resources What is a backing service?
Chapter 7: IV. Backing services
38:1438 minutes, 14 secondsBacking service is anything that your application consumes over the network for doing any kind of operation.
38:2338 minutes, 23 secondsIf we look at our day-to-day tech stack, then our database, something like a Postgres service, that is a backing service.
38:3338 minutes, 33 secondssimilarly your redis instance or your queue your background service or your smtp service
38:4038 minutes, 40 secondsthat sends your emails or your object storage service something like s3 which you use
38:4738 minutes, 47 secondsto store your files or any third-party api like a payment provider so if your app talks
38:5438 minutes, 54 secondsto it over the network through some protocol then it is called a backing service Now, what is the rule?
39:0139 minutes, 1 secondYour code base should not make any distinction between a backing service that you run and a backing service that is run by someone else, some other company.
39:1239 minutes, 12 secondsTo your app, all of them should be treated as an attached resource, which is reachable through a resource handle.
39:2039 minutes, 20 secondsWhat is a resource handle? A resource handle is basically the URL plus the credentials.
39:2839 minutes, 28 secondsAnd in the previous factor, we have already discussed that this thing should live in your config, not in your code.
39:3639 minutes, 36 secondsSo simply speaking, what this rule is saying that it does not matter whether you are
39:4239 minutes, 42 secondsrunning your database inside a container, your Redis instance inside your local container or AWS, your Postgres inside a local container or AWS RDS.
39:5339 minutes, 53 secondsYou should not give any special treatment in your code to handle that. The code should be the same.
40:0140 minutes, 1 secondIt does not matter what service that you're using and which environment that you're using.
40:0740 minutes, 7 secondsThe only thing that should change is the resource handle itself.
40:1240 minutes, 12 secondsResource handle means the URL to connect to that resource plus whatever credentials that come with it.
40:1940 minutes, 19 secondsAnd to test this pattern inside the codebase in the 2011 text of the 12 factors document,
40:2640 minutes, 26 secondsthey give you this test where they say that, which I already mentioned, you should be able to switch your local Postgres URL by any of the managed service.
40:3840 minutes, 38 secondsLet's say something like Neon or PlanetScale or Superbase, anything or even Amazon RDS without changing a single line of code.
40:4840 minutes, 48 secondsThe only thing that should change is the resource handle in your config, not your code. If that is true, then your application sticks to this factor.
40:5840 minutes, 58 secondsSo what exactly does this resource handle that we keep talking about looks like? If we take a Postgres resource handle, this is what it looks like, which has five parts.
41:1041 minutes, 10 secondsFirst, the scheme which says Postgres to imply that it speaks the Postgres wire protocol.
41:1841 minutes, 18 secondsThen comes the credentials, user and password. Then the host, then the port, which the default port is 5432.
41:2741 minutes, 27 secondsThen comes the database name. so this one string it has everything our application needs to attach this resource or
41:3641 minutes, 36 secondsto talk to this resource to communicate with this resource in 2011 this factor was considered
41:4341 minutes, 43 secondsvery eccentric when these heroku people said that the database is somebody else's computer
41:5041 minutes, 50 secondsand your app just communicates to it using a url which is true even during those times
41:5841 minutes, 58 secondsbut that was not the standard the standard was still that for most people the server
42:0642 minutes, 6 secondsand the database both of them were running in the same machine so this idea that your
42:1242 minutes, 12 secondsdatabase lives somewhere else than your server this was not something people could relate
42:1842 minutes, 18 secondsto fast forward to a decade and a half this is one of the most common patterns that we
42:2542 minutes, 25 secondssee in every single code base in fact your server and database running in the same server
42:3242 minutes, 32 secondsinstance is considered a anti-pattern when it comes to scaling It does not matter what
42:3842 minutes, 38 secondsdatabase that you use, whether RDS or Neon, PlanetScale or even other services like for
42:4542 minutes, 45 secondsRedis also we use managed red instance, for object storage we use S3, for emails instead of custom SMTP service used managed services like Resend.
42:5642 minutes, 56 secondsSo this factor aged very well.
42:5842 minutes, 58 secondsIn fact, this was kind of a prediction compared to how the world was running during those times.
Chapter 8: V. Build, release, run
43:0643 minutes, 6 secondsthen factor five strictly separate build and run stages to understand this we have to
43:1343 minutes, 13 secondstalk a little bit about cicd pipelines what typically happens in a pipeline roughly speaking
43:2043 minutes, 20 secondsthere is stage one which is called build in this stage the pipeline the runner the program
43:2643 minutes, 26 secondsthat is trying to build your application trying to deploy your application it takes your
43:3243 minutes, 32 secondscode by doing some kind of git pull or some transfer operation at a particular commit
43:4043 minutes, 40 secondssince that is how deployments work these days it does not happen through ftp or file
43:4643 minutes, 46 secondstransfer through ssh or anything everything happens through source control which means Commits are the primary drivers of any deployment or build.
43:5643 minutes, 56 secondsSo for a specific commit, we pull the code for that commit. We fetch all the dependencies from the manifest file, which we mentioned in factor 2.
44:0744 minutes, 7 secondsThen comes the compiling phase if it is a compiled language. Then we produce one executable bundle or executable binary.
44:1744 minutes, 17 secondsIn the document, if you see this binary, this bundle is called a build. So if it is a compiled language like something like Go, then it is a single binary.
44:2744 minutes, 27 secondsBut if it is a interpreted language, something like a Node.js app, then it is the whole app plus its node modules, which it needs to run.
44:3644 minutes, 36 secondsso in the container world in the docker world this is an image and the key property here
44:4244 minutes, 42 secondsis a build should only contain the code and its dependencies it should not contain the
44:4944 minutes, 49 secondsconfiguration the config that we talked about then comes stage two which is release which
44:5644 minutes, 56 secondstakes the build the binary the bundle which got produced in the previous stage in stage
45:0145 minutes, 1 secondone then it combines that with the deployments config depending on which deployment it
45:0845 minutes, 8 secondsis whether it is staging or production or test or a particular pr preview whatever deployment
45:1545 minutes, 15 secondsit is for that deployments config and the result that we get from these two is what we
45:2145 minutes, 21 secondscall a release so an exact build plus the exact config that is ready to run so a build
45:3045 minutes, 30 secondscombined with our production config is our production release same build combined with a staging config is our staging release Then the last stage, which is the run phase.
45:4145 minutes, 41 secondsWhat does it do? It takes the previous result, which is the build, the binary, plus the config, and it starts, it launches a process from that release.
45:5345 minutes, 53 secondsThat's a whole rough mapping of what a CICD pipeline does. But why exactly does this factor exist?
46:0246 minutes, 2 secondsWhy are we being so strict about separating these stages? There are primarily two benefits.
46:0846 minutes, 8 secondsThe first, since a release is just a build plus a different config, the builds themselves
46:1746 minutes, 17 secondsare immutable, which means if you want to do any kind of rollbacks, then that costs you nothing and it is instant.
46:2546 minutes, 25 secondsThe document also says that the releases, they should be an append only ledger, which means they should not be modified.
46:3346 minutes, 33 secondsThey should not be updated. They should only get appended every time and every release should have an ID, a timestamp
46:4246 minutes, 42 secondsor some kind of incrementing number and a release should not be changed once it is created.
46:4946 minutes, 49 secondsIf you want to imagine a scenario, let's say in the afternoon for your code base, you
46:5646 minutes, 56 secondsbuild at commit 97 with the current config and you push a release, which is release number 100.
47:0547 minutes, 5 secondsThen after two hours, someone rotates the database password for some reason. So the config changed.
47:1247 minutes, 12 secondsThen that becomes a new release, which is 101, which has the same build for the code itself, but the config is new.
47:2247 minutes, 22 secondssimilarly after two hours again you deploy some new code you make some new changes or
47:2747 minutes, 27 secondsyou merge some new prs then you push release number 102 which changes your build itself
47:3547 minutes, 35 secondsnot the config but once you push that release which is 102 You see in your dashboard
47:4247 minutes, 42 secondsthat there are a lot of 405 errors in your dashboard and some of your users are complaining in your Slack channel.
47:5147 minutes, 51 secondsSo instead of trying to debug in your production what exactly is going wrong while your customers are screaming in your Slack channel, what you do, you rerun the release for 101.
48:0348 minutes, 3 secondsthe release which was working fine before you pushed your new code and since we said
48:0848 minutes, 8 secondsthat builds themselves are immutable that release only takes a few seconds to go live
48:1548 minutes, 15 secondsonce your production is back to stable you take the bad build the bad release And you try to debug by taking your own time.
48:2448 minutes, 24 secondsDoes not matter how long it takes.
48:2748 minutes, 27 secondsAnd the only thing that made this possible, this whole workflow of fixing a production
48:3348 minutes, 33 secondsinstant in just a few seconds is because of the property of an ideal build, which is being immutable.
48:4048 minutes, 40 secondsThe release 101 still means the same thing it meant when it was released two hours before.
48:4848 minutes, 48 secondsThe meaning of that release, the effect, the consequences of that release never changes because it is immutable the same build and the same config every platform that we know
48:5948 minutes, 59 secondsthese days which uses the same patterns whether it is heroku releases docker image tags
49:0549 minutes, 5 secondsor a kubernetes rollout all of them now the second benefit if code only enters the pipeline
49:1349 minutes, 13 secondsat the build stage It means that no one, even if they try, can edit the code on production server because there is no path from the running machine back into the build.
49:2549 minutes, 25 secondsAs compared to the snowflake server world that we're talking about in the start of this
49:3049 minutes, 30 secondsvideo, logging into the server using SSH and doing a hot patch and reloading your server, that practice was very common.
49:3949 minutes, 39 secondsAnd that is exactly what used to cause the production environment and the code repository itself having two different states eventually.
49:5049 minutes, 50 secondsSo strict separation of the bills makes that situation impossible to happen.
49:5549 minutes, 55 secondsIn the modern rewrite, it only adds one change to this factor, to the original 2011 factor, which is immutable, which was implied in the 2011 version.
50:0850 minutes, 8 secondsBut now it is part of the principle. It is mandatory. So each release should be a unique and immutable snapshot.
Chapter 9: VI. Processes
50:1650 minutes, 16 secondsfactor six execute the app as one or more stateless processes which means your app should
50:2550 minutes, 25 secondsrun as different different processes who do not remember anything between two different
50:3150 minutes, 31 secondsrequests which is the statelessness property which we have been discussing in pretty
50:3750 minutes, 37 secondsmuch every other video since the start of this playlist the statelessness property of
50:4450 minutes, 44 secondsour backend of our service is something that helps us scale in the document it says share
50:5250 minutes, 52 secondsnothing between these two processes which means do not share memory or disk also Whatever
50:5850 minutes, 58 secondsthat needs to get persisted, it should go in a stateful backing service, which from the factor four, we have already discussed that it should be an attached resource.
51:1051 minutes, 10 secondsAnd you should always treat your service with the expectation that any request at any
51:1751 minutes, 17 secondspoint can be served by any of the processes and any of the processes can disappear at any moment.
51:2551 minutes, 25 secondsThey can be destroyed at any moment. So is the process allowed to hold anything? Are there any exceptions?
51:3351 minutes, 33 secondsSo the document says memory and local disk are fine as a cache for one transaction.
51:4151 minutes, 41 secondsSimilarly, if you want to download a file, process it and you want to write the result to the database.
51:4851 minutes, 48 secondsthen the temporary file that you used to store it while you are processing the file, that is fine.
51:5751 minutes, 57 secondsWhy? Because after that transaction, nothing else expects that to be there. It is just one time.
52:0452 minutes, 4 secondsAnd since it is in a temporary directory, that is anyway going to disappear.
52:0952 minutes, 9 secondsAt any moment, in any situation, if you expect that a future request or a future process
52:1652 minutes, 16 secondsis going to depend on the presence of the file then that is where it becomes problematic
52:2352 minutes, 23 secondsotherwise it's fine the document also mentions a very famous issue which is called sticky
52:2852 minutes, 28 secondssessions sticky session basically means that the load balancer that is in front of your
52:3452 minutes, 34 secondsapi service it remembers which instance a user should land on every time based on their
52:4252 minutes, 42 secondspast activity and it makes sure that the user is repeatedly routed to the same instance
52:4952 minutes, 49 secondsevery time so that whatever in process state that you are depending on it keeps working
52:5452 minutes, 54 secondsit does not break so what kind of scenarios let's say your application stores the logged
53:0053 minutesin user session in process memory so it works perfectly in one instance then if you have
53:0853 minutes, 8 secondswatched the scaling video after that let's say you scale your instance to three different
53:1453 minutes, 14 secondsinstances to handle your load and you place all of them behind a load balancer and a
53:2053 minutes, 20 secondsuser logs in to instance number one in the next request they get routed to instance number
53:2653 minutes, 26 secondstwo and since instance number two has never heard of this user since you are storing the session in process memory it throws some kind of error and the user is instantly
53:3653 minutes, 36 secondslogged out randomly so the the loophole the workaround people came up with to get around
53:4453 minutes, 44 secondsof this issue is making the load balancer remember which user goes to which instance
53:5053 minutes, 50 secondsbased on their past requests and they make sure they get routed to that every time that
53:5653 minutes, 56 secondsis what we call a sticky session and this document it as you can expect is pretty against
54:0354 minutes, 3 secondsit it states that sticky session is a violation and they should never be used no matter what the situation is why because the property of being sticky the property of sticking
54:1354 minutes, 13 secondsto one instance at the load balance level it completely defeats the whole purpose of having three instances in the first place why if you kill one instance or one of the
54:2354 minutes, 23 secondsinstances get killed because of some traffic load or because of some corruption then
54:2854 minutes, 28 secondsall the users instantly get logged out or in the next response and if to handle your
54:3554 minutes, 35 secondstraffic load you add another instance then that does not get any existing users people
54:4154 minutes, 41 secondshave to start over again they have to start from login flow again So what is the fix for this?
54:4854 minutes, 48 secondsSession data is a type of state and we already know every state goes into a backing service.
54:5654 minutes, 56 secondsWhich means you should put your session behind something like Redis or Postgres or your database. Whatever makes you comfortable and based on your latency requirements.
55:0655 minutes, 6 secondsNow if you remember the real-time video where we talked about the process having state when we discussed WebSockets.
55:1655 minutes, 16 secondsNow, a web socket is a state which stays in the process memories, which exactly breaks this property of the statelessness and this factor that we are currently discussing.
55:2755 minutes, 27 secondsAnd in that video, we discussed that the instance that is holding the socket in that process memory, that is the only instance in the world that the user who is connected through web socket can talk to.
55:3955 minutes, 39 secondsand to get around that problem what we did we made use of a publish and subscribe system
55:4455 minutes, 44 secondsso that after every event we publish it and any other instance that the user is connected
55:5055 minutes, 50 secondsto they can subscribe to it and register to the changes so where does that land us if
55:5655 minutes, 56 secondswe are talking about real-time systems if we are talking about web sockets then the statelessness
56:0156 minutes, 1 secondproperty is kind of a violation there so in those situations in my opinion the factor
56:0856 minutes, 8 secondsthis factor that we are discussing about of being stateless this is a default you apply
56:1456 minutes, 14 secondsit everywhere but you are allowed to break it when the feature that we are talking about
56:1956 minutes, 19 secondsin this case real time or web sockets that feature itself is the state then i guess we are allowed to break it So what is the thumb rule here?
56:2956 minutes, 29 secondsIf you cannot kill any process or any instance at any moment without a user losing their data, then you have a state where it does not belong.
Chapter 10: VII. Port binding
56:3956 minutes, 39 secondsThat is the thumb rule for this factor. Okay, so far, where do we stand? The 12-factor app is a contract between your application and the platform that runs it.
56:4956 minutes, 49 secondsand what are the things we have learned so far what are the capabilities that we've achieved
56:5456 minutes, 54 secondsso far your code stays in one repository all its dependencies all its needs need to be
57:0257 minutes, 2 secondsdeclared beforehand and they need to be isolated All the differences should live in the environment.
57:0957 minutes, 9 secondsAll its neighbors, all its backing services, they should be attached through handles.
57:1557 minutes, 15 secondsThe way to take it to production is through build, then release, then run.
57:2157 minutes, 21 secondsAnd the ideal way to run it is as a disposable and forgetful process.
57:2857 minutes, 28 secondssix factors and you can already see the kind of capabilities the kind of freedom our
57:3457 minutes, 34 secondsservice has already acquired now let's get to the last six factor seven export services
57:4257 minutes, 42 secondsvia port binding now this will sound way too obvious for you but again we have to look
57:5057 minutes, 50 secondsat the historical angle in 2011 a lot of people were working on php it was like the react
57:5857 minutes, 58 secondsduring those times so the php app itself did not run what actually ran was apache And the PHP app was a module which was loaded inside Apache.
58:1158 minutes, 11 secondsSimilarly, a Java app did not run itself. A server called Tomcat used to run.
58:1958 minutes, 19 secondsand the java app was a file which is put inside the tomcats folder so the pattern was
58:2658 minutes, 26 secondsthe web server apache tomcat these were the famous web servers they were the programs
58:3258 minutes, 32 secondsand our applications they were just a guest inside the running program which meant that
58:3958 minutes, 39 secondsthe web servers version and its configuration was part of our applications runtime environment which is part of the physical server.
58:4958 minutes, 49 secondsSo we are back to the erosion area again.
58:5258 minutes, 52 secondsThat is exactly what this factor is trying to prevent, which says your app should be completely self-contained, which means it should bring its own HTTP server as a library.
59:0459 minutes, 4 secondsAnd how should it bring it? From the factor 2's dependency manifest that we discussed.
59:1159 minutes, 11 secondsAnd it should export itself as a service by binding to your port and listening for connections from there.
59:1959 minutes, 19 secondsBut if you notice how services work these days in 2026, that is the most obvious pattern.
59:2859 minutes, 28 secondsEvery backend app, every service that we run, it binds itself to a port. For example, in Go, one of the common ports are 8080.
59:3759 minutes, 37 secondsFor Node.js also we use something like 4000 or whatever port that is free. Similarly databases also bind themselves to a default port as a service.
59:4859 minutes, 48 secondsSo during development you just directly access your service through localhost colon 8080.
59:5559 minutes, 55 secondsAnd in production there is usually a routing layer.
59:5959 minutes, 59 secondsYou have your reverse proxy which forwards the public hostname to whatever port your process is binding itself to.
1:00:071 hour, 7 secondsAnd one of the convenient consequences that we achieve with this pattern is if you export
1:00:141 hour, 14 secondsyour service just by binding it to a port, then any app can become a backing service for any other app.
1:00:231 hour, 23 secondsThat is exactly how we run and scale our services these days.
1:00:261 hour, 26 secondsOur database binds itself to some port, our cache binds itself to some port, our emailing service binds itself to some port, everything in localhost.
1:00:371 hour, 37 secondsAnd the moment we go to production, we just replace those URLs, those handles with production URLs, which binds those services to someone else's port in someone else's computer in the cloud.
1:00:491 hour, 49 secondsBut the same logic, the same pattern throughout. So what aged here? One of those things is serverless.
1:00:571 hour, 57 secondsBecause a lambda function, if you are aware of lambda functions in AWS, they do not bind themselves to a port.
1:01:041 hour, 1 minute, 4 secondsthe platform the running platform calls a function that you export through code in 2011
1:01:111 hour, 1 minute, 11 secondsthe services binding themselves to a port and running 24 7 that was predicted as a pattern
1:01:181 hour, 1 minute, 18 secondsthat will persist throughout but of course that did not happen that is one of the patterns
1:01:241 hour, 1 minute, 24 secondsone of the most used patterns but these days we also have other patterns we have a completely
1:01:301 hour, 1 minute, 30 secondsdifferent category of running service which is called serverless architecture where there is no concept of a long-running port-bound server.
1:01:391 hour, 1 minute, 39 secondsSo that is why in the rewrite of this factor, if you see, they have kept the port binding
1:01:461 hour, 1 minute, 46 secondsthing as a headline, but they have also tried to include serverless architecture by mentioning
1:01:521 hour, 1 minute, 52 secondsthat the app should be self-contained and it should export its service through a declared
1:01:571 hour, 1 minute, 57 secondsinterface so that the same principle applies to both a long running port bound server and also serverless infrastructure, which is just an exported function run by the platform.
Chapter 11: VIII. Concurrency
1:02:091 hour, 2 minutes, 9 secondsNow factor eight, scale out via the process model. Going back to the 2011 times, how did apps exactly scale?
1:02:201 hour, 2 minutes, 20 secondsWhich means what changes people needed to make on the apps so that they could take more traffic load, more user load at any point if some kind of traffic spike happened.
1:02:311 hour, 2 minutes, 31 secondsAnd every runtime, every language had its own scaling mechanism.
1:02:361 hour, 2 minutes, 36 secondsFor example, if you looked at Java, the way it scaled was it was a huge process in itself. The JVM, the Java runtime itself.
1:02:461 hour, 2 minutes, 46 secondsand during the startup it used to take a huge block of memory huge block of ram and then
1:02:521 hour, 2 minutes, 52 secondsit used to multiplex inside itself inside its own runtime with threads that's how it
1:02:591 hour, 2 minutes, 59 secondsused to scale php was the opposite of that the Apache server on top of which PHP used to run, it used to spin small, small child process on demand.
1:03:111 hour, 3 minutes, 11 secondsThat's how it used to scale. So the factor says that you should keep the process as a first class citizen and you
1:03:201 hour, 3 minutes, 20 secondsdesign your services, you design your backends in a way that they can be scaled as different, different processes.
1:03:281 hour, 3 minutes, 28 secondsfrom the scratch instead of doing it on demand.
1:03:321 hour, 3 minutes, 32 secondsAnd the whole architecture was inspired from our UNIX, the Linux operating system course, service model or service daemons.
1:03:421 hour, 3 minutes, 42 secondsAnd it prescribes different kinds of process types because different kinds of work should get different types of process.
1:03:491 hour, 3 minutes, 49 secondsFor example, if you are dealing with HTTP requests, then that should be categorized as a web process.
1:03:571 hour, 3 minutes, 57 secondsSimilarly, if we are talking about heavy background jobs, for example, video encoding, image resizing and all these things, then those kinds of jobs should go to worker process.
1:04:101 hour, 4 minutes, 10 secondsSimilarly, if you have a scheduler, let's say a email should be sent to every one of your users at 12 in the night, which is scheduler logic.
1:04:211 hour, 4 minutes, 21 secondsSo that should get its own process type.
1:04:251 hour, 4 minutes, 25 secondsThen once you have different, different process for different, different kinds of jobs, they should scale independently of each other.
1:04:341 hour, 4 minutes, 34 secondsHow? By running their own copies. Let's say each of your process, they take 500 MB of RAM, roughly speaking.
1:04:431 hour, 4 minutes, 43 secondsand let's say your product it is a food delivery product then when it is lunch time obviously
1:04:501 hour, 4 minutes, 50 secondspeople will order more as compared to let's say sometime around 10 o'clock or 11 o'clock
1:04:561 hour, 4 minutes, 56 secondsSo during lunchtime, your traffic, your user load needs 10 web processes to deal with all the requests.
1:05:041 hour, 5 minutes, 4 secondsBut your queue only needs two processes because the worker jobs, that is not as heavy during lunchtime as compared to the number of requests that you are getting.
1:05:151 hour, 5 minutes, 15 secondsBut if those two different kinds of jobs were part of one process, they were part of one big process.
1:05:231 hour, 5 minutes, 23 secondsthen if you wanted to scale your web process during lunch time to deal with all these requests which you anyway have to it means that you scale your big process into 10 different
1:05:341 hour, 5 minutes, 34 secondscopies which means the workers also got scaled to 10 copies So your 5GB of web process, because each one takes 500 MB, they are doing their work.
1:05:461 hour, 5 minutes, 46 secondsThey are appropriately scaled. But the 5GB extra of the worker process that got scaled because they were part of the web process, they are not really doing any kind of work.
1:05:561 hour, 5 minutes, 56 secondsSo when you split those, when you run them as their own process, during lunchtime, you can scale your web process to 10 while keeping the workers to 2.
1:06:081 hour, 6 minutes, 8 secondsSo now instead of 10 GB, you're only using 6 GB of your server's resources.
1:06:151 hour, 6 minutes, 15 secondsThen when it's night time, usually during the night, we run all our queues, all our workers.
1:06:221 hour, 6 minutes, 22 secondsSo the number of requests which the web process deals with that gets reduced a little because during night not a lot of people order food.
1:06:331 hour, 6 minutes, 33 secondsSo during that time you keep the web process to let's say 5 and you scale your workers to 20 because you have a lot of background jobs to run.
1:06:441 hour, 6 minutes, 44 secondsSo this process of setting the type and count of process Let's say the web equals to 3 and the worker equals 2.
1:06:541 hour, 6 minutes, 54 secondsThis whole process, this whole architecture, this whole mechanism is called the process formation, which is something that we still use in our vocabulary.
1:07:051 hour, 7 minutes, 5 secondsIf you check any proc file, and any kubernetes deployment spec there we write replicas
1:07:131 hour, 7 minutes, 13 secondscolon 3 that is what we call as a process formation and we write it in yaml these days
1:07:201 hour, 7 minutes, 20 secondssome notes here which is the process model the process they do not really forbid you
1:07:271 hour, 7 minutes, 27 secondsfrom using threads if you are inside your process if you are inside one process then you're free to do any kind of multiplexing you want to you can use threads in the jvm
1:07:381 hour, 7 minutes, 38 secondsyou can use goroutines in your go app you can use event loop in your node app but the
1:07:431 hour, 7 minutes, 43 secondspoint is whenever we are talking about scaling the unit of the scale should be the process
1:07:491 hour, 7 minutes, 49 secondsnot the threads or the go routines or the event loop why because one machine can only
1:07:561 hour, 7 minutes, 56 secondsgrow so far before you run out of your limit of vertical scaling so if you have this
1:08:031 hour, 8 minutes, 3 secondsmodel which says share nothing then that can be scaled across multiple machines without thinking twice The second note is a 12 factor app.
1:08:151 hour, 8 minutes, 15 secondsIf you're saying our application is 12 factor and it should be, then it itself should never demonize.
1:08:221 hour, 8 minutes, 22 secondsIt should never write to a PID file. Why?
1:08:261 hour, 8 minutes, 26 secondsBecause the managing the process, since it is the process itself, it should not be involved in any kind of...
1:08:341 hour, 8 minutes, 34 secondsprocess management job or any kind of process lifecycle workflow managing the process
1:08:411 hour, 8 minutes, 41 secondslifetime that is the platform's job if you are running on top of operating system directly then that is the operating systems job if you are running in kubernetes then it is kubernetes
1:08:511 hour, 8 minutes, 51 secondsjob or your process manager's job your app just runs in the foreground and it does its
1:08:581 hour, 8 minutes, 58 secondswork and you let the platform do its own job of running you as a process so what aged
1:09:051 hour, 9 minutes, 5 secondshere which is the orchestrators these days pretty much the whole internet It does not matter what cloud platform that you are using.
1:09:141 hour, 9 minutes, 14 secondsMost of them run on top of Kubernetes or Kubernetes or any other kind of orchestrators.
1:09:191 hour, 9 minutes, 19 secondsNot necessarily Kubernetes, but the logic of orchestrators, the mechanism of orchestrators, where you just declare a formation and the platform which is running it, it maintains it.
1:09:311 hour, 9 minutes, 31 secondsIt kills containers, it starts containers, it restarts, it reboots, all those lifecycle things. You do not really think about any of these.
1:09:401 hour, 9 minutes, 40 secondsso it's not that the factor got outdated it's just it got adopted so deeply so hard that
1:09:481 hour, 9 minutes, 48 secondswe do not really need to think about this unless of course you are deploying your application
1:09:531 hour, 9 minutes, 53 secondsdirectly on top of a operating system using systemd in that case it still applies Maximize
Chapter 12: IX. Disposability
1:10:001 hour, 10 minutesrobustness with fast startup and graceful shutdown, which demands that your process should
1:10:071 hour, 10 minutes, 7 secondsbe disposable, which means they should be built in a way that they can be started or stopped at a moment's notice.
1:10:151 hour, 10 minutes, 15 secondsand nothing bad nothing destructive should happen in both the cases and in video 19 i
1:10:221 hour, 10 minutes, 22 secondsthink we talked a lot about graceful shutdown the whole life cycle of that so i will move fast here and if you want to cover the depth you can refer to that video but why
1:10:331 hour, 10 minutes, 33 secondsare we talking about the property of disposability if you look at who actually starts
1:10:401 hour, 10 minutes, 40 secondsand stops your process these days if you are trying to scale if you are trying to horizontally
1:10:451 hour, 10 minutes, 45 secondsscale it means new process gets started any moment or if you are doing any kind of deployment
1:10:521 hour, 10 minutes, 52 secondsthen old process they get killed and new process started from the new container image they replace the old ones So the platform which is running the orchestrator, whatever
1:11:031 hour, 11 minutes, 3 secondsit is, that moves process, it deletes, it restarts, it starts between different machines whenever it likes.
1:11:111 hour, 11 minutes, 11 secondsSo if let's say you deploy your application five times a week across 10 different instances, that means 50 times your process has stopped, 50 times new ones have started.
1:11:241 hour, 11 minutes, 24 secondsBefore we even talk about scaling itself, just the deployment part, if you deploy every day, that itself is causing 50 times of stopping and starting.
1:11:351 hour, 11 minutes, 35 secondsSo a process dying is not an unnatural thing anymore. It is part of our development lifecycle.
1:11:421 hour, 11 minutes, 42 secondsIt is part of our release lifecycle. It is not what we consider as an incident anymore. That is the justification for why they should be disposable.
1:11:521 hour, 11 minutes, 52 secondsWhy the killing itself should be fast.
1:11:551 hour, 11 minutes, 55 secondsSimilarly, if the startup is slow, if your program takes a long time to start, then every one of those 100 events that we talked about, they themselves are slow.
1:12:071 hour, 12 minutes, 7 secondsSo if it takes 60 seconds to boot your process, to start your process, Then when your orchestrator is doing a rolling deploy of let's say 10 instances, then it takes 10 minutes.
1:12:211 hour, 12 minutes, 21 secondsAnd if you have an auto scaler, it will become one minute late for any kind of traffic spike. If they only take two seconds, then it is almost negligible.
1:12:321 hour, 12 minutes, 32 secondsso the factor also demands that your startup your boot time should only be a few seconds
1:12:381 hour, 12 minutes, 38 secondssimilarly when we are talking about shutdown especially graceful shutdown that is where it is coming from if your shutdown does not really think about how it is shutting down
1:12:491 hour, 12 minutes, 49 secondsif it is not graceful if it is careless in how it is shutting down then all the in-flight
1:12:551 hour, 12 minutes, 55 secondsrequests all the things that is currently doing before it shuts down let's say it is doing some kind of background processing at that point when the shutdown request comes
1:13:061 hour, 13 minutes, 6 secondsit is processing five different http requests if it does not finish processing all the
1:13:131 hour, 13 minutes, 13 secondsrequests and if it does not follow a particular life cycle of finishing the existing
1:13:191 hour, 13 minutes, 19 secondswork then stopping to take any new work and then stopping the process and all these things
1:13:261 hour, 13 minutes, 26 secondsthat we discuss in the graceful shutdown part then all the in-flight requests they suddenly
1:13:311 hour, 13 minutes, 31 secondsget errors when you do any kind of deployment so as we discussed in the graceful shutdown
1:13:371 hour, 13 minutes, 37 secondsvideo whenever we receive the storm signal the web process the process which is responsible
1:13:441 hour, 13 minutes, 44 secondsfor processing all the requests it stops accepting new requests and it finishes whatever
1:13:501 hour, 13 minutes, 50 secondsrequest it's already processing then it exits there is a life cycle it has to follow
1:13:561 hour, 13 minutes, 56 secondsso that the existing users they certainly do not get errors That's exactly what our Go app does on a server shutdown.
1:14:061 hour, 14 minutes, 6 secondsSimilarly, what does a graceful shutdown mean for a worker process?
1:14:101 hour, 14 minutes, 10 secondsNaturally, the graceful part is it should be able to return the current job back to the queue.
1:14:191 hour, 14 minutes, 19 secondsInstead of discarding it, it should return back to the queue because it is time to shut down.
1:14:251 hour, 14 minutes, 25 secondsAnd when we say that it should be able to return it back to the queue, we are also assuming a property which will make the next turn possible, which is called a re-entrancy property.
1:14:381 hour, 14 minutes, 38 secondsWhat that means is the job... which was currently running and because of the shutdown, it had to return back to the queue.
1:14:461 hour, 14 minutes, 46 secondsWhen it leaves the processing, it should not leave any dirty state. It should not do any operation, which when performed again will cause issues.
1:14:581 hour, 14 minutes, 58 secondsAnd how do you get this re-entrancy property?
1:15:011 hour, 15 minutes, 1 secondby either wrapping the whole processing inside a transaction or you can make the operation
1:15:071 hour, 15 minutes, 7 secondsitself as idempotent which means it does not matter how many times you run a particular code snippet it will always produce the same result So if by mistake it was processed twice, then it is still safe.
1:15:201 hour, 15 minutes, 20 secondsIt does not do any kind of operation twice. It is able to detect that and it is able to skip that. That is what we call as idempotent.
1:15:291 hour, 15 minutes, 29 secondsThen we get to the part where it says that it should also be robust against sudden death. Why?
1:15:351 hour, 15 minutes, 35 secondsBecause SIGTERM, our application getting the SIGTERM signal from our platform, from our runtime, from our orchestrator, that is a polite case.
1:15:451 hour, 15 minutes, 45 secondsThat is the case that we are prepared to handle where we get around 30 seconds or so, so that we can clean up, wrap up whatever that we are doing and we can exit gracefully.
1:15:541 hour, 15 minutes, 54 secondsThat is why it's called graceful exit. We are given a time so that you can wrap up whatever you are doing and then you exit.
1:16:021 hour, 16 minutes, 2 secondsBut what happens when some kind of hardware failure happens?
1:16:061 hour, 16 minutes, 6 secondsLet's say your process tries to acquire way too much of a memory and the container gets killed because of the out of memory error.
1:16:151 hour, 16 minutes, 15 secondsIt does not really send a warning in that situation. It just suddenly kills your container and in turn kills your process.
1:16:221 hour, 16 minutes, 22 secondsSo we need to design in a way that any process...
1:16:261 hour, 16 minutes, 26 secondscan be shut down mid instruction anytime so the document also points at this particular
1:16:331 hour, 16 minutes, 33 secondsdesign which is called a crash only design which says that if you are able to survive
1:16:381 hour, 16 minutes, 38 secondscrashes then you do not really need a graceful shutdown path at all because the crash path itself is the shutdown path Factor 10.
Chapter 13: X. Dev/prod parity
1:16:481 hour, 16 minutes, 48 secondsKeep development, staging and production as similar as possible. And in the industry, we call it as dev slash broad parity.
1:16:581 hour, 16 minutes, 58 secondsParity just means sameness, how similar they are.
1:17:021 hour, 17 minutes, 2 secondsIn the document, it mentions that in between development and production, there are three major gaps.
1:17:091 hour, 17 minutes, 9 secondsFirst one is the time gap, which means that if you are writing some code today, then it reaches production maybe on Friday or maybe next week.
1:17:191 hour, 17 minutes, 19 secondsAnd when we actually do that deployment, it's not just your code. A lot of code gets merged at the same time.
1:17:261 hour, 17 minutes, 26 secondsSo the time gap also brings a lot of changes at once.
1:17:301 hour, 17 minutes, 30 secondsThen the personal gap, which means that The person who writes the code is not always necessarily the same person who deploys the code.
1:17:401 hour, 17 minutes, 40 secondsAnd same way, it's not the person who sees the error, who is the operations person. And then the tools gap.
1:17:491 hour, 17 minutes, 49 secondsduring development we either use something like a macbook or a windows machine which
1:17:551 hour, 17 minutes, 55 secondsis running its own completely different stack whether docker containers or native installations
1:18:021 hour, 18 minutes, 2 secondson mac os or windows as compared to what we are learning in our production which is a
1:18:081 hour, 18 minutes, 8 secondslinux machine which is connected to external servers external backing services So the whole architecture is completely different.
1:18:171 hour, 18 minutes, 17 secondsAnd a lot of times that difference causes a lot of bugs. So the document has this table which shows traditional app versus the 12-factor app.
1:18:291 hour, 18 minutes, 29 secondsSo instead of deploying every week or every two weeks, you deploy every few hours.
1:18:361 hour, 18 minutes, 36 secondsSimilarly, instead of different people writing the code and different people deploying the code versus the same people who write the code, they are the ones who deploy the code.
1:18:451 hour, 18 minutes, 45 secondsSo they are the ones who will look at the log lines whenever some error happens.
1:18:501 hour, 18 minutes, 50 secondsSimilarly, instead of having different environments in local, in production, in staging, You try to keep the environments as same as possible.
1:19:001 hour, 19 minutesSo if you shrink all the gaps one by one, the process of continuous deployment becomes extremely smooth.
1:19:081 hour, 19 minutes, 8 secondsThe other gaps are something that are already close to a lot of extent these days. But the tools gap, that is something that still exists.
1:19:161 hour, 19 minutes, 16 secondsFor example, whenever we do some kind of database operation.
1:19:211 hour, 19 minutes, 21 secondsduring development there is this practice where people use a lightweight database instead of a full postgres let's say something like sqlite Why and how?
1:19:321 hour, 19 minutes, 32 secondsBecause we have these ORMs. If you are in Node.js, you have ORMs like Drizzle, Prisma. If you are in Go, you have ORMs like Gorm.
1:19:421 hour, 19 minutes, 42 secondsIf you are in Python, you have SQL Alchemy.
1:19:461 hour, 19 minutes, 46 secondsSo all these ORMs, they enable you this feature that you do not really need to worry about the database.
1:19:541 hour, 19 minutes, 54 secondsunless it's a very specific niche case where you are writing raw SQL queries and using the ORM as just a database driver.
1:20:011 hour, 20 minutes, 1 secondBut most of the times, the database gets completely abstracted and you use the ORM's
1:20:081 hour, 20 minutes, 8 secondsown standards, the ORM's own practices, its own patterns to write the code, to write the database code.
1:20:151 hour, 20 minutes, 15 secondsAnd the ORM takes care of what database that you are connecting to behind the scenes. It can be Postgres, it can be SQLite, it can be MySQL.
1:20:231 hour, 20 minutes, 23 secondsSo the ORMs make it very convenient to use this pattern.
1:20:271 hour, 20 minutes, 27 secondsBut there are of course a lot of issues when you are using SQLite in your development and Postgres in your production.
1:20:361 hour, 20 minutes, 36 secondsFor example, in Postgres, the like operator is case sensitive and I like operator is the case insensitive version.
1:20:481 hour, 20 minutes, 48 secondsBut in SQLite, like is case insensitive by default for ASCII characters.
1:20:561 hour, 20 minutes, 56 secondsSo if you have implemented some kind of search feature in your local using your SQLite
1:21:011 hour, 21 minutes, 1 seconddatabase through your ORM and you push that to production, that is going to break someday because of the assumption that you have made and you are not aware of the assumptions or you are not aware of this.
1:21:141 hour, 21 minutes, 14 secondsdistinction between the like operators in the both databases And the dangerous part here is you do not really get any error or any kind of warning or any kind of logs.
1:21:261 hour, 21 minutes, 26 secondsIt just completely changes the behavior.
1:21:291 hour, 21 minutes, 29 secondsSo the advice here from the document is the backing services, either the database or
1:21:361 hour, 21 minutes, 36 secondsthe cache or the queue, whatever backing services that you're using, it should be the same in local environment, in staging environment and in production environment.
1:21:451 hour, 21 minutes, 45 secondsAnd especially in these times, that is not really an excuse because it just takes one command to start a container in your local and start communicating with it.
1:21:551 hour, 21 minutes, 55 secondsIt is not as much of a hassle as it used to be during 2011 when this factor was created.
1:22:041 hour, 22 minutes, 4 secondsBut in 2026, it is not as clean also.
1:22:091 hour, 22 minutes, 9 secondsI mean, of course, we started with Docker and for some period of time, the local environment
1:22:161 hour, 22 minutes, 16 secondsand the production environment used to be the same because of the whole Docker and Docker Compose ecosystem and us using the same container in both the environments.
1:22:251 hour, 22 minutes, 25 secondsBut eventually, we started moving to managed services.
1:22:301 hour, 22 minutes, 30 secondsFor example, in production, if you use DynamoDB, AWS DynamoDB, then there is no way to run DynamoDB in your local.
1:22:391 hour, 22 minutes, 39 secondsOf course, there are emulations and similar implementations which try to emulate as many behaviors as possible for DynamoDB.
1:22:491 hour, 22 minutes, 49 secondsFor example, the popular platform called LocalStack.
1:22:531 hour, 22 minutes, 53 secondsit it enables you to use a lot of aws services in your local but it is not the same implementation
1:23:011 hour, 23 minutes, 1 secondbecause aws is dynamitive it is proprietary and whatever you learn about the behavior
1:23:071 hour, 23 minutes, 7 secondsis from the documented ones so you cannot really replicate the exact technology in your
1:23:141 hour, 23 minutes, 14 secondslocal So that does create some gap and there is no straightforward advice here that you
1:23:211 hour, 23 minutes, 21 secondsshould not go for managed services and you should try to keep the environment same in local production.
1:23:271 hour, 23 minutes, 27 secondsYou cannot say that because managed services, they do offer a lot of advantages, a lot
1:23:331 hour, 23 minutes, 33 secondsof convenience when it comes to scaling your services, when it comes to keeping your costs down by not running your own infrastructure.
1:23:431 hour, 23 minutes, 43 secondsSo the nuanced takeaway from this is if the benefit of using a managed service with the
1:23:511 hour, 23 minutes, 51 secondstrade-off of having two distinct environments in your local versus in production, if the benefits are huge, if the benefits are large, then you should definitely go for that.
Chapter 14: XI. Logs
1:24:041 hour, 24 minutes, 4 secondsFactor 11. Treat logs as event streams.
1:24:071 hour, 24 minutes, 7 secondsone of the first things that come to our mind whenever we are talking about logs because
1:24:141 hour, 24 minutes, 14 secondsof the way logs were treated historically is a log file but in this factor the document
1:24:211 hour, 24 minutes, 21 secondssays that the file was never really the log the file is just one of the output formats
1:24:281 hour, 24 minutes, 28 secondsthe log itself is a stream of events which are ordered by time and they will keep flowing
1:24:351 hour, 24 minutes, 35 secondsthe events will keep flowing the log events will keep flowing as long as your application runs and there is no beginning to that and there is no end to that it is directly related
1:24:441 hour, 24 minutes, 44 secondsto your application running So once you start treating logs as just a stream, instead
1:24:521 hour, 24 minutes, 52 secondsof imagining them as an output format, either standard output or a file or some kind of log drain, which is an external service.
1:25:011 hour, 25 minutes, 1 secondIf you just think about them as a stream, then you'll get the intuition of this factor,
1:25:061 hour, 25 minutes, 6 secondswhich says that your 12-factor app should not get involved in the routing or storing of that stream.
1:25:161 hour, 25 minutes, 16 secondsYou just have to make sure that there is a log stream. It should not worry about log file paths or rotating the log files.
1:25:251 hour, 25 minutes, 25 secondsor anything like that which goes outside of the scope of treating logs as a stream so
1:25:321 hour, 25 minutes, 32 secondswhat it prescribes your application writes every single event every single log event
1:25:401 hour, 25 minutes, 40 secondsto your standard output which means if you are running your application in your terminal whatever output that you see right after running your application that is what we call
1:25:501 hour, 25 minutes, 50 secondsas standard output so that's what it prescribes that always publish your logs, always stream your logs without keeping any kind of buffer.
1:25:581 hour, 25 minutes, 58 secondsIt should be unbuffered to the standard output.
1:26:011 hour, 26 minutes, 1 secondAnd the execution environment, the execution platform, the orchestrator, whatever platform
1:26:081 hour, 26 minutes, 8 secondsthat you are running on top of, it is that platform's responsibility to capture that stream and then decide where it goes, whether it goes to a file or whether it goes to a backing service, which is a log drain for further analysis or storing.
1:26:231 hour, 26 minutes, 23 secondsIt's that platform's job. And why do we have this division? Why do we have this factor? There are two reasons.
1:26:291 hour, 26 minutes, 29 secondsFirst, you do not need to worry about your logging needs while deploying your application because it is not the responsibility of your application anymore.
1:26:391 hour, 26 minutes, 39 secondsSo no code gets changed every time you decide to deploy your application in a different environment. It is the job of your config now.
1:26:481 hour, 26 minutes, 48 secondsSo in 2011, when this factor was prescribed, all the standard output log used to go to something like syslog.
1:26:561 hour, 26 minutes, 56 secondsAnd these days, in production, all our standard output logs go to something like Loki or Datadog, depending on your architecture.
1:27:071 hour, 27 minutes, 7 secondsbut the pattern is still the same second a stream is something that you can compose with
1:27:141 hour, 27 minutes, 14 secondsother parts but you cannot do the same thing for files what that means is if we talk about three different environments on your laptop when you are running your application
1:27:251 hour, 27 minutes, 25 secondsyour log stream since you are pushing it to standard output you see all your logs in
1:27:311 hour, 27 minutes, 31 secondsyour terminal and you are able to read it live Similarly, if you are in a container,
1:27:371 hour, 27 minutes, 37 secondsthen the runtime will be able to capture those logs, those stream, and it will be able to stamp those logs by which process exactly is that log coming from.
1:27:501 hour, 27 minutes, 50 secondsAnd then it gives that back to the collector, whichever collector process is trying to store that log, trying to analyze that log or whatever.
1:28:011 hour, 28 minutes, 1 secondSimilarly, in your production environment, the platform the orchestrator or whatever
1:28:051 hour, 28 minutes, 5 secondscloud platform it takes all the streams of all your instances then it merges them into
1:28:131 hour, 28 minutes, 13 secondsone log stream which is ordered by time so you do not have to make the distinction of
1:28:191 hour, 28 minutes, 19 secondswhich log is coming from which instance you just have to worry about the time of when
1:28:251 hour, 28 minutes, 25 secondseach event happened The whole overhead of worrying about understanding your logs, analyzing
1:28:331 hour, 28 minutes, 33 secondsyour logs, searching in your logs, when there are multiple instances, that is completely gone because of this architecture.
1:28:391 hour, 28 minutes, 39 secondsSo by just pushing your logs into standard output, you can compose different architectures from the same pattern.
1:28:481 hour, 28 minutes, 48 secondsdepending on the environment. But these days, of course, we have much more advanced architectures when it comes to logs.
1:28:541 hour, 28 minutes, 54 secondsWe have this whole field of study or field of technology called observability, which consists of logs, metrics and traces.
1:29:041 hour, 29 minutes, 4 secondsBut in the original 2011 text, it only mentions logs because the other two, the metrics and traces, that was not something that was practiced during those times.
1:29:161 hour, 29 minutes, 16 secondsSo you have to take the practice of metrics, traces and all these new things as an addition instead of thinking that the factor itself is limiting you.
1:29:271 hour, 29 minutes, 27 secondsAnd now factor 12. Run admin and management tasks as one-off processes. What is a one-off process?
Chapter 15: XII. Admin processes, and the live formation
1:29:351 hour, 29 minutes, 35 secondsIt basically means a task that you only run once. And it is run next to your application's long running process.
1:29:451 hour, 29 minutes, 45 secondsAnd then it exits. So let's imagine a scenario.
1:29:481 hour, 29 minutes, 48 secondsYou have a backend, an HTTP backend, which takes as usual HTTP requests and processes and gives back responses.
1:29:571 hour, 29 minutes, 57 secondsApart from doing that, it also needs to do other stuff.
1:30:011 hour, 30 minutes, 1 secondFor example, it needs to run a database migration or maybe it needs to run some kind of script to fix some kind of data in your production.
1:30:111 hour, 30 minutes, 11 secondsSo these kinds of things which run exactly once and they need to run side by side to your running application.
1:30:201 hour, 30 minutes, 20 secondsSo this factor talks about where exactly we should run these one of process, one of tasks.
1:30:271 hour, 30 minutes, 27 secondsAnd it says that a one of process, a one of admin process, it should run in an identical environment to your original application's regular process.
1:30:371 hour, 30 minutes, 37 secondsIt should have the same code base and it should exist in the same commit so that the deployment can take both. And it should also work with the same config.
1:30:471 hour, 30 minutes, 47 secondsand the same dependency isolation model that applies to our original application and why are we being so strict about this one-off script one-off process because in the old
1:30:581 hour, 30 minutes, 58 secondsways when people wanted to fix a particular record they used to do an ssh into the running
1:31:061 hour, 31 minutes, 6 secondsserver and they used to run a query either update query or a delete query or some query
1:31:121 hour, 31 minutes, 12 secondsand there was no process of any kind of code review or the process review no record no
1:31:191 hour, 31 minutes, 19 secondslogs of what exactly did you do in production which causes a lot of drift between your
1:31:251 hour, 31 minutes, 25 secondsproduction environment and what exists in your code what is documented One of the most
1:31:311 hour, 31 minutes, 31 secondsfamous examples which follows this factor is our database migrations which ships with
1:31:371 hour, 31 minutes, 37 secondsour same code and it runs as a one-off process before our application starts and it ends there.
1:31:451 hour, 31 minutes, 45 secondsto show some of these 12 factors in practice this is our task app that we built in one
1:31:521 hour, 31 minutes, 52 secondsof our videos and this is the backend of that which is running in a linux machine a hawks
1:31:591 hour, 31 minutes, 59 secondsthat we are ssh-ing into and it is driven by a proc file which is just a file that was
1:32:061 hour, 32 minutes, 6 secondsinvented by heroku to declare different process types the different process types that
1:32:111 hour, 32 minutes, 11 secondswe talked about web process worker process then scheduling process and so on so one process
1:32:181 hour, 32 minutes, 18 secondstype which is web then a process manager called overmind which starts the whole formation
1:32:261 hour, 32 minutes, 26 secondsand if you look at the booting process there is this schema check then the background
1:32:321 hour, 32 minutes, 32 secondsjob server and then the server binds itself to the port it was assigned to everything
1:32:391 hour, 32 minutes, 39 secondsthat we talked about in the factors in that exact order then it also has its own log
1:32:451 hour, 32 minutes, 45 secondsstream which is going to standard output Now, in the second pane, I am running a one-off
1:32:521 hour, 32 minutes, 52 secondsadmin process, which is for auto-archiving, which runs from the same code, the same config, and the same environment.
1:33:001 hour, 33 minutesAnd then it exits. And in the end, we press Ctrl-C.
1:33:041 hour, 33 minutes, 4 secondsAnd if you look at the shutdown, the connection pool closes, the job server waits for all its workers to finish their jobs, and the process reports a clean exit.
1:33:141 hour, 33 minutes, 14 secondsThis is the factor 8, 9, and 12.

Sync to video time
```
