// ==UserScript==
// @name         DeepSeek Fast Delete
// @namespace    http://tampermonkey.net/
// @version      2026-06-01
// @description  DeepSeek 快速删除
// @author       github.com/jerryshell
// @match        https://chat.deepseek.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=deepseek.com
// @grant        none
// @license      GNU Affero General Public License v3.0
// ==/UserScript==

(function () {
  "use strict";

  // 配置选项
  // 使用更简单高效的选择器：直接通过类名查找危险按钮
  // 这种方法不依赖于具体的DOM层级路径，更具有鲁棒性和可维护性
  const DELETE_BUTTON_SELECTOR = "body > div.ds-theme.ds-modal-wrapper > div > div.ds-modal-focus-lock > div > div.ds-modal-content__footer > div > div.ds-button.ds-button--error";

  /**
   * 查找并点击删除确认按钮
   */
  function findAndClickDeleteButton() {
    const deleteButton = document.querySelector(DELETE_BUTTON_SELECTOR);

    if (deleteButton && !deleteButton.disabled) {
      console.log("找到删除确认按钮，正在点击...");
      deleteButton.click();
      return true;
    }

    console.log("未找到可用的删除确认按钮");
    return false;
  }

  /**
   * 使用MutationObserver监视DOM变化
   */
  function setupMutationObserver() {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach(() => {
        findAndClickDeleteButton();
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    console.log("DeepSeek 快速删除脚本已启动，正在监视删除确认对话框...");
  }

  /**
   * 初始化脚本
   */
  function init() {
    console.log("DeepSeek 快速删除脚本开始初始化...");

    // 立即检查一次是否已有删除按钮
    console.log("执行初始按钮检查...");
    findAndClickDeleteButton();

    // 设置MutationObserver以监视DOM变化
    console.log("正在设置DOM变化监视器...");
    setupMutationObserver();

    console.log("DeepSeek 快速删除脚本初始化完成！");
  }

  // 页面加载完成后初始化
  console.log("DeepSeek 快速删除脚本开始执行...");
  if (document.readyState === "loading") {
    console.log("页面正在加载，等待DOMContentLoaded事件...");
    document.addEventListener("DOMContentLoaded", init);
  } else {
    console.log("页面已加载，直接初始化脚本...");
    init();
  }
})();
