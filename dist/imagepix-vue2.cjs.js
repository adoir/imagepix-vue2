'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var compositionApi = require('@vue/composition-api');

/**
 * Get an imagepix url to resize image keep aspect ratio.
 *
 * @param path When you have `s3://your-bucket-name/uploads/sample.png`, path is `uploads/sample.png`.
 * @param params
 * @param options
 * @returns imagepix url
 */
function getResizeToFitUrl(path, params, options) {
  const {
    width,
    height,
    format,
    quality
  } = params;
  return `${getBaseUrl(options)}/fit/${width}/${height}/${format}/${quality}/${path}`;
}
/**
 * Get an imagepix url to resize and crop image.
 *
 * @param path When you have `s3://your-bucket-name/uploads/sample.png`, path is `uploads/sample.png`.
 * @param params
 * @param options
 * @returns imagepix url
 */
function getResizeToFillUrl(path, params, options) {
  const {
    width,
    height,
    gravity,
    format,
    quality
  } = params;
  return `${getBaseUrl(options)}/fill/${width}/${height}/${gravity}/${format}/${quality}/${path}`;
}
/**
 * Get an imagepix url to resize image and fill background.
 *
 * @param path When you have `s3://your-bucket-name/uploads/sample.png`, path is `uploads/sample.png`.
 * @param params
 * @param options
 * @returns imagepix url
 */
function getResizeToFillPadUrl(path, params, options) {
  const {
    width,
    height,
    gravity,
    background,
    format,
    quality
  } = params;
  return `${getBaseUrl(options)}/fill_pad/${width}/${height}/${gravity}/${encodeURIComponent(background)}/${format}/${quality}/${path}`;
}
function getBaseUrl(options) {
  var _a;
  const subdomain = (_a = options === null || options === void 0 ? void 0 : options.subdomain) !== null && _a !== void 0 ? _a : process.env.IMAGEPIX_SUBDOMAIN;
  if (subdomain) {
    return `https://${subdomain}.imagepix.app`;
  }
  throw 'Require subdomain.';
}

