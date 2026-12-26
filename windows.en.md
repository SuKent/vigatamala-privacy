# Vigatamala Privacy Policy (Windows)

[繁體中文](/windows.zh-Hant) · [简体中文](/windows.zh-Hans) · [English](/windows.en) · [日本語](/windows.ja) · [한국어](/windows.ko)

**Last updated: 2026-12-27**
**Applies to: Vigatamala for Windows** (for iPhone and iPad, see [/ios](/ios.en); for Mac, [/mac](/mac.en); for Android, [/android](/android.en))

---

## In short

**Vigatamala does not send your browsing data to us.**

The Windows version is free, has no in-app purchases and needs no account. The app contains no analytics, telemetry, crash reporting or advertising components. Which sites you visit, what you look at and what you search for are all stored on your PC. **Only two things ever reach us, and both need you to act**:

- **You turn on Auto Sync.** The bookmarks, Reading List and history you choose, and the pages you send with "Send to My Devices", are encrypted on your PC before they are stored on our sync server. **We do not have the key and cannot open them.**
- **You write to us with "Report a Problem".** We can read what is in the email. If diagnostic logging is on and you choose to attach the log, it contains the names of sites you visited (never the full addresses).

One thing we want to say up front: **web pages are shown by Microsoft Edge WebView2, which is part of Windows** and made by Microsoft. We turned off the feature that sends the addresses you visit to Microsoft to be checked (SmartScreen). Even so, Microsoft still receives some data directly that we cannot turn off; according to Microsoft, it may include the sites you visit (item (6) in section 3). That data does not pass through us and we cannot see it.

The rest of this policy makes three things clear: **what exactly stays on your PC**, **where the app itself connects**, and **how you delete it** — including a few places where we have not done well enough yet.

---

## 1. What we cannot receive

- **We do not collect browsing data.** Apart from the two cases above, the app contacts our domain only to download blocking rule lists. Those requests contain nothing about what you browse and carry no identifier (item (1) in section 3).
- **No account.** You do not register or sign in, and the app does not generate an install identifier. When you turn on Auto Sync, it creates keys for sync and a random place on the server (item (5) in section 3). A PC that has used Sync & Transfer also has a random code that tells which device changed each item; it is stored on this PC, and when sent it appears only inside encrypted sync data. None of these is an account.
- **No analytics, telemetry or advertising components.** No Google Analytics, Firebase, Sentry or the like, and no ad networks. The open source software the app uses is listed in "Settings" → "About" → "Open Source Licenses".
- **No tracking.** We do not use the Windows advertising ID and do not track you across apps or websites.
- **Address bar.** Suggestions while you type are matched only against the history and bookmarks on this PC; half-typed text is not sent anywhere. Only when you press Enter (or select text on a page, right-click and choose "Search for Selected Text") do the search words go to the search engine you chose.
- **Keyboard shortcuts.** To tell one press of a shortcut from a key being held down, the app asks Windows whether the keys used for shortcuts are down: for a few seconds after you use a shortcut or open a page, and at the moment you switch to the app from another program. This is kept in memory only. It is not saved or sent anywhere, and the app does not record what you type.
- **Switching windows.** When you switch to another window, the app can tell that a different window is now in front, whether you clicked it with the mouse, whether the mouse pointer is still inside it, whether a key for switching windows (Alt or the Windows key) is held down, and when the keyboard or mouse was last used, so that it does not jump back in front of the window you are about to use. It only checks whether that window is one of its own, not which program it belongs to or what its title is. This is also kept in memory only and is not saved or sent anywhere.
- **When a site wants your camera, microphone or location, you are asked every time.** If you allow it, that applies to that page only: once you leave or reload the page, the site has to ask again. After you allow the camera or microphone, a red icon in the address bar shows that the page can use it; click it and choose "Stop Using Camera" or "Stop Using Microphone" to take it back, and the page reloads. The app does not keep pictures, sound or locations and does not send them to us; the sites you allow receive them and handle them under their own privacy policies. For how the location is worked out, see item (6) in section 3. Requests such as showing notifications are always refused.
- **Downloads.** Files a website offers for download (such as PDFs or archives) are saved to your Windows Downloads folder; they are your files. The download list in the app is kept only in memory and is gone when you quit. The app does not offer to download video or music from web pages.
- **Links from other programs.** Once Vigatamala is your default browser, links you click in email, messaging and other programs open in the "Links" group, one tab per link. The tabs in that group share one sign-in, kept apart from your other tabs; when you close the last tab in the group, that sign-in is deleted.
- **Reader.** Articles are reformatted on your PC; the text is not sent anywhere and not kept.
- **Windows media controls.** While media plays, the controls next to the volume and on the lock screen show the track, the artist and the artwork the site specifies. This is handed only to Windows on this PC and is not sent to us. If you do not want it, turn off "Settings" → "Media" → "Show Track in Media Controls", and they say only "Vigatamala". For private windows they never show the track or the page title.
- **Windows Hello.** Before another device is allowed to join your sync, or the recovery code is changed, the app asks Windows to confirm it is you (face, fingerprint or PIN). Windows does the checking; the app only learns whether it passed.

