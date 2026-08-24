RightMouse - Mouse Efficiency Test 🖱️💨

I wanted to stop reaching for the mouse and do more of my work from the keyboard. So I built RightMouse to find out if that's actually faster.

RightMouse is a browser-based mouse speed and accuracy test inspired by typing speed tests, but specifically designed to measure everyday OS UI interactions.

Engineers often take pride in being able to operate their entire computer without touching a mouse, keeping their hands on the keyboard instead.

But does avoiding the mouse actually make them faster?

Rather than competing with other people or chasing a higher score, RightMouse is about finding out whether the way you interact with your computer is actually a reasonable choice for you.

The fastest method isn't necessarily the right one. If staying on the keyboard is slightly slower but keeps your hands where you want them, that may be a perfectly valid choice. Likewise, if reaching for a mouse is consistently faster in your setup, there's no reason to avoid it just for the sake of avoiding it.

Your score isn't meant to tell you how you compare to other people. It's meant to help you decide whether the way you work is actually worth changing.

RightMouse lets you measure these differences in your own environment, so you can make that decision for yourself.

It can also be useful when switching from a mouse to a trackball or another pointing device. By measuring your performance with both, you can see how quickly the new device approaches your usual mouse performance—and determine when it has become a practical replacement.

Test your mouse efficiency across three core interactions: Clicking, Drag & Drop, and Scrolling!


## 🌟 Features

* 🖱️ **Phase 1: Click Test** - Swiftly locate and click the "OK" button on popup system dialogs.
* 📁 **Phase 2: Drag & Drop** - Accurately grab junk files and drop them into the trash bin. Misdrops will cost you!
* 📜 **Phase 3: Scroll Test** - Scroll through a file manager to hunt down and delete specific target files among dummies.
* 🎯 **Fair Distance Algorithm** - Dynamically calculates the next target position from your cursor's current location. This ensures the total mouse travel distance remains consistent for all players, eliminating RNG luck.
* 🏆 **Rank System** - Grades your performance from C to SSS (Aimbot) based on realistic physical limits, Fitts's Law, and human reaction times.
* ⚡ **Zero Dependencies** - Built entirely with Vanilla JavaScript (ES Modules), HTML, and CSS. Lightweight and blazing fast.

## 🚀 Play the Game

[Play RightMouse Here!](https://enudenki.github.io/right-mouse/)


## 🛠️ How to Run Locally

Because this project uses ES Modules (`<script type="module">`), you need a local web server to run it. Opening `index.html` directly in the browser via `file://` protocol will result in CORS errors.

**Using VS Code:**
1. Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension.
2. Right-click `index.html` and select "Open with Live Server".

**Using Python:**
1. Open your terminal in the project directory.
2. Run `python -m http.server 8000` (or `python3 -m http.server 8000`)
3. Open `http://localhost:8000` in your browser.


## 🔒 Privacy

This application is fully client-side. It uses your browser's `localStorage` solely to remember your preferred round settings. No personal data is collected, tracked, or sent to any server.

## 📝 License

This project is licensed under the [MIT License](LICENSE).
