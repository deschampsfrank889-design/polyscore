import { e as defineNuxtRouteMiddleware, b as navigateTo } from "../server.mjs";
import { u as useAuth } from "./states-2HlyJPPX.js";
import "vue";
import "ofetch";
import "#internal/nuxt/paths";
import "hookable";
import "unctx";
import "h3";
import "unhead";
import "@unhead/shared";
import "vue-router";
import "ufo";
import "radix3";
import "defu";
import "klona";
import "devalue";
import "vue/server-renderer";
import "firebase/auth";
import "firebase/app";
import "firebase/firestore";
import "./state-CQYpTSg9.js";
const auth = defineNuxtRouteMiddleware(() => {
  const auth2 = useAuth();
  if (!auth2.value.user) {
    return navigateTo("/");
  }
  if (!auth2.value.user.emailVerified) {
    return navigateTo("/verify-required");
  }
});
export {
  auth as default
};
//# sourceMappingURL=auth-Dd2VDaXt.js.map