---

## 2. What is stored on your PC

All of this is in the app's own folder. When you install from the Microsoft Store, Windows keeps it in a place reserved for this app and **deletes all of it when you uninstall**.

**These files are not separately encrypted** (the sync keys are the exception; see the table): anyone who can sign in to this PC with your Windows account, and any program running under your account, can read them. Please set a password or PIN for your Windows account, and turn on device encryption in Windows if your PC supports it.

| Data | What it is | How long it is kept | How to delete it |
|---|---|---|---|
| Tabs and windows | For each tab: its address (with any user name and password in the address removed), title, the name you gave it, whether it is pinned or muted; the names and colors of groups; the position and size of windows. Thumbnails in the tab overview are kept only in memory, never in a file | Until you close the tab. Quitting the app does not close tabs; they come back next time | Close the tab, or close the whole window while another normal window is open (tabs in the "Links" group are not closed; they move to the other window). **When only the last tab of the last window is left, closing it quits the app**, and that tab is kept for next time. If you close the last normal window while a private window is open, the tabs in that normal window are put aside, not deleted |
| Website data (cookies, data stored by sites, cache) | **Each tab has its own**, separate from the others, so you can use two accounts on the same site in two tabs. Exceptions: the tabs in the "Links" group share one; sub-pages and small sign-in windows use the original tab's; "Duplicate Tab" and new tabs opened from links start with a copy of the sign-in at that moment | Until you close the tab | Closing the tab deletes it (if it cannot be deleted right away, it is deleted the next time the app opens; the last-tab exception in the row above applies, so to delete that tab's sign-in, open a new tab first and then close the old one). For one site only: "Clear Site Data" in the shield menu clears that site's cookies, sign-ins and stored data in every tab, and the whole cache; a few subdomains that have no cookies may be missed. For everything: "Settings" → "Privacy" → "Clear All Website Data (Including Cache)", which signs you out in every tab. "Clear All Cache (Keep Login Data)" clears only the cache and does not sign you out. None of these three buttons clears your history |
| Recently closed tabs | The addresses and titles of up to 25 tabs, only in memory; their sign-ins do not come back | Until you quit the app | Quit the app |
| History | Address, title and time. Search words are not stored separately, but they are visible in the addresses of search result pages | Up to 2,000 entries; the oldest are deleted first | In the sidebar, delete one entry or clear "Last Hour", "Today" or "All"; or "Settings" → "Privacy" → "Clear Browsing History" |
| WebView2's own records | The component that shows web pages keeps its own record, in each tab's folder, of the addresses and titles you visited, small site icons and where downloads were saved. We have no way to tell it not to. The app does not read this record; it is only used to change the color of links you have visited. Private windows do not record it (except private tabs you asked to keep). The same folder also holds the component's own operating records, which may contain names of sites | Only while the app is open. It is cleared when you quit; if a crash or power cut prevents that, it is cleared first thing the next time the app opens. Operating records stay until you close the tab | It is also cleared at once whenever you delete any history entry, clear history (for any period), clear all website data, or close the tab |
| Bookmarks and folders, Reading List | Address, title, when it was added, which folder it is in, whether it has been read, and whether it was added from a private window | Until you delete it | Delete it in the sidebar |
| Site icons | Small icons of sites you visited, up to 200; the file name is a hash of the site's name | The oldest are deleted first when there are more than 200 | Deleted together when you clear "All" history (not when you clear only "Last Hour" or "Today") |
| Viewing progress | Which video you watched (its code, or the address for sites without one), how far you got, its length and the time | 90 days, up to 500 entries (expired ones are removed the next time progress is recorded) | Turning off "Settings" → "Media" → "Resume Playback" deletes all of it; so do clearing all history and clearing all website data |
| Playback queue | Address, title, author and length of the videos you add to the queue, one queue per tab | Until you close the tab | Remove them from the queue, or close the tab |
| Private tabs you asked to keep | Private tabs you pinned, and tabs in private groups that you gave a passcode lock or pinned: address, title, group name and sign-in, plus the hash of the passcode (see section 4). Other private tabs are not stored in a file | Until you unpin them, remove the passcode lock or close the tab | Unpin them, remove the passcode lock, or close the tab |
| Settings | The app's settings, and the settings you changed for individual sites in the shield menu (so the names of those sites are kept) | Until you change them | There is currently no button that clears them all at once; deleted when you uninstall |
| Blocking rule lists | Only if you downloaded them; their contents have nothing to do with you | Until the next update | Deleted when you uninstall |
| Usage count | How many pages you have viewed (it stops counting at 20; only a number), and whether you have been asked about the default browser | — | Deleted when you uninstall |
| Diagnostic log | **Off by default.** When on, it records feature events; addresses keep only the site name, and for private windows not even that; about 600 KB at most. When off, only the latest 100 events since you opened the app are kept, in memory, without site names. It leaves this PC only if you attach it yourself with "Report a Problem" | Until you turn it off | "Settings" → "Privacy" → turn off "Diagnostic Logging", and the file is deleted |
| Files left after a crash | When a web page crashes, WebView2 leaves on this PC a copy of what was in memory at that moment, which may include page content (also from private windows). When the app itself crashes, it leaves a text report. The app does not send either anywhere | The page's copy is deleted the next time the app opens; the text report after 30 days | Deleted when you uninstall |
| Sites waiting to be cleared | If a tab has not been opened yet when you choose "Clear Site Data" or clear data, the app notes which site to clear and clears it the next time you open that tab. If you do this from a private window, the note is kept only in memory | Deleted once cleared | Open that tab, or close it |
| Sync records (only after you have used "Sync & Transfer") | A random code for this PC; for each bookmark, Reading List and history item, when it was changed and a hash of its contents; for deleted items, only an identifier and a time, with no address or title; and which period was cleared when you clear history. If another device has a newer version of the app, fields this PC does not understand yet are kept here too | Deletion marks: 400 days. The rest is kept, even after you turn off Auto Sync | "Sync & Transfer" → "Reset Sync Records" |
| Auto Sync keys and state (only after you turn on Auto Sync) | The keys that open your synced data, this PC's place on the server, and the names and types of the devices in the group. The keys are encrypted with the Windows data protection feature and cannot be opened on another PC or under another Windows account | Until you turn off Auto Sync | "Sync & Transfer" → "Turn Off Auto Sync" |
| Pages sent from your other devices | Address, title and which device sent it | 7 days, up to 20 (the same after you turn off Auto Sync; if the app is not open when the time is up, they are deleted the next time it opens) | Choose "Open" or "Skip" in the banner or the "⋯" menu |
| Recovery code | **The app does not store it**; it is shown only once, when it is created. You can print it or save it as a PDF | — | The PDF you save is yours to look after |

