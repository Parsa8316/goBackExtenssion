// رسم خودکار آیکون فلش رو به بالا هنگام نصب یا اجرای مرورگر
function setUpArrowIcon() {
  const size = 32;
  const canvas = new OffscreenCanvas(size, size);
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, size, size);
  ctx.strokeStyle = "#E0E0E0";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.beginPath();
  ctx.moveTo(16, 25);
  ctx.lineTo(16, 8);
  ctx.moveTo(9, 15);
  ctx.lineTo(16, 8);
  ctx.lineTo(23, 15);
  ctx.stroke();

  const imageData = ctx.getImageData(0, 0, size, size);
  chrome.action.setIcon({ imageData });
}

chrome.runtime.onInstalled.addListener(setUpArrowIcon);
chrome.runtime.onStartup.addListener(setUpArrowIcon);

// محاسبه آدرس یک سطح بالاتر (وب و فایل‌های محلی)
function getParentUrl(currentUrl) {
  try {
    const url = new URL(currentUrl);
    const allowedProtocols = ["http:", "https:", "file:"];

    if (!allowedProtocols.includes(url.protocol)) {
      return null;
    }

    // ۱. حذف هش (مثل #page=10 یا #section) در صورت وجود
    if (url.hash) {
      url.hash = "";
      return url.toString();
    }

    // ۲. حذف پارامترهای کوئری (?id=1) در صورت وجود
    if (url.search) {
      url.search = "";
      return url.toString();
    }

    // ۳. جدا کردن بخش‌های مسیر
    const segments = url.pathname.split("/").filter(Boolean);

    // جلوگیری از حذف نام درایو در ویندوز (توقف در file:///C:/)
    if (url.protocol === "file:" && segments.length === 1 && /^[a-zA-Z]:$/.test(segments[0])) {
      return null;
    }

    if (segments.length > 0) {
      segments.pop();
      url.pathname = "/" + segments.join("/");

      // حفظ اسلش انتهایی برای ریشه درایو ویندوز
      if (url.protocol === "file:" && segments.length === 1 && /^[a-zA-Z]:$/.test(segments[0])) {
        url.pathname += "/";
      }
      return url.toString();
    }

    return null;
  } catch {
    return null;
  }
}

// اجرا هنگام کلیک روی آیکون اکستنشن یا زدن میانبر Alt + Up
chrome.action.onClicked.addListener(async (tab) => {
  if (!tab?.id || !tab?.url) return;

  const parentUrl = getParentUrl(tab.url);
  if (parentUrl && parentUrl !== tab.url) {
    try {
      await chrome.tabs.update(tab.id, { url: parentUrl });
    } catch {
      // نادیده گرفتن خطا در صورت فعال نبودن دسترسی فایل یا لغو ناوبری
    }
  }
});