var script = compositionApi.defineComponent({
  props: {
    type: {
      type: String,
      default: 'fit'
    },
    url: {
      type: String,
      required: true
    },
    width: {
      type: Number,
      required: true
    },
    height: {
      type: Number,
      required: true
    },
    gravity: {
      type: String,
      default: 'c'
    },
    background: {
      type: String,
      default: 'transparent'
    },
    quality: {
      type: Number,
      default: 90
    },
    scale: {
      type: Number,
      default: 1
    },
    alt: {
      type: String,
      required: true
    }
  },
  setup(props) {
    const {
      type,
      width,
      height,
      gravity,
      background,
      quality
    } = props;
    let path;
    try {
      path = new URL(props.url).pathname.replace(/^\//, '');
    } catch {
      path = props.url.replace(/^\//, '');
    }
    const url = (format, width, height) => {
      switch (type) {
        case 'fit':
          return getResizeToFitUrl(path, {
            width,
            height,
            format,
            quality
          });
        case 'fill':
          return getResizeToFillUrl(path, {
            width,
            height,
            gravity,
            format,
            quality
          });
        case 'fill_pad':
          return getResizeToFillPadUrl(path, {
            width,
            height,
            gravity,
            background,
            format,
            quality
          });
      }
    };
    const webpUrl = compositionApi.computed(() => url('webp', width, height));
    const webp2xUrl = compositionApi.computed(() => url('webp', width * 2, height * 2));
    const fallbackUrl = compositionApi.computed(() => url('jpeg', width, height));
    const fallback2xUrl = compositionApi.computed(() => url('jpeg', width * 2, height * 2));
    return {
      webpUrl,
      webp2xUrl,
      fallbackUrl,
      fallback2xUrl
    };
  }
});

function normalizeComponent(template, style, script, scopeId, isFunctionalTemplate, moduleIdentifier /* server only */, shadowMode, createInjector, createInjectorSSR, createInjectorShadow) {
    if (typeof shadowMode !== 'boolean') {
        createInjectorSSR = createInjector;
        createInjector = shadowMode;
        shadowMode = false;
    }
    // Vue.extend constructor export interop.
    const options = typeof script === 'function' ? script.options : script;
    // render functions
    if (template && template.render) {
        options.render = template.render;
        options.staticRenderFns = template.staticRenderFns;
        options._compiled = true;
        // functional template
        if (isFunctionalTemplate) {
            options.functional = true;
        }
    }
    // scopedId
    if (scopeId) {
        options._scopeId = scopeId;
    }
    let hook;
    if (moduleIdentifier) {
        // server build
        hook = function (context) {
            // 2.3 injection
            context =
                context || // cached call
                    (this.$vnode && this.$vnode.ssrContext) || // stateful
                    (this.parent && this.parent.$vnode && this.parent.$vnode.ssrContext); // functional
            // 2.2 with runInNewContext: true
            if (!context && typeof __VUE_SSR_CONTEXT__ !== 'undefined') {
                context = __VUE_SSR_CONTEXT__;
            }
            // inject component styles
            if (style) {
                style.call(this, createInjectorSSR(context));
            }
            // register component module identifier for async chunk inference
            if (context && context._registeredComponents) {
                context._registeredComponents.add(moduleIdentifier);
            }
        };
        // used by ssr in case component is cached and beforeCreate
        // never gets called
        options._ssrRegister = hook;
    }
    else if (style) {
        hook = shadowMode
            ? function (context) {
                style.call(this, createInjectorShadow(context, this.$root.$options.shadowRoot));
            }
            : function (context) {
                style.call(this, createInjector(context));
            };
    }
    if (hook) {
        if (options.functional) {
            // register for functional component in vue file
            const originalRender = options.render;
            options.render = function renderWithStyleInjection(h, context) {
                hook.call(context);
                return originalRender(h, context);
            };
        }
        else {
            // inject component registration as beforeCreate hook
            const existing = options.beforeCreate;
            options.beforeCreate = existing ? [].concat(existing, hook) : [hook];
        }
    }
    return script;
}

/* script */
const __vue_script__ = script;

/* template */
var __vue_render__ = function () {
  var _vm = this;
  var _h = _vm.$createElement;
  var _c = _vm._self._c || _h;
  return _c("picture", [_c("source", {
    attrs: {
      srcset: _vm.webpUrl + ", " + _vm.webp2xUrl + " 2x",
      type: "image/webp"
    }
  }), _c("source", {
    attrs: {
      srcset: _vm.fallbackUrl + ", " + _vm.fallback2xUrl + " 2x"
    }
  }), _c("img", {
    attrs: {
      src: _vm.fallbackUrl,
      width: _vm.width * _vm.scale,
      height: _vm.height * _vm.scale,
      loading: "lazy",
      alt: _vm.alt
    }
  })]);
};
var __vue_staticRenderFns__ = [];
__vue_render__._withStripped = true;

/* style */
const __vue_inject_styles__ = undefined;
/* scoped */
const __vue_scope_id__ = undefined;
/* module identifier */
const __vue_module_identifier__ = undefined;
/* functional template */
const __vue_is_functional_template__ = false;
/* style inject */

/* style inject SSR */

/* style inject shadow dom */

const __vue_component__ = /*#__PURE__*/normalizeComponent({
  render: __vue_render__,
  staticRenderFns: __vue_staticRenderFns__
}, __vue_inject_styles__, __vue_script__, __vue_scope_id__, __vue_is_functional_template__, __vue_module_identifier__, false, undefined, undefined, undefined);

__vue_component__.install = Vue => {
  Vue.component('ImagepixPicture', __vue_component__);
};

exports.ImagepixPicture = __vue_component__;
exports["default"] = __vue_component__;