**Old files left when a saved file is damaged.** If one of the files above is damaged and cannot be read, the app renames the damaged one and leaves it in the same folder so that the data might still be rescued; it may contain earlier addresses and titles. It is kept for at most 30 days and then deleted automatically when the app opens; during that time the buttons for clearing data do not remove it. If the damaged file is the one for kept private tabs, it is deleted right away and no copy is left.

**Files you saved elsewhere are not deleted when you uninstall**: downloaded files, exported bookmarks files, files saved from "Sync & Transfer" (.vgmsync, encrypted with the password you set) and the PDF of your recovery code. Please delete the ones you no longer need.

**Backups.** We do not let Windows back up the app's data to OneDrive automatically. Backup tools you use yourself (such as File History) may still copy these files.

**Clipboard.** When you choose "Copy Link" or "Copy Report Details", or choose "Send by Email" in "Report a Problem" (with the diagnostic log attached, when the text is long, or when no mail program opens), that content is placed on the Windows clipboard; if you have turned on clipboard history or clipboard sync across devices in Windows, it stays there too. When you choose "Copy Link" in a private window, or copy from its address bar, the app asks Windows to keep it out of clipboard history and sync.

---

## 3. Where the app itself connects

Apart from the web pages you choose to visit, the app itself makes only the following connections.

