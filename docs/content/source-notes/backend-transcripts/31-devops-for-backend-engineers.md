# Video 31 (source 30) — DevOps for backend engineers

- Creator: Sriniously.
- Playlist entry/source label: 31 / 30 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 1:48:26 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `da0e8be5-21e9-42df-8d3b-05830b52c381`), including 18 chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Owner-supplied topic summary

- What DevOps Is, And How It Is Measured
- From A Commit To An Artefact: Git, CI, GitHub Actions, Secrets
- What A Container Is: Namespaces, Cgroups, Layers, Registries
- Running It: Systemd, TLS, Kamal, Kubernetes
- Shipping A Change Safely: Rolling, Blue-Green, Canary, GitOps
- Infrastructure As Code: Terraform, State, Drift
- Keeping It Up: SLOs, On-Call, Incidents, Postmortems
- Trusting What You Ship: The Supply Chain, The xz Backdoor

## Owner-supplied resource list

Truncated URLs are retained as supplied text; their missing portions have not been reconstructed. These resources have not been verified during transcript intake.

- DORA, Accelerate State of DevOps Report 2024: `https://dora.dev/research/2024/dora-r...`
- Vincent Driessen, A successful Git branching model: `https://nvie.com/posts/a-successful-g...`
- Liz Rice, containers from scratch: `https://github.com/lizrice/containers...`
- runc: https://github.com/opencontainers/runc
- dive: https://github.com/wagoodman/dive
- Trivy: https://trivy.dev/
- Caddy: https://caddyserver.com/
- Kamal: https://kamal-deploy.org/
- Kubernetes: https://kubernetes.io/docs/
- k9s: https://k9scli.io/
- Argo CD: https://argo-cd.readthedocs.io/
- Terraform: `https://developer.hashicorp.com/terra...`
- Grafana: https://grafana.com/
- Cloudflare, 18 November 2025 outage: `https://blog.cloudflare.com/18-novemb...`
- Andres Freund, backdoor in upstream xz/liblzma: `https://www.openwall.com/lists/oss-se...`

## Owner-supplied timestamp index

Times and labels below are supplied metadata, not independently checked against the video. No individual video URL was supplied.

- 0:00 What DevOps is, and why it exists
- 6:39 How it is measured: the four DORA numbers
- 11:13 Git branching: trunk, git-flow, releases
- 15:50 Continuous integration: the pipeline, GitHub Actions
- 21:45 Secrets, and how the pipeline talks to the cloud
- 26:26 What a container is
- 29:59 Namespaces, cgroups, a container from scratch
- 38:18 Images, layers, and the Dockerfile
- 46:31 Registries, runtimes, the OCI, and scanning the image
- 53:59 Running it on one machine: systemd, TLS, Kamal
- 1:00:59 Kubernetes: the cluster, pods, the control loop
- 1:09:26 Manifests, rollouts, and the ladder of hosting
- 1:16:26 Shipping a change safely: rolling, blue-green, canary
- 1:21:40 GitOps and Argo CD
- 1:25:18 Infrastructure as code: Terraform, state, drift
- 1:33:01 Keeping it up: SLOs, on-call, incidents, postmortems
- 1:45:39 Trusting what you ship: the supply chain and xz
- 1:47:22 The whole picture, end to end

## Other supplied description text

Join the Discord community: / discord

#backend #nodejs #golang #softwareengineering

## Supplied transcript

