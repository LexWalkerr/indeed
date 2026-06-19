import { mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrIncludeBooleanAttr, ssrRenderClass, ssrInterpolate } from 'vue/server-renderer';
import { _ as _export_sfc } from './server.mjs';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'vue-router';

const _sfc_main = {
  data() {
    return {
      isVerified: false
    };
  },
  methods: {
    handleRedirect() {
      this.isVerified = true;
      setTimeout(() => {
        this.$router.push("/address");
      }, 1e3);
    }
  }
};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "page-wrapper" }, _attrs))} data-v-b5334570><div class="verify-box" data-v-b5334570><div class="verify-left" data-v-b5334570><button${ssrIncludeBooleanAttr($data.isVerified) ? " disabled" : ""} class="${ssrRenderClass([{ verified: $data.isVerified }, "verify-button"])}" data-v-b5334570>`);
  if ($data.isVerified) {
    _push(`<svg class="check-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" data-v-b5334570><path fill="#22c55e" d="M44,24c0,11.045-8.955,20-20,20S4,35.045,4,24S12.955,4,24,4S44,12.955,44,24z" data-v-b5334570></path><path fill="#ccff90" d="M34.602,14.602L21,28.199l-5.602-5.598l-2.797,2.797L21,33.801l16.398-16.402L34.602,14.602z" data-v-b5334570></path></svg>`);
  } else {
    _push(`<!---->`);
  }
  _push(`</button><p class="${ssrRenderClass([{ verifiedText: $data.isVerified }, "verify-text"])}" data-v-b5334570>${ssrInterpolate($data.isVerified ? "Success!" : "Verify you are human")}</p></div><div class="verify-right" data-v-b5334570><div class="logo-wrapper" data-v-b5334570><img src="https://upload.wikimedia.org/wikipedia/zh/thumb/a/a2/Cloudflare_logo.svg/1200px-Cloudflare_logo.svg.png" alt="Cloudflare" data-v-b5334570></div><div class="links" data-v-b5334570><p data-v-b5334570><a href="https://www.cloudflare.com/privacypolicy/" data-v-b5334570>Privacy</a> . <a href="https://www.cloudflare.com/website-terms/" data-v-b5334570>Term</a></p></div></div></div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender], ["__scopeId", "data-v-b5334570"]]);

export { index as default };
//# sourceMappingURL=index-BX9X4UT7.mjs.map