**(1) Blocking rule lists → `privacy.link2us.link` (or `easylist.to` if that cannot be reached)**
The public lists EasyList and EasyPrivacy are not in the installer; you download them yourself: choose "Download" in the notice on the new tab page, or "Download Lists" in "Settings" → "Content Blocking". "Automatic Rule Updates" is off by default; once you turn it on, the app checks at most once every 8 hours while it is open, and does not update on a metered connection.
**What the request contains**: the file name, the app's name (Vigatamala), and the file version mark the server gave last time (so an unchanged file need not be downloaded again). It contains no addresses you have visited, no cookies, and no account or device identifier.
**How we make sure a list has not been altered**: lists downloaded from our domain are checked on your PC against our signature, and are not used if the signature is wrong. If our domain cannot be reached or its reply cannot be used, the app downloads from `easylist.to` instead; that copy does not carry our signature, so the app only checks that it is a normal list, and marks it in "Settings" → "Content Blocking" as coming from unsigned upstream sources.
**What we receive**: as with any web server, a connection carries your IP address, the time and the file name. That domain serves static files on Cloudflare; we run no program of our own there, and we do not export or keep records of individual requests. All we can see is the provider's aggregate traffic statistics. When the app uses `easylist.to`, it is EasyList's server that sees your IP address.

**(2) Site icons → the site you are viewing**
When you open a page, the app asks that site (or the icon address the page names) for a clearer small icon to use in the tab bar, bookmarks and history, at most four requests per page. Private windows ask too, but do not keep it. The app uses no third-party icon service; when showing lists of bookmarks and history, it reads only icons already on your PC and does not contact sites you have not opened.

**(3) Images and next page in the Reader → the article's site and wherever its images are hosted**
After the Reader reformats an article, it loads the article's images again, using that tab's own website data and the same blocking rules. The next page of the same site is loaded only when you choose "Continue to Next Page".

**(4) When https does not answer, one short request to the same site**
While "Always Use HTTPS" is on (it is by default), the app changes http to encrypted https first. If https gives no answer, or the other side closes the connection as soon as it is made (some school and government sites have only http), the app sends one short request to the same site over http: `HEAD /`, with only the site's name and the browser's identification string, and without the path, query or cookies of the page you want. This one request is not encrypted. Only if the site answers does the app ask whether you want to use an unencrypted connection (when the other side clearly refuses https, no request is sent and you are asked directly). Once you agree, the same site is not upgraded again while the app stays open. Private windows work the same way.

