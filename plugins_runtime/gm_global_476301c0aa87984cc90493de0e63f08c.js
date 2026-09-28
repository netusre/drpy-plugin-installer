// GM 全局自愈（自包含版）：不依赖任何文件。作为 preRule 内联逻辑的参照实现，兼容老配置里 @include 本文件的用法。
// 为什么自包含：卸载/重解析时刻文件层(hiker://files/data/DrpyHiker/)可能已被删，任何对缺失文件的引用都会让海阔硬失败
// (node 1 "cannot be found" 是 include 缺失、node 2 "GM 未定义" 是引导链断掉后裸读 GM)。本文件零外部依赖，任何上下文都不抛错。
// 三个引导源：读文件 eval gm_system.js → $.require f594 库 → 内置 stub。四个注入点：顶层 var、this/Function(return this) 根全局、
// self、$.hiker。海阔 Rhino 可能没有 globalThis，所以用 Function("return this")() 直写共享引擎根全局，内置脚本(沙箱外)才能读到。
// 全程 try/catch + typeof 守卫，任何缺失均容错。
try { if (typeof GM === "undefined") { var _gsIC = readFile("hiker://files/data/DrpyHiker/libs_hiker/gm_system.js"); if (_gsIC) { eval(_gsIC); } } } catch(_eIC0) {}
try { if (typeof GM === "undefined") { var _gmIC = $.require("hiker://files/data/DrpyHiker/libs/f594b5f0c94f8f8a6b5894ab4a3ed933.js"); if (_gmIC && _gmIC.GM) { $.hiker.GM = _gmIC.GM; $.hiker.GA = _gmIC.GA; } } } catch(_eIC1) {}
var GM = (typeof $ !== "undefined" && $.hiker && $.hiker.GM);
var GA = ((typeof $ !== "undefined" && $.hiker && $.hiker.GA) || GM);
try { if (!GM) {
  GM = {
    defineModule: function(n) { try { return $.require(n); } catch(e) { return undefined; } },
    get: function(k, d) { return d; }, put: function() {}, set: function() {}, clear: function() {},
    getSelfKey: function() { return ""; }, listKeys: function() { return []; },
    getMyVar: function(k, d) { return d; }, putMyVar: function() {}
  };
  GA = GM;
} } catch(_eIC2) {}
try { if (typeof self !== "undefined") { self.GM = GM; self.GA = GA; } } catch(_eIC3) {}
try { var __rIC = (typeof Function !== "undefined" && Function("return this")()) || (typeof globalThis !== "undefined" ? globalThis : null) || (typeof self !== "undefined" ? self : null); if (__rIC) { __rIC.GM = GM; __rIC.GA = GA; } } catch(_eIC4) {}
try { if (typeof $ !== "undefined" && $.hiker) { $.hiker.GM = GM; $.hiker.GA = GA; } } catch(_eIC5) {}