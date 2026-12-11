import assert from 'node:assert/strict';
import { createElement, type ComponentProps } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { test } from 'node:test';
import { TopBar } from '../src/components/TopBar';

const topBarProps: ComponentProps<typeof TopBar> = {
  score: 0,
  maxScore: 20,
  showCustomizationTools: false,
  gameMode: 'command',
  onSelectGameMode: () => {},
  onOpenSortingGame: () => {},
  onOpenVoiceStudio: () => {},
  onOpenScratchModal: () => {},
  onOpenOfflineHtmlModal: () => {},
  onOpenMascotModal: () => {},
  onOpenCostumesModal: () => {},
  onOpenTrashBinModal: () => {},
  onOpenTrashItemsModal: () => {},
  onRestart: () => {},
  hasCustomVoice: false,
  customMascotUrl: null,
  hasCustomBins: false,
  customTrashCount: 0,
  totalTrashCount: 16,
  customCostumesCount: 0,
  totalCostumesCount: 192,
};

test('hides customization tools while keeping game mode and restart controls', () => {
  const html = renderToStaticMarkup(createElement(TopBar, topBarProps));

  assert.doesNotMatch(html, /Trang Phục Bạn Kiến|2 Thùng rác|Ảnh 16 rác|Giọng bé|HTML Offline|Tải file Scratch|📷 kien-sang-main\.png/);
  assert.match(html, /Nhờ Kiến Sáng/);
  assert.match(html, /Chơi lại từ đầu/);
});

test('shows customization tools when enabled for development', () => {
  const html = renderToStaticMarkup(createElement(TopBar, {
    ...topBarProps,
    showCustomizationTools: true,
  }));

  assert.match(html, /Trang Phục Bạn Kiến/);
  assert.match(html, /2 Thùng rác/);
  assert.match(html, /Ảnh 16 rác/);
  assert.match(html, /Giọng bé/);
  assert.match(html, /HTML Offline/);
  assert.match(html, /Tải file Scratch/);
});