**(5) Auto Sync and "Send to My Devices" → `sync.link2us.link` (our sync server)**
**Off by default; it connects only after you turn it on.** Auto Sync keeps your bookmarks, Reading List and history the same on your iPhone, iPad, Mac, Android and Windows devices. The Windows version cannot start a new sync; it can only join one you already started on another device. Whether history is synced depends on whether that group has it turned on, and you can also turn it off on this PC.
**When it connects**: once it is on, when the app starts, when you switch back to the app, a few seconds after data changes, every minute while the app is open (to look for pages sent from your other devices) and every 5 minutes (to sync), when you open the "⋯" menu (if the last sync was more than a minute ago), when you choose "Send to My Devices", when this PC joins a sync, when retrying after a failed connection, and before the app quits. While you are letting another device join from this PC, it checks every second for as long as that screen is open. History is normally uploaded at most once every 15 minutes; the sync before the app quits is not bound by that limit. It does not connect while the app is not open.
**What is sent**: each item is encrypted separately on your PC with the group's key (ChaCha20-Poly1305) and padded to one of a few fixed sizes before it is sent; the kind of data, the address, the title and whether it was added or deleted are all inside the encrypted content. "Send to My Devices" sends the address and title of that page, encrypted in the same way, to the other device's inbox, and only when you choose it. This PC has a randomly generated place on the server and an access token, neither of which contains your PC's name, your user name or any identifier. The device name is "Windows" by default and is also inside the encrypted content.
**What we can see**: how many items a group has, which size step each one falls in, when each one was changed, how many devices there are, and the IP address and time of connections. **What we cannot see**: the contents, the kind of data, addresses, titles and device names. The server writes no request log; it keeps only daily totals.
**How long it is kept**: it is deleted at once when you choose "Turn Off Everywhere and Delete Cloud Data", and also after 12 months without any device connecting; server backups disappear within 14 days at most. When deleting, the server separately records a hash of the group and place codes, the reason and the time (for 400 days), used only to make sure deleted data does not come back when a backup is restored. Pages sent from your other devices stay on the server for at most 7 days and are deleted once received.
**How to delete it**: "Settings" → "General" → "Sync & Transfer" → "Turn Off Auto Sync" → "Turn Off Everywhere and Delete Cloud Data". If you have already uninstalled the app or do not have a device at hand, go to <https://privacy.link2us.link/sync-delete/> and enter your recovery code. **Uninstalling the app alone does not delete the data on the server.**
**After you remove a device**, it cannot get later changes, but what it has already downloaded stays on it and we cannot take it back. **Only you have the recovery code**: if all your devices are gone and you have no recovery code, the data in the cloud cannot be recovered. Anyone who has your recovery code can get all of your synced data, so please keep it safe.
Connections go through Cloudflare (our network service provider). In transit it can see the IP address and the request: the path and the headers, which include this PC's place code and access token. It cannot see the encrypted content, so it cannot see your bookmarks, addresses or titles.

**(6) WebView2 and Windows → Microsoft**
Web pages are shown by Microsoft Edge WebView2, which comes with Windows and is provided and updated automatically by Microsoft. The connections below are made by Microsoft's components directly to Microsoft; they do not pass through us and we cannot see their contents.
- **SmartScreen (checks for malicious sites): we turned it off.** By default it sends the addresses you visit, with an identifier for this PC, to Microsoft to be checked. The cost of turning it off: **this version does not warn you about malicious or fraudulent sites**, so please keep an eye on the address. If a site's security certificate has a problem, the app still blocks it.
- **Password saving, form autofill and WebView2's crash reporting**: we turned these off as well. WebView2's own tracking prevention is off too; the app's rule lists do that job.
- **Connections we cannot turn off**: each time WebView2 starts, it checks in with Microsoft's configuration service (`config.edge.skype.com`), sending its own installation identifier and installation date, the versions of WebView2 and Windows, and whether it is running in a virtual machine; after it has been open for a while, it checks for component updates at `edge.microsoft.com`; it also reports the state of connections to `ecs.nel.measure.office.net`. We looked at the first two ourselves on Windows 11 in December 2026, and they contained no addresses from browsing; we have not seen what the last one contains. Microsoft may change these connections at any time.
- **Diagnostic data**: Microsoft says WebView2 collects diagnostic data, which may include how it is used and the sites you visit. The "optional" part follows your choice in Windows "Settings" → "Privacy & security" → "Diagnostics & feedback": **turn off "Send optional diagnostic data" and it is not collected**. The "required" part is collected whatever you choose. See Microsoft's explanations: <https://learn.microsoft.com/microsoft-edge/webview2/concepts/data-privacy> and <https://privacy.microsoft.com/privacystatement>.
- **Location**: when you allow a site to get your location, it is worked out by WebView2 and the Windows location service. While the Windows location service is on, it may send information such as nearby Wi-Fi networks to Microsoft to work out where you are. You can turn it off in Windows "Settings" → "Privacy & security" → "Location".
- **When you open a downloaded file**, Windows itself may check whether the file is safe and contact Microsoft to do so. This is a Windows feature, managed in "Windows Security" → "App & browser control".
- **Spell checking and copy-protected media (DRM)** work the way WebView2 does by default; we have not changed them.
- **Looking up site names (DNS)** uses the provider set in Windows or by your network; if that provider supports encrypted lookups, WebView2 switches to encrypted lookups with the same provider.

