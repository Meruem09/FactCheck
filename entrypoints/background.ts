import { storage } from '#imports';
const enabledItem = storage.defineItem<boolean>('local:enabled', { defaultValue: true });

export default defineBackground(() => {
  browser.contextMenus.create({
    id: 'verify-text',
    title: 'Verify with News Verifier',
    contexts: ['selection'],
  });

  browser.contextMenus.onClicked.addListener(async (info) => {
    if (info.menuItemId === 'verify-text' && await enabledItem.getValue()) {
      const selectedText:any = info.selectionText;
      // Implement verification: e.g., open a tab with search query on trusted sites
      browser.tabs.create({ url: `https://www.google.com/search?q=site:factcheck.org+OR+site:snopes.com+"${encodeURIComponent(selectedText)}"` });
    }
  });
});