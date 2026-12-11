# Деплои

Каждый `pnpm deploy:dev` и `pnpm deploy:prod` (обёртка `scripts/deploy.ts`, SECURITY-CHECK П18 и П19) дописывает
сюда раздел: окружение, коммит, version id Cloudflare и sha256 каждого выгруженного файла сайта (`apps/web/dist`).
Обёртка деплоит только чистое дерево, HEAD которого совпадает с origin/<ветка> (для dev можно `--allow-unpushed`, это
отмечено в разделе); prod — только после успешной задачи CI `check` на этом коммите (DECISIONS D96). Обёртка ставит
зависимости с frozen lockfile, собирает сайт без секретов в окружении и прогоняет `build-output.test.ts` и
`test-code-guard.test.ts` на этой самой папке. Токен Cloudflare и id аккаунта получает только `wrangler deploy`.

Сверить живой сайт с коммитом: `pnpm verify-deploy --env <dev|prod> --commit <sha>`. Скрипт заново собирает коммит во
временной копии репозитория, сравнивает sha256 каждого файла сборки с тем, что отдаёт сайт, и проверяет, что каждый
ответ несёт заголовки из `_headers` сборки без изменений. Код воркера (`apps/worker`) wrangler собирает сам при
выгрузке; его хеша здесь нет.

## dev · 2026-10-06 03:29:37 UTC

- Коммит: `8beb55d6ca5252bf8a2f48380f2f717db582e16d`, ветка `build/ops`, не на origin/build/ops (`--allow-unpushed`).
- Version ID: `30af32e6-86a9-4511-a2df-26328f07f2fb`.
- Цели: `https://stakeward-dev.zhibul-alexander.workers.dev`, `schedule: */2 * * * *`.
- Сборка сайта: devnet; Node v24.21.0, pnpm 12.8.1, wrangler 4.146.0.
- На этой папке прошли `build-output.test.ts` и `test-code-guard.test.ts`; после выгрузки файлы не изменились.
- Сверить сайт с коммитом: `pnpm verify-deploy --env dev --commit 8beb55d6ca5252bf8a2f48380f2f717db582e16d`.

| файл | байт | sha256 |
|---|---|---|
| `_headers` | 710 | `53fa331e2041fd9fa0cee0eafd85263b3c396891499e4cf93819bf1e727b6bd0` |
| `assets/ComponentsSection-DkLI0CBE.js` | 11910 | `9b8b69665afa8e733251c5df45472c62054e7c88f90fe9bbf64721971526a8e3` |
| `assets/DevCosignPage-Ce4z0lsv.js` | 43806 | `54986c97efae6b90c45222b2df41ea39e41409e4e1a94a4bc7067e4fc15e9f0b` |
| `assets/DevUiPage-D3q7JoBN.js` | 23539 | `9d270791ee7ab1bd62232c5cb069714031f211504c7be6a29f8d4ad3c4d1d87f` |
| `assets/FlowsSection-BWDuQ3Im.js` | 10368 | `720c26cd22c1290cd8aaf415b474806b44959a65b301b2ceecc2057804729bfa` |
| `assets/checkbox-CUbhD4Li.js` | 4700 | `554985ff616159463617805266623f951192969047a21eb493c3fdf5ec89d0cc` |
| `assets/command-block-DSE55qfY.js` | 31714 | `8395fbb6353cb41f97c61871dc9f643f7174410c39e4e0b1a784e6750a530f5a` |
| `assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2` | 7420 | `2317fa4bb293c9c0b110e18315d529235c47a0ddd3338cea3d8c7955e927899e` |
| `assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2` | 15084 | `6894439694946a589d157ece003086960a6a4013d74a813dab7602efdb3d8c09` |
| `assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2` | 16512 | `824f485b5d26e2f2da3c2b236132ece1bc8e4e43373452950bb0e40548b4313f` |
| `assets/geist-latin-wght-normal-BgDaEnEv.woff2` | 29400 | `19f9c92546aa300c312235e3125af1b81394d8db9a4bc4a425cd5b641d2d54e1` |
| `assets/geist-mono-cyrillic-ext-wght-normal-X_5orZeX.woff2` | 6176 | `cd8800999070b729e1cc0bf7a48da6c3ac096a044251171b9a7574b56d96d4b4` |
| `assets/geist-mono-cyrillic-wght-normal-DiZS0aHC.woff2` | 12940 | `4866787fc952dbdbd591d6923d67bc21c2d894b93f34ab69d0cdf25d47bfb2df` |
| `assets/geist-mono-latin-ext-wght-normal-Bwz-egvJ.woff2` | 14696 | `1a189eb997c3e2ece68373e387afaec9e8617424186c4b1ab3cff7c54ba6223b` |
| `assets/geist-mono-latin-wght-normal-XN7g48iV.woff2` | 23128 | `684ad5b531f81d43c1e8c7038262d5db7cdc1f68006e04d6c7769efa8d33c8cc` |
| `assets/geist-mono-symbols2-wght-normal-CO5SzqOn.woff2` | 5812 | `5bb66d8319ba1602bb2eb67dce8d79c2b4687be8ce183a0574433e949b3c60ad` |
| `assets/geist-mono-vietnamese-wght-normal-DadHysG0.woff2` | 7696 | `d39b60889a94a527a7f73c7988a2d6efb6c081614aef683b0b386c02d74c2175` |
| `assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2` | 8004 | `8fa40e5d248247735eb97a0bd593b8852440430600d6ba01364c31fe0abc1fe1` |
| `assets/index-Bi7a-6Wa.css` | 37411 | `d096f74c9553bc6b51d7256ec11479e8878ef964cd6acd4ef05197a08543e2bf` |
| `assets/index-Cn_SCz5E.js` | 468774 | `d4a9a2a12645a6ddbdddc33f8e4768371bacc1958603c46cfb921ccd0a55c2f4` |
| `assets/info-C43ZfN7v.js` | 233 | `e0fe7b3b5ea040b8b604ad24be7eb3672bb78ad22187d58d1a59055bbc9b2608` |
| `assets/label-Pv1wVSY_.js` | 159743 | `6f8b5c084cf5b0021e56e7b9fbd509a206d60f935f9a0e8f335609e08775a677` |
| `assets/nonce-Dks4qy4D.js` | 3861 | `6331ee63696cd63a163e64b4307a2e7a8bf52c26ffac7d422b8911573198e6eb` |
| `assets/samples-CHAXlA_M.js` | 9185 | `6aa078e2310ddf86723286af556edd491fc93db767b8699648ece85ee49406d1` |
| `assets/use-load-bbVmgy0E.js` | 173969 | `56b99fd95b8334040191ebc5baf26b8bb641c52462f5035ef4c533ee73913a4a` |
| `favicon.svg` | 325 | `7c88716d99402fcf990c7d778fdfefccb7581c467c8dee53354f4c4686c3be24` |
| `index.html` | 1034 | `82dd555c9c0f9585227177cf2c32ba08441bb016a1c697cbbdc100a57c0eb50f` |

## dev · 2026-10-06 16:58:13 UTC

- Коммит: `27af77c99428ccaa20a9432c6b556c7ace6bb46b`, ветка `build/product`, совпадает с origin/build/product.
- CI: не проверялся (dev).
- Version ID: `4cc35690-2846-4b7a-86be-2bc472e1237d`.
- Цели: `https://stakeward-dev.zhibul-alexander.workers.dev`, `schedule: */2 * * * *`.
- Сборка сайта: devnet; Node v24.21.0, pnpm 12.8.1, wrangler 4.146.0.
- На этой папке прошли `build-output.test.ts` и `test-code-guard.test.ts`; после выгрузки файлы не изменились.
- Сверить сайт с коммитом: `pnpm verify-deploy --env dev --commit 27af77c99428ccaa20a9432c6b556c7ace6bb46b`.

| файл | байт | sha256 |
|---|---|---|
| `_headers` | 710 | `53fa331e2041fd9fa0cee0eafd85263b3c396891499e4cf93819bf1e727b6bd0` |
| `assets/ComponentsSection-DmN9Sz_v.js` | 12190 | `7d4c8ea0c0711426e28ebee0c7c3b180b80b2d4b159f7785850223c85fe5b39d` |
| `assets/DevCosignPage-Le9_0L9Y.js` | 43827 | `a352fd13431630df4b2a61eae8caa9eddf4e93aa9044c737301fb831093af113` |
| `assets/DevUiPage-HThhe8aX.js` | 23612 | `69af1371e9868349201b9bcc5fee76863ed264a23a331e77cb8c23faedc38a69` |
| `assets/FlowsSection-BislARAa.js` | 10496 | `5d06935aa645ab74af3ed86390daeaa714ee9e2c31835d2462c5f35d19d3f4fc` |
| `assets/checkbox-EVGrCpHi.js` | 4700 | `da3fd3488d6a7e780c34f1d3abfe27226917d528d9ef73485a9746b25331046f` |
| `assets/command-block-Boe1k9Gw.js` | 28705 | `981417d3ef08d9a3832fb534b89dfb623c580a898af21bff6015d3063a575bd8` |
| `assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2` | 7420 | `2317fa4bb293c9c0b110e18315d529235c47a0ddd3338cea3d8c7955e927899e` |
| `assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2` | 15084 | `6894439694946a589d157ece003086960a6a4013d74a813dab7602efdb3d8c09` |
| `assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2` | 16512 | `824f485b5d26e2f2da3c2b236132ece1bc8e4e43373452950bb0e40548b4313f` |
| `assets/geist-latin-wght-normal-BgDaEnEv.woff2` | 29400 | `19f9c92546aa300c312235e3125af1b81394d8db9a4bc4a425cd5b641d2d54e1` |
| `assets/geist-mono-cyrillic-ext-wght-normal-X_5orZeX.woff2` | 6176 | `cd8800999070b729e1cc0bf7a48da6c3ac096a044251171b9a7574b56d96d4b4` |
| `assets/geist-mono-cyrillic-wght-normal-DiZS0aHC.woff2` | 12940 | `4866787fc952dbdbd591d6923d67bc21c2d894b93f34ab69d0cdf25d47bfb2df` |
| `assets/geist-mono-latin-ext-wght-normal-Bwz-egvJ.woff2` | 14696 | `1a189eb997c3e2ece68373e387afaec9e8617424186c4b1ab3cff7c54ba6223b` |
| `assets/geist-mono-latin-wght-normal-XN7g48iV.woff2` | 23128 | `684ad5b531f81d43c1e8c7038262d5db7cdc1f68006e04d6c7769efa8d33c8cc` |
| `assets/geist-mono-symbols2-wght-normal-CO5SzqOn.woff2` | 5812 | `5bb66d8319ba1602bb2eb67dce8d79c2b4687be8ce183a0574433e949b3c60ad` |
| `assets/geist-mono-vietnamese-wght-normal-DadHysG0.woff2` | 7696 | `d39b60889a94a527a7f73c7988a2d6efb6c081614aef683b0b386c02d74c2175` |
| `assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2` | 8004 | `8fa40e5d248247735eb97a0bd593b8852440430600d6ba01364c31fe0abc1fe1` |
| `assets/index-Bi7a-6Wa.css` | 37411 | `d096f74c9553bc6b51d7256ec11479e8878ef964cd6acd4ef05197a08543e2bf` |
| `assets/index-DvTJ_1FS.js` | 473411 | `025c9e4e9fcd55038a42629bbd245a1c49cfc3b84243681e2c9085054f74618e` |
| `assets/info-B9yJGbMO.js` | 233 | `9a31b5db3a74d363037d9d46c9c89b163b2150599e10eb2268e1d4985f14ee3c` |
| `assets/label-BxNKg0TY.js` | 165482 | `58854fb50d76b96555d1a4a3d5ddaca796bf2b7b2304aa1fdd37f00257073576` |
| `assets/nonce-Bkatxbk_.js` | 3861 | `0677e367cc6e7683aeac5b5a7879a2cf7d03c72148797763c902fadb18677dab` |
| `assets/samples-BJiaFl92.js` | 9472 | `ed11427a1cedcaf88fdbc62909bb630bd05a1fd9635c5db35abd056d65972a88` |
| `assets/use-load-DT9ATTCJ.js` | 180807 | `a41689be93dd932fdb833fc4310ee9ca59dba5e0286b7aa002e748fbfcd657e4` |
| `favicon.svg` | 325 | `7c88716d99402fcf990c7d778fdfefccb7581c467c8dee53354f4c4686c3be24` |
| `index.html` | 1034 | `8df7d35f5eef4d81a5242eda9854839c2954fbe7395467fa7a63b61614720425` |