**(7) Nearby devices → another device on the same network**
This happens only when you use "Sync with a Nearby Device", or type a 6-digit number to join Auto Sync. This PC looks on your local network for the device showing that number (for up to 25 seconds) and connects to it directly; the two confirm each other with the number, and the content is encrypted. "Sync with a Nearby Device" works in both directions and **does not go through our servers or anyone else's**. When you join Auto Sync with a number, the nearby connection is used only to check the number, send the request to join (this PC's place code, the keys needed to join, and the device's type and name, "Windows") and wait for the other side to agree; after that, data goes through the sync server as described in item (5). The Windows version does not announce itself to nearby devices.

**(8) Microsoft Store**
The app is installed and updated by the Microsoft Store, and Microsoft handles your data under its own privacy statement. Microsoft gives us statistics about the app: the number of installs, usage, crash counts and technical data about crashes (which may include a small piece of what was in memory at the time), and the reviews you publish in the Store (with the name you show and your country or region). Crashes are counted only on PCs where "Send optional diagnostic data" is on in Windows. The app itself does not send any such data.

**(9) When this PC does not have WebView2 → Microsoft's download page**
A few Windows 10 PCs do not have WebView2, and the app shows an explanation. If you choose "Download", Microsoft's download address opens in Microsoft Edge. The app does not download anything itself and sends no data.

**(Optional) Report a Problem**
"Settings" → "About" → "Report a Problem" first opens a page where you describe what happened; only when you choose "Send by Email" does **your own** mail program open. The app never sends anything by itself: you can see everything before it goes out, and you are the one who presses send. The report is your description plus four lines: the app's version, when this version was installed, the versions of Windows and WebView2, and the processor type — no PC name, user name, serial number or any identifier. "Attach Diagnostic Log" is on by default, and you can turn it off. When it is on (or when the text is long), the app first places the whole report on the Windows clipboard so you can paste it into the email with Ctrl+V; it does the same when no mail program opens. Copying something else replaces it. If diagnostic logging is off, only the latest 100 events since you opened the app are attached, without site names. We use what you send only to find problems, do not link it with other data, and delete it within 90 days after we have dealt with it.

Apart from the above, the app makes no other outbound connections.

---

## 4. Private windows

Private browsing happens in a separate dark window marked "Private" in the upper right corner.

**What it does:**

- It does not write to history and does not record viewing progress, site icons or recently closed tabs. The list of tabs is not stored in a file and does not come back when you reopen the app (except what you asked to keep; see below).
- Website data uses WebView2's private mode and is gone when you close the tab. An empty folder appears on the disk for a short time and is deleted when the tab closes, or the next time the app opens.
- The playback queue and the settings you change for sites in the shield menu are kept only in memory.
- Windows media controls (next to the volume and on the lock screen) do not show the track or the page title, only that a site is playing something.
- There is no "Send to My Devices", and pages sent from your other devices are not shown.
- Following Microsoft's guidance for browsers, we mark private windows as private and ask Recall in Windows (found only on some Copilot+ PCs) not to save what they show. Whether it is actually saved is up to Windows; we cannot guarantee that it is not.

**What still stays:**

- Bookmarks and Reading List items you add yourself in a private window, and files you download. The app remembers that those bookmarks and items were added from a private window: clicking one later in the sidebar of a normal window opens it in a private window, and the address bar of normal windows does not suggest it. **If you turn on Auto Sync, or use "Sync with a Nearby Device" or "Save as File", they are also carried (encrypted) to your other devices.**
- While you type, the address bar still makes suggestions from the history and bookmarks on this PC; nothing is listed before you start typing. If you do not want this, turn on "Settings" → "Privacy" → "No Local Suggestions in Private Tabs".
- Taskbar thumbnails and Alt+Tab show what the private window is showing; the window's title is always just "Vigatamala".
- Your network, company or school, and the sites you visit, may still know where you have been. The Microsoft part in item (6) of section 3 applies as well.

