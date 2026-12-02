import { _ as _sfc_main$6 } from './index-Ccby0fgd.mjs';
import { ref, useSSRContext, mergeProps, watch, onUnmounted, computed, unref } from 'file:///Users/icon/ico/polyscore/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrRenderStyle, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrIncludeBooleanAttr } from 'file:///Users/icon/ico/polyscore/node_modules/vue/server-renderer/index.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import { u as useAuth } from './states-2HlyJPPX.mjs';
import { X } from 'file:///Users/icon/ico/polyscore/node_modules/lucide-vue-next/dist/cjs/lucide-vue-next.js';
import { c as useHead } from './server.mjs';
import { createAppKit } from 'file:///Users/icon/ico/polyscore/node_modules/@reown/appkit/dist/esm/exports/vue.js';
import { polygon, mainnet } from 'file:///Users/icon/ico/polyscore/node_modules/@reown/appkit/dist/esm/exports/networks.js';
import { EthersAdapter } from 'file:///Users/icon/ico/polyscore/node_modules/@reown/appkit-adapter-ethers/dist/esm/src/index.js';
import { p as publicAssetsURL } from '../_/renderer.mjs';
import './state-CQYpTSg9.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/ofetch/dist/node.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/hookable/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/unctx/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/h3/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/unhead/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/@unhead/shared/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/vue-router/dist/vue-router.node.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/ufo/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/radix3/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/defu/dist/defu.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/firebase/app/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/firebase/firestore/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/vue-bundle-renderer/dist/runtime.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/devalue/index.js';
import 'file:///Users/icon/ico/polyscore/node_modules/@unhead/ssr/dist/index.mjs';
import '../runtime.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/destr/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/unenv/runtime/fetch/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/klona/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/scule/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/ohash/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/unstorage/dist/index.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/unstorage/drivers/fs.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/unstorage/drivers/fs-lite.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/unstorage/drivers/lru-cache.mjs';
import 'node:fs';
import 'node:url';
import 'file:///Users/icon/ico/polyscore/node_modules/pathe/dist/index.mjs';