## dev · 2026-10-08 18:12:35 UTC

- Коммит: `98a8bcf092fcaf46fc3b117979a4665dc5b9ff6c`, ветка `build/product`, совпадает с origin/build/product.
- CI: не проверялся (dev).
- Version ID: `0500d635-86a8-4506-a5e2-5c596bcb09c9`.
- Цели: `https://stakeward-dev.stakeward.workers.dev`, `schedule: */2 * * * *`.
- Сборка сайта: devnet; Node v24.21.0, pnpm 12.8.1, wrangler 4.146.0.
- На этой папке прошли `build-output.test.ts` и `test-code-guard.test.ts`; после выгрузки файлы не изменились.
- Сверить сайт с коммитом: `pnpm verify-deploy --env dev --commit 98a8bcf092fcaf46fc3b117979a4665dc5b9ff6c`.

| файл | байт | sha256 |
|---|---|---|
| `_headers` | 710 | `53fa331e2041fd9fa0cee0eafd85263b3c396891499e4cf93819bf1e727b6bd0` |
| `assets/ComponentsSection-aqhB7aHz.js` | 12191 | `229efa24c5914488a926dbebbe7317a6a4ebb6ccbb59efe84bab7473948e6e5f` |
| `assets/DevCosignPage-PPs3b4LO.js` | 43831 | `722e88828e4540f357c53ae7e771f28b8f5221a30ce98bc6531588dee6824dba` |
| `assets/DevUiPage-CsxM4HcW.js` | 23612 | `fe6d0dca02270f1da76906a4d50cadd0867870dd15391157803b071a91acbf39` |
| `assets/FlowsSection-BOeG82Z-.js` | 10568 | `0d275dfdab5b827e4d9b47d77a312d1bfe3c3bce302158363d4b2b079e9abdc3` |
| `assets/checkbox-DPmz-jBq.js` | 4700 | `01cc1879d71505fdbc5870736a92e456db1ab99b70d8f0d421f6e09a4b2b8c89` |
| `assets/command-block-GqAt3_3e.js` | 28704 | `c007635de64ba9b7880d38d6fc8ba5e78493cb38d2cff696076b63d5d66afe18` |
| `assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2` | 7420 | `2317fa4bb293c9c0b110e18315d529235c47a0ddd3338cea3d8c7955e927899e` |
| `assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2` | 15084 | `6894439694946a589d157ece003086960a6a4013d74a813dab7602efdb3d8c09` |
| `assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2` | 16512 | `824f485b5d26e2f2da3c2b236132ece1bc8e4e43373452950bb0e40548b4313f` |
| `assets/geist-latin-wght-normal-BgDaEnEv.woff2` | 29400 | `19f9c92546aa300c312235e3125af1b81394d8db9a4bc4a425cd5b641d2d54e1` |
| `assets/geist-mono-cyrillic-ext-wght-normal-X_5orZeX.woff2` | 6176 | `cd8800999070b729e1cc0bf7a48da6c3ac096a044251171b9a7574b56d96d4b4` |
| `assets/geist-mono-cyrillic-wght-normal-DiZS0aHC.woff2` | 12940 | `4866787fc952dbdbd591d6923d67bc21c2d894b93f34ab69d0cdf25d47bfb2df` |
| `assets/geist-mono-latin-ext-wght-normal-Bwz-egvJ.woff2` | 14696 | `1a189eb997c3e2ece68373e387afaec9e8617424186c4b1ab3cff7c54ba6223b` |
| `assets/geist-mono-latin-wght-normal-XN7g48iV.woff2` | 23128 | `684ad5b531f81d43c1e8c7038262d5db7cdc1f68006e04d6c7769efa8d33c8cc` |
| `assets/geist-mono-symbols2-wght-normal-CO5SzqOn.woff2` | 5812 | `5bb66d8319ba1602bb2eb67dce8d79c2b4687be8ce183a0574433e949b3c60ad` |
| `assets/geist-mono-vietnamese-wght-normal-DadHysG0.woff2` | 7696 | `d39b60889a94a527a7f73c7988a2d6efb6c081614aef683b0b386c02d74c2175` |
| `assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2` | 8004 | `8fa40e5d248247735eb97a0bd593b8852440430600d6ba01364c31fe0abc1fe1` |
| `assets/index-Bi7a-6Wa.css` | 37411 | `d096f74c9553bc6b51d7256ec11479e8878ef964cd6acd4ef05197a08543e2bf` |
| `assets/index-CVXVMk8c.js` | 473480 | `b47fcdc3a8354f0b7b4536d8ec7627183e89b13434a2802a58949e6918c4456a` |
| `assets/info-Cn2sRaiR.js` | 233 | `ffe7afdb991b39145fc6b974d88d1f999193ed121d2b0fcdf3dc8585a350dca6` |
| `assets/label-CEIjRbm8.js` | 165599 | `9c68ee35f6a068807b28a74c00e58a6fad78aff07ddd1a22a87f7e01ebca47d1` |
| `assets/nonce-D8jLtlaz.js` | 3861 | `2e8516655043e2d1d8332f2361ba1ff58398eebb6542ee3765674b656a856b9f` |
| `assets/samples-Cwys7LiL.js` | 9472 | `341943fa09d40f37ba1a6439e2187063af245d1ea9221387c60e16acf2f8312e` |
| `assets/use-load-DG8NeVyx.js` | 181050 | `74c038c7991567dd2ce3ca107ef6ada0d19ed004f672e0e8b52aa397be1fecb3` |
| `favicon.svg` | 325 | `7c88716d99402fcf990c7d778fdfefccb7581c467c8dee53354f4c4686c3be24` |
| `index.html` | 1034 | `2932ea68eaf86e96fe77868c34b5ad71802807d51bb477dbc75ce88f0ffde0ae` |

## dev · 2026-10-08 19:54:10 UTC

- Коммит: `2c6207a2b33e0f51370b5a169c150956e63ae638`, ветка `build/product`, совпадает с origin/build/product.
- CI: не проверялся (dev).
- Version ID: `e95b8b86-b510-40bc-acce-f51ce76db3f3`.
- Цели: `https://stakeward-dev.stakeward.workers.dev`, `schedule: */2 * * * *`.
- Сборка сайта: devnet; Node v24.21.0, pnpm 12.8.1, wrangler 4.146.0.
- На этой папке прошли `build-output.test.ts` и `test-code-guard.test.ts`; после выгрузки файлы не изменились.
- Сверить сайт с коммитом: `pnpm verify-deploy --env dev --commit 2c6207a2b33e0f51370b5a169c150956e63ae638`.

| файл | байт | sha256 |
|---|---|---|
| `_headers` | 710 | `53fa331e2041fd9fa0cee0eafd85263b3c396891499e4cf93819bf1e727b6bd0` |
| `assets/ComponentsSection-Cbjb8Gze.js` | 12191 | `76a674dab6214f9d470f7a23bfc69f8bd7b3c66d95d2c2a5179d095617535729` |
| `assets/DevCosignPage-B-bknMHg.js` | 43884 | `24034f040ad94def14e3786d75b335257d473baea82b5b75104c3af86bd0575a` |
| `assets/DevUiPage-CxlSvvHv.js` | 23612 | `816a186b422101dba3577256f3262a62ad7730208655f694855d7a86f04a9e28` |
| `assets/FlowsSection-COse3qxw.js` | 10568 | `62c1e2ef8ab3ac504a05e1caa28cacd6c3765f3490273e3c0c354d4518fae951` |
| `assets/checkbox-DPmz-jBq.js` | 4700 | `01cc1879d71505fdbc5870736a92e456db1ab99b70d8f0d421f6e09a4b2b8c89` |
| `assets/command-block-GqAt3_3e.js` | 28704 | `c007635de64ba9b7880d38d6fc8ba5e78493cb38d2cff696076b63d5d66afe18` |
| `assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2` | 7420 | `2317fa4bb293c9c0b110e18315d529235c47a0ddd3338cea3d8c7955e927899e` |
| `assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2` | 15084 | `6894439694946a589d157ece003086960a6a4013d74a813dab7602efdb3d8c09` |
| `assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2` | 16512 | `824f485b5d26e2f2da3c2b236132ece1bc8e4e43373452950bb0e40548b4313f` |
| `assets/geist-latin-wght-normal-BgDaEnEv.woff2` | 29400 | `19f9c92546aa300c312235e3125af1b81394d8db9a4bc4a425cd5b641d2d54e1` |
| `assets/geist-mono-cyrillic-ext-wght-normal-X_5orZeX.woff2` | 6176 | `cd8800999070b729e1cc0bf7a48da6c3ac096a044251171b9a7574b56d96d4b4` |
| `assets/geist-mono-cyrillic-wght-normal-DiZS0aHC.woff2` | 12940 | `4866787fc952dbdbd591d6923d67bc21c2d894b93f34ab69d0cdf25d47bfb2df` |
| `assets/geist-mono-latin-ext-wght-normal-Bwz-egvJ.woff2` | 14696 | `1a189eb997c3e2ece68373e387afaec9e8617424186c4b1ab3cff7c54ba6223b` |
| `assets/geist-mono-latin-wght-normal-XN7g48iV.woff2` | 23128 | `684ad5b531f81d43c1e8c7038262d5db7cdc1f68006e04d6c7769efa8d33c8cc` |
| `assets/geist-mono-symbols2-wght-normal-CO5SzqOn.woff2` | 5812 | `5bb66d8319ba1602bb2eb67dce8d79c2b4687be8ce183a0574433e949b3c60ad` |
| `assets/geist-mono-vietnamese-wght-normal-DadHysG0.woff2` | 7696 | `d39b60889a94a527a7f73c7988a2d6efb6c081614aef683b0b386c02d74c2175` |
| `assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2` | 8004 | `8fa40e5d248247735eb97a0bd593b8852440430600d6ba01364c31fe0abc1fe1` |
| `assets/index-0RBq1IpC.js` | 473286 | `de3e1166800709bffb4f5bb118daa552d86eb8ac8583903476ad83e61c5ba6aa` |
| `assets/index-BnmEQcbk.css` | 37435 | `229180aaca01407e0d3849e48d7db59c2945feec0b83149053ac9f61760ccbb0` |
| `assets/info-Cn2sRaiR.js` | 233 | `ffe7afdb991b39145fc6b974d88d1f999193ed121d2b0fcdf3dc8585a350dca6` |
| `assets/label-CEIjRbm8.js` | 165599 | `9c68ee35f6a068807b28a74c00e58a6fad78aff07ddd1a22a87f7e01ebca47d1` |
| `assets/nonce-D40SsfhB.js` | 3989 | `392f16fb35965bf5e7462c3d43fb9c8d3afd1bcc2259e7d153e8b704a7b949c3` |
| `assets/samples-Cwys7LiL.js` | 9472 | `341943fa09d40f37ba1a6439e2187063af245d1ea9221387c60e16acf2f8312e` |
| `assets/use-load-DG8NeVyx.js` | 181050 | `74c038c7991567dd2ce3ca107ef6ada0d19ed004f672e0e8b52aa397be1fecb3` |
| `favicon.svg` | 325 | `7c88716d99402fcf990c7d778fdfefccb7581c467c8dee53354f4c4686c3be24` |
| `index.html` | 1034 | `54aec9e2e3d19ce6813b2bea6dc99bccc0ab7010841118686a50271e72cbff37` |

