import { u as useAuth } from './states-2HlyJPPX.mjs';
import { ref, mergeProps, unref, useSSRContext } from 'file:///Users/icon/ico/polyscore/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderClass } from 'file:///Users/icon/ico/polyscore/node_modules/vue/server-renderer/index.mjs';
import './state-CQYpTSg9.mjs';
import './server.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/ofetch/dist/node.mjs';
import '../_/renderer.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/h3/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/devalue/index.js';
import 'file:///Users/icon/ico/polyscore/node_modules/ufo/dist/index.mjs';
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

const _sfc_main = {
  __name: "verify-required",
  __ssrInlineRender: true,
  setup(__props) {
    const auth = useAuth();
    const isSending = ref(false);
    const isLoggingOut = ref(false);
    const sent = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-[#0A0C10] flex items-center justify-center px-4" }, _attrs))}><div class="w-full max-w-md bg-[#0D1117] border border-[#1F2530] rounded-2xl p-6 sm:p-8 shadow-xl"><div class="text-center mb-6"><div class="mx-auto w-12 h-12 rounded-full bg-[rgba(61,111,255,0.12)] border border-[#3D6FFF] flex items-center justify-center mb-4"> \u{1F4E9} </div><h2 class="text-xl sm:text-2xl font-bold text-white"> Verify your email address </h2><p class="text-gray-400 text-sm mt-2 leading-relaxed"> To access your full Polyscore report and on-chain analytics, please verify the email associated with your account. <span class="block mt-1 text-gray-300"> If you don\u2019t see the email, please check your spam or junk folder. </span></p></div><div class="bg-[#11151D] border border-[#1F2530] rounded-xl p-4 text-center mb-6"><div class="text-xs text-gray-400 mb-1">Verification email will be sent to</div><div class="text-sm font-semibold text-[#7BA7FF] break-all">${ssrInterpolate((_a = unref(auth).unverifiedUser) == null ? void 0 : _a.email)}</div></div><div class="space-y-3"><button${ssrIncludeBooleanAttr(unref(isSending)) ? " disabled" : ""} class="${ssrRenderClass([unref(isSending) ? "bg-[#1F2530] text-gray-400 cursor-not-allowed" : "bg-gradient-to-r from-[#3D6FFF] to-[#7BA7FF] text-white hover:shadow-lg hover:shadow-blue-500/30", "w-full flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all"])}">`);
      if (unref(isSending)) {
        _push(`<span class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<span>${ssrInterpolate(unref(isSending) ? "Sending verification email\u2026" : "Send verification email")}</span></button>`);
      if (unref(sent)) {
        _push(`<p class="text-xs text-center text-green-400"> Verification email sent successfully. Please check your inbox. </p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<button${ssrIncludeBooleanAttr(unref(isLoggingOut)) ? " disabled" : ""} class="w-full rounded-xl px-4 py-3 text-sm font-semibold border border-[#1F2530] bg-[#11151D] text-gray-300 hover:text-white hover:border-[#3D6FFF] transition">${ssrInterpolate(unref(isLoggingOut) ? "Logging out\u2026" : "Logout")}</button></div><div class="mt-6 text-center text-[11px] text-gray-500 leading-relaxed"> Didn\u2019t receive the email? Check your spam folder or resend the verification. <br> Email verification is required to unlock advanced analytics and airdrop eligibility. </div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/verify-required.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=verify-required-BLeiNhHm.mjs.map