**Private tabs you asked to keep stay on the PC.** Private tabs you **pinned**, and private groups you gave **a passcode lock or pinned** (with every tab in them), are still there when you quit the app and open a private window again: their addresses, titles, group names and sign-ins are stored on this PC and, like the other files in section 2, are not separately encrypted. Once you unpin them, remove the passcode lock or close the tab, they are no longer kept.

**The passcode lock** is a number of 4 to 8 digits, separate from your Windows password; it does not use Windows Hello. The app stores only its hashed value (PBKDF2) and a record of wrong tries in a row, not the passcode itself. The group locks again when you switch to a tab outside it, minimize the private window, choose "Lock Now", or when Windows locks or sleeps; it is always locked when you reopen the app. Just switching to another program does not lock it. A forgotten passcode cannot be recovered, but you can close the whole group without entering it. **It keeps someone sitting at your PC from opening the group; it is not encryption**: the stored addresses and sign-ins are not encrypted by it.

---

## 5. What we do to web pages

Vigatamala is a browser that blocks content. To do that, on your PC the app:

- blocks network requests and hides ad slots on pages according to its rules;
- intercepts pages' own data requests and removes the ads in them (this means we read and rewrite part of what a site sends, entirely on your PC);
- stops pop-ups and redirects you did not ask for, and keeps sites from trapping the "Back" button;
- closes cookie consent banners automatically: **it only ever chooses an option such as "Reject" or "necessary only"**; if there is no such choice it just hides the banner, and it never presses "Accept all" for you. Some sites' consent platforms report this decision to their own servers; that is the platform's behavior;
- closes "open in app" prompts: if there is a choice such as "Not now" it presses that for you; if not, it only hides the prompt. It never presses the button that opens or installs the app;
- gives sites a browser fingerprint with noise added, so you are harder to recognize from one site to another;
- sends sites the "do not sell or share my data" signal: requests from web pages carry the `Sec-GPC` header, and pages can read `navigator.globalPrivacyControl`;
- rewrites addresses before opening a page: removes parameters used only for tracking, turns Google's AMP pages back into the original pages, and upgrades http to https;
- if an address you type does not open, tries the same address with `www.` added (there is no switch for this): when the host cannot be found, refuses the connection, or has a problem with its security certificate, it connects to the same address with `www.` in front of the host, keeping the path and query string, and shows an error page only if that fails too. Click the address bar to see which one you are on (`www.` is normally not shown). Links on web pages, bookmarks, history and links handed over by other programs always go to the original address;
- turns light pages dark when you switch on night mode, and removes short videos or end-screen recommendations from the page when you choose to hide them;
- "Speed Up Ad Countdown" (on by default): when there is an ad before a video, it speeds up that page's timers for a moment. A few sites may behave oddly because of this; you can turn it off in "Settings" → "Media";
- asks you first when a site wants to open another program. Mail, phone, text message and map links that you click yourself are the exception: they open directly in the matching program on Windows. If you did not click, the app ignores the request.

Blocking, pop-ups and redirects, cookie banners, fingerprinting, HTTPS and night mode can each be turned off completely in Settings, or for one site only in the shield menu in the address bar. Address rewriting, AMP and the privacy signal each have their own switch in Settings, but it applies to all sites at once. "Open in app" prompts follow the "Content Blocking" switch.

**We do not change the browser's identification string (User-Agent)**. It is WebView2's default, so sites can tell that you use an Edge-based browser on Windows, and its version.

---

## 6. What we do not do

- We do not sell, share or rent out any of your data. Unless you turn on Auto Sync, browsing data does not reach us (except a diagnostic log you attach yourself with "Report a Problem"); if you do, all our server has is encrypted data that we cannot open.
- We do not insert ads, affiliate links or sponsored content.
- We do not track what you do across apps or websites.
- We do not offer to download video or music from web pages.

---

## 7. Children

This app is not designed for children under 13, and we do not knowingly collect personal data from children. It is a general browser that can open any web page; if a child uses it, please decide for yourself as a parent, or use the family safety features in Windows.

---

## 8. Future changes

If we add features that change how data is used, we will update this policy first and change the date above. You can see the latest version at any time in "Settings" → "About" → "Privacy Policy".

---

## 9. Contact us

If you have any questions, please write to: **vigatamala@link2us.link**

Developer: **Su Shih-neng** (publisher name on the Microsoft Store: SanLong)