## dev · 2026-10-09 09:57:32 UTC

- Коммит: `cc439c06df8393e57c63f7dd198a91f3cb4eaf94`, ветка `main`, совпадает с origin/main.
- CI: не проверялся (dev).
- Version ID: `7c2a4078-986b-46bf-8694-0cc67503534b`.
- Цели: `https://stakeward-dev.stakeward.workers.dev`, `schedule: */2 * * * *`.
- Сборка сайта: devnet; Node v24.21.0, pnpm 12.8.1, wrangler 4.146.0.
- На этой папке прошли `build-output.test.ts` и `test-code-guard.test.ts`; после выгрузки файлы не изменились.
- Сверить сайт с коммитом: `pnpm verify-deploy --env dev --commit cc439c06df8393e57c63f7dd198a91f3cb4eaf94`.

| файл | байт | sha256 |
|---|---|---|
| `_headers` | 710 | `53fa331e2041fd9fa0cee0eafd85263b3c396891499e4cf93819bf1e727b6bd0` |
| `assets/ComponentsSection-C14I4Khn.js` | 23373 | `e90996f2934f8dbd9193047cfc047a20cadfaa17dbc96ac6ddd5ca02c2f15ae8` |
| `assets/DevCosignPage-CWjoDIrS.js` | 43614 | `276387401ca31c32d3109999f24da102f0e4f8bd388e906c53959bc1ca207fed` |
| `assets/DevUiPage-hnixkn_z.js` | 31075 | `a704e9ee254a12e5df5bb29de576e76548a4c7f8cab8e960b600e3ed90ccf525` |
| `assets/FlowsSection-Bfhc2s0U.js` | 10692 | `549b0809bc03a60eaf54cecd94e618de534dddd1f0b3a0dc5bfbe67f3d6ae767` |
| `assets/action-bar-BYazf6_b.js` | 4011 | `1a9f91c6406bc50343943e8f798499bb000a4b70b7fcb301cfa011297e9d5168` |
| `assets/command-block-DjdvhVHB.js` | 31684 | `f6812618b4b10c3ef5cbc6fe673c9a3bcc748356bd7d730e1bbecb6f00270224` |
| `assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2` | 7420 | `2317fa4bb293c9c0b110e18315d529235c47a0ddd3338cea3d8c7955e927899e` |
| `assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2` | 15084 | `6894439694946a589d157ece003086960a6a4013d74a813dab7602efdb3d8c09` |
| `assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2` | 16512 | `824f485b5d26e2f2da3c2b236132ece1bc8e4e43373452950bb0e40548b4313f` |
| `assets/geist-latin-wght-normal-BgDaEnEv.woff2` | 29400 | `19f9c92546aa300c312235e3125af1b81394d8db9a4bc4a425cd5b641d2d54e1` |
| `assets/geist-mono-cyrillic-ext-wght-normal-X_5orZeX.woff2` | 6176 | `cd8800999070b729e1cc0bf7a48da6c3ac096a044251171b9a7574b56d96d4b4` |
| `assets/geist-mono-cyrillic-wght-normal-DiZS0aHC.woff2` | 12940 | `4866787fc952dbdbd591d6923d67bc21c2d894b93f34ab69d0cdf25d47bfb2df` |
| `assets/geist-mono-latin-ext-wght-normal-Bwz-egvJ.woff2` | 14696 | `1a189eb997c3e2ece68373e387afaec9e8617424186c4b1ab3cff7c54ba6223b` |
| `assets/geist-mono-latin-wght-normal-XN7g48iV.woff2` | 23128 | `684ad5b531f81d43c1e8c7038262d5db7cdc1f68006e04d6c7769efa8d33c8cc` |
| `assets/geist-mono-symbols2-wght-normal-CO5SzqOn.woff2` | 5812 | `5bb66d8319ba1602bb2eb67dce8d79c2b4687be8ce183a0574433e949b3c60ad` |
| `assets/geist-mono-vietnamese-wght-normal-DadHysG0.woff2` | 7696 | `d39b60889a94a527a7f73c7988a2d6efb6c081614aef683b0b386c02d74c2175` |
| `assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2` | 8004 | `8fa40e5d248247735eb97a0bd593b8852440430600d6ba01364c31fe0abc1fe1` |
| `assets/index-BXjlKwG-.js` | 506099 | `db0b12ca97e8aa9453305ee63d70694faa389fb4c1419e80960e0f116dd1a1fc` |
| `assets/index-D_XFECCg.css` | 50105 | `9fffcedf372b5ed23d74c7d8f9ec33fce991fc4597a7285e01254507f8836bf4` |
| `assets/info-DYZDieJC.js` | 238 | `9a2ba6ab9c73c0311e0e956314749735f60f5aeba803c3fe7c488e3d56c18132` |
| `assets/nonce-CbP_fUrq.js` | 3995 | `043ede9ddb38224541a5c5a023a345009b203b1644216d9b8892f76b1ce1c1cf` |
| `assets/risk-note-BhrKf1uW.js` | 316202 | `ab040893222c0adf9d12c3ac65f56d4dff0d45d55d92dfc76656158ea55fa536` |
| `assets/rolldown-runtime-hePW80VL.js` | 716 | `580ad8c58061a4dde99bde0a56905e382f0568516ee2f5b84dbfb52085709021` |
| `assets/samples-D3NqsYMz.js` | 9634 | `dda538c5d8d1da1afe7ae7554505b1f7bcfc7fe2ab596d6016b969b779dd0bb5` |
| `assets/use-load-CCIf0XO2.js` | 45368 | `cde60d7515ab6f0883d95e978b6d3aa768b82c76ac7aacf9452ebfb3336748cd` |
| `favicon.svg` | 325 | `7c88716d99402fcf990c7d778fdfefccb7581c467c8dee53354f4c4686c3be24` |
| `index.html` | 1127 | `2bc7f27874dae480c8f897571d2c7e4829f7123bffebe26517f0ccf5c62656e0` |

## prod · 2026-10-09 10:05:07 UTC

- Коммит: `9e5ced029cad57171ead3f3a46a1b6ff62461ca9`, ветка `main`, совпадает с origin/main.
- CI: задача `check` на этом коммите прошла (GitHub Actions).
- Version ID: `2da2df53-6472-4693-b6b8-99f732ba266b`.
- Цели: `https://stakeward-prod.stakeward.workers.dev`, `schedule: */2 * * * *`.
- Сборка сайта: mainnet; Node v24.21.0, pnpm 12.8.1, wrangler 4.146.0.
- На этой папке прошли `build-output.test.ts` и `test-code-guard.test.ts`; после выгрузки файлы не изменились.
- Сверить сайт с коммитом: `pnpm verify-deploy --env prod --commit 9e5ced029cad57171ead3f3a46a1b6ff62461ca9`.

| файл | байт | sha256 |
|---|---|---|
| `_headers` | 710 | `53fa331e2041fd9fa0cee0eafd85263b3c396891499e4cf93819bf1e727b6bd0` |
| `assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2` | 7420 | `2317fa4bb293c9c0b110e18315d529235c47a0ddd3338cea3d8c7955e927899e` |
| `assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2` | 15084 | `6894439694946a589d157ece003086960a6a4013d74a813dab7602efdb3d8c09` |
| `assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2` | 16512 | `824f485b5d26e2f2da3c2b236132ece1bc8e4e43373452950bb0e40548b4313f` |
| `assets/geist-latin-wght-normal-BgDaEnEv.woff2` | 29400 | `19f9c92546aa300c312235e3125af1b81394d8db9a4bc4a425cd5b641d2d54e1` |
| `assets/geist-mono-cyrillic-ext-wght-normal-X_5orZeX.woff2` | 6176 | `cd8800999070b729e1cc0bf7a48da6c3ac096a044251171b9a7574b56d96d4b4` |
| `assets/geist-mono-cyrillic-wght-normal-DiZS0aHC.woff2` | 12940 | `4866787fc952dbdbd591d6923d67bc21c2d894b93f34ab69d0cdf25d47bfb2df` |
| `assets/geist-mono-latin-ext-wght-normal-Bwz-egvJ.woff2` | 14696 | `1a189eb997c3e2ece68373e387afaec9e8617424186c4b1ab3cff7c54ba6223b` |
| `assets/geist-mono-latin-wght-normal-XN7g48iV.woff2` | 23128 | `684ad5b531f81d43c1e8c7038262d5db7cdc1f68006e04d6c7769efa8d33c8cc` |
| `assets/geist-mono-symbols2-wght-normal-CO5SzqOn.woff2` | 5812 | `5bb66d8319ba1602bb2eb67dce8d79c2b4687be8ce183a0574433e949b3c60ad` |
| `assets/geist-mono-vietnamese-wght-normal-DadHysG0.woff2` | 7696 | `d39b60889a94a527a7f73c7988a2d6efb6c081614aef683b0b386c02d74c2175` |
| `assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2` | 8004 | `8fa40e5d248247735eb97a0bd593b8852440430600d6ba01364c31fe0abc1fe1` |
| `assets/index-Cji37Q4o.js` | 859453 | `2d5e08e28cc3ea91cf3c648300254045c95b627bc00bd86f5ba1b8aae805bc7c` |
| `assets/index-D_XFECCg.css` | 50105 | `9fffcedf372b5ed23d74c7d8f9ec33fce991fc4597a7285e01254507f8836bf4` |
| `favicon.svg` | 325 | `7c88716d99402fcf990c7d778fdfefccb7581c467c8dee53354f4c4686c3be24` |
| `index.html` | 565 | `cf7d9fbcd7a57e4b3617faabeb81d6cd1390bacbffddc9e33ae11dccadaaa6f4` |

## dev · 2026-10-10 14:52:10 UTC

- Коммит: `f8027657ffa149a6a68760d92ad90864cc978ca1`, ветка `main`, совпадает с origin/main.
- CI: не проверялся (dev).
- Version ID: `75ff9ab4-c2fb-451b-8960-fc8786af5b1a`.
- Запуск: GitHub Actions deploy (D115).
- Цели: `https://stakeward-dev.stakeward.workers.dev`, `schedule: */2 * * * *`.
- Сборка сайта: devnet; Node v24.21.0, pnpm 12.8.1, wrangler 4.146.0.
- На этой папке прошли `build-output.test.ts` и `test-code-guard.test.ts`; после выгрузки файлы не изменились.
- Сверить сайт с коммитом: `pnpm verify-deploy --env dev --commit f8027657ffa149a6a68760d92ad90864cc978ca1`.

