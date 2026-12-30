# Video 27 (source 26) — Testing for Backend Engineers: mocks, TDD and coverage

- Creator: Sriniously.
- Playlist entry/source label: 27 / 26 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 1:24:32 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `d05a0ed4-365f-4275-ad0c-d77e4c0df6f8`), including 15 chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: A backend with zero tests
0:000 secondsOver the last 20 or 25 videos, we have learned a lot of concepts. And in all of that, we have never written a test.
0:099 secondsThat was intentional. And we'll see why in this video, because writing a bad test, writing a test in hurry, writing an incomplete test is more harmful
0:2121 secondsthan not having tests at all, because they give you a false sense of confidence about your code, about your application.
0:2929 secondsAnd that is why I did not want to keep a small part in testing for each one of those videos where the concepts themselves were of importance and
0:3939 secondsnot the test. So in this video, we are going to cover everything there is about testing and we'll justify it as much as we can.
Chapter 2: What a test actually is
0:4949 secondsSo let's define what exactly do we mean by a test.
0:5353 secondsA test is a second program that runs your program and it makes claims about what all things happened.
1:031 minute, 3 secondsAnd there are a lot of reasons to write tests.
1:071 minute, 7 secondsWe have this whole area, this whole style of development called test-driven development. where you write the tests first and then write the code so that
1:181 minute, 18 secondsyou have your goal in mind what you want to achieve with your program so there are different different motivations of writing test either as a guidance
1:281 minute, 28 secondsor documentation but primarily the most useful reason the
1:341 minute, 34 secondsmost important reason for writing test is To catch regressions, what do you mean by regressions? Regression basically means that you wrote some code, you wrote some logic in your codebase a few months back.
1:481 minute, 48 secondsAnd as you keep adding more and more features to your codebase, You want to ensure that the previous features still function exactly as they used to. When you first time tested them manually or first time used them.
2:032 minutes, 3 secondsAnd every single thing that we are going to cover in this video, every type of test, every metric, every tool, that is just a variation of this definition that we just saw.
2:152 minutes, 15 secondsAnd testing itself is a huge field. There are people whose whole job is about testing. There are job titles dedicated to testing and different kinds of testing.
2:252 minutes, 25 secondsSo to scope it a little bit of what we mean in this video about what kind
2:302 minutes, 30 secondsof testing we are going to cover what a backend engineer writes and runs themselves. which is about 80% of the testing that happens in a normal team.
2:422 minutes, 42 secondsWe are not going to cover the corporate style manual QA process and
2:482 minutes, 48 secondsother tools that are available like test management tools, mobile testing or browser automation for front ends and all these areas of testing.
2:582 minutes, 58 secondsThe application that we are going to test in this video is the same task board that we saw in the last video.
3:063 minutes, 6 secondsso let's see the code before we write any tests on top of it this
3:123 minutes, 12 secondsis our codebase it has around 11 go files and that is pretty
3:183 minutes, 18 secondsmuch the whole server the cmd slash board is the binary the executable binary
3:243 minutes, 24 secondsand main is the only place that knows how to put everything together internal
3:303 minutes, 30 secondsslash board is the domain for different different features like tasks columns
3:373 minutes, 37 secondsetc internal slash hub this holds the rooms since we are talking
3:423 minutes, 42 secondsabout boards and task management and every subscriber in a room has its own
3:483 minutes, 48 secondscounter then we have internal slash bus this is an interface with
3:533 minutes, 53 secondstwo methods and it has two different kinds of implementations first one keeps everything in process that is the one that we are going to use for testing
4:034 minutes, 3 secondsand that is one of the core use cases of interfaces so that you can have the same same api same interface but two different implementations behind
4:124 minutes, 12 secondsit the second one the real one is going to use redis for our actual application then we have internal store this also has the similar structure we have an
4:224 minutes, 22 secondsinterface with three methods and there is postgres behind them and we also
4:274 minutes, 27 secondshave internal http api this holds the whole route table so that you can look at one file and know what all api endpoints that we are
4:374 minutes, 37 secondsexposing all the urls and one thing to notice here is there are no tests in this code base yet that's what we are going to write and for those who
4:474 minutes, 47 secondsdo not have any familiarity with the go programming language that is fine one of the claims of this playlist is you do not need to know any specific
4:564 minutes, 56 secondsprogramming language to watch these videos As long as you are a programmer and you code in any other language, that is fine.
5:055 minutes, 5 secondsWe are using a particular language in this so that you have a concrete understanding of what exactly the code does.
5:125 minutes, 12 secondsWe will of course keep most part of this video as theoretical, as conceptual instead of focusing too much on code.
5:205 minutes, 20 secondsBut there has to be a few parts which needs to show some code so that you can map the same understanding to a different programming language instead of just having a theoretical understanding.
5:325 minutes, 32 secondsBecause tests in theory is not a lot. It's not very complex. The code, the thinking tests in code, that is the core part of it.
5:445 minutes, 44 secondsso let's start by understanding tests first thing that i have already mentioned a test is a program it is a different program than your existing application
5:535 minutes, 53 secondsor your backend but it is a program in itself so a test is a piece
5:595 minutes, 59 secondsor a snippet of code that calls your existing code and it
6:056 minutes, 5 secondslooks at what it gives some kind of inputs which we decide beforehand and
6:106 minutes, 10 secondsit looks at the output and if it does not match what we were expecting then
6:166 minutes, 16 secondsit complains it throws errors it it crashes it panics whatever terminology
6:216 minutes, 21 secondsthat you are familiar with In a very primary sense, even if you don't
6:276 minutes, 27 secondshave any kind of testing tools, any testing libraries or frameworks or the
6:336 minutes, 33 secondswhole technicalities of the whole test ecosystem, in a very fundamental sense,
6:396 minutes, 39 secondsif you wrote a normal looking program, and does not matter whatever programming
6:456 minutes, 45 secondslanguage let's say the same programming language that you wrote your backend and you just checked two things you called some part of your actual backend
6:566 minutes, 56 secondsthrough a different function let's call this function your test and you just
7:017 minutes, 1 secondwrote an if condition That if output is not equals to 20
7:077 minutes, 7 secondsor something, then you throw error or you return error or you throw exception, whatever you're familiar with, right?
7:167 minutes, 16 secondsThat is a test, even without going into all the complexities of testing ecosystem. But over the time, people have realized that that is not enough.
7:277 minutes, 27 secondsConsidering how complex our backend has become, how complex our application has become in real world, handwriting your conditions, handwriting your test
7:387 minutes, 38 secondsrunners, handwriting your mocking, all these different concepts. Every time you want to test your program, that is not very scalable.
7:497 minutes, 49 secondsand that is the logic behind any other library why do people write libraries in the first place so that they solve the problem once and they let everyone
7:577 minutes, 57 secondselse solve their problems using the same library instead of in reinventing the wheel every time okay so what a programming language gives you if you
8:058 minutes, 5 secondsare using a programming language like go then it comes with its own testing module its own testing features and every programming language has some kind
8:168 minutes, 16 secondsof inbuilt testing mechanism but we use libraries and framers on top of
8:228 minutes, 22 secondsthat to make our experience more developer friendly and more intuitive so what a programming language or a framework gives you for testing is a test
8:328 minutes, 32 secondsrunner what is a test runner it is a program that finds all your test files so i am talking in the context of go programming language so in a go test
8:428 minutes, 42 secondsrunner it finds all your test files across the whole code base and it runs
8:488 minutes, 48 secondsthem and in the end it gives you a very beautiful looking report of
8:538 minutes, 53 secondshow many tests passed and how many of them failed so this is the first test
Chapter 3: The first test, red then green
8:598 minutes, 59 secondsin this code base What it does, it creates a board and it moves a task
9:049 minutes, 4 secondsfrom one column to another and it checks that the task ended up where we expected it to end up or where we asked it to end up.
9:159 minutes, 15 secondsAnd here I have made a mistake on purpose so that we can watch it fail.
9:219 minutes, 21 secondsand this is what it gives us the test binary it prints the file the line number and what it wanted versus what it got the task it
9:319 minutes, 31 secondsgot was in doing and the test wanted it done now we fix the expectation
9:389 minutes, 38 secondsand let's run it again and it passes instantly now let's look at what is
9:449 minutes, 44 secondshappening behind it I run it with dash work which tells the tool to keep the folder it builds in.
9:539 minutes, 53 secondsinstead of deleting it after it runs. And it prints me the path.
9:589 minutes, 58 secondsAnd if you look inside it, there is a file in there called underscore test main dot go. And we did not write it. The tool wrote it.
10:0810 minutes, 8 secondsAnd if you read it, it says package main. And it has a list called tests with every test function it found in our package.
10:1710 minutes, 17 secondsAnd at the bottom, it has a func main, which is the main executable for this
10:2210 minutes, 22 secondstesting program. which calls testing.mainstart and then the os.exit
10:2910 minutes, 29 secondsfor exiting the program now we run it once more with dash x and
10:3410 minutes, 34 secondswhat that does is it prints every command that the tool runs and it reads
10:4010 minutes, 40 secondsthe last few lines so it links a binary called board.test and then it runs
10:4610 minutes, 46 secondsboard.test so gotest writes a main function compiles it into a program
10:5210 minutes, 52 secondsand executes the program so far what we learned a test is a program and
10:5710 minutes, 57 secondswhat is a runner a runner no matter what programming language It writes the main function, the main executable, where the execution starts for any kind of binary for you, instead of you having to write it.
11:1211 minutes, 12 secondsAnd then it collects all the results.
11:1411 minutes, 14 secondsThat's pretty much the whole idea behind using all these frameworks and test runners. okay moving on to the next concept which is the part inside your
11:2311 minutes, 23 secondstest that actually does the complaining that is what we call as an assertion
11:3011 minutes, 30 secondsan assertion is a check that either stops or fails whole
11:3611 minutes, 36 secondstest when the condition is not true in most languages to use
11:4211 minutes, 42 secondsall these assertions we use a library and the libraries they give you these
11:4711 minutes, 47 secondsvery useful functions and sentences like assert equals assert not equals
11:5411 minutes, 54 secondsa certain number and all this stuff and but in a programming language like go there is no separate assert function in the standard library you just
12:0112 minutes, 1 secondwrite an if statement and when the condition is wrong you just call t dot
12:0712 minutes, 7 secondserror f and you just write the message yourself and the language works it out One thing to remember here when you are writing tests is in all your assertions in a language like Go, you directly write the message.
12:2212 minutes, 22 secondsSo it works out without you thinking a lot.
12:2412 minutes, 24 secondsBut in other programming languages, always make sure that you are writing a very meaningful failure message so that whoever is looking at the failing
12:3412 minutes, 34 secondstest, they know exactly what to check, what exactly failed and enough information so that they can debug the whole thing.
12:4212 minutes, 42 secondsi have already mentioned this but regression is something that you will hear a lot when we are talking about tests and regression is basically
12:5212 minutes, 52 secondsa bug that you had already fixed in your past but it comes
12:5812 minutes, 58 secondsagain it comes back that's what we mean by regression so it can happen because somebody in your team they changed a function or they changed
13:0813 minutes, 8 secondsan interface or they changed a particular logical behavior and something happened, which is very normal when you are working in a team.
13:1713 minutes, 17 secondsBut the best part about writing tests is you catch the regressions instantly
13:2313 minutes, 23 secondsbecause typically what we have is In our CI system, in our continuous integration system, which is what we mean when we say if you are using something like
13:3313 minutes, 33 secondsGitHub Actions or something, there usually we have a CI workflow for
13:3913 minutes, 39 secondsrunning our tests. So every time we raise a new PR, before that PR is merged into your main branch or develop branch.
13:4713 minutes, 47 secondsthat whole test suite runs and if any of the tests fail then we know instantly that this new piece of code that we are trying to merge it is causing
13:5713 minutes, 57 secondsregressions it is going to cause bugs that we have already fixed and because of that you can instantly fix it instead of finding out from your users complaining
14:0814 minutes, 8 secondsabout a feature failing and that behavior is the most useful thing about a test suite which is you can move rapidly you can add features
14:1814 minutes, 18 secondsvery quickly without worrying about your existing features breaking because you already have a very deterministic test suite which tests every single
14:2714 minutes, 27 secondscondition every single bugs that had happened in the past so you are enforcing that with the new piece of code those bugs are still staying fixed instead
14:3714 minutes, 37 secondsof coming back So now that we know what a single test is, let's explore what are the different kinds of tests that are available to us.
Chapter 4: Unit, integration, end to end
14:4614 minutes, 46 secondsStarting with unit test. What do we call as unit test? A unit test is a test of one unit of your code in isolation.
14:5614 minutes, 56 secondsIt does not care about the surrounding code where it runs. Now the question is, what can we consider as a unit?
15:0315 minutes, 3 secondsIs it a function or is it a struct or is it just a package or it is a whole service? How do you know what can we consider as a unit?
15:1415 minutes, 14 secondsAnd the answer to that is there is no universal definition for that. There is no universal answer.
15:2015 minutes, 20 secondsIt is just something that you have to learn to recognize over time when you write more and more tests.
15:2715 minutes, 27 secondsSo if you take a function that does something, some kind of execution, and that function calls two or three other things.
15:3515 minutes, 35 secondsto do its job in that case you have two choices you can either while testing
15:4115 minutes, 41 secondsthis main function which calls other functions you can either let the function
15:4615 minutes, 46 secondscall the actual other functions or you can hand in mocks while running
15:5215 minutes, 52 secondsor testing this function And in both the cases, both of them can be considered
15:5815 minutes, 58 secondsas unit tests. So let's see what that looks like in the task board that we just saw. Here there is a same behavior and we are testing it in four different
16:0816 minutes, 8 secondsways. in the first one the we give the board a mock bus instead of the
16:1416 minutes, 14 secondsreal bus logic which is just a small object which records what it was asked
16:1916 minutes, 19 secondsto publish and that's it it does nothing else it does not actually perform
16:2516 minutes, 25 secondsany kind of bus logic we'll get to what are the different kinds of mocks or stand-ins that are available to us.
16:3216 minutes, 32 secondsThe second one here, it uses the real bus, the actual bus and the actual hub. So when we do a move in the board, this actually goes to a subscriber.
16:4316 minutes, 43 secondsThe third one, it starts an actual HTTP server on an actual port and it sends a real post request.
16:5016 minutes, 50 secondsAnd it also reads the actual response. Now, if you look at the numbers, all are 0, 0, 0.
16:5716 minutes, 57 secondsAnd if you look at the fourth one, we are running the same check, but this time against a real Postgres database, which takes 10 and a half seconds.
17:0617 minutes, 6 secondsAnd most of it is because the container, the Postgres container is booting up. so the the thing that i want to point out here is the most expensive
17:1617 minutes, 16 secondstime taking part of a test is not how much of logic that you are trying to cover because we just saw that one of the tests went through the actual entire
17:2617 minutes, 26 secondshttp stack and for that also we got zero but the one that
17:3217 minutes, 32 secondsactually cost us some latency was the postgres one why because it
17:3817 minutes, 38 secondsleft our existing process right that is the point to remember it's not how
17:4417 minutes, 44 secondsmuch you are covering in a unit test or a test it is about whether you are leaving your existing process and going into an external territory or not
17:5317 minutes, 53 secondsokay now let's cover two more integration test an integration test is a test
18:0018 minutesthat checks two or more parts that are working together And most
18:0518 minutes, 5 secondsof the cases, when we write an integration test, the first part is of course our application, our backend, our logic.
18:1418 minutes, 14 secondsBut the other part or parts, they are usually external, which means something that we did not write. Something like a database.
18:2418 minutes, 24 secondsAnd then an end-to-end test. That is a test that goes through the whole system.
18:3018 minutes, 30 secondsin the same way that an actual user will go an actual user of our platform
18:3618 minutes, 36 secondsall the activities an actual user will do this test will have all those properties what does that mean the integration test and the end-to-end test they both
18:4618 minutes, 46 secondssound similar but the difference is an end-to-end test will have to cover
18:5218 minutes, 52 secondsevery single path which means that what is the first thing that a user need to do to start using our platform which is authentication so the first part
19:0319 minutes, 3 secondsof your end-to-end test will have to include authentication And then it will take that token, that session, whatever it recorded for an actual user login.
19:1319 minutes, 13 secondsIt will use the same session then to test other parts.
19:1619 minutes, 16 secondsLet's say the user navigates to the dashboard page, then it calls this API, then it creates a task, all these things.
19:2319 minutes, 23 secondsSo it will try to map, it will try to follow a user through their journey into the platform. That is the end-to-end test.
19:2919 minutes, 29 secondsBut in integration testing, we will be using our internal logic.
19:3419 minutes, 34 secondsso that we don't actually have to do a login we can just create a task because the authentication middleware is something that we have enforced for our
19:4319 minutes, 43 secondsusers we can of course bypass it so integration testing does not have
19:4819 minutes, 48 secondsto respect every single path a user will take in our platform now if you have read anything about testing or you have read any articles then you must
Chapter 5: The test pyramid and test sizes
19:5819 minutes, 58 secondshave seen this famous test pyramid where the white base that is for the unit
20:0420 minutes, 4 secondstests then comes a few integration tests and then on the top a cap
20:1020 minutes, 10 secondsfor the end-to-end tests And what that picture actually means is, it is saying that the bottom ones, the base ones, which has a longer width, they are extremely cheap and they are extremely fast.
20:2320 minutes, 23 secondsThe ones on top, they keep getting more and more expensive and more and more slow. And when we say expensive, it does not always have to mean money.
20:3420 minutes, 34 secondsor paying a bill it can be expensive in the sense of spending your cpu resources spending your memory spending your time so this whole pyramid thing it is
20:4420 minutes, 44 secondsabout cost the higher you go on the pyramid the more expensive and
20:5020 minutes, 50 secondsslow your tests are And the pyramid has been a very good resource for
20:5620 minutes, 56 secondsa lot of years when people talk about tests and how much to test and which parts to test and a lot of arguments around testing itself.
21:0621 minutes, 6 secondsThere are a lot of resources you'll find on the pyramid concept. But instead of going the theoretical way of thinking about tests, I want to discuss a more practical way, something that I use.
21:1721 minutes, 17 secondsso instead of asking how much of the system a particular test covers you
21:2321 minutes, 23 secondsshould ask how much a test is allowed to touch in your system okay and
21:2921 minutes, 29 secondsi'll explain what that means a small test it runs in one process it does not touch your network it does not touch your database and you do not have
21:3821 minutes, 38 secondsto do any artificial sleeping and it also does not touch your file system a medium level test that may talk to a few things that is on the same
21:4921 minutes, 49 secondsmachine a database that is running in your local container or a redis instance that is in another container in your local only similarly everything is in
21:5921 minutes, 59 secondsthe same machine but it still cannot reach the internet it does not go outside the machine but a large test the final upper level test that can do anything
22:1022 minutes, 10 secondsokay That's a better mental model to think about tests, in my opinion.
22:1622 minutes, 16 secondsAnd the reason is, nobody can claim, nobody can check whether a test is actually a unit test or not.
22:2422 minutes, 24 secondsWhy? Because there is no universal definition of a unit test. And nobody agrees with anyone when it comes to discussions about testing.
22:3322 minutes, 33 secondsEveryone has their own opinions of what exactly is a unit test.
22:3822 minutes, 38 secondsBut the machine where you are doing the development and testing itself, that can check whether your test actually opened a socket or not.
22:4822 minutes, 48 secondsBecause of that, it becomes a rule which you can enforce instead of a vague argument or a vague opinion.
22:5422 minutes, 54 secondsThere is a famous highly discussed term that we use whenever we are talking about testing is a flaky test.
23:0223 minutes, 2 secondsWhat a flaky test means is sometimes the test passes, sometimes
23:0723 minutes, 7 secondsthe test fails. It is not deterministic and it depends on the environment that it is running. But if you think about tests in this model, in the model where we are thinking inside the machine, inside the process.
23:2123 minutes, 21 secondsor outside the machine then the whole flakiness of any test that can completely
23:2723 minutes, 27 secondseliminated why because if it is inside the machine then we can push the determinism
23:3423 minutes, 34 secondsof the test to its peak because it does not talk to the internet itself that's where most of the flakiness lies because there are
23:4423 minutes, 44 secondsexternal services that servers have their own clocks and all these complexities So the FOSS-3, unit test, integration test and end-to-end test, they answer
23:5423 minutes, 54 secondsthe question that how much of the system does this test actually touch? So this whole thing is about scope.
24:0224 minutes, 2 secondsThen we have different varieties of them to answer different other questions. For example, we have regression testing.
24:0924 minutes, 9 secondsThose are the tests that we use to catch the bugs, to catch the errors that have already happened and we don't want them to happen again.
24:2124 minutes, 21 secondsThey are specifically for catching a particular list of bugs. Then functional testing.
24:2824 minutes, 28 secondsThat is what I mentioned in the first of the video when I said test-driven development, where you write the specification of the application, specification
24:3724 minutes, 37 secondsof your feature first. and based on that specification which is the test itself then you write your application or your program and because of that
24:4724 minutes, 47 secondsafter you are done with your application or your feature or your logic you already have a ready-made test or ready-made verification layer which will
24:5624 minutes, 56 secondstell you whether you are done or not okay that's what we mean by functional testing then we have performance testing which mostly tests how fast your
25:0525 minutes, 5 secondsprogram is and not just the speed it also tests how much memory that you are consuming how much cpu that you are consuming and all those separate
25:1425 minutes, 14 secondsthings which is concerned about performance then there is security
25:2025 minutes, 20 secondstesting which is to expose whether your program tries to bypass
25:2525 minutes, 25 secondsany security layer like any secure container layer or your file systems or
25:3125 minutes, 31 secondsthe cookies or something which is related to privacy or security that's what you are trying to find with security testing whether your program is secure
25:4025 minutes, 40 secondsor not whether it respects privacy or not okay so those are a variation
25:4725 minutes, 47 secondsof different tests for different different scenarios but they are not a different
25:5225 minutes, 52 secondskind of test than a unit or integration or n20s they are just different variations
25:5825 minutes, 58 secondsso technically a regression test can be a unit test and similarly a security
26:0526 minutes, 5 secondstest which checks whether you are breaching any kind of privacy or not that can be an end-to-end test also Similarly, functional testing and integration
26:1426 minutes, 14 secondstesting. They sound or seem similar because functional testing is just a variation of integration testing.
26:2226 minutes, 22 secondsSo all these different kinds of testing that we have a list for, they are just all variations of these three different kinds of tests, unit, integration and end-to-end, which we have already scoped to our mental model.
26:3626 minutes, 36 secondsIt is about the scope. Either it is in process or in machine or it touches internet or not. That's pretty much all the terminologies that you need to know to move ahead.
26:4926 minutes, 49 secondsI just wanted to cover these terminologies because this is what most people still use in the industry and you need to know what those things mean.
26:5926 minutes, 59 secondsBut personally, I don't really think in terms of unit integration or end-to-end.
27:0427 minutes, 4 secondsIn my mental model, it is only about the things that the tests are touching, the things that they are interacting with.
27:1327 minutes, 13 secondsThe mental model is the scope. and that is how we are going to approach everything for the rest of the video
27:2227 minutes, 22 secondsnow we'll see why most people don't write tests in the first place look at
Chapter 6: Test doubles: dummy, stub, spy, mock, fake
27:2727 minutes, 27 secondsthe task board when somebody moves a task the handler asks the board to
27:3327 minutes, 33 secondsapply that change and then it publishes an event on the event bus so every
27:3927 minutes, 39 secondsother connected browser finds out about that particular task moving we covered this in the previous video in the real-time systems how events propagate
27:5027 minutes, 50 secondsfrom the client to the server through the event bus to all the other clients So in a real backend, that particular handler, it also has to write to the
27:5927 minutes, 59 secondsdatabase, Postgres. And then it might also have to call a payment provider to check their credits or something like that.
28:1028 minutes, 10 secondsAnd then it might also have to send an email, which is again an external service. So now the question is, how do you test the functionality of a particular
28:2028 minutes, 20 secondsworkflow when you have to interact with your database, interact with your payment provider and send an actual email to your users and
28:3128 minutes, 31 secondsall these external things that you need to do, all these external connections that you have to establish? How do you test that?
28:3928 minutes, 39 secondsAnd the answer to that is you give that particular function something which looks and acts like the external service would.
28:5128 minutes, 51 secondsAnd that mock, that stand in, that is what we call as a test double.
28:5728 minutes, 57 secondsand the name testable it comes from movies and films because they use
29:0329 minutes, 3 secondsstunt doubles in movies so that the the stuntman the stunt double they can
29:0929 minutes, 9 secondsperform risky action stunts in place of the actual actor but when we watch the movie For us, it looks like the actor is performing the stunts.
29:1929 minutes, 19 secondsNow the test double is a name of the category. There are five different types here for the test double.
29:2729 minutes, 27 secondsAnd they do different kinds of things, five different things.
29:3129 minutes, 31 secondsand pretty much all of us call all those five different things a mock because
29:3729 minutes, 37 secondsthat's the most intuitive word for everything related to test doubles the first one is called a dummy what is a dummy a dummy is a value
29:4829 minutes, 48 secondsthat you pass into a function Because the function's signature asks for it, but it is never actually used.
29:5729 minutes, 57 secondsFor example, let's say your constructor for your service in your backend, it needs a logger, which comes from your main file, from your main function
30:0830 minutes, 8 secondsor somewhere. but in this case while testing you do not really need logging we do not really care about logging so what you do you just hand a dummy
30:1830 minutes, 18 secondsfunction or a function which does nothing just returns or pins or something like that it does not really have all the logging related features And you just pass it in the constructor and you say that, okay, this is your logger.
30:3130 minutes, 31 secondsNow let's move on to the next thing. That is what we mean as a dummy. The second one is called a stub.
30:3730 minutes, 37 secondsWhat does a stub do? Stub basically gives you the same response. Does not matter how many times you ask and what you ask.
30:4430 minutes, 44 secondsFor example, let's say you asked for user ID 7 and it gives you back an object which has the user's details, which resembles whatever your database has stored, similar kinds of fields.
30:5830 minutes, 58 secondsAnd we use stubs so that if we have a dependency, then it passes instead of blocking on getting an actual user.
31:0731 minutes, 7 secondsThe stub basically means getting a pre-written answer every time. It does not matter how many times you ask and what we ask.
31:1431 minutes, 14 secondsThe third is called a spy, which is the same as a stub. It also answers the same thing every time.
31:2131 minutes, 21 secondsBut on top of that, it also records what all changes that you made to it.
31:2731 minutes, 27 secondsso let's say you ask for user id 7 it gives you user id 7 but if you say change the user's name from x to y then it will also record that you tried
31:3831 minutes, 38 secondsto change the name from x to y fourth is called a mock a mock usually has
31:4331 minutes, 43 secondssome conditions pre-written for it it has a few expectations set
31:4931 minutes, 49 secondsbeforehand for example if you have already configured beforehand for the
31:5431 minutes, 54 secondsmock that a particular save It should be called exactly once with this
32:0032 minutesargument and during the testing, if that does not happen, then it complains or it fails or it errors.
32:0832 minutes, 8 secondsThat's what we mean by mock. And the fifth one is a fake.
32:1132 minutes, 11 secondsA fake is basically an implementation which is not suited
32:1832 minutes, 18 secondsfor production. It only exists for testing and it matches the behavior.
32:2532 minutes, 25 secondsIt matches the inputs and outputs of the actual thing, the actual implementation.
32:3032 minutes, 30 secondsFor example, let's say you are trying to test your service and in particular, a method in the service which creates a user.
32:4132 minutes, 41 secondsSo in that place, if you are testing something which depends on this service method, what you do, you pass a fake for that service method, which instead
32:5032 minutes, 50 secondsof saving the user in your actual Postgres database, what it will do, it will create a map or a set or whatever data storage in memory.
33:0033 minutesin the program and it will save the user there so from the perspective of the function that is actually calling the fake the user still got saved it
33:1033 minutes, 10 secondscan still ask for the user back but that is not the actual database it was something else a test implementation a dummy implementation so let's take
33:2033 minutes, 20 secondsone test of the move handler and there are two ways to write the check at the end the first way is to ask the board what state it is right now which
33:2933 minutes, 29 secondsis like asking is the task already in the done column or
33:3633 minutes, 36 secondsdid the sequence number go up by one so that is called state verification The second way to do the check is ask the double, what exactly did it see?
33:4733 minutes, 47 secondsWas the published function called once with an event whose type is task.moved.
33:5333 minutes, 53 secondsThat is called interaction verification and also sometimes called as behavior verification. Now here, now if the code changes, but the behavior does not.
34:0434 minutes, 4 secondsFor example, if somebody decides that the handler should publish one combined event instead of two. From the outside, nothing really changed.
34:1334 minutes, 13 secondsEvery browser still sees the same board.
34:1534 minutes, 15 secondsIf we look at the state verification, that does not really notice this change because the state, the end state is still the same.
34:2334 minutes, 23 secondsBut here, the interaction test, the behavior verification, that fails. Why? Because the number of calls changed.
34:3134 minutes, 31 secondsInstead of two events, instead of two events published, now it is one. And that is why it starts failing.
34:4034 minutes, 40 secondsAnd this kind of thing has, and this also has a name, which is called a change detector test. So instead of testing the final state or the result, it checks
34:5134 minutes, 51 secondsthe actual behavior of the program, the step by step behavior, not the end state of what it achieved.
34:5934 minutes, 59 secondsAnd Google has a very interesting write up on this, which you can take a look. So this is the thumb rule for this section.
35:0735 minutes, 7 secondsOnly assert, only check what the system is right now, not how it went there or how it was achieved.
35:1735 minutes, 17 secondsOnly do interaction verification or change detection when that is absolutely necessary, which most of the times it is not.
35:2435 minutes, 24 secondssome of the use cases that you can have for an actual use for interaction testing is let's say you are sending emails to your users
35:3335 minutes, 33 secondsand you want to make sure that the email went exactly once so their interaction testing can be very useful but in most cases you should depend on the state instead of the behavior or interaction That is one mistake.
35:4735 minutes, 47 secondsThe second mistake is, let's say your service calls a payment provider.
35:5235 minutes, 52 secondsAnd for obvious reasons, you do not want to charge a real card when you're trying to test multiple times in a day.
36:0036 minutesSo what to do? You write a mock for their client.
36:0436 minutes, 4 secondsAnd you write it in a way that when charge method is called with these arguments, it returns a success object with these fields.
36:1336 minutes, 13 secondsSomething like data, success message, new balance. After that, your test passes and you deploy. But the whole thing fails in your production.
36:2336 minutes, 23 secondsWhy? Because everything that came out of the test was what you already wrote, what you had already configured.
36:3136 minutes, 31 secondsEverything, the structure of the success object, the field names, what happens
36:3736 minutes, 37 secondson a duplicate charge, which errors they return and in which format, all of them were configured by you.
36:4536 minutes, 45 secondsSo the rule to prevent that kind of mistake is do not mock what you do not own. So what you should do instead, two things.
36:5436 minutes, 54 secondsFirst, you wrap the whole third party in a small interface, in a small wrapper function or wrapper structure, whatever it is in your programming language,
37:0437 minutes, 4 secondswhich has your own applications, structures, your own success objects, failure object, error messages, everything of your own.
37:1237 minutes, 12 secondsand then you use that wrapper in your main workflow in your production and also during testing and now that you own the interface you are allowed to
37:2237 minutes, 22 secondstest it that is the first thing you should do second thing is since you cannot really test the whole charging workflow which you can test once manually
Chapter 7: Dependency injection and the functional core
37:3337 minutes, 33 secondsbut after that testing it every time is not feasible so what you do most of these payment providers they have their sandbox apis right so you write
37:4337 minutes, 43 secondsa few small tests and what are those tests for they are to test your interface
37:5037 minutes, 50 secondswhether the request structure the response structure the success structure the failure structure everything that you're faking that you're wrapping
37:5937 minutes, 59 secondswith your own interface that matches with the actual product or not the actual
38:0438 minutes, 4 secondsplatform or not and those tests can be very fast they do not deal with any kind of payment data or anything So that is something that is more practical and feasible. Now let's look at the handler.
38:1738 minutes, 17 secondsThe reason it was hard to test in the first place was that it reached out and it made its own dependencies out of thin air.
38:2638 minutes, 26 secondsIt created the database client itself. It created the Redis client itself, established the connection itself.
38:3338 minutes, 33 secondsSo when a function creates its own dependencies, it creates the thing that it depends on. As a result, you cannot really replace those external dependencies from outside, from your calling function.
38:4738 minutes, 47 secondsSo what you can do, instead of the function itself creating the dependencies, you pass those dependencies.
38:5438 minutes, 54 secondsAnd how do you pass it? Through parameters, through arguments. And that workflow...
39:0039 minutesthat technique is what we call as dependency injection and there are a lot of frameworks surrounding dependency injection but pretty much all of them
39:1039 minutes, 10 secondsdo the same thing but as your program grows as your backend grows becomes more and more complex you might need all these frameworks to to make the
39:2039 minutes, 20 secondsdependency injection workflow more developer friendly So this is the mental model that you should have. Always push all your decisions and your
39:3139 minutes, 31 secondscalculations, your business logic, all the core part of it into different different functions. All of them should be pure.
39:3939 minutes, 39 secondsPure in the sense they should take values and they should return values.
39:4439 minutes, 44 secondsThen keep all the talking to the outside world, to the external internet, external APIs and...
39:5139 minutes, 51 secondsproviders, databases, all these things into a very thin layer around them.
39:5639 minutes, 56 secondsThe middle part is what we call as a functional core and the layer around it is called the shell, the imperative shell.
40:0540 minutes, 5 secondsAnd once you structure it like this, the core part, the functional code in the middle, that is very easy to test. Why? Because it has nothing to mock.
40:1540 minutes, 15 secondsEverything is owned by us. So we can test every part of it.
40:2040 minutes, 20 secondsand the thin layer around it that is hard to test but now since it
40:2540 minutes, 25 secondsis a very thin logic layer there is very little to test in the first
40:3140 minutes, 31 secondsplace so in this structure it becomes very easy or you're more likely to write tests if you structure your program your applications this way okay
40:4140 minutes, 41 secondsnow that we have learned we can replace actual external dependencies with our own we need to decide we need to learn when and what
40:5240 minutes, 52 secondscan we actually replace with our own fakes with our own implementations instead of using the real one and when the replacing decision is right and when it
41:0341 minutes, 3 secondsis wrong the first one the most common one is database and the
Chapter 8: Testing the database with Testcontainers
41:0941 minutes, 9 secondsinstinct most people have here is since the database is slow what we will do we will wrap the postgres layer the database layer with something that
41:1941 minutes, 19 secondsexecutes all the operations inside memory using structs using maps or whatever
41:2541 minutes, 25 secondsdata structure And our tests will not have any external dependencies nor have any external latency because of the database layer.
41:3441 minutes, 34 secondsAnd all of them can be executed in a few seconds.
41:3841 minutes, 38 secondsSo in programming language like Node.js, people often do in-memory replacements for this. In Go, people write some fake repository layers for this.
41:5041 minutes, 50 secondsIf you do Java or something, then you have H2.
41:5441 minutes, 54 secondsBut there is a problem in that because when you replace the database with
42:0142 minutes, 1 secondsomething fake, something in memory, what you gain in return is speed, maintainability and utilization. But what are the trade-offs?
42:1042 minutes, 10 secondsWhat you give up in return is fidelity. Because let's think about it. What kind of bugs, what kind of issues that actually live in our data layer?
42:2042 minutes, 20 secondsThings like a wrong column name. or a missing index that makes the query slow or a unique constraint
42:2942 minutes, 29 secondsthat we forgot to check for or we forgot to add a transaction
42:3542 minutes, 35 secondsthat does not really do what it is expected to do something like a json operator that exists in postgres but it does not exist in our fake implementation
42:4542 minutes, 45 secondsor the vice versa situation And in every single one of those scenarios, the issues, the bugs actually live in the Postgres layer, in the database layer.
42:5542 minutes, 55 secondsThey do not live in your logic. And that is the exact layer that you replaced with your in-memory replacement. So what is the solution to this?
43:0543 minutes, 5 secondsThe answer is to use a real database for your tests. And you make it cheap.
43:1143 minutes, 11 secondsYou make it very developer friendly so that you don't have to reach out for in-memory replacements. And there are two techniques to do that.
43:2143 minutes, 21 secondsFirst one is a transaction per test. So what you do is at the start of the test, you open a transaction, you run
43:3043 minutes, 30 secondseverything inside it. And at the end, you roll back instead of doing the committing. And now the database is completely untouched.
43:3943 minutes, 39 secondsAnd when you start the next test, it starts as a clean slate. You never have to worry about corrupting the data.
43:4643 minutes, 46 secondsAnd this is also very fast. But the only requirement for this is the code that you are running. Instead of taking a database handle, it should be able to take a transaction handle.
43:5843 minutes, 58 secondsOtherwise, this is not going to work.
43:5943 minutes, 59 secondsBut this is something that we already discussed that in the dependency injection layer that your functions should be able to take the dependencies instead
44:0944 minutes, 9 secondsof creating them. Now the second one, the second way of testing with real database is using a template database.
44:1644 minutes, 16 secondsIf you are using something like Postgres, it lets you create a database as a copy of your existing database.
44:2444 minutes, 24 secondsSo you run all your migrations on the template and every test creates its own database. from the template in a few milliseconds which is extremely
44:3544 minutes, 35 secondsfast you will not really see the latency and because of this the tests can also run in parallel because they each have their own database and to actually
44:4544 minutes, 45 secondsuse a real postgres instance for your test there is a famous library called
44:5144 minutes, 51 secondstestcontainers and it has the language sdks in pretty much all the programming languages which makes it extremely easy to do all these operations using
45:0245 minutes, 2 secondspostgres database or any other database they have different different database support also what it does is it starts a real container from your test code
45:1045 minutes, 10 secondsand it gives you back the address the address of the container where you can reach the actual database let's see the demo of how what it actually
45:1945 minutes, 19 secondslooks like if you see the top of that output test containers it starts
45:2545 minutes, 25 secondsa actual postgres 18 version instance and then it waits until
45:3145 minutes, 31 secondsit accepts a connection and if you look at the two timestamps the container
45:3645 minutes, 36 secondsstarts at 58 seconds past the minute and it is ready at 5 seconds past
45:4245 minutes, 42 secondsthe next one so in total that is 7 seconds and it happens once for the whole
45:4845 minutes, 48 secondspackage not once per test now if you watch the nine tests
45:5445 minutes, 54 secondsunder it each one makes its own database by copying the template and then
45:5945 minutes, 59 secondsit runs extremely fast almost a few milliseconds so
46:0546 minutes, 5 secondsthe whole package the total time to test the whole package the container latency and all of it is just 10 and a half seconds Out of which, setting up the real database that costs you around 7 seconds for the whole setup.
46:1946 minutes, 19 secondsAnd then for the next 3 seconds, it runs all the tests which executes the actual testing logic. That is all about database.
Chapter 9: Network and time in tests
46:2746 minutes, 27 secondsNow let's talk about network. which is when your application or your code, it calls someone else's API.
46:3546 minutes, 35 secondsIt calls some external API. And as we learned in the past section, for this scenario, always wrap the
46:4346 minutes, 43 secondsexternal service or the external layer with your own interface, your own API, your own wrapper.
46:5146 minutes, 51 secondsAnd then in your test layer, you try to mock that or fake that.
46:5546 minutes, 55 secondsBut there is a second technique here, which is useful when you actually want to test the HTTP call.
47:0347 minutes, 3 secondsYou want to test your own client code. You also want to interact with your headers. You want to set them, you want to delete them, all those operations.
47:1147 minutes, 11 secondsYou want to be the one who calls.
47:1447 minutes, 14 secondsthe server through the http layer instead of just calling the functions from inside if you are using go it gives you this library called test but other
47:2347 minutes, 23 secondslanguages in node.js python they also have their own very famous maintained libraries for doing the same thing what it does it starts a actual http server
47:3447 minutes, 34 secondson an actual port in your test and then you point your client towards that so when the request happens it actually goes through tcp protocol like it
47:4547 minutes, 45 secondsdoes in production if you are using node.js there is a famous library called msw it intercepts at the network layer instead of you having to replace your
47:5547 minutes, 55 secondsclient and with this setup you can test your own handlers from the other
48:0048 minutesside now the third thing which is time and this one causes a lot of
48:0648 minutes, 6 secondsissues because let's see a scenario you call some function and something
48:1148 minutes, 11 secondshappens in the background and the test needs to wait for it because it is async so in that scenario what we do we write some kind of sleep function
48:2148 minutes, 21 secondswhich is available in every programming language and we sleep for let's say 100 milliseconds and then we try to check the result instead of checking
48:3048 minutes, 30 secondsinstantly so sometimes it passes on our laptops in our local development
48:3548 minutes, 35 secondsenvironments and it also passes during any kind of review Then when you push it to our CI, continuous integration environment, through GitHub action or something, there it fails.
48:4948 minutes, 49 secondsWhy? Because the thing that you're trying to fake, which is waiting a few seconds so that the background process can finish.
49:0049 minutesIn that machine, since there is a lot of load and the machine was busy, instead of taking 100 milliseconds, it took 110 milliseconds.
49:0949 minutes, 9 secondsSo here the issue was not because you were wrong in your logic. The problem is about the clock, is about the time.
49:1949 minutes, 19 secondsAnd of course, the obvious fix and a naive fix is just increasing the time. But that does not really fix it permanently.
49:2849 minutes, 28 secondsIf the server is busier in some other day, then you will again have to increase the time. And then your tests are again slower.
49:3649 minutes, 36 secondsSo that is not the right fix. There are two different solutions for this.
49:4149 minutes, 41 secondsThe first one is to stop waiting for a duration and instead wait
49:4749 minutes, 47 secondsfor a condition, which means instead of waiting an abstract amount of time, you wait for some kind of signal.
49:5449 minutes, 54 secondsSo if you are using Go, you wait for an event that comes from a channel. If you are using Node.js, then you wait for a particular callback.
50:0550 minutes, 5 secondsSo now you are not trying to guess the time, but you are waiting for the actual completion event. And the second solution is you pass the clock itself.
50:1550 minutes, 15 secondsA lot of languages, a lot of libraries offer this feature where you can pass an instance of a clock, which means instead of checking actual time, it will
50:2550 minutes, 25 secondsdepend on the past implementation of the clock of the time to check its logic. And then you have complete control over the times and the timeouts.
50:3450 minutes, 34 secondsOne last concept. before we move on to the next thing, is this whole idea that we discussed where a test which brings its own surrounding, its own
50:4550 minutes, 45 secondsenvironment with it and that does not depend on a database that somebody set up by hand or a service that has to be running.
50:5650 minutes, 56 secondsThis environment, this kind of testing is called as hermetic testing. Hermetic basically means sealed, freeze, sealed or frozen.
51:0651 minutes, 6 secondsEverything that a test needs, it starts and once it is done, it stops everything that it has started.
51:1451 minutes, 14 secondsAnd you need that property if you want to run your tests in any machine.
51:1951 minutes, 19 secondswhether it is your local or an SSH server or your GitHub Actions environment,
51:2551 minutes, 25 secondsanywhere. And this library that we saw, test containers, it is a way of being hermetic about a database.
51:3451 minutes, 34 secondsAnd the injected clock technique that we saw, that is being hermetic about time. So that is another technical terminology that you'll hear when talking
51:4451 minutes, 44 secondsabout testing. Okay, now that we can write a test that survives
51:4951 minutes, 49 secondsany kind of refactoring that your team might do, let's talk about a practice, which is, I have already mentioned, called test-driven development, also
Chapter 10: TDD: red, green, refactor
52:0052 minutesknown as TDD, which is a practice of writing the test, writing the specification before the code.
52:0952 minutes, 9 secondsitself it is a way of working it is a workflow instead of a kind of test
52:1552 minutes, 15 secondsbecause it does not really do any special kind of its own tests it still
52:2052 minutes, 20 secondshas the typical unit test integration test and e2e test it's just the workflow it's just the way of working The only difference is when you are writing
52:3052 minutes, 30 secondsthem. Typically, instead of writing after our programming logic, after our application or backend logic, you write them beforehand.
52:3852 minutes, 38 secondsSo the whole loop of test event development has three stages
52:4452 minutes, 44 secondsor three colors. Red is you write a test for something that does not exist yet and you run it and it should fail.
52:5552 minutes, 55 secondsThat is the first step. then is green you write the smallest amount of code
53:0153 minutes, 1 secondthat makes it pass and here you are expected or you are allowed to write
53:0653 minutes, 6 secondsbad code or a code that does not adhere to every single best practice but
53:1253 minutes, 12 secondsthe only purpose is it should pass the test And then in the last stage is refactor. Now that the test is passing, the test is green.
53:2253 minutes, 22 secondsYou do a little bit of cleanup, a little bit of restructuring. And after that, you run the test again.
53:2853 minutes, 28 secondsIf it is still passing, then you have your clean code with the functionality already tested. So here the first step, this phase is for the design.
53:4053 minutes, 40 secondsbecause if you are writing the test beforehand before you write your application logic it forces you to imagine your function to use your function before
53:5053 minutes, 50 secondsit exists so the way you would imagine it as its api how you
53:5553 minutes, 55 secondsare going to use it not how it is going to work and doing that you will find
54:0154 minutes, 1 secondout what it should look like from the outside from the calling function instead
54:0654 minutes, 6 secondsof what it should look like from implementation side and while doing so
54:1254 minutes, 12 secondsyou will realize it quickly if the test is becoming hard to write or if
54:1854 minutes, 18 secondsthe test seems ugly or awkward then you will realize that the interface the api that you are imagining your function will have there is a problem
54:2854 minutes, 28 secondswith it there is an issue with it So you find out instantly in a few seconds or a few minutes instead of realizing in the end and then you have to restructure the whole function, expose new parameters and all.
54:4054 minutes, 40 secondsSo that is one advantage of writing the test beforehand, which you do in the first stage of test event development.
54:4754 minutes, 47 secondsthen the second step which is for the proof because if you imagine it the other way around let's say you write some code and then as per the code's
54:5654 minutes, 56 secondsworkings you write a test and since you wrote the code yourself you already know the logic and the thing that you're testing the logic that you're testing
55:0655 minutes, 6 secondsis most probably going to pass on your first attempt why you're the one who wrote the application you do not really learn anything there is no way to
55:1555 minutes, 15 secondsfind out whether the test actually passed because the code is right or it passed because it does not really check what it is supposed to check.
55:2555 minutes, 25 secondsSo first making it red and then turning it green has a learning experience which comes with test-driven development which does not come when you write the application code first.
55:3855 minutes, 38 secondsKent Beck, he has a whole list of these properties that he expects from a test and this is one of them.
55:4555 minutes, 45 secondsThe third step, that is something that most people skip in test driven
55:5155 minutes, 51 secondsdevelopment, which is once your test is green, you are expected to and you must come back to the code and you have to refactor it.
56:0056 minutesBecause the reason you are allowed to write bad code or not care about best practices in second step.
56:0656 minutes, 6 secondsso that you can come back to it in step three you cannot skip this part okay
56:1256 minutes, 12 secondsnow let's see what actually test event development looks like we have a requirement which is a task cannot go straight from to do to done it
56:2356 minutes, 23 secondshas to go through doing first or in progress first Otherwise, there is no point in keeping this whole status of doing.
56:3156 minutes, 31 secondsAnd we have no code to enforce this yet. So let's first start with the test. Take a task that is sitting or that is in to do.
56:4156 minutes, 41 secondsWe move it to done and then we expect an error. We run it and it fails.
56:4756 minutes, 47 secondsWhy does it fail? Because it was expecting an error, but instead it got nil. Why? Because the move was successful.
56:5456 minutes, 54 secondsWe have not really added that condition yet. that is our phase one which is red now let's do the second phase which is
57:0357 minutes, 3 secondsthe smallest amount of change that makes the test pass for that we add one if statement inside the move and then we run it again this time it is green
57:1357 minutes, 13 secondsokay step one and step two is done now comes step three because the if statement
57:1957 minutes, 19 secondsthat is a business rule and it is sitting in the middle of a method that also locks a mutex it increases a sequence number and it also trims a history
57:2957 minutes, 29 secondsbuffer so what we do we take it out into a function called can
57:3457 minutes, 34 secondsmove and that function takes a column that it is currently in and the column it is going to nothing else that's it and then we run the whole package again It is still green. We changed the code.
57:4957 minutes, 49 secondsWe improved the code by refactoring it after step two. And the test is still passing. That is what completes the whole test-driven development loop.
57:5857 minutes, 58 secondsThere is a lot of discourse. There is a lot of argument in the ecosystem regarding test-driven development.
58:0458 minutes, 4 secondsIn 2023, the author of test-driven development, Kent Beck, he wrote this short article about what the loop actually means.
58:1558 minutes, 15 secondsbecause of all these arguments one more resource which changes how you think about test driven development is this talk by Ian Cooper which is
58:2558 minutes, 25 secondscalled TDD where did it all go wrong and his argument here is that people
58:3158 minutes, 31 secondstook the word unit which you already mentioned unit test to mean a class
58:3858 minutes, 38 secondsand because of that they wrote one test class per production class And they mocked every other thing, every other external integration.
58:4858 minutes, 48 secondsAnd because of that, every single refactor used to break hundreds of tests. And that caused a lot of people to give up on test event development.
58:5858 minutes, 58 secondsso his claim here was that the unit that is not about the class the unit
59:0459 minutes, 4 secondsis the behavior because the thing that you test against is the public
59:0959 minutes, 9 secondsinterface of a module and if you do that you can if you want rearrange the whole class rearrange the whole module without changing the interface and
59:2059 minutes, 20 secondsthe tests will remain the same they will still pass and if you remember the first part of this video where we mentioned that always try to test the state
59:3059 minutes, 30 secondsof the system instead of the behavior of the system and this is what he means because testing the class it means you are trying to test the behavior of
59:3859 minutes, 38 secondsthe module the implementation of the module instead of the state that it produced in 2014 dhh the author of the ruby on rails
59:4759 minutes, 47 secondsframework is also very famous these days for the linux framework He
59:5359 minutes, 53 secondswrote this very controversial or very famous article called TDD is dead,
1:00:001 hourlong live testing. And his argument here was that he is against
1:00:051 hour, 5 secondsthis test first culture and against this whole idea of designing your systems
1:00:111 hour, 11 secondswith mockability in mind and you should directly go for actual testing and all these things. which led to a lot of discussions between him, Kent Beck,
1:00:221 hour, 22 secondswho wrote Test Event Development, and Martin Fowler, who is very famous for system designs and all this stuff.
1:00:281 hour, 28 secondsSo if you are curious about the whole ecosystem surrounding Test Event Development, then you can read up on those pieces. What do we do here?
1:00:371 hour, 37 secondsWhat is our opinion on test-driven development now?
1:00:411 hour, 41 secondsIn my opinion, from the way I work, test-driven development is
1:00:471 hour, 47 secondsa very good tool when you know what the answer is, what it should look like, but you have not yet figured out how it should work.
1:00:581 hour, 58 secondsor how to build it for example let's say you are working on a parser where
1:01:041 hour, 1 minute, 4 secondsit is very easy to figure out what we want in return let's say you are building
1:01:101 hour, 1 minute, 10 secondsa json parser you pass it a string and you expect a json object right very
1:01:151 hour, 1 minute, 15 secondseasy to figure out the inputs and outputs so in that scenario you can go with test event development because the figuring out your expectation is
1:01:251 hour, 1 minute, 25 secondsthe easiest part compared to the actual implementation similarly a pricing
1:01:311 hour, 1 minute, 31 secondsrule in your business logic or a state machine all these things here test driven development really works and it keeps you focused on what you actually
1:01:411 hour, 1 minute, 41 secondswant out of your logic but in some scenarios it is a wrong tool
1:01:471 hour, 1 minute, 47 secondswhen you do not know what the answer is going to look like yet you are still figuring out you are still exploring the ecosystem the whole space And you are trying multiple approaches to reach a best approach.
1:02:031 hour, 2 minutes, 3 secondsAnd you are going to depend on what is it that feels right before you decide what to stick with.
1:02:111 hour, 2 minutes, 11 secondsIn those scenarios, which in my opinion is the case in a lot of situations when you are building features for your backend.
1:02:191 hour, 2 minutes, 19 secondsBecause... you have to think about a lot of trade-offs, a lot of approaches, a lot of system design. So test-driven development does not really work in a lot of situations.
1:02:291 hour, 2 minutes, 29 secondsIt has its own uses, but not a lot. Let's talk about one more concept called as flaky tests. What is a flaky test that I've already mentioned?
Chapter 11: Flaky tests and their causes
1:02:391 hour, 2 minutes, 39 secondsFlaky test is a test that passes and fails on the same code.
1:02:451 hour, 2 minutes, 45 secondswhich is very unreliable or unexpected without you changing anything, any code. But every time you run it, you get a very different answer.
1:02:561 hour, 2 minutes, 56 secondsAnd a flaky test is more harmful for you as compared to you not having the test in the first place.
1:03:051 hour, 3 minutes, 5 secondsWhy? Because if a test is missing, if you do not have a test for it, you know that there is a hole, there is something missing here.
1:03:131 hour, 3 minutes, 13 secondsBut if you have a flaky test, that changes how you and your team works. Because let's say you deploy your code and it fails.
1:03:241 hour, 3 minutes, 24 secondsThe test fails in your CI, continuous integration. So one of your teammates or you say that, OK, that test is a little flaky. Just run it again.
1:03:331 hour, 3 minutes, 33 secondsIt should pass. Then, as expected, it passes and everyone moves on, which builds this behavior. And because of that, when someday an actual test.
1:03:461 hour, 3 minutes, 46 secondsfails which is not flaky but an actual failure in your system and the first thing someone does is they just run it again instead of instantly going for
1:03:561 hour, 3 minutes, 56 secondsthe fix so where exactly does this flakiness property come from there is
1:04:011 hour, 4 minutes, 1 seconda study from 2014 by this person called luo and his
1:04:071 hour, 4 minutes, 7 secondscolleagues what they did was they took 201 real fixes for flaky tests from different open source projects and they try to sort them by cause.
1:04:201 hour, 4 minutes, 20 secondsAnd on the top there are three causes. Async await. Async await is a test that starts something and then it waits for it the wrong way.
1:04:301 hour, 4 minutes, 30 secondsThen concurrency, which means two things inside the test who are trying to race each other. And then there is test order dependency.
1:04:401 hour, 4 minutes, 40 secondswhere a test only passes because another test somewhere it ran
1:04:451 hour, 4 minutes, 45 secondsfirst and that left a state behind those three reasons
1:04:521 hour, 4 minutes, 52 secondsare the causes for majority of flaky tests and interestingly we have already
1:04:581 hour, 4 minutes, 58 secondsdealt with the first two the async of it is the sleep problem that we saw
1:05:041 hour, 5 minutes, 4 secondsand what was the fix for that which was instead of trying to fake a sleep you wait for a signal you wait for a condition not the time itself then
1:05:151 hour, 5 minutes, 15 secondsfor concurrency we have things like sync test if you are using go and
1:05:211 hour, 5 minutes, 21 secondsother libraries and frameworks have their own primitives for synchronous testing but the third one is new so let's discuss that what is test order
1:05:311 hour, 5 minutes, 31 secondsdependency It means that test B only passes when it runs after test A. But if it is tried to run alone, standalone, then it will fail.
1:05:431 hour, 5 minutes, 43 secondsWhy? Usually because test A created some kind of database row or it set some kind of global value or it created a file that test B depends on.
1:05:541 hour, 5 minutes, 54 secondsAll of these scenarios. It can be anything. Why is it bad? Because if your test suite depends on a particular order, every time your test suite runs in the same order, it always passes.
1:06:071 hour, 6 minutes, 7 secondsBut the moment someone adds a new test in the middle, or they turn on parallelism
1:06:131 hour, 6 minutes, 13 secondsto make the test faster then it starts failing what can you do about it you have three options first you can delete it which is fine because the test
1:06:241 hour, 6 minutes, 24 secondswas not really helping in a lot of ways and it was creating more issues for
1:06:301 hour, 6 minutes, 30 secondsthe future and deleting tests is a practice that pays more often than you might realize or second option is you can quarantine it which means that
1:06:401 hour, 6 minutes, 40 secondsmoving it out of the blocking suite into a separate one which still
1:06:461 hour, 6 minutes, 46 secondsruns in the same way but this time you add the owner's name the developer's name on it and a date with the reason of why this is the way
1:06:561 hour, 6 minutes, 56 secondsso that you can catch it you can document that this has to be a flaky test for this reason Or you can add a retry, which is not a good practice in tests.
1:07:091 hour, 7 minutes, 9 secondsSo in my opinion, the best solution is to quarantine it with a name and a date and a reason so that the next time some issue happens, the test starts
1:07:191 hour, 7 minutes, 19 secondsfailing. We know that who wrote that, why they wrote it, and we can just communicate with them to find the right solution.
1:07:281 hour, 7 minutes, 28 secondsOkay, now that we have a test suite, how do we measure it?
1:07:321 hour, 7 minutes, 32 secondsWhat are the metrics that we look for to find whether the test suite is good enough or not? The first number pretty much all of us reach out for is code coverage. What does it mean?
Chapter 12: Code coverage, what it can and cannot say
1:07:451 hour, 7 minutes, 45 secondsCode coverage is basically the percentage of your code that was executed while your tests were running.
1:07:521 hour, 7 minutes, 52 secondsSo when you ask for the code coverage from your testing tool, the
1:07:581 hour, 7 minutes, 58 secondscompiler or the tool it rewrites your code before building so what it
1:08:041 hour, 8 minutes, 4 secondsdoes is it breaks each function into basic blocks with no branches in them and it inserts a counter at the top of each block then it runs your tests
1:08:151 hour, 8 minutes, 15 secondsand in the end it reads the counters So if a block has zero count, it means that that function never ran.
1:08:231 hour, 8 minutes, 23 secondsThe problem with coverage as a only metric is it only records whether the function ran or not.
1:08:331 hour, 8 minutes, 33 secondsIt does not record anything about whether the function actually did some work or it actually checked something.
1:08:411 hour, 8 minutes, 41 secondsSo a test that calls every single function in your program in your application and it does not really assert anything it does not really check anything
1:08:511 hour, 8 minutes, 51 secondsthat will anyway give you 100 coverage and the second thing to know is coverage
1:08:561 hour, 8 minutes, 56 secondsis not just one number the most common ones are line coverage which checks
1:09:021 hour, 9 minutes, 2 secondswhether a particular line ran or not there is branch coverage which checks
1:09:081 hour, 9 minutes, 8 secondswhether each direction of each decision or each condition was
1:09:141 hour, 9 minutes, 14 secondstaken or not and depending on on what you are checking they give different answers for the same code if you take a function with one if statement and
1:09:241 hour, 9 minutes, 24 secondsno else if a test goes through with the condition true it will be able to execute every single line of that function so the line coverage will say
1:09:331 hour, 9 minutes, 33 seconds100 percent But if the condition is false, then that direction will never be taken. So the branch coverage will tell you 50.
1:09:431 hour, 9 minutes, 43 secondsSo what does the coverage percentage actually mean about the quality of your tests? And the number everyone agrees on is 80%.
1:09:541 hour, 9 minutes, 54 secondsIn 2014, two people called Laura and Reed Holmes, they published a study at the International Conference on Software Engineering.
1:10:041 hour, 10 minutes, 4 secondsWhat they did was they took large real world Java programs and they generated thousands of test suites of different, different sizes.
1:10:131 hour, 10 minutes, 13 secondsThen they measured each suite's coverage and they checked how many actual faults each one actually caught.
1:10:211 hour, 10 minutes, 21 secondsAnd they use this phrase called controlling for suite size.
1:10:251 hour, 10 minutes, 25 secondsIf you just try to correlate coverage against the number of bugs found, then you will get a very strong relationship.
1:10:341 hour, 10 minutes, 34 secondsBut that is mostly because the bigger test suites they cover more of the code and they will be able to find more.
1:10:431 hour, 10 minutes, 43 secondsSo what they did was they held the size as fixed and then
1:10:491 hour, 10 minutes, 49 secondsthey checked whether the higher coverage suite of two suites of the same size found more bugs or not.
1:10:561 hour, 10 minutes, 56 secondsAnd the conclusion here was there is a low to moderate correlation
1:11:021 hour, 11 minutes, 2 secondsbetween coverage and effectiveness once the size is controlled and the strength of it depends between various systems.
1:11:131 hour, 11 minutes, 13 secondsSo if you are using a fixed coverage value as a quality target for your test suite, then that is not going to give you an effective test suite.
1:11:241 hour, 11 minutes, 24 secondsSo what should we do? Should we not respect coverage at all? Three things that we can take from that article.
1:11:311 hour, 11 minutes, 31 secondsFirst is the numbers that they published. 60% acceptable, 75 commendable and 90 exemplary.
1:11:411 hour, 11 minutes, 41 secondsAnd as per the article, there is no ideal number that applies to every single product. second thing is what is not covered by your test is more
1:11:521 hour, 11 minutes, 52 secondsmeaningful than what is covered which means that the report that you will get from your coverage the true value of that report is in the red lines
1:12:021 hour, 12 minutes, 2 secondsnot the percentage there and the third one was the warning that the article
1:12:081 hour, 12 minutes, 8 secondsgave us which is If you make coverage, having 100% coverage as
1:12:131 hour, 12 minutes, 13 secondsmandatory, what most engineers people will do is they will write very low value tests just to hit the coverage number and they will stop improving since they have already reached the coverage number.
Chapter 13: Mutation testing with Stryker
1:12:271 hour, 12 minutes, 27 secondsThe article also gives us a direction. to something more useful which is mutation testing what is mutation testing
1:12:351 hour, 12 minutes, 35 secondsmutation testing is a way of testing your tests so what it does is the
1:12:411 hour, 12 minutes, 41 secondstool the mutation testing tool it tries to damage your code on purpose and it checks whether the tests that you have written they notice the damage
1:12:501 hour, 12 minutes, 50 secondsor not and the share of your damage your tests your test suite
1:12:561 hour, 12 minutes, 56 secondsis able to catch that is the score so the tool takes your source code your application code And it makes a couple of small changes everywhere on purpose.
1:13:081 hour, 13 minutes, 8 secondsFor example, if in a condition you have written greater than, then they will make that into greater than or equal.
1:13:181 hour, 13 minutes, 18 secondsOr they will change a plus sign to a minus sign. Or they will replace a return value with zero.
1:13:241 hour, 13 minutes, 24 secondsEach of those damage versions is what we call as a mutant. then it will run your test suite against each one of those mutants.
1:13:331 hour, 13 minutes, 33 secondsIf a test fails, then the mutant is killed. And which is good because your tests were able to notice the damage.
1:13:431 hour, 13 minutes, 43 secondsBut if the test still passes, then that mutant is survived.
1:13:491 hour, 13 minutes, 49 secondsThat mutant is kept. Which means that you have a testing code that is not really doing the checking that it is expected to do.
1:13:581 hour, 13 minutes, 58 secondsAnd in the end, the score that you will get is the percentage of the mutants your tests were able to kill.
1:14:071 hour, 14 minutes, 7 secondsSo this is a module. It takes a list and returns one page for it. And this is the test someone wrote for it.
1:14:161 hour, 14 minutes, 16 secondsIf you read the assertions, they are like it returns something. It returns an array. It should not throw.
1:14:231 hour, 14 minutes, 23 secondsThe length should be greater than zero.
1:14:261 hour, 14 minutes, 26 secondsand now if you look at the coverage here which is a hundred percent of the lines because every line of that function runs during the tests so if
1:14:351 hour, 14 minutes, 35 secondswe go by just coverage then this job is finished we are done with
1:14:411 hour, 14 minutes, 41 secondsour testing now if we run this program which is called striker for
1:14:471 hour, 14 minutes, 47 secondsmutation testing on the same code what it does it makes 19 small changes to the source one at a time And it runs the whole test suite against each
1:14:581 hour, 14 minutes, 58 secondsone of those mutants. And what we get as a score is 52.63%.
1:15:051 hour, 15 minutes, 5 secondsWhich means that 9 out of those 19, they were able to survive. Our tests did not catch those damages.
1:15:151 hour, 15 minutes, 15 secondsSo if you look at the second survivor, the second mutant that was able to survive, in the loop it was i less than or equal to offset plus
1:15:251 hour, 15 minutes, 25 secondslimit. What striker did, it changed it to i less than offset plus limit. So now it changes how many items the function returns.
1:15:361 hour, 15 minutes, 36 secondsBut even after that, every test still was able to pass. So that is the whole value of mutation testing to test our tests.
Chapter 14: Cyclomatic and cognitive complexity
1:15:461 hour, 15 minutes, 46 secondsLet's move on from measuring our test to measuring our code to code
1:15:521 hour, 15 minutes, 52 secondsquality. the first metric that we look at here is called cyclomatic complexity
1:15:591 hour, 15 minutes, 59 secondsand that is a very complex sounding word which just means that cyclomatic complexity which means that it is a count of the number of independent paths
1:16:091 hour, 16 minutes, 9 secondsthrough a piece of code And this technique comes from a paper written by someone called Thomas in 1976.
1:16:191 hour, 16 minutes, 19 secondsAnd interestingly, this is a technique to get the count. You can actually do the computing by hand.
1:16:261 hour, 16 minutes, 26 secondsWhat you do is you draw the function as a graph and every straight run of statements is a node. and every jump between them is an edge so the formula
1:16:361 hour, 16 minutes, 36 secondsis edges minus nodes plus two and there is a shortcut to that which is the answer is always one plus the number of decision points one for the function
1:16:471 hour, 16 minutes, 47 secondsitself Plus 1 for every if condition, every loop, every case and every and or or in a condition.
1:16:571 hour, 16 minutes, 57 secondsSo if a function has no branches in it, then the count is 1. If it has a if condition, then the count is 2.
1:17:061 hour, 17 minutes, 6 secondsNow the opinion of most people here is the complexity number. for most functions should be 10.
1:17:141 hour, 17 minutes, 14 secondsAnd this is what the author himself wrote in the original paper about that number. As per him, this is reasonable, but not magical.
1:17:221 hour, 17 minutes, 22 secondsAnd he found this one case where the limit seemed unreasonable,
1:17:281 hour, 17 minutes, 28 secondswhich is a function that is a big switch statement over many
1:17:341 hour, 17 minutes, 34 secondsindependent cases. So if you have a 20 case switch statement, then the complexity will become 21, right?
1:17:431 hour, 17 minutes, 43 secondsAs per the formula, which is still very easy to read, but it fails the general advice, which is the count should be under 10.
1:17:521 hour, 17 minutes, 52 secondsNow our second metric, because the first metric and the general advice about that metric, which is it should be under 10.
1:18:011 hour, 18 minutes, 1 secondclearly failed under our switch statement which was very easy to read which was very good code but it still failed the formula that's why we have a second
1:18:101 hour, 18 minutes, 10 secondsmetric which is cognitive complexity now this metric is not very mechanical
1:18:171 hour, 18 minutes, 17 secondsit is not a counter it is there to measure how hard the code is
1:18:221 hour, 18 minutes, 22 secondsto understand as compared to how many paths it is taking And this technique was invented by Sonar Source.
1:18:301 hour, 18 minutes, 30 secondsSo if we look from the perspective of this technique, cognitive complexity, it does not really add anything for the switch statement itself.
1:18:401 hour, 18 minutes, 40 secondsBecause if you look at a flat switch statement, it is very easy to read. It does not have any cognitive load.
1:18:461 hour, 18 minutes, 46 secondsBut every time you add any kind of nesting in there, then it grows because
1:18:521 hour, 18 minutes, 52 secondsif you see an if statement inside a loop, which is again inside an if statement,
1:18:581 hour, 18 minutes, 58 secondsthat becomes very hard to read and that whole situation, that whole path becomes very hard to hold in your head as compared to three different if
1:19:081 hour, 19 minutes, 8 secondsstatements in a row. So if you look at both the techniques, a long flat
1:19:141 hour, 19 minutes, 14 secondsswitch statement, it scores very high on cyclomatic complexity, but it scores very low on cognitive complexity.
1:19:231 hour, 19 minutes, 23 secondsSimilarly, if we look at nesting, three levels of nesting, it scores a moderate level on cyclomatic complexity, but it scores very high on cognitive complexity.
1:19:351 hour, 19 minutes, 35 secondsSo here we have a package and we have two tools.
1:19:381 hour, 19 minutes, 38 secondsIf we go by cyclomatic complexity, the one that counts paths, the hubs run method, it scores eight and it comes in the third position behind the two
1:19:481 hour, 19 minutes, 48 secondsstream handlers. But if you go by cognitive complexity, which increases as
1:19:541 hour, 19 minutes, 54 secondsyou increase the amount of nesting, the same method will
1:20:001 hour, 20 minutesscore 19. And now it moves to the top of the list, same as the
1:20:051 hour, 20 minutes, 5 secondsWebSocket handler. But instead of only going by the numbers that
1:20:111 hour, 20 minutes, 11 secondsthese tools are giving us, if you look at the code itself, there are eight ways you can enter that function.
1:20:191 hour, 20 minutes, 19 secondsAnd that itself is very hard to read because how deeply it is nested.
1:20:241 hour, 20 minutes, 24 secondsAll in all, what we get from this discussion about the code complexity using these two different tools is do not trust either tool blindly.
1:20:351 hour, 20 minutes, 35 secondsDo not take the number as a hard rule. Instead, look at what exactly those numbers are pointing you towards.
1:20:441 hour, 20 minutes, 44 secondsAnd then as a team, take a decision on what is the right thing to do. So take those tools as a flagging tool instead of the base of your decision.
Chapter 15: Linters, formatters and type checkers
1:20:551 hour, 20 minutes, 55 secondsOkay, now that we have talked about tests, we have talked about code complexity.
1:20:591 hour, 20 minutes, 59 secondsLet's look at a few tools that allow us to find problems for us without even running anything.
1:21:081 hour, 21 minutes, 8 secondsAnd these tools are probably the ones you have already heard a lot of. First one is a linter. What is a linter?
1:21:151 hour, 21 minutes, 15 secondsA linter is a tool that goes through your source code your application code
1:21:211 hour, 21 minutes, 21 secondsand every time it finds a particular pattern that it thinks is a wrong pattern
1:21:271 hour, 21 minutes, 27 secondsthen it will complain you it will show you some kind of error and to be clear here it does not really check syntax that is the job of the compiler of your
1:21:371 hour, 21 minutes, 37 secondslanguage runtime and it also does not check the correctness of your logic
1:21:431 hour, 21 minutes, 43 secondsthe correctness of your program Which there is no universal or reliable way to know without an actual output or actual expectation.
1:21:521 hour, 21 minutes, 52 secondsIt only checks for patterns. For example, if you have a comparison, you are doing some kind of if condition.
1:21:591 hour, 21 minutes, 59 secondsBut the condition that you are checking, the variable that is inside the condition, that is always true. Which is assigned somewhere upstream. Then it will show you the error.
1:22:081 hour, 22 minutes, 8 secondsThe linter will show you an error that this condition is always true.
1:22:121 hour, 22 minutes, 12 secondsOr if you got an error from some kind of function call, but you did not check that error, then it will warn you that you should check that error properly.
1:22:231 hour, 22 minutes, 23 secondsThat's what a linter means. It checks for patterns. Then we have a formatter, which is the most universally
1:22:311 hour, 22 minutes, 31 secondsknown tool. It takes your source code and it writes it in a standard layout, typically which is decided by your whole team.
1:22:391 hour, 22 minutes, 39 secondsand that's it it does not really change your program in any way the whole job is just to make it more readable make it less complex looking then
1:22:501 hour, 22 minutes, 50 secondswe have type checkers if you are using languages like go typescript rust
1:22:561 hour, 22 minutes, 56 secondsthey all have their own type checkers typically integrated into your editor something like vs code which warn you when you are using the types wrong
1:23:071 hour, 23 minutes, 7 secondsif you are using a variable and you are doing some kind of arithmetic operations on that but that variable somewhere upstream is declared as string then
1:23:171 hour, 23 minutes, 17 secondsit will show you the error that you are trying to do arithmetic operations on top of a string so that is the job of a type checker there is one more
1:23:251 hour, 23 minutes, 25 secondsthing which is called static analysis which is like a more advanced version of a linter. So static analysis means checking code without running it.
1:23:361 hour, 23 minutes, 36 secondsAnd the way they work is they start at one point and they try to follow the same value through your program and pick for a few conditions.
1:23:481 hour, 23 minutes, 48 secondsThat is pretty much everything you can cover on a basic level about testing and code quality.
1:23:551 hour, 23 minutes, 55 secondsCode quality is a very subjective matter.
1:23:581 hour, 23 minutes, 58 secondsThat is why I could not find any objective metrics, objective tools for
1:24:041 hour, 24 minutes, 4 secondsthat. So if you are in any ecosystem, like if you are in a TypeScript ecosystem,
1:24:101 hour, 24 minutes, 10 secondsthen ESLint rules, which is a linter, they help you to some extent to
1:24:161 hour, 24 minutes, 16 secondsimprove your code quality. Similarly, if you are using Go, then it also has
1:24:211 hour, 24 minutes, 21 secondsits own lint. But other than that, there is no particular tool or deterministic way to decide whether a code is of high quality or not.

Sync to video time
```
