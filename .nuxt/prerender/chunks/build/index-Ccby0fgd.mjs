import { u as useAuth } from './states-2HlyJPPX.mjs';
import { ref, computed, mergeProps, unref, useSSRContext } from 'file:///Users/icon/ico/polyscore/node_modules/vue/index.mjs';
import { d as useRoute, u as useRouter } from './server.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'file:///Users/icon/ico/polyscore/node_modules/vue/server-renderer/index.mjs';
import { ArrowLeft, FileText } from 'file:///Users/icon/ico/polyscore/node_modules/lucide-vue-next/dist/cjs/lucide-vue-next.js';

const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const auth = useAuth();
    ref("");
    const route = useRoute();
    useRouter();
    const isReportPage = computed(() => {
      return route.name === "report-wallet" || route.path.includes("/report");
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-6 bg-[#0D1117] border-b border-[#1F2530] gap-3 sm:gap-5 sticky top-0 z-10" }, _attrs))}><div class="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3"><div class="text-blue-400 font-semibold text-lg sm:text-xl tracking-tight"> Polyscore <span class="text-base sm:text-sm">\u{1F1FA}\u{1F1F8}</span></div></div><div class="flex items-center gap-3 w-full sm:w-auto sm:ml-auto">`);
      if (!unref(auth).user) {
        _push(`<!--[--><button class="flex-1 sm:flex-none text-xs px-3 py-2 rounded-full border border-[#3D6FFF]/60 text-[#7BA7FF] hover:border-[#3D6FFF] hover:text-[#9DB7FF] transition"> Sign In </button><button class="flex-1 sm:flex-none text-xs px-3 py-2 rounded-full bg-[#3D6FFF] text-white hover:bg-[#4A7BFF] transition"> Sign Up </button><!--]-->`);
      } else {
        _push(`<!--[--><button class="flex-1 sm:flex-none text-xs sm:text-sm px-4 py-2 rounded-full border border-[#1F3B8A] text-[#9DB7FF] bg-transparent hover:bg-[#111B3A] hover:border-[#3D6FFF] flex items-center transition-colors duration-200">`);
        if (unref(isReportPage)) {
          _push(ssrRenderComponent(unref(ArrowLeft), { class: "w-4 h-4 mr-1" }, null, _parent));
        } else {
          _push(ssrRenderComponent(unref(FileText), { class: "w-4 h-4 mr-1" }, null, _parent));
        }
        _push(` ${ssrInterpolate(unref(isReportPage) ? "Back to Home" : "View Full Report")}</button><div class="flex items-center gap-2 text-xs text-gray-400"><span class="hidden sm:inline max-w-[160px] truncate">${ssrInterpolate(unref(auth).user.email)}</span><button class="text-red-400 hover:text-red-300 transition"> Logout </button></div><!--]-->`);
      }
      _push(`</div></header>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Header/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=index-Ccby0fgd.mjs.map
