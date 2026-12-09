/* ============================================================
   小落叶 · 照片墙数据（js/wall.js）
   ------------------------------------------------------------
   这个文件由「相册后台」admin.html 的「照片墙」页签生成，不用手改。
   · WALL_PHOTOS：钉在照片墙上的照片（含拍立得小字、故事）
   · WALL_LETTERS：照片墙底部缓缓滚动的寄语
   现在是空的 —— 表示「用 js/data.js 里的默认内容」；
   在后台发布照片墙之后，这里就会写入你们自定义的内容。
   ============================================================ */
window.WALL_PHOTOS = null;
window.WALL_LETTERS = null;

/* 应用到照片墙（本文件在 data.js 之后、main.js 之前加载）：
   有自定义内容才覆盖，否则保持 data.js 的默认内容 */
if (window.SITE_DATA) {
  if (window.WALL_PHOTOS && window.WALL_PHOTOS.length) window.SITE_DATA.photos = window.WALL_PHOTOS;
  if (window.WALL_LETTERS && window.WALL_LETTERS.length) window.SITE_DATA.letters = window.WALL_LETTERS;
}