| файл | байт | sha256 |
|---|---|---|
| `_headers` | 710 | `53fa331e2041fd9fa0cee0eafd85263b3c396891499e4cf93819bf1e727b6bd0` |
| `assets/ComponentsSection-C14I4Khn.js` | 23373 | `e90996f2934f8dbd9193047cfc047a20cadfaa17dbc96ac6ddd5ca02c2f15ae8` |
| `assets/DevCosignPage-CWjoDIrS.js` | 43614 | `276387401ca31c32d3109999f24da102f0e4f8bd388e906c53959bc1ca207fed` |
| `assets/DevUiPage-hnixkn_z.js` | 31075 | `a704e9ee254a12e5df5bb29de576e76548a4c7f8cab8e960b600e3ed90ccf525` |
| `assets/FlowsSection-Bfhc2s0U.js` | 10692 | `549b0809bc03a60eaf54cecd94e618de534dddd1f0b3a0dc5bfbe67f3d6ae767` |
| `assets/action-bar-BYazf6_b.js` | 4011 | `1a9f91c6406bc50343943e8f798499bb000a4b70b7fcb301cfa011297e9d5168` |
| `assets/command-block-DjdvhVHB.js` | 31684 | `f6812618b4b10c3ef5cbc6fe673c9a3bcc748356bd7d730e1bbecb6f00270224` |
| `assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2` | 7420 | `2317fa4bb293c9c0b110e18315d529235c47a0ddd3338cea3d8c7955e927899e` |
| `assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2` | 15084 | `6894439694946a589d157ece003086960a6a4013d74a813dab7602efdb3d8c09` |
| `assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2` | 16512 | `824f485b5d26e2f2da3c2b236132ece1bc8e4e43373452950bb0e40548b4313f` |
| `assets/geist-latin-wght-normal-BgDaEnEv.woff2` | 29400 | `19f9c92546aa300c312235e3125af1b81394d8db9a4bc4a425cd5b641d2d54e1` |
| `assets/geist-mono-cyrillic-ext-wght-normal-X_5orZeX.woff2` | 6176 | `cd8800999070b729e1cc0bf7a48da6c3ac096a044251171b9a7574b56d96d4b4` |
| `assets/geist-mono-cyrillic-wght-normal-DiZS0aHC.woff2` | 12940 | `4866787fc952dbdbd591d6923d67bc21c2d894b93f34ab69d0cdf25d47bfb2df` |
| `assets/geist-mono-latin-ext-wght-normal-Bwz-egvJ.woff2` | 14696 | `1a189eb997c3e2ece68373e387afaec9e8617424186c4b1ab3cff7c54ba6223b` |
| `assets/geist-mono-latin-wght-normal-XN7g48iV.woff2` | 23128 | `684ad5b531f81d43c1e8c7038262d5db7cdc1f68006e04d6c7769efa8d33c8cc` |
| `assets/geist-mono-symbols2-wght-normal-CO5SzqOn.woff2` | 5812 | `5bb66d8319ba1602bb2eb67dce8d79c2b4687be8ce183a0574433e949b3c60ad` |
| `assets/geist-mono-vietnamese-wght-normal-DadHysG0.woff2` | 7696 | `d39b60889a94a527a7f73c7988a2d6efb6c081614aef683b0b386c02d74c2175` |
| `assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2` | 8004 | `8fa40e5d248247735eb97a0bd593b8852440430600d6ba01364c31fe0abc1fe1` |
| `assets/index-BXjlKwG-.js` | 506099 | `db0b12ca97e8aa9453305ee63d70694faa389fb4c1419e80960e0f116dd1a1fc` |
| `assets/index-D_XFECCg.css` | 50105 | `9fffcedf372b5ed23d74c7d8f9ec33fce991fc4597a7285e01254507f8836bf4` |
| `assets/info-DYZDieJC.js` | 238 | `9a2ba6ab9c73c0311e0e956314749735f60f5aeba803c3fe7c488e3d56c18132` |
| `assets/nonce-CbP_fUrq.js` | 3995 | `043ede9ddb38224541a5c5a023a345009b203b1644216d9b8892f76b1ce1c1cf` |
| `assets/risk-note-BhrKf1uW.js` | 316202 | `ab040893222c0adf9d12c3ac65f56d4dff0d45d55d92dfc76656158ea55fa536` |
| `assets/rolldown-runtime-hePW80VL.js` | 716 | `580ad8c58061a4dde99bde0a56905e382f0568516ee2f5b84dbfb52085709021` |
| `assets/samples-D3NqsYMz.js` | 9634 | `dda538c5d8d1da1afe7ae7554505b1f7bcfc7fe2ab596d6016b969b779dd0bb5` |
| `assets/use-load-CCIf0XO2.js` | 45368 | `cde60d7515ab6f0883d95e978b6d3aa768b82c76ac7aacf9452ebfb3336748cd` |
| `favicon.svg` | 325 | `7c88716d99402fcf990c7d778fdfefccb7581c467c8dee53354f4c4686c3be24` |
| `index.html` | 1127 | `2bc7f27874dae480c8f897571d2c7e4829f7123bffebe26517f0ccf5c62656e0` |

## prod · 2026-10-10 14:53:29 UTC

- Коммит: `f8027657ffa149a6a68760d92ad90864cc978ca1`, ветка `main`, совпадает с origin/main.
- CI: задача `check` на этом коммите прошла (GitHub Actions).
- Version ID: `fcdda220-6e9a-44eb-ada8-c4a49fb42862`.
- Запуск: GitHub Actions deploy (D115).
- Цели: `https://stakeward-prod.stakeward.workers.dev`, `schedule: */2 * * * *`.
- Сборка сайта: mainnet; Node v24.21.0, pnpm 12.8.1, wrangler 4.146.0.
- На этой папке прошли `build-output.test.ts` и `test-code-guard.test.ts`; после выгрузки файлы не изменились.
- Сверить сайт с коммитом: `pnpm verify-deploy --env prod --commit f8027657ffa149a6a68760d92ad90864cc978ca1`.

| файл | байт | sha256 |
|---|---|---|
| `_headers` | 710 | `53fa331e2041fd9fa0cee0eafd85263b3c396891499e4cf93819bf1e727b6bd0` |
| `assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2` | 7420 | `2317fa4bb293c9c0b110e18315d529235c47a0ddd3338cea3d8c7955e927899e` |
| `assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2` | 15084 | `6894439694946a589d157ece003086960a6a4013d74a813dab7602efdb3d8c09` |
| `assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2` | 16512 | `824f485b5d26e2f2da3c2b236132ece1bc8e4e43373452950bb0e40548b4313f` |
| `assets/geist-latin-wght-normal-BgDaEnEv.woff2` | 29400 | `19f9c92546aa300c312235e3125af1b81394d8db9a4bc4a425cd5b641d2d54e1` |
| `assets/geist-mono-cyrillic-ext-wght-normal-X_5orZeX.woff2` | 6176 | `cd8800999070b729e1cc0bf7a48da6c3ac096a044251171b9a7574b56d96d4b4` |
| `assets/geist-mono-cyrillic-wght-normal-DiZS0aHC.woff2` | 12940 | `4866787fc952dbdbd591d6923d67bc21c2d894b93f34ab69d0cdf25d47bfb2df` |
| `assets/geist-mono-latin-ext-wght-normal-Bwz-egvJ.woff2` | 14696 | `1a189eb997c3e2ece68373e387afaec9e8617424186c4b1ab3cff7c54ba6223b` |
| `assets/geist-mono-latin-wght-normal-XN7g48iV.woff2` | 23128 | `684ad5b531f81d43c1e8c7038262d5db7cdc1f68006e04d6c7769efa8d33c8cc` |
| `assets/geist-mono-symbols2-wght-normal-CO5SzqOn.woff2` | 5812 | `5bb66d8319ba1602bb2eb67dce8d79c2b4687be8ce183a0574433e949b3c60ad` |
| `assets/geist-mono-vietnamese-wght-normal-DadHysG0.woff2` | 7696 | `d39b60889a94a527a7f73c7988a2d6efb6c081614aef683b0b386c02d74c2175` |
| `assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2` | 8004 | `8fa40e5d248247735eb97a0bd593b8852440430600d6ba01364c31fe0abc1fe1` |
| `assets/index-Cji37Q4o.js` | 859453 | `2d5e08e28cc3ea91cf3c648300254045c95b627bc00bd86f5ba1b8aae805bc7c` |
| `assets/index-D_XFECCg.css` | 50105 | `9fffcedf372b5ed23d74c7d8f9ec33fce991fc4597a7285e01254507f8836bf4` |
| `favicon.svg` | 325 | `7c88716d99402fcf990c7d778fdfefccb7581c467c8dee53354f4c4686c3be24` |
| `index.html` | 565 | `cf7d9fbcd7a57e4b3617faabeb81d6cd1390bacbffddc9e33ae11dccadaaa6f4` |

## dev · 2026-10-10 21:44:42 UTC

- Коммит: `43e24ecd9d0f5e0eef3a93fe77e3948dea20203c`, ветка `main`, совпадает с origin/main.
- CI: не проверялся (dev).
- Version ID: `9ba0a919-8286-4396-aae3-9fa77325c982`.
- Запуск: GitHub Actions deploy (D115).
- Цели: `https://stakeward-dev.stakeward.workers.dev`, `schedule: */2 * * * *`.
- Сборка сайта: devnet; Node v24.21.0, pnpm 12.8.1, wrangler 4.146.0.
- На этой папке прошли `build-output.test.ts` и `test-code-guard.test.ts`; после выгрузки файлы не изменились.
- Сверить сайт с коммитом: `pnpm verify-deploy --env dev --commit 43e24ecd9d0f5e0eef3a93fe77e3948dea20203c`.

| файл | байт | sha256 |
|---|---|---|
| `_headers` | 710 | `53fa331e2041fd9fa0cee0eafd85263b3c396891499e4cf93819bf1e727b6bd0` |
| `assets/ComponentsSection-DEvty-gf.js` | 23378 | `f08856e236254a5977f8558479f6d9da66cf1b31903774a5a937b464e6e182a6` |
| `assets/DevCosignPage-BBK8CUXt.js` | 43457 | `921bf3a59df9034c6676fe2247cc7232067661e211790c3a4decfb0f1c44fba2` |
| `assets/DevUiPage-B-SxMkWk.js` | 30200 | `f4977f23c154bcb668ac7b0d7e21fe2de9b9ed090bb39bdd42122e808c18a0d0` |
| `assets/FlowsSection-aIFGDX0l.js` | 10692 | `5eea8e4b8e32a0097f54b5c8c9f9dfe814b54a1fc969af635b88801b5bb3beb6` |
| `assets/action-bar-DYmZdLCM.js` | 4011 | `b805124f133d74a8dd13a70731715e86441d2d4e77c4c9754bee6b1eabd364ea` |
| `assets/command-block-B4Ho54y5.js` | 31785 | `fef3502590e705e6612b3ef3f2fc682df322ee4157c5ef43c9e9783bf3c714d5` |
| `assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2` | 7420 | `2317fa4bb293c9c0b110e18315d529235c47a0ddd3338cea3d8c7955e927899e` |
| `assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2` | 15084 | `6894439694946a589d157ece003086960a6a4013d74a813dab7602efdb3d8c09` |
| `assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2` | 16512 | `824f485b5d26e2f2da3c2b236132ece1bc8e4e43373452950bb0e40548b4313f` |
| `assets/geist-latin-wght-normal-BgDaEnEv.woff2` | 29400 | `19f9c92546aa300c312235e3125af1b81394d8db9a4bc4a425cd5b641d2d54e1` |
| `assets/geist-mono-cyrillic-ext-wght-normal-X_5orZeX.woff2` | 6176 | `cd8800999070b729e1cc0bf7a48da6c3ac096a044251171b9a7574b56d96d4b4` |
| `assets/geist-mono-cyrillic-wght-normal-DiZS0aHC.woff2` | 12940 | `4866787fc952dbdbd591d6923d67bc21c2d894b93f34ab69d0cdf25d47bfb2df` |
| `assets/geist-mono-latin-ext-wght-normal-Bwz-egvJ.woff2` | 14696 | `1a189eb997c3e2ece68373e387afaec9e8617424186c4b1ab3cff7c54ba6223b` |
| `assets/geist-mono-latin-wght-normal-XN7g48iV.woff2` | 23128 | `684ad5b531f81d43c1e8c7038262d5db7cdc1f68006e04d6c7769efa8d33c8cc` |
| `assets/geist-mono-symbols2-wght-normal-CO5SzqOn.woff2` | 5812 | `5bb66d8319ba1602bb2eb67dce8d79c2b4687be8ce183a0574433e949b3c60ad` |
| `assets/geist-mono-vietnamese-wght-normal-DadHysG0.woff2` | 7696 | `d39b60889a94a527a7f73c7988a2d6efb6c081614aef683b0b386c02d74c2175` |
| `assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2` | 8004 | `8fa40e5d248247735eb97a0bd593b8852440430600d6ba01364c31fe0abc1fe1` |
| `assets/index-B2GRDqkr.js` | 532845 | `abad2c7f268705042ac53b6664666dfb3f6825f8f78c01511ca803426769e230` |
| `assets/index-wdtkSFSp.css` | 50702 | `aa5c408f6e5cf3594b0635b42da429766dfc5f95dc1632bc152021dcf4f7611e` |
| `assets/info-B5ACwP-2.js` | 238 | `7c10b255a2cf5d8b52e4e6286c27e89c6cf71581d7dabc30bb401b80ef55919b` |
| `assets/nonce-BQxVUWJG.js` | 4021 | `0fa7a5dd9baa381924fbc7b167103262135eb7d116d9ca912256c3ae1b3ed3a2` |
| `assets/risk-note-2roQcwcC.js` | 326918 | `5a39ac57ef08e9cebcb6bc4029d3e157875328375ecc3d396bb435227a480e71` |
| `assets/rolldown-runtime-hePW80VL.js` | 716 | `580ad8c58061a4dde99bde0a56905e382f0568516ee2f5b84dbfb52085709021` |
| `assets/samples-DTQRkp7L.js` | 9634 | `1a558e800d21d0d1df7cc7ac419ccdb3a5c161fa499a171b982998d851a0f8a7` |
| `assets/use-load-DULoWWy3.js` | 47304 | `69c04be0cb8697f9233d30216bad5eaaa6b72914a4ad4d17181db481329fdd3b` |
| `favicon.svg` | 325 | `7c88716d99402fcf990c7d778fdfefccb7581c467c8dee53354f4c4686c3be24` |
| `index.html` | 1127 | `0b7eec8819156cf61381b0ca581cdf35f022446089a0fbaed627d22f44dae398` |

