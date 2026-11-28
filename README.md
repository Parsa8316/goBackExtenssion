# URL Up (One Level Back) ⬆️

[فارسی](#-راهنمای-فارسی) | [English](#-features)

A lightweight **Manifest V3** Chrome extension that brings Windows File Explorer's **"Up one level"** (`Alt + ↑`) button to your browser. With a single click or keyboard shortcut, it navigates up one level in the current URL hierarchy.

---

## ✨ Features

- **One-Level Up Navigation:** Moves up the URL path step-by-step until reaching the root domain.
- **Smart Cleanup:** Automatically strips URL fragments (`#section`, `#page=10`) and query parameters (`?id=123`) first before trimming path segments.
- **Local File & PDF Support:** Works seamlessly with local `file:///` paths and Windows drives (stopping safely at the drive root like `file:///C:/`).
- **Keyboard Shortcut:** Supports `Alt + Up` out of the box (customizable via `chrome://extensions/shortcuts`).
- **Zero Dependencies & Lightweight:** Built purely with vanilla JavaScript and Manifest V3 (`activeTab` permission only—no data collection).

---

## 🚀 How It Works

| Current URL | After 1st Click / `Alt + Up` | After 2nd Click / `Alt + Up` |
| :--- | :--- | :--- |
| `https://google.com/game/5` | `https://google.com/game` | `https://google.com/` |
| `https://example.com/blog/post?ref=home#top` | `https://example.com/blog/post?ref=home` | `https://example.com/blog/post` |
| `file:///C:/Users/Name/Docs/lecture.pdf` | `file:///C:/Users/Name/Docs` | `file:///C:/Users/Name` |

---

## 🛠️ Installation (Developer Mode)

1. Clone or download this repository to your computer:
   ```bash
   git clone https://github.com/your-username/url-up-extension.git
   ```
2. Open Chrome (or Edge / Brave) and navigate to `chrome://extensions`.
3. Enable **Developer mode** using the toggle in the top-right corner.
4. Click **Load unpacked** and select the downloaded project folder.
5. *(Optional)* Click the puzzle icon in your browser toolbar and **Pin** **URL Up** for quick access.

### Enabling Support for Local Files & PDFs (`file://`)
By default, Chrome restricts extensions from accessing local file URLs. To use this extension on local folders and PDFs:
1. Go to `chrome://extensions`.
2. Click **Details** on the **URL Up** extension card.
3. Scroll down and enable **Allow access to file URLs**.

---

## 📁 Project Structure

```text
url-up-extension/
├── manifest.json    # Extension configuration (Manifest V3)
├── background.js    # Core URL parsing, navigation logic & dynamic toolbar icon
├── icon128.png      # Extension store & management icon (128x128)
└── README.md        # Project documentation
```

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---
---

# راهنمای فارسی 🇮🇷

یک اکستنشن سبک و سریع مبتنی بر **Manifest V3** برای مرورگر کروم (و مرورگرهای مبتنی بر کرومیوم) که عملکرد دکمه **«بازگشت به پوشه بالاتر» (`Alt + ↑`)** در فایل اکسپلورر ویندوز را به نوار ابزار مرورگر می‌آورد.

### ✨ ویژگی‌ها
- **بازگشت مرحله‌ای در آدرس:** با هر کلیک یا فشردن میانبر `Alt + Up`، یک سطح در ساختار آدرس به عقب برمی‌گردد تا به ریشه اصلی سایت برسد.
- **حذف هوشمند پارامترها:** در صورت وجود هشتگ (`#`) یا کوئری (`?`) در انتهای آدرس، ابتدا آن‌ها را پاک می‌کند و سپس وارد مراحل قبلی مسیر می‌شود.
- **پشتیبانی از فایل‌ها و PDFهای محلی:** قابلیت کار با آدرس‌های `file:///` در سیستم و توقف هوشمند در ریشه درایو (مانند `file:///C:/`).
- **حفظ کامل حریم خصوصی:** تنها از مجوز `activeTab` در لحظه کلیک استفاده می‌کند و هیچ داده‌ای را جمع‌آوری یا ذخیره نمی‌کند.

### 🛠️ نحوه نصب دستی
1. فایل‌های پروژه را دانلود یا کلون کنید.
2. در نوار آدرس مرورگر عبارت `chrome://extensions` را وارد کنید.
3. گزینه **Developer mode** را از گوشه بالا سمت راست فعال کنید.
4. روی دکمه **Load unpacked** کلیک کرده و پوشه اکستنشن را انتخاب نمایید.
5. **فعال‌سازی برای فایل‌های محلی و PDF:** در صفحه `chrome://extensions` روی دکمه **Details** اکستنشن کلیک کرده و گزینه **Allow access to file URLs** را روشن کنید.
