# Changelog

All notable changes to this project will be documented in this file. See [release-please](https://github.com/googleapis/release-please) for commit guidelines.

## [3.4.5](https://github.com/milliorn/movie-database/compare/v3.4.4...v3.4.5) (2027-01-02)


### Bug Fixes

* show the error screen when a reply has no movie list ([#764](https://github.com/milliorn/movie-database/issues/764)) ([30ad819](https://github.com/milliorn/movie-database/commit/30ad819c25e662bf8a33b52e8d568d2b0a1c5314))

## [3.4.4](https://github.com/milliorn/movie-database/compare/v3.4.3...v3.4.4) (2027-01-02)


### Bug Fixes

* **ci:** apply styles label to component style files ([#763](https://github.com/milliorn/movie-database/issues/763)) ([abd4ceb](https://github.com/milliorn/movie-database/commit/abd4cebe476ac7c07dcce61a85e50157c69348d4)), refs [#731](https://github.com/milliorn/movie-database/issues/731)

## [3.4.3](https://github.com/milliorn/movie-database/compare/v3.4.2...v3.4.3) (2027-01-02)


### Code Refactoring

* remove redundant type annotations ([#759](https://github.com/milliorn/movie-database/issues/759)) ([4c1d937](https://github.com/milliorn/movie-database/commit/4c1d937b4dcbae8e13579b8410a87d3cde75f292))

## [3.4.2](https://github.com/milliorn/movie-database/compare/v3.4.1...v3.4.2) (2026-12-25)


### Bug Fixes

* ignore late movie responses from earlier searches ([#745](https://github.com/milliorn/movie-database/issues/745)) ([0bb044a](https://github.com/milliorn/movie-database/commit/0bb044a98ab6df9a1aeea932d753cc9eda2a4869))

## [3.4.1](https://github.com/milliorn/movie-database/compare/v3.4.0...v3.4.1) (2026-12-24)


### Bug Fixes

* **api:** encode movie id and skip fetching invalid ids ([#712](https://github.com/milliorn/movie-database/issues/712)) ([1bd5cc7](https://github.com/milliorn/movie-database/commit/1bd5cc7cde0416b3dba27417f9397d2b899a54e3)), refs [#711](https://github.com/milliorn/movie-database/issues/711)
* **api:** encode search term in request urls ([#710](https://github.com/milliorn/movie-database/issues/710)) ([99c8ac2](https://github.com/milliorn/movie-database/commit/99c8ac2fd05976c6b6a318598261b83dc8500b03)), refs [#674](https://github.com/milliorn/movie-database/issues/674)
* **api:** reject invalid movie ids before fetching ([#743](https://github.com/milliorn/movie-database/issues/743)) ([31289f2](https://github.com/milliorn/movie-database/commit/31289f2bb30640fa3107172e157ada26135932e1))
* **ci:** harden dependabot automerge and remove broken rebase cascade ([#690](https://github.com/milliorn/movie-database/issues/690)) ([eefc79b](https://github.com/milliorn/movie-database/commit/eefc79b995f9fb4bd1349763b3103c5c64350e9a))


### Reverts

* restore main to its state before [#712](https://github.com/milliorn/movie-database/issues/712) ([#715](https://github.com/milliorn/movie-database/issues/715)) ([fe9f8b8](https://github.com/milliorn/movie-database/commit/fe9f8b849245893d46b0d10bc1e15f3fef090842))


### Tests

* use shared src/test helpers instead of per-file setup ([#714](https://github.com/milliorn/movie-database/issues/714)) ([f529da8](https://github.com/milliorn/movie-database/commit/f529da8defa011b9491177916f7d07257a3e2492)), refs [#713](https://github.com/milliorn/movie-database/issues/713)


### Continuous Integration

* add Dependabot stale rebase workflow ([3641e33](https://github.com/milliorn/movie-database/commit/3641e33a95696d60d8ca04da42c313b21fea944f))
* add lint, type-check, test and build workflow ([#716](https://github.com/milliorn/movie-database/issues/716)) ([aaca1a6](https://github.com/milliorn/movie-database/commit/aaca1a6867f2a6a46745fae69aff2ed830dd9695)), refs [#706](https://github.com/milliorn/movie-database/issues/706)
* adopt release-please for releases and changelog ([#741](https://github.com/milliorn/movie-database/issues/741)) ([c574dc2](https://github.com/milliorn/movie-database/commit/c574dc2ac6a0860751f3b998cbc403b85c02185a)), refs [#737](https://github.com/milliorn/movie-database/issues/737) [#722](https://github.com/milliorn/movie-database/issues/722) [#740](https://github.com/milliorn/movie-database/issues/740)
* group react/react-dom dependabot updates ([#666](https://github.com/milliorn/movie-database/issues/666)) ([e874ef6](https://github.com/milliorn/movie-database/commit/e874ef6006b1cd79781e9c57af2ecad41ffcb518))
* harden labeler and merge gatekeeper workflows ([#723](https://github.com/milliorn/movie-database/issues/723)) ([289bab6](https://github.com/milliorn/movie-database/commit/289bab6588f2590b55e4504dbba762b609d00585)), refs [#708](https://github.com/milliorn/movie-database/issues/708)
* merge Dependabot PRs via PAT so rebase cascade can fire ([#673](https://github.com/milliorn/movie-database/issues/673)) ([46b0341](https://github.com/milliorn/movie-database/commit/46b03419c846562ab4813e0a04e4f671ab1c5397))
* pin github actions to commit shas ([#717](https://github.com/milliorn/movie-database/issues/717)) ([ccbd672](https://github.com/milliorn/movie-database/commit/ccbd67296eec21bbff3f2309ed58c44f7c7bdda3)), refs [#707](https://github.com/milliorn/movie-database/issues/707)


### Styles

* ensure newline at end of merge-gatekeeper.yml ([#611](https://github.com/milliorn/movie-database/issues/611)) ([66bd2e4](https://github.com/milliorn/movie-database/commit/66bd2e4fbbb354db631e16a377af184f1a6fb538))


### Miscellaneous Chores

* **automerge:** enhance Dependabot PR handling with improved decision logic and updated metadata fetching ([cfaa78e](https://github.com/milliorn/movie-database/commit/cfaa78e132ba9805afa08a8550c6acd99c41f825))
* **deps-dev:** bump @testing-library/react from 16.3.2 to 16.3.3 ([#669](https://github.com/milliorn/movie-database/issues/669)) ([40c5dc7](https://github.com/milliorn/movie-database/commit/40c5dc7535af69dc4fe10058aa950eb029574d0c))
* **deps-dev:** bump @testing-library/user-event from 14.6.1 to 14.6.6 ([#654](https://github.com/milliorn/movie-database/issues/654)) ([c66019e](https://github.com/milliorn/movie-database/commit/c66019e40916ce23a3f172670392b6590c8f39ca))
* **deps-dev:** bump @testing-library/user-event from 14.6.6 to 14.6.7 ([#668](https://github.com/milliorn/movie-database/issues/668)) ([9269855](https://github.com/milliorn/movie-database/commit/92698555e8d52d9fa02f9b9651bbe1be2b93728a))
* **deps-dev:** bump @testing-library/user-event from 14.6.7 to 14.6.8 ([#688](https://github.com/milliorn/movie-database/issues/688)) ([4dc031d](https://github.com/milliorn/movie-database/commit/4dc031d918da5b034c293d8288219a3365b58ac7))
* **deps-dev:** bump @testing-library/user-event from 14.6.8 to 14.6.13 ([#701](https://github.com/milliorn/movie-database/issues/701)) ([7b5520e](https://github.com/milliorn/movie-database/commit/7b5520e5a14fbf8119303613f5d234095e63ec9f))
* **deps-dev:** bump @types/node from 25.5.0 to 25.9.4 ([#637](https://github.com/milliorn/movie-database/issues/637)) ([7e48b98](https://github.com/milliorn/movie-database/commit/7e48b98ea15ed45ccaa5d2e478aa4ec302729d07))
* **deps-dev:** bump @types/node from 25.9.4 to 25.9.8 ([#662](https://github.com/milliorn/movie-database/issues/662)) ([f4f7988](https://github.com/milliorn/movie-database/commit/f4f7988b2c8a5f4af68a4633402029910bb29372))
* **deps-dev:** bump @types/node from 25.9.8 to 25.9.9 ([#687](https://github.com/milliorn/movie-database/issues/687)) ([704716c](https://github.com/milliorn/movie-database/commit/704716c14d0d2e915a1a7e3ce72e0cbd2c3eb3d7))
* **deps-dev:** bump @types/node from 25.9.9 to 25.9.12 ([#697](https://github.com/milliorn/movie-database/issues/697)) ([d00a201](https://github.com/milliorn/movie-database/commit/d00a201c0c76f8341c0be4a8a1948cb2c5848381))
* **deps-dev:** bump @types/react from 19.3.0 to 19.3.3 in the react group ([#691](https://github.com/milliorn/movie-database/issues/691)) ([59c6511](https://github.com/milliorn/movie-database/commit/59c6511095b27f5301802c83031bd6306101be75))
* **deps-dev:** bump @types/react from 19.3.3 to 19.3.4 in the react group ([#718](https://github.com/milliorn/movie-database/issues/718)) ([dcc5e1f](https://github.com/milliorn/movie-database/commit/dcc5e1f867f4a669950ec47b6bf0c23dd5ee4717))
* **deps-dev:** bump @vitejs/plugin-react from 6.0.1 to 6.0.3 ([#640](https://github.com/milliorn/movie-database/issues/640)) ([399d946](https://github.com/milliorn/movie-database/commit/399d94695ae8b1e57e3048269085045ee2295449))
* **deps-dev:** bump @vitejs/plugin-react from 6.0.3 to 6.1.1 ([#651](https://github.com/milliorn/movie-database/issues/651)) ([691d30d](https://github.com/milliorn/movie-database/commit/691d30d72405abd1a5dbe77f29a586cb468e83c8))
* **deps-dev:** bump @vitejs/plugin-react from 6.1.1 to 6.3.0 ([#692](https://github.com/milliorn/movie-database/issues/692)) ([9c34a03](https://github.com/milliorn/movie-database/commit/9c34a038e3046b21b0d20447027cca6d7c446ea4))
* **deps-dev:** bump @vitejs/plugin-react from 6.3.0 to 6.3.1 ([#721](https://github.com/milliorn/movie-database/issues/721)) ([6b8c4c7](https://github.com/milliorn/movie-database/commit/6b8c4c7bd84dafbf87c86001f4d94e4ad77db040))
* **deps-dev:** bump @vitest/coverage-v8 from 4.1.4 to 4.1.5 ([#616](https://github.com/milliorn/movie-database/issues/616)) ([00c3d0c](https://github.com/milliorn/movie-database/commit/00c3d0c36a148596d940f58cd9e0a55e6fc0a9ca))
* **deps-dev:** bump @vitest/coverage-v8 from 4.1.9 to 4.1.10 ([#648](https://github.com/milliorn/movie-database/issues/648)) ([5d46388](https://github.com/milliorn/movie-database/commit/5d463887f3b16239907c41f97159bcb5886d333b))
* **deps-dev:** bump @vitest/ui from 4.1.10 to 4.1.11 ([#656](https://github.com/milliorn/movie-database/issues/656)) ([b21f0d1](https://github.com/milliorn/movie-database/commit/b21f0d119468d3db9bb7f899cb136764aed7a561))
* **deps-dev:** bump @vitest/ui from 4.1.8 to 4.1.9 ([#636](https://github.com/milliorn/movie-database/issues/636)) ([4ea64ba](https://github.com/milliorn/movie-database/commit/4ea64ba47314dbf99881e665397a5ed0c31ba7b2))
* **deps-dev:** bump brace-expansion from 1.1.18 to 1.1.21 in the npm_and_yarn group across 1 directory ([#665](https://github.com/milliorn/movie-database/issues/665)) ([d3bdc6a](https://github.com/milliorn/movie-database/commit/d3bdc6a315d788d95aa88b761519dd653a34d8df))
* **deps-dev:** bump browserslist from 4.28.2 to 4.28.8 in the npm_and_yarn group across 1 directory ([#657](https://github.com/milliorn/movie-database/issues/657)) ([0b8f1f0](https://github.com/milliorn/movie-database/commit/0b8f1f0de9c0aae535633a671d33c3e39a05cd55))
* **deps-dev:** bump cross-spawn from 7.0.6 to 7.1.2 ([#702](https://github.com/milliorn/movie-database/issues/702)) ([021f790](https://github.com/milliorn/movie-database/commit/021f790fa0534a0a44ed74f07106c0da9bea08bf))
* **deps-dev:** bump eslint from 9.39.4 to 9.39.5 ([#644](https://github.com/milliorn/movie-database/issues/644)) ([2522d28](https://github.com/milliorn/movie-database/commit/2522d2896a47d816ecc0a967832cc9f259f159d1))
* **deps-dev:** bump eslint-plugin-react-hooks from 7.0.1 to 7.1.1 ([#624](https://github.com/milliorn/movie-database/issues/624)) ([b390e2e](https://github.com/milliorn/movie-database/commit/b390e2e84b1cb756866789fa81f184ca8cc971e8))
* **deps-dev:** bump happy-dom from 20.10.6 to 20.11.15 ([#655](https://github.com/milliorn/movie-database/issues/655)) ([fb307ba](https://github.com/milliorn/movie-database/commit/fb307baabd9cccbea3c984e3d3451a087eff864c))
* **deps-dev:** bump happy-dom from 20.11.15 to 20.14.5 ([#670](https://github.com/milliorn/movie-database/issues/670)) ([f4c6a2d](https://github.com/milliorn/movie-database/commit/f4c6a2d66e13fbe05436530dd82275028184fdee))
* **deps-dev:** bump happy-dom from 20.14.5 to 20.14.6 ([#699](https://github.com/milliorn/movie-database/issues/699)) ([8ceb3fa](https://github.com/milliorn/movie-database/commit/8ceb3fabc60e215e2749d07dcb1390e580ecad0a))
* **deps-dev:** bump happy-dom from 20.9.0 to 20.10.6 ([#639](https://github.com/milliorn/movie-database/issues/639)) ([b3adeec](https://github.com/milliorn/movie-database/commit/b3adeecdbef00ab6426c835b044b0dcf20365546))
* **deps-dev:** bump js-yaml from 4.1.1 to 4.2.0 in the npm_and_yarn group across 1 directory ([#633](https://github.com/milliorn/movie-database/issues/633)) ([f4768be](https://github.com/milliorn/movie-database/commit/f4768befec2cf7774bc6296961e82b6e0ecfeb19))
* **deps-dev:** bump jsdom from 29.0.2 to 29.1.1 ([#613](https://github.com/milliorn/movie-database/issues/613)) ([8937fb9](https://github.com/milliorn/movie-database/commit/8937fb92a84fbb94962b45ad930e65916a2c9765))
* **deps-dev:** bump msw from 2.13.3 to 2.14.6 ([#627](https://github.com/milliorn/movie-database/issues/627)) ([9e569ad](https://github.com/milliorn/movie-database/commit/9e569ad2720a34b9d9a3d9f9ed760a9f130c671e))
* **deps-dev:** bump msw from 2.14.6 to 2.15.0 ([#667](https://github.com/milliorn/movie-database/issues/667)) ([922553d](https://github.com/milliorn/movie-database/commit/922553dfa8b082ac713167bf58ce95a8e1bd7687))
* **deps-dev:** bump prettier from 3.8.1 to 3.8.3 ([#628](https://github.com/milliorn/movie-database/issues/628)) ([ad96cf3](https://github.com/milliorn/movie-database/commit/ad96cf300e50a32c54cefbbd6584e394720cb61f))
* **deps-dev:** bump prettier from 3.8.3 to 3.9.6 ([#647](https://github.com/milliorn/movie-database/issues/647)) ([fadacac](https://github.com/milliorn/movie-database/commit/fadacac1681b3a3dbdb6847743caf1b083bda28d))
* **deps-dev:** bump prettier from 3.9.10 to 3.10.1 ([#700](https://github.com/milliorn/movie-database/issues/700)) ([c4f7a20](https://github.com/milliorn/movie-database/commit/c4f7a20596789fada9619d344e29adf33f868723))
* **deps-dev:** bump prettier from 3.9.6 to 3.9.9 ([#659](https://github.com/milliorn/movie-database/issues/659)) ([8ed3524](https://github.com/milliorn/movie-database/commit/8ed3524067a6cd9cbf94735deef9016f2ac681ad))
* **deps-dev:** bump prettier from 3.9.9 to 3.9.10 ([#686](https://github.com/milliorn/movie-database/issues/686)) ([aa5abd8](https://github.com/milliorn/movie-database/commit/aa5abd8187ff25b02c72a372994be4bab9b2f122))
* **deps-dev:** bump source-map-js from 1.2.1 to 1.2.2 ([#679](https://github.com/milliorn/movie-database/issues/679)) ([df52921](https://github.com/milliorn/movie-database/commit/df5292179d5bfbbdfb5518d80078da5edb2ba25a))
* **deps-dev:** bump the npm_and_yarn group across 1 directory with 2 updates ([#641](https://github.com/milliorn/movie-database/issues/641)) ([7ba4226](https://github.com/milliorn/movie-database/commit/7ba4226561bd886ce1698e42463ea0ba39801285))
* **deps-dev:** bump the npm_and_yarn group across 1 directory with 2 updates ([#649](https://github.com/milliorn/movie-database/issues/649)) ([2676fdc](https://github.com/milliorn/movie-database/commit/2676fdcad2190eb5bd687653eb775d2777438a6c))
* **deps-dev:** bump the npm_and_yarn group across 1 directory with 2 updates ([#658](https://github.com/milliorn/movie-database/issues/658)) ([d95c957](https://github.com/milliorn/movie-database/commit/d95c95763c83fb1583abcea96cfb06077874e2c3))
* **deps-dev:** bump typescript from 6.0.2 to 6.0.3 ([#617](https://github.com/milliorn/movie-database/issues/617)) ([4d907bf](https://github.com/milliorn/movie-database/commit/4d907bfaee4ee6efe9775b5dfa4972fc072fe2e7))
* **deps-dev:** bump typescript-eslint from 8.58.0 to 8.59.1 ([#614](https://github.com/milliorn/movie-database/issues/614)) ([5275e87](https://github.com/milliorn/movie-database/commit/5275e87f3367ab9529bbc9902b2d0a5ce041a612))
* **deps-dev:** bump typescript-eslint from 8.59.1 to 8.62.1 ([#635](https://github.com/milliorn/movie-database/issues/635)) ([c93f1f5](https://github.com/milliorn/movie-database/commit/c93f1f5c9fe263c929246ddf72054befaeaecb14))
* **deps-dev:** bump typescript-eslint from 8.62.1 to 8.65.0 ([#645](https://github.com/milliorn/movie-database/issues/645)) ([b93f1a5](https://github.com/milliorn/movie-database/commit/b93f1a59a98ecabe06487ef7b82b277b6fd4f9b6))
* **deps-dev:** bump typescript-eslint from 8.65.0 to 8.68.0 ([#652](https://github.com/milliorn/movie-database/issues/652)) ([7d93b20](https://github.com/milliorn/movie-database/commit/7d93b20a6036c4962b5aab5bfd3fb53f128d0877))
* **deps-dev:** bump typescript-eslint from 8.68.0 to 8.71.0 ([#661](https://github.com/milliorn/movie-database/issues/661)) ([8844be1](https://github.com/milliorn/movie-database/commit/8844be169f6f76f3cb93e7b3aba52ea309f6fbb7))
* **deps-dev:** bump typescript-eslint from 8.71.0 to 8.74.0 ([#703](https://github.com/milliorn/movie-database/issues/703)) ([d2d30f2](https://github.com/milliorn/movie-database/commit/d2d30f22b317cff9cbdf3205dc978273e3345ec5))
* **deps-dev:** bump typescript-eslint from 8.74.0 to 8.76.0 ([#720](https://github.com/milliorn/movie-database/issues/720)) ([07a12e5](https://github.com/milliorn/movie-database/commit/07a12e50b7d4a9320f67c8b4c292ecf6b63a5a1c))
* **deps-dev:** bump undici from 7.25.0 to 7.28.0 in the npm_and_yarn group across 1 directory ([#632](https://github.com/milliorn/movie-database/issues/632)) ([1051bb6](https://github.com/milliorn/movie-database/commit/1051bb653fa566240620a0c9878e096f76642377))
* **deps-dev:** bump undici from 7.29.0 to 7.30.0 in the npm_and_yarn group across 1 directory ([#664](https://github.com/milliorn/movie-database/issues/664)) ([0624a56](https://github.com/milliorn/movie-database/commit/0624a56f2cebc6c8310745225a1e5f7048da7bad))
* **deps-dev:** bump undici from 7.30.0 to 7.30.1 ([#682](https://github.com/milliorn/movie-database/issues/682)) ([a429352](https://github.com/milliorn/movie-database/commit/a4293521b622c598148d85bd6b2165849999acb2))
* **deps-dev:** bump vite from 8.0.16 to 8.3.1 ([#672](https://github.com/milliorn/movie-database/issues/672)) ([5dfe8ff](https://github.com/milliorn/movie-database/commit/5dfe8ffcabafb4ea304ce9337c155a56bf8e3d8a))
* **deps-dev:** bump vite from 8.0.8 to 8.0.16 ([#625](https://github.com/milliorn/movie-database/issues/625)) ([bfb1113](https://github.com/milliorn/movie-database/commit/bfb11132ff83b5fae9139df740a5f9ab26e7d789))
* **deps-dev:** bump vite from 8.3.1 to 8.3.4 ([#680](https://github.com/milliorn/movie-database/issues/680)) ([2b5fe07](https://github.com/milliorn/movie-database/commit/2b5fe0775339435eb4d29a66e05c345eaa6ec891))
* **deps-dev:** bump vite from 8.3.4 to 8.3.5 ([#685](https://github.com/milliorn/movie-database/issues/685)) ([114c263](https://github.com/milliorn/movie-database/commit/114c263860aec6ce62cf37643b0aa97aaf225f2e))
* **deps-dev:** bump vite from 8.3.5 to 8.4.0 ([#704](https://github.com/milliorn/movie-database/issues/704)) ([3f0cb88](https://github.com/milliorn/movie-database/commit/3f0cb886364adf953c2eb44b9d9e8d902084b3c4))
* **deps-dev:** bump vite from 8.4.0 to 8.4.4 ([#719](https://github.com/milliorn/movie-database/issues/719)) ([674c902](https://github.com/milliorn/movie-database/commit/674c9026f7fe3c451642bfd15e26c4626a370c71))
* **deps-dev:** bump vitest from 4.1.11 to 4.1.12 ([#684](https://github.com/milliorn/movie-database/issues/684)) ([7297617](https://github.com/milliorn/movie-database/commit/7297617262714c8642ec51f49aa76f6977f35359))
* **deps-dev:** bump vitest from 4.1.5 to 4.1.8 ([#626](https://github.com/milliorn/movie-database/issues/626)) ([5149016](https://github.com/milliorn/movie-database/commit/5149016c252ada4c7becf70c7925aa69531b9068))
* **deps-dev:** upgrade outdated major dev dependencies ([#728](https://github.com/milliorn/movie-database/issues/728)) ([838c0a8](https://github.com/milliorn/movie-database/commit/838c0a86ecff941d5b56c15a8e08704a9226954f)), refs [#724](https://github.com/milliorn/movie-database/issues/724)
* **deps:** bump actions/checkout from 6.0.2 to 7.0.0 ([#638](https://github.com/milliorn/movie-database/issues/638)) ([aac50dd](https://github.com/milliorn/movie-database/commit/aac50dd09ed684d5df047e6a18ec234556e1e205))
* **deps:** bump actions/checkout from 7.0.0 to 7.0.1 ([#642](https://github.com/milliorn/movie-database/issues/642)) ([9c667f2](https://github.com/milliorn/movie-database/commit/9c667f29e8537119c88aa0e90987697c85a80ff5))
* **deps:** bump actions/dependency-review-action from 4.9.0 to 5.0.0 ([#630](https://github.com/milliorn/movie-database/issues/630)) ([f12209b](https://github.com/milliorn/movie-database/commit/f12209b01ad40a135a2002e4e94a61256093e36c))
* **deps:** bump actions/dependency-review-action from 5.0.0 to 5.0.1 ([#695](https://github.com/milliorn/movie-database/issues/695)) ([34e8252](https://github.com/milliorn/movie-database/commit/34e825203be260fec042593c99a0b146cfc5a8f5))
* **deps:** bump actions/labeler from 5 to 6 ([#619](https://github.com/milliorn/movie-database/issues/619)) ([b8a83c7](https://github.com/milliorn/movie-database/commit/b8a83c743424edab1ec01815d4b2a5f6bc3b0aa9))
* **deps:** bump actions/labeler from 6 to 7 ([#643](https://github.com/milliorn/movie-database/issues/643)) ([cfa35fc](https://github.com/milliorn/movie-database/commit/cfa35fc438bd446bde29d07e791fbc1bb0600dc1))
* **deps:** bump minimatch from 11.0.9 to 11.0.10 ([#705](https://github.com/milliorn/movie-database/issues/705)) ([fdcdda1](https://github.com/milliorn/movie-database/commit/fdcdda1349a91c9c1b549cf254b7a7a5d212d780))
* **deps:** bump postcss from 8.5.8 to 8.5.13 ([4dc42ec](https://github.com/milliorn/movie-database/commit/4dc42ec7e4693dab0da9377efe98d0b44228950a))
* **deps:** bump postcss in the npm_and_yarn group across 1 directory ([#622](https://github.com/milliorn/movie-database/issues/622)) ([e65eb48](https://github.com/milliorn/movie-database/commit/e65eb481862445448aebcb4ba2378ec585de6aa2))
* **deps:** bump react from 19.2.4 to 19.2.5 ([#615](https://github.com/milliorn/movie-database/issues/615)) ([3c7ac06](https://github.com/milliorn/movie-database/commit/3c7ac061cd34fae655cb03fee24cdb5dd9fbd045))
* **deps:** bump react-dom and @types/react-dom ([#660](https://github.com/milliorn/movie-database/issues/660)) ([1efd5b9](https://github.com/milliorn/movie-database/commit/1efd5b93151192102f51af5f9f32a98b9c0c24f8))
* **deps:** bump react-helmet-async from 3.0.0 to 3.2.0 ([#698](https://github.com/milliorn/movie-database/issues/698)) ([6934c1e](https://github.com/milliorn/movie-database/commit/6934c1e80bf159f7da873231e28803c67df93b3a))
* **deps:** bump react-router ([#631](https://github.com/milliorn/movie-database/issues/631)) ([7dc5fca](https://github.com/milliorn/movie-database/commit/7dc5fca2aa5ec405d9c3cccd4e5105c836cd1dce))
* **deps:** bump react-router from 7.18.1 to 7.18.2 in the npm_and_yarn group across 1 directory ([#650](https://github.com/milliorn/movie-database/issues/650)) ([e86be13](https://github.com/milliorn/movie-database/commit/e86be131d2593d45874d377b5954c7da8a0a90f0))
* **deps:** bump react-router-dom from 7.16.0 to 7.18.1 ([#634](https://github.com/milliorn/movie-database/issues/634)) ([6cc9a31](https://github.com/milliorn/movie-database/commit/6cc9a313f346dede78ac92e27f8bd828958a5132))
* **deps:** bump react-router-dom from 7.18.2 to 7.18.3 ([#653](https://github.com/milliorn/movie-database/issues/653)) ([ab9b0ad](https://github.com/milliorn/movie-database/commit/ab9b0ada1132c0c13f259fba1c253db1a095e102))
* **deps:** bump react-router-dom from 7.18.3 to 7.18.4 ([#663](https://github.com/milliorn/movie-database/issues/663)) ([f428e19](https://github.com/milliorn/movie-database/commit/f428e19181fdf56300731505c3d84964250c8386))
* **deps:** bump react-router-dom from 7.18.4 to 7.18.7 ([#696](https://github.com/milliorn/movie-database/issues/696)) ([dc800b9](https://github.com/milliorn/movie-database/commit/dc800b981a12b38e02b3b2799def8625f111179e))
* **deps:** bump styled-components from 6.4.1 to 6.5.3 ([#671](https://github.com/milliorn/movie-database/issues/671)) ([587023c](https://github.com/milliorn/movie-database/commit/587023c34258793126d29435f943fb2a6532dc99))
* **deps:** bump styled-components from 6.5.3 to 6.6.0 ([#689](https://github.com/milliorn/movie-database/issues/689)) ([8f45ed9](https://github.com/milliorn/movie-database/commit/8f45ed996e8abb0aecfcc0d44ad4488df5e40d90))
* **deps:** bump styled-components from 6.6.0 to 6.7.0 ([#693](https://github.com/milliorn/movie-database/issues/693)) ([6834029](https://github.com/milliorn/movie-database/commit/68340297f8cf7964aee2a8c869df12d0a8ff8618))
* **deps:** bump the react group with 2 updates ([#683](https://github.com/milliorn/movie-database/issues/683)) ([76c2f74](https://github.com/milliorn/movie-database/commit/76c2f740317f47e7b9cb159b453a34eaa6c2275c))
* **deps:** bump upsidr/merge-gatekeeper from 1 to 2 ([#694](https://github.com/milliorn/movie-database/issues/694)) ([93ff72c](https://github.com/milliorn/movie-database/commit/93ff72ca2bab08a903569e02f609f4f43e90f54e))
* remove dead debug code and normalize route path style ([#709](https://github.com/milliorn/movie-database/issues/709)) ([46208f1](https://github.com/milliorn/movie-database/commit/46208f15912b079af89ad42d8e7cbeb2d3855de9)), refs [#677](https://github.com/milliorn/movie-database/issues/677)
* remove redundant lint, labeler and tsconfig settings ([#730](https://github.com/milliorn/movie-database/issues/730)) ([f744d39](https://github.com/milliorn/movie-database/commit/f744d39eb0c7349fcdc938f2305815fc073bbca0)), refs [#726](https://github.com/milliorn/movie-database/issues/726)
* update @napi-rs/wasm-runtime to version 1.1.4 ([#612](https://github.com/milliorn/movie-database/issues/612)) ([3e9030c](https://github.com/milliorn/movie-database/commit/3e9030cabda68375679e90bc3e6ae2d72b06b05f))

## 3.4.0 (2026-04-18)

### Features

- add Merge Gatekeeper workflow for pull request validation ([#610](https://github.com/milliorn/movie-database/issues/610)) ([6c6bf94](https://github.com/milliorn/movie-database/commit/6c6bf94ce54fd3ee3ecbea5b3046abafeac9d522))
- Enhance UI components and performance optimizations ([#458](https://github.com/milliorn/movie-database/issues/458)) ([e599fc0](https://github.com/milliorn/movie-database/commit/e599fc0163802d4bc621684a43c350fa82933c01))
- Enhance UI with backdrop-filter on company logo and previous page button in BreadCrumb ([#456](https://github.com/milliorn/movie-database/issues/456)) ([7ada7de](https://github.com/milliorn/movie-database/commit/7ada7de5b0b5a3eed3b4a52129cbb537c8fb0e1f))
- update image base URL to use HTTPS ([d095d37](https://github.com/milliorn/movie-database/commit/d095d37c4f3d73c918f6b031ae69b8398db55a65))

## 3.3.0 (2026-04-18)

### Features

- add Merge Gatekeeper workflow for pull request validation ([a7813fc](https://github.com/milliorn/movie-database/commit/a7813fc57de0ff9c56ba2b3834ffb1f58bc3055b))
- Enhance UI components and performance optimizations ([#458](https://github.com/milliorn/movie-database/issues/458)) ([e599fc0](https://github.com/milliorn/movie-database/commit/e599fc0163802d4bc621684a43c350fa82933c01))
- Enhance UI with backdrop-filter on company logo and previous page button in BreadCrumb ([#456](https://github.com/milliorn/movie-database/issues/456)) ([7ada7de](https://github.com/milliorn/movie-database/commit/7ada7de5b0b5a3eed3b4a52129cbb537c8fb0e1f))
- update image base URL to use HTTPS ([d095d37](https://github.com/milliorn/movie-database/commit/d095d37c4f3d73c918f6b031ae69b8398db55a65))

## 3.2.0 (2026-04-16)

### Features

- Enhance UI components and performance optimizations ([#458](https://github.com/milliorn/movie-database/issues/458)) ([e599fc0](https://github.com/milliorn/movie-database/commit/e599fc0163802d4bc621684a43c350fa82933c01))
- Enhance UI with backdrop-filter on company logo and previous page button in BreadCrumb ([#456](https://github.com/milliorn/movie-database/issues/456)) ([7ada7de](https://github.com/milliorn/movie-database/commit/7ada7de5b0b5a3eed3b4a52129cbb537c8fb0e1f))
- update image base URL to use HTTPS ([d095d37](https://github.com/milliorn/movie-database/commit/d095d37c4f3d73c918f6b031ae69b8398db55a65))

## 3.1.0 (2026-04-16)

### Features

- **api:** add endpoints for top rated, upcoming, and now playing movies ([d5ed72f](https://github.com/milliorn/movie-database/commit/d5ed72f221e2290410deda44755955b444f38fd7))
- Enhance UI components and performance optimizations ([#458](https://github.com/milliorn/movie-database/issues/458)) ([e599fc0](https://github.com/milliorn/movie-database/commit/e599fc0163802d4bc621684a43c350fa82933c01))
- Enhance UI with backdrop-filter on company logo and previous page button in BreadCrumb ([#456](https://github.com/milliorn/movie-database/issues/456)) ([7ada7de](https://github.com/milliorn/movie-database/commit/7ada7de5b0b5a3eed3b4a52129cbb537c8fb0e1f))
- update image base URL to use HTTPS ([d095d37](https://github.com/milliorn/movie-database/commit/d095d37c4f3d73c918f6b031ae69b8398db55a65))

### Bug Fixes

- **tests:** update API endpoint in tests to use BASE constant ([ee0e5e1](https://github.com/milliorn/movie-database/commit/ee0e5e1dad30ac2d7808cabcbe205397417b9482))