## prod · 2026-10-10 21:45:47 UTC

- Коммит: `43e24ecd9d0f5e0eef3a93fe77e3948dea20203c`, ветка `main`, совпадает с origin/main.
- CI: задача `check` на этом коммите прошла (GitHub Actions).
- Version ID: `a0e1092e-d544-4487-bb11-f04c56e19984`.
- Запуск: GitHub Actions deploy (D115).
- Цели: `https://stakeward-prod.stakeward.workers.dev`, `schedule: */2 * * * *`.
- Сборка сайта: mainnet; Node v24.21.0, pnpm 12.8.1, wrangler 4.146.0.
- На этой папке прошли `build-output.test.ts` и `test-code-guard.test.ts`; после выгрузки файлы не изменились.
- Сверить сайт с коммитом: `pnpm verify-deploy --env prod --commit 43e24ecd9d0f5e0eef3a93fe77e3948dea20203c`.

| файл | байт | sha256 |
|---|---|---|
| `_headers` | 710 | `53fa331e2041fd9fa0cee0eafd85263b3c396891499e4cf93819bf1e727b6bd0` |
| `assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2` | 7420 | `2317fa4bb293c9c0b110e18315d529235c47a0ddd3338cea3d8c7955e927899e` |
| `assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2` | 15084 | `6894439694946a589d157ece003086960a6a4013d74a813dab7602efdb3d8c09` |
| `assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2` | 16512 | `824f485b5d26e2f2da3c2b236132ece1bc8e4e43373452950bb0e40548b4313f` |
| `assets/geist-latin-wght-normal-BgDaEnEv.woff2` | 29400 | `19f9c92546aa300c312235e3125af1b81394d8db9a4bc4a425cd5b641d2d54e1` |
| `assets/geist-mono-cyrillic-ext-wght-normal-X_5orZeX.woff2` | 6176 | `cd8800999070b729e1cc0bf7a48da6c3ac096a044251171b9a7574b56d96d4b4` |
| `assets/geist-mono-cyrillic-wght-normal-DiZS0aHC.woff2` | 12940 | `4866787fc952dbdbd591d6923d67bc21c2d894b93f34ab69d0cdf25d47bfb2df` |
| `assets/geist-mono-latin-ext-wght-normal-Bwz-egvJ.woff2` | 14696 | `1a189eb997c3e2ece68373e387afaec9e8617424186c4b1ab3cff7c54ba6223b` |
| `assets/geist-mono-latin-wght-normal-XN7g48iV.woff2` | 23128 | `684ad5b531f81d43c1e8c7038262d5db7cdc1f68006e04d6c7769efa8d33c8cc` |
| `assets/geist-mono-symbols2-wght-normal-CO5SzqOn.woff2` | 5812 | `5bb66d8319ba1602bb2eb67dce8d79c2b4687be8ce183a0574433e949b3c60ad` |
| `assets/geist-mono-vietnamese-wght-normal-DadHysG0.woff2` | 7696 | `d39b60889a94a527a7f73c7988a2d6efb6c081614aef683b0b386c02d74c2175` |
| `assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2` | 8004 | `8fa40e5d248247735eb97a0bd593b8852440430600d6ba01364c31fe0abc1fe1` |
| `assets/index-VspvanKb.js` | 898430 | `baab53389f648c3979a9aed1d0b8f0c3b8988a607850d0e5683c67b7d6d4fcc3` |
| `assets/index-wdtkSFSp.css` | 50702 | `aa5c408f6e5cf3594b0635b42da429766dfc5f95dc1632bc152021dcf4f7611e` |
| `favicon.svg` | 325 | `7c88716d99402fcf990c7d778fdfefccb7581c467c8dee53354f4c4686c3be24` |
| `index.html` | 565 | `d2c5f4a55292bf2b109efa211c99f0c88758312a53332617556ec976a919c6a5` |

## prod · 2026-12-11 08:27:08 UTC

- Коммит: `8cc5da9064915c11c9644314b731ef5417329c89`, ветка `main`, совпадает с origin/main.
- CI: задача `check` на этом коммите прошла (GitHub Actions).
- Version ID: `08844b40-f02d-496e-9c62-8cd6403eaa2d`.
- Цели: `stakeward.com (custom domain - zone name: stakeward.com)`, `schedule: */2 * * * *`.
- Сборка сайта: mainnet; Node v24.22.3, pnpm 12.8.1, wrangler 4.146.0.
- На этой папке прошли `build-output.test.ts` и `test-code-guard.test.ts`; после выгрузки файлы не изменились.
- Сверить сайт с коммитом: `pnpm verify-deploy --env prod --commit 8cc5da9064915c11c9644314b731ef5417329c89`.

