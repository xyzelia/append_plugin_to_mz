// ==UserScript==
// @plugindesc 捕获所有消息文本并输出到控制台，无侵入式脚本插件示例
// @author author1
// ==/UserScript==

(() => {
  const clipboardText = true;
  // 保留原始 add 方法
  const _Game_Message_add = Game_Message.prototype.add;
  
  Game_Message.prototype.add = function(text) {
    // 处理/记录捕获到的文本
    console.log("捕获到消息：", text);  // 可替换为其他处理（写文件/发送到远端/保存变量）
    if (clipboardText && typeof nw !== "undefined" && nw.Clipboard) {
      const clipboard = nw.Clipboard.get();
      clipboard.set(text, 'text');  // 直接复制本段文本到系统剪贴板
      // 如果你要累计追加历史文本，可保存到全局变量再 set
    }
    // 保持原有功能
    _Game_Message_add.call(this, text);
  };
})();