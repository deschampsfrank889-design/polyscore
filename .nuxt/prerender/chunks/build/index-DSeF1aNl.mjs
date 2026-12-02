import { _ as _sfc_main$2 } from './index-Ccby0fgd.mjs';
import { useSSRContext, computed, ref, mergeProps, unref } from 'file:///Users/icon/ico/polyscore/node_modules/vue/index.mjs';
import { d as useRoute } from './server.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderClass, ssrRenderList, ssrRenderStyle } from 'file:///Users/icon/ico/polyscore/node_modules/vue/server-renderer/index.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import './states-2HlyJPPX.mjs';
import './state-CQYpTSg9.mjs';
import 'file:///Users/icon/ico/polyscore/node_modules/lucide-vue-next/dist/cjs/lucide-vue-next.js';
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

const MIN_SCORE = 20;
const MAX_TOKENS = 6e4;
const MIN_TOKENS = 50;
const TOKEN_PRICE = 0.48;
const _sfc_main$1 = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const statusMeta = computed(() => {
      if (score.value < 40)
        return {
          label: "Minimal / Low",
          color: "text-red-500",
          hex: "#ef4444",
          dotClass: "bg-red-500 shadow-[0_0_8px_red]",
          badgeClass: "bg-red-500/10 border-red-500/30 text-red-400"
        };
      if (score.value < 75)
        return {
          label: "Lukewarm",
          color: "text-yellow-500",
          hex: "#eab308",
          dotClass: "bg-yellow-500 shadow-[0_0_8px_yellow]",
          badgeClass: "bg-yellow-500/10 border-yellow-500/30 text-yellow-400"
        };
      return {
        label: "High Potential",
        color: "text-green-500",
        hex: "#22c55e",
        dotClass: "bg-green-500 shadow-[0_0_8px_#22c55e]",
        badgeClass: "bg-green-500/10 border-green-500/30 text-green-400"
      };
    });
    const improvementTips = [
      "Deposit and withdraw USDC regularly using your DeFi wallet",
      "Trade across multiple categories (Politics, Crypto, Sports)",
      "Increase total traded volume over the next 30 days",
      "Maintain steady weekly participation instead of one-off trades"
    ];
    function formatMoney(val) {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0
      }).format(val);
    }
    const score = ref(0);
    ref(null);
    ref(null);
    const stats = ref({
      trades: 0,
      volume: "$0",
      winRate: "0%"
    });
    ref(0);
    const defiGrade = ref("Poor");
    ref("bg-red-500/20 text-red-400");
    const defiCapitalInflow = ref(0);
    const depositCount = ref(0);
    ref([]);
    ref(true);
    ref([]);
    const weeklyActivitydata = ref([]);
    ref(null);
    const route = useRoute();
    const wallet = route.params.wallet;
    ref(null);
    const profileImage = ref(null);
    const estimatedTokens = computed(() => estimateTokenAllocation(score.value));
    const estimatedValue = computed(
      () => estimateValueRange(estimatedTokens.value)
    );
    function estimateTokenAllocation(score2) {
      if (score2 < MIN_SCORE) {
        return Math.floor(MIN_TOKENS * (score2 / MIN_SCORE));
      }
      const normalized = score2 / 100;
      const curve = Math.pow(normalized, 4.2);
      const tokens = curve * MAX_TOKENS;
      return Math.max(MIN_TOKENS, Math.floor(tokens));
    }
    function estimateValueRange(tokens) {
      const low = tokens * TOKEN_PRICE * 0.85;
      const high = tokens * TOKEN_PRICE * 1.15;
      return {
        low: Math.round(low),
        high: Math.round(high)
      };
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Header = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-[#060715] text-slate-300 font-sans selection:bg-blue-500/30 pb-20" }, _attrs))} data-v-31bae094>`);
      _push(ssrRenderComponent(_component_Header, null, null, _parent));
      _push(`<main class="max-w-4xl mx-auto px-4 mt-8" data-v-31bae094><div class="mb-8" data-v-31bae094><div class="flex items-center cursor-pointer text-xs text-slate-500 hover:text-blue-400 transition-colors mb-6 uppercase tracking-widest font-bold" data-v-31bae094><svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-31bae094><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" data-v-31bae094></path></svg> Back to Dashboard </div><h1 class="text-2xl font-bold text-white tracking-tight" data-v-31bae094>Polyscore \u2014 Final Airdrop Report Card</h1><p class="text-slate-500 text-sm mt-1" data-v-31bae094>Independent analytics for Polymarket participants</p></div><section class="report-card mb-6" data-v-31bae094><div class="flex items-center gap-2 mb-6 text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]" data-v-31bae094><span class="w-5 h-5 rounded-full border border-slate-700 flex items-center justify-center text-[10px]" data-v-31bae094>1</span> Wallet Overview </div><div class="flex flex-col md:flex-row gap-8 items-center" data-v-31bae094><div class="flex flex-col items-center gap-2" data-v-31bae094><div class="w-20 h-20 rounded-full overflow-hidden border border-blue-500/30 bg-white/5 shadow-lg" data-v-31bae094>`);
      if (unref(profileImage)) {
        _push(`<img${ssrRenderAttr("src", unref(profileImage))} alt="Profile image" class="w-full h-full object-cover" data-v-31bae094>`);
      } else {
        _push(`<div class="w-full h-full flex items-center justify-center text-xl font-black text-blue-400" data-v-31bae094>${ssrInterpolate(unref(wallet).slice(2, 4).toUpperCase())}</div>`);
      }
      _push(`</div><span class="text-[10px] text-slate-500 uppercase tracking-widest" data-v-31bae094> Wallet Owner </span></div><div class="flex-1 space-y-4 w-full" data-v-31bae094><div class="grid grid-cols-2 gap-y-4 text-sm border-l border-white/5 pl-6" data-v-31bae094><span class="text-slate-500" data-v-31bae094>Wallet:</span><span class="font-mono text-white" data-v-31bae094>${ssrInterpolate(unref(wallet).slice(0, 6))}...${ssrInterpolate(unref(wallet).slice(-4))}</span><span class="text-slate-500" data-v-31bae094>Network:</span><span class="text-blue-400 font-semibold uppercase text-xs tracking-wider" data-v-31bae094>Polygon</span><span class="text-slate-500" data-v-31bae094>Report Type:</span><span class="text-slate-300" data-v-31bae094>Airdrop Worthiness Estimate</span><span class="text-slate-500" data-v-31bae094>Status:</span><div class="${ssrRenderClass(["font-bold uppercase text-xs flex items-center gap-2", unref(statusMeta).color])}" data-v-31bae094><span class="${ssrRenderClass(["w-2 h-2 rounded-full", unref(statusMeta).dotClass])}" data-v-31bae094></span> ${ssrInterpolate(unref(statusMeta).label)}</div></div></div><div class="relative flex flex-col items-center" data-v-31bae094><div class="w-48 h-28 relative overflow-hidden" data-v-31bae094><svg viewBox="0 0 100 50" class="w-full h-full" data-v-31bae094><path d="M 10 45 A 40 40 0 0 1 90 45" fill="none" stroke="#1e293b" stroke-width="8" stroke-linecap="round" data-v-31bae094></path><path d="M 10 45 A 40 40 0 0 1 90 45" fill="none"${ssrRenderAttr("stroke", unref(statusMeta).hex)} stroke-width="8" stroke-linecap="round"${ssrRenderAttr("stroke-dasharray", `${unref(score) / 100 * 126} 126`)} class="transition-all duration-1000 ease-out" data-v-31bae094></path></svg><div class="absolute bottom-0 left-0 right-0 text-center" data-v-31bae094><span class="text-5xl font-black text-white leading-none tracking-tighter" data-v-31bae094>${ssrInterpolate(unref(score))}</span><span class="text-slate-500 text-lg font-bold" data-v-31bae094>/100</span></div></div><div class="${ssrRenderClass(["mt-4 px-4 py-1 rounded-full text-[10px] font-bold uppercase border bg-opacity-10", unref(statusMeta).badgeClass])}" data-v-31bae094>${ssrInterpolate(unref(statusMeta).label)} (${ssrInterpolate(unref(score) < 40 ? "0-40" : unref(score) < 75 ? "40-76" : "76-100")}) </div></div></div></section><section class="report-card mb-6 bg-gradient-to-br from-[#0f1128] to-[#0a0b1e]" data-v-31bae094><h3 class="flex items-center gap-2 text-white text-[10px] font-bold uppercase tracking-widest mb-6" data-v-31bae094><span class="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_8px_#3b82f6]" data-v-31bae094></span> Estimated Airdrop Outcome <span class="text-slate-500 font-normal italic lowercase" data-v-31bae094>(illustrative)</span></h3><div class="grid grid-cols-1 md:grid-cols-2 gap-4" data-v-31bae094><div class="bg-black/40 border border-white/5 rounded-2xl p-5 relative overflow-hidden group" data-v-31bae094><p class="text-[10px] text-slate-500 uppercase font-bold mb-2" data-v-31bae094>Estimated Token Allocation</p><div class="flex items-center gap-3" data-v-31bae094><div class="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500 text-sm font-bold border border-yellow-500/30" data-v-31bae094>P</div><span class="text-2xl font-bold text-white tracking-tight" data-v-31bae094>${ssrInterpolate(unref(estimatedTokens).toLocaleString())} <span class="text-slate-500 text-xs font-normal" data-v-31bae094>POLY Tokens</span></span></div></div><div class="bg-black/40 border border-white/5 rounded-2xl p-5 group" data-v-31bae094><p class="text-[10px] text-slate-500 uppercase font-bold mb-2" data-v-31bae094>Estimated Value at TGE</p><div class="flex items-center gap-3" data-v-31bae094><div class="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-black shadow-lg shadow-blue-500/20" data-v-31bae094>$</div><span class="text-2xl font-bold text-white tracking-tight" data-v-31bae094>${ssrInterpolate(formatMoney(unref(estimatedValue).low))}\u2013${ssrInterpolate(formatMoney(unref(estimatedValue).high))} <span class="text-slate-500 text-xs font-normal ml-1" data-v-31bae094>USDC</span></span></div></div></div><p class="text-[9px] text-slate-600 mt-4 italic leading-relaxed" data-v-31bae094> (Converted at illustrative TGE price. These figures are estimates, not guarantees. Actual outcomes depend on final tokenomics, scoring weights, caps, and market conditions at TGE.) </p></section><section class="report-card mb-6" data-v-31bae094><h3 class="text-white text-[10px] font-bold uppercase tracking-widest mb-8 flex items-center gap-2" data-v-31bae094><span class="w-2 h-2 bg-green-500 rounded-full" data-v-31bae094></span> Metric Breakdown <span class="text-slate-500 font-normal lowercase tracking-normal" data-v-31bae094>(what&#39;s driving your score)</span></h3><div class="grid grid-cols-1 md:grid-cols-2 gap-5" data-v-31bae094><div class="metric-card" data-v-31bae094><div class="flex justify-between items-start mb-2" data-v-31bae094><p class="text-[10px] font-bold text-slate-400 uppercase" data-v-31bae094>DeFi Native Usage \u2014 ${ssrInterpolate(unref(defiGrade))}</p><span class="tag-orange" data-v-31bae094>High Impact</span></div><p class="text-xl font-bold text-white" data-v-31bae094>${ssrInterpolate(formatMoney(unref(defiCapitalInflow)))} <span class="text-[10px] text-slate-600 font-normal" data-v-31bae094>USDC</span></p><p class="text-[12px] text-slate-500 mt-1" data-v-31bae094>${ssrInterpolate(unref(depositCount))} Deposits / Withdrawals</p><p class="text-[9px] text-slate-500 mt-4 leading-tight italic" data-v-31bae094>Polyscore heavily favors users who move funds on-chain via self-custody.</p></div><div class="metric-card" data-v-31bae094><div class="flex justify-between items-start mb-2" data-v-31bae094><p class="text-[10px] font-bold text-slate-400 uppercase" data-v-31bae094>Trading Volume \u2014 ${ssrInterpolate(unref(score) > 60 ? "High" : "Low")}</p><span class="tag-yellow" data-v-31bae094>Medium Weight</span></div><p class="text-xl font-bold text-white" data-v-31bae094>${ssrInterpolate(unref(stats).volume)} <span class="text-[10px] text-slate-600 font-normal" data-v-31bae094>USDC</span></p><p class="text-[12px] text-slate-500 mt-1" data-v-31bae094>Lifetime Volume Contributed</p><p class="text-[9px] text-slate-500 mt-4 leading-tight italic" data-v-31bae094>Increasing volume across markets improves allocation estimates.</p></div><div class="metric-card" data-v-31bae094><div class="flex justify-between items-start mb-2" data-v-31bae094><p class="text-[10px] font-bold text-slate-400 uppercase" data-v-31bae094>Total Trades \u2014 ${ssrInterpolate(unref(stats).trades > 20 ? "Active" : "Low")}</p><span class="tag-orange" data-v-31bae094>+ Medium</span></div><p class="text-xl font-bold text-white" data-v-31bae094>${ssrInterpolate(unref(stats).trades)} <span class="text-[10px] text-slate-600 font-normal" data-v-31bae094>Markets Placed</span></p><p class="text-[12px] text-slate-500 mt-1" data-v-31bae094>Resolution History</p><p class="text-[9px] text-slate-500 mt-4 leading-tight italic" data-v-31bae094>Consistent participation matters more than isolated bets.</p></div><div class="metric-card" data-v-31bae094><div class="flex justify-between items-start mb-2" data-v-31bae094><p class="text-[10px] font-bold text-slate-400 uppercase" data-v-31bae094>Win Rate \u2014 ${ssrInterpolate(parseFloat(unref(stats).winRate) > 50 ? "Elite" : "Improving")}</p><span class="tag-green" data-v-31bae094>+ Modifier</span></div><p class="text-xl font-bold text-white" data-v-31bae094>${ssrInterpolate(unref(stats).winRate)} <span class="text-[10px] text-slate-600 font-normal" data-v-31bae094>Accuracy</span></p><p class="text-[10px] text-slate-500 mt-1" data-v-31bae094>Resolved Outcomes</p><p class="text-[9px] text-slate-500 mt-4 leading-tight italic" data-v-31bae094>Accuracy improves score quality but doesn&#39;t replace volume.</p></div></div></section><section class="report-card border-blue-500/20 bg-blue-500/5" data-v-31bae094><h3 class="flex items-center gap-2 text-white text-xs font-bold uppercase tracking-widest mb-6" data-v-31bae094><span class="text-blue-400" data-v-31bae094>\u{1F4CB}</span> How to Improve Your Outlook </h3><div class="flex flex-col md:flex-row justify-between gap-8" data-v-31bae094><div class="flex-1" data-v-31bae094><p class="text-xs text-blue-400 mb-4 font-bold" data-v-31bae094>To move to the next tier (${ssrInterpolate(unref(score) < 40 ? "Lukewarm" : "High Potential")}) \u2794</p><ul class="space-y-3" data-v-31bae094><!--[-->`);
      ssrRenderList(improvementTips, (tip) => {
        _push(`<li class="flex items-start gap-3 text-xs text-slate-300" data-v-31bae094><span class="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-1 shrink-0" data-v-31bae094></span> ${ssrInterpolate(tip)}</li>`);
      });
      _push(`<!--]--></ul></div><div class="w-full md:w-48 h-24 flex items-end gap-1 px-2 border-l border-white/5" data-v-31bae094><!--[-->`);
      ssrRenderList(unref(weeklyActivitydata), (val, idx) => {
        _push(`<div class="flex-1 bg-blue-500/30 rounded-t-sm transition-all hover:bg-blue-400" style="${ssrRenderStyle({ height: Math.min(val * 10, 100) + "%" })}" data-v-31bae094></div>`);
      });
      _push(`<!--]--></div></div></section></main></div>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Report/index.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_0 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-31bae094"]]);
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_Report = __nuxt_component_0;
  _push(`<div${ssrRenderAttrs(_attrs)}>`);
  _push(ssrRenderComponent(_component_Report, null, null, _parent));
  _push(`</div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/Report/[wallet]/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);

export { index as default };
//# sourceMappingURL=index-DSeF1aNl.mjs.map