| файл | байт | sha256 |
|---|---|---|
| `_headers` | 710 | `53fa331e2041fd9fa0cee0eafd85263b3c396891499e4cf93819bf1e727b6bd0` |
| `app.html` | 1493 | `5a06bcc3fd282c8fce77c5ee43281dd13e240b749ba35c2d97f081e657341506` |
| `assets/ChallengePage-CbH8Bp5p.js` | 8429 | `9b9556757ca70e3783238bdb73cb947fe9b2a9d8365835ee3c55c07a3cc32e55` |
| `assets/action-bar-DiFgOejI.js` | 356108 | `7a166eff88f06faf0a06c8089c42b4ba51006132ded4d0e74c7f0dafbaf64a63` |
| `assets/es-DWDe2DeY.js` | 168294 | `a35445871d6175111ceffcf7b719d592ea05d515e397bb08584fc43fdedcabb6` |
| `assets/ibm-plex-mono-cyrillic-400-normal-BSMlKf0J.woff2` | 8356 | `7635422bd10ddbbcb0e0caa1154b928298f5c8319b8c00b30978d4395f4783ce` |
| `assets/ibm-plex-mono-cyrillic-400-normal-CEL4l2ZJ.woff` | 7204 | `42da81a28bbcddda6768a25a4b3105ee291e69d5fa6c74747bc51bbc6718c538` |
| `assets/ibm-plex-mono-cyrillic-500-normal-Ael50iVv.woff` | 7208 | `55a3af5e5ba0f565b4e66149cfe077ba88ac42cc3f68650a901d58eadbf9cd9b` |
| `assets/ibm-plex-mono-cyrillic-500-normal-Bq9vWWag.woff2` | 8460 | `1d89462e86cb8e87e7e9d6f6635605bd7c3081baca6caaecee84916bf7b60edc` |
| `assets/ibm-plex-mono-cyrillic-ext-400-normal-DMdlQ8Kv.woff` | 5820 | `0e4a2393e8ed3185ae300e4a202b6d9149d47d8a0e5bb8f1d1db33e76b86ecd1` |
| `assets/ibm-plex-mono-cyrillic-ext-400-normal-xuaO2J-f.woff2` | 6912 | `f8c22ec1804bd6966b70f43ac7c327025645b4c09597117fca2a5a6c750106fe` |
| `assets/ibm-plex-mono-cyrillic-ext-500-normal-BIfNGwUT.woff` | 5772 | `eadb2c427859b185761380143d1f42187fd7cbd94704b543e4c76c6368fbab52` |
| `assets/ibm-plex-mono-cyrillic-ext-500-normal-BqneJy0T.woff2` | 6972 | `3febe5c7f22e4b07b4552738673c3dbe8bced2dc5f48b866edf7ccd9552d109a` |
| `assets/ibm-plex-mono-latin-400-normal-CvHOgSBP.woff` | 13144 | `328d50b6ece9ca25c46eea3e885ba497f6237f2fb84ef7b92f88e14a1a25e381` |
| `assets/ibm-plex-mono-latin-400-normal-DMJ8VG8y.woff2` | 14708 | `08949f728dc52d528e69b1667d15c89a5686a4ee9a296ff90983985f99c380f7` |
| `assets/ibm-plex-mono-latin-500-normal-CB9ihrfo.woff` | 13156 | `09f018c58556e5801ecc49d5b5275dcff4c73311c2af6b88e31c51d76d076a9d` |
| `assets/ibm-plex-mono-latin-500-normal-DSY6xOcd.woff2` | 14888 | `01d285447409c8a588692162439a038b8cbd7871309ee20267b0d2d91c6e8e22` |
| `assets/ibm-plex-mono-latin-ext-400-normal-BmRBH3aV.woff2` | 13348 | `6bc0f226a5b7884a8170e3f62c63d7675609d4631bdc5931b5cdab81821f00eb` |
| `assets/ibm-plex-mono-latin-ext-400-normal-D3D2R8hC.woff` | 11768 | `f8ddaa0ab9d3c052c9fe035751c8214b7e0d59e6e7b69b045f8659c2fe4dced2` |
| `assets/ibm-plex-mono-latin-ext-500-normal-CAhNIIs5.woff2` | 13432 | `6bb06407c97584b0867a959e05e8874693bfeb8c317de190811c51598f2d99ea` |
| `assets/ibm-plex-mono-latin-ext-500-normal-CZ70TYgx.woff` | 11768 | `ff5da89c3ee20d38359943b61a7aae9200d2a0f61cf95ca10a7cccef81da2ff5` |
| `assets/ibm-plex-mono-vietnamese-400-normal-BulugwFq.woff2` | 5868 | `62632b6375305e70ddcafdd895218e6ae41a184fcd280a69c739460604ca00a9` |
| `assets/ibm-plex-mono-vietnamese-400-normal-DDuiU_S-.woff` | 5620 | `bced561d991e3f81c150c08e71f7fa849fcbff523560f6059245f2edce19b600` |
| `assets/ibm-plex-mono-vietnamese-500-normal-C8zxqsMH.woff` | 5616 | `755f62b418df17518aa0ea16b4232e546ce949a4ab7acc577071fa9be9e3dc88` |
| `assets/ibm-plex-mono-vietnamese-500-normal-DZ4AoWbu.woff2` | 6040 | `781633d95de88040fb77141d1e65d928c87c0144691fbc74da5a64d137a7e910` |
| `assets/ibm-plex-sans-cyrillic-400-normal-BTotfTJu.woff` | 13512 | `89b819d4fef67eda2ce2c12f2f2b3978141fb73faebeb23ec895a3d7f8e66964` |
| `assets/ibm-plex-sans-cyrillic-400-normal-DZqxrq2p.woff2` | 14800 | `69afad88a0740b6e5647f1104c9176a261f1ad9d60202f605456a983799752e9` |
| `assets/ibm-plex-sans-cyrillic-500-normal-ByOcLdNv.woff` | 13856 | `b9d946b2b727115f06753e92054d272861a8265468bdb267bc279d1447fac20f` |
| `assets/ibm-plex-sans-cyrillic-500-normal-CocWQlwt.woff2` | 15000 | `200be3a2a6b1789fb8824a4a74c7cccb7137e83fde6200ea78d8829f99d43546` |
| `assets/ibm-plex-sans-cyrillic-600-normal-71GNu3SW.woff2` | 15040 | `730becc6f005c18c31440f14d34677f2704a85e6afffd4bee6a64d5c95f45a55` |
| `assets/ibm-plex-sans-cyrillic-600-normal-BGq0mW3O.woff` | 13888 | `dc111b4254f64561fe50a3645f75bb66e4daa6b026c40d9e55de27f2671b8de0` |
| `assets/ibm-plex-sans-cyrillic-ext-400-normal-Dsrv2Tcn.woff` | 10288 | `e60c70b37422d621549800db28c60764e16ccce7403a2d2957a8ac079818b28a` |
| `assets/ibm-plex-sans-cyrillic-ext-400-normal-g30qAdWV.woff2` | 12148 | `e2580ad78906551e1f9ad621f608cd16ce4d5a992e53c651dd6b3504547576f2` |
| `assets/ibm-plex-sans-cyrillic-ext-500-normal-Cs5J6C77.woff2` | 12308 | `08578d906af6d986d12d966d91bf9e76a00ebb74288d5c0eb6fe27dbebe1975a` |
| `assets/ibm-plex-sans-cyrillic-ext-500-normal-DB5PtV2g.woff` | 10592 | `19928f2f784c679937745ed3949cd9ff4c3af792e2c6b26670e0741c68610400` |
| `assets/ibm-plex-sans-cyrillic-ext-600-normal-Bz0x94Yp.woff` | 10616 | `d3fc6b34ef8f2968cf6b1b548e3d49e8ad3b26ebe60eb01172621b059b7133e5` |
| `assets/ibm-plex-sans-cyrillic-ext-600-normal-DUMzJB7m.woff2` | 12304 | `d60d3d0b182753d5640e372c57669f508b79172ac4ff6b460d987ddd34cac199` |
| `assets/ibm-plex-sans-greek-400-normal-D9ESIMu3.woff` | 8760 | `8d899d62a1e18740c6f9d8c1a760be8e511ef222e54ab68d3bc88c94d0d104b0` |
| `assets/ibm-plex-sans-greek-400-normal-_efipK4i.woff2` | 9940 | `02296067bc904d2ad19b49445bdaf6586cc44704e668e16e248f708e5005a290` |
| `assets/ibm-plex-sans-greek-500-normal-CuWXN6rf.woff` | 9148 | `38489276f6e67e4f00fbea894417af635dac8368ccdf14655dd71b5b3de269e0` |
| `assets/ibm-plex-sans-greek-500-normal-JMMifIXV.woff2` | 10376 | `8cb6e20b4dbbaa5f7b479d4a68cc91d3d6b370eebcd888cae9ab01052e5483f2` |
| `assets/ibm-plex-sans-greek-600-normal-D-CqTdkO.woff` | 9220 | `b080df76b8210429debab3f7fadf5975af7d9e43b1b0e51912ba4fde56e87865` |
| `assets/ibm-plex-sans-greek-600-normal-DzTrcv_p.woff2` | 10368 | `0a9ebd9019415ee9f161b38fb24b5ee7736e2c8b85bf1e79e1e4c7c0010d55cb` |
| `assets/ibm-plex-sans-latin-400-normal-CDDApCn2.woff2` | 22588 | `3b646991d30055a93a4ecc499713d4347953a74a947ecab435ab72070cbdab0e` |
| `assets/ibm-plex-sans-latin-400-normal-CYLoc0-x.woff` | 22104 | `828907bfd14855c880789878bd2b38ffd284a6c27c8b80f6069900f70dae3901` |
| `assets/ibm-plex-sans-latin-500-normal-6ng42L7E.woff2` | 24184 | `0717336fb31fcdcde4b8deb3675bb4a0f7f6d484864afcd6751ac29975962203` |
| `assets/ibm-plex-sans-latin-500-normal-BgVn5rGT.woff` | 23916 | `8d2c7b2eca91869d447851a9c8bd07edf629b26025eacb882291e03b384b4e35` |
| `assets/ibm-plex-sans-latin-600-normal-Cu4Hd6ag.woff` | 23876 | `7861a349af1e925a80d56547c2c9e0b1e9f6a9002a9a6867351da2f05122ad21` |
| `assets/ibm-plex-sans-latin-600-normal-CuJfVYMP.woff2` | 24252 | `8960851d691c054ed38e259bdcf1a6190d157b4203ed5bb32c632a863fb8ec2f` |
| `assets/ibm-plex-sans-latin-ext-400-normal-C5H60-Va.woff2` | 15980 | `c93d2a12aaa280f68b9ab7b726ff8dfedda67c99ef9abed047c1847a1cc6d583` |
| `assets/ibm-plex-sans-latin-ext-400-normal-RBey6euL.woff` | 14360 | `85db75b89e3c0bee23ea75ede70c73024f62516ccdb6be55eb0c5c7a7866433a` |
| `assets/ibm-plex-sans-latin-ext-500-normal-D0aIdm-b.woff` | 14736 | `6aa470ebf8dd5592084d0452b5c3a355d93b04e7eb0f5ca030d9d3a54a48fb5c` |
| `assets/ibm-plex-sans-latin-ext-500-normal-DakdToA3.woff2` | 16456 | `2846035d85100f84c79393f80f1442d4ee720129ab8b3ffa8969aae281db8c6c` |
| `assets/ibm-plex-sans-latin-ext-600-normal-DIrixKbi.woff` | 14772 | `ba265b263be35814d27c13d42c6b9a36a0ec5b3a565d38011109bfa556a8d775` |
| `assets/ibm-plex-sans-latin-ext-600-normal-DOrvGEcy.woff2` | 16448 | `b25dfd4f979e442ae1e25cd0894463434cf01ba21ac1a35d39f4a82bd4cc060e` |
| `assets/ibm-plex-sans-vietnamese-400-normal-DG4YqDda.woff2` | 8204 | `771538f7f26551bd13ab97d585de6ce7ebe3b432837999d5b743391b48f4946a` |
| `assets/ibm-plex-sans-vietnamese-400-normal-fK1oJ5dG.woff` | 6392 | `aa3bd4c4c493c3110ca5f5ac3f0cd688482982b40e4cf9cb601f931df2a8ccf5` |
| `assets/ibm-plex-sans-vietnamese-500-normal-BEb3_waV.woff` | 6588 | `156142eef15bc3ea0983949aa2ccc2c4fcb8c97e5507ca019c5b1a23046a3268` |
| `assets/ibm-plex-sans-vietnamese-500-normal-e4dixQRQ.woff2` | 8416 | `85ba3d9c2488a813bbf1d60da3a848bce4a97ac8c8a539289d8524aef6c471f9` |
| `assets/ibm-plex-sans-vietnamese-600-normal-DgdngZtN.woff` | 6584 | `ae433d3b3cdfc7d2b2ecb4173442cca23b58448cf05c21f7f589cf67f67b2dde` |
| `assets/ibm-plex-sans-vietnamese-600-normal-DpPYBSTl.woff2` | 8460 | `5d34b803637befe3714d55d383d9149692c39838c8deb45c8cbdd43b0fd09b98` |
| `assets/index-BLcPyBW7.js` | 705829 | `ba91cdba1e3eafc53014b42553de75df15e344491bb48ab11c450b30d512a0cb` |
| `assets/index-BcVkN4kd.css` | 72620 | `8f871701e6558668cfc15bcc5305e837982555c37839f673cb70c8cc864f19d6` |
| `assets/ka-Cc9m1yrl.js` | 375705 | `88093b39df1929a2fa4d9ef18e247ba35330ef3190a557ecbcf7b85f01683631` |
| `assets/noto-sans-georgian-georgian-wght-normal-DxXCh91f.woff2` | 41548 | `b31b7282fdfba688ecbe401cbda5b3cda45c24e652457cfec694dc6bb5fb5a5d` |
| `assets/rolldown-runtime-WkwZ5CU-.js` | 599 | `2629f2ad3cb75a57d98de697127f5af7d777ef572bbcdfa6e3ce8f438cd4527e` |
| `assets/space-grotesk-latin-ext-wght-normal-D9tNdqV9.woff2` | 18940 | `952dddb45d2f96f71cbf3b7f510b24379afc3c89ea02fcf89d377b45d62c0166` |
| `assets/space-grotesk-latin-wght-normal-BhU9QXUp.woff2` | 22288 | `0640890476fc1198ab4de571fb658de443c4d85b66466ec09534a8737ab1ce9d` |
| `assets/space-grotesk-vietnamese-wght-normal-D0rl6rjA.woff2` | 6712 | `8895e3d49825128bfa5238e4c96e9b432d7a3dadbe5c17c6081267398305dc71` |
| `challenge.html` | 1593 | `c8093334819a4e1f63baf5ddaba0abd0d9a2c6d44ba6963812ef5e062df5c3df` |
| `check.html` | 1545 | `d71cc60f6188d4d4939de182f20a6e9697afc9c7611f56e206a938a9146fc3da` |
| `demo.html` | 1508 | `562daf39c2a68c74bee083a78b0bedbb38e3bde86857e97add4e1c813cd0d690` |
| `favicon.svg` | 331 | `15568f8512701343c1167bacfdd2e4e7237e70f3c855f5617ba5496e0f60fea3` |
| `index.html` | 1433 | `0d6a04b58fea4acb071e529efd015481209d21b0818bf7fb9a2e135f749f3695` |
| `learn/alerts.html` | 1552 | `47f131580182f682e501fc70c2385b5ca6649b7aef6e90323b08eafec4208970` |
| `learn/costs.html` | 1485 | `642e3e1e069656ebe1f3f49e16214231c803b720478fac902167255da96c459b` |
| `learn/faq.html` | 1531 | `cf46893d6d4fc111c86750fdf31d8ed38a63b6cc625dbad8a34b32c097d9eb56` |
| `learn/safety.html` | 1590 | `728b98348c986443bafd3086bfb964995c2cbf98eafbeeab6fe8f3c036fc2c0d` |
| `learn/wallets.html` | 1497 | `8995eb76c19858cde5d93e40570ff02a172b2d63c7150f925b62a12485f1f878` |
| `og-image.png` | 11376 | `9461b7e8b9e62af7397bd1919db864acc3805e87c39d9fc09b982d4b9dad8cfe` |
| `protect.html` | 1547 | `db903e5bf8f4b1bc89957947971e319933b0709612df2aac599bf4be2146a4df` |
| `rescue-kit.html` | 1540 | `60caac8dd909fcdf3f2adab5a44265722f660d469d9a05794ddcf172ccbe5cd3` |
| `rescue.html` | 1512 | `10531505cc4dc83356405c54d9cbe631e26e97b1385533865e38a7dd90d77f09` |
| `robots.txt` | 282 | `80c23d97cac7453235ba14a1b16e7613c66b60bfc5c2d3ce2a7bd7c1492e86e1` |
| `sitemap.xml` | 926 | `4bb9b69d404e690e4daa918be76e64b9297259369980510b602609bcb37550cf` |
| `stake.html` | 1515 | `4e7d275a4eb2c26ecc73db10d49a384c5b8f0724c5cb21aa3e54c0ad91fe33e5` |
| `stats.html` | 1451 | `b1769ff1db7519f3f8d2b078ce676a0a2f7ec053cbd763a42f7277083b59dfea` |