const _sfc_main$5 = {
  __name: "index",
  __ssrInlineRender: true,
  emits: ["close"],
  setup(__props, { emit: __emit }) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "modal-backdrop" }, _attrs))} data-v-cbaefe8b><div class="modal" data-v-cbaefe8b><div class="modal-title" data-v-cbaefe8b>How Polyscore works</div><div class="modal-sub" data-v-cbaefe8b> Polyscore looks at public on-chain activity for wallets trading on Polymarket and converts it into a 0\u2013100 score. It does not custody funds, request approvals, or execute transactions. </div><ul class="bullet-list" data-v-cbaefe8b><li data-v-cbaefe8b>Higher scores reflect consistent trading, diversified markets, and meaningful volume.</li><li data-v-cbaefe8b>70\u2013100 = High airdrop probability band.</li><li data-v-cbaefe8b>35\u201365 = Lukewarm band (~50% chance).</li><li data-v-cbaefe8b>Below 30 = Minimal on-chain presence, low likelihood.</li></ul><div class="modal-footer-row" data-v-cbaefe8b><span class="link-text" data-v-cbaefe8b>Back</span><span class="modal-close-button" data-v-cbaefe8b>Close</span></div></div></div>`);
    };
  }
};
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/LearnModal/index.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-cbaefe8b"]]);
const _sfc_main$4 = {
  __name: "index",
  __ssrInlineRender: true,
  props: {
    scannedAddress: null
  },
  emits: ["onClose"],
  setup(__props, { emit: __emit }) {
    const email = ref("");
    const username = ref("");
    const polyAddress = ref("");
    const walletAddress = ref("");
    const password = ref("");
    const confirmPassword = ref("");
    const error = ref("");
    const loading = ref(false);
    useAuth();
    watch(() => email.value, () => error.value = "");
    watch(() => username.value, () => error.value = "");
    watch(() => walletAddress.value, () => error.value = "");
    watch(() => confirmPassword.value, () => error.value = "");
    watch(() => password.value, () => error.value = "");
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" }, _attrs))}><div class="relative w-full max-w-[460px] rounded-2xl border border-[#1F2530] bg-[#0A0C10] shadow-[0_0_80px_rgba(61,111,255,0.15)] p-7" style="${ssrRenderStyle({ "background-image": "radial-gradient(circle at top left, rgba(61,111,255,0.25), transparent 60%), radial-gradient(circle at bottom right, rgba(255,180,0,0.15), transparent 55%)" })}"><button class="absolute top-4 right-4 text-gray-400 hover:text-white transition">`);
      _push(ssrRenderComponent(unref(X), { size: 18 }, null, _parent));
      _push(`</button><div class="mb-6"><h2 class="text-2xl font-extrabold bg-gradient-to-r from-[#86B9FF] to-[#3D6FFF] text-transparent bg-clip-text"> Create Polyscore account </h2><p class="text-gray-400 text-sm mt-1"> Unlock on-chain trader scoring &amp; whale analytics. </p></div><div class="space-y-4"><div><label class="text-xs text-gray-400 mb-1 block">Email address</label><input${ssrRenderAttr("value", email.value)} type="email" placeholder="you@example.com" class="w-full bg-[#0D1117] border border-[#1F2530] rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-[#3D6FFF]/40 focus:outline-none"></div><div><label class="text-xs text-gray-400 mb-1 block">Username</label><input${ssrRenderAttr("value", username.value)} type="text" placeholder="whale_hunter" class="w-full bg-[#0D1117] border border-[#1F2530] rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-[#3D6FFF]/40 focus:outline-none"></div><div class="grid grid-cols-2 gap-3"><div><label class="text-xs text-gray-400 mb-1 block">Password</label><input${ssrRenderAttr("value", password.value)} type="password" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" class="w-full bg-[#0D1117] border border-[#1F2530] rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-[#3D6FFF]/40 focus:outline-none"></div><div><label class="text-xs text-gray-400 mb-1 block">Confirm</label><input${ssrRenderAttr("value", confirmPassword.value)} type="password" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" class="w-full bg-[#0D1117] border border-[#1F2530] rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-[#3D6FFF]/40 focus:outline-none"></div></div>`);
      if (polyAddress.value) {
        _push(`<div><label class="text-xs text-gray-400 mb-1 block">Polymarket Trading Address (auto-detected)</label><input disabled${ssrRenderAttr("value", polyAddress.value)} placeholder="0x..." class="w-full bg-[#0D1117] border border-[#1F2530] rounded-xl px-4 py-3 text-sm text-[#7BA7FF]"><p class="text-[11px] text-gray-400 block">Used to analyze your Polymarket trades only.</p></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div><label class="text-xs text-gray-400 mb-1 block">DeFi Wallet Address (Self-Custody)</label><input${ssrRenderAttr("value", walletAddress.value)} placeholder="0x..." class="w-full bg-[#0D1117] border border-[#1F2530] rounded-xl px-4 py-3 text-sm text-[#7BA7FF]"><p class="text-[11px] text-gray-400 block">Used to measure deposit and withdrawal volume for eligibility scoring.</p><p class="text-[11px] text-gray-400 block">Polyscore only read public transaction data, no fund access.</p></div>`);
      if (error.value) {
        _push(`<p class="text-red-400 text-xs font-semibold">${ssrInterpolate(error.value)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<button class="w-full mt-2 bg-gradient-to-r from-[#3D6FFF] to-[#7BA7FF] hover:shadow-lg hover:shadow-blue-500/40 text-black font-bold py-3 rounded-xl transition">${ssrInterpolate(loading.value ? "Creating account..." : "Create Polyscore account")}</button></div><div class="mt-6 text-center text-xs text-gray-500"> Already have an account? <span class="ml-1 text-[#7BA7FF] hover:text-[#86B9FF] cursor-pointer font-semibold"> Sign in </span></div></div></div>`);
    };
  }
};
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/RegisterModal/index.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const metadata = {
  name: "Polyscore",
  description: "Analyze any Polymarket wallet on Polygon. Track trading performance, risk profile, win rate, volume, and whale activity with real on-chain data.",
  url: "http://polyscore.net",
  icons: ["https://avatars.mywebsite.com/"]
};
createAppKit({
  metadata,
  adapters: [new EthersAdapter()],
  networks: [polygon, mainnet],
  projectId: "d718fafd88c8a9e914d1a469924af9f3",
  features: {
    socials: false,
    email: false
  }
});
const _sfc_main$3 = {
  __name: "index",
  __ssrInlineRender: true,
  emits: ["onClose"],
  setup(__props, { emit: __emit }) {
    const error = ref("");
    const email = ref("");
    const password = ref("");
    const loading = ref(false);
    ref(false);
    ref(false);
    ref(false);
    useAuth();
    watch(() => email.value, () => error.value = "");
    watch(() => password.value, () => error.value = "");
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 font-sans" }, _attrs))}><div class="relative w-full max-w-[460px] rounded-2xl border border-[#1F2530] bg-[#0A0C10] p-7 shadow-[0_0_80px_rgba(61,111,255,0.15)]" style="${ssrRenderStyle({ "background-image": "radial-gradient(circle at top left, rgba(61,111,255,0.25), transparent 60%), radial-gradient(circle at bottom right, rgba(255,180,0,0.15), transparent 55%)" })}"><button class="absolute top-4 right-4 text-gray-400 hover:text-white transition">`);
      _push(ssrRenderComponent(unref(X), { size: 18 }, null, _parent));
      _push(`</button><div class="mb-6"><h2 class="text-2xl font-extrabold bg-gradient-to-r from-[#86B9FF] to-[#3D6FFF] text-transparent bg-clip-text"> Welcome to Polyscore </h2><p class="text-gray-400 text-sm mt-1"> Access whale-grade on-chain intelligence. </p></div><div class="space-y-4"><div><label class="text-xs text-gray-400 mb-1 block">Email address</label><input${ssrRenderAttr("value", unref(email))} type="email" placeholder="you@example.com" class="w-full bg-[#0D1117] border border-[#1F2530] rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-[#3D6FFF]/40 focus:outline-none"></div><div><label class="text-xs text-gray-400 mb-1 block">Password</label><input${ssrRenderAttr("value", unref(password))} type="password" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" class="w-full bg-[#0D1117] border border-[#1F2530] rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-[#3D6FFF]/40 focus:outline-none"></div>`);
      if (unref(error)) {
        _push(`<p class="text-red-400 text-xs font-semibold">${ssrInterpolate(unref(error))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<button class="w-full mt-2 bg-gradient-to-r from-[#3D6FFF] to-[#7BA7FF] hover:shadow-lg hover:shadow-blue-500/40 text-black font-bold py-3 rounded-xl transition">${ssrInterpolate(unref(loading) ? "Signing in..." : "Sign in to Polyscore")}</button></div><div class="mt-6 text-center text-xs text-gray-500"> Don\u2019t have an account? <span class="ml-1 text-[#7BA7FF] hover:text-[#86B9FF] cursor-pointer font-semibold"> Create one </span></div></div></div>`);
    };
  }
};
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/SignInModal/index.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const _sfc_main$2 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "fixed inset-0 z-50 flex items-center justify-center" }, _attrs))}><div class="absolute inset-0 bg-black/70"></div><div class="relative w-full max-w-md mx-4 rounded-xl bg-[#0D1117] border border-[#1F2530] shadow-2xl p-6"><h3 class="text-xl font-bold text-white mb-2"> Unlock Your Full Polyscore \u{1F50D} </h3><p class="text-gray-400 text-sm mb-4"> Create an account to access your complete on-chain intelligence report, including capital inflows, deposit activity, whale tracking, and advanced Polymarket metrics. </p><ul class="space-y-2 text-sm text-gray-300 mb-6"><li>\u2022 DeFi capital inflow analysis</li><li>\u2022 USDC deposit frequency &amp; volume</li><li>\u2022 Whale wallet tracking</li><li>\u2022 Historical Polyscore breakdown</li></ul><div class="flex flex-col gap-3"><button class="w-full text-center px-4 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 transition text-white font-semibold"> Sign up &amp; View Report </button><button class="w-full text-center px-4 py-3 rounded-lg border border-[#1F2530] hover:bg-white/5 transition text-gray-300 font-semibold"> Already have an account? Sign in </button></div><button class="absolute top-3 right-3 text-gray-400 hover:text-white"> \u2715 </button></div></div>`);
}
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AuthExplainModal/index.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_4 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["ssrRender", _sfc_ssrRender]]);
const _imports_0 = publicAssetsURL("/images/polymarket-logo.svg");
const TOTAL_TRACKED_BASE_VALUE = 248137;
const radius = 48;
const _sfc_main$1 = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useAuth();
    const wallet = ref("");
    const scoreVisible = ref(false);
    const isLoading = ref(false);
    ref([]);
    const showLogin = ref(false);
    const showSignup = ref(false);
    const showAuthExplainModal = ref(false);
    const totalTracked = ref(TOTAL_TRACKED_BASE_VALUE);
    const worldwideRank = ref(null);
    ref(null);
    const whaleBenchmarks = ref([]);
    const score = ref(0);
    const username = ref(null);
    const profileImage = ref(null);
    const scoreSub = ref("Enter a wallet to analyze on-chain activity.");
    const scoreInterpret = ref("");
    const badgeText = ref("");
    const badgeClass = ref("");
    const stats = ref({ winRate: "0%", trades: 0, volume: "$0" });
    const learnModalOpen = ref(false);
    const defiScore = ref(0);
    const defiGrade = ref("Poor");
    const defiGradeClass = ref("bg-red-500/20 text-red-400");
    ref(0);
    watch(() => wallet.value, () => {
      scoreVisible.value = false;
      score.value = 0;
      username.value = null;
      profileImage.value = null;
      offset.value = circumference;
    });
    const circumference = 2 * Math.PI * radius;
    const offset = ref(circumference);
    const ringColor = ref("#FF4D4D");
    function shortWallet(addr) {
      if (!addr || addr.trim() === "")
        return "";
      if (addr.length <= 12)
        return addr;
      return addr.slice(0, 6) + "\u2026" + addr.slice(-4);
    }
    function initialsFromWallet(addr) {
      if (!addr || addr.length < 4)
        return "PM";
      const core = addr.replace("0x", "").toUpperCase();
      return core.slice(0, 2);
    }
    onUnmounted(() => {
    });
    const gradeClass = (grade) => {
      if (grade === "Good")
        return "bg-green-500/15 text-green-400";
      if (grade === "Average")
        return "bg-yellow-500/15 text-yellow-400";
      return "bg-red-500/15 text-red-400";
    };
    const winRateValue = computed(() => {
      const v = parseFloat(stats.value.winRate);
      return isNaN(v) ? 0 : v;
    });
    const winRateGrade = computed(() => {
      if (winRateValue.value >= 60)
        return "Good";
      if (winRateValue.value >= 40)
        return "Average";
      return "Poor";
    });
    const winRateGradeClass = computed(
      () => gradeClass(winRateGrade.value)
    );
    const tradesGrade = computed(() => {
      const t = Number(stats.value.trades) || 0;
      if (t >= 100)
        return "Good";
      if (t >= 30)
        return "Average";
      return "Poor";
    });
    const tradesGradeClass = computed(
      () => gradeClass(tradesGrade.value)
    );
    const volumeValue = computed(() => {
      return Number(
        String(stats.value.volume).replace(/[^0-9.]/g, "")
      ) || 0;
    });
    const volumeGrade = computed(() => {
      if (volumeValue.value >= 1e4)
        return "Good";
      if (volumeValue.value >= 2e3)
        return "Average";
      return "Poor";
    });
    const volumeGradeClass = computed(
      () => gradeClass(volumeGrade.value)
    );
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_Header = _sfc_main$6;
      const _component_LearnModal = __nuxt_component_1;
      const _component_RegisterModal = _sfc_main$4;
      const _component_SignInModal = _sfc_main$3;
      const _component_AuthExplainModal = __nuxt_component_4;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-[#0A0C10] text-white min-h-screen font-sans" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_Header, {
        onShowSignup: ($event) => showSignup.value = true,
        onShowLogin: ($event) => showLogin.value = true,
        onShowLearnModal: ($event) => learnModalOpen.value = true
      }, null, _parent));
      _push(`<a href="https://polymarket.com" target="_blank" class="block bg-gradient-to-r from-[#0B1324] to-[#0D1B3A] border-b border-[#1F2530] hover:from-[#0E1A3C] hover:to-[#142966] transition"><div class="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between"><div class="flex items-center gap-3"><img${ssrRenderAttr("src", _imports_0)} class="w-7 h-7" alt="Polymarket"><div><div class="text-sm font-semibold text-[#CBD4FF]"> Built on Polymarket data </div><div class="text-xs text-gray-400"> Trade real prediction markets on the official Polymarket platform </div></div></div><div class="text-xs sm:text-sm font-semibold text-[#7BA7FF]"> Visit Polymarket \u2192 </div></div></a><main class="flex justify-center p-4 sm:p-6"><div class="w-full max-w-3xl backdrop-blur-lg bg-[rgba(255,255,255,0.02)] rounded-2xl border border-[#1F2530] shadow-xl p-4 sm:p-6" style="${ssrRenderStyle({ "background-image": "radial-gradient(circle at top left, rgba(61,111,255,0.35), transparent 55%), radial-gradient(circle at bottom right, rgba(255,180,0,0.18), transparent 55%)" })}"><div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4"><div><h1 class="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-[#86B9FF] to-[#3D6FFF] text-transparent bg-clip-text"> Polyscore Report </h1><div class="text-gray-400 text-xs sm:text-sm mt-1"> Over <span class="text-[#7BA7FF] font-semibold">${ssrInterpolate(unref(totalTracked).toLocaleString())}</span> wallets analyzed. Only the top <span class="text-[#7BA7FF] font-semibold">3%</span> qualify for whale tier. </div></div><div class="text-xs px-3 py-1 border rounded-full border-[rgba(125,146,255,0.6)] text-[#CBD4FF] bg-[rgba(61,111,255,0.12)] whitespace-nowrap"> On-chain trader score </div></div>`);
      if (!unref(scoreVisible)) {
        _push(`<div class="bg-[#0D1117] p-5 rounded-2xl border border-[#1F2530] shadow-xl"><div class="flex justify-between items-center mb-4"><div class="text-sm font-semibold text-[#CBD4FF]"> \u{1F40B} Top Polymarket Scorers </div></div><div class="space-y-3"><!--[-->`);
        ssrRenderList(unref(whaleBenchmarks), (w, i) => {
          _push(`<div class="group flex items-center justify-between p-3 rounded-xl border border-[#1F2530] bg-gradient-to-r from-[#0A0C10] to-[#0D1117] hover:border-[#3D6FFF] transition"><div class="flex items-center gap-3"><div class="${ssrRenderClass([[
            i === 0 ? "bg-gradient-to-br from-yellow-400 to-orange-500 text-black" : i === 1 ? "bg-gradient-to-br from-gray-300 to-gray-500 text-black" : i === 2 ? "bg-gradient-to-br from-amber-700 to-yellow-700 text-black" : "bg-[#11151D] text-gray-400"
          ], "w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm"])}"> #${ssrInterpolate(i + 1)}</div><div><div class="text-gray-200 text-sm font-semibold">${ssrInterpolate(w.name)}</div><div class="text-xs text-gray-500">${ssrInterpolate(w.trades)} trades \xB7 ${ssrInterpolate(w.winRate)} win rate</div></div></div><div class="flex items-center gap-6"><div class="text-right"><div class="text-xs text-gray-400">Volume</div><div class="text-sm font-semibold text-white">${ssrInterpolate(w.volume)}</div></div><div class="text-right"><div class="text-xs text-gray-400">PolyScore</div><div class="text-lg font-extrabold text-[#3D6FFF]">${ssrInterpolate(w.score)}</div></div></div></div>`);
        });
        _push(`<!--]--></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="flex flex-col sm:flex-row gap-2 mt-3 mb-2"><input${ssrRenderAttr("value", unref(wallet))} placeholder="Enter Polymarket wallet (0x...)" class="flex-1 bg-[#0D1117] border border-[#1F2530] rounded-xl px-3 py-2 text-gray-100 text-sm placeholder-gray-500"${ssrIncludeBooleanAttr(unref(isLoading)) ? " disabled" : ""}><button${ssrIncludeBooleanAttr(unref(isLoading)) ? " disabled" : ""} class="${ssrRenderClass([{
        "from-[#3D6FFF] to-[#7BA7FF] hover:shadow-blue-500/50": !unref(isLoading),
        "from-gray-500 to-gray-700 cursor-not-allowed": unref(isLoading)
      }, "bg-gradient-to-r text-white font-semibold rounded-xl px-4 py-2 shadow-md hover:shadow-lg transition-all"])}">${ssrInterpolate(unref(isLoading) ? "Loading Score..." : "Check Poly Score")}</button></div>`);
      if (!unref(scoreVisible)) {
        _push(`<div class="text-gray-500 text-xs mb-3"> This tool does not request any permissions. Scores are estimates based on public on-chain activity. </div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="text-xs text-gray-500 mt-1"> Your DeFi Native Usage Score tracks how much real DeFi capital you move before trading prediction markets. <span class="text-blue-400">High DeFi scores boost PolyScore significantly.</span></div>`);
      if (unref(scoreVisible)) {
        _push(`<div class="mt-5 space-y-4"><div class="bg-[#11151D] p-4 sm:p-5 rounded-xl border border-[#1F2530] shadow-lg"><div class="flex flex-col sm:flex-row justify-between mb-4"><div><div class="text-gray-300 text-sm">Poly Score \xB7 0\u2013100</div><div class="text-gray-400 text-xs">${ssrInterpolate(shortWallet(unref(wallet)))}</div></div></div><div class="flex flex-col sm:flex-row items-start sm:items-center gap-5"><div class="relative w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="48" stroke="#1F2933" stroke-width="8" fill="transparent"></circle><circle${ssrRenderAttr("stroke", unref(ringColor))} cx="60" cy="60" r="48" stroke-width="8" stroke-linecap="round" fill="transparent" style="${ssrRenderStyle({ strokeDasharray: circumference, strokeDashoffset: unref(offset), transition: "stroke-dashoffset 1s ease-out" })}"></circle></svg><div class="absolute inset-0 flex items-center justify-center text-xs sm:text-sm text-[#A5B4FC] uppercase tracking-widest"> Poly Score </div></div><div class="flex-1 min-w-0"><div class="text-xl sm:text-2xl font-extrabold mb-1">${ssrInterpolate(unref(score))} / 100</div><div class="text-gray-400 text-xs sm:text-sm mb-2">${ssrInterpolate(unref(scoreSub))}</div>`);
        if (unref(badgeText)) {
          _push(`<div class="flex flex-wrap gap-2 mb-2"><div class="${ssrRenderClass(["flex items-center gap-1 text-xs sm:text-sm px-2 py-1 rounded-full font-semibold", unref(badgeClass)])}"><span class="text-sm">\u{1F514}</span><span>${ssrInterpolate(unref(badgeText))}</span></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="text-gray-300 text-xs sm:text-sm leading-relaxed">${ssrInterpolate(unref(scoreInterpret))}</div><p class="text-blue-400 font-semibold cursor-pointer text-sm mt-2 inline-block underline">See more</p></div></div><div class="mt-4 pt-3 border-t border-[#1F2530]"><div class="flex items-center justify-between"><div><div class="text-gray-400 text-xs uppercase tracking-wide"> Global Ranking </div><div class="text-gray-500 text-[11px]"> Among all Polymarket wallets </div></div><div class="flex items-center gap-3"><div class="text-xl sm:text-2xl font-extrabold text-[#7BA7FF] tracking-tight"> #${ssrInterpolate(((_a = unref(worldwideRank)) == null ? void 0 : _a.toLocaleString()) || "\u2014")}</div></div></div></div></div><div class="bg-[#0D1117] p-4 rounded-xl border border-[#1F2530] mb-4"><div class="flex items-center gap-3 mb-4">`);
        if (unref(profileImage)) {
          _push(`<img class="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#7BA7FF] to-[#3D6FFF] flex items-center justify-center font-bold text-sm sm:text-base"${ssrRenderAttr("src", unref(profileImage))}>`);
        } else {
          _push(`<div class="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#7BA7FF] to-[#3D6FFF] flex items-center justify-center font-bold text-sm sm:text-base">${ssrInterpolate(initialsFromWallet(unref(wallet)))}</div>`);
        }
        _push(`<div class="leading-tight"><div class="text-gray-100 text-sm sm:text-base font-semibold">${ssrInterpolate(unref(username) || "Anonymous Trader")}</div><div class="text-gray-400 text-xs sm:text-sm">${ssrInterpolate(shortWallet(unref(wallet)) || "Wallet activity preview")}</div><div class="text-gray-500 text-[11px] sm:text-xs"> Connect your wallet on Polymarket to unlock a full on-chain report. </div></div></div><div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-left"><div class="bg-[#11151D] p-2 rounded-lg border border-[#1F2530]"><div class="text-gray-400 text-xs mb-1">DeFi Score</div><div class="flex items-center gap-2"><div class="text-[#7BA7FF] font-semibold blur-sm select-none">${ssrInterpolate(unref(defiScore))}/100 </div><div class="${ssrRenderClass(["text-[10px] px-1.5 py-0.5 rounded-full font-semibold", unref(defiGradeClass)])}">${ssrInterpolate(unref(defiGrade))}</div></div></div><div class="bg-[#11151D] p-2 rounded-lg border border-[#1F2530]"><div class="text-gray-400 text-xs mb-1">Win Rate</div><div class="flex items-center gap-2"><div class="text-[#3D6FFF] font-semibold blur-sm select-none">${ssrInterpolate(unref(stats).winRate)}</div><div class="${ssrRenderClass(["text-[10px] px-1.5 py-0.5 rounded-full font-semibold", unref(winRateGradeClass)])}">${ssrInterpolate(unref(winRateGrade))}</div></div></div><div class="bg-[#11151D] p-2 rounded-lg border border-[#1F2530]"><div class="text-gray-400 text-xs mb-1">Total Trades</div><div class="flex items-center gap-2"><div class="text-[#3D6FFF] font-semibold select-none">${ssrInterpolate(unref(stats).trades)}</div><div class="${ssrRenderClass(["text-[10px] px-1.5 py-0.5 rounded-full font-semibold", unref(tradesGradeClass)])}">${ssrInterpolate(unref(tradesGrade))}</div></div></div><div class="bg-[#11151D] p-2 rounded-lg border border-[#1F2530]"><div class="text-gray-400 text-xs mb-1">Volume (est.)</div><div class="flex items-center gap-2"><div class="text-[#3D6FFF] font-semibold select-none">${ssrInterpolate(unref(stats).volume)}</div><div class="${ssrRenderClass(["text-[10px] px-1.5 py-0.5 rounded-full font-semibold", unref(volumeGradeClass)])}">${ssrInterpolate(unref(volumeGrade))}</div></div></div></div><p class="text-xs text-gray-500 mt-3 leading-relaxed"><span class="text-gray-400 font-medium">What is DeFi Score?</span> It measures your on-chain interaction with Polymarket via a self-custody DeFi wallet. The score reflects wallet-based deposits, withdrawals, and smart-contract interactions on supported networks. Activity routed threw off-chain or custodial methods generates limited on-chain signals and results in a lower DeFi Score. </p></div><div class="max-w-3xl mx-auto mt-5 bg-[#0D1117] p-6 rounded-xl border border-[#1F2530] shadow-lg"><div class="text-lg sm:text-xl font-bold mb-1">Improve your Polyscore?</div><div class="text-gray-400 text-sm sm:text-base">Access your complete on-chain performance report and identify actions to strengthen your airdrop eligibility.</div><p class="text-blue-400 font-semibold cursor-pointer text-sm sm:text-base mt-2 inline-block underline">View full report</p></div><div class="bg-[#11151D] p-4 rounded-xl border border-[#1F2530] mb-4"><div class="flex justify-between mb-2"><div class="text-gray-200 text-sm">Activity heatmap</div><div class="text-gray-400 text-xs border border-dashed rounded-full px-2 py-0.5">Coming soon \xB7 daily on-chain activity view</div></div><div class="h-16 sm:h-20 rounded-lg bg-[repeating-linear-gradient(-45deg,#111827,#111827_8px,#020617_8px,#020617_16px)] flex items-center justify-center text-xs sm:text-sm text-gray-500"> Daily trading activity across the last 12 months will appear here once heatmaps are enabled. </div></div><div class="bg-[#0D1117] p-4 rounded-xl border border-[#1F2530] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 cursor-pointer"><div class="text-xs sm:text-sm"><div>View detailed on-chain report</div><div class="text-gray-400 text-[10px] sm:text-xs"> Connect your on-chain Polymarket wallet to unlock full trading breakdown, detailed metrics, streaks, liquidity, and PnL-adjusted scoring. </div></div><div class="text-xs px-2 py-1 border rounded-full border-[#3D6FFF] bg-[rgba(37,99,235,0.16)] flex items-center gap-1 mt-2 sm:mt-0"> \u{1F512} Connect wallet on Polymarket </div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></main>`);
      if (unref(learnModalOpen)) {
        _push(ssrRenderComponent(_component_LearnModal, {
          onClose: ($event) => learnModalOpen.value = false
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if (unref(showSignup)) {
        _push(ssrRenderComponent(_component_RegisterModal, {
          onOnClose: ($event) => showSignup.value = false,
          "scanned-address": unref(wallet),
          onSignInClicked: () => {
            showSignup.value = false;
            showLogin.value = true;
          }
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if (unref(showLogin)) {
        _push(ssrRenderComponent(_component_SignInModal, {
          onOnClose: ($event) => showLogin.value = false,
          onRegisterClicked: () => {
            showLogin.value = false;
            showSignup.value = true;
          }
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if (unref(showAuthExplainModal)) {
        _push(ssrRenderComponent(_component_AuthExplainModal, {
          onClose: ($event) => showAuthExplainModal.value = false,
          onRegisterClicked: () => {
            showAuthExplainModal.value = false;
            showSignup.value = true;
          },
          onLoginClicked: () => {
            showAuthExplainModal.value = false;
            showLogin.value = true;
          }
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Home/index.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  props: ["page"],
  setup(__props) {
    ref(false);
    useAuth();
    useHead({
      title: "Polyscore",
      link: [{ rel: "icon", type: "image/png", href: "/images/logo.svg" }],
      meta: [{ name: "description", content: "Analyze any Polymarket wallet on Polygon. Track trading performance, risk profile, win rate, volume, and whale activity with real on-chain data." }]
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Home = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(_component_Home, null, null, _parent));
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-CaUyQXUy.mjs.map
