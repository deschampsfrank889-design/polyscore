import { e as defineNuxtRouteMiddleware, b as navigateTo } from './server.mjs';
import { u as useAuth } from './states-2HlyJPPX.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/vue/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/ofetch/dist/node.mjs';
import '../_/renderer.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/h3/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/devalue/index.js';
import 'file:///Users/icon/ico/polyscore/node_modules/ufo/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/vue/server-renderer/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/@unhead/ssr/dist/index.mjs';
import '../runtime.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/destr/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/unenv/runtime/fetch/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/hookable/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/klona/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/scule/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/defu/dist/defu.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/ohash/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/unstorage/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/unstorage/drivers/fs.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/unstorage/drivers/fs-lite.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/unstorage/drivers/lru-cache.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/radix3/dist/index.mjs';
import 'node:fs';
import 'node:url';
import 'file:///Users/icon/ico/polyscore/node_modules/pathe/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/unhead/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/@unhead/shared/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/unctx/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/vue-router/dist/vue-router.node.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/firebase/app/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/firebase/firestore/dist/index.mjs';
import './state-CQYpTSg9.mjs';

const auth = defineNuxtRouteMiddleware(() => {
  const auth2 = useAuth();
  if (!auth2.value.user) {
    return navigateTo("/");
  }
  if (!auth2.value.user.emailVerified) {
    return navigateTo("/verify-required");
  }
});

export { auth as default };
//# sourceMappingURL=auth-Dd2VDaXt.mjs.map