```text
Chapter 1: What DevOps is, and why it exists
0:000 secondsEverything that we have learned and built in this playlist, requests coming in, our handlers running, the database answering, every single thing that we have seen so
0:099 secondsfar, all of those run in our machine, in a single machine that is in our local, serving over localhost.
0:1616 secondsIt is not reachable by our users. And that is what we are going to solve in this video.
0:2222 secondsHow does the code, the backend that we built that is running in our local, how does that become accessible over internet so that other people can use the service?
0:3333 secondsAnd how does it keep running? How does it stay alive while we are pushing changes every day, making changes
0:4040 secondsto our code? The whole journey of that, starting from our commit to a running service over the internet, that is what people call as, DevOps.
0:5050 secondsOf course, DevOps has a lot of technical areas surrounding it, which we will discuss in this video. But that is the whole idea. That is the whole outcome that we are after.
0:5858 secondsAnd going by the traditional definition of DevOps, it is basically two words that people have merged. The first part is development, second part is operations.
1:071 minute, 7 secondsand we'll understand what that means. We'll see what exactly a build is, how a container works, how it works with
1:141 minute, 14 secondsthe system calls that is generated by our operating system, and how we can run a
1:201 minute, 20 secondsgroup or a fleet of machines on the internet to handle our traffic load of thousands and millions of users.
1:271 minute, 27 secondsWe'll also see how every time we make changes to our code, it reaches our live server without any kind of human involvement, without our serving going down even for a few seconds.
1:371 minute, 37 secondsWe'll see how to define our infrastructure in code using files which will eventually become our live infrastructure.
1:451 minute, 45 secondsTraditionally speaking, the way it has always worked is there used to be two teams, at least when we are talking about big companies, not startups where there are only two, three employees.
1:561 minute, 56 secondsIn midsize companies or big companies, there are usually two teams.
2:002 minutesThere is one team who write the code, the backend engineers, frontend engineers, the testing team, whatever. Every single person who writes the code, they fall under this team.
2:082 minutes, 8 secondsThen another team who take care of the infrastructure. They, set up the servers so that the code can be deployed there.
2:162 minutes, 16 secondsThey monitor the server for any kind of downtime or any kind of issues or any kind of alerts. Okay? Two different teams, two different kinds of responsibilities.
2:262 minutes, 26 secondsThe first team, their performance or their work is measured by how fast they can build features, how fast they can push features to production.
2:352 minutes, 35 secondsThe second team, their performance, their work is measured by how rarely the production servers go down.
2:412 minutes, 41 secondsSo by the very nature of the infrastructure team, since their work is to make production as stable as possible, as error-free as possible, they want as few deployments as possible.
2:542 minutes, 54 secondsWhy? Because every time you deploy your code, there is a chance that you are interfering with the infrastructure and you are adding more entropy.
3:033 minutes, 3 secondsOkay? So there is a conflict of interest there.
3:053 minutes, 5 secondsThe infrastructure people, they want as few deployments as possible, while the development people, the people who write code, they want as many deployments as
3:143 minutes, 14 secondspossible or as much code as possible because that is their work, pushing more and more features to production.
3:193 minutes, 19 secondsSo if you have worked in a place like this, I have worked, and lot of people will also relate with it, So there is always this friction, and in this whole
3:303 minutes, 30 secondsscenario, when some bug happens in your production, something breaks in your production, the developers usually say that, it is not our code, it is the infrastructure, it is the machines who is causing the problem.
3:403 minutes, 40 secondsAnd the infrastructure people will say that it is not the machines, it is your code that is causing the problem.
3:453 minutes, 45 secondsSo because of all these complicated scenarios, all these conflicts of interest, the release cycle, the deployment cycle used to get delayed a
3:533 minutes, 53 secondslot, maybe once a week or once in two weeks, because if production release is happening, then everyone has to be in the same page, otherwise it is not going to
4:024 minutes, 2 secondswork. And then people started looking for solutions, and eventually more and more people started doing all the solutions at scale, and they kept documenting it, and eventually it became the whole DevOps movement.
4:164 minutes, 16 secondsAnd this whole DevOps movement is just a collection of ideas to streamline the process of development, and deployment.
4:244 minutes, 24 secondsSo couple of things that got improved, starting from the tool side with things like automating the whole infrastructure with code instead of creating and configuring the server from scratch every time by hand, by a person manually.
4:374 minutes, 37 secondsputting all the code in a shared version control system, something like Git and GitHub. And along with the code, you also put the configuration of your infrastructure at the same place.
4:474 minutes, 47 secondsSimilarly, there should be one step, one command to build your whole application, and one more step, one more command to deploy your whole application, instead of
4:574 minutes, 57 secondsthis being a multi-step procedure every time you want to do a deployment.
5:025 minutes, 2 secondsSimilarly, people came up with the concept of feature flags, so that without deploying your whole application, you can enable and disable features from a
5:115 minutes, 11 secondscentralized place, something like database or your edge cache, whatever you are using for feature flags. And then, instead of only the infrastructure team being the
5:215 minutes, 21 secondspeople who were responsible for any kind of observability data, like logs
5:275 minutes, 27 secondsor alerts or any kind of metrics that we see, like how much CPU our servers are consuming, how much memory our servers are consuming, what are the logs, all these
5:365 minutes, 36 secondsthings, they should be shared so that the development team can also keep a look at that. They can understand how their code is working and functioning in the
5:455 minutes, 45 secondsproduction. So in all these things, one pattern that will notice is the thing that actually solved this problem over time was making the process of deployment as small, cheap, and boring as possible.
5:585 minutes, 58 secondsWhat do we mean by small and cheap? Basically, having single command or, some kind of button or some kind of single
6:066 minutes, 6 secondsprocess, like merging code into a particular branch or clicking on a run action button. Anything which only takes a few seconds to start the whole deployment
6:166 minutes, 16 secondsinstead of it being a two-hour, three-hour things, checking all the places, configuring the server, preparing things.
6:236 minutes, 23 secondsInstead of all that, just one button, just one action. That is the small and cheap part.
6:276 minutes, 27 secondsWhy? Because if your deployment procedure is small and cheap and, boring, basically, Then people will not hesitate to do it multiple times a day.
6:376 minutes, 37 secondsIt is not going to be a big deal.
Chapter 2: How it is measured: the four DORA numbers
6:396 minutes, 39 secondsAnd whenever we are talking about DevOps in general, there are some metrics to actually measure your DevOps practices.
6:476 minutes, 47 secondsSo there is this team called DORA, and they have surveyed tens of thousands of teams over decades, and they have published a few numbers.
6:556 minutes, 55 secondsBasically, four numbers. Two numbers are about speed. First, the change lead time.
7:007 minutesThis is the time which takes from commit starting from your local to go live in
7:067 minutes, 6 secondsproduction. For example, let's say your commit, you made a change and merged that commit to your main branch or whatever branch that goes to production at nine
7:157 minutes, 15 secondso'clock, and your users see the effect of that commit in live code in production at eleven o'clock. Then the total lead time of that we will say is two hours.
7:267 minutes, 26 secondsThat is the first measure of speed. The second measure of speed is deployment frequency, which is what it sounds like. How often do you actually deploy your code to production?
7:357 minutes, 35 secondsThen two more measures about stability. Number one is change failure rate.
7:407 minutes, 40 secondsThis shows how much percentage of your deploys actually cause failure in production.
7:477 minutes, 47 secondsLet's say this month you did 100 deployments, and from that there are, like, four deployments which actually caused issues.
7:547 minutes, 54 secondsThen we will say that the change failure rate is 4%.
7:577 minutes, 57 secondsAnd the last one, the second stability measure is failed deployment recovery, which says how long did it take for you to recover when the failure happens?
8:068 minutes, 6 secondsSo based on these numbers, in 2024, they tried to measure a couple of groups. The top group there, the properties that they have is they deploy on demand.
8:168 minutes, 16 secondsThey can get a commit to production in under a day, and they fail on about 5% of the deploys, and their recovery time is under an hour, 60 minutes.
8:268 minutes, 26 secondsAround 20% of the team from all over the world, of course, they fall under this category, the top category. Similarly, what is the bottom group?
8:348 minutes, 34 secondsThe worst kind of group, you can say. Their properties are they deploy once every one to six months.
8:398 minutes, 39 secondsThey fail on around 40% of their deploys, and it takes them a week to recover from that. And the interesting pattern here is, if you remember in the first part of the
8:498 minutes, 49 secondsvideo where the infrastructure team used to hesitate to push more and more code
8:558 minutes, 55 secondsinto the production, because the more code you push, the more entropy it causes, and there are more chances of bugs happening, issues happening in your production.
9:039 minutes, 3 secondsBut interestingly here, the group which did more deployments were also the group who were more stable. Their servers were more stable.
9:129 minutes, 12 secondsSo the takeaway here, which is something a lot of people have misconception is, speed and stability, they're not a trade-off.
9:209 minutes, 20 secondsYou do not have to let go of one if you are going after another. you can have both speed and stability if you're following the right practices.
9:289 minutes, 28 secondsAnd that sounds very counterintuitive at first, so let's understand why is that the case, why having more speed also gives you more stability.
9:379 minutes, 37 secondsIf you think about a deployment, what does it contain? Let's say a team deploys once a month.
9:439 minutes, 43 secondsThat deployment will have a whole month of changes from, let's say, 10 or 10 to
9:499 minutes, 49 seconds20 people, and it will have maybe around 200 commits in total from all these people. So when an issue happens in production, which it will happen, no software is completely foolproof.
10:0010 minuteshow do you know which commit exactly caused that issue?
10:0310 minutes, 3 secondsSo in order to find which exact change is causing particular issue, it will take a long time. It can take almost day to exactly pinpoint it.
10:1210 minutes, 12 secondsAnd then comes the fix, which is going to be another big deployment as compared to a team which deploys every single commit.
10:2010 minutes, 20 secondsSo every single deployment will contain one change from one person who wrote that code maybe an hour or a day ago.
10:2910 minutes, 29 secondsSo when something breaks, it is very easy to pinpoint which exact change caused this issue. And the person who made that change, the change is also in their minds. That is also another factor.
10:4110 minutes, 41 secondsWhen you deploy after one month, you most probably have forgotten all the things that you have implemented in that feature or all the things, that you have made in that change, or all the changes that you have made for a particular requirement.
10:5510 minutes, 55 secondsSo if deployments happen frequently and something breaks, the thoughts are still fresh in your mind. If you are the engineer whose change broke, then you can write the fix faster.
11:0511 minutes, 5 secondsSo the takeaway and the thumb rule here is make deployments as frequent as possible and make them as small as possible.
Chapter 3: Git branching: trunk, git-flow, releases
11:1311 minutes, 13 secondsOkay, now that we know what exactly the thing we are optimizing for, let's start at the ground level, starting from the process where particular change leaves your laptop. What is the first step that happens there?
11:2711 minutes, 27 secondsWe already know what is the outcome that we are after. Now we start at the bottom level to reach that outcome step by step.
11:3411 minutes, 34 secondsThe first practice that you'll hear when we are talking at this layer is continuous integration. What is continuous integration?
11:4111 minutes, 41 secondsIt means every developer merges their work into one shared branch at least
11:4711 minutes, 47 secondsonce a day, and every merge is then checked or tested by an automated
11:5311 minutes, 53 secondsbuild that runs all the tests for the whole complete back end or the whole complete application or the server.
11:5911 minutes, 59 secondsSo when people say CI, they usually refer to the server that runs the tests whenever we push. But technically speaking, CI is just a practice.
12:0912 minutes, 9 secondsThe server is just the tool which enforces that practice.
12:1312 minutes, 13 secondsSo it can check whether the particular merge operation is passing all the tests, but it cannot make people do the merge, right?
12:2112 minutes, 21 secondsIt cannot enforce the practice. And why do we say that, the merge should happen at least once a day?
12:2712 minutes, 27 secondsLet's say two engineers are there, and both of them are working on a feature branch, and they're working for the last three weeks.
12:3412 minutes, 34 secondsSo after three weeks, when they finally merge their changes, and when they want to do that into the shared branch, the main branch development branch, whatever, their
12:4412 minutes, 44 secondstwo branches in the last three weeks have drifted so far that it is going to take hours before they can resolve all the merge conflicts without causing any kind
12:5312 minutes, 53 secondsof issues, the purpose of every single change that they have made in their branches, as compared to this continuous integration practice that we just
13:0213 minutes, 2 secondsmentioned, where each engineer has to merge their changes into the shared branch every single day. When we follow that practice, whenever you want to merge your
13:1113 minutes, 11 secondschanges, you are only trying to evaluate your changes against what already exists on the shared mainline branch.
13:1913 minutes, 19 secondsThe drift is very little because it's only a day of changes, and let's say 10 engineers have pushed few changes into the shared branch, that is still fine.
13:2813 minutes, 28 secondsIt is one day of work and everyone remembers their changes.
13:3213 minutes, 32 secondsSo the merge conflicts, even if some conflict happens, it's going to take you a few minutes to resolve all of that without causing any issues.
13:3913 minutes, 39 secondsSo that is the motivation of having this continuous integration practice.
13:4413 minutes, 44 secondsBut that brings another question, another very debatable question that we have in this ecosystem, in DevOps ecosystem, which branching model we should follow in the
13:5313 minutes, 53 secondsfirst place. the most famous pattern that, a lot of teams follow is there is a develop branch, there are release branches, there are hotfix branches, and there is a master, which is usually called main.
14:0514 minutes, 5 secondsAnd whatever changes go to master or the main, they are the final changes, the finished releases. This is a very, popular pattern.
14:1314 minutes, 13 secondsPeople still use it. It's still a very dominant pattern. And its own author, the person who came up with this model, after 10 years of
14:2114 minutes, 21 secondspublishing it, wrote that for web applications that ship continuously, use something simpler. Why?
14:2614 minutes, 26 secondsBecause this model of having release branches, develop branch, main branch, hotfix branches, this was built for the kinds of software that release or ship
14:3614 minutes, 36 secondsversions to customers who install it, which means, desktop apps or mobile apps, all these models, where You still need to support version two while you are working on version three, right?
14:4714 minutes, 47 secondsThat model was not meant for web apps, where we have front ends which is running in browser or backends which are single servers.
14:5614 minutes, 56 secondsa backend server just has one version in production, which is the latest one. There are no multi versions happening here.
15:0215 minutes, 2 secondsAnd, so the model that is more efficient, more modern, is what we call as trunk-based development, where we have one branch, one master branch or one main
15:1315 minutes, 13 secondsbranch. Then we have temporary feature branches that should be valid for, let's say, a day or two while you're working on that feature.
15:2015 minutes, 20 secondsAnd after that branch is merged to main or master, that small feature branch gets deleted. And whatever deployment that we do, whatever release that we do from main.
15:3015 minutes, 30 secondsand if you say, what if we have a feature which takes, let's say, two weeks or three weeks to build, what do we do about that?
15:3715 minutes, 37 secondsIn that case, you have your feature flag system.
15:4115 minutes, 41 secondsYou merge that change within a day or two into main, deploy that, but keep all that behind a feature flag so that the users cannot access it, but it is still on
Chapter 4: Continuous integration: the pipeline, GitHub Actions
15:5015 minutes, 50 secondsproduction. Okay, now coming to what exactly is a build that gets frequently mentioned whenever we are talking about deployments.
15:5615 minutes, 56 secondsA build is basically the step that takes your source code and it converts that, it transforms that into something that can run, that can be
16:0716 minutes, 7 secondsexecuted. It compiles the code, it downloads all the dependencies, and packages all that into what we call as an artifact or a binary or an executable.
16:1716 minutes, 17 secondsAnd one important property about a build process is something that we already discussed in the 12 factor video.
16:2316 minutes, 23 secondsBut to recap it a bit, an ideal build should not depend on what happens to be installed in that machine.
16:3016 minutes, 30 secondsIt should declare its own compiler version, it should declare its own dependency versions, the exact versions.
16:3716 minutes, 37 secondsSo the same source code with the same build configuration should always give us a service which is byte identical every time.
16:4516 minutes, 45 secondsDoes not matter how many time you do the build or you deploy the build.
16:4916 minutes, 49 secondsIf you remember the 12 factor video, the lock file that we mentioned, that is the input list that makes this reproducible, stable build possible.
16:5816 minutes, 58 secondsFor example, if we take a Go backend service, what is a build?
17:0317 minutes, 3 secondsWhenever you execute the command Go build with a pinned Go version, an exact Go version, and with a go.sum file, which is checked into your GitHub, it is not gitignored. It is part of that build.
17:1517 minutes, 15 secondsSo the go.sum will give the build the exact package dependencies.
17:2017 minutes, 20 secondsThe pinned Go version, it will give the exact version of the Go compiler, the Go
17:2617 minutes, 26 secondsruntime that you want to use, and then it'll produce a binary or an executable with that configuration.
17:3317 minutes, 33 secondsSimilarly, if you have a Node service, a Node.js service, we usually run npm ci with the lock file, the package lock file that we have in our GitHub.
17:4317 minutes, 43 secondsCombined with that, It will always give the same build to us. And usually in this final build, in this final artifact or the executable, we
17:5017 minutes, 50 secondsusually stamp the commit of our main branch, the current commit, the latest commit from which we are producing this build, so that from a running process,
18:0118 minutes, 1 secondfrom a running server, we can find out whether it has the latest commit of our code or not. Now, so we talked about what is a build, and we also talked about CI,
18:1118 minutes, 11 secondsthe continuous integrations, where we merge at least once a day, where all the tests are run. Now, if you combine both the steps, the build and the tests, there you have a deployment pipeline.
18:2018 minutes, 20 secondsA deployment pipeline is basically a sequence of stages that your source code passes through step by step.
18:2818 minutes, 28 secondsAnd finally, in the last step, your code goes live to production so that users can access it. And the way we arrange those stages is, the first stages are usually very fast, very simple, and very cheap.
18:4118 minutes, 41 secondsAnd the more you go forward in those stages, the more expensive, the more time-taking they are. For example, the first stage is usually very fast.
18:5018 minutes, 50 secondsYou compile the code, you run the unit tests. Usually takes a few minutes.
18:5418 minutes, 54 secondsAnd if it fails in that stage, we immediately stop the pipeline, and the developer who started the build or the developer who wrote the code, they immediately get informed that this did not work.
19:0519 minutes, 5 secondsSo they can immediately start fixing that.
19:0719 minutes, 7 secondsa bit slower, where we run the integration test, which includes, running actual databases or deploying that code into a staging environment, maybe manually doing some verifications and all that stuff.
19:1919 minutes, 19 secondsAnd finally comes the last stage, which is pushing to production.
19:2319 minutes, 23 secondsnow let's take look at one of the most famous tools that a lot of companies, a lot of teams use for this pipeline that we talked about, build and deployment pipeline, which is GitHub Actions.
19:3319 minutes, 33 secondsThere are five words here. A workflow is just a YAML file Which gets committed inside the repository, and it is usually inside .github/workflows folder.
19:4519 minutes, 45 secondsAnd this decides when exactly to run the deployment and what exactly to run. All of that goes inside the YAML configuration.
19:5319 minutes, 53 secondsAn event basically the event that triggers it.
19:5619 minutes, 56 secondsIt can be a push event or it can be a pull request event, it can be a schedule, or it can be a manual click.
20:0420 minutes, 4 secondsA job is a set of steps that run on one machine.
20:0920 minutes, 9 secondsWe say one machine because jobs can also run in parallel, and they can also wait for each other based on your configuration.
20:1620 minutes, 16 secondsAnd a runner is that machine that I just mentioned.
20:2020 minutes, 20 secondsA fresh virtual machine given to you by GitHub that gets started for your particular build, and after your build is successful or failed, the machine is killed, or at least you lose access to that machine.
20:3320 minutes, 33 secondsWhether it actually gets killed or not, that is the GitHub infrastructure side.
20:3720 minutes, 37 secondsor if you want, you can also host this runner yourself in your own infrastructure. Using the configuration that GitHub provides you can configure that part also. And lastly, what is a step?
20:4720 minutes, 47 secondsIt is a command or some kind of action inside a job.
20:5120 minutes, 51 secondsAnd this runner that we talked about, you have to go with the assumption that it'll be fresh every time. So every time you run the pipeline, everything has to be installed from scratch, or you have to restore it from a step.
21:0421 minutes, 4 secondsThat is exactly why every single workflow, it starts with a checkout. And this is a workflow that is running because I just pushed something. There are three jobs.
21:1221 minutes, 12 secondsThe test job, it starts first on a fresh Linux runner.
21:1621 minutes, 16 secondsIt checks out the code, it sets up Go environment, the Go runtime, and it runs the tests. The build job, It waits for the test job until it is finished, either
21:2521 minutes, 25 secondsfailed or successful, and then it builds the binary and uploads it as an artifact, as an output. Then there is the image job, which waits for both the previous jobs.
21:3521 minutes, 35 secondsWe'll come back to that in a bit. and in the bottom here, you can see the artifact, the binary that got produced. You can see its size and its digest, whatever information is available.
Chapter 5: Secrets, and how the pipeline talks to the cloud
21:4521 minutes, 45 secondsOkay. Now, at some point in this pipeline, in this whole list of jobs, the code, the artifact, the binary, it has to touch our cloud infrastructure because that is where it is going to run at the end of the day.
21:5721 minutes, 57 secondsAnd what do we mean by it has to touch the cloud?
21:5921 minutes, 59 secondsBasically, we have to build a Docker image, and we have to deploy it in a machine or in a cluster. And for that, we'll come back to the details of the cloud part.
22:0722 minutes, 7 secondsBut for interacting with the cloud infrastructure, you need some kind of credentials because the pipeline is running in GitHub's infrastructure, and
22:1622 minutes, 16 secondsyour cloud infrastructure is a completely different place, completely different company. So in order to access your cloud infrastructure, you need some kind of credentials, some kind of keys.
22:2522 minutes, 25 secondsFor that, for a long time, what people used to do, GitHub provides you or any version control system, they provide you what we call as repository secret.
22:3322 minutes, 33 secondsSo for a particular repository, you can save a couple of secrets, credentials, API keys, whatever you have for that repository.
22:4122 minutes, 41 secondsAnd in these action files, you can refer to them. and those secrets, they will never get printed anywhere. They are secure in that sense.
22:4922 minutes, 49 secondsBut the issue is every single job, every single GitHub action that you have, that can access that secret.
22:5522 minutes, 55 secondsand if it gets leaked somehow, anyone can access your infrastructure from anywhere until it gets rotated, the key gets changed.
23:0223 minutes, 2 secondsSo to prevent that, we have a better mechanism for our pipelines, a better mechanism where our pipeline can interact with our cloud infrastructure in a more secure way, in better way.
23:1423 minutes, 14 secondsThat is called OIDC or OpenID Connect.
23:1623 minutes, 16 secondsSo how it works is when a job starts running, GitHub's server's identity provider, it issues a short-lived token, a temporary token, a signed JSON
23:2723 minutes, 27 secondsdocument which says that this token belongs to a job in this repository on this branch in this particular workflow.
23:3523 minutes, 35 secondsThen on the cloud infrastructure side, where you have already configured your cloud infrastructure, let's say AWS, you're using AWS.
23:4323 minutes, 43 secondsThere you've already configured so that AWS trusts tokens signed by GitHub only
23:4923 minutes, 49 secondswhen the claims made by GitHub in that JSON document mention this repository and for main branch. So after that, when your GitHub action runs, it gives the token,
24:0024 minutesAWS checks the signature and basically the repository and the branch, and then it gives GitHub back a set of credentials, and those credentials expire right after the job ends. So they are only valid for that job.
24:1324 minutes, 13 secondsThey are not usable anywhere else, which is much better than storing a permanent cloud credential inside your repo secret One last thing before we stop talking about pipeline is the version that we keep mentioning.
24:2624 minutes, 26 secondsWhenever we, talk about versions from the context of a library, it exists for our users and the convention that we usually follow is semantic versioning, where we have, major.minor.patch.
24:3924 minutes, 39 secondsThat is the format that we release versions.
24:4224 minutes, 42 secondsIf you have just a bug fix which fixes a particular issue without changing any kind of behavior, then we call that a patch.
24:4924 minutes, 49 secondsOr if you are adding some small feature, some new things which does not break any
24:5524 minutes, 55 secondsexisting patterns or any existing behaviors or any existing interfaces, then that release we call as a minor.
25:0225 minutes, 2 secondsBut if you are changing something which is going to break behaviors of your users, for that, we release as a major version.
25:0925 minutes, 9 secondsThat is the context of versioning whenever we are talking about libraries.
25:1425 minutes, 14 secondsBut in this context where we are deploying our service for ourselves, it's not for our users. Users are definitely going to use the service, but the version part, that is not for the users.
25:2525 minutes, 25 secondsOur users are just HTTP clients who do not really care about the current version of the server, at least not the deployment version. I'm not talking about routing version.
25:3425 minutes, 34 secondsSo the versioning is for us. So in this case, we don't really do semantic versioning. We don't do major, minor, patch.
25:4025 minutes, 40 secondsWhat we do is for stamping our deployment with a version, we add the commit
25:4625 minutes, 46 secondshash of the latest commit of our main branch for that deployment, and sometimes also a build ID. So this artifact that we talked about which gets produced after the
25:5525 minutes, 55 secondsbuild, this usually contains the commit hash, the commit from where we started the deployment. Similarly, if we build a Docker image, a container image from this artifact, then that also gets tagged with this commit hash.
26:0826 minutes, 8 secondsAnd lastly, for our running process, once our back end is running through some API endpoint, through some information or health endpoint, we also expose that
26:1726 minutes, 17 secondscommit hash, that version, so that after service deployment, we can check whether the latest version of our code is running in production or not.
Chapter 6: What a container is
26:2626 minutes, 26 secondsNow we have an artifact and a pipeline. but the question is: What exactly do we ship? What do we ship to our users?
26:3326 minutes, 33 secondsLet's say the artifact that we produced after the build is a Go binary, which is what gets produced after you run Go build, and the binary runs fine on my laptop in my local. Then what I do, I copy that to the server, but there it fails.
26:4926 minutes, 49 secondsWhy? Because the server maybe has an older version of a system library, or it has a different certificate store, or it has no time zone database.
26:5826 minutes, 58 secondsSimilarly, let's say the artifact is a Node.js service.
27:0027 minutesThe server has Node.js version 18, but during development, I wrote it against Node.js version 22. Because of that, the code worked fine in my local, but I was using some feature of Node.js 22, which is not available in Node.js 18.
27:1427 minutes, 14 secondsThat's why it did not work in production. So to fix this problem, to get around this issue of having a different
27:2327 minutes, 23 secondsenvironment in our local and a different environment in production, and all the issues that happen because of this difference, the solution that people came up with is we not just ship our code, we also ship our environment.
27:3627 minutes, 36 secondsOf course, not the whole operating system, but all the parts that our running process is going to need. What are those?
27:4227 minutes, 42 secondsThe runtime, the libraries, the files, and the exact versions, and we package all of them into some kind of unit, and that unit finally is going to have the same
27:5327 minutes, 53 secondsbehavior. It does not matter whether it is my laptop or it is a server that is running in a data center or a rented VM machine, some kind of VPS.
28:0228 minutes, 2 secondsSo that unit where we package everything, all the environment, everything that our running process needs to run properly, that environment is what we call as a
28:1028 minutes, 10 secondscontainer, a process that contains its own file system, and it only
28:1628 minutes, 16 secondssees a small part of the whole physical machine, the part that it depends on, the part that it needs. And a misconception that a lot of developers have when they
28:2628 minutes, 26 secondsstart learning about all these concepts is the difference between a virtual machine and a container. So some people start thinking that a container is just a small virtual machine. That is not the case.
28:3728 minutes, 37 secondsA virtual machine is basically an environment that is created by a software by partitioning your hardware.
28:4328 minutes, 43 secondsyou have your virtual disks, and you also have your own operating system kernel, the operating system core, which is part of that virtual machine.
28:5128 minutes, 51 secondsSo if you have one physical machine, one host that we call, and you have two virtual machines running inside that host, then those two will have their own
29:0129 minutes, 1 secondkernels, own operating system cores, and it is the responsibility of the host and the virtualization software to keep them separate, that is why the virtual machine concept, it gives a very strong isolation.
29:1329 minutes, 13 secondsTwo different virtual machines are completely isolated from each other, from all kinds of security issues.
29:1929 minutes, 19 secondsBut the trade-off here is they're also very heavy since they come with their own full operating system They need, multiple GBs of RAM and their boot time is longer.
29:2929 minutes, 29 secondsThey need their own disk space. So they're very heavy. They have their own use cases, but they are also very heavy.
29:3529 minutes, 35 secondsBut as compared to that, when we are talking about a container, that is also some kind of isolation mechanism, but it does not have its own kernel.
29:4429 minutes, 44 secondsIt does not come with its own operating system core. That is what we mean by kernel.
29:4829 minutes, 48 secondsI keep saying operating system core so that if you're not familiar with a kernel, you don't get confused. You can consider it in a very oversimplified manner.
29:5629 minutes, 56 secondsKernel is basically the core of your operating system.
Chapter 7: Namespaces, cgroups, a container from scratch
29:5929 minutes, 59 secondsSo a container is just an ordinary process like any other process, which is running on a host on a physical machine, and it is started by the physical machine's kernel, the actual operating system's kernel on top of which you are running.
30:1230 minutes, 12 secondsSo if you run PS, which is the command to check all the process of a host of a operating system, if you're in Linux, then you can also find the container's process in that same list. So where is the isolation layer here?
30:2530 minutes, 25 secondsThe thing that makes a particular process container is the special treatment it is given by the kernel, the host's kernel.
30:3330 minutes, 33 secondsWhat kind of special treatment? It basically gives the container process its own view of the machine. Like an illusion you can consider.
30:4030 minutes, 40 secondsIt'll be assigned its own process numbers. It'll be given its own hostname.
30:4630 minutes, 46 secondsIt'll have its own file system root, its own network interfaces, and it'll also be given some kind of limit on how much memory and CPU it can consume and all
30:5630 minutes, 56 secondsthese things. Everything that, gives an illusion of a virtual machine or an operating system to a process.
31:0231 minutes, 2 secondsSo to achieve this view, this isolation layer, there are a few features that kernels have. Primarily Linux kernels have, Unix kernels have.
31:1031 minutes, 10 secondsThose are namespaces, control groups, and a layered file system. These three features of Linux kernels, they make it possible to build containers.
31:1931 minutes, 19 secondsFirst, namespace. What is a namespace? It's a feature of our kernel, and this feature, it can wrap a global resource of
31:2731 minutes, 27 secondsthe physical machine so that a group of process, they can see their own copy of that. Okay. For example, our own operating system without talking about containers and anything, they have various functionalities.
31:4031 minutes, 40 secondsThey have processes, and each process has a PID associated with it, and you can check all the processes with PS, right?
31:4731 minutes, 47 secondsSimilarly, they also have, hostnames. They also have mount points. They also have their own networking features.
31:5431 minutes, 54 secondsSo all these things that are available to our operating system.
31:5831 minutes, 58 secondsNow, if we want to give the same features to our containers so that they are isolated from our operating system's own features, that is where this namespace feature comes from. So for each of these features, we have different namespaces.
32:1232 minutes, 12 secondsSo using this namespace called PID, you can put a process in a new PID namespace.
32:1832 minutes, 18 secondsAnd once you do that process is going to see only its own processes, starting with the running process itself as PID number one, and then whatever process it starts
32:2832 minutes, 28 secondsinside that. And anything that is outside of that namespace, it cannot see or access. Similarly, if we talk about hostnames, using the UTS namespace, we can give a container process its own hostname.
32:4132 minutes, 41 secondsOr using the mount namespace, we can give the container its own mount points, its own table of mount points.
32:4832 minutes, 48 secondsOr using the network namespace, we can give a container its own network interfaces, its own ports, its own routing table, all these features that are needed
32:5732 minutes, 57 secondsfor networking so that two containers, they can both listen on port eight zero because they are running in their own namespaces.
33:0433 minutes, 4 secondsSo for all these various namespaces, we have around eight different kinds of namespaces in the current version of Linux.
33:1033 minutes, 10 secondsThere is PID, there is mount, network, UTS, IPC, user, control
33:1633 minutes, 16 secondsgroup, and time. And to create and manipulate these namespaces, we have three different system calls because these namespaces can only be created and manipulated by our operating system.
33:2833 minutes, 28 secondsAnd if we want to create and manipulate them, we have to request our operating system. And how do we request our operating system?
33:3533 minutes, 35 secondsUsing system calls. So we have three system calls for that.
33:3733 minutes, 37 secondsThere is clone, which creates a new process, and if you provide all the required flags, then it will put it inside a new namespace.
33:4533 minutes, 45 secondsThen there is unshare, which moves the calling process into the new namespace. And then there is setns. Using that, you can join an existing namespace.
33:5433 minutes, 54 secondsAnd every single container runtime that we have heard of, container tooling that we have heard of, Docker, Kubernetes, they all use these three system calls for all the namespace-related operations.
34:0434 minutes, 4 secondsIn fact, we can build our own using a very short program. So this is a Go program. What it does is it runs itself twice.
34:1234 minutes, 12 secondsThe parent one, it calls clone with three different flags, new UTS, new PID, and new mount namespace.
34:2134 minutes, 21 secondsSo three different namespaces of three different kinds. And then what it does, it asks the operating system kernel of the host to run the same binary, the same executable as a child inside them.
34:3234 minutes, 32 secondsSo now the child has process ID one, and then it also sets its hostname to container so that only the UTS namespace can see that.
34:4134 minutes, 41 secondsAnd then because of the mount namespace we give, it changes its root directory, the root folder, to a folder which actually contains the Ubuntu file system.
34:4934 minutes, 49 secondsSo from now on, slash is going to be that folder. It also mounts a fresh proc there. So if you run PS inside that, it reads the new PID namespace.
34:5934 minutes, 59 secondsAnd then in the end, it runs the command we asked for, which is a shell. And inside the shell, if you ask for the hostname, it will say the container.
35:0735 minutes, 7 secondsAnd if you ask for the running process, it will show the two process. And whatever files that you will see, it is going to be the Ubuntu's files.
35:1435 minutes, 14 secondsBut if you go outside that on the host, the physical machine, the same shell, that is going to be one more process with an ordinary PID.
35:2235 minutes, 22 secondsThis is program, from a person called Liz Rice from a very famous talk called Containers from Scratch, and it has around seventy-six lines.
35:3035 minutes, 30 secondsBut I want you to focus on these six lines. The flags that are provided to the clone system call.
35:3635 minutes, 36 secondsIt has new UTS, new PID, and new mount namespace. And what is the command that it runs is itself with the word child.
35:4435 minutes, 44 secondsAnd in child, the hostname, it becomes the container.
35:4735 minutes, 47 secondsthe root gets changed to the Ubuntu folder, and then the proc gets mounted so that the PS command starts working, and then it runs the shell.
35:5535 minutes, 55 secondsThis whole thing is what we mean as a container.
35:5835 minutes, 58 secondsOn the left, we are running inside our container, so if we check the hostname, it says container. And if we run PS, it shows three process and the process one is our program itself. On the right, we have the host.
36:1136 minutes, 11 secondsAnd if we run PST here, it will find the shell under our program and its real host PID. Okay. Now we understand the first concept of isolation, which is called
36:2136 minutes, 21 secondsnamespace. Namespaces, they can control what a process can see inside the machine. Okay? That's the whole idea of namespaces.
36:2936 minutes, 29 secondsBut they cannot do anything about how much of the resource it can actually use.
36:3336 minutes, 33 secondsSo even if a container only sees its own process list, it can still consume all the physical memory of the host machine because nothing is enforcing that limit
36:4336 minutes, 43 secondsanywhere. So that is where the second feature of the kernel comes from, which is control groups, also called as cgroups.
36:4936 minutes, 49 secondsSo a cgroup is just a folder and the kernel, it exposes a file system
36:5536 minutes, 55 secondsat /sys/fs/cgroup. So every time a new folder is created there, that becomes a group.
37:0237 minutes, 2 secondsAnd if you look inside, there are plain files. There is, memory.max, there is cpu.max, there is pids.max.
37:1037 minutes, 10 secondsSo if we write a value inside memory.max, then every single process in that group, they are going to share that memory limit.
37:1737 minutes, 17 secondsSame way, if we write a process ID into the file cgroup.procs, then that process will join that group.
37:2437 minutes, 24 secondsSo that is the whole concept of cgroups, also known as control groups. A folder or a couple of folders with a couple of files.
37:3137 minutes, 31 secondsSo when Kubernetes says that a container has a memory limit of five hundred
37:3737 minutes, 37 secondstwelve megabytes, then what exactly is happening there is the kubelet program, it writes the exact number, this number, into a memory.max file.
37:4737 minutes, 47 secondsAnd when the container process tries to exceed that, the kernels out of memory killer, it kills that process.
37:5437 minutes, 54 secondsAnd we see this famous OOM killed container status. And this is the group the container lives in and its memory limit here.
38:0238 minutes, 2 secondsSo if I start a program which keeps taking more and more memory, and if you focus on the memory column here, it keeps going up and up till the limit that we have assigned, and then it stops.
38:1338 minutes, 13 secondsWhy? The kernel killed it.
38:1438 minutes, 14 secondsAnd if you check the kernel log, it gives you the exact reason why it killed it. Okay, now comes the file system.
Chapter 8: Images, layers, and the Dockerfile
38:2038 minutes, 20 secondsThe program that we just saw, the child in our program, it did a chroot into a
38:2638 minutes, 26 secondsfolder that already contained the Ubuntu file system, which was about hundred MB of files. So where does that folder come from?
38:3238 minutes, 32 secondsDo we have to copy the same hundred MB of files every time we start a container? No. The container file systems, they are built from layers.
38:4138 minutes, 41 secondsWhat is a layer? A layer is, what we call as a tarball of changes.
38:4638 minutes, 46 secondsAlso, you can also imagine it as a zip file of changes, which contains things like, these many files were added, these files were modified, these files got deleted. A set of changes that are defined there.
38:5938 minutes, 59 secondsSo when we talk about a container image, then an image is just a stack of those layers, and it is the kernel's responsibility, the operating system kernel's responsibility to stack these layers during runtime.
39:1339 minutes, 13 secondsAnd it does that using a file system called as OverlayFS, at least on Linux.
39:1839 minutes, 18 secondsSo what this file system OverlayFS does is it takes a list of lower directories, which are read-only, and one upper folder.
39:2639 minutes, 26 secondsWhich is writable. And then it presents a single combined view.
39:3039 minutes, 30 secondsSo when you try to read a file, it tries to find that file in the topmost layer that has the file. Similarly, if you try to write a file, then that file gets copied up to the upper layer, and then there the write happens.
39:4439 minutes, 44 secondsSo the layers below, they never change.
39:4739 minutes, 47 secondsAnd that is why if you have 10 containers from the same image, booted from the same image, they are going to share every single layer.
39:5439 minutes, 54 secondsAnd then in the end, at the uppermost layer, they are going to get a very thin writable layer or a writable folder of their own.
40:0240 minutes, 2 secondsBut all the layers below that are going to be same. So if we start a container, and then we write a file, and then we stop it.
40:0940 minutes, 9 secondsSo the file that we wrote that was in the upper directory, and that is gone. Why? Because we stopped the container. And that is why a container's file system is what we call as disposable.
40:1940 minutes, 19 secondsAnd if you want to save those, then we have to persist it somewhere else. This is something that we have talked about in our 12 factor video. What exactly is a blob?
40:2840 minutes, 28 secondsYou can say a blob is a, collection of unstructured data, which is like binary
40:3340 minutes, 33 secondsdata. For example, if you take PDFs or a video, these things in the file format themselves are called blobs.
40:4140 minutes, 41 secondsWhy? If you take a text file and you open it, and then you can read every single letter of it. They are not binary.
40:4840 minutes, 48 secondsYou can make changes to it, save it in the same file, and so on. All these operations are possible on a text file.
40:5440 minutes, 54 secondsBut you cannot open a PDF file, understand every single character that is inside, and make changes there. That is not possible because they are binary.
41:0241 minutes, 2 secondsThe file is a representation of all the content inside that as a whole. They do not make sense on their own. That is a very rough definition of what is a blob.
41:1141 minutes, 11 secondsExamples are like PDFs, videos, all that stuff. They are binary. They only make sense when they are combined. Individually, they do not make sense.
41:1841 minutes, 18 secondsSo, as I said, a container image is three documents and a set of blobs. And these blobs, these layers, they are identified by the hash of them.
41:2741 minutes, 27 secondsmore specific, the SHA-256 hash of their bytes, of their data.
41:3241 minutes, 32 secondsThen there is a config, which is a JSON document, which lists all the layers in order, and it also lists the settings that the container should start with, the
41:4141 minutes, 41 secondscommand, the environment, the working directory, the ports, all these things that we usually write in a Dockerfile.
41:4741 minutes, 47 secondsThen we also have a manifest, which is again a JSON document, which points to the config of each layer. It has its size, it has its hash, and all that stuff.
41:5741 minutes, 57 secondsAnd then the container image, the Docker image's identity, that is going to be the hash of the manifest file that we just talked about.
42:0542 minutes, 5 secondsSo why do we have these hashes here? If two images that share a base layer, that sharing is going to happen with the
42:1242 minutes, 12 secondshelp of this hash, so that the registry, the place where all these images are stored and hosted, that will store that layer once and every time a, image is getting pulled, that layer is going to be shared by multiple images.
42:2742 minutes, 27 secondsThey do not have to store it multiple times for multiple images since all those images have this common layer.
42:3242 minutes, 32 secondsAnd if you change a line in your Dockerfile, which is the configuration file for your image, Once you make that change in the Dockerfile, only the layers after that change are going to change.
42:4442 minutes, 44 secondsAll the layers before that, they are going to still be the same, and they will still have the same SHA-256 hash.
42:5142 minutes, 51 secondsSo if you see tags like Ubuntu:24.04, or if you are
42:5742 minutes, 57 secondstalking about our internal app, something like Myapp:v2.3.1, all these tags that we are seeing, they usually point to this digest that we talked about,
43:0743 minutes, 7 secondsthis hash. So you can imagine a container image or a Docker image is like Git commit for your file system instead of just text files.
43:1743 minutes, 17 secondsHere I have opened an image to show all the layers.
43:2043 minutes, 20 secondsHere we have the base layer, then the layer that added the certificates, then the one that added our binary, which is of 11 megabytes.
43:2843 minutes, 28 secondsAnd if we select a layer, the tree on the right, it shows what exactly that layer changed. So a Dockerfile is the recipe that produces all these layers.
43:3743 minutes, 37 secondsAnd each instruction that changes the f-file system, it produces one layer.
43:4243 minutes, 42 secondsSo the from instruction that we have inside a Dockerfile, it picks the base image on top of which we are going to make all the changes.
43:5043 minutes, 50 secondsThen we have the copy instructions, which adds all the files. Then we have the run instructions, which we use to execute a particular command.
43:5943 minutes, 59 secondsAnd the builder, that caches every layer by the instruction and its inputs.
44:0344 minutes, 3 secondsSo the way caching works whenever we are talking about container images is the cache is used from the top down until the first instruction whose input's changed. So everything below that, it has to be rebuilt now.
44:1744 minutes, 17 secondsSo the order is very important when you are writing your Docker file to make sure that we are making use of the caching mechanism that container images provide us
44:2644 minutes, 26 secondsto their maximum. For example, let's say you copy the whole source tree first, then install dependencies.
44:3344 minutes, 33 secondsSo what happens then, every time you make a change to the code, it invalidates the whole copy because it has to be rebuilt from that layer.
44:4044 minutes, 40 secondsSo every time you are building, all the dependencies have to be reinstalled as compared to if you only copy the dependency file, for example, the
44:5044 minutes, 50 secondspackage.json or the go.mod file, the cargo.toml, the pip, whatever dependency manifest file that we have.
44:5844 minutes, 58 secondsIf you copy that first, install the dependencies, and then copy your source code. If you do in that order, what happens every time you make changes to
45:0745 minutes, 7 secondsyour code, which you will do more frequently than you make changes to your dependencies. So we have to keep that in mind.
45:1245 minutes, 12 secondsWe make changes to our code 100 times a day, but we make changes to our dependencies, our packages, adding new packages, or changing the version of the packages. That happens very rarely.
45:2245 minutes, 22 secondsSo every time our code changes, which happens very often, it only rebuilds the last layers, which comes after the source tree is copied, which can help you reduce your build time a lot.
45:3345 minutes, 33 secondsSimilarly, if you have a compiled language, something like Go or Rust, then there is also a second trick here.
45:3945 minutes, 39 secondsNot exactly a trick, second mechanism, which is called a multi-stage build, where we have one stage in the Docker file which has the compiler which builds the binary.
45:4945 minutes, 49 secondsThen we have the second stage, which starts from a very tiny base image, since it does not need all the runtime, all the compilers and everything, because the
45:5845 minutes, 58 secondsprevious phase has already built the binary, and everything our code needs to run is already inside that binary.
46:0546 minutes, 5 secondsThen what happens, we start from a very small base image, and then we only copy the binary and the compiler itself does not need to be there in the second stage.
46:1446 minutes, 14 secondsAnd this mechanism, it can help you a lot to reduce the size of your container image because you are going to get rid of lot of dependencies that are only needed during
46:2346 minutes, 23 secondscompile time, but not needed during runtime because it is a compiled language and everything that you need to run is already inside the binary.
Chapter 9: Registries, runtimes, the OCI, and scanning the image
46:3146 minutes, 31 secondsI mentioned registry a while back where we pull our images from. So what is this registry?
46:3646 minutes, 36 secondsA registry is a place where all our container images live, and we pull and
46:4146 minutes, 41 secondsdownload from there. And registry is also the place where we pushed our artifact after our build phase, and we pull before our run phase.
46:5246 minutes, 52 secondsSo that is the intermediate step.
46:5446 minutes, 54 secondsWhy? If you go back to the explanation where we are talking about the pipelines, there the build stage and the run stage, they can, in some instance, run in
47:0447 minutes, 4 secondsdifferent machines. So if we only put the artifact locally, then during the
47:1047 minutes, 10 secondsrun stage, when another machine is running the run stage, that is not going to have access to the artifact, to the binary, to the executable.
47:1847 minutes, 18 secondsSo that is why after building, after we have the artifact, the executable binary, we upload it to the registry and before the run phase, we pull it from there, so that even if they both run in different machines, it works.
47:3047 minutes, 30 secondsSo a registry is an HTTP server which has two kinds of objects.
47:3447 minutes, 34 secondsFirst, blobs, which are, stored and fetched by digest or hash, and manifests, which are fetched by tag or digest.
47:4247 minutes, 42 secondsSo when you actually push a container image after making changes, after building
47:4847 minutes, 48 secondsyour code, it uploads every layer's blob, to be more precise, that the registry does not already have, which is identified by the hash of it.
47:5747 minutes, 57 secondsSo if you have the hash of a particular blob, you can tell by doing a simple search that whether we already have this layer or not.
48:0548 minutes, 5 secondsAnd then it pushes the config and then the manifest. During pulling, when we pull the image, we download the manifest first.
48:1248 minutes, 12 secondsFrom there, we read the list of layer digests, the layer hashes, and then we only fetch those layers that our local machine does not already have.
48:2248 minutes, 22 secondsThat is why if you pull a new version of your service after a small code change, it only takes a few seconds.
48:3048 minutes, 30 secondsWhy? All the base layers before that, all the dependencies, all the, base image and all the stuff, those are already there in that machine.
48:3748 minutes, 37 secondsNow you are just pulling the last layer using that hash of the blob. So Docker Hub is one of those registries.
48:4448 minutes, 44 secondsSimilarly, GitHub also has its own registry. AWS has its own, GCP, Azure, all major cloud providers, they have their own container image registries.
48:5348 minutes, 53 secondsIn fact, if you want, you can run your own registry inside container.
48:5748 minutes, 57 secondsOkay. Now, when you type the command Docker Run, who exactly makes all those system calls that we talked about, the clone command, which actually creates the namespaces and all the stuff?
49:0849 minutes, 8 secondsIt is not the Docker command. That is just your client.
49:1149 minutes, 11 secondsWhat happens is when you run the Docker command, it communicates over socket to a daemon, to a different process, a background process called as dockerd.
49:2249 minutes, 22 secondsThen dockerd takes that and it gives that task to containerd, which is another background process, which is smaller than the daemon, whose responsibility is to
49:3149 minutes, 31 secondsmanage the images and containers life cycles, like pulling the layers, setting the overlay mount, keeping the process running, and so on.
49:3949 minutes, 39 secondsSo containerd then gives the actual start to runC, which is a program that
49:4549 minutes, 45 secondsreads a JSON description of the container, and then it starts making the system calls like clone and unshare with all the flags that we talked about.
49:5549 minutes, 55 secondsThen it also writes the cgroup files, it changes the root, then it executes the process. Then the responsibility of runC is done.
50:0450 minutes, 4 secondsIt exits. But it keeps a tiny shim running, which is the parent. But why do we have all these different processes, different programs?
50:1250 minutes, 12 secondsWhy not have a single process or a single program which does all of that with a single command? And there are good reasons for that.
50:2050 minutes, 20 secondsWe have a standard called the Open Container Initiative.
50:2450 minutes, 24 secondsIt defines three things, how an image is laid out, how a runtime is told to run the image, and how a registry should serve the image.
50:3450 minutes, 34 secondsAnd that is why an image which you build with Docker, it can run inside a cluster which does not have Docker.
50:4150 minutes, 41 secondsLet's say it is running inside a Kubernetes cluster that talks to containerd directly. There is no Docker daemon in between, and it talks to the
50:5050 minutes, 50 secondscontainerd process using an interface called as CRI, and then containerd talks to runC. So this is the code for runC, the program that we talked about, which is responsible for running every container that we have.
51:0351 minutes, 3 secondsThe C programming file that you see here, this is the one that creates the namespaces in three stages.
51:0951 minutes, 9 secondsThe parent clones a child, the child reads the flags, and then it unshares into the new namespaces. And you can see the same system calls our small toy program made in the first part of the video.
51:2051 minutes, 20 secondsSo before we run any of this in production, there are a couple of properties of what a good container image means.
51:2851 minutes, 28 secondsFirst, small. Why? Because the fewer number of files you have, the fewer things you have to update and the less download happens every time you do deployment.
51:3851 minutes, 38 secondsThen it has to be one process. The container should only start your service, your back-end and nothing else.
51:4551 minutes, 45 secondsThere should be no init system, no cron service inside it, nothing.
51:4951 minutes, 49 secondsThen non-root. The container process, it should run as an unprivileged user inside the container. So if you have some kind of security issue in your code, then that cannot get leaked to the root of the host's kernel.
52:0252 minutes, 2 secondsAnd lastly, pinned, which means the base image that you're using, it has to be a specific version, not latest, so that all your builds are reproducible.
52:1152 minutes, 11 secondsIt does not matter whether you are running it tomorrow or next month or next year.
52:1652 minutes, 16 secondsAnd lastly, it is a important one, especially with the recent turn of events, it has to be scanned.
52:2152 minutes, 21 secondsWhy? Because the base image that we're using and all the packages inside it, they have a lot of known vulnerabilities which are published every week.
52:3152 minutes, 31 secondsAnd the scanner's responsibility is to read the base images package list and identify which packages have a known vulnerability which you should patch, which you should update or fix or drop, whatever.
52:4452 minutes, 44 secondsHere you can see the scanner.
52:4652 minutes, 46 secondsIt reads the package list of the image and it matches it against the published vulnerabilities. We have these, tools called buildpacks.
52:5452 minutes, 54 secondsThere are also the modern versions of that tool called Nixpacks and so on.
53:0053 minutesand all these hosting platforms like, Render, Railway, any platform as a service that you know of which takes a GitHub commit and deploys your whole application so that you can access it from internet.
53:1253 minutes, 12 secondsSo these services use these tools called buildpacks and Nixpacks.
53:1553 minutes, 15 secondsWhat they do, they detect what kind of an application your GitHub repository is, and they detect it from files like, package.json or go.mod or
53:2553 minutes, 25 secondsrequirements.txt or cargo.toml, all these dependency files that we have in various programming languages.
53:3253 minutes, 32 secondsAnd then they build the image for you without a Dockerfile.
53:3653 minutes, 36 secondsWhy? Because they have optimized workflows for a particular language runtime already defined in their infrastructure, so you don't have to provide a Dockerfile
53:4753 minutes, 47 secondswhile deploying. They will figure it out what is the most optimized Dockerfile for your application, and they are going to create, build an image, and all those stuff from their infrastructure.
53:5653 minutes, 56 secondsSo you can just focus on your code without worrying about the infrastructure part. Okay. Now that we have an image, a container image, it's time to run it.
Chapter 10: Running it on one machine: systemd, TLS, Kamal
54:0554 minutes, 5 secondsAnd we will start with a very simple setup, which is running our container in one machine. Of course, there are more advanced setups like setting up a whole
54:1354 minutes, 13 secondscluster, which is multiple machines running the same image in multiple containers, all of them sharing the load and all the stuff. But the foundation is the important part here.
54:2254 minutes, 22 secondsSo what does it mean to run a particular image? On a Linux machine, running a service, it means three things.
54:3054 minutes, 30 secondsThere is a process that the operating system starts during boot, and every time it dies, it restarts it.
54:3654 minutes, 36 secondsThen there is a reverse proxy that is sitting in front of that process, let's say on port 80 or 443, which is for HTTPS, which does the job of terminating the TLS and forwarding to the services port.
54:4954 minutes, 49 secondsAnd third, there are logs that are going somewhere where you can read them.
54:5254 minutes, 52 secondsComing to the first job, which is creating the process and keeping it live and restarting it every time it dies, that job is of a tool or program called systemd, which is the init system in every single, mainstream Linux you can find.
55:0755 minutes, 7 secondsAnd this is what the unit file looks like, which basically says what exactly to run as which user, and it should restart on failure.
55:1455 minutes, 14 secondsThe process' standard output, whatever gets printed once your back end is running on the console, that goes to the journal and using the program journalctl with the unit's name, you can see it.
55:2655 minutes, 26 secondsIf the process exits the systemd program, it starts it again after some kind of delay. The reverse proxy part here is Nginx or it can be Caddy also.
55:3755 minutes, 37 secondsSo whatever domain that have configured in your domain provider, that resolves to the IP address of this machine that we're talking about.
55:4555 minutes, 45 secondsThen there is the firewall, which allows either 80 or 443, which reaches the reverse proxy, Nginx or Caddy or whatever reverse proxy that you're using, and that finally forwards the request to the process.
55:5955 minutes, 59 secondsAnd inside the container, in the context of the container, The process that we're talking about, it is the docker run command that is inside the unit file.
56:0856 minutes, 8 secondsthe reverse proxy, it needs a certificate. Why? So that it can serve HTTPS instead of normal HTTP.
56:1756 minutes, 17 secondsSo previously, a few years back, getting this certificate so that you can serve
56:2356 minutes, 23 secondsHTTPS traffic instead of normal HTTP, which is the unsecure version, it used to be very hectic and it used to involve a lot of steps, but now it is very
56:3256 minutes, 32 secondsstraightforward. No human has to be involved in acquiring this certificate at all because that acquiring the certificate process has become protocol, and that protocol is called ACME.
56:4556 minutes, 45 secondsAnd we have a tool or a service called Let's Encrypt, which is the free certificate authority that runs the protocol at scale.
56:5356 minutes, 53 secondsSo the way it works is, we have our server and our server's ACME client,
56:5956 minutes, 59 secondsthe protocol client, it generates a key and it tells the authority that want a certificate for this name.
57:0657 minutes, 6 secondsThen the authority answers with a challenge, which is something like, put this random token at this URL on port 80 or publish it as this DNS record. And then the client does that challenge.
57:1957 minutes, 19 secondsAfter that, the authority fetches the token from several places on the internet.
57:2457 minutes, 24 secondsIt sees that, and then it believes that you are the owner of this domain or you control this domain. After that, the client sends a signing request, the authority signs, and the certificate comes back.
57:3557 minutes, 35 secondsWhich is only valid for 90 days.
57:3857 minutes, 38 secondsAnd the validity of the certificate is kept short, kept 90 days for a reason, because the client anyway renews the certificate automatically every 60 days.
57:4857 minutes, 48 secondsSo if the key is stolen, Then that is only valid for a few weeks.
57:5257 minutes, 52 secondsSo if you are using a reverse proxy like Caddy, it has the certificate module inbuilt. You don't really have to do anything.
58:0058 minutesYou just provide a domain, and it automatically configures the certificate, renews it, and all that stuff.
58:0658 minutes, 6 secondsSo here we have a DNS record which points to this machine with this IP
58:1158 minutes, 11 secondsaddress. And in the Caddy config, we have the name, we have the port that we need forwarding for, and then we start it.
58:1858 minutes, 18 secondsAnd if you check the logs, it asks for a certificate, and then it answers the challenge on port 80, and then we have the certificate, which is already issued.
58:2758 minutes, 27 secondsAnd whenever a request comes from outside, you can see the issuer and the expiry date
58:3358 minutes, 33 secondsin the response. Okay, now we have seen how we can deploy our code in one machine
58:3958 minutes, 39 secondsusing Unix or Linux systemd as a program, running our container using a reverse
58:4558 minutes, 45 secondsproxy like Nginx or Caddy, pointing our domain towards it, using the certificate for HTTPS traffic, and everything that is required for running our code inside a single machine on internet.
58:5658 minutes, 56 secondsBut once you have more and more users, the obvious next action is scaling your servers. And if you have watched the scaling video, the right way to scale our
59:0559 minutes, 5 secondsservers is not to increase the capacity of a single server by adding more RAM, or more storage, or more processor.
59:1359 minutes, 13 secondsIt is by adding more servers, which is what we call as horizontal scaling.
59:1759 minutes, 17 secondsSo once you have, let's say, three different machines, the deployment becomes very complicated and very time-taking because you have to build the image and you have to run that in each machine.
59:2859 minutes, 28 secondsOn top of that, you have to start a new version, stop the old version of the code that is already running, and you have to do all of this without a single second of downtime, without one of your users getting a 500 error.
59:4259 minutes, 42 secondsSo if we want to do all of this programmatically, which we can trigger from our local machine using SSH, which is a very common pattern, there is a very
59:5159 minutes, 51 secondsfamous tool for that exact solution, which is called Kamal, which basically establishes a connection to each of the host using SSH.
1:00:001 hourIt installs Docker if it is not already installed.
1:00:041 hour, 4 secondsIt logs in to the container image registry, it builds the image, and then it pushes that. After that comes the deployment phase, where it pulls the new
1:00:131 hour, 13 secondsimage on each host and starts the new container while the old container is already running. Then it waits until all our backend services are running live.
1:00:231 hour, 23 secondsUsually, in our backend services, we have an API endpoint called /health or
1:00:281 hour, 28 seconds/status. So using that API endpoint, which is not authenticated, and if we get a successful response from that endpoint, it means that our server is running, it is
1:00:381 hour, 38 secondshealthy. So this tool, Kamal, it waits until the new version of the service is healthy using this endpoint.
1:00:451 hour, 45 secondsOnce the new version of our code in the new container is healthy, it is running, it tells the reverse proxy, either Nginx or Caddy, to send traffic to the new
1:00:551 hour, 55 secondscontainer. And after that, once everything is working fine, it stops the old containers. but everything that we did just now is with the assumption that the machine that we are working on, it is precious.
Chapter 11: Kubernetes: the cluster, pods, the control loop
1:01:061 hour, 1 minute, 6 secondsWe have to maintain it, we have to update it, we have to protect it from all sorts of failure. Which means there is someone in our team, or there are more than one
1:01:151 hour, 1 minute, 15 secondsperson in our team who is responsible for setting up the server, maintaining it, fixing it whenever some kind of crash or failure happens, and in charge of any kind of responsibility when it comes to repairing this machine or this server.
1:01:281 hour, 1 minute, 28 secondsAnd if you remember the 12-factor video, this is exactly the kind of setup that we call as a snowflake. Why?
1:01:351 hour, 1 minute, 35 secondsBecause eventually, over the time, this server becomes more and more complicated and more and more unique when it comes to the setup.
1:01:421 hour, 1 minute, 42 secondsSo the only people who are able to set it up, maintain it, repair it, any kind of stuff, are those one or two fixed number of people in your team.
1:01:501 hour, 1 minute, 50 secondsBut if they are ever absent or if they ever leave the team, then all the knowledge, all the experience of fixing and repairing the server goes with them.
1:01:591 hour, 1 minute, 59 secondsAnd we already know that that is a bad thing, and we don't want that setup.
1:02:031 hour, 2 minutes, 3 secondsSo what we learned from the 12-factor video is never maintain your servers, never maintain your machines manually by hand.
1:02:111 hour, 2 minutes, 11 secondsAlways resort to a code-first approach, an automated approach which has the minimal amount of human involvement.
1:02:171 hour, 2 minutes, 17 secondsAlso, if you have three to four instances of your server running, and if you want to make some changes, then you should never SSH into one of those servers and make the
1:02:261 hour, 2 minutes, 26 secondschanges. You should always make the change in the code and redeploy your whole stack, which replaces the old instances with the new instances.
1:02:331 hour, 2 minutes, 33 secondsOtherwise, one of your servers are going to drift apart from the others, which is again a bad situation.
1:02:391 hour, 2 minutes, 39 secondsSo we should always have immutable infrastructure, which means a server is never modified after we start.
1:02:471 hour, 2 minutes, 47 secondsIt is only ever replaced with a new version of our servers.
1:02:501 hour, 2 minutes, 50 secondsAnd containers are the concept which made this whole practice extremely cheap and convenient, because now the unit that you need to replace is not an actual physical
1:03:001 hour, 3 minutesserver where you have to worry about the operating system, worry about all the configuration and stuff.
1:03:051 hour, 3 minutes, 5 secondsIt is only the container image, and you just have to replace it with a new version of the container image.
1:03:101 hour, 3 minutes, 10 secondsAnd this is important to mention here because everything that we are going to talk about from this point on, which is in the context of multiple machines, a
1:03:191 hour, 3 minutes, 19 secondscluster, all of that depends on this assumption that your servers are cheap, they are replaced, and they are not modified after the start.
1:03:261 hour, 3 minutes, 26 secondsOkay. Once the servers become cheap and you have multiple containers running across multiple machines, let's say you have 40 containers on 10 machines.
1:03:351 hour, 3 minutes, 35 secondsNow, the new problems that we face is how do we know which container runs on which machine? And if a machine dies or it crashes, who is notified and who starts the replacement containers somewhere else?
1:03:471 hour, 3 minutes, 47 secondsSimilarly, if our user traffic grows or it doubles or it spikes, who is responsible to start more copies of our server and handle that load?
1:03:561 hour, 3 minutes, 56 secondsOr when you deploy a new version of your image, who is responsible to replace the 40 old containers that are already running with the 40 new containers, with the new
1:04:051 hour, 4 minutes, 5 secondsversion of your code, with the right order, so that your users do not face any kind of downtime? So to answer all these questions, to fix all these problems, we
1:04:141 hour, 4 minutes, 14 secondshave a program which we call as orchestrator, and the most famous orchestrator that we know of is called Kubernetes.
1:04:201 hour, 4 minutes, 20 secondsAnd Kubernetes is the open source version of a system that Google had run for years for its internal development and infrastructure before it open sourced it in the name of Kubernetes.
1:04:321 hour, 4 minutes, 32 secondsSo all the problems that a critical program like, an orchestrator like Kubernetes would face in the real world has already been fixed and patched and improved over the span of multiple years.
1:04:431 hour, 4 minutes, 43 secondsSo what exactly does Kubernetes do? The interesting thing about this tool is we do not tell the tool what to do.
1:04:501 hour, 4 minutes, 50 secondsWe tell it exactly what do you want, what is the end state of our infrastructure that we want, and then it figures out all the steps that it needs to do to achieve
1:05:001 hour, 5 minutesthat result. For example, we write a document that says something like, "I want three copies of this image listening on this port with this much memory." Then we take that document, we give it to the API server, it stores it.
1:05:121 hour, 5 minutes, 12 secondsThen a group of programs called controllers, they keep watching that store. By the way, what is a controller? It is a program that compares what you ask for with what exists.
1:05:221 hour, 5 minutes, 22 secondsSo we wrote that we want three copies.
1:05:241 hour, 5 minutes, 24 secondsBut right now, if only two instances are running, then it's the controller's job to start another one. Then after some time, if one of the machines died, then the count is again back to two, so it will start another one.
1:05:361 hour, 5 minutes, 36 secondsThat's pretty much the core part of a controller's job.
1:05:391 hour, 5 minutes, 39 secondsAnd the API server is the front end, you can assume, and that is the only thing that talks to the store. And what is the store?
1:05:461 hour, 5 minutes, 46 secondsThe store internally uses etcd, which is a very famous distributed key-value store, and the scheduler, which is the controller that picks a machine for every new container. And the controller manager runs the built-in loops.
1:06:001 hour, 6 minutesAnd on every single machine, a kubelet, which is the primary node in every single cluster. So on each machine, the kubelet asks the API server what should run here, and it makes it possible through the container.
1:06:111 hour, 6 minutes, 11 secondsAnd for taking care of networking for the services, we have kube-proxy. That is the control plane and the nodes.
1:06:171 hour, 6 minutes, 17 secondsOkay, the first object that we see here in this whole stack is not the container. It is what we call as a pod. And pod is not another name for a container.
1:06:261 hour, 6 minutes, 26 secondsIt can be one or more containers that run together on one machine, and they share a network namespace and also the volumes.
1:06:341 hour, 6 minutes, 34 secondsBut most of these pods only hold one container, which is yours. Then why do we have this extra layer in first place? Why not just use containers directly?
1:06:411 hour, 6 minutes, 41 secondsBecause sometimes a process needs a helper.
1:06:441 hour, 6 minutes, 44 secondsFor example, maybe you have a log shipper which reads the same files, or you have a proxy which is sharing the same localhost, so in scenarios like these.
1:06:531 hour, 6 minutes, 53 secondsSo the pod is the unit that gets scheduled. It gets an IP address, and it gets killed when the time comes.
1:06:591 hour, 6 minutes, 59 secondsAnd every pod has its own IP address, so two pods can both listen on eight zero without any kind of port-related conflicts.
1:07:081 hour, 7 minutes, 8 secondsAnd we never create pods by hand, which is the premise that we started with.
1:07:121 hour, 7 minutes, 12 secondsEverything should be in code, in config files, and especially when we are talking about Kubernetes, Where everything is declarative, which means you only ask what you want, not how to do it.
1:07:231 hour, 7 minutes, 23 secondsSo when the machine which is running the pod, it dies, the pod is completely gone. There is no way to bring it back.
1:07:291 hour, 7 minutes, 29 secondsAnd these pods are usually grouped, and the way to group them and fetch them through various programmatic accesses, through labels, which are just key-value
1:07:381 hour, 7 minutes, 38 secondspairs. For example, things like app equals to API or version equals to V2 and so
1:07:441 hour, 7 minutes, 44 secondson. So if you want to fetch or query a particular pod, then you can do so by using labels. There are three mechanisms which turn a pod into a service.
1:07:531 hour, 7 minutes, 53 secondsFirst is the replica set, which is a controller whose responsibility is to keep running N number of pods, which are defined in the template that we write.
1:08:021 hour, 8 minutes, 2 secondsThen a deployment, which is one step above, and this is the part which owns the replica set. For example, if you change the template, let's say you add a new
1:08:111 hour, 8 minutes, 11 secondsimage. So it is the deployment's responsibility to create a new replica set and to move the count from the old one to the new one.
1:08:191 hour, 8 minutes, 19 secondsSo our responsibility is to write deployments. We never interact with replica sets directly. And lastly, the service.
1:08:261 hour, 8 minutes, 26 secondsA service is a fixed name, and it can also be considered as an address for a set of pods or a group of pods.
1:08:331 hour, 8 minutes, 33 secondsWhy? Because as we discussed, pods are ephemeral or mortal, so they can come and go at any time. They are supposed to be like that, and their IPs will keep changing throughout the life cycle.
1:08:441 hour, 8 minutes, 44 secondsBut a service has a fixed virtual IP and a DNS name, and its job is to forward to the particular pod which matches the selector.
1:08:521 hour, 8 minutes, 52 secondsAnd inside the cluster, other services can also call the name.
1:08:551 hour, 8 minutes, 55 secondsOkay, then to get internet traffic from outside into our cluster, we have mechanism called the ingress.
1:09:011 hour, 9 minutes, 1 secondAnd right now we have newer replacement for the ingress, which is called as Gateway API, whose responsibility is to map a host name and a path to a service.
1:09:101 hour, 9 minutes, 10 secondsAnd there is a controller which programs an actual load balancer to do that. Now the complete picture is a domain, a load balancer, service, and pods.
1:09:191 hour, 9 minutes, 19 secondsThe pods are the things which change on every single deployment, but the other parts in front of them, they never change. They are the static parts.
Chapter 12: Manifests, rollouts, and the ladder of hosting
1:09:261 hour, 9 minutes, 26 secondsBut where do we write configuration and the limits?
1:09:301 hour, 9 minutes, 30 secondsThe configuration for the whole infrastructure, that lives inside something that we call as a config map, which is a set of key-value pairs that a pod mounts as environment variables or files.
1:09:411 hour, 9 minutes, 41 secondsBut these are not sensitive values. They are just configurations, which is fine even if they get exposed or leaked.
1:09:461 hour, 9 minutes, 46 secondsBut we have different place for secrets or any kind of sensitive values or credentials or API keys.
1:09:521 hour, 9 minutes, 52 secondsThey live in a secret object whose structure is similar to the config map, but they have a different name, and they are only given to the pods that explicitly ask them. Then, we have resources which are declared per container.
1:10:031 hour, 10 minutes, 3 secondsHere we have two parameters. One is request and another is limit.
1:10:071 hour, 10 minutes, 7 secondsRequest is the amount of resources that gets reserved for you on a machine, and limit is the hard number that you cannot exceed.
1:10:151 hour, 10 minutes, 15 secondsYou have to stay within the limit.
1:10:161 hour, 10 minutes, 16 secondsAnd if you remember the first part of this video where we talked about cgroup, that is the mechanism using which we can enforce limits, As we have already talked
1:10:231 hour, 10 minutes, 23 secondsabout. So a memory limit of, five twelve MB is written into memory.max, and a CPU limit, which is the quota, which is written in cpu.max.
1:10:321 hour, 10 minutes, 32 secondsAnd if you try to exceed the memory limit, then the kernel will kill that particular container, and the pod will give you the OOM killed error.
1:10:401 hour, 10 minutes, 40 secondsand after that, as expected, the kubelet, the primary node of the cluster, it will restart it. So what happens when you change your code?
1:10:471 hour, 10 minutes, 47 secondsWhen you create a new container image from the new version of your code? The deployment controller, it creates a new replica set for the new template.
1:10:551 hour, 10 minutes, 55 secondsThen it moves the count in various steps, which are again bounded by two numbers that we set. First is maxSurge and second is maxUnavailable.
1:11:031 hour, 11 minutes, 3 secondsmaxSurge means how many pods above the desired count that are allowed to exist during the change. And maxUnavailable means how many pods below the count that are allowed to exist during the change.
1:11:141 hour, 11 minutes, 14 secondsAnd by default, they are both twenty-five percent each.
1:11:171 hour, 11 minutes, 17 secondsSo if you have three replicas and default values in, maxSurge and maxUnavailable,
1:11:241 hour, 11 minutes, 24 secondsthen the controller will scale the new set by one, and it will wait for the pod to be ready. Then it will scale the old set down by one and again wait.
1:11:321 hour, 11 minutes, 32 secondsAnd it will keep repeating that until the new set has exactly three and the old set has zero. And there are two safety mechanisms here.
1:11:391 hour, 11 minutes, 39 secondsThe controller, which I mentioned, waits on something. So it waits on a property that we call as readiness.
1:11:451 hour, 11 minutes, 45 secondsSo a new pod does not receive any traffic until it says that it is ready.
1:11:501 hour, 11 minutes, 50 secondsSo if you have a broken image or something, then the only damage it can cause you is delaying the rollout. It cannot take the service down completely.
1:11:581 hour, 11 minutes, 58 secondsSimilarly, the old replica set, will be kept at zero replicas, but it will not be deleted. So if you want to roll back at any point, Then that can be done very easily. So here we have three replicas of the old version.
1:12:101 hour, 12 minutes, 10 secondsThen I set the new image And if you look at the status, one new pod is created, and it is waiting for it to be ready. Then one old pod is terminating now.
1:12:181 hour, 12 minutes, 18 secondsAnd again, the same thing.
1:12:191 hour, 12 minutes, 19 secondsIf you look at the middle pane, it shows the pods themselves changing one at a time. So the loop that ran here is new.
1:12:261 hour, 12 minutes, 26 secondsThere is no error anywhere, so both of the versions were active for about 30 seconds, which is exactly the mechanism which promises us zero downtime.
1:12:351 hour, 12 minutes, 35 secondsIt promises that our users will not see any kind of error while we are deploying the new version of our code. have mentioned this property of being ready multiple times now.
1:12:431 hour, 12 minutes, 43 secondsso where does this property come from? What do we mean when we say ready? Ready is just something that our own code exposes.
1:12:511 hour, 12 minutes, 51 secondsWe usually expose an API endpoint, something like /health or /status.
1:12:571 hour, 12 minutes, 57 secondsWhen that endpoint returns a successful response, like a 200 status code, then we will know that the server is running.
1:13:031 hour, 13 minutes, 3 secondsSo that is exactly what the controller checks when it checks for readiness.
1:13:071 hour, 13 minutes, 7 secondsThat's what it means when it says that our server is ready, and it checks the readiness by a mechanism that we call as probes.
1:13:141 hour, 13 minutes, 14 secondsWhat is a probe? It is check that the kubelet, the primary node of the cluster, it runs against our container on a schedule, and it can be something like run this command or get this path or open this TCP port, anything.
1:13:251 hour, 13 minutes, 25 secondsAnd primarily, there are three different kinds of probes.
1:13:281 hour, 13 minutes, 28 secondsFirst is the readiness probe, which decides whether the pod receives the traffic or not. If it fails, then the pod is removed from the service endpoints.
1:13:371 hour, 13 minutes, 37 secondsBut if it passes, then it is added back and nothing gets restarted anywhere. Then we have liveness probe, which decides whether the container is alive or not.
1:13:471 hour, 13 minutes, 47 secondsAnd if it fails the probe multiple times or enough number of times, then the kubelet will kill the container and restart it.
1:13:541 hour, 13 minutes, 54 secondsAnd lastly, we have the startup probe. What this does is it holds the other two probes in a blocked state until a process has actually finished starting.
1:14:031 hour, 14 minutes, 3 secondsLet's say if process takes a long time to start, it's a slow starting process, then this probe's responsibility is to hold the other two probes until the process is completely started. And there is a issue here.
1:14:151 hour, 14 minutes, 15 secondsSuppose we put a liveness probe on a workflow which involves the database.
1:14:201 hour, 14 minutes, 20 secondsNow, if for some reason our database gets slow, then the probe times out and the kubelet restarts the process, which was perfectly healthy.
1:14:271 hour, 14 minutes, 27 secondsAnd because of that pattern, every pod now restarts in a wave Because the database is slow, and because of all these restarts, it makes the database even slower.
1:14:361 hour, 14 minutes, 36 secondsAnd that is why liveness should only check if the process is stuck or not, and the readiness should only check whether the pod can currently serve or not.
1:14:451 hour, 14 minutes, 45 secondsOkay, now that we are in the orchestrator territory, when we talk about scaling, it
1:14:511 hour, 14 minutes, 51 secondscompletely eliminates all the steps, all the workflows, all the practices that we need to stick to while we are scaling.
1:14:591 hour, 14 minutes, 59 secondsSo the only thing now that we need to do if we want to scale out to multiple instances is just changing number.
1:15:051 hour, 15 minutes, 5 secondsFor example, we scale the deployment to ten by just changing the number in the file. And then the replica set, it sees that, and the controller, it starts seven more pods because we already had three.
1:15:171 hour, 15 minutes, 17 secondsThat's it. You don't have to do anything else.
1:15:191 hour, 15 minutes, 19 secondsIn fact, if you want to go even further, there is something called as horizontal pod autoscaler, which automatically changes the number of instances for you.
1:15:271 hour, 15 minutes, 27 secondsHow? It watches the average CPU across all pods, and when that number goes above a target that we have set, it'll add more pods.
1:15:351 hour, 15 minutes, 35 secondsAnd when it drops, it will remove the pods. And the minimum and maximum number, that is something that we can set beforehand.
1:15:411 hour, 15 minutes, 41 secondsThat's pretty much the basics of how Kubernetes works overall.
1:15:451 hour, 15 minutes, 45 secondsBut a question that a lot of people ask, and they should ask, is, do we actually need Kubernetes? And my opinion here, and this is the opinion that a lot of people
1:15:541 hour, 15 minutes, 54 secondshave, is you should always start small and scale out and make your infrastructure complicated with tools like Kubernetes as you earn it, as you grow more and more, as you add more and more users.
1:16:041 hour, 16 minutes, 4 secondsSo Kubernetes becomes a natural option instead of you defaulting it from the start. But what do we mean by starting small?
1:16:111 hour, 16 minutes, 11 secondsWith the first pattern that we talked about, one machine with something like systemd or a Docker Compose or maybe some kind of hosting platform.
1:16:181 hour, 16 minutes, 18 secondsor if you want to make it a little more scalable, in case you already have a lot of user traffic, then you can go for multiple machines with a tool like Kamal.
Chapter 13: Shipping a change safely: rolling, blue-green, canary
1:16:261 hour, 16 minutes, 26 secondsAt this point, we can run a service, and we can update it. Now coming back to the pipeline step, the last few stages of our pipeline. Here, you will come across two different phases.
1:16:351 hour, 16 minutes, 35 secondsFirst is continuous delivery. What that means is our code, our software, is always in a deployable state.
1:16:421 hour, 16 minutes, 42 secondsSo every change, every commit that you merge, it goes through the complete pipeline. And at any moment, someone can just press a button, and they can deploy our latest code to production without worrying about anything breaking.
1:16:551 hour, 16 minutes, 55 secondsAnd the second phase is continuous deployment, which means the button-pressing part that I just mentioned, that itself is also taken care
1:17:021 hour, 17 minutes, 2 secondsof by the pipeline. So every change that passes through all these checks, all the tests are passed, all the checks are passed, it automatically goes to production before anyone having to click any buttons.
1:17:131 hour, 17 minutes, 13 secondsAnd this happens multiple times a day.
1:17:151 hour, 17 minutes, 15 secondsAnd the first one, the continuous delivery, that is a technical concept and a technical property.
1:17:201 hour, 17 minutes, 20 secondsThe second one, continuous deployment, that is not as of a technical property, but it is a product decision. It is a business decision.
1:17:281 hour, 17 minutes, 28 secondsSo a team can have continuous delivery, but they can still choose to go for a weekly release into production, maybe because their customers want a change log
1:17:371 hour, 17 minutes, 37 secondsonce a week, or they have some kind of compliance needs which needs to be reviewed. There can be a lot of reasons like this.
1:17:421 hour, 17 minutes, 42 secondsBut you cannot have it the other way around, which means you cannot have continuous deployment without having the technical property of continuous delivery in the first place. Now let's come back to the zero downtime part.
1:17:541 hour, 17 minutes, 54 secondsWhen a new deploy happens, the old version has to be replaced with a new one.
1:17:581 hour, 17 minutes, 58 secondsSo the simplest way to achieve this is to recreate, which means you stop all the old instances and you start the new ones.
1:18:051 hour, 18 minutes, 5 secondsBut the problem with this is the gap that happens when you stop all the old instances and start all the new ones.
1:18:121 hour, 18 minutes, 12 secondsthe gap that happens there, it does not matter even if it is for few seconds. That is what we call as a downtime.
1:18:181 hour, 18 minutes, 18 secondsWhen none of our services are running, neither the old version or the new version, which means during these times, for a few seconds, if our front end is
1:18:261 hour, 18 minutes, 26 secondstrying to, make any request to our back end, which it most probably is, then it will throw error, maybe some kind of blank page, some kind of empty state, some unpredictable behavior that our users will notice.
1:18:381 hour, 18 minutes, 38 secondsthat is why the default option of a Kubernetes cluster is the rolling update that we just saw in the demo, where each copy is replaced one at a time, and everything is verified by the readiness check.
1:18:491 hour, 18 minutes, 49 secondsBut one issue that can happen in that strategy also, even if it promises zero downtime, is what we saw in the demo where both versions were running at the same
1:18:571 hour, 18 minutes, 57 secondstime. So if a request comes during that time, it can land in either of those versions. It can land on the old version or the new version.
1:19:041 hour, 19 minutes, 4 secondsSo a rolling update should only be used when you are fine with that property.
1:19:091 hour, 19 minutes, 9 secondsThe property where running both the old version and the new version is fine with you. We have another strategy which is called a blue-green strategy or a
1:19:161 hour, 19 minutes, 16 secondsblue-green deployment, which gives you the promise of zero downtime, along with the promise of only one version of your server running at time. So the best of both worlds.
1:19:241 hour, 19 minutes, 24 secondsWhat we do for this strategy is we run two complete production environments called blue and green, and they're just two random colors.
1:19:321 hour, 19 minutes, 32 secondsWe are just calling them blue and green. It can be any colors, but that is the standard. it has nothing to do with the colors. And blue is the one which is live, and it serves all the traffic currently.
1:19:421 hour, 19 minutes, 42 secondsAnd the new version of our code is deployed to a new instance, a new machine, which does not receive any user traffic. This is the instance that we call as green.
1:19:501 hour, 19 minutes, 50 secondsThen we perform some kind of test on the green instance, on the green deployment, and once we are satisfied, we switch the router.
1:19:561 hour, 19 minutes, 56 secondsSo all the traffic from then on, it goes to the green instance, and the blue one does not receive any user traffic at this point, and it holds the previous deployment of our server.
1:20:051 hour, 20 minutes, 5 secondsSo after switching the traffic, let's say after five minutes or ten minutes or some duration, we realize that this is causing some issue or some errors, then we can instantly roll back to the blue instance.
1:20:151 hour, 20 minutes, 15 secondsSo with this strategy, we have the best of both worlds, but the trade-off here is the cost. We pay for double the infrastructure, at least double the cost for as long as we run both the blue and green instances.
1:20:281 hour, 20 minutes, 28 secondsThen we have another strategy called Canary, which is kind of an A/B strategy. Suppose we deploy our new version of the code to one pod.
1:20:361 hour, 20 minutes, 36 secondsLet's say we have 10 pods, and we only deployed our changes to one pod, and then we route 10% of our user traffic to this pod, and the rest of the traffic is routed to the rest of the nine pods that we already have.
1:20:491 hour, 20 minutes, 49 secondsThen we monitor the metrics.
1:20:511 hour, 20 minutes, 51 secondswe monitor the numbers of our infrastructure, what is the error frequency, what is the latency, and all these metrics.
1:20:571 hour, 20 minutes, 57 secondsAnd we compare those numbers to our old versions, which all the nine pods are running. And if the numbers look normal, then we start widening the scope.
1:21:071 hour, 21 minutes, 7 secondsfrom 10%, we make it 20%, then 50%, then 75%, and then eventually 100%.
1:21:121 hour, 21 minutes, 12 secondsAnd if at any point the numbers start looking worse, then we can just reroute the traffic. And lastly, we have progressive delivery, which is basically just automating the Canary strategy.
1:21:221 hour, 21 minutes, 22 secondsWe have a controller which is responsible for widening the scope on a particular schedule. And how does it do it?
1:21:281 hour, 21 minutes, 28 secondsIt compares the same numbers that we talked about like a human would do, but it does it programmatically. We program it to do it.
1:21:351 hour, 21 minutes, 35 secondsIt compares the metrics at each step, and if at any point it fails the checks, then it rolls back. So far, we have a pipeline that pushes to a cluster.
Chapter 14: GitOps and Argo CD
1:21:451 hour, 21 minutes, 45 secondsBut there is a second strategy that we have available that a lot of large teams use, which is what we call as GitOps.
1:21:521 hour, 21 minutes, 52 secondsAnd the best way to define what is GitOps is through its properties, because it is more of a practice, more of a workflow than a singular tool.
1:22:021 hour, 22 minutes, 2 secondsFirst, the desired state of the whole system All the deployments, all the services, all the config maps, they should be written declaratively in files.
1:22:091 hour, 22 minutes, 9 secondsWhich means you only mention the end state. You do not mention step-by-step how to get there.
1:22:141 hour, 22 minutes, 14 secondsAnd those files should live inside Git, whether in GitHub, Bitbucket, GitLab, does not matter, in some Git provider, so that every change can be versioned, it can be reviewed, and it is reversible at any point.
1:22:251 hour, 22 minutes, 25 secondsThen an agent inside the cluster, it pulls all those files from Git, and it keeps updating the cluster, our infrastructure.
1:22:311 hour, 22 minutes, 31 secondsAnd every time you make a change directly in the infrastructure without making that change in your code file, then it will automatically detect that, and it will
1:22:401 hour, 22 minutes, 40 secondsautomatically correct that, bring your infrastructure back to the old state, making the code file the single source of truth.
1:22:471 hour, 22 minutes, 47 secondsAnd this is the most balanced setup that you will find as compared to the simplified setups of systemd in a Linux machine or Kamal tool with multiple
1:22:551 hour, 22 minutes, 55 secondsmachines versus the full-on Kubernetes cluster that is managed by humans, where pods, services, deployments, everything has to be configured, managed, and repaired in case an issue happens.
1:23:061 hour, 23 minutes, 6 secondsThis workflow, this GitOps practice, this is the perfect middle ground.
1:23:101 hour, 23 minutes, 10 secondsAnd once you implement it, every single deploy is just a pull request, which eventually changes the image digest of the container image.
1:23:171 hour, 23 minutes, 17 secondsAnd once you merge, that is the deployment of the cluster. the pipeline itself never contains any kind of cluster credentials. Why? Because it never touches the cluster in the first place.
1:23:271 hour, 23 minutes, 27 secondsIt only pushes the image and opens the pull request.
1:23:291 hour, 23 minutes, 29 secondsThat's all it does. And these agents that we have, these tools to enforce this GitOps practice, the most famous ones are ArgoCD and Flux.
1:23:371 hour, 23 minutes, 37 secondsThey themselves are the controllers in this context where we don't think about Kubernetes directly. So now we have our desired state in Git, in files, and the actual implementation of that state is in our cluster, and they are in perfect sync.
1:23:511 hour, 23 minutes, 51 secondsNow let's talk a little bit about environments.
1:23:531 hour, 23 minutes, 53 secondsEnvironments are basically where the pipeline's stages live, like development, staging, production, and so on.
1:24:001 hour, 24 minutesAnd as we discussed in the 12-factor video, each of these environments are just the same code, the same container image, but with different configurations.
1:24:091 hour, 24 minutes, 9 secondsAnd there are two practices here that I want to mention, two phrases that you will keep hearing. first a preview environment.
1:24:151 hour, 24 minutes, 15 secondsThis is a temporary environment that's created every time you open a pull request so that, you or whoever is reviewing the pull request, they can test the changes of
1:24:241 hour, 24 minutes, 24 secondsthat pull request in a dedicated environment, in a live environment, instead of just reading the code.
1:24:291 hour, 24 minutes, 29 secondsAnd once you merge that pull request or close the pull request, that environment is automatically destroyed.
1:24:341 hour, 24 minutes, 34 secondsThe second phase is promotion, which just means that you move the artifact, the binary, the executable that got produced from one environment to the next.
1:24:421 hour, 24 minutes, 42 secondsAnd usually here we have an approval gate where a human decides whether this should proceed to our development or staging or not, or our production or not.
1:24:511 hour, 24 minutes, 51 secondsThat's what we mean by promotion.
1:24:531 hour, 24 minutes, 53 secondsNow let's focus a little bit on the infrastructure, on the machines, because so far we have been talking about the deployment practices, the cluster, the scaling, and all those logic, which clearly run on top of machines.
1:25:051 hour, 25 minutes, 5 secondsSo someone manually set up the cluster, the EC2 hosts, the load balancer, the DNS records, the security groups.
1:25:121 hour, 25 minutes, 12 secondsSomeone had to go through the AWS console or the AWS CLI and set all of that up manually. Now it's time to ask, how do we make
Chapter 15: Infrastructure as code: Terraform, state, drift
1:25:221 hour, 25 minutes, 22 secondsmanaging our infrastructure also cheap, as cheap as we made our configuration, we made our deployment patterns, made our scaling patterns?
1:25:291 hour, 25 minutes, 29 secondsSo the question that we need to ask is, if we had to rebuild our infrastructure
1:25:351 hour, 25 minutes, 35 secondsfrom scratch with a completely new cloud account, let's say a completely new AWS account, and we only have one hour to set up, and the requirement is it has to be
1:25:461 hour, 25 minutes, 46 secondscompletely identical to our existing infrastructure setup, which has been done manually by someone, is that possible?
1:25:521 hour, 25 minutes, 52 secondsIt might be possible if the person who set up our whole infrastructure manually, they documented every single step on every single screen in some kind of document or
1:26:021 hour, 26 minutes, 2 secondssomething. But even then, it is very unlikely that they will be able to set the whole thing up under one hour without any mistakes, without getting stuck at any
1:26:121 hour, 26 minutes, 12 secondsstep. And if for some reason they don't have this document, then it is even more difficult. And if you don't even have the person who set it up, then it's almost
1:26:201 hour, 26 minutes, 20 secondsclose to impossible. Impossible in the sense not that we cannot set up a similar kind of infrastructure, but Setting the infrastructure exactly the same as the
1:26:301 hour, 26 minutes, 30 secondsexisting infrastructure with all the configs, with all the edge case handling, that is very difficult.
1:26:351 hour, 26 minutes, 35 secondsThat is why we have this practice that we call as infrastructure as code, which means the machines, the servers, the networks, the permissions, the
1:26:441 hour, 26 minutes, 44 secondsconfigurations of the infrastructure, all of them will be written in files, and they will be version controlled, and they'll be also stored securely.
1:26:521 hour, 26 minutes, 52 secondsAnd every time we make changes, all of that will be recorded in our version control system, something like GitHub.
1:26:571 hour, 26 minutes, 57 secondsAnd we'll have a tool which will read those files, and it will apply that exact
1:27:031 hour, 27 minutes, 3 secondsinfrastructure given a cloud account, say an AWS account or Azure account or GCP account. And it does not matter how many times we run the tool against these files on a account, it will always produce the same infrastructure.
1:27:161 hour, 27 minutes, 16 secondsAnd this is a huge scope infrastructure as a code.
1:27:191 hour, 27 minutes, 19 secondsBut primarily, we have three kinds of tools for three different kinds of responsibilities. The first one is provisioning, which is the one that we need to be familiar with and the one we'll most commonly use.
1:27:301 hour, 27 minutes, 30 secondsWhat this does is it creates the machines, it creates the networks, it creates the cloud services. Pretty much everything that we need.
1:27:371 hour, 27 minutes, 37 secondsAnd the most common tool that we have available here is Terraform, where we write all the resources that we want in Terraform blocks, and we run a plan command where we can review all the things that it will create in that plan.
1:27:501 hour, 27 minutes, 50 secondsAnd once it looks good to us, we can approve the plan. Then it will go ahead and it will apply those changes on our cloud account.
1:27:581 hour, 27 minutes, 58 secondsIt will create all the machines, all the service, and everything. Internally, it will use the cloud account APIs like AWS APIs, GCP APIs, Azure APIs to make all those changes, but you don't have to worry about that.
1:28:101 hour, 28 minutes, 10 secondsYou don't have to be familiar with all those APIs, all those configurations.
1:28:131 hour, 28 minutes, 13 secondsyou only need to know Terraform, the Terraform syntax and how to work with Terraform. And everything else is taken care of. And Terraform itself has gone through various licensing changes.
1:28:221 hour, 28 minutes, 22 secondsNow there is a completely open source forked version of Terraform, which is called OpenTofu, which does pretty much the same thing, but it is completely open source, not owned by any corporations.
1:28:331 hour, 28 minutes, 33 secondsthe second kind of infrastructure as a code tool that is available to us is configuration management.
1:28:391 hour, 28 minutes, 39 secondsWhat that means is, given a machine with a file or a script, you can install and configure pretty much everything that it needs to run instead of having to do that manually step by step.
1:28:491 hour, 28 minutes, 49 secondsAnd the most common tool that we have available for this category is Ansible.
1:28:531 hour, 28 minutes, 53 secondsAnd the third area is image baking, which means you build a machine image, kind of like a container image, with everything already installed.
1:29:011 hour, 29 minutes, 1 secondSo when you start a new machine from this image, everything is already installed and configured, and the moment it boots, everything is ready.
1:29:081 hour, 29 minutes, 8 secondsAnd the most famous tool in this category is Packer.
1:29:111 hour, 29 minutes, 11 secondsPacker is the one which builds the images, and we use the Cloud-init tool to run the first boot script. Since Terraform is the most relevant tool for us, where we want
1:29:221 hour, 29 minutes, 22 secondsto automate the provisioning of our machines, our networks, or our resources, that's what we'll talk about.
1:29:261 hour, 29 minutes, 26 secondsAnd Terraform has this concept which is called a state, which is a little confusing, so let's start with that.
1:29:321 hour, 29 minutes, 32 secondsWhen Terraform creates a machine from a block that we have written in the file, it has to remember that this block is that machine, and it will use the cloud provider's ID for that resource to remember that, to map that.
1:29:451 hour, 29 minutes, 45 secondsAnd once it has that ID, once the resource is created, it saves that into a state file. So when you run Terraform the next time, it reads that state file and it asks the cloud the current state of the resources.
1:29:571 hour, 29 minutes, 57 secondsAnd then it compares whatever it got from the cloud API with whatever it has in the state file. And the difference that it finds from that goes in the Terraform plan. A couple of notes here.
1:30:081 hour, 30 minutes, 8 secondsIf the state file gets lost for some reason, then Terraform's complete memory of our infrastructure is gone.
1:30:141 hour, 30 minutes, 14 secondsAnd because of that, it believes that since there is no state file, it means that no infrastructure currently exists.
1:30:201 hour, 30 minutes, 20 secondsSo it plans to create everything from scratch, even though everything is already configured in our infrastructure and we just lost the state file.
1:30:261 hour, 30 minutes, 26 secondsSimilarly, if two people try to run Terraform at the same time with two different copies of the state, then they will overwrite each other.
1:30:331 hour, 30 minutes, 33 secondsAnd that is why we always keep the Terraform state file in some kind of centralized remote store with a locking mechanism instead of storing it in our
1:30:411 hour, 30 minutes, 41 secondslocal laptops. And the third note is the state contains every single attribute that is given by our cloud infrastructure, including the secrets.
1:30:491 hour, 30 minutes, 49 secondsSo it is very important that the state file does not get committed into our Git or GitHub, and it is stored somewhere, ideally in some kind of protected and
1:30:581 hour, 30 minutes, 58 secondsencrypted way. One more word that you'll hear a lot in this context whenever talking about, Terraform is the word drift.
1:31:041 hour, 31 minutes, 4 secondsWhat that means is, let's say you have deployed your infrastructure using Terraform and everything is working fine. But some issue happens, and to debug that, you need some kind of urgent change.
1:31:141 hour, 31 minutes, 14 secondsSo instead of writing that change in Terraform and deploying your whole infrastructure again, what you do, you directly go to your AWS console or you use
1:31:211 hour, 31 minutes, 21 secondsAWS CLI and you make a change, let's say in your security group Now, what happens is in your Terraform file, it still contains the old state, and whatever
1:31:291 hour, 31 minutes, 29 secondschange that you perform directly in your cloud console, that is not in our Terraform configuration.
1:31:351 hour, 31 minutes, 35 secondsSo the next time the plan command runs, Terraform will see that this change exists in your infrastructure, but it is not in your file, which it will take it as we are trying to remove that.
1:31:461 hour, 31 minutes, 46 secondsSince for Terraform, whatever is in our code, whatever is in the state, that is the source of truth. And if it is not in our code, it means it has to remove that.
1:31:541 hour, 31 minutes, 54 secondsSo once you apply that plan, whatever change you made directly in the console, that will get removed.
1:31:591 hour, 31 minutes, 59 secondsHere, if you want to see that live, we run the plan first for two machines and a security group. And as you can see, there is nothing to change because the Terraform files and our AWS account, they agree with each other.
1:32:111 hour, 32 minutes, 11 secondsThere is no drift here. Now what we do, we try to make some change, and we try to open the port 22 to
1:32:171 hour, 32 minutes, 17 secondsthe outside world directly from our console, or in this case, CLI, which Terraform does not know about. and then we run Terraform plan again.
1:32:251 hour, 32 minutes, 25 secondsAnd you can see here there is one change, and Terraform here wants to close that port. Why? Because our file has no idea that we just did this directly in AWS.
1:32:341 hour, 32 minutes, 34 secondsAnd if we apply it, then the port is closed again.
1:32:361 hour, 32 minutes, 36 secondsAt this point, our service is running and any kind of changes that we are making, it is getting reflected in our services, in our deployments, and in our infrastructure. Now we need to talk about operations.
1:32:471 hour, 32 minutes, 47 secondsHow do we know what is working and what is not? How do we quantify that state? How do we give it a number?
1:32:531 hour, 32 minutes, 53 secondsHere we have a few metrics, and the first one is SLI, which stands for service level
1:32:591 hour, 32 minutes, 59 secondsindicator. This is a measurement of a property of our server which our users care about, because all these properties that we've been talking about, the
Chapter 16: Keeping it up: SLOs, on-call, incidents, postmortems
1:33:081 hour, 33 minutes, 8 secondscontinuous deployment, continuous delivery, the servers being cheap, and infrastructure as a code, all this is internal. These are all good practices.
1:33:161 hour, 33 minutes, 16 secondsThese are highly technical practices. But all of these things, they are still internal. They are for us, for engineers, for the company.
1:33:241 hour, 33 minutes, 24 secondsWhether we set up our server by hand or we automate it does not really matter to our users. They only care about the results.
1:33:321 hour, 33 minutes, 32 secondsWhat kind of results do they care about? One example of that metric is how many requests out of all the requests that are
1:33:391 hour, 33 minutes, 39 secondscurrently succeeding, or how many requests out of all requests are responding within three hundred milliseconds.
1:33:461 hour, 33 minutes, 46 secondsThese kinds of metrics, which is something that actually affects our users, which is not completely internal. That's what we call as SLI.
1:33:541 hour, 33 minutes, 54 secondsSimilarly, we have another metric called as SLO, which stands for service level objective. This is a little bigger concept than SLI, which means that it's a target
1:34:041 hour, 34 minutes, 4 secondsfor the SLI over a window, something like ninety-nine percent of requests succeeding over the last thirty days. SLO always involves a window.
1:34:131 hour, 34 minutes, 13 secondsAnd the last metric that we have is SLA, which stands for service level agreement, which is again another abstraction on top of SLI and SLO, where you make a contract
1:34:221 hour, 34 minutes, 22 secondswith your users or your customer, where you are betting on your SLI and SLO number, where you say something like, if ninety-nine point nine percent of our
1:34:311 hour, 34 minutes, 31 secondsrequests over the last thirty days were not successful, then we will give you this much refund, or we will extend your plan by these many months, or we will give you this amount of money.
1:34:411 hour, 34 minutes, 41 secondsSome kind of freebie, some kind of discount that you have to give to your clients, your users, or your customers if you are not able to stick to your promise which you made in the contract.
1:34:521 hour, 34 minutes, 52 secondsSo what does this ninety-nine percent mean? When you say ninety-nine point nine percent availability over the last thirty
1:35:001 hour, 35 minutesdays, it means you can only have forty-three minutes of failure in the entire month. Similarly, if you say ninety-nine point nine nine percent of
1:35:081 hour, 35 minutes, 8 secondsavailability, that means you can only have fifty-two minutes of failure or downtime in the entire year, which means only four and half minutes of downtime in the entire
1:35:191 hour, 35 minutes, 19 secondsmonth. So every time you add a extra nine in the end, you are promising ten times more to your customer.
1:35:251 hour, 35 minutes, 25 secondsSo if your objective is ninety-nine point nine percent, it means that zero point one percent of failure is allowed.
1:35:311 hour, 35 minutes, 31 secondsSo usually what teams do, they make that allowance, the allowance of failure, the zero point one percent of failure as a budget, which means, let's say you have
1:35:391 hour, 35 minutes, 39 secondszero point one percent of failure budget in your entire month, and that is something that can actively be tracked in your project because it is a number, which is your error budget.
1:35:481 hour, 35 minutes, 48 secondsAnd since we are actively tracking it, we save that like any other resource, because you make a budget so that you can plan your savings and your expenditures
1:35:571 hour, 35 minutes, 57 secondsaccordingly. Similarly here, we save that budget for, let's say, our deployments or our maintenance windows or some kind of expected failure or some experiment that
1:36:071 hour, 36 minutes, 7 secondswe plan to run or some kind of risky migration that we are planning, all this stuff. That budget does not really give us the freedom to be careless with our code.
1:36:161 hour, 36 minutes, 16 secondsIt just gives us a very few short windows where we can let some genuine failures
1:36:211 hour, 36 minutes, 21 secondshappen. So in a team, usually in large teams, they track this budget, and as long as there is still some amount that is left in the budget, they can do the deployments as fast as possible, multiple times day.
1:36:331 hour, 36 minutes, 33 secondsthey can ship as fast as possible.
1:36:351 hour, 36 minutes, 35 secondsBut once they're over this budget, let's say it is the twenty-third of this month and your budget of forty-three minutes of downtime is already over because of some kind of failure that happened yesterday, then what happens?
1:36:461 hour, 36 minutes, 46 secondsThe team has to freeze any kind of deployments until the budget recovers, which means till the end of this month.
1:36:521 hour, 36 minutes, 52 secondsAnd all the effort, all the time will go towards reliability, ensuring that our infrastructure, our service is as reliable, as stable as possible during
1:37:001 hour, 37 minutesthis whole time. one more concept here is when one of these indicators that we talked about, service indicators, it drops.
1:37:061 hour, 37 minutes, 6 secondsSince we are now quantifying it, now we are giving it a number, we can actually track it. We can actually measure it.
1:37:121 hour, 37 minutes, 12 secondsSo once any of these indicators drop, there has to be someone who is responsible to take a look at that, to check what is happening, how to debug that, how to fix the issue, and we call that person as the on-call person.
1:37:251 hour, 37 minutes, 25 secondsAnd that comes from this practice which we call as on-call rotation, where, let's say, you have a team of three engineers, and if you are following this on-call
1:37:341 hour, 37 minutes, 34 secondsrotation practice, then every week one engineer is assigned to be the on-call person, and that engineer will be given the responsibility to respond to any kind of paging. What is paging?
1:37:441 hour, 37 minutes, 44 secondsPaging is just an old term.
1:37:461 hour, 37 minutes, 46 secondsPreviously, we used to have these devices called pagers before all our mobile phones got very popular, and these pagers were used to notify people in case of emergencies, schedules, appointments, and all that stuff.
1:37:561 hour, 37 minutes, 56 secondsSo we still use that term, but we don't really carry an actual paging device. You still use our, mobile phones.
1:38:031 hour, 38 minutes, 3 secondsBut we have these paid services for incident management or for paging, where we install the app in our phone or in our laptop, and when the indicator drops or some issue happens, Then we get an urgent notification in our phone.
1:38:161 hour, 38 minutes, 16 secondsThat's what we call as paging.
1:38:171 hour, 38 minutes, 17 secondsSo usually one engineer is assigned this responsibility every week, and along with that, a second engineer is also kept as backup in case the first engineer is not able to respond for some kind of personal emergency or network unavailability.
1:38:311 hour, 38 minutes, 31 secondsIn those scenarios, we always have a backup.
1:38:321 hour, 38 minutes, 32 secondsAnd this page that comes when an indicator drops, that is only possible because of our observability setup.
1:38:381 hour, 38 minutes, 38 secondsIf you have watched the observability video, you'll know what I'm talking about, what is an alert, how does it trigger, and the whole discussion around that.
1:38:461 hour, 38 minutes, 46 secondsSo basically, we have all these alerts configured for cases where something like if our CPU utilization rate goes above ninety percent, then send an alert to my Slack. Similarly, we can also set up our paging alerts.
1:38:581 hour, 38 minutes, 58 secondsAnd usually, when a paging alert turns into an outage, when there are too many errors, or users are not a-able to access our service, or people are seeing blank pages, these are the events that we call as outage.
1:39:111 hour, 39 minutes, 11 secondsWhen this happens, we usually follow a small structure, which we call as incident response or incident management.
1:39:171 hour, 39 minutes, 17 secondsWhat happens here is one person is the incident commander, which is just a fancy name, but their responsibility is not to fix the issue.
1:39:251 hour, 39 minutes, 25 secondsThey have a very high-level idea about the effects of that issue, the symptoms of that issue, what may be causing it, and the overall idea.
1:39:331 hour, 39 minutes, 33 secondsBut they don't actually work on it.
1:39:351 hour, 39 minutes, 35 secondsSomeone else, some other engineer, they are the ones who is actually fixing the issue. And then there is one more person who is the communicator, whose
1:39:421 hour, 39 minutes, 42 secondsresponsibility is to update the status page, because mostly infrastructure companies or dev tool companies, in fact, most companies have a public status page
1:39:521 hour, 39 minutes, 52 secondswhere you can track live how is the infrastructure working, how is the services are working, and so on.
1:39:581 hour, 39 minutes, 58 secondsSo it is this person, the communicator's responsibility to update that status page and also update the internal managers of the company about what is going on, what is the current status, and so on.
1:40:091 hour, 40 minutes, 9 secondsWe have this structure so that the person or the people who are actually working on fixing the issue, they don't have to do the communication.
1:40:161 hour, 40 minutes, 16 secondsThey don't have to waste their time on communication. They can focus all their energy on fixing the issue.
1:40:211 hour, 40 minutes, 21 secondsAnd the other people, the communicator, the incident responder, they take care of answering the questions or communicating to the internal management team and the
1:40:291 hour, 40 minutes, 29 secondspublic and so on. And usually, we also have a document, the incident response document, which records the whole timeline of when exactly something happened, what
1:40:381 hour, 40 minutes, 38 secondswere the symptoms of that, what are the things that we tried, what is the result of that, and everything about the outage.
1:40:441 hour, 40 minutes, 44 secondsAnd in scenarios of outage, the first goal that people have is not to find the root cause of that issue.
1:40:521 hour, 40 minutes, 52 secondsIt is first to stop the issue from causing any more damage, which means trying things like rolling back the previous deployment or turning off a feature flag or disabling
1:41:011 hour, 41 minutes, 1 seconda particular feature so that the services are back as they were before an hour or so. Once the services are back, then they can focus on finding the root cause, fixing it, and releasing a proper deployment.
1:41:131 hour, 41 minutes, 13 secondsAnd once the outage is over, once everything is back to stable and normal, and the root cause is found, the practice is to release a document, and we call this document as a postmortem.
1:41:221 hour, 41 minutes, 22 secondsThis is also an extension of the document that you mentioned, where the whole timeline, all the attempts, and everything is recorded. In this postmortem, everything is documented.
1:41:301 hour, 41 minutes, 30 secondsWhat exactly happened, the minute-by-minute timeline of the symptoms and the attempts and the effects of all the fixes. What is the impact on our users?
1:41:391 hour, 41 minutes, 39 secondsAll the percentage of users that got affected, that did not get affected, and all the stuff. And it also, of course, records what exactly caused it, the root
1:41:481 hour, 41 minutes, 48 secondscause of the issue. Because at this point, the root cause is expected to be found before you publish the postmortem.
1:41:541 hour, 41 minutes, 54 secondsAnd also, what are the next steps that is planned so that this particular issue never happens again. If you want to take a look at an actual postmortem document,
1:42:021 hour, 42 minutes, 2 secondsthis is a document from Cloudflare for their outage that happened last year November, where some kind of permission change in a database, it caused a query to return duplicate rows, which caused a configuration file to grow double in size.
1:42:151 hour, 42 minutes, 15 secondsAnd the software that read that file, it had a size limit, and because of the double size and the size limit, it failed.
1:42:221 hour, 42 minutes, 22 secondsAnd here you can see the timeline, the impact table, and the causes and the actions, all of that.
1:42:271 hour, 42 minutes, 27 secondsAnd in this whole thing, one interesting pattern that you'll notice is no person is named here. No person is blamed here.
1:42:331 hour, 42 minutes, 33 secondsThis is what we call as a blameless culture, and it is not because they are good people. It is important that you have a blameless culture, a blameless workflow, so that you can avoid more issues in future.
1:42:441 hour, 42 minutes, 44 secondsFor example, if in this whole postmortem, they actually blamed the person, okay? Like this person typed this command wrong, which caused the whole incident.
1:42:531 hour, 42 minutes, 53 secondsIf that happens, then you will never find out why exactly that person typed the wrong command. What made them think that it is the right command?
1:43:021 hour, 43 minutes, 2 secondsBecause at the end of the day, every software failure is a human failure, and if you do not understand why a failure happened from that human's perspective, then you cannot prevent it in the future.
1:43:131 hour, 43 minutes, 13 secondsSo it is extremely important that you have a blameless culture, and you only blame systems and never the humans.
1:43:201 hour, 43 minutes, 20 secondsThere are a few very useful operating principles that you will see in most of these postmortems if you read them.
1:43:251 hour, 43 minutes, 25 secondsSome of the useful ones are design for failure, which means always assume that every machine and every dependency that you have will at some point fail, and you
1:43:341 hour, 43 minutes, 34 secondshave to build your service, you have to write your code in a way that it survives that crash, it survives that outage.
1:43:401 hour, 43 minutes, 40 secondsThen always keep deployment as simple as possible, which means streamlining your whole deployment pipeline to files and configurations instead of manual setup, which we have already learned about.
1:43:521 hour, 43 minutes, 52 secondsThen make one change at a time, which is again, something that we have already talked about. So when something breaks, you know exactly what changed and what is probably the thing that caused it, and the fix is almost instant.
1:44:041 hour, 44 minutes, 4 secondsSo everything so far has been about surviving failure.
1:44:071 hour, 44 minutes, 7 secondsThen we have another concept in DevOps, which is called chaos engineering, where we cause failure on purpose.
1:44:141 hour, 44 minutes, 14 secondsWe try things like killing a pod in production during business hours, where we monitor the replica set and we check whether it is replacing it with a new pod
1:44:231 hour, 44 minutes, 23 secondsor not. Then we also try taking a machine out and we see the pods actually rescheduling the whole thing.
1:44:301 hour, 44 minutes, 30 secondsOr we add latency to a dependency and we see whether the timeouts are triggering or not. And the point of doing all these experiments, all this stress testing, is
1:44:391 hour, 44 minutes, 39 secondsto find out whether all these safety mechanisms that we have configured, we have installed, they're actually working or not.
1:44:471 hour, 44 minutes, 47 secondsWe do not want to find out one of them are not working when an actual outage happens.
1:44:511 hour, 44 minutes, 51 secondsSo we intentionally try to attack our system once in a while to see whether when an actual outage happens, our system is ready to recover from that or survive from
1:45:001 hour, 45 minutesthat or not. So here you can see there are three pods running and we go ahead and delete one, and it is terminating and already replacing with a new one, which is already pending here.
1:45:091 hour, 45 minutes, 9 secondsAnd now it's recreating and it's running. This is the kind of reliability that we want in our system.
1:45:141 hour, 45 minutes, 14 secondsOne more thing about the artifact that I want to cover here is the container image that we talked about, where does the code in the image actually come from?
1:45:231 hour, 45 minutes, 23 secondsOf course, some of that is our code, which we copied when we were building that image. But the other part, the base layer on top of which we dumped our code, that
1:45:321 hour, 45 minutes, 32 secondsis not our code. Either it is the base image or the language runtime or all the hundreds of packages that we installed using npm install or go mod download.
Chapter 17: Trusting what you ship: the supply chain and xz
1:45:421 hour, 45 minutes, 42 secondsAll those are places where someone else's mistake can cause our service
1:45:481 hour, 45 minutes, 48 secondssome damage. And the phrase that we use here to explain this scenario is software supply chain. And in software supply chain, two kinds of failures are very
1:45:571 hour, 45 minutes, 57 secondscommon. First, either a dependency completely disappears or changes and a package that is pulled from the registry, it breaks thousands of builds, or a dependency is poisoned.
1:46:071 hour, 46 minutes, 7 secondsWhat do we mean by that?
1:46:081 hour, 46 minutes, 8 secondsFor example, in 2024, a compression library that most of the Linux systems depend on, it shipped a backdoor.
1:46:151 hour, 46 minutes, 15 secondsSo what happened? Since it was inserted into the release tarball, not into the source repository, not in the code, but in the release pipeline, all the reviewers that were reviewing the code, they did not see the issue.
1:46:251 hour, 46 minutes, 25 secondsBut when building from the tarball, people eventually got the backdoor. So what is the solution here? Which we have already seen.
1:46:311 hour, 46 minutes, 31 secondsAlways try to pin every dependency and every base image that you're using in your Dockerfile, in your dependency manifest, whether it is package.json, go.mod, requirements.txt, everywhere.
1:46:421 hour, 46 minutes, 42 secondsPin a specific version.
1:46:441 hour, 46 minutes, 44 secondsNever try to use things like latest or whatever is available, which will keep changing across different deployments.
1:46:491 hour, 46 minutes, 49 secondsOne more thing you can do is, as we saw previously, always try to run a scanner which checks for known vulnerabilities of all your dependencies from a public database. Okay, now we have talked enough about a lot of concepts.
1:47:011 hour, 47 minutes, 1 secondWe tried to cover as many topics as possible in this one video.
1:47:061 hour, 47 minutes, 6 secondsAnd to be honest, the point of this video was not about teaching you DevOps or teaching you AWS infrastructure or teaching you about all the CI/CD pipelines, how to configure them, how to work with them.
1:47:171 hour, 47 minutes, 17 secondsThe point of this video was to give you a mental model of all the things that you should know before you start learning about them, so that whenever
Chapter 18: The whole picture, end to end
1:47:271 hour, 47 minutes, 27 secondssomeone mentions or whenever you read an article or read something in a documentation about any of these concepts that we covered, you're not completely
1:47:351 hour, 47 minutes, 35 secondsclueless. You have enough knowledge so that you have a very rough idea what it is talking about. Then You can do your own reading to know more about that concept.
1:47:461 hour, 47 minutes, 46 secondsAnd of course, it is impossible to teach DevOps or teach infrastructure in one video. Even if you make it 50 or 60 videos, it is still impossible because how big the whole ecosystem is.
1:47:551 hour, 47 minutes, 55 secondsSo here in this video, we tried to cover enough number of topics in brief so that as a backend engineer, you are not completely clueless about how the cloud infrastructure, how the DevOps practices actually work.
1:48:101 hour, 48 minutes, 10 secondsYou now should have a very basic understanding of how everything works. Your understanding of the systems does not end with backend.
1:48:181 hour, 48 minutes, 18 secondsWe tried to extend it a little bit more towards the infrastructure with this video.

Sync to video time
```
