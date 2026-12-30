# Video 17 — Production-grade Configuration Management

- Creator: Sriniously.
- Playlist entry/source label: 17 / 17 (matched to the supplied playlist inventory and transcript content).
- Individual video URL/ID: not supplied with this transcript; not inferred.
- Playlist: https://www.youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1
- Listed duration: 36:14 (owner-supplied playlist metadata).
- Provenance: text copied from the owner's attached `Pasted text.txt` (attachment `19381968-6c7b-4ca6-9956-a6256e40564b`), including 8 chapter labels and timestamps.
- Status at intake: received; technical/source review is tracked separately in [the research ledger](../backend-phase140.md).
- Preservation: original supplied transcript text below, including automatic-caption wording, timestamp artifacts and possible errors. No audio/video verification or technical correction is implied. This source record is not a PrepStack lesson and is not included in Knowledge/RAG exports.

## Supplied transcript

```text
Chapter 1: Introduction to config
0:000 secondsConfig or configuration management. If we go by the definition then we can say that config management is the systematic
0:088 secondsapproach to organize or store or access or basically maintaining all the settings. This is the key word here. All
0:1717 secondsthe settings of our backend app. So you can think of this as a DNA of your
0:2424 secondsapplication. It decides how your code runs in different different environments. When you say configuration
0:3232 secondsmanagement to most people then the first impression that we get the first idea that hits our mind is storing some kind
0:4141 secondsof database passwords the secure connection URL of our database or things like secure authentication keys secret
0:5050 secondskeys for your JWT secrets etc etc or any API keys of external services like say
0:5757 secondsyour email delivery service storing API keys for external services like that.
1:021 minute, 2 secondsThose are the things that comes to our mind whenever we talk about config management. But thinking like that
1:091 minute, 9 secondsmisses a lot of scope in configuration management because that's like saying a car is just about the engine. Engine is
1:161 minute, 16 secondsdefinitely the most important part of a car but you're still missing out the 90% of the other features of a car. So
1:241 minute, 24 secondssimilarly configuration management it it has a lot of other things starting from how your application starts up, how it
1:311 minute, 31 secondsconnects to external services, how it behaves depending on different different environments, what does it log, whether
1:381 minute, 38 secondsit logs or not and where it logs and where does it send all the details about
1:451 minute, 45 secondsyour metrics, the performance metrics, your business metrics and things like
1:511 minute, 51 secondswhich features are we enabling for this version of the deployment and which features are going to be disabled and
2:002 minutesfor which users we are enabling which features etc. There is a lot of scope for config management and in this video
2:082 minutes, 8 secondsI want to touch upon what are the different things we care about what are the different things we think about whenever we talk about config management
2:172 minutes, 17 secondsit's not just limited to your database URL or your secret keys it affects a lot of behaviors important behaviors of your
2:252 minutes, 25 secondsbackend application so definitely an important topic to discuss here so let's say you are building an e-commerce
Chapter 2: E-commerce example
2:332 minutes, 33 secondsplatform. You're building an e-commerce platform and if you are working on the back end of an e-commerce platform then
2:412 minutes, 41 secondsyour configuration might include some of the things like what are the timeout details, what is the host, what is the port, what is the username, what is the
2:492 minutes, 49 secondspassword etc etc all the connection details of our database. It might also have your payment processor API keys.
2:582 minutes, 58 secondsLet's say you are using stripe then you might have your stripe API keys there.
3:033 minutes, 3 secondsAlso your feature flags. What are the feature flags that we are enabling for this deployment and what are the
3:103 minutes, 10 secondsfeatures that we are keeping disabled for this deployment. And these feature flags let's say they control we built a
3:193 minutes, 19 secondsnew checkout flow in our e-commerce platform and using a particular feature flag we can control that whether we are still using the old checkout flow or we
3:283 minutes, 28 secondsare using the new checkout flow and we can also conditionally enable the new checkout flow for some users and the old checkout flow for some other users. So
3:373 minutes, 37 secondswe use feature flags for these kinds of instances. You might also have performance tuning parameters like what
3:453 minutes, 45 secondsare we keeping our connection pool size connection pool that we use for our database connections. Also security
3:523 minutes, 52 secondssettings like what is session timeouts whether it is 30 seconds 60 seconds and we can also store things like business rules. Business rules for an e-commerce.
4:044 minutes, 4 secondsIt might contain things like what is the maximum amount of order for a user and
4:134 minutes, 13 secondseach of these different configuration that we talked about starting from database connection details to payment processor API keys to feature flags to
4:224 minutes, 22 secondsperformance tuning parameters and security sessions security settings like session timeout settings and also
4:294 minutes, 29 secondsbusiness tools. All these different different configurations have different different characteristics. Some of them are sensitive. Some of them are supposed
4:384 minutes, 38 secondsto be kept in secret. We are not supposed to leak them and they might cause a lot of damage. They might cause
4:444 minutes, 44 secondsa lot of loss. And some of them are not secretive but they impact they control
4:524 minutes, 52 secondshow our application behaves while it is running. Also some of them might change frequently and some of them let's say
5:015 minutes, 1 secondthey change once a month or once a quarter etc. And some of the configurations may stay the same for all
5:105 minutes, 10 secondsour environments in our development environment in our staging environment and in our production environment and some of the configs they'll be different
5:185 minutes, 18 secondsdepending on which environment that we are running our application. In all of this there is one challenge which is
Chapter 3: Challenges in modern systems
5:265 minutes, 26 secondsdistributed systems. Most of our modern applications all our modern backends they don't run in isolation anymore.
5:365 minutes, 36 secondsMost of them are now part of a complex distributed system. A system consisting of multiple services databases caches
5:435 minutes, 43 secondslike radius etc or message cues or third party integrations or authentication or
5:505 minutes, 50 secondsemails and a lot of things. And all these different different integration points where we are connecting a separate service to our main back end.
6:006 minutesThey all require configuration. Your back end obviously it needs to know how to connect to these services. But on top of that, it also needs to know how to
6:086 minutes, 8 secondshandle failures, how to optimize performance and how to maintain security depending on different environment, depending on different settings and
6:166 minutes, 16 secondsdepending on different configs that we can control from different different sources that we will soon talk about.
6:236 minutes, 23 secondsAnd this is the reason the reason that most of our modern backends they run on distributed systems. This is why
6:306 minutes, 30 secondsconfiguration management becomes an important part of your application. And if you don't have a systematic approach,
6:376 minutes, 37 secondsif you don't have a dedicated pipeline, if you don't have a dedicated strategy to manage your config, you will end up with what we call as configuration
6:466 minutes, 46 secondschaos. Configuration chaos basically means that instead of controlling some configs from a centralized point, you
6:546 minutes, 54 secondshave hard-coded values scattered throughout your codebase. And you also have inconsistent behavior across different different environments. You
7:037 minutes, 3 secondsalso have security vulnerabilities from exposed secrets and debugging your application becomes a nightmare because
7:107 minutes, 10 secondsyou cannot really reproduce these issues because you don't have a centralized way of managing your config. So you don't
7:177 minutes, 17 secondsreally know what exactly happened and what particular config caused a particular issue, what particular config caused a particular break in production.
Chapter 4: Sponsor: Sevalla
7:287 minutes, 28 secondsThe stakes are pretty high for backend engineers these days since they handle the core business logic and data is
7:367 minutes, 36 secondspretty much the most important part of any platform any enterprise. So if you think about it, a misconfigured front
7:447 minutes, 44 secondsend, it might show let's say a wrong feature, a wrong dialogue which it's it's not supposed to show or it might
7:537 minutes, 53 secondsredirect to a wrong route. But a misconfigured backend, it can cause a lot of damage. It can expose customer
8:018 minutes, 1 seconddata. It can process payments incorrectly or it can bring down your entire platform if some important part
8:108 minutes, 10 secondsof it is affected by it. Since backend systems run in diverse environments, different cloud providers, different
8:178 minutes, 17 secondsonremises servers and containers and serverless functions and edge functions
8:248 minutes, 24 secondsand all have their own requirement of different different configurations.
8:288 minutes, 28 secondsSince we are talking about cloud providers, let me tell you a little bit about the sponsor of this video which is Savala, a platform as a service provider
8:388 minutes, 38 secondsand you can deploy your applications, your databases and your object storage, your deployment pipelines and you name
8:468 minutes, 46 secondsit. If your team is paying per seat pricing in other platform as a service providers for your hosting needs, you are literally throwing your money away.
8:578 minutes, 57 secondsI'll show you how you can save $300 per month while actually getting a
9:049 minutes, 4 secondsbetter infrastructure and support. So this is the math. If we take a look at this platforms like Render, they charge
9:129 minutes, 12 secondsaround $29 per month. And if let's say we talk about Railway, they charge around $20
9:229 minutes, 22 secondsper month. and platforms like Netifi, they want $19 per team member. So if you
9:309 minutes, 30 secondsare a 5% dev team, that's around $145 to $290 monthly just for the privilege
9:399 minutes, 39 secondsof collaboration. And let's say your team is doubled. You have now 10 developers. Now you're looking at
9:459 minutes, 45 secondsmonthly $290 to $580 monthly just for the seat fees. You have other cloud
9:529 minutes, 52 secondshosting fees. Just for the seed fees, you are paying almost $500 per month before you even deploy a single app. If
10:0110 minutes, 1 secondyou can feel the frustration, then you can definitely check out Seala. They don't have any seatbased pricing. Seala
10:0810 minutes, 8 secondsis basically a Kinsta product. Kinsta, these guys have been around for a long time. They are one of the most famous
10:1610 minutes, 16 secondshosting platforms when we are talking about WordPress. And seala is their latest offering. Since they already had
10:2310 minutes, 23 secondsthe infrastructure for all their hosting needs, they have created this product called seala. And the interesting thing about this platform is they don't have any seedbased pricing. Absolutely zero.
10:3410 minutes, 34 secondsYour entire team gets full access whether you have two developers or 200.
10:3910 minutes, 39 secondsBut just because your costs have come down, do not assume that you are going to get lesser quality. Seala uses GCP
10:4810 minutes, 48 secondsbehind the scenes and the premier tier networking of GCP and it runs Kubernetes
10:5410 minutes, 54 secondsbehind the scenes with 25 data centers around the world with 99% SLA. They also
11:0111 minutes, 1 secondhave an integrated cloudflare offering which has around 260 plus points of presence around the world offering you
11:0911 minutes, 9 secondsthings like edge CDN DOS protection and edge caching global load balancing and a lot of things that cloudfl natively
11:1811 minutes, 18 secondsbrings. You get enterprise reliability without paying for the enterprisegrade pricing. Sealasa supports more than 20
11:2511 minutes, 25 secondsprogramming languages through Nyx packs which is more resource efficient than traditional build packs. You get automatic deployments using GitHub,
11:3211 minutes, 32 secondsGitLab, Bitbucket, whatever version control system that you are using in your team and also zero downtime Kubernetes health checks throughout your
11:4111 minutes, 41 secondsapplications. You get features like hibernation pause for your development environments and horizontal scaling for all your production traffic spikes. But
11:5011 minutes, 50 secondsunlike most platforms, Seala has a human monitoring system. Their support team actually monitors your deployments. If
11:5711 minutes, 57 secondsyou are facing a lot of errors and facing a lot of challenges in your deployments, they reach out to you to help you out and help your team out.
12:0712 minutes, 7 secondsThat's not something you'll see in a lot of platforms. They also have a lot of compliance checks. You have sock 2, you have ISO, GDPR, CCPA, does not matter
12:1612 minutes, 16 secondswhat your compliance needs are, they're already there. So if that sounds interesting to you, check out Savala and
12:2312 minutes, 23 secondsyou'll get $50 credits to try out different applications, database hosting, object storage, whatever your
12:3012 minutes, 30 secondsneeds are. You can calculate your team's current seatbased cost and see how much you'll save as compared to other platforms. Your CFO will definitely love
12:3912 minutes, 39 secondsthe budget relief and your developers will love the simplicity of the platform. So what are the different types of configuration that we are
Chapter 5: Types of configuration
12:4712 minutes, 47 secondstalking about here? Because not all configurations are created equal and understanding the different types of
12:5512 minutes, 55 secondsconfiguration data is very important for choosing the storage mechanism, the security measures and the access
13:0213 minutes, 2 secondspatterns, who can access and what environments a particular configures should be accessible. So let's talk about what are the different types of
13:1113 minutes, 11 secondsconfiguration, what do they look like, where do they actually get used. The first one is our most common kind of
13:1813 minutes, 18 secondsconfig which is the application settings. Application settings is the most common kind of config that you will
13:2613 minutes, 26 secondssee in most backend apps and this basically includes our log level and
13:3313 minutes, 33 secondsthings like our port which port the backend application is going to run on our connection pool size our timeout
13:4213 minutes, 42 secondsvalues. timeout values like if you have an HTTP request then how long the server
13:4913 minutes, 49 secondsshould wait for the request to get completed. So if you set a timeout value for 60 seconds and let's say you
13:5713 minutes, 57 secondsinitiate a request which generates an AI image, your back end generates an AI image and sends it back to your front
14:0514 minutes, 5 secondsend in base 64 format and the AI image generation takes let's say around on average 80 seconds. So if your server
14:1414 minutes, 14 secondstimeout is 60 seconds then your request is going to get dropped. you will get a status code of 504 timeout status.
14:2514 minutes, 25 secondsSimilarly, log level in usually when we are developing our application on development environment, we set the log
14:3314 minutes, 33 secondslevel to debug so that we can actually see and we can actually differentiate between different different logs when we
14:4014 minutes, 40 secondsare creating the application when the application is running on our local environment. And when we go to production then we change the log level
14:4914 minutes, 49 secondsto info so that we don't clutter a lot of logs in our valuable production logs.
14:5514 minutes, 55 secondsSame port usually we run our back end app in local 8080 and depending on your production setup whether you are using
15:0215 minutes, 2 secondsVPS or Kubernetes you might have different different ports. Same way connection pool size for our database connections or our database operations.
15:1215 minutes, 12 secondsMost backend apps use this technique called connection pooling. Connection pooling helps us optimize database connections. So we can also configure
15:2115 minutes, 21 secondswhat is the maximum connection pool size that we want to have. So these are some of the common application level settings that you will see in pretty much all the
15:3015 minutes, 30 secondsdifferent kinds of backends. Next up, what do we have? Second, we have database. Database config. Now, database
15:3915 minutes, 39 secondsconfig basically includes all the details your application needs to connect to your database. This will
15:4615 minutes, 46 secondsinclude the host where your database is running on, the port of your database,
15:5315 minutes, 53 secondsthe username of your database, the password and the name of your database.
16:0116 minutes, 1 secondAll these different different parameters combined you can create a connection URL and that URL can be used when your
16:0816 minutes, 8 secondsapplication is running to connect to your database. It might also have other parameters things like timeouts how long
16:1616 minutes, 16 secondsyour database query should run for before it times out. Moving on the third
16:2316 minutes, 23 secondstype of config that we can have is external services. Now external services
16:3016 minutes, 30 secondscan be a lot of different types. If you are using emails then you might have an email provider like Mailchimp or
16:3916 minutes, 39 secondssomething model like resend. Does not matter what provider that you use.
16:4416 minutes, 44 secondsYou'll most probably have some kind of API key in your config that you will need to send the emails to initiate the client. Similarly, if you are using any
16:5316 minutes, 53 secondskind of payment processor, let's say Stripe, then you might also have a Stripe API key. Or if you are using for
17:0217 minutes, 2 secondsauthentication, if you are using something like clerk, then you'll also have a clerk API key. So all these different different services that we call as external services, they also
17:1117 minutes, 11 secondshave their own configuration needs and you'll also need to cater to that. Then the next type we have is feature flags.
17:1917 minutes, 19 secondsFeature flags. Feature flags exist so that we can dynamically enable or
17:2617 minutes, 26 secondsdisable particular features of our application. So as earlier I gave an example you are building an e-commerce platform and you have an checkout flow.
17:3617 minutes, 36 secondsYou have a checkout flow where we have all the order details here and here there's the payment details and proceed to payment. Something like this. And now
17:4617 minutes, 46 secondsyou're building a new checkout flow. And for that you are using a different API and you don't want to roll out this new checkout flow for all your users. You
17:5417 minutes, 54 secondswant to do some kind of AB testing with it. You want to only enable this feature for a particular segment of your user depending on the location of the users.
18:0418 minutes, 4 secondsYou let's say you only want to enable this feature for people who are from US and you want to keep it disabled for
18:1118 minutes, 11 secondspeople who are from India. If you have requirements like that, we use feature flags for dynamically enabling or disabling features in our application.
18:2218 minutes, 22 secondsSo feature flags also need some kind of config management. So that's the fourth category. Apart from that we also have
18:3018 minutes, 30 secondsother types things like let's say infra config all your devops related configs
18:3718 minutes, 37 secondsand let's say your security config your JWT secret your session secret anything related to security that your
18:4618 minutes, 46 secondsapplication is impacted from then we also have performance tuning performance tuning parameters so if your back end is
18:5618 minutes, 56 secondsbuilt with something like go or go line then you can set different different environment variables like the maximum
19:0319 minutes, 3 secondsnumber of CPUs etc etc then also we have business rules different logic related rules that you want to enforce on
19:1019 minutes, 10 secondsapplication level but you want to centralize that config so that's when we use business rule related config management so that's pretty much all
19:1819 minutes, 18 secondsabout different types of conflict that you will face on your day-to-day life as a backend engineer the second important
Chapter 6: Config storage and sources
19:2619 minutes, 26 secondsthing is different sources of config basically the storage of configs. If we
19:3319 minutes, 33 secondshave all these diverse needs of config management then definitely we'll also need to think about the storing of the
19:4119 minutes, 41 secondsconfigs and the where do you and where you store your configurations it depends on a lot of parameters depending on
19:5019 minutes, 50 secondssecurity depending on speed and your environment. When we're talking about storage of configurations, then the most
20:0020 minutescommon kind that I have seen and most people probably have seen is the environment variables. And if you have
20:0720 minutes, 7 secondsworked with backends before, then envend
20:1520 minutes, 15 secondsapps. is mostly common among NodeJS apps but we also have support for them in Python Golang does not matter what
20:2220 minutes, 22 secondsprogramming language that you're creating your backends in. This is the most common place where we store our
20:2920 minutes, 29 secondsconfigurations. If we are running in our local environments then we have a file
20:3520 minutes, 35 secondscalled env. We use any library a library called env is very famous which
20:4420 minutes, 44 secondsbasically takes all your environment variables from env and it loads it in your operating systems environment. So
20:5320 minutes, 53 secondsthis is basically a feature provided by your operating systems. This is not something you build but we have libraries which take these values from
21:0121 minutes, 1 secondfiles and load it in our environment instead of us doing it manually with export. Similarly, if you're not in a local environment, let's say you are
21:1021 minutes, 10 secondsdeploying in some kind of containerized environment using Kubernetes etc etc. So
21:1621 minutes, 16 secondsthose technologies also have support for loading your environment variables while they are deploying your application. So
21:2421 minutes, 24 secondsthis is the workflow that happens when you deploy it in a cloud provider using environment variables. The deployment
21:3221 minutes, 32 secondstriggers at a particular stage it fetches all your environment variables from any kind of service let's say from
21:4121 minutes, 41 secondsvault which is from hashiorp or something like this parameter store or azure or google secret manager any cloud
21:5021 minutes, 50 secondsprovider which gives this feature of secrets management it fetches for it fetches from all these cloud providers and it loads that in your environment.
22:0122 minutes, 1 secondAnd then when your application starts, it takes those environment variables and it functions whatever way it is supposed to function. That is the most common storage we have for our configurations.
22:1322 minutes, 13 secondsThe second kind is files. Now in files we have different different formats. We
22:2022 minutes, 20 secondsstore configurations either in JSON but these days YAML is more famous for storing configurations. One of the major
22:2922 minutes, 29 secondsdisadvantages of using JSON is you cannot add comments. JSON does not have support for comments. That's why most
22:3722 minutes, 37 secondspeople will use YAML. There you can add your configuration and you can also add different different comments so that it's easier for your team to share
22:4522 minutes, 45 secondsknowledge. We also have a newer standard which is toml file. This is also pretty heavily used for managing
22:5322 minutes, 53 secondsconfigurations. So if we were to take a look at a real world codebase. So this is some okay this is an example of AIA.
23:0423 minutes, 4 secondsThis is a authentication provider technology. This is a Golang application. As you can see this have
23:1123 minutes, 11 secondsall these go files. So here you can see we have a configuration.yamel file and there are different different values. We
23:1923 minutes, 19 secondshave server we have log level. debug, storage, our notification related details, identity related details, our
23:2723 minutes, 27 secondsregulations, session related details and all these things all of them are stored in a single YAML file. And if you were
23:3523 minutes, 35 secondsto search for config then in the results you can see we have config.yamel in a
23:4223 minutes, 42 secondslot of different different places. This is from incubator answer is also another famous open source reposit from Apache
23:5023 minutes, 50 secondsand you can see they also have some fixed configurations for app settings that we just talked about application
23:5723 minutes, 57 secondsrelated settings like your which port your server should run on the databases for local environments they are using
24:0524 minutes, 5 secondsSQLite and the swagger UI config UI config. So storing your configurations in a YAML file is pretty common in most
24:1324 minutes, 13 secondsof the opensource repositories. Moving on, we also have evalu.
24:2724 minutes, 27 secondsBut we also have dedicated tools like console or etc. these cloudnative tools.
24:3324 minutes, 33 secondsWe also have access to them. Depending on your use case, you can use any of them. Key value stores are pretty
24:4124 minutes, 41 secondslightweight and pretty simple to make use of as compared to other complicated and hierarchical data structures for
24:4824 minutes, 48 secondsconfig management. This acts mostly like your environment variables. Then we also have dedicated cloud providers cloud
24:5624 minutes, 56 secondshere majorly we have hashore vault. Then we have AWS parameter store Azure key
25:0525 minutes, 5 secondswault all these different different providers. If let's say we take a look at Aship or Walt, you can explore all
25:1225 minutes, 12 secondsthese different different services which are dedicated for config management your secrets management that most companies
25:1925 minutes, 19 secondsuse because we have deployment set up in a distributed manner. We have Kubernetes, we have autoscaling and we
25:2725 minutes, 27 secondsalso sometimes make use of different different cloud providers at the same time for our scaling needs. So having our all our configurations in a
25:3525 minutes, 35 secondscentralized manner in a tool something like hashikov's vault which already is ready for all these different different
25:4325 minutes, 43 secondsenvironments. They already have dedicated support. They already have dedicated docs and everything to make the integration as easy as possible.
25:5025 minutes, 50 secondsUsing a external provider makes a lot of sense if you are running a big user traffic in production. But most of the
25:5725 minutes, 57 secondstime we also make use of hybrid strategies. Let's say we have a file where we load all our configs and construct a runtime application
26:0626 minutes, 6 secondssettings. And when we are in this loading phase, we might fetch our configs from different different places.
26:1326 minutes, 13 secondsIn the first priority, we might fetch from AWS parameter store. Then we might also have a config. DAML. Then we might
26:2126 minutes, 21 secondsalso have some environment variables. So we can predecide that which of these should have the higher priority. And
26:2926 minutes, 29 secondsdepending on the environment we can load those configs conditionally depending on the priority and the environment. So that's all about different different
26:3826 minutes, 38 secondsstoages for storing our configs. Now one question we have is why do we have different different configs depending on the environment that we are running on.
Chapter 7: Environment specific config
26:4926 minutes, 49 secondsAnd the answer to that is pretty simple because each environment has a setup priorities that the other environment
26:5826 minutes, 58 secondsdoes not need or it should not have. For example, if we are running in a dev
27:0527 minutes, 5 secondsenvironment, whether it is your local in a dev environment, let's say in your local environment, you are running on local host, then our number one priority
27:1427 minutes, 14 secondsis developer productivity and our debugging capabilities. so that we can work faster and we can catch issues
27:2227 minutes, 22 secondsfaster. Similarly, if we are running in a test environment, we trigger a GitHub action and it prepares some kind of
27:3027 minutes, 30 secondstesting environment where we can run different different integration testings or unit testing or whatever testing setup that you have. Then in that kind
27:3927 minutes, 39 secondsof environment, our number one priority is automated validation and quality assurance. Similarly, staging environment. Staging environment is
27:4827 minutes, 48 secondsbasically a hosted version of our application that is as that works and functions as similar to our production
27:5727 minutes, 57 secondsenvironment as possible so that we have a clear idea what our production environment is going to work like and we
28:0528 minutes, 5 secondscan make changes fix issues and debug issues accordingly. So that is the priority of the staging environment.
28:1228 minutes, 12 secondsSimilarly the last one in our production environment the number one priority is reliability and security and
28:2128 minutes, 21 secondsperformance. So we create our configs keeping these priorities in mind and that is the reason our configs are
28:3028 minutes, 30 secondsloaded in different ways. They are stored in different ways and they are different in their values depending on which environment that we are running in
28:3928 minutes, 39 secondsthe application code. Of course, it remains the same, but depending on the config, the behavior of our application
28:4628 minutes, 46 secondschanges and that is exactly what we want. Without changing the code of our application, which we might have to do
28:5328 minutes, 53 secondsif we are hard- coding things, but since we are centralizing our config management, we will never have to touch our application code. We can make
29:0229 minutes, 2 secondschanges in our config and that will reflect in the behavior of our application. So if we take an example of
29:1029 minutes, 10 secondsour database pool size in your development environment when you are running in your local host you can set
29:1829 minutes, 18 secondsyour pool size max pool size for 10 and it mostly works fine while you are testing your application while you are
29:2629 minutes, 26 secondsdeveloping your application you don't really face any issues because local host these days most people have
29:3329 minutes, 33 secondshigh-end devices and it can it has a lot capacity for these kinds of things. But on production, you have set the
29:4129 minutes, 41 secondsconnection pool size to 50 because you have to cater to a large user base and you might get traffic spikes in
29:5029 minutes, 50 secondsdifferent different times. So you have to be prepared for that. So you have set a higher database pool size in your production environment. Similarly, in
29:5929 minutes, 59 secondsyour staging environment, you have set the pool size to two because even though in staging environment, our number one
30:0530 minutes, 5 secondspriority is to mirror the functionality and the capabilities of our production environment as much as possible so that
30:1330 minutes, 13 secondswe can catch issues earlier. We can understand our production system better.
30:1730 minutes, 17 secondsBut running a similar system which functions exactly like our production systems will cost the same amount when
30:2530 minutes, 25 secondsit comes to our cloud costs and that's not something a lot of teams want. We want to save as much money as possible when we are talking about cloud costs.
30:3730 minutes, 37 secondsSo in our development environment our another set of priority is minimizing our cloud costs. So database pool size
30:4430 minutes, 44 secondssince we already know that a staging environment is usually is used by our developers or our testers. So we can
30:5330 minutes, 53 secondstake some decisions like keeping our database pool size to minimum and we can accommodate some kind of delay there but
30:5930 minutes, 59 secondswe'll save a lot of money in our cloud costs. And the last thing that we have to talk about when we are talking about
Chapter 8: Security and validation
31:0631 minutes, 6 secondsconfig management is security. These are pretty obvious points, but just for the sake of covering all the scope, I'll
31:1531 minutes, 15 secondsmention these. Never hardcode your secrets. If you have secrets like your
31:2231 minutes, 22 secondsproduction database URL, the API key of your clerk service or your email delivery service or your payment
31:3031 minutes, 30 secondsprocessing service, you should never hardcode those secrets in your codebase, right? It's pretty obvious. I don't even have to explain why you should not.
31:3931 minutes, 39 secondsSecond thing is if it's possible always try to go for a cloud secrets management
31:4631 minutes, 46 secondsservice something like as I showed earlier hashikorp vault or AWS parameter store or Azure key wault or Google
31:5531 minutes, 55 secondssecret manager. It's always a good idea to overengineer when it comes to security of your backend application.
32:0332 minutes, 3 secondsThese services they already handle things like encrypting all your configs when they are stored in their storage.
32:1232 minutes, 12 secondsIt does not matter where they store your config but whenever they store it they encrypt it and then they store it
32:2032 minutes, 20 secondssomewhere in any kind of database or any kind of storage. Similarly, when they are in transition, when you make an API
32:2832 minutes, 28 secondscall and you fetch all the configs, they send you the encrypted one and with your private key which is stored in your infra or your GitHub action or your
32:3732 minutes, 37 secondsrepository secret or your Kubernetes environment there they are decoded and then you use them. So they are encrypted
32:4532 minutes, 45 secondswhen they are stored and they are also encrypted when they are transferred from one point to another when you are fetching them. Now these are essential
32:5232 minutes, 52 secondssecurity features and when you use a cloud provider like a vault or as parameter store all these things are already taken care of and you don't have
33:0133 minutes, 1 secondto think about these. Third thing is access control. If you have a fairly large developers team you should take
33:0933 minutes, 9 secondssome time to strategize who should have access to all your configs following the
33:1533 minutes, 15 secondsrule of least privilege. Developers who are working on front end, they should only have access to all the configs that
33:2433 minutes, 24 secondsthey need for functioning things like the API URL of the back end and
33:3133 minutes, 31 secondsdifferent different API keys for front- end integrations etc. And if you have backend engineer, they should only have
33:3833 minutes, 38 secondsaccess to your databases, your radius instance, your elastic search, etc., etc. But something like configs for
33:4633 minutes, 46 secondsaccessing your cloud instances, your EC2 instances only your DevOps team should have access to those. So following the
33:5333 minutes, 53 secondsleast privilege principle, you should strategize your access control and you should also have things like rotation periodically. You should rotate all your
34:0234 minutes, 2 secondsconfigs, all your API key secrets, all your JWT secrets and things like these so that they are not very prone to
34:0934 minutes, 9 secondsleakage. And the last thing that I want to mention here is validation. Most of the times that I have personally seen,
34:1634 minutes, 16 secondswe don't always validate our environment variables or whatever source our configs are coming from. Let's say if we are
34:2534 minutes, 25 secondsusing env we load all the variables in our environment and we just access it using
34:3434 minutes, 34 secondsprocess env dot whatever the name of the variable is. But one of the key strategies that can help decrease a lot
34:4234 minutes, 42 secondsof headache is when you are loading your config which is usually the start before your application starts after it is
34:5034 minutes, 50 secondsdeployed you should validate all the configs does not matter whatever source they are coming from if they are coming
34:5634 minutes, 56 secondsfrom they are coming from AWS parameter store if they are coming from a file let's say config.l ML file always
35:0435 minutes, 4 secondsvalidate them using a proper validation library. If you have a TypeScript back end then you can use ZOD. If you have
35:1235 minutes, 12 secondsGo, you can use Go validator playground library, any kind of validation library that your programming language, your
35:1835 minutes, 18 secondsframework offers and properly validate all the variables depending on which ones are mandatory to provide, which
35:2635 minutes, 26 secondsones are optional and you're setting the default in your application code and thinking about all these different scenarios. Always validate your
35:3435 minutes, 34 secondsconfigurations. I have learned this the hard way. It can cause a lot of damage.
35:3835 minutes, 38 secondsIt can cause a lot of confusion in your production environment because it's not very easy to spot that you have a
35:4735 minutes, 47 secondsmandatory environment variable requirement but you were not able to provide it and now your production
35:5435 minutes, 54 secondssystem is either breaking or behaving in a strange way because it does not have access to a particular environment
36:0236 minutes, 2 secondsvariable. If you were to take one thing from this video, this is the most important part. Always validate your
36:0936 minutes, 9 secondsconflicts. Does not matter where they are coming from. on a smile. The

Sync to video time
```
