# Changelog

## [0.1.4](https://github.com/geekitycom/explore/compare/geekity-explore-v0.1.3...geekity-explore-v0.1.4) (2026-12-28)


### Bug Fixes

* **server:** limit the size and rate of game socket messages ([82f5ac7](https://github.com/geekitycom/explore/commit/82f5ac79f1670f9b9dfb0edbc18b4f4e2586a285))
* **server:** limit the size and rate of game socket messages ([b72353c](https://github.com/geekitycom/explore/commit/b72353c593056c319df75b5d1c4881ab1bc62a8d))
* **server:** limit the size of api request bodies ([9633ab8](https://github.com/geekitycom/explore/commit/9633ab85d52aac0269534e82c52926564f18858a))
* **server:** limit the size of api request bodies ([44bafc4](https://github.com/geekitycom/explore/commit/44bafc4181874b447dbfff22c33359c6b9905cdf))

## [0.1.3](https://github.com/geekitycom/explore/compare/geekity-explore-v0.1.2...geekity-explore-v0.1.3) (2026-12-28)


### Bug Fixes

* **deps:** clear Dependabot alerts in the server and dev tools ([84a5537](https://github.com/geekitycom/explore/commit/84a5537e137c4847dde964638e514a244e63ca9f))
* **deps:** clear Dependabot alerts in the server and dev tools ([8528b95](https://github.com/geekitycom/explore/commit/8528b953c9497aeabfda908e268df94ba3beadab))

## [0.1.2](https://github.com/geekitycom/explore/compare/geekity-explore-v0.1.1...geekity-explore-v0.1.2) (2026-10-23)


### Bug Fixes

* **deps:** apply October 2026 Node security release and npm audit fixes ([39401e9](https://github.com/geekitycom/explore/commit/39401e939cf95d3f34e99f25ae9ef99cb3b38022))

## [0.1.1](https://github.com/geekitycom/explore/compare/geekity-explore-v0.1.0...geekity-explore-v0.1.1) (2026-09-28)


### Features

* **core,server:** graves store their name ([d86c2b4](https://github.com/geekitycom/explore/commit/d86c2b459b39e1e230132c2d8c5aa4ffc694c258))
* **core,server:** graves store their name (TASK-77) ([5b62adf](https://github.com/geekitycom/explore/commit/5b62adfe78f27770b95b6903f705bc4748a017b0))
* **core:** find walking routes around obstacles ([363b77d](https://github.com/geekitycom/explore/commit/363b77df257f1b1352592e76b54070856bc0e795))
* **core:** give every landmark the land's words that anyone may rename ([5aae5bd](https://github.com/geekitycom/explore/commit/5aae5bd32b8894ebc4712a9f718e145330ff6aa7))
* **core:** hand-draw bush bases from leaf clumps ([bd9fa22](https://github.com/geekitycom/explore/commit/bd9fa220b5628a5d106a49a7112e8beb23cd1410))
* **core:** widen grave names and seed epitaphs ([2b9cffd](https://github.com/geekitycom/explore/commit/2b9cffdf432d5be17468a090fa019f3dbd58acc8))
* landmarks start with generated names that anyone can rename ([9ba9dd8](https://github.com/geekitycom/explore/commit/9ba9dd8312b7184012b343d6915b14da8d854995))
* **map:** mark the Secret Garden like a landmark and draw every player as a named dot ([a1c0a5c](https://github.com/geekitycom/explore/commit/a1c0a5cdbbc9c473cf7531ec902fec7c9e58f1dd))
* **map:** mark the Secret Garden like a landmark and show every player as a named dot (TASK-85) ([6a12a1f](https://github.com/geekitycom/explore/commit/6a12a1fcba2e56501e4585f838657c36fccd3bb0))
* route pointer walks around obstacles, double-click to walk (TASK-76) ([51b7f64](https://github.com/geekitycom/explore/commit/51b7f642562e5b69e62edbdb17803d1b02bb7afa))
* **server:** add test hooks that production cannot turn on ([8273567](https://github.com/geekitycom/explore/commit/82735670d083c7e96fd17cbf462824bac8c2100c))
* **server:** credit LLM requests to the app on OpenRouter ([7798e61](https://github.com/geekitycom/explore/commit/7798e615a4a1e21fbcf4f92eca4f6e92642bf081))
* **server:** credit LLM requests to the app on OpenRouter (TASK-84) ([61df8b1](https://github.com/geekitycom/explore/commit/61df8b1c95cec5cd735b418186ab53fa41276c77))
* **server:** have the model write each landmark's words once ([c323979](https://github.com/geekitycom/explore/commit/c32397955ab38bdefde3c4ca3ba36cfca01491ac))
* **server:** list, restore and reseed landmark names from `pnpm names` ([4181595](https://github.com/geekitycom/explore/commit/4181595e3699faf30ddf5c37dd87608a3d67d96a))
* **server:** suggest landmark names on request ([02fa674](https://github.com/geekitycom/explore/commit/02fa674e73f895fc04eba2a912015084b3612300))
* **web:** rename a landmark, or fill the dialog with a suggested name ([fac8a4a](https://github.com/geekitycom/explore/commit/fac8a4a6b3a97405f4efaa46005e7057995ae7b5))
* **web:** route pointer walks around obstacles, double-click to walk ([05a5eb5](https://github.com/geekitycom/explore/commit/05a5eb50a80ad91ced7705a843016cd3f74325ba))


### Bug Fixes

* check the path of each move and keep feet on the screen ([749080a](https://github.com/geekitycom/explore/commit/749080a6a08896dccd89e7208e8f619cf4d50025))
* check the path of each move, and keep feet on the screen ([ef68ce6](https://github.com/geekitycom/explore/commit/ef68ce692dc7599152f6a17659fdefe0332ae532))
* close sockets on logout and end a signed-out client on login ([1c9bae9](https://github.com/geekitycom/explore/commit/1c9bae91944ee3cf4702567884fbe17e9c823068))
* close sockets on logout and end a signed-out client on login ([d87f106](https://github.com/geekitycom/explore/commit/d87f106192d09aa49a8284ab2bab609e09c07e1b))
* close sockets on logout and end a signed-out client on login ([7a0d27e](https://github.com/geekitycom/explore/commit/7a0d27eb20daaeddbe3485568d810c55f4a52398))
* **map:** name a crowded player just below their dot ([08966c9](https://github.com/geekitycom/explore/commit/08966c943d6434294dfdfbfc150bb9da2191c926))
* recover from refused and failing travel on both ends ([e91e602](https://github.com/geekitycom/explore/commit/e91e602d562b643907225cf1641d0edd5edd0520))
* recover from refused and failing travel on server and client ([a517ec4](https://github.com/geekitycom/explore/commit/a517ec41268f262cf633a1fdc2d4bebcb2a6c4f7))
* **server:** free a resumed player a signpost now stands on ([40a889a](https://github.com/geekitycom/explore/commit/40a889a25e63e00a410a5e1991648dd8c6c8091e))
* **server:** key failed-login throttle on address and username ([2582ea1](https://github.com/geekitycom/explore/commit/2582ea17969833ff4f63b01f819a4daee415f32d))
* **server:** key failed-login throttle on address and username ([fb746cd](https://github.com/geekitycom/explore/commit/fb746cd96207f3719adb558122a3a35b09768425))
* **server:** key failed-login throttle on address and username ([3cd2662](https://github.com/geekitycom/explore/commit/3cd26621375968d053a148c5849a144328dbb15a))
* **server:** wait for held SQLite locks and isolate each world's save ([4bfb976](https://github.com/geekitycom/explore/commit/4bfb976e5e3c6593123c63c3c3f508456c4e97bb))
* **server:** wait for held write locks and isolate each world's save ([ff8b60d](https://github.com/geekitycom/explore/commit/ff8b60d6bf41b6a93844a0bc515a922d00e42a0f))
* **web:** forget the pointer route when the pointer stops walking ([47e89e3](https://github.com/geekitycom/explore/commit/47e89e360f8eb899cefc4bce2ad2424c453cd7a9))

## 0.1.0 (2026-09-26)


### Features

* **core:** biome dressing, lakes that read natural, and landmarks ([dc9db2a](https://github.com/geekitycom/explore/commit/dc9db2aa01f669d574fd723bc88797ef94e3df75))
* **core:** biome palettes from reference photos ([339d626](https://github.com/geekitycom/explore/commit/339d626657b8a0a5638c552d830a64f4e2d14d91))
* **core:** chunk geometry, generator version, and pocket repair ([5d1d8c1](https://github.com/geekitycom/explore/commit/5d1d8c182fcab93a30c86b5d1816d6799f318c91))
* **core:** fence recipes that join into runs, round ruins and town greens ([16f24d9](https://github.com/geekitycom/explore/commit/16f24d9dc9a431bb6eebfb5c1aa6fb59a94831f4))
* **core:** flowers picked from patches and left at graves ([7707939](https://github.com/geekitycom/explore/commit/7707939c1a5ba27cb696481c111e43330d4355ed))
* **core:** generate terrain from world-seeded global fields ([ede1474](https://github.com/geekitycom/explore/commit/ede14746dba2f4dce3fc88c92137ad7279dce65e))
* **core:** graves, iron-railed graveyards and overgrown burial grounds ([69d5912](https://github.com/geekitycom/explore/commit/69d59120061b45486580443db01c26228eaece65))
* **core:** lay roads as a worn path terrain of their own ([32e054c](https://github.com/geekitycom/explore/commit/32e054c374fa4bb7511c429bc28bafc09d6da6e2))
* **core:** master palette as named ramps with biome ramp sets ([9b4b6b5](https://github.com/geekitycom/explore/commit/9b4b6b5f4dbda90ad33d9fd137be04d85d32a99e))
* **core:** movable rocks and cairns as a trace kind ([320ae3e](https://github.com/geekitycom/explore/commit/320ae3e9d46ba06067c7a89b2143d06ff38c9ba3))
* **core:** place biomes across the world ([39cf6f0](https://github.com/geekitycom/explore/commit/39cf6f0ed4f761578ec2464aa1cd39167f8ce391))
* **core:** real-world flora catalogue for the eight biomes ([4631387](https://github.com/geekitycom/explore/commit/4631387cc4f96acc32931680ba0b5e29f9b3de40))
* **core:** rivers with sand fords ([4628a77](https://github.com/geekitycom/explore/commit/4628a77a8301d9137f2dc95d251612360279e347))
* **core:** roads between points of interest ([e248877](https://github.com/geekitycom/explore/commit/e248877d3e030a8d1e1b4bd7cffb586f7ee4fece))
* **core:** rosette, barrel and weeping shapes for agave, barrel cactus and white willow ([fae0a7a](https://github.com/geekitycom/explore/commit/fae0a7a8530e4adef7d6d6b5165df8e4cdd986ab))
* **core:** scatter bones and skulls across the desert and other dry lands ([4fc79af](https://github.com/geekitycom/explore/commit/4fc79af576fb24c5e6c672f32eeda7972a6a3a8c))
* **core:** seamless world generation and the secret garden ([6514596](https://github.com/geekitycom/explore/commit/6514596b2de2bb9da9d5516e2afdec341165d35c))
* **core:** sprite recipes for eight scenery families ([804a4c5](https://github.com/geekitycom/explore/commit/804a4c5f07861a4524c37249296e751265a83598))
* **core:** style lint for shipped PNGs with a palette remap ([bbfaa53](https://github.com/geekitycom/explore/commit/bbfaa530ded19aefce64c3c9f7816c32d261849b))
* **core:** trace registry, Place walkability, and interaction rules ([1b6e83d](https://github.com/geekitycom/explore/commit/1b6e83d838e5069600bfd17e4722f2a2e1194cb0))
* **core:** upgrade stored screen records and stitch new screens to older neighbours ([837cdd3](https://github.com/geekitycom/explore/commit/837cdd3647a9136ac831162d8fe50d8ca95dfab8))
* **core:** WebSocket protocol schemas and garden spawn point ([d2019b9](https://github.com/geekitycom/explore/commit/d2019b9d8d8cc4d3447ea2501b80400c94225c5f))
* **core:** world model, screen codec, walkability, and avatar model ([9f2b819](https://github.com/geekitycom/explore/commit/9f2b81964c76ca3f0651bbbbea4c16d4baf5b674))
* **core:** world preview tool for tuning generation ([f93a2b8](https://github.com/geekitycom/explore/commit/f93a2b8926c8c2b3754d82376b87d0850e199529))
* graves carry epitaphs written once by the language model ([4f4a090](https://github.com/geekitycom/explore/commit/4f4a0906201195eb7bd5c7bea84288f7a470d121))
* layer-aware world coordinates ([a541ef5](https://github.com/geekitycom/explore/commit/a541ef5cc56e1f90260a96a1e36b000e6ec5ea8f))
* players have a display name separate from their username ([164dc80](https://github.com/geekitycom/explore/commit/164dc808e3e3aec0666f20c053fc9ccf91ef6269))
* players name the landmarks they find ([4730a05](https://github.com/geekitycom/explore/commit/4730a0599ffd87b858d00ecd3548acc47f423818))
* **server:** accounts, sessions, and SQLite storage ([d8a0854](https://github.com/geekitycom/explore/commit/d8a08541e3342d1ce6bd6ef2d18f0c4f99a8292d))
* **server:** every account owns a world, and a connection joins one world ([01b8ea0](https://github.com/geekitycom/explore/commit/01b8ea07230fcef84ced65987b8ee34226d24a46))
* **server:** generate and store the world in chunks, prefetched ahead ([83140da](https://github.com/geekitycom/explore/commit/83140da02c382897abb8cfb9af71c4590fb3d00c))
* **server:** map only the screens players have stood on ([605cd1e](https://github.com/geekitycom/explore/commit/605cd1e256a44fe48be3ac4dd12f5241cd14ca14))
* **server:** rate-limit login and signup ([472e3f3](https://github.com/geekitycom/explore/commit/472e3f3f5d0730e45f7de759d7e1dbfc8887a253))
* **server:** read settings from a .env file ([a8fec59](https://github.com/geekitycom/explore/commit/a8fec59ef7093829dba6551f99e76bde3e24ca1a))
* **server:** screen persistence, travel, and multiplayer presence ([12f06b1](https://github.com/geekitycom/explore/commit/12f06b14bea4e95a7a3c03f0c5fa212c607e76ad))
* **server:** split storage into a main database and a world file ([3241a1d](https://github.com/geekitycom/explore/commit/3241a1d36c4f69b340b289e559935fc6b4a88911))
* **server:** start on any stored world, upgrading records in place ([750a19f](https://github.com/geekitycom/explore/commit/750a19f11137276bc211b64fde2846a35db8010a))
* **server:** store traces and inventories, and resolve player acts ([7e24a6e](https://github.com/geekitycom/explore/commit/7e24a6ea45c23ae9ad2cf36c042c10d7ca2dc023))
* **server:** text generation through OpenAI-compatible providers ([eef4555](https://github.com/geekitycom/explore/commit/eef4555eaeff7035853fadf5c79d06d130ac288f))
* **server:** trust a reverse proxy's client address for rate limits ([f9dac2f](https://github.com/geekitycom/explore/commit/f9dac2f96289754cad04a60008ea62d3b6888afe))
* **server:** world wipe command ([1b6b4fb](https://github.com/geekitycom/explore/commit/1b6b4fbb2c1e60208429a31ec8f54df8f5ff0dc3))
* **server:** worlds open to visitors with a code ([dddb9c3](https://github.com/geekitycom/explore/commit/dddb9c345a64bf8e15a733c7d8d43122dfae508a))
* visitors arrive and leave through a portal ([26a253a](https://github.com/geekitycom/explore/commit/26a253a4b1419cfc14ce3f750ecd2fef734bae56))
* wake up in the secret garden at the start of every session ([0d2ab9a](https://github.com/geekitycom/explore/commit/0d2ab9a9b7c4b8be9df484b233bed85352db14cc))
* **web:** a brighter portal with a glowing rim, shown in the art gallery ([ad0ab12](https://github.com/geekitycom/explore/commit/ad0ab12a85584dc6c838129083521ded78aeb67f))
* **web:** ambient wind, river, and waves from the world ([b01db17](https://github.com/geekitycom/explore/commit/b01db170ddb015d097d6fbcb100d6ae2717d0435))
* **web:** animated water, wind, and ambient life ([60ce53a](https://github.com/geekitycom/explore/commit/60ce53a6b9c4ce51002e6ef152a8789c1cca6fef))
* **web:** bundle the Pixelify Sans font ([95e47a2](https://github.com/geekitycom/explore/commit/95e47a2b57035f215c1648987a99f79cecd67e05))
* **web:** cairn gallery section and an e2e for stones and cairns ([e6d8eaf](https://github.com/geekitycom/explore/commit/e6d8eaf33ced44f4e6e60c1caa45f3e46c4137f6))
* **web:** CC0 art pipeline with terrain transitions and avatar recolouring ([58aa2b4](https://github.com/geekitycom/explore/commit/58aa2b4bebf1a1b5079448f70354399ceb9757fe))
* **web:** click anywhere on the wake-up screen to start ([7c60519](https://github.com/geekitycom/explore/commit/7c60519677cd455b204cec54f806ddf6c303d3c7))
* **web:** draw scenery from recipes with per-tile seeds ([97f2ec7](https://github.com/geekitycom/explore/commit/97f2ec7fd422cad4a195f7462497fc0c431e77f2))
* **web:** draw the world map at twice the tile size ([8a474a9](https://github.com/geekitycom/explore/commit/8a474a9764f17eb19f74a440537be39771dea6bd))
* **web:** drop the key digits from the inventory slots ([edcbf36](https://github.com/geekitycom/explore/commit/edcbf36c25f8ff8c7a51686d79c9864444c60236))
* **web:** edit your avatar from the game view ([ff5b029](https://github.com/geekitycom/explore/commit/ff5b0299609eee60da06b9b0990281a63ffc7001))
* **web:** fix the map on the player, with no pan or zoom ([5de3d63](https://github.com/geekitycom/explore/commit/5de3d63876b4f004d08a40565ceb10e0ceefe4ef))
* **web:** game loop with prediction, throttled moves, and travel handshake ([eaba506](https://github.com/geekitycom/explore/commit/eaba506aca9c3f5a1b224b286dc05d6bf8aae6d7))
* **web:** game movement, state reducer, input, and socket connection ([b870db8](https://github.com/geekitycom/explore/commit/b870db80d24c7dfccf3c4a1dd5edf9ac70ac22fb))
* **web:** generated chiptune music and sound settings ([35b2a86](https://github.com/geekitycom/explore/commit/35b2a8697d5688044bf9a836787ccbb4a227c6d5))
* **web:** inventory bar, hint bar, and trace interaction ([53068b0](https://github.com/geekitycom/explore/commit/53068b0c1ecd40e80cebb4cea5f42b642b5a36de))
* **web:** keep touches on the game from zooming, selecting or opening callouts ([a57ed71](https://github.com/geekitycom/explore/commit/a57ed7125c5b4594c93d8a0a9f1c7cfaa78d0a45))
* **web:** log in by default; create an account, then choose an avatar ([db13531](https://github.com/geekitycom/explore/commit/db13531bcceaddcbfd5a50ae8740cd01f3eea6eb))
* **web:** music follows biome patches ([28eff51](https://github.com/geekitycom/explore/commit/28eff51166376a48772eab600677ac067dcc637f))
* **web:** open for visitors, visit a friend, go home ([83d8469](https://github.com/geekitycom/explore/commit/83d84693165312a237d2eb438cca84ed76e91812))
* **web:** open the map centred on you at a fixed scale ([14aecd9](https://github.com/geekitycom/explore/commit/14aecd95fb72065687929315b1b7ea56e91cde63))
* **web:** playable world with rendering, travel, and other players ([4887a59](https://github.com/geekitycom/explore/commit/4887a59c912522d78023556dbfb5a80dbd98a8a1))
* **web:** remap pack art and terrain bands to the palette, lint in CI ([17212b6](https://github.com/geekitycom/explore/commit/17212b676ffbe746409d068852f6af69e78e071e))
* **web:** serve the dev client on the local network ([e8ad3da](https://github.com/geekitycom/explore/commit/e8ad3dab70b2cd2c693f009b97a5569281c4ce5c))
* **web:** signup, login, and avatar picker with Playwright e2e harness ([4fb9025](https://github.com/geekitycom/explore/commit/4fb9025b51b277af164aa9333e00ee18e566795b))
* **web:** smooth coastlines and tufted grass edges ([eb39163](https://github.com/geekitycom/explore/commit/eb39163279b653c44e16bec3a921e7ea2641f1ad))
* **web:** steer toward a point in 8 directions ([e3e553c](https://github.com/geekitycom/explore/commit/e3e553ce3464313d9d81ce492c25c3413df661ad))
* **web:** walk, act and aim by pressing the world; the hint bar is a button ([4e838bd](https://github.com/geekitycom/explore/commit/4e838bde1f0bf6fd653ddc8b2debe09b811befdc))
* world map page at /map ([c7da761](https://github.com/geekitycom/explore/commit/c7da7610fa54a2864eb26e1329fff94f9b2bd48e))


### Bug Fixes

* **core:** keep dropped stones off flower patches ([cb4d46f](https://github.com/geekitycom/explore/commit/cb4d46f3aeeb82f924dfc0e1d74641fcd4054020))
* **server:** clearer world wipe confirmation message ([d09b884](https://github.com/geekitycom/explore/commit/d09b884d386e47e7dc1be3df67fe3c92177d88e5))
* **server:** don't serve a stale web build in dev ([2cdfc27](https://github.com/geekitycom/explore/commit/2cdfc2790aaab8e16b707bfdab2eeefaa5686305))
* **server:** logging in no longer skips world ids ([b48e011](https://github.com/geekitycom/explore/commit/b48e011763d7ca9371344c7edf4088cde621c518))
* **server:** never delete the world in a migration ([653f896](https://github.com/geekitycom/explore/commit/653f89639063fec3c0b32f3defd95b531b299e04))
* **server:** save every player when the game stops, before the database closes ([eb2bc6d](https://github.com/geekitycom/explore/commit/eb2bc6dc73ef62466282bf10e8cac6f237fb1698))
* **server:** write the actor's inventory in the trace transaction ([1fe1aee](https://github.com/geekitycom/explore/commit/1fe1aee14b6f092ee5e20b8df5a34f41a2dfed14))
* **web:** a second Go home while the portal plays does not cut it short ([ba90e04](https://github.com/geekitycom/explore/commit/ba90e04e37194ce6b0c45ea9158a541dec53bc32))
* **web:** give darkgrass and snow their own ambient wind ([321f10f](https://github.com/geekitycom/explore/commit/321f10f6d1e07844d3034b304d500345f7404bf5))
* **web:** open the map over the running game so music and the connection carry on ([bbba0cb](https://github.com/geekitycom/explore/commit/bbba0cba9404cff443b6415fcf7e9877888a5548))
* **web:** point each trace bubble at its own trace ([f01c45a](https://github.com/geekitycom/explore/commit/f01c45a97d0d0e386c50dc747711353c0b17eab0))
* **web:** snap map screens to whole pixels so zooming shows no seams ([95a4c0c](https://github.com/geekitycom/explore/commit/95a4c0ca3ad44945e4433e5b1959d57cce71ea54))
* **web:** stack map labels so You, Garden and landmark names never overlap ([b165512](https://github.com/geekitycom/explore/commit/b16551260983a34276feefbf58c05c64ed32f8a8))
* **web:** the inventory bar closes the bottom of the game view ([699b9f1](https://github.com/geekitycom/explore/commit/699b9f1430dbedd3145ac3521743a280fbf98c85))


### Performance Improvements

* **core:** blend biome params by index and reuse noise cell corners ([5188e3a](https://github.com/geekitycom/explore/commit/5188e3ad1e2ff0bf7dc11f1b1661d8381b5fed6f))
* **core:** halve screen generation time without changing output ([a6f417a](https://github.com/geekitycom/explore/commit/a6f417a2999575b6e1dc23caf79fb17d363ca11e))
* **core:** measure exact distance only to biome sites that can matter ([90fea59](https://github.com/geekitycom/explore/commit/90fea59d6d3125009c3a9687369cc92e004ad21e))
* **core:** stop measuring lakes past the depth any caller reads ([d94d6f0](https://github.com/geekitycom/explore/commit/d94d6f036094e27b64df7749b7584af25f110194))
* **web:** bake terrain in 7 ms instead of 170 by spreading edge distances from edge pixels ([b3fbc8c](https://github.com/geekitycom/explore/commit/b3fbc8c1712e4b60097dfaa81b276f92f1ed3e39))