## dev · 2026-12-11 08:45:40 UTC

- Коммит: `d0bb388bf111f4697552026c0219103991889517`, ветка `main`, совпадает с origin/main.
- CI: не проверялся (dev).
- Version ID: `40deabda-9438-4633-83b6-e4a19db67d31`.
- Цели: `dev.stakeward.com (custom domain - zone name: stakeward.com)`, `schedule: */2 * * * *`.
- Сборка сайта: devnet; Node v24.22.3, pnpm 12.8.1, wrangler 4.146.0.
- На этой папке прошли `build-output.test.ts` и `test-code-guard.test.ts`; после выгрузки файлы не изменились.
- Сверить сайт с коммитом: `pnpm verify-deploy --env dev --commit d0bb388bf111f4697552026c0219103991889517`.

| файл | байт | sha256 |
|---|---|---|
| `_headers` | 710 | `53fa331e2041fd9fa0cee0eafd85263b3c396891499e4cf93819bf1e727b6bd0` |
| `app.html` | 2907 | `33e7a1b933f30ca7a77ca98385c45f0d4184e3b70bc60ac04aa6f99cb31451e6` |
| `assets/ChallengePage-Jog16Fc7.js` | 8534 | `d80c72176af405db4be744b02923e99102701a4b20967d40a11066892ef56f14` |
| `assets/ComponentsSection-B-mca-9s.js` | 27613 | `fc7ae3be234e9798768978c69c7b74264f304bb92f3209dc6beb4a58b7395881` |
| `assets/DevCosignPage-DB5Of-08.js` | 43623 | `3b25da681c2f22ab7785bbe862a6a9bcf63bac33b68804fcb9bd479ebd18fa0a` |
| `assets/DevUiPage-CWviseo6.js` | 19366 | `385928c8cd029afe6ed380fdb648a0937423278ae7b98d5769d1c06b4527e187` |
| `assets/FlowsSection-B0tA-C1a.js` | 10751 | `846844da5ee73a265378b66319bb545c1371a0911bec3e17bce59458de138836` |
| `assets/Page-CyW4tNLv.js` | 345 | `b79d6254d56defc5efa5941638fa7bacdb508c5a779ce603e6eff45b007c09b9` |
| `assets/RecoveryCardView-BjdvPkZh.js` | 77153 | `3cfaa2f5932ae1e586f620d914a698b54a82c08746487c4eb06a2cd3645fca7f` |
| `assets/action-bar-DT5h9KSa.js` | 691 | `8ef3e01ce7b58f84eab314b96b3d54976b0a8e909588729713ad7f9ce9b2ff8f` |
| `assets/card-DYcP34da.js` | 45289 | `a83d35df81a12294cf5717af37790c59f13fc4b9e0910436d72d7d483b824531` |
| `assets/check-C63-swcd.js` | 3419 | `7547ccda5e90aba0a07d89d0afa3ff52f22edb40a0a1fba1f7b3f908abdce7a7` |
| `assets/command-block-DBRzQjiF.js` | 32364 | `29fb62a042c6167bca9868f0cbaeb3250dc982d13f18a2d81bb22741554fab6b` |
| `assets/empty-state-CbTs4END.js` | 1691 | `29b9909f9991e6104410a387965b33db5b125b09fb2f5cf4eb2942d7d2bd0b96` |
| `assets/es-DWDe2DeY.js` | 168294 | `a35445871d6175111ceffcf7b719d592ea05d515e397bb08584fc43fdedcabb6` |
| `assets/ibm-plex-mono-cyrillic-400-normal-BSMlKf0J.woff2` | 8356 | `7635422bd10ddbbcb0e0caa1154b928298f5c8319b8c00b30978d4395f4783ce` |
| `assets/ibm-plex-mono-cyrillic-400-normal-CEL4l2ZJ.woff` | 7204 | `42da81a28bbcddda6768a25a4b3105ee291e69d5fa6c74747bc51bbc6718c538` |
| `assets/ibm-plex-mono-cyrillic-500-normal-Ael50iVv.woff` | 7208 | `55a3af5e5ba0f565b4e66149cfe077ba88ac42cc3f68650a901d58eadbf9cd9b` |
| `assets/ibm-plex-mono-cyrillic-500-normal-Bq9vWWag.woff2` | 8460 | `1d89462e86cb8e87e7e9d6f6635605bd7c3081baca6caaecee84916bf7b60edc` |
| `assets/ibm-plex-mono-cyrillic-ext-400-normal-DMdlQ8Kv.woff` | 5820 | `0e4a2393e8ed3185ae300e4a202b6d9149d47d8a0e5bb8f1d1db33e76b86ecd1` |
| `assets/ibm-plex-mono-cyrillic-ext-400-normal-xuaO2J-f.woff2` | 6912 | `f8c22ec1804bd6966b70f43ac7c327025645b4c09597117fca2a5a6c750106fe` |
| `assets/ibm-plex-mono-cyrillic-ext-500-normal-BIfNGwUT.woff` | 5772 | `eadb2c427859b185761380143d1f42187fd7cbd94704b543e4c76c6368fbab52` |
| `assets/ibm-plex-mono-cyrillic-ext-500-normal-BqneJy0T.woff2` | 6972 | `3febe5c7f22e4b07b4552738673c3dbe8bced2dc5f48b866edf7ccd9552d109a` |
| `assets/ibm-plex-mono-latin-400-normal-CvHOgSBP.woff` | 13144 | `328d50b6ece9ca25c46eea3e885ba497f6237f2fb84ef7b92f88e14a1a25e381` |
| `assets/ibm-plex-mono-latin-400-normal-DMJ8VG8y.woff2` | 14708 | `08949f728dc52d528e69b1667d15c89a5686a4ee9a296ff90983985f99c380f7` |
| `assets/ibm-plex-mono-latin-500-normal-CB9ihrfo.woff` | 13156 | `09f018c58556e5801ecc49d5b5275dcff4c73311c2af6b88e31c51d76d076a9d` |
| `assets/ibm-plex-mono-latin-500-normal-DSY6xOcd.woff2` | 14888 | `01d285447409c8a588692162439a038b8cbd7871309ee20267b0d2d91c6e8e22` |
| `assets/ibm-plex-mono-latin-ext-400-normal-BmRBH3aV.woff2` | 13348 | `6bc0f226a5b7884a8170e3f62c63d7675609d4631bdc5931b5cdab81821f00eb` |
| `assets/ibm-plex-mono-latin-ext-400-normal-D3D2R8hC.woff` | 11768 | `f8ddaa0ab9d3c052c9fe035751c8214b7e0d59e6e7b69b045f8659c2fe4dced2` |
| `assets/ibm-plex-mono-latin-ext-500-normal-CAhNIIs5.woff2` | 13432 | `6bb06407c97584b0867a959e05e8874693bfeb8c317de190811c51598f2d99ea` |
| `assets/ibm-plex-mono-latin-ext-500-normal-CZ70TYgx.woff` | 11768 | `ff5da89c3ee20d38359943b61a7aae9200d2a0f61cf95ca10a7cccef81da2ff5` |
| `assets/ibm-plex-mono-vietnamese-400-normal-BulugwFq.woff2` | 5868 | `62632b6375305e70ddcafdd895218e6ae41a184fcd280a69c739460604ca00a9` |
| `assets/ibm-plex-mono-vietnamese-400-normal-DDuiU_S-.woff` | 5620 | `bced561d991e3f81c150c08e71f7fa849fcbff523560f6059245f2edce19b600` |
| `assets/ibm-plex-mono-vietnamese-500-normal-C8zxqsMH.woff` | 5616 | `755f62b418df17518aa0ea16b4232e546ce949a4ab7acc577071fa9be9e3dc88` |
| `assets/ibm-plex-mono-vietnamese-500-normal-DZ4AoWbu.woff2` | 6040 | `781633d95de88040fb77141d1e65d928c87c0144691fbc74da5a64d137a7e910` |
| `assets/ibm-plex-sans-cyrillic-400-normal-BTotfTJu.woff` | 13512 | `89b819d4fef67eda2ce2c12f2f2b3978141fb73faebeb23ec895a3d7f8e66964` |
| `assets/ibm-plex-sans-cyrillic-400-normal-DZqxrq2p.woff2` | 14800 | `69afad88a0740b6e5647f1104c9176a261f1ad9d60202f605456a983799752e9` |
| `assets/ibm-plex-sans-cyrillic-500-normal-ByOcLdNv.woff` | 13856 | `b9d946b2b727115f06753e92054d272861a8265468bdb267bc279d1447fac20f` |
| `assets/ibm-plex-sans-cyrillic-500-normal-CocWQlwt.woff2` | 15000 | `200be3a2a6b1789fb8824a4a74c7cccb7137e83fde6200ea78d8829f99d43546` |
| `assets/ibm-plex-sans-cyrillic-600-normal-71GNu3SW.woff2` | 15040 | `730becc6f005c18c31440f14d34677f2704a85e6afffd4bee6a64d5c95f45a55` |
| `assets/ibm-plex-sans-cyrillic-600-normal-BGq0mW3O.woff` | 13888 | `dc111b4254f64561fe50a3645f75bb66e4daa6b026c40d9e55de27f2671b8de0` |
| `assets/ibm-plex-sans-cyrillic-ext-400-normal-Dsrv2Tcn.woff` | 10288 | `e60c70b37422d621549800db28c60764e16ccce7403a2d2957a8ac079818b28a` |
| `assets/ibm-plex-sans-cyrillic-ext-400-normal-g30qAdWV.woff2` | 12148 | `e2580ad78906551e1f9ad621f608cd16ce4d5a992e53c651dd6b3504547576f2` |
| `assets/ibm-plex-sans-cyrillic-ext-500-normal-Cs5J6C77.woff2` | 12308 | `08578d906af6d986d12d966d91bf9e76a00ebb74288d5c0eb6fe27dbebe1975a` |
| `assets/ibm-plex-sans-cyrillic-ext-500-normal-DB5PtV2g.woff` | 10592 | `19928f2f784c679937745ed3949cd9ff4c3af792e2c6b26670e0741c68610400` |
| `assets/ibm-plex-sans-cyrillic-ext-600-normal-Bz0x94Yp.woff` | 10616 | `d3fc6b34ef8f2968cf6b1b548e3d49e8ad3b26ebe60eb01172621b059b7133e5` |
| `assets/ibm-plex-sans-cyrillic-ext-600-normal-DUMzJB7m.woff2` | 12304 | `d60d3d0b182753d5640e372c57669f508b79172ac4ff6b460d987ddd34cac199` |
| `assets/ibm-plex-sans-greek-400-normal-D9ESIMu3.woff` | 8760 | `8d899d62a1e18740c6f9d8c1a760be8e511ef222e54ab68d3bc88c94d0d104b0` |
| `assets/ibm-plex-sans-greek-400-normal-_efipK4i.woff2` | 9940 | `02296067bc904d2ad19b49445bdaf6586cc44704e668e16e248f708e5005a290` |
| `assets/ibm-plex-sans-greek-500-normal-CuWXN6rf.woff` | 9148 | `38489276f6e67e4f00fbea894417af635dac8368ccdf14655dd71b5b3de269e0` |
| `assets/ibm-plex-sans-greek-500-normal-JMMifIXV.woff2` | 10376 | `8cb6e20b4dbbaa5f7b479d4a68cc91d3d6b370eebcd888cae9ab01052e5483f2` |
| `assets/ibm-plex-sans-greek-600-normal-D-CqTdkO.woff` | 9220 | `b080df76b8210429debab3f7fadf5975af7d9e43b1b0e51912ba4fde56e87865` |
| `assets/ibm-plex-sans-greek-600-normal-DzTrcv_p.woff2` | 10368 | `0a9ebd9019415ee9f161b38fb24b5ee7736e2c8b85bf1e79e1e4c7c0010d55cb` |
| `assets/ibm-plex-sans-latin-400-normal-CDDApCn2.woff2` | 22588 | `3b646991d30055a93a4ecc499713d4347953a74a947ecab435ab72070cbdab0e` |
| `assets/ibm-plex-sans-latin-400-normal-CYLoc0-x.woff` | 22104 | `828907bfd14855c880789878bd2b38ffd284a6c27c8b80f6069900f70dae3901` |
| `assets/ibm-plex-sans-latin-500-normal-6ng42L7E.woff2` | 24184 | `0717336fb31fcdcde4b8deb3675bb4a0f7f6d484864afcd6751ac29975962203` |
| `assets/ibm-plex-sans-latin-500-normal-BgVn5rGT.woff` | 23916 | `8d2c7b2eca91869d447851a9c8bd07edf629b26025eacb882291e03b384b4e35` |
| `assets/ibm-plex-sans-latin-600-normal-Cu4Hd6ag.woff` | 23876 | `7861a349af1e925a80d56547c2c9e0b1e9f6a9002a9a6867351da2f05122ad21` |
| `assets/ibm-plex-sans-latin-600-normal-CuJfVYMP.woff2` | 24252 | `8960851d691c054ed38e259bdcf1a6190d157b4203ed5bb32c632a863fb8ec2f` |
| `assets/ibm-plex-sans-latin-ext-400-normal-C5H60-Va.woff2` | 15980 | `c93d2a12aaa280f68b9ab7b726ff8dfedda67c99ef9abed047c1847a1cc6d583` |
| `assets/ibm-plex-sans-latin-ext-400-normal-RBey6euL.woff` | 14360 | `85db75b89e3c0bee23ea75ede70c73024f62516ccdb6be55eb0c5c7a7866433a` |
| `assets/ibm-plex-sans-latin-ext-500-normal-D0aIdm-b.woff` | 14736 | `6aa470ebf8dd5592084d0452b5c3a355d93b04e7eb0f5ca030d9d3a54a48fb5c` |
| `assets/ibm-plex-sans-latin-ext-500-normal-DakdToA3.woff2` | 16456 | `2846035d85100f84c79393f80f1442d4ee720129ab8b3ffa8969aae281db8c6c` |
| `assets/ibm-plex-sans-latin-ext-600-normal-DIrixKbi.woff` | 14772 | `ba265b263be35814d27c13d42c6b9a36a0ec5b3a565d38011109bfa556a8d775` |
| `assets/ibm-plex-sans-latin-ext-600-normal-DOrvGEcy.woff2` | 16448 | `b25dfd4f979e442ae1e25cd0894463434cf01ba21ac1a35d39f4a82bd4cc060e` |
| `assets/ibm-plex-sans-vietnamese-400-normal-DG4YqDda.woff2` | 8204 | `771538f7f26551bd13ab97d585de6ce7ebe3b432837999d5b743391b48f4946a` |
| `assets/ibm-plex-sans-vietnamese-400-normal-fK1oJ5dG.woff` | 6392 | `aa3bd4c4c493c3110ca5f5ac3f0cd688482982b40e4cf9cb601f931df2a8ccf5` |
| `assets/ibm-plex-sans-vietnamese-500-normal-BEb3_waV.woff` | 6588 | `156142eef15bc3ea0983949aa2ccc2c4fcb8c97e5507ca019c5b1a23046a3268` |
| `assets/ibm-plex-sans-vietnamese-500-normal-e4dixQRQ.woff2` | 8416 | `85ba3d9c2488a813bbf1d60da3a848bce4a97ac8c8a539289d8524aef6c471f9` |
| `assets/ibm-plex-sans-vietnamese-600-normal-DgdngZtN.woff` | 6584 | `ae433d3b3cdfc7d2b2ecb4173442cca23b58448cf05c21f7f589cf67f67b2dde` |
| `assets/ibm-plex-sans-vietnamese-600-normal-DpPYBSTl.woff2` | 8460 | `5d34b803637befe3714d55d383d9149692c39838c8deb45c8cbdd43b0fd09b98` |
| `assets/index-BcVkN4kd.css` | 72620 | `8f871701e6558668cfc15bcc5305e837982555c37839f673cb70c8cc864f19d6` |
| `assets/index-DmPnbHgi.js` | 423699 | `444507f6bd591d518758886178018fe138c9d59217db6ba7c8825e1583557bdd` |
| `assets/ka-Cc9m1yrl.js` | 375705 | `88093b39df1929a2fa4d9ef18e247ba35330ef3190a557ecbcf7b85f01683631` |
| `assets/key-list-CEVRhiai.js` | 53915 | `d1e3b7523e3e52cdbbba6ae1b71c1d7c398b0ed9e713efd71e33533f01926edb` |
| `assets/layout-CEK02mhf.js` | 920 | `b9bbf2e300c8b3a80f32cfe9426783ceaca2b8ea1664654ce29f4d4e79f94de9` |
| `assets/nonce-wwg-PME9.js` | 3652 | `98fbe016043977b55247b674071e6dfa53f42556794f3599e477fb08b4799ac2` |
| `assets/noto-sans-georgian-georgian-wght-normal-DxXCh91f.woff2` | 41548 | `b31b7282fdfba688ecbe401cbda5b3cda45c24e652457cfec694dc6bb5fb5a5d` |
| `assets/play-i21m6Bi4.js` | 710 | `fc99c53e45924ec7b58da0143b512f430c17306716bb1808dee119e17c819342` |
| `assets/refresh-cw-1bXEuGof.js` | 356 | `0364799d88f9d04e5812979735291376f17685dc5125cc784a3d9a3fd6e16499` |
| `assets/risk-note-vfFlH2nQ.js` | 35274 | `8eb001711361dd498484f16eb0b380a0907a690ba5ce0af8f3181033c64aad6d` |
| `assets/rolldown-runtime-WkwZ5CU-.js` | 599 | `2629f2ad3cb75a57d98de697127f5af7d777ef572bbcdfa6e3ce8f438cd4527e` |
| `assets/samples-CdSMzfOK.js` | 11348 | `fe058aa20c03380abd4f06ab42780db89be482e20c1325d3cc557b289708dc04` |
| `assets/separator-CDFxTsIs.js` | 1836 | `945ab0e76d225e7ec08bb892c7d618758e17186d30a361816ace3fd50b15defc` |
| `assets/sol-amount-DLy2o4lp.js` | 355209 | `6b2c7f5f0eff6edaa36f9582fc46ec694f7f7a82b6449eddd98d6e146cf29dce` |
| `assets/space-grotesk-latin-ext-wght-normal-D9tNdqV9.woff2` | 18940 | `952dddb45d2f96f71cbf3b7f510b24379afc3c89ea02fcf89d377b45d62c0166` |
| `assets/space-grotesk-latin-wght-normal-BhU9QXUp.woff2` | 22288 | `0640890476fc1198ab4de571fb658de443c4d85b66466ec09534a8737ab1ce9d` |
| `assets/space-grotesk-vietnamese-wght-normal-D0rl6rjA.woff2` | 6712 | `8895e3d49825128bfa5238e4c96e9b432d7a3dadbe5c17c6081267398305dc71` |
| `assets/step-progress-BPkejSWV.js` | 19814 | `d5a7b3c03141b835c4304d03394fc454fa4b83731b52b58f5a06d89d91ff2c96` |
| `assets/tokens-xpy4s4C3.js` | 18634 | `ee6b34777495bf2a3da0311a91f7bd7ecd34151c916f1e70759f954e3269f23c` |
| `assets/transaction-summary-XuWiaqKM.js` | 52338 | `62edb6f3f8f86d6f63d513e098e02f654748c4c484cf3e3e81e36feb8998a69c` |
| `assets/use-load-CKGAINaq.js` | 666 | `7d8d2a3b5c5b8681ee0b6d1236033e25d3782b7eac2e5e7735a1683589ccd5d6` |
| `assets/wizard-re-ao0qZ.js` | 3907 | `c39939522a1a5516ac761e0e77a1c3bb73a0566c0178a1b5735c11bbb6c980c5` |
| `challenge.html` | 3007 | `a88d71531956980d86f9053941f75db0caadfe1511b6beb706cd44e3ccff4ad7` |
| `check.html` | 2959 | `893aca0fd25caf0eb22f82ca9a0d76d02c509a58ebf79e835b0a1f8b253fd14f` |
| `demo.html` | 2922 | `a697f25a4d30ba2443a4244ee112e35547ca5d07491c50109e7e66bfecdbbe0a` |
| `favicon.svg` | 331 | `15568f8512701343c1167bacfdd2e4e7237e70f3c855f5617ba5496e0f60fea3` |
| `index.html` | 2843 | `e5ee2793ca7ecb2ddee6166cd02aa4632a3a927a88ef6ced0b2b13bd48599db3` |
| `learn/alerts.html` | 2966 | `ee2eda0040399d93387f79f115e0b9f9e66b8dea8a3b8854b0718912c278f74e` |
| `learn/costs.html` | 2899 | `176538f4d157b7e06f4f322a01088dcbb453b70badb8b6c6b9c3007297357ca9` |
| `learn/faq.html` | 2945 | `8067988bbed1d9208283d42120380a3d089e5d390fe11ee002c411a1bb42edab` |
| `learn/safety.html` | 3004 | `8f9d0868a43b752ec4e256acc9bd49380239678c8f860a19def0b0d6964c8e65` |
| `learn/wallets.html` | 2911 | `b05cab1e92ce9b8362622ba5309ba8f930238248110da84db7ad94c3fe99e86d` |
| `og-image.png` | 11376 | `9461b7e8b9e62af7397bd1919db864acc3805e87c39d9fc09b982d4b9dad8cfe` |
| `protect.html` | 2961 | `b803de9643e14f29ffe7e898b98e7c07c48341fb3fb9a72c046276c70137484c` |
| `rescue-kit.html` | 2954 | `2a4d81a45cc9727e7a75be59909b380dcf982ba8681c6679ecbfe3e299af4842` |
| `rescue.html` | 2926 | `8f4cd67971ab84085cc53c4e56a7ad9ca0d84f65af506a9df776a91d2117d9f3` |
| `robots.txt` | 335 | `2d3a2516f764da25396568bff80b1f55b6c8f3890c16b529a9d4d66dbf4af3c4` |
| `stake.html` | 2929 | `9e52c3b5d2afafc29ed866097a8357e6fdd7d04a2f756ae7b0228094ee3ee589` |
| `stats.html` | 2865 | `cf2009bd7cb3267893c4980da8f10c4d7b38615a8a8b78656fe9bb65b9d27630` |
